---
name: clean-tests
description: Keep a project's tests few and good, by reading them against /tdd and deleting each one that falls short. Use as the first step of every release, and when the suite grows or slows.
---

# Clean Tests

- Each weak test hides the good ones, slows every agent, and becomes the example the next agent copies.

## 1. Count each folder's tests at the last release and now

```bash
for ref in "$(git tag --list 'v*' --sort=-v:refname | head -1)" "$(git rev-parse '@{upstream}')"; do
  echo "== $ref"
  git grep -cE '^[[:space:]]*(\[Test\]|(it|test)(\.each)?\(|func Test[A-Z])' "$ref" |
    awk -F: '{n = split($2, path, "/"); sub("/" path[n] "$", "", $2); tests[$2] += $3; all += $3} END {for (folder in tests) print tests[folder], folder; print all, "all"}' | sort -rn
done
```

IF a folder has more tests than at the last release:
### Name what each added test covers that no other check does
"More coverage" names nothing.

## 2. Read every test of each folder that changed since the last release, and list the ones to delete

A folder that did not change was read then. A test goes on the list when one of these holds:

- Step 2 of /tdd keeps no sentence for it.
- An earlier form of /tdd's step 3 fits it.
- Another check turns red on the same break.
- It takes over 1 processor second, and the project's `tests.md` does not name it as a check of the release.
- It failed in one run and passed in the next on the same code since the last release.

### List a weak test also when nothing else covers its sentence
The commit that deletes it holds the better check.

## 3. Delete them in one thread

Its first post names each test with its reason. The release starts from the commit that deletes them.

## 4. Post the result in the release thread

Post each folder's count at the last release and now, how many tests were deleted, and what each added test covers.
