import { defineRule, type SgNode } from '@cmodjs/rulebook'

const CLOCKS: ReadonlySet<string> = new Set(['sleep', 'usleep', 'nanosleep', 'sleepSync', 'time_nanosleep', 'time_sleep_until', 'setTimeout', 'waitForTimeout'])

const POLLS: ReadonlySet<string> = new Set([
  'poll',
  'toPass',
  'eventually',
  'until',
  'whenAvailable',
  'waitFor',
  'waitForFunction',
  'waitForSelector',
  'waitForElementToBeRemoved',
  'waitUntil',
  'waitUsing',
  'waitForText',
  'waitForTextIn',
  'waitForReload',
  'clickAndWaitForReload',
  'waitForDialog',
  'waitForLink',
  'waitForInput',
  'waitForLocation',
  'waitForRoute',
  'waitUntilMissing',
  'waitUntilMissingText',
  'waitUntilEnabled',
  'waitUntilDisabled',
  'waitUntilVue',
  'waitUntilVueIsNot',
  'waitForDisplayed',
  'waitForExist',
  'waitForClickable',
  'waitForEnabled',
  'waitForStable',
])

const DURATIONS: ReadonlySet<string> = new Set(['wait', 'pause', 'delay'])

const SPAWNS: ReadonlySet<string> = new Set(['$', 'spawn', 'spawnSync', 'exec', 'execSync', 'execFile', 'execFileSync', 'execa', 'shell_exec', 'system', 'passthru', 'proc_open', 'popen', 'run', 'call', 'check_call', 'check_output', 'Popen', 'create_subprocess_exec', 'create_subprocess_shell'])

const WAIT_WORDS = new RegExp([...CLOCKS, ...POLLS, ...DURATIONS, 'Sleep'].join('|'))

const NAME_FIELDS: readonly string[] = ['property', 'attribute', 'field', 'name']

const NUMBERS: ReadonlySet<string> = new Set(['number', 'integer', 'float'])

const STRINGS: ReadonlySet<string> = new Set(['string_fragment', 'string_content'])

const LOOP_KINDS: ReadonlySet<string> = new Set(['while_statement', 'do_statement', 'for_statement', 'for_in_statement'])

const LOOPS = /(?:^|[;&|({\n]|\b(?:do|then|else)\b)\s*(?:while|until)\s+([\s\S]*?)(?:;|\n)\s*do\b[\s\S]*?\bdone\b/g

const READS = /^(?:!\s*)?(?:\w+=(?:\$?'[^']*'|"[^"]*"|\S*)\s+)*read\b/

const DATA = /<<-?\s*(['"]?)(\w+)\1([^\n]*)\n[\s\S]*?\n\s*\2[ \t]*(?=\n|$)|'[^']*'|"(?:\\.|[^"\\])*"/g

export default defineRule({
  description: "Don't make a test or a command wait.",
  files: [
    '**/*.{test,spec,cy}.{ts,tsx,mts,cts,js,jsx,mjs,cjs}',
    '**/*Test.php',
    '**/*.phpt',
    '**/test_*.py',
    '**/*_test.py',
    '**/conftest.py',
    '**/{test,tests,spec,__tests__,e2e,cypress}/**',
    '@command',
  ],
  failurePolicy: 'fail',
  create(context) {
    const { text } = context.sourceCode
    if (context.filename !== '@command' && !WAIT_WORDS.test(text)) return {}
    const { ast } = context.sourceCode
    if ('commands' in ast && polls(text.replace(DATA, '""$3'))) context.report({ node: ast })
    const reported = new Set<number>()
    const report = (node: SgNode): void => {
      const line = node.range().start.line
      if (reported.has(line)) return
      reported.add(line)
      context.report({ node })
    }
    const check = (call: SgNode): void => {
      if (isWait(call) && !answersLate(call)) report(call)
    }
    return {
      call_expression: check,
      call: check,
      function_call_expression: check,
      member_call_expression: check,
      nullsafe_member_call_expression: check,
      scoped_call_expression: check,
      command(command: SgNode) {
        if (command.field('name')?.text() === 'sleep') report(command)
      },
      Command(command) {
        if (command.program === 'sleep' || command.argv.some(polls)) context.report({ node: command })
      },
    }
  },
})

function polls(script: string): boolean {
  return [...script.matchAll(LOOPS)].some(([, condition]) => !READS.test(condition.trim()))
}

function isWait(call: SgNode): boolean {
  const callee = call.field('name') ?? call.field('function')
  if (callee === null) return false
  const name = nameOf(callee)
  const args = call.field('arguments')
  if (name === 'poll' && callee.kind() === 'identifier') return false
  if (CLOCKS.has(name) || POLLS.has(name)) return true
  if (DURATIONS.has(name)) return NUMBERS.has(String(firstArgument(args)?.kind()))
  const scope = call.field('scope')
  if (scope !== null && nameOf(scope) === 'Sleep') return true
  return SPAWNS.has(name) && args !== null && firstString(args)?.trim().split(' ')[0] === 'sleep'
}

// A test server that answers late stands in for a slow site, so its delay is what the test checks.
function answersLate(call: SgNode): boolean {
  if (!CLOCKS.has(nameOf(call.field('function') ?? call))) return false
  const ancestors = call.ancestors()
  const loop = ancestors.findIndex((node) => LOOP_KINDS.has(String(node.kind())))
  const handler = ancestors.findIndex((node) => (node.field('key') ?? node.field('name'))?.text() === 'fetch' && node.parent()?.parent()?.parent()?.field('function')?.text() === 'Bun.serve')
  return handler !== -1 && (loop === -1 || loop > handler)
}

function nameOf(node: SgNode): string {
  for (const field of NAME_FIELDS) {
    const part = node.field(field)
    if (part !== null) return nameOf(part)
  }
  const last = node.kind() === 'qualified_name' ? node.children().findLast((child) => child.isNamed()) : undefined
  return last === undefined ? node.text() : nameOf(last)
}

function firstArgument(args: SgNode | null): SgNode | undefined {
  const first = args?.children().find((child) => child.isNamed())
  return first?.kind() === 'argument' ? first.children().find((child) => child.isNamed()) : first
}

function firstString(node: SgNode): string | undefined {
  if (STRINGS.has(String(node.kind()))) return node.text()
  for (const child of node.children()) {
    const found = firstString(child)
    if (found !== undefined) return found
  }
  return undefined
}
