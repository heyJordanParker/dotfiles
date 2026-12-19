#!/bin/zsh
cd "${TMPDIR:-/tmp}"
r() { rulebook check --command="cmod board reply x ${(q)1}" 2>&1 | grep -q block-jordan-mentions-on-board-posts && echo refused || echo passed; }
text() { cmod board read $1 --json | jq -r --arg id $1 '[.message, .replies[]?] | map(select(.id == $id)) | .[0].text'; }
for post in th_kgrroi56rtff-ebo th_5zi4wtnq4p6r-ecm th_zabydjdypotj; do
  echo "the post $post that tagged Jordan: $(r "$(text $post)")"
done
echo "Jordan quoted with his cite: $(r '> @[person] go ahead
> <cite>Jordan, 12-19</cite>')"
echo "a mention of the project manager: $(r '@[person+ag_b6jsagi5gben] Done.')"
echo "the mention form named in code: $(r 'The rule refuses `@[person]`.')"
echo "the project manager's post naming the @person+<session id> syntax: $(r "$(text th_5pijunfcp46v)")"
