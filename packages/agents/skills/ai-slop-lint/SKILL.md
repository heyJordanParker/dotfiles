---
name: ai-slop-lint
description: Self-check drafted prose, READMEs, posts, emails, or docs with ai-slop-lint before handing them to the user, preserving all facts and stopping after at most two revision passes.
---

# Self-check prose with `ai-slop-lint`

Use this loop when drafting user-facing prose (READMEs, blog posts, launch copy, docs, emails, or long explanations). Skip it for quick chat acknowledgments and code-only edits.

1. **Before drafting (optional, ~150 tokens):**
   Run `ai-slop-lint brief --profile <agent|readme|blog|email|social>` to keep active habits and budgets in mind.
2. **Draft naturally first**, then save or pipe the draft to:
   ```sh
   ai-slop-lint check draft.md --profile agent --json --limit 5
   ```
3. **Revise the flagged spans only:**
   - Follow the `action` verb (`cut`, `state-directly`, `add-specific`, `merge`, `specify`, `vary`). Do not mechanically swap synonyms.
   - Keep an intentional phrase with `<!-- stet <rule-id>: short reason -->` rather than mangling good prose.
4. **Verify facts survived the edit:**
   ```sh
   ai-slop-lint check revised.md --against draft.md --profile agent --json
   ```
   Restore any `dropped_anchors` (numbers, inline code, URLs, flags, or negations) that were accidentally lost.
5. **Stop after at most two passes.** Never chase a zero-advisory report if further edits flatten meaning or voice.
