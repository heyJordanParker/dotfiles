import { defineRule } from '@cmodjs/rulebook'
import { pushedRelease, releasingChannel } from '../../lib/releases.ts'
import { absolutePath } from '../../lib/shell.ts'
import { releaseLack } from '../../lib/verdicts.ts'

export default defineRule({
  description: 'Publish a version only when each commit it adds names a finished thread, and a release at build or verify only whole.',
  message: 'This releases a version of {{ project }}. {{ lack }}',
  fix: 'A commit names its thread as `Part of @<thread id>`. Finish each thread the version holds, or take its commit out with git revert <the commit>. A bugfix that may not wait for an open release goes out from a patch branch: git switch -c release-<version> <the last version\'s tag>, then git cherry-pick <the bugfix commit>.',
  files: ['@command'],
  create(context) {
    return {
      async Command(command) {
        const cwd = absolutePath(command.folder, context.call?.cwd ?? context.root)
        const publishes = command.program === 'cmod' && command.args[0] === 'publish' && !command.args.some((arg) => arg === '--dry-run' || arg === '--help')
        const pushes = command.program === 'git' && command.args.includes('push')
        if (!publishes && !pushes) return
        const path = publishes ? command.args.slice(1).find((arg) => !arg.startsWith('-')) : undefined
        const folder = path === undefined ? cwd : absolutePath(path, cwd)
        const commit = publishes ? 'HEAD' : pushedRelease(folder, command.args)
        const project = commit && (await releasingChannel(cwd))
        if (!commit || !project) return
        const lack = await releaseLack(project, folder, commit)
        if (lack !== undefined) context.report({ node: command, data: { project, lack } })
      },
    }
  },
})
