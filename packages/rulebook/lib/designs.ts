import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { git, holdsObject } from './git.ts'
import { agentTagsIn } from './references.ts'

const OPENING = ['Request', 'Related requests', 'Problem', 'Why', 'Goal', 'Current state', 'Root cause', 'Solution', 'Ways', "User's perspective", 'UX', 'Architecture']
// A design that git held before one of these was asked for keeps the sections it was accepted with.
const ADDED = ['Root cause', 'Ways']
const CLOSING = ['Related work', 'Overlaps', 'Verification', 'Done when', 'Revisions']
const MODULE = ['Capabilities', 'Precedent', 'API', 'Depends on']

// The two shapes a design had before the one above. A design that git held by then keeps the shape it was accepted in.
const RESHAPED = '2026-12-24T02:00:00Z'
const MODULES_SHAPE = ['Problem', 'Modules', 'Capability changes', 'UX changes', 'Precedent', 'Architecture', 'Verification', 'Done when']
const OVERLAPS_SHAPE = ['Problem', 'Overlaps', 'UX changes', 'Architecture', 'Verification', 'Done when']
const OLD_MODULE = ['Capabilities', 'Precedent', 'API changes', 'Depends on']

// A design that git held by then keeps its section of build steps.
const UNPLANNED = '2026-12-25T20:00:00Z'

const OUTSIDE_ID = /\bth_[0-9a-z]{12}\b|\bag_[0-9a-z]{12}\b|@[0-9a-f]{8}\b|\b(?=\d*[a-f])[0-9a-f]{8}-[0-9a-z]{3,4}\b(?!-)|\b(?:session|agent)\b[^\n]*\b[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\b/i
const DATE_PREFIX = /^(?:\d{4}-\d{2}-\d{2}|\d{8})(?:[-_]|$)/
const TRANSIENT_LINK = /\]\((?:[^)]*\/)?(?:shaping|frame)\.md(?:[#?][^)]*)?\)|\]\([^)]*\/tmp\/[^)]*\)/i

type Section = { readonly name: string; readonly lines: string[]; readonly parts: Section[] }

export function designProblem(text: string, file: string): string | undefined {
  const filename = basename(file)
  if (filename === 'shaping.md' || filename === 'frame.md') {
    return `Transient shaping file (${filename}) stays in the Scratchpad and is never committed under docs/designs/.`
  }
  const slug = basename(dirname(file))
  if (OUTSIDE_ID.test(slug) || DATE_PREFIX.test(slug)) {
    return `The design folder "${slug}" holds a raw ID or date prefix. Use a short human-readable kebab-case slug (2 to 5 words).`
  }
  if (slug.length > 60 && !isHeld(file)) {
    return `The design folder "${slug}" is ${slug.length} characters (limit 60). Use a short 2 to 5 word kebab-case slug.`
  }
  const transient = TRANSIENT_LINK.exec(text)?.[0]
  if (transient !== undefined) {
    return `It links a transient file (${transient}). A committed design.md is self-contained and never links shaping.md, frame.md, or /tmp/.`
  }
  const sections = sectionsOf(text)
  if (isOldShape(sections) && isHeldBefore(RESHAPED, file)) return undefined
  const isPlanned = sections.some(({ name }) => name === 'Plan')
  if (isPlanned && !isHeldBefore(UNPLANNED, file)) return 'It has ## Plan, and a design names no step or order of its build, because the Builder builds it whole.'
  const names = sections.map(({ name }) => name).filter((name) => name !== 'Plan')
  const unasked = ADDED.filter((name) => !names.includes(name))
  const opening = unasked.length > 0 && isHeld(file) ? OPENING.filter((name) => !unasked.includes(name)) : OPENING
  const missing = [...opening, ...CLOSING].filter((name) => !names.includes(name))
  if (missing.length > 0) return `It has no ${missing.map((name) => `## ${name}`).join(', ')}.`
  const modules = sections.slice(names.indexOf('Architecture') + 1, names.indexOf('Related work'))
  if (names.join('\n') !== [...opening, ...modules.map(({ name }) => name), ...CLOSING].join('\n')) return 'Its sections stand in another order.'
  if (modules.length === 0) return 'It has no section for a Module it changes, between ## Architecture and ## Related work.'
  for (const module of modules) {
    if (!isOrdered(module.parts, MODULE)) return `## ${module.name} needs ### Capabilities, ### Precedent, ### API, and ### Depends on, in that order, each with its content or none.`
  }
  const id = agentTagsIn(text)[0]?.tag ?? OUTSIDE_ID.exec(text)?.[0]
  if (id !== undefined) return `It holds ${id}, which nobody can follow from the repository. Name the work by its file, a person or an agent by name, and leave a Board thread out.`
  return isRevision(text, file) ? undefined : unlisted(modules, file)
}

// The lists a design has to copy whole from each Module's files.
export function withoutCopiedLists(text: string): string {
  const copied = sectionsOf(text).flatMap(({ parts }) => parts.filter(({ name }) => name === 'Capabilities' || name === 'API').map(({ lines }) => lines.join('\n')))
  return copied.reduce((rest, list) => (list === '' ? rest : rest.replace(list, () => '')), text)
}

function sectionsOf(text: string): readonly Section[] {
  const sections: Section[] = []
  let isFenced = false
  for (const line of text.split('\n')) {
    if (/^\s*(?:```|~~~)/.test(line)) isFenced = !isFenced
    const heading = isFenced ? null : /^(##|###) (.+?)\s*$/.exec(line)
    const section = { name: heading?.[2]?.replace('’', "'") ?? '', lines: [], parts: [] }
    if (heading?.[1] === '##') sections.push(section)
    else if (heading) sections.at(-1)?.parts.push(section)
    else (sections.at(-1)?.parts.at(-1) ?? sections.at(-1))?.lines.push(line)
  }
  return sections
}

function isOrdered(found: readonly Section[], needed: readonly string[]): boolean {
  const places = needed.map((needle) => found.findIndex(({ name }) => name === needle))
  return places.every((place, index) => place >= 0 && (index === 0 || place > (places[index - 1] ?? 0)))
}

function isOldShape(sections: readonly Section[]): boolean {
  if (isOrdered(sections, MODULES_SHAPE)) return true
  const modules = sections.filter(({ name }) => ![...OVERLAPS_SHAPE, 'Revisions'].includes(name))
  const isPlaced = sections.findIndex(({ name }) => name === 'Overlaps') - sections.findIndex(({ name }) => name === 'Problem') - 1 === modules.length
  return isOrdered(sections, OVERLAPS_SHAPE) && modules.length > 0 && isPlaced && modules.every(({ parts }) => isOrdered(parts, OLD_MODULE))
}

function isHeldBefore(date: string, file: string): boolean {
  return gitAt(file, 'cat-file', '-e', `HEAD:./${basename(file)}`) !== undefined || Boolean(gitAt(file, 'log', '--all', `--before=${date}`, '--diff-filter=A', '-1', '--format=%h', '--', basename(file)))
}

// On any branch, because a design is committed to a branch of its own before it is built.
function isHeld(file: string): boolean {
  return Boolean(gitAt(file, 'log', '--all', '-1', '--format=%h', '--', basename(file)))
}

// A text git already holds was compared when it was written, and the Module's files have moved on since.
function isRevision(text: string, file: string): boolean {
  const bytes = Buffer.from(text)
  return holdsObject(folderOf(file), createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex'))
}

function unlisted(modules: readonly Section[], file: string): string | undefined {
  const root = gitAt(file, 'rev-parse', '--show-toplevel')
  if (root === undefined) return undefined
  for (const { name, parts } of modules) {
    const [capabilities, , api] = MODULE.map((part) => parts.find((found) => found.name === part)?.lines ?? [])
    const folders = moduleFolders(name, root)
    if (folders.length === 0 && !name.includes(', in ') && (capabilities ?? []).some((line) => /^\s*(?:- )?- \S/.test(line)))
      return `## ${name} names no Module, so its Capabilities can't be compared. Add the Module's folder to the heading, such as ## The program, \`cli\`.`
    const listed = new Set((capabilities ?? []).map(bare))
    const calls = (api ?? []).join('\n')
    const absent = folders.flatMap((folder) => [
      ...entries(join(folder, 'Capabilities.md')).filter((line) => !listed.has(bare(line))),
      ...entries(join(folder, 'Module.md'), 'Public API').filter((line) => !callNames(line).every((call) => calls.includes(call))),
    ])
    if (absent.length > 0) return `## ${name} leaves out ${absent.length} ${absent.length === 1 ? 'line' : 'lines'} of the Module's own files:\n${absent.join('\n')}`
  }
  return undefined
}

const bare = (line: string): string => line.replace(/^[\s+-]+/, '').replace(/\s*\((?:not built|to remove)\)\s*$/, '').trim()

function entries(file: string, section?: string): readonly string[] {
  if (!existsSync(file)) return []
  const text = readFileSync(file, 'utf8')
  const lines = section === undefined ? text.split('\n') : (sectionsOf(text).find(({ name }) => name === section)?.lines ?? [])
  return lines.filter((line) => line.startsWith('- '))
}

function callNames(line: string): readonly string[] {
  const named = line.slice(2).split(/:\s/)[0] ?? ''
  const calls = [...named.matchAll(/`([^`]+)`/g)].map((match) => match[1] ?? '')
  return calls.length > 0 ? calls : [named]
}

function moduleFolders(heading: string, root: string): readonly string[] {
  const projects = process.env.PROJECTS_FOLDER || `${process.env.HOME}/Developer`
  const isFolder = (path: string): boolean => existsSync(path) && statSync(path).isDirectory()
  const paths = [...heading.matchAll(/`([^`]+)`/g)].map((match) => match[1] ?? '')
  const named = (paths.length > 0 ? paths : [heading]).flatMap((path) => [join(root, path), join(projects, path)].filter(isFolder).slice(0, 1))
  if (named.length > 0) return named
  if (heading === basename(root)) return [root]
  const files = gitAt(join(root, '.'), 'ls-files', '--cached', '--others', '--exclude-standard', '--', ':(glob)**/Module.md', ':(glob)**/Capabilities.md')?.split('\n') ?? []
  const folders = [...new Set(files.filter(Boolean).map((path) => dirname(join(root, path))))]
  return folders.filter((folder) => basename(folder) === heading || title(join(folder, 'Module.md')) === heading)
}

function title(file: string): string | undefined {
  return existsSync(file) ? /^# (.+?)\s*$/m.exec(readFileSync(file, 'utf8'))?.[1] : undefined
}

const gitAt = (file: string, ...args: readonly string[]): string | undefined => git(folderOf(file), ...args)

function folderOf(file: string): string {
  let folder = existsSync(file) && statSync(file).isDirectory() ? file : dirname(file)
  while (!existsSync(folder)) folder = dirname(folder)
  return folder
}
