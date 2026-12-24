### Check what you wrote with /ai-slop-lint before anyone reads it
Run it on the draft of each Board post, each reply to the Architect, and each design, doc, and Prompt. A finding is advice about one phrase. Reword a stock phrase, and keep a sentence that only states a fact. Then check the rewrite against the draft, and put back every fact it names. A short answer needs no check, and neither does the Architect's own text.
Save the draft of a post or a reply in `/tmp/drafts/`, and leave it there, because the project manager reads from those files what the check found.
Example: a Board post, checked before `cmod board reply` sends it:
  mkdir -p /tmp/drafts; draft=/tmp/drafts/<the thread id>-$(date +%H%M%S).md
  cat > $draft <<'END'
  <the draft>
  END
  ai-slop-lint check $draft --profile agent
Never: a finding named in the post itself, or a third pass.
