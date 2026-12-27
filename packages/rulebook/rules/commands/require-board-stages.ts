import { defineRule } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'

const STAGES = new Set(['triage', 'backlog', 'todo', 'shape', 'design', 'review', 'build', 'verify'])

const UNKNOWN = {
  problem: 'The flow numbers count only triage, backlog, todo, shape, design, review, build, and verify. A finished task is completed, and a release is a task of its own.',
  next: 'cmod board label <thread id> stage=<triage|backlog|todo|shape|design|review|build|verify>',
}

const UNSHAPED = {
  problem: 'A thread is shaped before it is designed, as the Pipeline says, and this one never held stage=shape.',
  next: 'Label it stage=shape and shape it with /shaping, then move it to design.',
}

export default defineRule({
  description: "Label a thread's stage only with one of /board's eight stages, and move a thread to design only once it was at shape.",
  message: '{{ problem }}',
  fix: '{{ next }}',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board' || !writesLabels(command.args)) return
        const stages = command.args
          .map((word) => word.replace(/^--label=/, ''))
          .filter((word) => word.startsWith('stage='))
          .map((word) => word.slice('stage='.length))
        if (stages.some((stage) => !STAGES.has(stage))) {
          context.report({ node: command, data: UNKNOWN })
          return
        }
        if (!stages.includes('design')) return
        const [, verb, thread = ''] = command.args
        if (verb === 'tasks') {
          context.report({ node: command, data: UNSHAPED })
          return
        }
        if (verb !== 'label' || !/^#?th_/.test(thread)) return
        const read = await readOf(thread)
        if (read?.message === undefined) return
        const held = [read.message.labels?.['stage'], ...(read.labelChanges ?? []).filter((change) => change.label === 'stage').map((change) => change.value)]
        if (!held.includes('shape')) context.report({ node: command, data: UNSHAPED })
      },
    }
  },
})

function writesLabels(args: readonly string[]): boolean {
  const [, verb, sub] = args
  return verb === 'label' || verb === 'post' || verb === 'reply' || (verb === 'tasks' && sub === 'create')
}
