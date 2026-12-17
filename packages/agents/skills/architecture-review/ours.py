"""The files and Modules of a repository that are ours: tracked by git, never vendored."""

import json
import re
import subprocess
import tomllib
from pathlib import Path

VENDORED = {"vendor", "third_party", "node_modules"}


def git(root, *args, data=None):
    return subprocess.run(["git", "-C", str(root), *args], input=data, capture_output=True, check=True).stdout


def our_files(root):
    tracked = [p for p in git(root, "ls-files", "-z").decode().split("\0") if p]
    submodules = {line.split()[1] for line in git(root, "submodule", "status").decode().splitlines() if line.split()}
    tracked = [p for p in tracked
               if not VENDORED & set(p.split("/")[:-1])
               and not any(p == s or p.startswith(s + "/") for s in submodules)]
    marked = git(root, "check-attr", "-z", "linguist-vendored", "--stdin", data="\0".join(tracked).encode()).decode().split("\0")
    vendored = {marked[i] for i in range(0, len(marked) - 2, 3) if marked[i + 2] in ("set", "true")}
    return [p for p in tracked if p not in vendored]


def modules(root, files):
    """Each package its build tool declares, as {name: {dir, manifest, deps}}; deps name other Modules."""
    found = {}
    for path in files:
        name, deps = None, []
        full = Path(root, path)
        if path.endswith("Cargo.toml"):
            manifest = tomllib.loads(full.read_text())
            name = manifest.get("package", {}).get("name")
            for table in ("dependencies", "dev-dependencies", "build-dependencies"):
                for dep, spec in manifest.get(table, {}).items():
                    if isinstance(spec, dict) and ("path" in spec or spec.get("workspace")):
                        deps.append(spec.get("package", dep))
        elif path.endswith("package.json"):
            manifest = json.loads(full.read_text())
            name = manifest.get("name")
            deps = [*manifest.get("dependencies", {}), *manifest.get("devDependencies", {})]
        elif path.endswith("composer.json"):
            manifest = json.loads(full.read_text())
            name = manifest.get("name")
            deps = [*manifest.get("require", {}), *manifest.get("require-dev", {})]
        if name:
            found[name] = {"dir": str(Path(path).parent), "manifest": path, "deps": deps}
    folders = {m["dir"] for m in found.values()}
    for path in files:
        folder = str(Path(path).parent)
        if path.endswith("Module.md") and folder not in folders:
            found[folder] = {"dir": folder, "manifest": path, "deps": []}
    for module in found.values():
        module["deps"] = [*module["deps"], *path_aliases(root, module["dir"], found)]
    for name, module in found.items():
        module["deps"] = sorted({d for d in module["deps"] if d in found and d != name})
    return found


def path_aliases(root, folder, found):
    """The Modules a tsconfig.json beside the manifest reaches through compilerOptions.paths."""
    config = Path(root, folder, "tsconfig.json")
    if not config.exists():
        return []
    text = re.sub(r"^\s*//.*$|,(?=\s*[}\]])", "", config.read_text(), flags=re.M)
    targets = [t for ts in json.loads(text).get("compilerOptions", {}).get("paths", {}).values() for t in ts]
    base = Path(root).resolve()
    reached = {str(Path(base, folder, t.split("*")[0]).resolve().relative_to(base, walk_up=True)) for t in targets}
    return [name for name, m in found.items() for r in reached if r == m["dir"] or r.startswith(m["dir"] + "/")]


def owner(path, mods):
    """The Module whose folder holds the file, the deepest one when Modules nest."""
    best = None
    for name, module in mods.items():
        folder = module["dir"]
        if folder in ("", ".") or path.startswith(folder + "/"):
            if best is None or len(folder) > len(mods[best]["dir"]):
                best = name
    return best


PUBLIC = {
    ".rs": re.compile(r"^\s*pub\s+(?:unsafe\s+|async\s+|const\s+)*(?:fn|struct|enum|trait|type|const|static|mod|union|macro)\b"),
    ".ts": re.compile(r"^\s*export\s+(?:default\s+|declare\s+)?(?:async\s+|abstract\s+)?(?:function|class|const|let|var|interface|type|enum)\b|^\s*export\s*\{"),
    ".php": re.compile(r"^\s*(?:(?:final|abstract|readonly)\s+)*(?:class|interface|trait|enum)\s+\w|^\s*(?:(?:final|abstract|static)\s+)*public\s+(?:(?:static|final|abstract)\s+)*function\b|^function\s+\w"),
}
PUBLIC[".tsx"] = PUBLIC[".js"] = PUBLIC[".mjs"] = PUBLIC[".ts"]
