import { defineRule } from '@cmodjs/rulebook'

const CHANGES = /\b(?:CGVirtualDisplay\w*|CGDisplaySetDisplayMode|CGBeginDisplayConfiguration|CGConfigureDisplay\w*|CGDisplayCapture|CGCaptureAllDisplays|displayplacer)\b/

export default defineRule({
  description: "Don't write or run code that adds, removes, or changes a display.",
  message: 'It turns the picture of the person at this Mac off and on. A test runs its app hidden and captures its window, as /test-app says.',
  files: ['**/*.{m,mm,c,h,cc,cpp,swift,rs,go,py,rb,js,mjs,cjs,jsx,ts,mts,cts,tsx,sh,zsh,bash}', '@command'],
  create(context) {
    const { filename } = context
    const { lines, text } = context.sourceCode
    if (/block-display-changes\.ts$|display-changes\.sh$/.test(filename)) return {}
    if (filename !== '@command' || text.includes('<<')) {
      lines.forEach((line, index) => {
        if (CHANGES.test(line)) context.report({ loc: { start: { line: index + 1, column: 0 } } })
      })
    }
    return {
      Command(command) {
        if (command.program === 'displayplacer') context.report({ node: command })
      },
    }
  },
})
