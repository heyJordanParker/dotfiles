# Draw files and APIs as a tree

- Precedent: a split diff on GitHub for the lines, and the hover of an IDE for the tooltips.
- You write the proposed tree and one note for each line. `tree.py` reads the rest from git: each file's public API, the comments in its code, who uses it, its size, and its commits.
- The page shows **Today**, **Diff**, and **Proposed**. A green line is added and a red one is removed. A tooltip adds to its line, and **Show all** in it lists every caller.
- It reads the APIs of PHP#, PHP, TypeScript, JavaScript, Python, Rust, and Go. For any other file, `api` on its line lists them.

## 1. Write the data in this Template, as `<name>.json`

  {
    "root": "src/",
    "note": "<what the folder is>",
    "git": { "repository": "<its absolute path>", "folder": "<the path of root in it, such as packages/shop/src/>",
             "today": "<a revision>", "proposed": "<the revision that has the change>" },
    "today": { "mail/": "<the note of a folder that only today has>" },
    "tree": [
      { "name": "orders/", "note": "Orders", "children": [
        { "name": "refund.ts", "diff": "added", "note": "Refunds", "why": "<why it changes>" },
        { "name": "order.ts", "note": "One order", "children": [
          { "name": "total(order: Order): Money", "was": "total(order: Order): number", "note": "Returns `Money`",
            "why": "<what the caller gets from it>", "breaking": true },
          { "name": "receipt(order: Order): string", "diff": "moved", "was": "mail/receipt.ts#receipt(order: Order): string", "note": "Receipt text" }
        ]}
      ]},
      { "name": "post/", "diff": "moved", "was": "mail/", "note": "Sends mail" },
      { "name": "legacy.ts", "diff": "removed", "note": "Replaced by `order.ts`" }
    ]
  }

- A folder's name ends with `/`. What stands inside a file is its APIs, each written as the code declares it, without words such as `export`, `public`, and `function`.
- `diff` is `added`, `moved`, or `removed`. A new name or signature in the same place needs only `was`. `changed` marks a file whose code changes while its APIs stay.
- `was` is the path of today below `root`, or a list of them when several become one. For an API of another file it is `<file>#<API>`.
- `breaking` stands on each API that changes, moves, or goes: `true` when its callers have to change, and `false` when they don't.
- `"shut": true` closes a line at first, and it then shows how many changes it holds.
- `git` without `today` reads the last commit. Leave `proposed` out while nothing is built, and the proposed API then follows from the tree.
- `"search": ["src", "tests"]` in `git` looks for callers only there. A very large repository needs it.
- `doc` describes a line whose code has no comment. `"api": ["build", "test"]` with `"label": "Commands"` lists what a file offers that is no code.

IF only APIs matter, and not their files:
### Put each class at the top, with its file in `file`
`{ "name": "Cache", "file": "cache.ts", "note": "Key-value cache", "children": [<its APIs>] }`

IF the tree shows no change:
### Leave out every `diff`, `was`, `why`, and `breaking`

### Write each note as the plain, standard term for the thing, in at most five words
`note` says what the line is, and `why` says what its change gives or ends. Code in them stands in backticks. Neither repeats the name, the other, or what git knows, such as a count.
Example: "Standard library", "Renamed from `decode`", "Returns null if missing".

### List what the change touches, and the neighbors a reader needs to place it
A folder nobody changes stays one line.

## 2. Draw it, and look at it
`python3 ~/.claude/skills/show-me/tree.py <name>.json /tmp/<name>.html`, then `cmod artifacts preview /tmp/<name>.html`, also with `--width 390`. The picture shows Diff, and the other views and the tooltips follow from the same data.

IF it prints a path or an API that today doesn't have:
### Correct that line from the code, and draw it again

Then publish it as step 4 of the Skill says.
