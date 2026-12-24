// Inside a commit git hands its hooks these, and with them it takes any folder for the top of the repository.
const COMMIT_VARIABLES: ReadonlySet<string> = new Set(['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_PREFIX'])

export function git(folder: string, ...args: readonly string[]): string | undefined {
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !COMMIT_VARIABLES.has(name)))
  const run = Bun.spawnSync(['git', '-C', folder, ...args], { env, stdout: 'pipe', stderr: 'ignore' })
  return run.exitCode === 0 ? run.stdout.toString().trim() : undefined
}
