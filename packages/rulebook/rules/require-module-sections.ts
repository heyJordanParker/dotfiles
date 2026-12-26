import { defineRule } from '@cmodjs/rulebook'

export default defineRule({
  description: "Write a Module.md with its name, its Public API, and the Modules it depends on, as /module-files' Template does.",
  message: 'A Module.md opens with # <the Module>, then holds ## Public API and ## Depends on, in that order.',
  files: ['**/Module.md'],
  create(context) {
    const { text } = context.sourceCode
    const api = text.search(/^## Public API\s*$/m)
    const depends = text.search(/^## Depends on\s*$/m)
    if (!/^# \S/.test(text) || api < 0 || depends < api) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
