import { defineRule } from '@cmodjs/rulebook'

const STAGES = new Set(['triage', 'backlog', 'todo', 'design', 'review', 'build', 'verify', 'release'])

export default defineRule({
  description: "Label a thread's stage only with one of /board's eight stages.",
  message: 'The flow numbers count only triage, backlog, todo, design, review, build, verify, and release.',
  fix: 'cmod board label <thread id> stage=<triage|backlog|todo|design|review|build|verify|release>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board' || !writesLabels(command.args)) return
        const stages = command.args
          .map((word) => word.replace(/^--label=/, ''))
          .filter((word) => word.startsWith('stage='))
          .map((word) => word.slice('stage='.length))
        if (stages.some((stage) => !STAGES.has(stage))) context.report({ node: command })
      },
    }
  },
})

function writesLabels(args: readonly string[]): boolean {
  const [, verb, sub] = args
  return verb === 'label' || verb === 'post' || verb === 'reply' || (verb === 'tasks' && sub === 'create')
}
