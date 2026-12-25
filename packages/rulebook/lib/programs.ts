import { execFile } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)

export type Program = { pid: number; command: string; session: string; family: number[] }

type Running = { parent: number; started: string; command: string; environment: string }

// A browser starts its crash handler without a parent, and the handler exits with the browser.
const STAYS_UP = /^\/(Applications|System|usr\/(libexec|sbin))\/|\/\.local\/share\/cmod\/|^\S*\/hc |^(\S*\/)?(op daemon|keyboxd|gpg-agent)\b|^((?! -).)*\/chrome_crashpad_handler\b/

export async function programsLeftRunning(): Promise<Program[]> {
  const running = await runningPrograms()
  const recorded = recordedSessions(running)
  const orphans = [...running].filter(([, { parent, command }]) => parent === 1 && !command.startsWith('(') && !STAYS_UP.test(command))
  return orphans.flatMap(([pid, { command, environment }]) => {
    const session = /(?:^| )CLAUDE_CODE_SESSION_ID=([\w-]+)/.exec(environment)?.[1] ?? recorded.get(pid)
    return session === undefined ? [] : [{ pid, command, session, family: familyOf(pid, running) }]
  })
}

function familyOf(pid: number, running: ReadonlyMap<number, Running>): number[] {
  const family = [pid]
  for (const member of family) family.push(...[...running].filter(([, { parent }]) => parent === member).map(([child]) => child))
  return family
}

// Every agent waits for this at the end of each turn, so it reads one list, once. `ps -p` takes 0.1 seconds for each number it is given.
// ps prints the environment after the arguments, so the first `NAME=` ends the command.
async function runningPrograms(): Promise<Map<number, Running>> {
  const programs = new Map<number, Running>()
  const table = await ps(['eww', '-U', String(process.getuid?.()), '-o', 'pid=,ppid=,lstart=,command='])
  for (const [, pid, parent, started = '', line = ''] of table.matchAll(/^\s*(\d+)\s+(\d+)\s+(\S+\s+\S+\s+\S+\s+\S+\s+\d{4})\s+(.*?)\s*$/gm)) {
    const end = line.search(/ [A-Za-z_]\w*=/)
    const [command, environment] = end < 0 ? [line, ''] : [line.slice(0, end), line.slice(end + 1)]
    programs.set(Number(pid), { parent: Number(parent), started, command, environment })
  }
  return programs
}

function recordedSessions(running: ReadonlyMap<number, Running>): Map<number, string> {
  const folder = join(homedir(), '.local/state/agent-leftovers')
  const sessions = new Map<number, string>()
  for (const session of filesIn(folder)) {
    const file = join(folder, session)
    const lines = readFileSync(file, 'utf8').split('\n').filter((line) => line.trim() !== '')
    const alive = lines.filter((line) => {
      const [, pid, started] = /^\s*(\d+)\s+(.+?)\s*$/.exec(line) ?? []
      if (started === undefined || running.get(Number(pid))?.started !== started) return false
      sessions.set(Number(pid), session)
      return true
    })
    if (alive.length === 0) rmSync(file, { force: true })
    else if (alive.length < lines.length) writeFileSync(file, `${alive.join('\n')}\n`)
  }
  return sessions
}

function filesIn(folder: string): string[] {
  try {
    return readdirSync(folder)
  } catch {
    return []
  }
}

async function ps(args: readonly string[]): Promise<string> {
  try {
    const { stdout } = await run('ps', args, { env: { ...process.env, LC_ALL: 'C', TZ: 'UTC' }, maxBuffer: 64 * 1024 * 1024 })
    return stdout
  } catch (error) {
    return (error as { stdout?: string }).stdout ?? ''
  }
}
