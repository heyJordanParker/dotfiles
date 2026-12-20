import { defineRule } from '@cmodjs/rulebook'

const BOARD_WRITES: readonly (readonly string[])[] = [['post'], ['reply'], ['edit'], ['schedule'], ['tasks', 'create'], ['tasks', 'block'], ['tasks', 'complete']]

const JORDAN = /@(?:\[person(?:\+(?:person|jordan))?\]|person(?:\+(?:person|jordan))?|jordan)(?![\w+\-\]])/i

export default defineRule({
  description: 'Ask Jordan on the Board only with a block of kind jordan, never an @mention.',
  message: 'A post that @mentions Jordan reaches him outside his Inbox, so no block tracks his answer and the thread sits idle after he gives it.',
  fix: 'cmod board tasks block <thread id> "Your question is in #<the id of the post that holds the Proposal>" --kind jordan',
  files: ['@command'],
  create(context) {
    return {
      Command(command) {
        if (command.program !== 'cmod' || command.args[0] !== 'board') return
        if (!BOARD_WRITES.some((words) => words.every((word, index) => command.args[index + 1] === word))) return
        if (command.args.some((arg) => !arg.startsWith('--') && JORDAN.test(unquoted(arg)))) context.report({ node: command })
      },
    }
  },
})

function unquoted(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '')
    .split('\n')
    .filter((line) => !line.trimStart().startsWith('>'))
    .join('\n')
}
