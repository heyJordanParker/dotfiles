import { defineRule } from '@cmodjs/rulebook'
import { projectChannel } from '../../lib/board.ts'
import { deployedRelease, pushedRelease, releasingChannel } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { releaseLack } from '../../lib/verdicts.ts'

export default defineRule({
  description: 'Publish a version only from a release thread at build or verify that lists every finished thread it ships.',
  message: 'This releases a version of {{ project }}. {{ lack }}',
  fix: 'cmod board tasks create {{ project }} "<Release <version>, the triage lines, then Ships: with each finished thread>" --label stage=triage --label priority=<urgent|high|medium|low>, then label it stage=build and publish. A release ships the development branch whole, so finish an open thread\'s commit there, or take it out with git revert <the unfinished commit>. A commit names its thread as `Part of @<thread id>`, or is linked in the first post.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const cwd = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const publishes = command.program === 'cmod' && command.args[0] === 'publish' && !command.args.some((arg) => arg === '--dry-run' || arg === '--help')
        const pushes = command.program === 'git' && command.args.includes('push')
        const deployed = deployedRelease(projectChannel(cwd) ?? '', cwd, command.argv, context.sourceCode.text)
        if (!publishes && !pushes && !deployed) return
        const path = publishes ? command.args.slice(1).find((arg) => !arg.startsWith('-')) : undefined
        const folder = path === undefined ? cwd : absolutePath(path, cwd)
        const commit = publishes ? 'HEAD' : (deployed ?? pushedRelease(folder, command.args))
        const project = commit && (await releasingChannel(cwd))
        if (!commit || !project) return
        const lack = await releaseLack(project, folder, commit)
        if (lack !== undefined) context.report({ node: command, data: { project, lack } })
      },
    }
  },
})
