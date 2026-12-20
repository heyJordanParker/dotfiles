import { defineRule } from '@cmodjs/rulebook'

const words = (args: readonly string[]) => args.map((word) => word.replace(/^#/, ''))

export default defineRule({
  description: 'Release a Board claim only in the command that moves its thread to todo or verify, or blocks it.',
  message: 'A released claim leaves a started thread with nobody working it. Move it to todo or verify, or block it on what it waits on, in this command.',
  fix: 'cmod board label <thread id> stage=todo && cmod board tasks release <thread id>',
  files: ['@command'],
  create(context) {
    const moved = new Set<string>()
    for (const command of context.sourceCode.ast.commands) {
      const [board, verb, id, ...rest] = words(command.args)
      if (command.program !== 'cmod' || board !== 'board' || !id) continue
      if (verb === 'label' && (rest.includes('stage=todo') || rest.includes('stage=verify'))) moved.add(id)
      if (verb === 'tasks' && id === 'block' && rest[0]) moved.add(rest[0])
    }
    return {
      Command(command) {
        const [board, tasks, release, id] = words(command.args)
        if (command.program !== 'cmod' || board !== 'board' || tasks !== 'tasks' || release !== 'release' || !id) return
        if (!moved.has(id)) context.report({ node: command })
      },
    }
  },
})
