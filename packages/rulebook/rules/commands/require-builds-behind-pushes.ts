import { defineRule } from '@cmodjs/rulebook'
import { boardNamed, readOf } from '../../lib/board.ts'
import { commitsToDevelopment, filesOf, releasingChannel, threadsOf } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { waitsForBuild } from '../../lib/verdicts.ts'

// An agent's own instructions and a design are their owner's to push before any build.
const NO_PRODUCT = /(?:^|\/)(?:\.claude|docs)\/|(?:^|\/)(?:CLAUDE|AGENTS|Domain|Module|Capabilities|UX|Precedent)\.md$/

export default defineRule({
  description: 'Push a build to the development branch only once its thread is at build, with its design accepted.',
  message: '{{ waiting }} never reached build, so nobody accepted the design this push builds.',
  fix: 'Get the design accepted as /write-design step 3 says, then cmod board label <thread id> stage=build and push. Until then, push it to land/<thread id>.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        if (command.program !== 'git' || !command.args.includes('push')) return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        if (releasingChannel(folder) === undefined) return
        const builds = commitsToDevelopment(folder, command.args).filter((commit) => filesOf(folder, commit).some((file) => !NO_PRODUCT.test(file)))
        const threads = new Set(builds.flatMap(({ body }) => threadsOf(body)))
        const named = boardNamed(context.sourceCode.text)
        const reads = await Promise.all([...threads].map(async (thread) => [thread, await readOf(thread, named)] as const))
        const waiting = reads.filter(([, read]) => read !== undefined && waitsForBuild(read)).map(([thread]) => thread)
        if (waiting.length > 0) context.report({ node: command, data: { waiting: waiting.map((thread) => `@${thread}`).join(', ') } })
      },
    }
  },
})
