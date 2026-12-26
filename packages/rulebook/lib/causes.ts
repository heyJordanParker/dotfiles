// Reads whether a text holds the cause of its Problem, as /root-cause-analysis writes it.

import { postedArgs, readOf, recordOf } from './board.ts'
import type { Read } from './board.ts'
import { unquoted } from './prose.ts'
import { threadsAfter } from './references.ts'

// It never says what is missing. 10 of 10 agents opened the Skill after these words, and 2 of 11 after a refusal that listed what to add.
export const WITHOUT_ITS_SKILL = {
  problem: 'This was not made by the steps of /root-cause-analysis.',
  next: 'Open that Skill and every Skill it names again, do each step exactly and carefully, and send what comes out.',
}

const LABEL = /^\s*(?:[-*+]\s+|\d+[.)]\s+|#+\s+)?[*_]*(?:the )?root cause\b[*_]*\s*(?::|is\b|$)/i

// A line that starts with the root cause, or the words anywhere under a heading that names a cause.
export function showsCause(text: string): boolean {
  let section = 0
  for (const line of unquoted(text).split('\n')) {
    if (LABEL.test(line)) return true
    const level = /^#+(?=\s)/.exec(line)?.[0].length ?? 0
    if (level > 0 && /\bcauses?\b/i.test(line)) section = level
    else if (level > 0 && level <= section) section = 0
    else if (section > 0 && /\broot cause\b/i.test(line)) return true
  }
  return false
}

type Command = { readonly program: string; readonly args: readonly string[] }

// A release ships work that was judged before. Its title alone tells one whose `Ships:` list is still missing.
function isRelease(text: string): boolean {
  return /^Ships:/m.test(text) || /^\W*release\b.*\d+\.\d+/i.test(text.split('\n')[0] ?? '')
}

// A thread that was at build before stays as it is, a part has the cause of its design's thread, and a cause the same command writes counts.
export async function hasCause(read: Read, commands: readonly Command[], line: string): Promise<boolean> {
  if (isRelease(recordOf(read)?.text ?? '') || stands(read)) return true
  const id = recordOf(read)?.id
  const edits = commands.filter(({ program, args }) => program === 'cmod' && args[0] === 'board' && args.includes('edit') && args.some((arg) => arg.replace(/^#/, '') === id))
  if (edits.some((edit) => postedArgs(edit, line).some((text) => text.includes('$') || showsCause(text)))) return true
  const design = threadsAfter(/^Part of:\s*/gm, recordOf(read)?.text ?? '')[0]
  if (design === undefined) return false
  const parent = await readOf(design)
  return parent?.message === undefined || stands(parent)
}

function stands(read: Read): boolean {
  return showsCause(recordOf(read)?.text ?? '') || (read.labelChanges ?? []).some(({ label, value }) => label === 'stage' && value === 'build')
}
