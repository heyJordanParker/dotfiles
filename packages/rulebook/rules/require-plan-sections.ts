import { defineRule } from '@cmodjs/rulebook'

const SECTIONS = ['Problem', 'Module changes', 'Capability changes', 'UX changes', 'Precedent', 'Architecture', 'Verification', 'Done when']

export default defineRule({
  description: 'Write a Plan with its eight sections, in order.',
  message: 'A Plan needs ## Problem, ## Module changes, ## Capability changes, ## UX changes, ## Precedent, ## Architecture, ## Verification, and ## Done when, in that order, each holding its changes or none.',
  files: ['**/docs/plans/*.md'],
  create(context) {
    const { text } = context.sourceCode
    const places = SECTIONS.map((section) => text.search(new RegExp(`^## ${section}\\s*$`, 'm')))
    if (places.some((place, index) => place < 0 || (index > 0 && place < (places[index - 1] ?? 0)))) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
