import type { Command, Context } from '@cmodjs/rulebook'
import { REMOTE, shellOf } from './shell.ts'

const ZSH_RUNNERS: ReadonlySet<string> = new Set(['exec', 'time', 'zsh'])

const NO_RCS: ReadonlySet<string> = new Set(['-f', '--no-rcs'])

// The temporary folders of Linux and macOS. macOS gives each user one of their own, T, beside that user's caches, C.
const TEMPORARY = /^(?:\/private)?\/(?:tmp|var\/tmp|var\/folders\/\w+\/\w+\/T)(?:\/|$)/

// This Mac can't look at another computer's files, so a path there is judged by its text alone.
const REMOTE_NAME = /^\w(?!.*\.\.)[\w./*?@+:,=%-]*$/

export function skipsTheTrash(context: Context): boolean {
  const commands = shellOf(context)?.commands ?? []
  return commands.some((command) => (command.program === 'find' ? command.args.includes('-delete') : command.program === 'rm' && !runsRemotely(command, commands) && (command.argv[0] !== 'rm' || replacesTheShell(command, commands) || !runsInZsh(command, commands))))
}

export function deletesOutsideTemporaryFoldersElsewhere(context: Context): boolean {
  const commands = shellOf(context)?.commands ?? []
  return commands.some((command) => command.program === 'rm' && runsRemotely(command, commands) && operandsOf(command.args).some((operand) => !isRemoteScratch(operand)))
}

function runsRemotely({ runner }: Command, commands: readonly Command[]): boolean {
  const command = runner === undefined ? undefined : commands[runner]
  return command !== undefined && REMOTE.has(command.program)
}

// exec looks for a program and never for our function.
function replacesTheShell({ runner }: Command, commands: readonly Command[]): boolean {
  return runner !== undefined && commands[runner]?.program === 'exec'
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

function isRemoteScratch(path: string): boolean {
  return TEMPORARY.test(path) && REMOTE_NAME.test(path.replace(TEMPORARY, ''))
}
