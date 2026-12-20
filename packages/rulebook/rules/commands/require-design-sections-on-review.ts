import { defineRule } from '@cmodjs/rulebook'

const SECTIONS = ['Module changes', 'Capability changes', 'UX changes', 'Architecture']

const opens = (text: string, section: string): number => text.search(new RegExp(`^\\W*${section}`, 'm'))

export default defineRule({
  description: 'Hand a Plan to review only when its post holds its Module, Capability, UX, and Architecture sections.',
  message: "The Plan post needs Module changes, Capability changes, UX changes, and Architecture, in that order, each listing every change or none, as /write-plan says, so each decision's Owner finds its part.",
  fix: 'cmod board edit <the Plan post id> "<the Plan, with ## Module changes, ## Capability changes, ## UX changes, and ## Architecture>", then label stage=review',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const at = command.args.indexOf('--board')
        const named = at < 0 ? [] : command.args.slice(at, at + 2)
        const words = at < 0 ? command.args : command.args.filter((_, index) => index !== at && index !== at + 1)
        const [board, label, thread] = words
        if (command.program !== 'cmod' || board !== 'board' || label !== 'label' || !thread) return
        if (!words.slice(3).some((word) => word === 'stage=review' || word === '--label=stage=review')) return
        const posts = postsOf(thread, named)
        if (posts === undefined) return
        const design = posts.filter((text) => opens(text, 'Module changes') >= 0).at(-1)
        const places = design === undefined ? [] : SECTIONS.map((section) => opens(design, section))
        const ordered = places.length === SECTIONS.length && places.every((place, index) => place >= 0 && (index === 0 || place > (places[index - 1] ?? 0)))
        if (!ordered) context.report({ node: command })
      },
    }
  },
})

function postsOf(thread: string, board: string[]): string[] | undefined {
  const read = Bun.spawnSync(['cmod', 'board', ...board, 'read', thread.replace(/^#/, ''), '--json'], { stdout: 'pipe', stderr: 'ignore' })
  if (read.exitCode !== 0) return undefined
  try {
    const data = JSON.parse(read.stdout.toString())
    return [data.message?.text ?? '', ...(data.replies ?? []).map((reply: { text?: string }) => reply.text ?? '')]
  } catch {
    return undefined
  }
}
