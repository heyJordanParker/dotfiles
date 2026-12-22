import { defineRule } from '@cmodjs/rulebook'

type LabelChange = { label: string; value: string | null }

export default defineRule({
  description: "Move a thread's due at most twice between blocks.",
  message: 'Move a due only while the Board shows it moved fewer than twice since it was last cleared. The second move for one cause files the cause as its own thread and blocks on it, as /board says.',
  fix: 'cmod board tasks create <your channel> "<the cause>" --label stage=triage --for $CLAUDE_CODE_SESSION_ID, then cmod board tasks block <thread id> "waits on <its id>" --kind <who answers>',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod') return
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, label, thread] = words
        if (board !== 'board' || label !== 'label' || !thread) return
        const due = words.find((word) => word.startsWith('due='))?.slice('due='.length)
        if (!due) return
        const dues = dueValues(thread, named)
        if (dues === undefined || (dues.length >= 3 && dues.at(-1) !== due)) context.report({ node: command })
      },
    }
  },
})

function dueValues(thread: string, board: string[]): string[] | undefined {
  const read = Bun.spawnSync(['cmod', 'board', ...board, 'read', thread, '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (read.exitCode !== 0) return undefined
  try {
    const changes = JSON.parse(read.stdout.toString()).labelChanges as LabelChange[] | undefined
    if (!Array.isArray(changes)) return undefined
    const dues = changes.filter((change) => change.label === 'due').map((change) => change.value)
    return dues.slice(dues.lastIndexOf(null) + 1) as string[]
  } catch {
    return undefined
  }
}
