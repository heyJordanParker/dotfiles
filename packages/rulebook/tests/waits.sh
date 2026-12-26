#!/bin/zsh
# A test is refused only when it waits, #th_gpfwbg25a3am.
source "${0:A:h}/run-folder.zsh"
d=$(mktemp -d "${TMPDIR:-/tmp}/waits.XXXX")
cd $d
git init -q .
failed=0
w() {
  print -r -- "$4" > "$3"
  local got=passed out
  out=$(rulebook check "$3" 2>&1)
  grep -q block-waits <<<"$out" && got=refused
  grep -qE '[0-9]+ errors?' <<<"$out" || got="no answer: $out"
  [[ $got == $1 ]] && echo "ok      $2" || { echo "FAILED  $2, got $got"; failed=1; }
}
w passed "a test's own function named poll" own.test.ts "async function poll(at: Date) {
  return Bun.spawn(['raindrop', at.toISOString()]).exited
}
test('a poll saves a new raindrop', async () => {
  expect(await poll(new Date(0))).toBe(0)
})"
w refused "an own poll that sleeps between tries" sleeps.test.ts "async function poll() {
  while (!done()) await Bun.sleep(50)
}
test('it ends', async () => { await poll() })"
w refused "expect.poll" expect.test.ts "test('it ends', async () => { await expect.poll(() => read()).toBe(1) })"
w refused "expect.poll over two lines" lines.test.ts "test('it ends', async () => {
  await expect
    .poll(() => read())
    .toBe(1)
})"
w refused "waitFor" waitfor.test.ts "test('it ends', async () => { await waitFor(() => read()) })"
rm -r $d
exit $failed
