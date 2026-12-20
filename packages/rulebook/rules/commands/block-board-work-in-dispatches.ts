import { defineRule } from '@cmodjs/rulebook'
import { launchesAgent } from '../../lib/spawn.ts'

const BOARD_WORK = /\/plan-work\b|\/goal\b|\bcmod board (?:label|inbox|schedule|tasks)\b/

function startPrompt(args: readonly string[]): string {
  const [sessions, start, ...rest] = args
  if (sessions !== 'sessions' || start !== 'start') return ''
  for (let i = 0; i < rest.length; i++) {
    const word = rest[i] ?? ''
    if (word === '--') return ''
    if (word.startsWith('--')) {
      if (!word.includes('=')) i++
      continue
    }
    return word
  }
  return ''
}

export default defineRule({
  description: 'Do Board work in your own session, never through a Subagent or a session you start.',
  message: 'Jordan wants each orchestrator to know its own Board, so the session that holds the Board reads, triages, labels, and unblocks it itself.',
  fix: 'Run the Board commands in this session, and give a builder only its build work.',
  files: ['@command', '@spawn'],
  create(context) {
    const call = context.call
    if (call !== undefined && launchesAgent(call)) {
      const prompt = [call.input.prompt, call.input.script, call.input.description].filter((part) => typeof part === 'string').join('\n')
      if (BOARD_WORK.test(prompt)) context.report({ node: context.sourceCode.ast })
      return {}
    }
    return {
      Command(command) {
        if (command.program === 'cmod' && BOARD_WORK.test(startPrompt(command.args))) context.report({ node: command })
      },
    }
  },
})
