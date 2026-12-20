# CLAUDE.md

The Process for documenting a folder: its WHY and the Facts its whole folder consumes, plus a Module's three files at the Module's root.

## 1. Write the WHY

One item: the User Problem the folder exists to solve.

### Say what the folder does for the User, never how, and never what uses it
The code shows the path, the internals, and the libraries. The code that uses the
folder names the folder, so the folder never names it back.
Never: "Checkout (`src/checkout/`) wraps the Stripe SDK in `CartService`, and Invoices render through it."

IF the folder is a Module's root:
### Import the Module's four files
/module writes `Module.md`, /capabilities writes `Capabilities.md`, /ux writes `UX.md`, and /precedent writes `Precedent.md`, each beside the CLAUDE.md. The CLAUDE.md imports them under its WHY with `@Module.md`, `@Capabilities.md`, `@UX.md`, and `@Precedent.md`, so they load with the folder.

IF the folder holds a `Domain.md`, a `Capabilities.md`, or a `UX.md`:
### Import each from the CLAUDE.md beside it
The repository root and each Module's root hold their own, and a deeper folder inherits every one above it, as the CLAUDE.md chain does.

## 2. Collect the Facts

Plain sentences, one per line. A Fact is what an Agent cannot learn from the code. Most
Facts give the intent and the Architectural decisions behind the folder, because the code
shows what it does but not why. A few are about the code, such as the command that runs it.

### Enforce a rule with a tool instead of writing it
A rule a lint rule, a test, or a Hook can check lives there, and no CLAUDE.md states it.

### Keep only Facts the whole folder consumes
A Fact one Process consumes goes on that Skill's step, not here.

## 3. Push it to the deepest folder it applies to

A deep file inherits every CLAUDE.md above it. Those from the session's starting folder upward load at launch. A subfolder's CLAUDE.md loads once the Agent reads, writes, or edits a file in that subfolder.

### Never repeat a parent CLAUDE.md
The chain loads together, so duplication reads as emphasis while doubling the staleness
risk. Litmus: would an Agent in a sibling folder need this line? No: it stays deep.

### Write what is, never what changed
Git owns the journey. A line that reads as something that changed is cut.
Example: "Agents source of truth: `packages/agents/agents/<name>.md`."
Never: "Agents were moved from `packages/claude/agents/` to `packages/agents/agents/`."

## 4. Fill the Template

Template:
  # Checkout

  Buyers abandon a purchase when paying takes more than one page. The payment
  processor holds every card number, so a breach of the business leaks none.

  @Module.md
  @Capabilities.md
  @UX.md
  @Precedent.md

  # Facts

  - Checkout stays one page, because each extra step loses buyers.
  - `npm run stripe:listen` forwards Stripe's webhooks to the local app.

Never: a file tree (the Agent lists the tree itself), Rules (rules files), a Process
(Skills), vocabulary (Domain.md), or Decisions inline (docs/architecture/decisions/).
