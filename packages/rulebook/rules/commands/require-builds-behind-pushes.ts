import { defineRule } from '@cmodjs/rulebook'
import { boardNamed } from '../../lib/board.ts'
import { commitsToDevelopment, filesOf, releasingChannel } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { readOf, waitsForBuild } from '../../lib/verdicts.ts'

// An agent's own instructions and a design are their owner's to push before any build.
const NO_PRODUCT = /(?:^|\/)(?:\.claude|docs)\/|(?:^|\/)(?:CLAUDE|AGENTS|Domain|Module|Capabilities|UX|Precedent)\.md$/

export default defineRule({
  description: 'Push a build to the development branch only once its thread is at build, with its design accepted.',
  message: '{{ waiting }} never reached build, so nobody accepted the design this push builds.',
  fix: 'Get the design accepted as /write-design step 3 says, then cmod board label <thread id> stage=build and push. Until then, push it to land/<thread id>.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'git' || !command.args.includes('push')) return
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        if (releasingChannel(folder) === undefined) return
        const builds = commitsToDevelopment(folder, command.args).filter((commit) => filesOf(folder, commit).some((file) => !NO_PRODUCT.test(file)))
        const threads = new Set(builds.flatMap(({ body }) => [...body.matchAll(/^Part of:?\s+#(th_[a-z0-9]+)/gim)].map((match) => match[1] as string)))
        const named = boardNamed(context.sourceCode.text)
        const waiting = [...threads].filter((thread) => {
          const read = readOf(thread, named)
          return read !== undefined && waitsForBuild(read)
        })
        if (waiting.length > 0) context.report({ node: command, data: { waiting: waiting.map((thread) => `#${thread}`).join(', ') } })
      },
    }
  },
})
