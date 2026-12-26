import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineRule } from '@cmodjs/rulebook'
import { git } from '../../lib/git.ts'
import { shellOf } from '../../lib/shell.ts'

const FORCE_FLAGS: readonly string[] = ['-f', '--force', '--discard-changes']

const BRANCH_FLAGS: readonly string[] = ['-b', '-B', '--orphan']

export default defineRule({
  description: "Don't check out files from git.",
  message: 'Undo specific lines with the Edit tool. To prove a failure is pre-existing, report the command and its red output instead.',
  files: ['@command'],
  failurePolicy: 'fail',
  matchConditions: [{ name: 'names-checkout', expression: (context) => context.sourceCode.text.includes('checkout') }],
  create(context) {
    const { sourceCode } = context
    const cwd = context.call?.cwd ?? context.root
    let hasCloned = false
    if (shellOf(context)?.commands.length === 0 && /git\s+checkout/.test(sourceCode.text)) context.report({ node: sourceCode.ast })
    return {
      Command(command) {
        if (command.program !== 'git') return
        if (command.args[0] === 'clone') hasCloned = true
        if (command.args[0] !== 'checkout') return
        const args = command.args.slice(1)
        if (args.includes('--ours') || args.includes('--theirs') || args.some((arg) => FORCE_FLAGS.includes(arg))) return
        const folder = resolve(cwd, command.folder)
        if (overwritesFiles(args, folder, hasCloned)) context.report({ node: command })
      },
    }
  },
})

function overwritesFiles(args: readonly string[], folder: string, hasCloned: boolean): boolean {
  if (args.includes('--') || args.some((arg) => arg.startsWith('--pathspec-from-file'))) return true
  if (args.some((arg) => BRANCH_FLAGS.includes(arg))) return false
  const positional = args.filter((arg) => !arg.startsWith('-'))
  const [first] = positional
  if (first === undefined) return false
  return positional.length > 1 || existsSync(resolve(folder, first)) || namesFile(first, folder, hasCloned)
}

// Git restores a file only when the name is one it tracks. A folder that is missing until this command clones into it holds nobody's edits.
function namesFile(name: string, folder: string, hasCloned: boolean): boolean {
  const tracked = name.includes('$') ? undefined : git(folder, 'ls-files', '--', name)
  if (tracked !== undefined) return tracked !== ''
  return !(hasCloned && !folder.includes('$') && !existsSync(folder)) && /[./*?[]/.test(name)
}
