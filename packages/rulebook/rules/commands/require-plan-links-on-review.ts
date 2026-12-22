import { defineRule } from '@cmodjs/rulebook'
import { readThread } from '../../lib/board.ts'

const PLAN = /\[[^\]]+\]\(\/[^)\s]*docs\/(?:plans|designs)\/[^)\s]+\.md\), revision \d+ at [0-9a-f]{7,40}/

export default defineRule({
  description: "Hand a Plan to review only when its thread's first post links the Plan's file, its revision, and its commit.",
  message: "The reviewer and Jordan read the Plan from the thread's first post, as /board says, and this one links no Plan.",
  fix: 'cmod board edit <thread id> "<the triage lines, then Plan: [<name>.md](<the absolute path of docs/plans/<name>.md>), revision <n> at <commit>>", then label stage=review',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread) return
        if (!words.slice(3).some((word) => word === 'stage=review' || word === '--label=stage=review')) return
        const first = readThread(thread, named)
        if (first !== undefined && !PLAN.test(first.text ?? '')) context.report({ node: command })
      },
    }
  },
})
