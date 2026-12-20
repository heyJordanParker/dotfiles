import { defineRule } from '@cmodjs/rulebook'

const REJECTION = /^\s*(?:VERDICT:\s*)?NOT ACCEPTED\b/

function rejections(thread: string, board: readonly string[]): number {
  const run = Bun.spawnSync(['cmod', 'board', ...board, 'read', thread, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (run.exitCode !== 0) return 0
  try {
    const read = JSON.parse(run.stdout.toString())
    return [read.message, ...(read.replies ?? [])].filter((post) => REJECTION.test(String(post?.text ?? ''))).length
  } catch {
    return 0
  }
}

export default defineRule({
  description: 'Reject a design at most twice, so round 3 is the last.',
  message: 'Round 3 is the last round. It fixes only a break someone hit, named with its fact, and the design ships. A gap found by reasoning closes unfixed.',
  fix: 'cmod board label <thread id> verdict=accepted, then name the break someone hit in the thread',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const words = command.args.map((word) => word.replace(/^#/, ''))
        const at = words.indexOf('--board')
        const board = at < 0 ? [] : words.slice(at, at + 2)
        const rest = at < 0 ? words : [...words.slice(0, at), ...words.slice(at + 2)]
        const [verb, label, id, ...labels] = rest
        if (command.program !== 'cmod' || verb !== 'board' || label !== 'label' || !id || !labels.includes('verdict=rejected')) return
        if (rejections(id, board) >= 2) context.report({ node: command })
      },
    }
  },
})
