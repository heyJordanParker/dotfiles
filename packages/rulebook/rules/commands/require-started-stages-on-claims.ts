import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, readThread } from '../../lib/board.ts'

const UNSTARTED = new Set(['triage', 'backlog', 'todo'])

export default defineRule({
  description: 'Claim a Board thread only at a started stage: design, review, build, or verify.',
  message: 'It still says {{ stage }}, so everyone reads this thread as work nobody started.',
  fix: 'cmod board label <thread id> stage=<design|build> && cmod board tasks claim <thread id> --lease 1h',
  files: ['@command'],
  create(context) {
    const isStarting = /\bstage=(?:design|review|build|verify)\b/.test(context.sourceCode.text)
    return {
      Command(command) {
        const [board, tasks, claim, id = ''] = command.args
        if (isStarting || command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || claim !== 'claim' || !/^#?th_/.test(id)) return
        const stage = readThread(id, boardNamed(context.sourceCode.text))?.labels?.['stage'] ?? ''
        if (UNSTARTED.has(stage)) context.report({ node: command, data: { stage } })
      },
    }
  },
})
