import { defineConfig, recommended } from '@cmodjs/rulebook'

export default defineConfig({
  extends: [recommended],
  plugins: { global: './rules' },
  files: [
    '**/CLAUDE.md',
    '**/AGENTS.md',
    '**/Domain.md',
    '**/Module.md',
    '**/Capabilities.md',
    '**/Precedent.md',
    '**/UX.md',
    '**/docs/designs/*/design.md',
    '**/rules/**/*.md',
    '**/agents/*.md',
    '**/.claude/agents/*/*.md',
    '**/roles/*.md',
    '**/agents/agents/*/*.md',
    '**/commands/**/*.md',
    '**/skills/**/*.md',
  ],
  tests: ['tests/*.md', 'tests/agents/*/INSTRUCTIONS.md'],
  timeout: 60_000,
  messages: {
    spawn: { tools: ['Agent', 'Workflow', 'RemoteTrigger', '*spawn_agent'] },
    mail: { tools: ['SendMessage'] },
    monitor: { tools: ['Monitor'] },
  },
})
