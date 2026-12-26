#!/usr/bin/env python3
"""Repo maintenance entry point.

Writes Codex's instructions, restows every package, and regenerates the Hook wiring.
Run by setup.sh and the pre-commit hook; idempotent.
"""

import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PACKAGES = os.path.join(ROOT, "packages")

sys.path.insert(0, os.path.join(PACKAGES, "agents", "hooks"))

import hooks  # noqa: E402
import stow  # noqa: E402


def remove_retired_mcp_servers():
    claude_json = os.path.expanduser("~/.claude.json")
    if not os.path.exists(claude_json):
        return
    with open(claude_json) as f:
        servers = json.load(f).get("mcpServers", {})
    for name in ("context7", "pencil"):
        if name in servers:
            subprocess.run(["claude", "mcp", "remove", name, "-s", "user"], check=True)


def write_codex_instructions():
    """Codex doesn't open the files an `@` line names, so its copy holds their text."""
    source = os.path.join(PACKAGES, "claude")

    def text_of(name):
        with open(os.path.join(source, name)) as f:
            return f.read().strip()

    whole = re.sub(r"^@(\S+\.md)$", lambda line: text_of(line[1]), text_of("CLAUDE.md"), flags=re.M)
    target = os.path.join(PACKAGES, "codex", "AGENTS.md")
    with open(target + ".new", "w") as f:
        f.write(whole + "\n")
    # Replaces the file at once, so a Codex session that starts now never reads half of it.
    os.replace(target + ".new", target)


def main():
    write_codex_instructions()
    stow.restow(PACKAGES)
    remove_retired_mcp_servers()
    hooks.generate(
        os.path.join(PACKAGES, "agents", "hooks"),
        os.path.join(PACKAGES, "claude", "settings.json"),
        os.path.join(PACKAGES, "codex-system", "config.toml"),
        os.path.join(PACKAGES, "claude", "profiles"),
    )


if __name__ == "__main__":
    main()
