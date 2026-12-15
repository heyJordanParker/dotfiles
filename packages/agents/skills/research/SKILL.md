---
name: research
description: Research current library, API, framework, service, and vendor behavior from its sources. Use when the Task needs current facts, docs, releases, compatibility, or adoption outside this codebase.
---

# Research

- Web search is a lead source, not a truth source; search summaries and blogs can lag reality by months.
- Current means grounded to a visible date, version, tag, release, or commit.

## 1. Anchor the question

State the external system, the claim being tested, the version or date the answer depends on, and the local codebase detail that matters.

### Read the codebase only for the local anchor
Read it to learn how the codebase uses the external system: installed version, enabled option, import path, call site, or runtime constraint.
Never: the codebase as the source for the external library's current behavior.

## 2. Use the source-of-truth ladder

Rank sources by distance from ground truth:

1. The upstream repository, read locally through /references: actual source code, git history, CHANGELOG, tags, and release artifacts.
2. GitHub directly: latest release, recent commits, open issues, and pull requests.
3. Official docs with a visible version, release line, or publication/update date.
4. Web search results, blogs, AI summaries, and community posts: leads and pointers only.

### Never state current behavior from the bottom rung
A web-search summary, blog post, or community answer can suggest where to look, but it does not support a current claim.
Never: "Search says the latest version does X" without a repo commit, tag, release, or dated official doc behind it.

## 3. Ground current claims in the upstream repo

Read the upstream source through /references before trusting search results about current behavior. Inspect the source, history, CHANGELOG, tags, and releases for the version in question.

Template:
  ```bash
  git -C <reference> fetch --unshallow --tags
  git -C <reference> log -1
  git -C <reference> tag --sort=-creatordate
  ```

IF the upstream repository cannot be cloned or updated:
### Label repo-grounding as blocked
Use GitHub or dated official docs as the next rung, and drop any current claim neither one grounds.

## 4. Verify the exact version, date, or commit

Read the code and history for the version in question before trusting a secondary source.

### Attach a ground marker to every current claim
Every current claim carries one of: version, release tag, commit hash, release date, or documentation date.
Example: `As of tag v1.2.3 (2026-06-14), the option is read in src/config.ts.`
Never: `Currently the library supports this` with no version, date, or commit.

### Treat contradictions as findings
When source, docs, issues, and search results disagree, report the contradiction and the grounding behind each side. Do not hide the mismatch to make the answer cleaner.

### Drop a claim you cannot ground
If a claim cannot be tied to a repo commit, tag, release, or dated official doc, leave it out of the answer.

## 5. Qualify adoption claims

Adoption claims need usage signals, not vibes.

### Include the signal and its limits
Use signals such as stars, download counts, dependent counts, recent release activity, issue/PR activity, maintainer activity, production-user references, or ecosystem mentions. Name the date observed and what the signal cannot prove.
Never: make a niche experiment look established because a blog post is enthusiastic.

## 6. Report the answer and the option you would pick

Return the answer in its smallest shape: the answer, grounded Evidence, contradictions, the adoption signal when it matters, and the option you would pick.

Template:
  ```markdown
  Answer: <direct answer>

  Grounding:
  - <claim>: <repo/tag/commit/date or dated official doc>

  Contradictions:
  - <source A says X; source B says Y; which one is closer to ground truth>

  Adoption signal:
  - <signal, date observed, and limitation>

  Recommendation:
  - <the option you would pick and why, with your confidence>
  ```
