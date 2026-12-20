import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineRule } from '@cmodjs/rulebook'

const FILES = ['Module.md', 'Capabilities.md', 'UX.md', 'Precedent.md']

export default defineRule({
  description: 'Import each Module file beside a CLAUDE.md in that CLAUDE.md, so every Agent working in the Module loads it.',
  message: 'This CLAUDE.md sits beside a Module.md, Capabilities.md, UX.md, or Precedent.md it does not import. Add each one as an @<file> line under the WHY.',
  files: ['**/CLAUDE.md'],
  create(context) {
    if (context.filename.startsWith('@')) return {}
    const folder = dirname(context.filename)
    const { text } = context.sourceCode
    const missing = FILES.filter((file) => existsSync(join(folder, file)) && !new RegExp(`(^|\\s)@${file.replace('.', '\\.')}\\b`, 'm').test(text))
    if (missing.length > 0) context.report({ node: context.sourceCode.ast })
    return {}
  },
})
