import { defineRule } from '@cmodjs/rulebook'
import { readOf, threadsAt } from '../../lib/board.ts'
import type { Read } from '../../lib/board.ts'
import { commitsSinceLastVersion, deployedRelease, onlyRaisesTheVersion, pushedRelease, releasingChannel } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { shipped, unfinishedOf } from '../../lib/verdicts.ts'

export default defineRule({
  description: 'Publish a version only from a release thread at build that lists every finished thread it ships, and names every open thread it holds a part of.',
  message: 'This releases a version of {{ project }}. {{ lack }}',
  fix: 'cmod board tasks create {{ project }} "<Release <version>, the triage lines, then Ships: with each finished thread>" --label stage=triage --label priority=<urgent|high|medium|low>, then label it stage=build and publish. When it holds a part of an open thread that no user can reach yet, or that is finished, checked, and helps users now, name that thread in the first post, with what the release holds of it. Leave out every other part, and each one that waits for Jordan\'s approval: git switch -c release-<version> <the last version\'s tag>, then git cherry-pick <the commits of each finished thread>. A project that never cuts a branch runs git revert <the unfinished commit> instead. A commit names its thread as `Part of @<thread id>`, or is linked in the first post.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const cwd = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const publishes = command.program === 'cmod' && command.args[0] === 'publish' && !command.args.some((arg) => arg === '--dry-run' || arg === '--help')
        const pushes = command.program === 'git' && command.args.includes('push')
        const project = releasingChannel(cwd)
        const deployed = project && deployedRelease(project, cwd, command.argv, context.sourceCode.text)
        if (!publishes && !pushes && !deployed) return
        const path = publishes ? command.args.slice(1).find((arg) => !arg.startsWith('-')) : undefined
        const folder = path === undefined ? cwd : absolutePath(path, cwd)
        const commit = publishes ? 'HEAD' : deployed ? deployed : project && pushedRelease(folder, command.args)
        if (project === undefined || !commit) return
        const lack = await releaseLack(project, folder, commit)
        if (lack !== undefined) context.report({ node: command, data: { project, lack } })
      },
    }
  },
})

async function releaseLack(project: string, folder: string, commit: string): Promise<string | undefined> {
  const release = await releaseThread(project)
  if (release === undefined) return 'No open thread at build lists what it ships under `Ships:`.'
  const ships = shipped(release)
  const unfinished = await unfinishedOf(ships)
  if (unfinished.length > 0) return `Its thread lists ${unfinished.map(([id, lack]) => `@${id}, which ${lack}`).join(', and ')}.`
  const text = release.message?.text ?? ''
  const named = new Set(threadIdsIn(text))
  const left = commitsSinceLastVersion(folder, commit).filter(({ id, subject, body }) => {
    const isNamed = threadIdsIn(`${subject}\n${body}`).some((thread) => named.has(thread))
    return !isNamed && !text.includes(id.slice(0, 7)) && !onlyRaisesTheVersion(folder, { id, subject, body })
  })
  return left.length === 0 ? undefined : `It holds commits that its thread @${release.message?.id} leaves out: ${left.map(({ id, subject }) => `${id.slice(0, 7)} "${subject}"`).join(', ')}.`
}

// A reply's id names a post, never its thread.
function threadIdsIn(text: string): readonly string[] {
  return text.match(/\bth_[a-z0-9]+\b(?!-)/g) ?? []
}

async function releaseThread(project: string): Promise<Read | undefined> {
  const releases = (await threadsAt(project, 'build')).filter(({ text }) => /^Ships:/m.test(text ?? ''))
  const reads = await Promise.all(releases.map(({ id = '' }) => readOf(id)))
  return reads.find((read) => read?.message?.task?.state !== undefined && !['completed', 'canceled'].includes(read.message.task.state) && shipped(read).length > 0)
}
