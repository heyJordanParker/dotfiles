import { basename, dirname, join } from 'node:path'
import { existsSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'
import { absolutePath } from '../../lib/shell.ts'

const SHARED = new Set(['how-we-work', 'loops'])
const MESSAGE_ID = /^(?:[0-9a-f]{8}-|th_)/
const THREAD_SUFFIX = /-[0-9a-f]{8}(?:-[0-9a-z]+)+$/

export default defineRule({
  description: "File Board work only in your own project's channel or how-we-work.",
  message: "Another project's channel belongs to its Orchestrator, who triages and owns what lands there.",
  fix: 'cmod board tasks create <your channel> "<what you need, and its source>" --label stage=triage --label owner=$CLAUDE_CODE_SESSION_ID --for <its session id>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, verb, sub] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        const words = verb === 'post' ? command.args.slice(2) : verb === 'tasks' && sub === 'create' ? command.args.slice(3) : undefined
        const channel = words?.find((word) => !word.startsWith('-'))
        if (channel === undefined || MESSAGE_ID.test(channel) || SHARED.has(channel)) return
        const own = project(absolutePath(command.folder, context.call?.cwd ?? context.root))
        if (own !== undefined && own !== channel) context.report({ node: command })
      },
    }
  },
})

function project(folder: string): string | undefined {
  for (let dir = folder; dir !== dirname(dir); dir = dirname(dir)) {
    if (existsSync(join(dir, '.git'))) return basename(dir).replace(THREAD_SUFFIX, '')
  }
  return undefined
}
