import { defineRule } from '@cmodjs/rulebook'
import { asksJordan, isAssignee, postedArgs, readThread, withVariables } from '../../lib/board.ts'

export default defineRule({
  description: 'Block a thread, or ask Jordan in it, only once its due is off.',
  message: 'A blocked thread waits for somebody else, so its due shows its Owner late for nothing. This one is due {{ due }}.',
  fix: 'cmod board label {{ id }} --unset due && <the same command>. You set a new due when you claim the thread again.',
  files: ['@command'],
  create(context) {
    const line = context.sourceCode.text
    const cleared = new Set<string>()
    const threadIn = (word = '') => /^#?(th_[0-9a-z]+)/.exec(withVariables(word, line))?.[1] ?? ''
    return {
      async Command(command) {
        const [board, verb, first, second] = command.args
        if (command.program !== 'cmod' || board !== 'board') return
        if (verb === 'label' && command.args.some((word, index) => word === '--unset=due' || (word === '--unset' && command.args[index + 1] === 'due'))) cleared.add(threadIn(first))
        const blocks = verb === 'tasks' && first === 'block'
        const asks = verb === 'reply' && postedArgs(command, line).slice(3).some(asksJordan)
        const id = threadIn(blocks ? second : first)
        if ((!blocks && !asks) || id === '' || cleared.has(id)) return
        const thread = await readThread(id)
        const due = thread?.labels?.['due']
        if (!due || !thread?.task || thread.channel === undefined) return
        // Only its Owner may change a thread's labels.
        const session = context.call?.session
        if (session !== undefined && thread.task.for && !(await isAssignee(id, thread.channel, session))) return
        context.report({ node: command, data: { due, id } })
      },
    }
  },
})
