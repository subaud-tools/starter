// Asks pi's own permission system what it does with each call in cases.json
// under the policy file named: node decide.mjs <policy.json> [--print]
// It runs the package's own gates over a throwaway home laid out as kempt lays
// one out, and runs none of the commands. --print shows each answer, checking
// nothing.
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createJiti } from "jiti";

const [policyFile, print] = process.argv.slice(2);
// Beside this file, not in /tmp: the policy allows every path in /tmp.
const home = realpathSync(mkdtempSync(new URL("home-", import.meta.url).pathname));
process.on("exit", () => rmSync(home, { recursive: true, force: true }));
process.env.HOME = home;
const agentDir = join(home, ".pi/agent");
const cwd = join(home, "subaud-start");
const put = (path, text = "x") => {
  mkdirSync(dirname(join(home, path)), { recursive: true });
  writeFileSync(join(home, path), text);
};
const { cases, skills } = JSON.parse(readFileSync(new URL("cases.json", import.meta.url), "utf8"));
put(".pi/agent/extensions/pi-permission-system/config.json", readFileSync(policyFile, "utf8"));
put(".pi/agent/mcp.json", JSON.stringify({ mcpServers: { muster: { command: "muster" } } }));
put("subaud-start/README.md");
put("subaud-start/.env");
put(".ssh/id_ed25519");
put(".config/kempt/repo/way-of-working.md");
put(".config/kempt/repo/kempt.toml");
symlinkSync(join(home, ".config/kempt/repo/way-of-working.md"), join(agentDir, "APPEND_SYSTEM.md"));
mkdirSync(join(agentDir, "skills"));
for (const [name, folder] of Object.entries(skills)) {
  put(`${folder}/SKILL.md`);
  symlinkSync(join(home, folder), join(agentDir, "skills", name));
}

const src = join(dirname(new URL(import.meta.resolve("@gotgenes/pi-permission-system")).pathname));
const load = (file) => createJiti(import.meta.url).import(join(src, file));
const { PermissionManager } = await load("policy/permission-manager.ts");
const { PermissionResolver } = await load("policy/permission-resolver.ts");
const { PathNormalizer } = await load("path/path-normalizer.ts");
const { posixPathFlavor } = await load("path/path-flavor.ts");
const { ToolCallGatePipeline } = await load("handlers/gates/tool-call-gate-pipeline.ts");
const { preResolvedCheckOf } = await load("handlers/gates/descriptor.ts");
const { computeExtensionPaths } = await load("config/extension-paths.ts");
const { loadUnifiedConfig } = await load("config/config-loader.ts");
const { resolveToolPreviewLimits } = await load("tool-input/tool-preview-formatter.ts");

const config = loadUnifiedConfig(join(agentDir, "extensions/pi-permission-system/config.json"));
if (config.issues?.length) throw new Error(`pi rejects the policy: ${config.issues.join("; ")}`);
const manager = new PermissionManager({ agentDir, flavor: posixPathFlavor });
manager.configureForCwd(cwd);
const resolver = new PermissionResolver(manager, { getRuleset: () => [] });
const normalizer = new PathNormalizer(posixPathFlavor, cwd);
const paths = computeExtensionPaths(agentDir);
const skillEntries = Object.keys(skills).map((name) => {
  const location = join(agentDir, "skills", name, "SKILL.md");
  return {
    name, description: name, location,
    state: resolver.checkPermission("skill", { name }).state,
    normalizedLocation: normalizer.comparableValue(location),
    normalizedBaseDir: normalizer.comparableValue(dirname(location)),
  };
});
const pipeline = new ToolCallGatePipeline(resolver, {
  getActiveSkillEntries: () => skillEntries,
  getInfrastructureReadScope: () => ({ dirs: paths.piInfrastructureDirs, excludedDirs: paths.piInfrastructureExcludedDirs }),
  getToolPreviewLimits: () => resolveToolPreviewLimits(),
  getPathNormalizer: () => normalizer,
  getShellToolAliases: () => config.config.shellTools,
  getCommandEffects: () => ({}),
});

async function decide(toolName, input) {
  const states = new Set();
  const runner = {
    run: async (gate, agentName) => {
      if (gate && gate.action !== "allow") {
        const check = preResolvedCheckOf(gate) ?? resolver.resolve({
          kind: "tool", surface: gate.surface, input: gate.input, agentName: agentName ?? undefined,
        });
        states.add(check.state);
      }
      return { action: "allow" };
    },
  };
  await pipeline.evaluate({ toolName, input, agentName: null, toolCallId: "t", cwd }, runner);
  return ["deny", "ask"].find((s) => states.has(s)) ?? "allow";
}

const inHome = (value) => JSON.parse(JSON.stringify(value).replaceAll("HOME/", `${home}/`));
let wrong = 0;
let count = 0;
for (const [want, calls] of Object.entries(cases)) {
  for (const call of calls) {
    const [tool, input] = typeof call === "string" ? ["bash", { command: call }] : call;
    const got = await decide(tool, inHome(input));
    const shown = typeof call === "string" ? call : `${tool} ${JSON.stringify(input)}`;
    count++;
    if (print) console.log(`${got.padEnd(5)}  ${shown}`);
    else if (got !== want) {
      wrong++;
      console.error(`pi says ${got}, not ${want}: ${shown}`);
    }
  }
}
if (wrong) process.exit(1);
if (!print) console.log(`pi's permissions: ok (${count} calls)`);
