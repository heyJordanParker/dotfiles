import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: "Write UX.md as places holding one section per User interaction, each with what the User sees and where it goes, as /module-files' Template does.",
  message: 'UX.md groups interactions under # <place>, and each ## <interaction> holds a Sees: line and a Goes to: line.',
  files: ['**/UX.md'],
  create(context) {
    const { text } = context.sourceCode
    const sections = text.split(/^## /m).slice(1)
    const whole = /^# \S/m.test(text) && sections.length > 0 && sections.every((section) => /^Sees: \S/m.test(section) && /^Goes to: \S/m.test(section))
    if (!whole) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
