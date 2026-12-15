---
paths:
  - "**/*.php"
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.js"
  - "**/*.jsx"
  - "**/*.py"
  - "**/*.rb"
  - "**/*.go"
  - "**/*.rs"
  - "**/*.java"
  - "**/*.c"
  - "**/*.cpp"
  - "**/*.h"
  - "**/*.hpp"
  - "**/*.cs"
  - "**/*.swift"
  - "**/*.kt"
  - "**/*.sh"
  - "**/*.sql"
  - "**/*.css"
  - "**/*.scss"
  - "**/*.vue"
---

### Write no comments
Write code that doesn't need comments or special cases. Use deterministic lints and tests for everything important or unusual.

### Support no legacy code with /principle-good-architecture-deletes
Production code serves only the current shape. Move old data with a one-time
migration, then delete the old path.
Never: a shim for an old field or state, a re-export of a removed type, an
unused variable renamed to `_x`, or a `// removed for X` comment.

### Verify by running what changed and what it reaches with /prove

IF adding error handling, try/catch blocks, or recovery logic in development:
### Fail fast in development
Every error stops with a clear message. Never catch silently.

IF adding error handling, try/catch blocks, or recovery logic in production:
### Log production errors and degrade only non-critical features
Log everything in production. Non-critical features degrade gracefully.
