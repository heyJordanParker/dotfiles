import { execFile } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)

export type Program = { pid: number; command: string; session: string; family: number[] }

type Running = { parent: number; started: string; command: string }

const STAYS_UP = /^\/(Applications|System|usr\/(libexec|sbin))\/|\/\.local\/share\/cmod\/|^\S*\/hc |^(\S*\/)?(op daemon|keyboxd|gpg-agent)\b/

export async function programsLeftRunning(): Promise<Program[]> {
  const running = await runningPrograms()
  const recorded = recordedSessions(running)
  const orphans = [...running].filter(([, { parent, command }]) => parent === 1 && !command.startsWith('(') && !STAYS_UP.test(command))
  const environments = await environmentsOf(orphans.map(([pid]) => pid))
  return orphans.flatMap(([pid, { command }]) => {
    const environment = (environments.get(pid) ?? '').slice(command.length)
    const session = / CLAUDE_CODE_SESSION_ID=([\w-]+)/.exec(environment)?.[1] ?? recorded.get(pid)
    return session === undefined ? [] : [{ pid, command, session, family: familyOf(pid, running) }]
  })
}

function familyOf(pid: number, running: ReadonlyMap<number, Running>): number[] {
  const family = [pid]
  for (const member of family) family.push(...[...running].filter(([, { parent }]) => parent === member).map(([child]) => child))
  return family
}

async function runningPrograms(): Promise<Map<number, Running>> {
  const programs = new Map<number, Running>()
  const table = await ps(['-ww', '-U', String(process.getuid?.()), '-o', 'pid=,ppid=,lstart=,command='])
  for (const [, pid, parent, started = '', command = ''] of table.matchAll(/^\s*(\d+)\s+(\d+)\s+(\S+\s+\S+\s+\S+\s+\S+\s+\d{4})\s+(.*?)\s*$/gm)) {
    programs.set(Number(pid), { parent: Number(parent), started, command })
  }
  return programs
}

async function environmentsOf(pids: readonly number[]): Promise<Map<number, string>> {
  if (pids.length === 0) return new Map()
  const lines = (await ps(['eww', '-o', 'pid=,command=', '-p', pids.join(',')])).matchAll(/^\s*(\d+) (.*)$/gm)
  return new Map([...lines].map(([, pid, command = '']) => [Number(pid), command]))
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
