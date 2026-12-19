import { basename, dirname, join } from 'node:path'
import { existsSync } from 'node:fs'

const THREAD_SUFFIX = /-[0-9a-f]{8}(?:-[0-9a-z]+)+$/

export const SHARED_CHANNELS: ReadonlySet<string> = new Set(['how-we-work', 'loops'])

export function projectChannel(folder: string): string | undefined {
  for (let dir = folder; dir !== dirname(dir); dir = dirname(dir)) {
    if (existsSync(join(dir, '.git'))) return basename(dir).replace(THREAD_SUFFIX, '')
  }
  return undefined
}

export function threadChannel(thread: string, board: readonly string[] = []): string | undefined {
  const read = Bun.spawnSync(['cmod', 'board', ...board, 'read', thread, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (read.exitCode !== 0) return undefined
  try {
    return JSON.parse(read.stdout.toString()).message?.channel
  } catch {
    return undefined
  }
}
