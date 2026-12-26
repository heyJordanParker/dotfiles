import { defineRule } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'
import { filesOf, landing, releasingChannel, threadsOf } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { waitsForBuild } from '../../lib/verdicts.ts'

// An agent's own instructions and a design are their owner's to push before any build.
const NO_PRODUCT = /(?:^|\/)(?:\.claude|docs)\/|(?:^|\/)(?:CLAUDE|AGENTS|Domain|Module|Capabilities|UX|Precedent)\.md$/

export default defineRule({
  description: 'Push a build to the development branch only once its thread is at build, with its design accepted.',
  message: '{{ waiting }} never reached build, so nobody accepted the design it builds.',
  fix: 'Get the design accepted as /write-design step 3 says, then cmod board label <thread id> stage=build and land it. Until then, push it to land/<thread id>.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        if (releasingChannel(folder) === undefined) return
        const landed = landing(folder, command)
        if (landed === undefined) return
        const builds = landed.commits?.filter((commit) => filesOf(folder, commit).some((file) => !NO_PRODUCT.test(file)))
        if (builds?.length === 0) return
        const named = (builds ?? []).flatMap(({ body }) => threadsOf(body))
        const threads = new Set(landed.thread === undefined ? named : [landed.thread, ...named])
        const reads = await Promise.all([...threads].map(async (thread) => [thread, await readOf(thread)] as const))
        const waiting = reads.filter(([, read]) => read !== undefined && waitsForBuild(read)).map(([thread]) => thread)
        if (waiting.length > 0) context.report({ node: command, data: { waiting: waiting.map((thread) => `@${thread}`).join(', ') } })
      },
    }
  },
})
