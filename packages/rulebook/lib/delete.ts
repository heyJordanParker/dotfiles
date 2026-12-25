import { lstatSync, realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, normalize, resolve } from 'node:path'
import type { Command, Context } from '@cmodjs/rulebook'
import { realPath, REMOTE, shellOf } from './shell.ts'

const HOME = homedir()

const FOLDERS: Readonly<Record<string, string>> = {
  HOME,
  PROJECTS_FOLDER: process.env.PROJECTS_FOLDER || `${HOME}/Developer`,
  REFERENCES_FOLDER: process.env.REFERENCES_FOLDER || `${HOME}/Developer/references`,
}

const ALLOWED_PREFIXES: readonly string[] = [
  normalize(join(realpathSync(import.meta.dir), '..', '..', '..')),
  FOLDERS.PROJECTS_FOLDER,
  FOLDERS.REFERENCES_FOLDER,
  `${HOME}/Downloads`,
  `${HOME}/Desktop`,
  `${HOME}/conductor`,
  `${HOME}/.claude`,
  `${HOME}/.local/state/rulebook/sessions`,
]

const ZSH_RUNNERS: ReadonlySet<string> = new Set(['exec', 'time', 'zsh'])

const NO_RCS: ReadonlySet<string> = new Set(['-f', '--no-rcs'])

const FOLDER_PREFIX = /^(?:~|\$(\w+)|\$\{(\w+)\})(?=\/|$)/

const UNPROVABLE = /[$`]|^~/

const GLOB = /[*?[]/

// The temporary folders of Linux and macOS. macOS gives each user one of their own, T, beside that user's caches, C.
const TEMPORARY = /^(?:\/private)?\/(?:tmp|var\/tmp|var\/folders\/\w+\/\w+\/T)(?:\/|$)/

// This Mac can't look at another computer's files, so a path there is judged by its text alone.
const REMOTE_NAME = /^\w(?!.*\.\.)[\w./*?@+:,=%-]*$/

export function skipsTheTrash(context: Context): boolean {
  const commands = shellOf(context)?.commands ?? []
  return commands.some((command) => (command.program === 'find' ? command.args.includes('-delete') : command.program === 'rm' && !runsRemotely(command, commands) && (command.argv[0] !== 'rm' || !runsInZsh(command, commands))))
}

export function deletesOutsideAllowedFolders(context: Context): boolean {
  const cwd = context.call?.cwd ?? context.root
  const commands = shellOf(context)?.commands ?? []
  return commands.some((command) => {
    if (command.program !== 'rm') return false
    const isRemote = runsRemotely(command, commands)
    return operandsOf(command.args).some((operand) => (isRemote ? !isRemoteScratch(operand) : !isAllowed(judgedPath(operand, command.folder, cwd))))
  })
}

function runsRemotely({ runner }: Command, commands: readonly Command[]): boolean {
  const command = runner === undefined ? undefined : commands[runner]
  return command !== undefined && REMOTE.has(command.program)
}

function runsInZsh({ runner }: Command, commands: readonly Command[]): boolean {
  if (runner === undefined) return true
  const command = commands[runner]
  return command !== undefined && ZSH_RUNNERS.has(command.program) && !command.args.some((arg) => NO_RCS.has(arg)) && runsInZsh(command, commands)
}

function operandsOf(args: readonly string[]): readonly string[] {
  const end = args.indexOf('--')
  const options = end < 0 ? args : args.slice(0, end)
  return [...options.filter((arg) => !arg.startsWith('-')), ...(end < 0 ? [] : args.slice(end + 1))]
}

function judgedPath(operand: string, folder: string, cwd: string): string | undefined {
  const target = expanded(operand)
  const where = expanded(folder)
  if (UNPROVABLE.test(target) || UNPROVABLE.test(where)) return undefined
  const glob = target.search(GLOB)
  if (glob < 0) {
    const path = resolve(cwd, where, target)
    return deletesOnlyALink(target, path) ? dirname(path) : path
  }
  const literal = target.slice(0, glob)
  if (target.slice(glob).split('/').includes('..')) return undefined
  const path = resolve(cwd, where, literal)
  return literal === '' || literal.endsWith('/') ? path : dirname(path)
}

function deletesOnlyALink(target: string, path: string): boolean {
  if (/\/\.?$/.test(target)) return false
  try {
    return lstatSync(path).isSymbolicLink()
  } catch {
    return false
  }
}

function expanded(path: string): string {
  return path.replace(FOLDER_PREFIX, (prefix, name, braced) => FOLDERS[name ?? braced ?? 'HOME'] ?? prefix)
}

function isRemoteScratch(path: string): boolean {
  return TEMPORARY.test(path) && REMOTE_NAME.test(path.replace(TEMPORARY, ''))
}

function isAllowed(path: string | undefined): boolean {
  return path !== undefined && (TEMPORARY.test(realPath(path)) || ALLOWED_PREFIXES.some((prefix) => `${path}/`.startsWith(`${prefix}/`)))
}
