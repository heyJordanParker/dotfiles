# What Jordan asked of the dictionary

> The dictionary doesn't fucking exist. You need to propose what the fuck the dictionary is before you define what it does.
> Jordan, 12-26

This design is the dictionary itself: what it keeps, its calls, and how an agent reaches it.

> having our own dictionary sounds useful to explore (right now we have disparate Domain.md dictionaries for EACH project & having the dictionary as an actual tools agents can look up thins in and check OR that can pre-inject stuff in messages can be exceptional)
> Jordan, 12-26

It replaces the three files. An agent looks words up with `search(text)`, and `check(text, project)` checks a whole text.

> why the f*ck would the AGENT need my words? doesn't the agent already HAVE my words in my f*cking message?
> the problem is that the AGENT doesn't use my f*cking words. Or correct terms.
> And I might not HAVE ALL the f*cking words the agent needs in my last message. Obviously.
> Jordan, 12-26

Nothing is added to his message. An agent has its project's words from its start, and what it writes is checked before anybody reads it.

> Also keep in mind that SOME words will have different meanings in SOME projects.
> (i.e. "the test suite" might be one thing in a php# project and a different in dent – different stacks, tools, etc)
> Jordan, 12-26

A word belongs to one project or to all, and each project can give the same word its own meaning.

> the dictionary concept can be used to ban words & direct agents to correct versions, classify words & tag them so each project can prefetch core definitions (i.e. the current Domain.md files), and so on
> Jordan, 12-26

A wrong word is an entry of its own with the word to use, each word has its project and its tags, and `list(project, 'core')` gives the core words at a start.

> The avoid words are "don't use this word as a synonym for the defined word".
> Jordan, 12-26

A word's non-synonyms and the banned words are two different things, so they are two different fields.

> we're not building new software in typescript. As I said.
> Jordan, 12-26

> we'd also want the new suite to use php# not random other languages; there's no reason not to use our own language
> Jordan, 12-24, of infinity

The server and the command are PHP#. The mod is gone. What is left of TypeScript is one rule inside rulebook, which exists, and whose rules that run a program are TypeScript.
