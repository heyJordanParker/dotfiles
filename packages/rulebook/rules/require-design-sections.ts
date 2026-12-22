import { defineRule } from '@cmodjs/rulebook'

const FINISHED = ['Problem', 'Modules', 'Capability changes', 'UX changes', 'Precedent', 'Architecture', 'Verification', 'Done when']
const DESIGN = ['Problem', 'Overlaps', 'UX changes', 'Architecture', 'Verification', 'Done when']
const MODULE = ['Capabilities', 'Precedent', 'API changes', 'Depends on']

const headings = (text: string, level: string) =>
  [...text.matchAll(new RegExp(`^${level} (.+?)\\s*$`, 'gm'))].map((match) => match[1] ?? '')
const ordered = (found: string[], needed: string[]) => {
  const places = needed.map((name) => found.indexOf(name))
  return places.every((place, index) => place >= 0 && (index === 0 || place > (places[index - 1] ?? 0)))
}

export default defineRule({
  description: 'Write a design with one section per Module it changes, each with its Capabilities, Precedent, API changes, and Depends on.',
  message:
    'A design needs ## Problem, then one ## <Module> section per Module it changes, then ## Overlaps, ## UX changes, ## Architecture, ## Verification, and ## Done when, in that order. Each Module section holds ### Capabilities, ### Precedent, ### API changes, and ### Depends on, in that order, each with its content or none.',
  files: ['**/docs/designs/*/design.md'],
  create(context) {
    const { text } = context.sourceCode
    const sections = headings(text, '##')
    // Designs written before 2026-12-22 keep the shape they were accepted in.
    if (sections.includes('Modules') && ordered(sections, FINISHED)) return {}
    const modules = text
      .split(/^## /m)
      .slice(1)
      .filter((section, index) => ![...DESIGN, 'Revisions'].includes(sections[index] ?? ''))
    const placed = sections.indexOf('Overlaps') - sections.indexOf('Problem') - 1 === modules.length
    if (!ordered(sections, DESIGN) || modules.length === 0 || !placed || modules.some((module) => !ordered(headings(module, '###'), MODULE)))
      context.report({ node: context.sourceCode.ast })
    return {}
  },
})
