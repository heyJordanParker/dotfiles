### Check what you wrote with /ai-slop-lint before anyone reads it
Run it on the draft of each Board post, each reply to the Architect, and each design, doc, and Prompt. A finding is advice about one phrase. Reword a stock phrase, and keep a sentence that only states a fact. Then check the rewrite against the draft, and put back every fact it names. A short answer needs no check, and neither does the Architect's own text.
Example: a Board post, checked before `cmod board reply` sends it:
  cat > /tmp/draft-<the thread id>.md <<'END'
  <the draft>
  END
  ai-slop-lint check /tmp/draft-<the thread id>.md --profile agent
Never: a finding named in the post itself, or a third pass.
