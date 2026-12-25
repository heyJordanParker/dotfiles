import { realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, normalize, relative } from 'node:path'
import type { Command, Context, Shell } from '@cmodjs/rulebook'

export type Token = { readonly text: string; readonly isOperator: boolean }

export type Segment = { readonly words: readonly string[] }

const OPERATOR_CHARACTERS = ';&|()<>\n'

const SEPARATOR_CHARACTERS = ';&|()\n'

export const REMOTE: ReadonlySet<string> = new Set(['ssh', 'scp', 'sftp', 'rsync', 'mosh', 'telnet', 'ssh-copy-id'])

const RUNNERS: ReadonlySet<string> = new Set(['uv', 'uvx', 'npx', 'bunx', 'poetry', 'pipenv', 'pdm', 'rye'])

const READERS: ReadonlySet<string> = new Set([
  'trace', 'agent-browser',
  'rg', 'grep', 'egrep', 'fgrep', 'ag', 'ack', 'find', 'fd', 'ls', 'tree',
  'cat', 'bat', 'head', 'tail', 'wc', 'nl', 'file', 'stat', 'du', 'df', 'diff', 'comm', 'strings', 'od', 'xxd',
  'sort', 'uniq', 'cut', 'tr', 'column', 'jq', 'yq', 'sed', 'awk', 'basename', 'dirname', 'realpath', 'readlink', 'pwd', 'echo', 'printf',
  'date', 'which', 'type', 'uname', 'whoami', 'hostname', 'id', 'env', 'git', 'curl',
  'ps', 'pgrep', 'lsof', 'uptime', 'sw_vers', 'sysctl', 'otool', 'paste', 'seq', 'sleep', 'history', 'mktemp', 'less', 'cmp', 'md5', 'shasum',
  'cd', 'pushd', 'popd', 'test', '[', '[[', 'true', 'false', ':', 'read', 'set', 'export', 'unset', 'local', 'shift', 'wait', 'return', 'exit', 'break', 'continue',
])

// The parser lists the program each of these runs as a command of its own, so that one is judged.
const WRAPPERS: ReadonlySet<string> = new Set(['time', 'timeout', 'gtimeout', 'command', 'nice', 'xargs'])

const SHELLS: ReadonlySet<string> = new Set(['sh', 'bash', 'zsh'])

const FOLDER_WRITERS: ReadonlySet<string> = new Set(['mkdir', 'rmdir'])

// The parser lists the files these change as the command's writes, which are judged by where they are.
const FILE_WRITERS: ReadonlySet<string> = new Set(['touch', 'rm', 'mv', 'cp', 'tee'])

const CMOD_READERS = /^((sessions|board)$|(sessions (list|search|read|current|harnesses|wait)|board (read|reply|react|inbox|agents|channels|tasks list)|log|list|roles|device|terminal screen|ui list|telemetry)( |$))/

const GH_READERS = /^((pr|issue|release|run|repo|workflow|label) (view|list|diff|checks|status)|search|status)( |$)/

const VALIDATORS: ReadonlySet<string> = new Set(['pytest', 'phpunit', 'pest', 'playwright', 'vitest', 'jest', 'mocha', 'ruff', 'mypy', 'eslint', 'tsc', 'shellcheck', 'stylelint', 'phpstan'])

const SCRIPT_RUNNERS: ReadonlySet<string> = new Set(['npm', 'pnpm', 'yarn', 'bun'])

const CHECK_SCRIPTS: ReadonlySet<string> = new Set(['test', 'tests', 'lint', 'typecheck', 'check', 'format:check'])

const WRITE_FLAGS: Readonly<Record<string, readonly string[]>> = { sed: ['-i', '--in-place'], curl: ['-o', '-O', '--output', '--remote-name', '--create-dirs'] }

const GIT_READERS: ReadonlySet<string> = new Set(['status', 'log', 'diff', 'show', 'blame', 'annotate', 'shortlog', 'reflog', 'rev-parse', 'rev-list', 'ls-files', 'ls-tree', 'cat-file', 'describe', 'merge-base', 'name-rev', 'whatchanged', 'grep', 'count-objects', 'version', 'ls-remote', 'for-each-ref', 'check-ignore', 'var'])

const GIT_LISTS: Readonly<Record<string, (args: readonly string[]) => boolean>> = {
  tag: (args) => args.length === 0 || args.some((arg) => /^(-l|--list|-n\d*|--sort.*|--contains|--merged|--points-at)$/.test(arg)),
  branch: (args) => !args.some((arg) => /^(-[dDmMcCfu]|--(delete|move|copy|force|set-upstream-to|unset-upstream|edit-description|track).*)$/.test(arg)) && (args.length === 0 || args.some((arg) => /^(-[arlv]+|--(all|remotes|list|contains|merged|no-merged|show-current|sort|points-at|format).*)$/.test(arg))),
  remote: (args) => args.every((arg) => arg === '-v' || arg === '--verbose') || args[0] === 'get-url' || args[0] === 'show',
  worktree: (args) => args[0] === 'list',
  config: (args) => /^(--get.*|--list|-l|get|list)$/.test(args[0] ?? ''),
}

export function tokens(line: string): readonly Token[] | undefined {
  const found: Token[] = []
  let word: string | undefined
  let operator = ''
  const endWord = (): void => {
    if (word !== undefined) found.push({ text: word, isOperator: false })
    word = undefined
  }
  const endOperator = (): void => {
    if (operator !== '') found.push({ text: operator, isOperator: true })
    operator = ''
  }
  for (let index = 0; index < line.length; index += 1) {
    const char = line.charAt(index)
    if (OPERATOR_CHARACTERS.includes(char)) {
      endWord()
      operator += char
      continue
    }
    endOperator()
    if (char === ' ' || char === '\t' || char === '\r') endWord()
    else if (char === '#' && word === undefined) {
      while (index + 1 < line.length && line.charAt(index + 1) !== '\n') index += 1
    } else if (char === '\\') {
      if (line.charAt(index + 1) !== '\n') word = (word ?? '') + line.charAt(index + 1)
      index += 1
    } else if (char === "'") {
      const close = line.indexOf("'", index + 1)
      if (close < 0) return undefined
      word = (word ?? '') + line.slice(index + 1, close)
      index = close
    } else if (char === '"') {
      let text = ''
      let at = index + 1
      for (; at < line.length && line.charAt(at) !== '"'; at += 1) {
        if (line.charAt(at) === '\\' && '"\\'.includes(line.charAt(at + 1))) at += 1
        text += line.charAt(at)
      }
      if (at >= line.length) return undefined
      word = (word ?? '') + text
      index = at
    } else word = (word ?? '') + char
  }
  endWord()
  endOperator()
  return found
}

export function segments(line: string): readonly Segment[] | undefined {
  const found = tokens(line)
  if (found === undefined) return undefined
  const result: Segment[] = []
  let words: string[] = []
  for (const token of found) {
    if (token.isOperator && isSeparator(token.text)) {
      if (words.length > 0) result.push({ words })
      words = []
    } else words.push(token.text)
  }
  if (words.length > 0) result.push({ words })
  return result
}

function nameOf(word: string): string {
  return basename(word.replace(/^["']+|["']+$/g, ''))
}

function isSeparator(text: string): boolean {
  return text !== '' && [...text].every((char) => SEPARATOR_CHARACTERS.includes(char))
}

export function readonlyRefusal({ program: head, args, folder }: Pick<Command, 'program' | 'args' | 'folder'>): string {
  if (REMOTE.has(head) || VALIDATORS.has(head)) return ''
  if (RUNNERS.has(head)) {
    let inner = args.find((arg) => !arg.startsWith('-')) ?? ''
    if (inner === 'run') inner = args.slice(args.indexOf('run') + 1).find((arg) => !arg.startsWith('-')) ?? ''
    if (VALIDATORS.has(nameOf(inner))) return ''
    return inner === '' ? `\`${head}\` needs a checking command here.` : `\`${head} ${inner}\` runs whatever it is handed.`
  }
  if (SCRIPT_RUNNERS.has(head)) {
    const positional = args.filter((arg) => !arg.startsWith('-'))
    const script = positional[0] === 'run' && positional.length > 1 ? positional[1] ?? '' : positional[0] ?? ''
    if (CHECK_SCRIPTS.has(script)) return ''
    return script === '' ? `\`${head}\` needs a checking script here.` : `\`${head} ${script}\` is not a checking script.`
  }
  if (FOLDER_WRITERS.has(head) || FILE_WRITERS.has(head)) {
    const paths = args.filter((arg) => !arg.startsWith('-'))
    const isScratch = paths.length > 0 && (FILE_WRITERS.has(head) || paths.every((path) => isInTmp(absolutePath(path, folder))))
    return isScratch ? '' : `\`${head}\` changes files outside /tmp.`
  }
  if (WRAPPERS.has(head) || (SHELLS.has(head) && args.some((arg) => /^-\w*c$/.test(arg)))) return ''
  if (head === 'cmod' || head === 'gh') {
    const words = args.filter((arg) => !arg.startsWith('-')).join(' ')
    const isReading = words === '' || args.includes('--help') || (head === 'cmod' ? CMOD_READERS : GH_READERS).test(words)
    return isReading ? '' : `\`${head} ${words}\` changes something.`
  }
  if (!READERS.has(head)) return `\`${head}\` is not one of the commands a read-only agent runs.`
  const flag = (WRITE_FLAGS[head] ?? []).find((each) => args.some((arg) => arg === each || arg.startsWith(`${each}=`)))
  if (flag !== undefined) return `\`${head} ${flag}\` writes.`
  if (head === 'git') {
    const subcommand = args.find((arg) => !arg.startsWith('-')) ?? ''
    if (GIT_LISTS[subcommand]?.(args.slice(args.indexOf(subcommand) + 1)) === true) return ''
    if (!GIT_READERS.has(subcommand)) return subcommand === '' ? '`git` needs a reporting subcommand here.' : `\`git ${subcommand}\` changes the repository.`
  }
  return ''
}

export function shellOf({ sourceCode }: Context): Shell | undefined {
  const { ast } = sourceCode
  return 'commands' in ast ? ast : undefined
}

export function isInTmp(path: string): boolean {
  return `${realPath(path)}/`.startsWith(`${realPath('/tmp')}/`)
}

export function absolutePath(path: string, folder: string): string {
  const expanded = path.replace(/^["']+|["']+$/g, '').replace(/^~(?=\/|$)/, homedir())
  return normalize(isAbsolute(expanded) ? expanded : join(folder, expanded))
}

export function realPath(path: string): string {
  for (let existing = path; ; existing = dirname(existing)) {
    try {
      return join(realpathSync(existing), relative(existing, path))
    } catch {
      if (dirname(existing) === existing) return path
    }
  }
}
