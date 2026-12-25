import { defineRule } from '@cmodjs/rulebook'
import { readThread } from '../../lib/board.ts'

const DESIGN = /\[[^\]]+\]\(\/[^)\s]*docs\/designs\/[^)\s]+\.md\), \[revision \d+\]\(https:\/\/[^)\s]*\/[0-9a-f]{7,40}\/[^)\s]+\)/

export default defineRule({
  description: "Hand a design to review only when its thread's first post links the design's file and its revision.",
  message: "The reviewer and Jordan read the design from the thread's first post, as /board says, and this one links no design.",
  fix: 'cmod board edit <thread id> "<the triage lines, then Design: [<name>/design.md](<the absolute path of docs/designs/<name>/design.md>), [revision <n>](<its link on GitHub>)>", then label stage=review',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread) return
        if (!words.slice(3).some((word) => word === 'stage=review' || word === '--label=stage=review')) return
        const first = await readThread(thread, named)
        if (first !== undefined && !DESIGN.test(first.text ?? '')) context.report({ node: command })
      },
    }
  },
})
