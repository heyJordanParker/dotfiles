import { defineRule } from '@cmodjs/rulebook'

const setsWake = (args: readonly string[]) =>
  args.some((word, i) => {
    const label = args[i - 1] === '--label' ? word : word.startsWith('--label=') ? word.slice('--label='.length) : word
    return label.startsWith('wake=')
  })

export default defineRule({
  description: 'Hand a Board thread to a session by @mentioning it, never with a wake label.',
  message: 'A post that @mentions a session reaches it and resumes it when it has ended, so the wake label is a second way to do the same thing.',
  fix: 'cmod board reply <the id of the post it is about> "@<its handle, the first 8 characters of its session id> <the step it takes>"',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program === 'cmod' && command.args[0] === 'board' && setsWake(command.args.slice(1))) {
          context.report({ node: command })
        }
      },
    }
  },
})
