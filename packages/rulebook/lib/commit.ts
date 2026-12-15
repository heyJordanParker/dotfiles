import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Command, Context } from '@cmodjs/rulebook'

const SUBSTITUTED_HEREDOC = /^\$\(cat\s+<<-?\s*(['"]?)(\w+)\1\s*\n([\s\S]*?)\n\s*\2\s*\)$/

const HEREDOC = /<<-?\s*(['"]?)(\w+)\1[^\n]*\n([\s\S]*?)\n\s*\2(?:\n|$)/

export function commitMessages(command: Command, context: Context): readonly string[] {
  if (command.program !== 'git' || command.args[0] !== 'commit') return []
  const paragraphs: string[] = []
  const files: string[] = []
  const args = command.args.slice(1)
  for (let index = 0; index < args.length && args[index] !== '--'; index += 1) {
    const arg = args[index] ?? ''
    if (arg === '-m' || arg === '--message') paragraphs.push(unwrap(args[++index] ?? ''))
    else if (arg.startsWith('--message=')) paragraphs.push(unwrap(arg.slice('--message='.length)))
    else if (arg === '-F' || arg === '--file') files.push(args[++index] ?? '')
    else if (arg.startsWith('--file=')) files.push(arg.slice('--file='.length))
    else if (arg === '-F-') files.push('-')
  }
  const messages = files.map((file) => (file === '-' ? heredocAfter(command, context.sourceCode.text) : readMessage(file, command, context)))
  if (paragraphs.length > 0) messages.unshift(paragraphs.join('\n\n'))
  return messages.filter((message): message is string => message !== undefined)
}

function unwrap(value: string): string {
  return SUBSTITUTED_HEREDOC.exec(value)?.[3] ?? value
}

function heredocAfter(command: Command, text: string): string | undefined {
  const after = text.split('\n').slice(command.lineNumber - 1).join('\n')
  return HEREDOC.exec(after)?.[3]
}

function readMessage(file: string, command: Command, context: Context): string | undefined {
  const path = resolve(context.call?.cwd ?? context.root, command.folder, file)
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined
}
