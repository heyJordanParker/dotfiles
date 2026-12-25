import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, readThread } from '../../lib/board.ts'

const UNSTARTED = new Set(['triage', 'backlog', 'todo'])

export default defineRule({
  description: 'Claim a Board thread only at a started stage, design, review, build, or verify, and with a due.',
  message: '{{ lack }}',
  fix: 'cmod board label <thread id> stage=<design|build> due=<when it is verified, as YYYY-MM-DDTHH:MMZ> && cmod board tasks claim <thread id>',
  files: ['@command'],
  create(context) {
    const line = context.sourceCode.text
    const setsStage = /\bstage=(?:design|review|build|verify)\b/.test(line)
    const setsDue = /\bdue=\S/.test(line)
    return {
      async Command(command) {
        const [board, tasks, claim, id = ''] = command.args
        if ((setsStage && setsDue) || command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || claim !== 'claim' || !/^#?th_/.test(id)) return
        const thread = await readThread(id, boardNamed(line))
        if (thread === undefined) return
        const stage = thread.labels?.['stage'] ?? ''
        const lacks = [
          ...(!setsStage && UNSTARTED.has(stage) ? [`It still says ${stage}, so everyone reads this thread as work nobody started.`] : []),
          ...(!setsDue && !thread.labels?.['due'] ? ['It holds no due, so nobody sees when its work is to be done, or that it runs late.'] : []),
        ]
        if (lacks.length > 0) context.report({ node: command, data: { lack: lacks.join(' ') } })
      },
    }
  },
})
