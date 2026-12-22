import { defineRule } from '@cmodjs/rulebook'
import { boardJson, boardReader } from '../../lib/board.ts'
import { commitsSinceLastVersion, deployedRelease, onlyRaisesTheVersion, pushedRelease, releasingChannel } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { lackOf, readOf, shipped } from '../../lib/verdicts.ts'
import type { Read } from '../../lib/verdicts.ts'

export default defineRule({
  description: 'Publish a version only from a release thread at build that lists every finished thread it ships.',
  message: 'This releases a version of {{ project }}. {{ lack }}',
  fix: 'cmod board tasks create {{ project }} "<Release <version>, the triage lines, then Ships: with each finished thread>" --label stage=triage, then label it stage=build and publish. Leave unfinished work out: git switch -c release-<version> <the last version\'s tag>, then git cherry-pick <the commits of each finished thread>. A project that never cuts a branch runs git revert <the unfinished commit> instead. A commit names its thread as `Part of #<thread id>`, or is linked in the first post.',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        const cwd = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const publishes = command.program === 'cmod' && command.args[0] === 'publish' && !command.args.some((arg) => arg === '--dry-run' || arg === '--help')
        const pushes = command.program === 'git' && command.args.includes('push')
        const project = releasingChannel(cwd)
        const deployed = project && deployedRelease(project, cwd, command.argv)
        if (!publishes && !pushes && !deployed) return
        const path = publishes ? command.args.slice(1).find((arg) => !arg.startsWith('-')) : undefined
        const folder = path === undefined ? cwd : absolutePath(path, cwd)
        const commit = publishes ? 'HEAD' : deployed ? deployed : project && pushedRelease(folder, command.args)
        if (project === undefined || !commit) return
        const board = /(?:^|\s)CMOD_BOARD=(\S+)/.exec(context.sourceCode.text)?.[1]
        const named = board === undefined ? [] : ['--board', board]
        const lack = releaseLack(project, folder, commit, context.call?.session, named)
        if (lack !== undefined) context.report({ node: command, data: { project, lack } })
      },
    }
  },
})

function releaseLack(project: string, folder: string, commit: string, session: string | undefined, named: readonly string[]): string | undefined {
  const release = releaseThread(project, named)
  if (release === undefined) return 'No open thread at build lists what it ships under `Ships:`.'
  const mover = boardReader(session, named)
  const ships = shipped(release)
  const unfinished = ships.map((id) => [id, lackOf(id, mover, named)] as const).filter(([, lack]) => lack !== undefined)
  if (unfinished.length > 0) return `Its thread lists ${unfinished.map(([id, lack]) => `#${id}, which ${lack}`).join(', and ')}.`
  const text = release.message?.text ?? ''
  const left = commitsSinceLastVersion(folder, commit).filter(({ id, subject, body }) => {
    const listed = ships.some((thread) => `${subject}\n${body}`.includes(`#${thread}`))
    return !listed && !text.includes(id.slice(0, 7)) && !onlyRaisesTheVersion(folder, { id, subject, body })
  })
  return left.length === 0 ? undefined : `It holds commits that its thread #${release.message?.id} leaves out: ${left.map(({ id, subject }) => `${id.slice(0, 7)} "${subject}"`).join(', ')}.`
}

function releaseThread(project: string, named: readonly string[]): Read | undefined {
  const found = boardJson([...named, 'read', project, '--label', 'stage=build', '--limit', '50', '--json'])
  const threads: readonly { readonly id?: string; readonly text?: string; readonly message?: { readonly id?: string; readonly text?: string } }[] = found?.messages ?? found?.threads ?? found ?? []
  const ids = threads.map((thread) => thread.message ?? thread).filter((thread) => /^Ships:/m.test(thread.text ?? '')).map((thread) => thread.id ?? '')
  return ids.map((id) => readOf(id, named)).find((read) => read?.message?.task?.state !== undefined && !['completed', 'canceled'].includes(read.message.task.state) && shipped(read).length > 0)
}
