import { defineRule } from '@cmodjs/rulebook'

const OURS = 'heyjordanparker'

export default defineRule({
  description: "Don't open a pull request on our own repositories.",
  message: 'We push our own work to the development branch with no pull request: validate in your checkout, git pull --rebase origin <development branch>, git push origin HEAD:<development branch>.',
  fix: 'A pull request to a repository we do not own names it: gh pr create --repo <owner>/<repository>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const [pr, create, ...rest] = command.args
        if (command.program !== 'gh' || pr !== 'pr' || create !== 'create') return
        const repository = repositoryOf(rest)
        if (!repository || repository.toLowerCase().split('/')[0] === OURS) context.report({ node: command })
      },
    }
  },
})

function repositoryOf(args: readonly string[]): string | undefined {
  for (const [index, arg] of args.entries()) {
    if (arg === '--repo' || arg === '-R') return args[index + 1]
    if (arg.startsWith('--repo=')) return arg.slice('--repo='.length)
    if (arg.startsWith('-R') && arg.length > 2) return arg.slice(2)
  }
  return undefined
}
