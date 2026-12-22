#!/bin/zsh
cd "${TMPDIR:-/tmp}"
V=($(cmod board read th_jcln227zw3fc --json | jq -r '[.labelChanges[]|select(.label=="due" and .value!=null)|.value][0:4][]'))
echo "first four dues of th_jcln227zw3fc: ${V[*]}"
t=$(cmod board --board replay tasks create replay "replay" --label due=${V[1]} --json | jq -r .task.id)
r() { rulebook check --command="$1" >/dev/null 2>&1; echo $?; }
for i in 2 3; do
  echo "move $((i-1)) to ${V[$i]}: rule exit $(r "cmod board --board replay label $t due=${V[$i]}")"
  cmod board --board replay label $t due=${V[$i]} >/dev/null
done
echo "move 3 to ${V[4]}: rule exit $(r "cmod board --board replay label $t due=${V[4]}")"
echo "same due again: rule exit $(r "cmod board --board replay label $t due=${V[3]}")"
echo "ls: rule exit $(r ls)"
cmod board --board replay label $t --unset due >/dev/null
echo "a new due after a block cleared it: rule exit $(r "cmod board --board replay label $t due=${V[4]}")"
echo "th_qksvod43sxot, cleared twice on blocks: rule exit $(r "cmod board label th_qksvod43sxot due=2026-12-22T18:00Z")"
