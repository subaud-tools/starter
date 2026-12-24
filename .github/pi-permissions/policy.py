"""Prints pi's permission file as kempt writes it on a new machine: the pi
package's json-merges into it, then every permission piece that reaches pi, the
allows before the nevers. kempt is not public, so CI builds the file here.
With --package it prints pi's permission system as npm installs it, the version
kempt.toml pins."""

import json
import pathlib
import sys
import tomllib

root = pathlib.Path(__file__).resolve().parents[2]
PI_POLICY = "~/.pi/agent/extensions/pi-permission-system/config.json"


def merge(into, value):
    for key, inner in value.items():
        if isinstance(inner, dict) and isinstance(into.get(key), dict):
            merge(into[key], inner)
        else:
            into[key] = inner


def patterns(about):
    """The (surface, pattern) pairs a never or an allow covers."""
    if "command" in about:
        command = about["command"]
        return [("bash", command if command.endswith("*") else f"{command} *")]
    if "website" in about:
        address = f"https://{about['website']}"
        return [(tool, p) for tool in ("webfetch", "WebFetch") for p in (address, f"{address}/*")]
    files = about["files"]
    if "/" in files:
        return [("path", files.rstrip("/")), ("path", files.rstrip("/") + "/*")]
    return [("path", "*" + files.removeprefix("*"))]


manifest = tomllib.loads((root / "kempt.toml").read_text())
if sys.argv[1:] == ["--package"]:
    print(next(entry.removeprefix("npm:") for step in manifest["packages"]["pi"]["install"]
               for entry in step.get("pi", []) if entry.startswith("npm:@gotgenes/pi-permission-system@")))
    sys.exit()
policy = {}
for step in manifest["packages"]["pi"]["json-merge"]:
    if step["file"] == PI_POLICY:
        merge(policy, step["merge"])
rules = policy["permission"]
steps = [s for s in manifest["packages"]["way-of-working"]["permission"] if "pi" in s.get("agents", ["pi"])]
for step in steps:
    for surface, pattern in patterns(step["allow"]) if "allow" in step else []:
        rules[surface][pattern] = "allow"
for step in steps:
    for surface, pattern in patterns(step["never"]) if "never" in step else []:
        rules[surface][pattern] = {"action": "deny", "reason": step["reason"]}
        if ending := step["never"].get("except"):
            rules[surface][pattern + ending] = "allow"
            rules[surface][pattern.removesuffix(".*") + ending] = "allow"
print(json.dumps(policy, indent=2))
