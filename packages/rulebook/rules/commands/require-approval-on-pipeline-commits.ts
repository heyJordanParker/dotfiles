import { readFileSync } from 'node:fs'
import { defineRule } from '@cmodjs/rulebook'
import type { Command } from '@cmodjs/rulebook'
import { readOf } from '../../lib/board.ts'
import { commitMessages } from '../../lib/commit.ts'
import { git } from '../../lib/git.ts'
import { absolutePath } from '../../lib/shell.ts'

const PIPELINE_SKILLS = ['triage', 'root-cause-analysis', 'write-design', 'review-design', 'present', 'build', 'check-proof', 'board']

const SKILL_FILE = new RegExp(`^packages/(?:agents|claude)/skills/(?:${PIPELINE_SKILLS.join('|')})/`)

const GLOBAL_CLAUDE = 'packages/claude/CLAUDE.md'

const PIPELINE_SECTIONS = ['Pipeline', 'Who decides']

const APPROVED = /^Approved:\s*@?#?(th_[0-9a-z]+-[0-9a-z]+)\s*$/m

export default defineRule({
  description: 'Commit a change to the Pipeline only with a line naming the post where Jordan said yes.',
  message: '{{ lack }}',
  fix: 'Add a line "Approved: <post>" to the commit message, with the post where Jordan said yes to this change.',
  files: ['@command'],
  create(context) {
    const added: string[] = []
    return {
      async Command(command) {
        const folder = absolutePath(command.folder, context.call?.cwd ?? context.root)
        if (command.program === 'git' && command.args[0] === 'add') added.push(...command.args.slice(1).filter((arg) => !arg.startsWith('-')))
        if (command.program !== 'git' || command.args[0] !== 'commit') return
        const changed = pipelineFiles(folder, command, added)
        if (changed.length === 0) return
        const lack = await lackOf(commitMessages(command, context), changed)
        if (lack !== undefined) context.report({ node: command, data: { lack } })
      },
    }
  },
})

// Each Pipeline file the commit changes. What `git add` earlier in the same command and `-a` take in is read from the worktree, the rest from the index.
function pipelineFiles(folder: string, command: Command, added: readonly string[]): readonly string[] {
  const top = git(folder, 'rev-parse', '--show-toplevel')
  if (top === undefined) return []
  const staged = lines(git(top, 'diff', '--cached', '--name-only'))
  const fromWorktree = [
    ...(command.args.some((arg) => arg === '-a' || arg === '--all' || /^-[a-zA-Z]*a/.test(arg)) ? lines(git(top, 'diff', '--name-only')) : []),
    ...(added.length > 0 ? [...lines(git(folder, 'diff', '--name-only', '--', ...added)), ...lines(git(folder, 'ls-files', '--others', '--exclude-standard', '--full-name', '--', ...added))] : []),
  ]
  const files = new Set([...staged, ...fromWorktree])
  return [...files].filter((file) => (file === GLOBAL_CLAUDE ? sectionsChanged(top, fromWorktree.includes(file)) : SKILL_FILE.test(file)))
}

function sectionsChanged(top: string, fromWorktree: boolean): boolean {
  const before = git(top, 'show', `HEAD:${GLOBAL_CLAUDE}`) ?? ''
  const after = fromWorktree ? readFileSync(`${top}/${GLOBAL_CLAUDE}`, 'utf8') : (git(top, 'show', `:${GLOBAL_CLAUDE}`) ?? '')
  return PIPELINE_SECTIONS.some((name) => section(before, name) !== section(after, name))
}

function section(text: string, name: string): string {
  const start = text.split('\n').findIndex((line) => line.trim() === `# ${name}`)
  if (start === -1) return ''
  const rest = text.split('\n').slice(start + 1)
  const end = rest.findIndex((line) => /^# /.test(line))
  return rest.slice(0, end === -1 ? undefined : end).join('\n').trim()
}

async function lackOf(messages: readonly string[], changed: readonly string[]): Promise<string | undefined> {
  const what = `This commit changes the Pipeline (${changed.join(', ')}), which is Jordan's.`
  const post = messages.map((message) => APPROVED.exec(message)?.[1]).find((id) => id !== undefined)
  if (post === undefined) return `${what} Add "Approved: <post>" with the post where he said yes.`
  const read = await readOf(post)
  if (read === undefined) return `${what} The Board did not answer for ${post}, so nobody can see that Jordan said yes.`
  const found = [read.message, ...(read.replies ?? [])].find((one) => one?.id === post)
  if (found === undefined) return `${what} The Board has no post ${post}.`
  if (found.author?.kind === 'person' && found.by?.actor === 'person') return undefined
  return `${what} ${post} is by ${found.author?.name ?? 'somebody else'}, not Jordan. Name the post where he said yes.`
}

function lines(output: string | undefined): readonly string[] {
  return (output ?? '').split('\n').filter((line) => line !== '')
}
