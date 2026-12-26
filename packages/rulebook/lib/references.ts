// What a text draws on the Board, as cmod reads it. Code draws nothing there, so a check on tags takes it out first.

import { references } from '@cmodjs/rulebook'
import type { ReferenceKind } from '@cmodjs/rulebook'
import { unquoted, withoutCode } from './prose.ts'

export function withoutReferences(text: string, ...kinds: readonly ReferenceKind[]): string {
  const drawn = references(text).filter(({ kind }) => kinds.length === 0 || kinds.includes(kind))
  return drawn.reduceRight((rest, { start, end }) => `${rest.slice(0, start)} ${rest.slice(end)}`, text)
}

export function threadsIn(text: string): readonly string[] {
  return references(text).flatMap(({ kind, id }) => (kind === 'thread' ? [threadOf(id)] : []))
}

// The thread that stands right after each match of a label, such as "Part of:".
export function threadsAfter(label: RegExp, text: string): readonly string[] {
  return [...text.matchAll(label)].flatMap((match) => {
    const rest = text.slice(match.index + match[0].length).split('\n')[0] ?? ''
    const first = references(rest)[0]
    return first?.kind === 'thread' && first.start === 0 ? [threadOf(first.id)] : []
  })
}

// A reply's id is its thread's id and its own part after a dash.
function threadOf(id: string): string {
  return id.split('-')[0] ?? id
}

export function agentTagsIn(text: string): readonly { readonly id: string; readonly tag: string }[] {
  return references(text).flatMap(({ kind, id, start, end }) => (kind === 'agent' && /^[\w-]+$/.test(id) ? [{ id, tag: text.slice(start, end) }] : []))
}

// Names agents write for Jordan. The Board draws them as an agent nobody has.
const JORDAN: ReadonlySet<string> = new Set(['jordan', 'person'])

// The Board also wakes the session whose short id stands after an @, and leaves that text plain.
export function agentsReached(raw: string): readonly string[] {
  const text = withoutCode(raw)
  const short = [...withoutReferences(text).matchAll(/@([0-9a-f]{8})\b(?!-)/g)].map((match) => match[1] ?? '')
  const tagged = agentTagsIn(text).map(({ id }) => id).filter((id) => !JORDAN.has(id.toLowerCase()))
  return [...tagged, ...short]
}

export function hasMention(text: string): boolean {
  return agentsReached(text).length > 0 || tagsJordan(withoutCode(text)) || missesJordan(withoutCode(text))
}

export function mentionsJordan(text: string): boolean {
  return tagsJordan(unquoted(text)) || missesJordan(unquoted(text))
}

// Only his own tag reaches him. The Board reads his name in an agent's tag as an agent of that name, and after an @ as plain text.
export function mistagsJordan(text: string): boolean {
  return missesJordan(unquoted(text))
}

function tagsJordan(text: string): boolean {
  return references(text).some(({ kind }) => kind === 'person')
}

function missesJordan(text: string): boolean {
  const asAgent = references(text).some(({ kind, id }) => kind === 'agent' && JORDAN.has(id.toLowerCase()))
  return asAgent || /@(?:person(?:\+(?:person|jordan))?|jordan)(?![\w+\-\]])/i.test(withoutReferences(text))
}
