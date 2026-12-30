import { defineRule } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'
import { landing, releasingChannel } from '../../lib/releases.ts'
import type { Landing } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { proofAcceptedAt } from '../../lib/verdicts.ts'

// Each of these changes what a push later in the same command sends, after the push was judged.
const CHANGES_WHAT_IS_SENT: ReadonlySet<string> = new Set(['commit', 'merge', 'cherry-pick', 'revert', 'am', 'reset', 'switch', 'checkout'])

export default defineRule({
  description: "Push to the development branch only a thread's own branch, once its orchestrator accepted the proof after its last commit.",
  message: '{{ lack }}',
  fix: 'Build the thread as one commit on a branch named after it, push that branch, and hand the thread to your orchestrator as /build says. Once /check-proof accepts it, run git fetch origin && git rebase origin/{{ development }}, then the whole suite, then git push origin <thread id>:{{ development }} as a command of its own.',
  files: ['@command'],
  create(context) {
    const earlier: string[] = []
    return {
      async Command(command) {
        const change = earlier.find((step) => CHANGES_WHAT_IS_SENT.has(step))
        if (command.program === 'git') earlier.push(gitStep(command.args))
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const landed = landing(folder, command)
        if (landed === undefined || (await releasingChannel(folder)) === undefined) return
        const lack = change === undefined ? await lackOf(landed) : `git ${change} earlier in this command changes what this push sends to ${landed.development}.`
        if (lack !== undefined) context.report({ node: command, data: { lack, development: landed.development } })
      },
    }
  },
})

async function lackOf({ development, sendsNothing, stopsAsking, threads }: Landing): Promise<string | undefined> {
  if (sendsNothing) return undefined
  if (threads.length === 0) return `This sends commits to ${development} that no thread owns: a thread's branch is named after it, such as th_abc123, and a commit names its thread with a "Part of @<thread id>" line.`
  for (const { thread, commits } of threads) {
    const acceptedAt = await proofAcceptedAt(await readOf(thread))
    if (acceptedAt === undefined) return `@${thread} has no accepted proof. Its orchestrator sets verdict=accepted on it at stage=verify, once /check-proof holds.`
    const later = commits.filter(({ writtenAt }) => Date.parse(writtenAt) > Date.parse(acceptedAt))
    if (later.length > 0) return `@${thread} has commits written after its proof was accepted, which need /check-proof too: ${later.map(({ subject }) => `"${subject}"`).join(', ')}.`
  }
  if (stopsAsking.length > 0) return `This takes board-check release out of ${stopsAsking.join(', ')}, so a release there would ship unasked. The program that releases asks it with its commit as its first step.`
  return undefined
}

function gitStep(args: readonly string[]): string {
  return args.find((word, index) => !word.startsWith('-') && !['-C', '-c'].includes(args[index - 1] ?? '')) ?? ''
}
