import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, isAssignee, postedArgs, readThread, reportsToJordan, withVariables } from '../../lib/board.ts'

export default defineRule({
  description: "Report finished work to Jordan only in that work's own thread, never in another agent's task where he raised it.",
  message: "This thread is another agent's task: {{ title }}. Jordan follows that one task here, so a report on other work hides both from him.",
  fix: 'cmod board reply <the thread id of the work you finished> "@[person] #report <the report>", and cmod board react <the id of his post here> thumbs_up. An answer to his question on this thread\'s own work: cmod board reply <the id of his post> "@[person] #answer <the answer>"',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const line = context.sourceCode.text
        const [board, reply, target = '', ...rest] = postedArgs(command, line)
        const session = context.call?.session
        if (command.program !== 'cmod' || board !== 'board' || reply !== 'reply' || session === undefined || !rest.some(reportsToJordan)) return
        const id = /^#?(th_[0-9a-z]+)/.exec(withVariables(target, line))?.[1]
        if (id === undefined) return
        const named = boardNamed(line)
        const thread = await readThread(id, named)
        if (thread?.channel === undefined || !thread.task?.for || (await isAssignee(id, thread.channel, session, named))) return
        context.report({ node: command, data: { title: (thread.text ?? '').split('\n')[0]?.replace(/\*/g, '') ?? id } })
      },
    }
  },
})
