import { projectChannel } from './board.ts'

// The projects that can release a finished fix without the unfinished work around it. A project joins once its
// release does that.
const RELEASES_FINISHED_WORK_ALONE: ReadonlySet<string> = new Set(['cmod-web-ui', 'totalrecall', 'cmod-herdr-ui', 'copium', 'php-sharp', 'dent', 'constructor'])

// The commit each project's own deploy command puts in front of its users, or undefined for any other command.
const DEPLOYS: Readonly<Record<string, (argv: readonly string[], folder: string) => string | undefined>> = {
  'cmod-herdr-ui': (argv) => (starts(argv, 'bun', 'setup/install.ts') ? 'HEAD' : undefined),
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
    const words = /^(?:ba|z)?sh$/.test(argv[0] ?? '') ? argv.slice(1) : argv
    if (/(?:^|\/)\.claude\/loop\/deploy\.sh$/.test(words[0] ?? '')) return words[1]
    return /(?:^|\/)kamal$/.test(words[0] ?? '') && words[1] === 'deploy' ? (optionOf(words, '--version') ?? 'HEAD') : undefined
  },
}

const VERSION_FILES = /(?:^|\/)(?:plugin\.json|marketplace\.json|package\.json|package-lock\.json|bun\.lock|Cargo\.toml|Cargo\.lock|CHANGELOG\.md)$/

type Commit = { readonly id: string; readonly subject: string; readonly body: string }

export function git(folder: string, ...args: string[]): string | undefined {
  const run = Bun.spawnSync(['git', '-C', folder, ...args], { stdout: 'pipe', stderr: 'ignore' })
  return run.exitCode === 0 ? run.stdout.toString().trim() : undefined
}

export function deployedRelease(project: string, folder: string, argv: readonly string[]): string | undefined {
  return DEPLOYS[project]?.(argv, folder)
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

export function releasingChannel(folder: string): string | undefined {
  const channel = projectChannel(folder)
  return channel !== undefined && RELEASES_FINISHED_WORK_ALONE.has(channel) ? channel : undefined
}

// The commit a push releases. Where a production branch holds what users run, only moving it forward releases.
// Elsewhere it is a push to the default or a release branch whose version has no tag yet.
export function pushedRelease(folder: string, args: readonly string[]): string | undefined {
  const words = args.slice(args.indexOf('push') + 1)
  if (words.includes('--dry-run') || words.includes('-n') || words.includes('--delete')) return undefined
  const production = productionOf(folder)
  const current = git(folder, 'branch', '--show-current') ?? ''
  const specs = words.filter((word) => !word.startsWith('-')).slice(1)
  for (const spec of specs.length > 0 ? specs : [current]) {
    const [from = '', to = from] = spec.replace(/^\+/, '').split(':')
    const branch = (to === 'HEAD' ? current : to).replace(/^refs\/heads\//, '')
    const newest = git(folder, 'rev-parse', '--abbrev-ref', 'origin/HEAD')?.replace(/^origin\//, '') ?? 'main'
    if (branch === 'production' && !isReleased(folder, from)) return from
    if (production !== undefined) continue
    if (branch !== newest && !branch.startsWith('release-')) continue
    const version = versionAt(folder, from)
    if (version !== undefined && git(folder, 'rev-parse', '--verify', '--quiet', `refs/tags/v${version}`) === undefined) return from
  }
  return undefined
}

// A rollback goes to an older commit of production, and a version with a tag passed this check when it was deployed.
function isReleased(folder: string, commit: string): boolean {
  return git(folder, 'merge-base', '--is-ancestor', commit, 'origin/production') !== undefined || Boolean(git(folder, 'tag', '--list', 'v*', '--points-at', commit))
}

function productionOf(folder: string): string | undefined {
  return git(folder, 'rev-parse', '--verify', '--quiet', 'refs/remotes/origin/production')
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
  const last = productionOf(folder) || git(folder, 'tag', '--list', 'v*', '--sort=-v:refname')?.split('\n')[0]
  if (!last) return []
  const log = git(folder, 'log', '--no-merges', '--cherry-pick', '--right-only', '--format=%H%x1f%s%x1f%b%x1e', `${last}...${commit}`) ?? ''
  const commits = log.split('\x1e').map((entry) => entry.trim().split('\x1f')).filter(([id]) => id).map(([id = '', subject = '', body = '']) => ({ id, subject, body }))
  const undone = new Set<string>()
  for (const { id, body } of commits) {
    const reverted = /This reverts commit ([0-9a-f]{7,40})/.exec(body)?.[1]
    const target = reverted && !undone.has(id) ? commits.find((commit) => commit.id.startsWith(reverted)) : undefined
    if (target) undone.add(id).add(target.id)
  }
  return commits.filter(({ id }) => !undone.has(id))
}

export function onlyRaisesTheVersion(folder: string, commit: Commit): boolean {
  const files = (git(folder, 'show', '--name-only', '--format=', commit.id) ?? '').split('\n').filter(Boolean)
  return files.length > 0 && files.every((file) => VERSION_FILES.test(file))
}
