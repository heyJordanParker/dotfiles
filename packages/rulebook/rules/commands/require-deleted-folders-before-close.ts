import { existsSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: "Close a thread only after deleting its temporary folder, /tmp/<the thread's id>.",
  message: "This thread's temporary folder is still on the disk every agent shares: {{ folder }}.",
  fix: 'Attach the Evidence the thread names with `cmod board reply {{ thread }} "<text>" --attach <path>`, then run `rm -r {{ folder }}` as a command of its own, and close the thread.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [board, tasks, close = '', id = ''] = command.args
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || !['complete', 'cancel'].includes(close)) return
        const thread = /^#?(th_[a-z0-9]+)$/.exec(id)?.[1]
        const folder = `/tmp/${thread}`
        if (thread !== undefined && existsSync(folder)) context.report({ node: command, data: { folder, thread } })
      },
    }
  },
})
