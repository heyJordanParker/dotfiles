import type { Command } from '@cmodjs/rulebook'
import { hasChannel, projectChannel } from './board.ts'
import { git } from './git.ts'
import { threadsAfter } from './references.ts'
import { isInTmp } from './shell.ts'

// The words with which a project's release program asks bin/board-check whether its commit may ship.
const RELEASE_ASK = 'board-check release'

// The commit each project's own deploy command puts in front of its users, or undefined for any other command. A
// project's line goes once its own release program asks board-check.
const DEPLOYS: Readonly<Record<string, (argv: readonly string[], folder: string, line: string) => string | undefined>> = {
  'cmod-herdr-ui': (argv, _folder, line) => (starts(argv, 'bun', 'setup/install.ts') && installsIntoJordansHerdr(line) ? 'HEAD' : undefined),
  'php-sharp': (argv, folder) => {
    if (!starts(argv, 'gh', 'workflow', 'run', 'release.yml')) return undefined
    const run = argv.map((word) => /^(?:-f)?land=(\d+)$/.exec(word)?.[1]).find((id) => id !== undefined)
    return (run && commitOfRun(folder, run)) || 'HEAD'
  },
  dent: (argv, folder) => {
    if (!starts(argv, 'dnt', 'deploy') || argv.some((word) => /^--(?:check|rollback|help)\b/.test(word))) return undefined
    if (!['production', undefined].includes(optionOf(argv, '--destination'))) return undefined
    const version = /'version'\s*=>\s*'([^']+)'/.exec(git(folder, 'show', 'HEAD:config/app.php') ?? '')?.[1]
    return (version && git(folder, 'rev-parse', '--verify', '--quiet', `refs/tags/v${version}^{commit}`)) || 'HEAD'
  },
  constructor: (argv) => {
    const words = withoutShell(argv)
    if (/(?:^|\/)\.claude\/loop\/deploy\.sh$/.test(words[0] ?? '')) return words[1]
    return /(?:^|\/)kamal$/.test(words[0] ?? '') && words[1] === 'deploy' ? (optionOf(words, '--version') ?? 'HEAD') : undefined
  },
}

const VERSION_FILES = /(?:^|\/)(?:plugin\.json|marketplace\.json|package\.json|package-lock\.json|bun\.lock|Cargo\.toml|Cargo\.lock|CHANGELOG\.md)$/

const THREAD_BRANCH = /^th_[a-z0-9]{12}$/

type Commit = { readonly id: string; readonly writtenAt: string; readonly subject: string; readonly body: string }

export function deployedRelease(project: string, folder: string, argv: readonly string[], line: string): string | undefined {
  return DEPLOYS[project]?.(argv, folder, line)
}

// A test Herdr keeps its home under /tmp, and HERDR_APP_HOME right before the install names it.
function installsIntoJordansHerdr(line: string): boolean {
  const installs = [...line.matchAll(/(?:\bHERDR_APP_HOME=(\S+)\s+)?\bbun\s+setup\/install\.ts\b/g)]
  return installs.length === 0 || installs.some(([, home]) => home === undefined || !isInTmp(home))
}

function withoutShell(argv: readonly string[]): readonly string[] {
  return /^(?:ba|z)?sh$/.test(argv[0] ?? '') ? argv.slice(1) : argv
}

function starts(argv: readonly string[], ...words: string[]): boolean {
  return words.every((word, index) => argv[index] === word)
}

function optionOf(argv: readonly string[], name: string): string | undefined {
  const at = argv.findIndex((word) => word === name || word.startsWith(`${name}=`))
  return at < 0 ? undefined : argv[at] === name ? argv[at + 1] : argv[at]?.slice(name.length + 1)
}

function commitOfRun(folder: string, run: string): string | undefined {
  const view = Bun.spawnSync(['gh', 'run', 'view', run, '--json', 'headSha', '--jq', '.headSha'], { cwd: folder, stdout: 'pipe', stderr: 'ignore' })
  return view.exitCode === 0 ? view.stdout.toString().trim() : undefined
}

// The project of a folder when it releases versions: it has a channel on the Board, and a production branch or a version's tag.
export async function releasingChannel(folder: string): Promise<string | undefined> {
  const channel = projectChannel(folder)
  return channel !== undefined && lastVersion(folder) && (await hasChannel(channel)) ? channel : undefined
}

function lastVersion(folder: string): string | undefined {
  return git(folder, 'rev-parse', '--verify', '--quiet', 'refs/remotes/origin/production') || git(folder, 'tag', '--list', 'v*', '--sort=-v:refname')?.split('\n')[0]
}

// Whether a push reaches only the branch checked out here, and that branch is a thread's own.
export function pushesOwnThread(folder: string, args: readonly string[]): boolean {
  const current = git(folder, 'branch', '--show-current') ?? ''
  return THREAD_BRANCH.test(current) && !args.includes('--mirror') && !args.includes('--all') && pushes(folder, args).every(({ branch }) => branch === current)
}

// Each commit a push sends, with the branch it goes to.
export function pushes(folder: string, args: readonly string[]): readonly { readonly from: string; readonly branch: string }[] {
  const words = args.slice(args.indexOf('push') + 1)
  if (words.includes('--dry-run') || words.includes('-n') || words.includes('--delete')) return []
  const current = git(folder, 'branch', '--show-current') ?? ''
  const specs = words.filter((word) => !word.startsWith('-')).slice(1)
  return (specs.length > 0 ? specs : [current]).map((spec) => {
    const [from = '', to = from] = spec.replace(/^\+/, '').split(':')
    return { from, branch: (to === 'HEAD' ? current : to).replace(/^refs\/heads\//, '') }
  })
}

// The commit a push releases: it moves the production branch forward, or it goes to a release branch and its
// version has no tag yet. A push to a development branch never releases.
export function pushedRelease(folder: string, args: readonly string[]): string | undefined {
  for (const { from, branch } of pushes(folder, args)) {
    if (branch === 'production' && !isReleased(folder, from)) return from
    if (!branch.startsWith('release-')) continue
    const version = versionAt(folder, from)
    if (version !== undefined && git(folder, 'rev-parse', '--verify', '--quiet', `refs/tags/v${version}`) === undefined) return from
  }
  return undefined
}

export type Landing = {
  readonly development: string
  readonly sendsNothing: boolean
  readonly stopsAsking: readonly string[]
  readonly threads: readonly { readonly thread: string; readonly commits: readonly Commit[] }[]
}

// What a push or GitHub's merge call adds to the development branch, and the threads whose branches hold it. A branch that is
// not named after a thread names none. PHP#'s merge script names its thread, and this clone may lack that thread's branch.
export function landing(folder: string, { program, args, argv }: Pick<Command, 'program' | 'args' | 'argv'>): Landing | undefined {
  const [script = '', merged] = withoutShell(argv)
  const isMergeScript = /(?:^|\/)sharp\/bin\/merge$/.test(script)
  const merge = mergeCall(argv)
  if (!isMergeScript && merge === undefined && !(program === 'git' && args.includes('push'))) return undefined
  const upstream = git(folder, 'rev-parse', '--abbrev-ref', 'origin/HEAD')
  if (!upstream) return undefined
  const development = upstream.replace(/^origin\//, '')
  if (isMergeScript) {
    if (!merged?.startsWith('th_')) return undefined
    return landsThread(folder, upstream, development, merged, git(folder, 'for-each-ref', '--sort=-committerdate', '--count=1', '--format=%(refname)', `refs/remotes/origin/land/${merged}-*`))
  }
  if (merge !== undefined) {
    if (![development, undefined].includes(merge.base)) return undefined
    const branch = remoteBranch(folder, merge.head)
    const thread = /th_[a-z0-9]{12}/.exec(branch)?.[0]
    if (thread === undefined) return { development, sendsNothing: false, stopsAsking: [], threads: [] }
    return landsThread(folder, upstream, development, thread, git(folder, 'rev-parse', '--verify', '--quiet', `refs/remotes/origin/${branch}`))
  }
  const sent = pushes(folder, args).find(({ branch }) => branch === development)
  if (sent === undefined) return undefined
  const tip = git(folder, 'rev-parse', '--verify', '--quiet', `${sent.from}^{commit}`)
  if (tip === undefined) return { development, sendsNothing: false, stopsAsking: [], threads: [] }
  return { development, sendsNothing: git(folder, 'rev-list', '--count', `${upstream}..${tip}`) === '0', stopsAsking: stopsAsking(folder, upstream, tip), threads: threadsEndingAt(folder, upstream, tip) }
}

function landsThread(folder: string, upstream: string, development: string, thread: string, tip: string | undefined): Landing {
  return { development, sendsNothing: false, stopsAsking: tip ? stopsAsking(folder, upstream, tip) : [], threads: [{ thread, commits: tip ? commitsIn(folder, `${upstream}..${tip}`) : [] }] }
}

// What GitHub's merge call, `gh api repos/<owner>/<repository>/merges`, merges into which branch. A field that stands in a
// file is undefined.
function mergeCall(argv: readonly string[]): { readonly base?: string; readonly head?: string } | undefined {
  const call = argv.slice(argv.indexOf('gh'))
  if (call[0] !== 'gh' || call[1] !== 'api' || !call.some((word) => /^\/?repos\/[^/]+\/[^/]+\/merges$/.test(word))) return undefined
  const field = (name: string) => call.map((word) => new RegExp(`^(?:-[fF]|--(?:raw-)?field=)?${name}=(.*)$`, 's').exec(word)?.[1]).find((value) => value !== undefined)
  return { base: field('base'), head: field('head') }
}

// GitHub takes a branch or a commit as what it merges.
function remoteBranch(folder: string, head = ''): string {
  if (!/^[0-9a-f]{40}$/.test(head)) return head.replace(/^refs\/heads\//, '')
  const holding = git(folder, 'for-each-ref', `--points-at=${head}`, '--format=%(refname:lstrip=3)', 'refs/remotes/origin') ?? ''
  return holding.split('\n').find((name) => /th_[a-z0-9]{12}/.test(name)) ?? ''
}

// The files a landing takes the release's question out of, when it leaves the project fewer of them. A renamed program still
// asks, and prose that names the command asks nothing.
function stopsAsking(folder: string, upstream: string, tip: string): readonly string[] {
  const start = git(folder, 'merge-base', upstream, tip)
  const changed = start && git(folder, 'diff', '--no-renames', '--name-only', `-S${RELEASE_ASK}`, start, tip, '--', '.', ':(exclude)*.md')
  if (!changed) return []
  const files = changed.split('\n')
  const asks = (commit: string) => files.map((file) => (git(folder, 'show', `${commit}:${file}`) ?? '').split(RELEASE_ASK).length - 1)
  const [before, after] = [asks(start), asks(tip)]
  const total = (counts: readonly number[]) => counts.reduce((sum, count) => sum + count, 0)
  return total(after) < total(before) ? files.filter((_, index) => (after[index] ?? 0) < (before[index] ?? 0)) : []
}

// Small threads built one on the other reach the tip together, and each commit belongs to the first branch that holds it.
function threadsEndingAt(folder: string, upstream: string, tip: string): Landing['threads'] {
  const heads = git(folder, 'for-each-ref', '--format=%(refname:short) %(objectname)', `--merged=${tip}`, `--no-merged=${upstream}`, 'refs/heads/th_*')
  const branches = (heads ?? '').split('\n').map((line) => line.split(' ')).filter(([name = '']) => THREAD_BRANCH.test(name))
  if (!branches.some(([, head]) => head === tip)) return []
  const held = new Set<string>()
  return branches
    .map(([thread = '', head]) => ({ thread, commits: commitsIn(folder, `${upstream}..${head}`) }))
    .sort((one, other) => one.commits.length - other.commits.length)
    .map(({ thread, commits }) => {
      const own = commits.filter(({ id }) => !held.has(id))
      own.forEach(({ id }) => held.add(id))
      return { thread, commits: own }
    })
}

export function commitsIn(folder: string, range: string, ...options: string[]): readonly Commit[] {
  const log = git(folder, 'log', '--no-merges', ...options, '--format=%H%x1f%aI%x1f%s%x1f%b%x1e', range) ?? ''
  return log.split('\x1e').map((entry) => entry.trim().split('\x1f')).filter(([id]) => id).map(([id = '', writtenAt = '', subject = '', body = '']) => ({ id, writtenAt, subject, body }))
}

export function filesOf(folder: string, commit: Commit): readonly string[] {
  return (git(folder, 'show', '--name-only', '--format=', commit.id) ?? '').split('\n').filter(Boolean)
}

// A rollback goes to an older commit of production, and a version with a tag passed this check when it was deployed.
function isReleased(folder: string, commit: string): boolean {
  return git(folder, 'merge-base', '--is-ancestor', commit, 'origin/production') !== undefined || Boolean(git(folder, 'tag', '--list', 'v*', '--points-at', commit))
}

function versionAt(folder: string, commit: string): string | undefined {
  try {
    return JSON.parse(git(folder, 'show', `${commit}:.claude-plugin/plugin.json`) ?? '').version
  } catch {
    return undefined
  }
}

// The commits a version adds to the last one, without those the last one already holds as a cherry-pick, and
// without a commit and its revert when the version holds both.
export function commitsSinceLastVersion(folder: string, commit: string): readonly Commit[] {
  const last = lastVersion(folder)
  if (!last) return []
  const commits = commitsIn(folder, `${last}...${commit}`, '--cherry-pick', '--right-only')
  const undone = new Set<string>()
  for (const { id, body } of commits) {
    const reverted = /This reverts commit ([0-9a-f]{7,40})/.exec(body)?.[1]
    const target = reverted && !undone.has(id) ? commits.find((commit) => commit.id.startsWith(reverted)) : undefined
    if (target) undone.add(id).add(target.id)
  }
  return commits.filter(({ id }) => !undone.has(id))
}

// PHP# raises its version in the message of a commit that changes no file.
export function onlyRaisesTheVersion(folder: string, commit: Commit): boolean {
  return filesOf(folder, commit).every((file) => VERSION_FILES.test(file))
}

export function threadsOf(body: string): readonly string[] {
  return threadsAfter(/^Part of:?\s+/gim, body)
}
