---
name: naming
description: Name a code identifier so it matches the names around it. Use when introducing or renaming a variable, function, class, file, folder, database column, route, CSS class, enum case, or attribute.
---

# Naming

Names form the application's language. A name is right when its full callsite reads as a plain sentence, in the project's domain language, about the Capability it gives the caller.

## 1. Follow the project's conventions and language with /principle-no-creativity

Read the names next to the new one, its current callers, and the project's `Domain.md`. Follow the conventions those names use over your own defaults, and the framework's and the language's conventions where the project has none. Use the Architect's word for the thing, then the domain's, never a word you coin, a synonym of his, or a word the project stopped using. He names things in every project and post, so search his words with `cmod board read --by jordan --text "<word>"` and `cmod sessions search "<word>" --every-project`, and read each project's `Domain.md` that names the thing. When the project takes over work from another project of ours, keep that project's terms too, as its commands, types, and Decisions name them.
Example: Cashier's `Subscription` has `onTrial()` and `onGracePeriod()`, so its new state check is `onBillingPause()`, not `isPaused()`.
Example: a TypeScript type for a PHP response keeps the PHP side's `snake_case` keys.

## 2. Give each candidate a different angle

An angle is a different idea of what the thing is: what the caller gets, the domain event, the object that changes, the state after, the trigger before, or the real-world act. Two candidates have the same angle when one sentence describes both. These candidates name a method on `Payment` that charges a failed payment to the backup card.
Never: `$payment->chargeFallbackInstrument()` / `$payment->billAlternateSource()`
Example:
    $payment->retryCharge()          <- the same operation runs again
    $payment->recoverSubscription()  <- the subscription returns to active
    $payment->useBackupCard()        <- the stored second card is what changes
    $payment->settleBalance()        <- the debt reaches zero

### Use each word in one candidate only
When every candidate needs the same word, such as the noun each sibling names, say once above the list that the word is fixed, and vary the other words.
Never: `checkStatus` / `checkInfo`, three words for two candidates.

## 3. Test each candidate as a sentence at its callsite

Write each candidate into a full callsite: a current caller, or the call the change adds. A static member includes its class, and an instance member includes the project's usual variable name. For a name on a Module's Public API, use a callsite in another Module. Read the line as one plain sentence and put each word the reader has to add in parentheses. When every reader adds the same word, leave it out of the name. When readers would add different words, put the word in the name or remove the candidate.
Example: `$order->total()` reads "the order's total (before or after tax)". Readers add different words, so the name has to say which.

Remove a candidate whose sentence:
- says how the code works instead of what the caller gets: `fetchAndCacheUser` for `getUser`
- repeats what its container or type already says: `$user->isUserValid()`, `userList`
- has a word the reader must translate: an abbreviation (`cfg`), an academic or metaphor word (`materialize`, `mint`, `prune`), or an empty verb (`process`, `handle`, `manage`)
- uses a word that means something else in the project or its framework, unless a qualifier tells the two apart: `TrackingEvent` where domain events are `Event`. Search the code for each word.
- needs "and" or "or": the code does two jobs, so report the split instead of a name, per /principle-rule-of-one

Replace a removed candidate with another word for the same angle. Keep a candidate that is only long or close to a sibling, and state that downside.

## 4. Pick the name from the candidates

List 5 to 10 candidates, each in its callsite, then the name and a runner-up. The name may combine words from several candidates. A review of existing names lists every name whose sentence fails, each with its sentence and its own candidates.
Never: a name chosen before the list.

Template:
    - `$caller->candidate()`: its angle; its sentence; its downside, if it has one
    Name: `candidate`: one-sentence reason.
    Runner-up: `candidate`: one-sentence reason.
