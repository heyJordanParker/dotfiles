import { projectChannel } from './board.ts'

// The projects that can release a finished fix from a branch of its own. A project joins once its release does that.
const RELEASES_FROM_A_BRANCH: ReadonlySet<string> = new Set(['cmod-web-ui', 'totalrecall', 'cmod-herdr-ui', 'copium', 'php-sharp'])

// A project's own command that puts a version in front of its users.
const DEPLOYS: Readonly<Record<string, readonly string[]>> = {
  'cmod-herdr-ui': ['bun', 'setup/install.ts'],
  'php-sharp': ['gh', 'workflow', 'run', 'release.yml'],
}

const VERSION_FILES = /(?:^|\/)(?:plugin\.json|marketplace\.json|package\.json|package-lock\.json|bun\.lock|Cargo\.toml|Cargo\.lock|CHANGELOG\.md)$/

type Commit = { readonly id: string; readonly subject: string; readonly body: string }

export function git(folder: string, ...args: string[]): string | undefined {
  const run = Bun.spawnSync(['git', '-C', folder, ...args], { stdout: 'pipe', stderr: 'ignore' })
  return run.exitCode === 0 ? run.stdout.toString().trim() : undefined
}

// The commit a project's own deploy command releases: the one a named CI run checked, or the one checked out.
export function deployedRelease(project: string, folder: string, argv: readonly string[]): string | undefined {
  if (!DEPLOYS[project]?.every((word, index) => argv[index] === word)) return undefined
  const run = argv.map((word) => /^(?:-f)?land=(\d+)$/.exec(word)?.[1]).find((id) => id !== undefined)
  if (run === undefined) return 'HEAD'
  const view = Bun.spawnSync(['gh', 'run', 'view', run, '--json', 'headSha', '--jq', '.headSha'], { cwd: folder, stdout: 'pipe', stderr: 'ignore' })
  return view.exitCode === 0 ? view.stdout.toString().trim() : 'HEAD'
}

export function releasingChannel(folder: string): string | undefined {
  const channel = projectChannel(folder)
  return channel !== undefined && RELEASES_FROM_A_BRANCH.has(channel) ? channel : undefined
}

// The commit a push releases: it moves the production branch forward, or it goes to the default or a release
// branch and its version has no tag yet.
export function pushedRelease(folder: string, args: readonly string[]): string | undefined {
  const words = args.slice(args.indexOf('push') + 1)
  if (words.includes('--dry-run') || words.includes('-n') || words.includes('--delete')) return undefined
  const current = git(folder, 'branch', '--show-current') ?? ''
  const specs = words.filter((word) => !word.startsWith('-')).slice(1)
  for (const spec of specs.length > 0 ? specs : [current]) {
    const [from = '', to = from] = spec.replace(/^\+/, '').split(':')
    const branch = (to === 'HEAD' ? current : to).replace(/^refs\/heads\//, '')
    const newest = git(folder, 'rev-parse', '--abbrev-ref', 'origin/HEAD')?.replace(/^origin\//, '') ?? 'main'
    if (branch === 'production' && !isRollback(folder, from)) return from
    if (branch !== newest && !branch.startsWith('release-')) continue
    const version = versionAt(folder, from)
    if (version !== undefined && git(folder, 'rev-parse', '--verify', '--quiet', `refs/tags/v${version}`) === undefined) return from
  }
  return undefined
}

function isRollback(folder: string, commit: string): boolean {
  return git(folder, 'merge-base', '--is-ancestor', commit, 'origin/production') !== undefined
}

function versionAt(folder: string, commit: string): string | undefined {
  try {
    return JSON.parse(git(folder, 'show', `${commit}:.claude-plugin/plugin.json`) ?? '').version
  } catch {
    return undefined
  }
}

// The commits a version adds to the last one, without those the last one already holds as a cherry-pick.
export function commitsSinceLastVersion(folder: string, commit: string): readonly Commit[] {
  const production = git(folder, 'rev-parse', '--verify', '--quiet', 'refs/remotes/origin/production')
  const last = production || git(folder, 'tag', '--list', 'v*', '--sort=-v:refname')?.split('\n')[0]
  if (!last) return []
  const log = git(folder, 'log', '--no-merges', '--cherry-pick', '--right-only', '--format=%H%x1f%s%x1f%b%x1e', `${last}...${commit}`) ?? ''
  return log.split('\x1e').map((entry) => entry.trim().split('\x1f')).filter(([id]) => id).map(([id = '', subject = '', body = '']) => ({ id, subject, body }))
}

export function onlyRaisesTheVersion(folder: string, commit: Commit): boolean {
  const files = (git(folder, 'show', '--name-only', '--format=', commit.id) ?? '').split('\n').filter(Boolean)
  return files.length > 0 && files.every((file) => VERSION_FILES.test(file))
}
