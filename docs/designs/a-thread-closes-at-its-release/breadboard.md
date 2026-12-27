# A thread closes at its release: Breadboard

Detail A of shape A in [shaping.md](shaping.md).

| # | Place | Description |
|---|---|---|
| P1 | An agent's shell call | A Bash call rulebook reads before it runs |
| P2 | The Board thread | The thread and its release |

| # | Place | Component | UI affordance | Control | Wires Out | Returns To |
|---|---|---|---|---|---|---|
| U1 | P1 | cmod | `tasks complete <id>` | type | N3, N4, N5, N9 | P2 |
| U5 | P1 | cmod | `tasks release`, `label --unset due`, `tasks assign` at the push | type | | P2 |
| U2 | P1 | git | push to the development branch | type | N6, N5 | |
| U3 | P1 | cmod | `label <release> stage=build` | type | N2 | P2 |
| U4 | P1 | rulebook | refusal with the passing command | render | | P1 |

| # | Place | Component | Code affordance | Control | Wires Out | Returns To |
|---|---|---|---|---|---|---|
| N1 | P1 | lib/verdicts.ts | `lackOf(id, folder)` | call | N7, S1 | N2 |
| N2 | P1 | require-accepted-verdicts-on-board-builds | release to build | observe | N1 | U4 |
| N3 | P1 | require-releases-behind-closes | close of a proved, pushed thread | observe | N8 | U4 |
| N4 | P1 | require-pushed-before-complete | close | observe | N7 | U4 |
| N5 | P1 | require-deleted-folders-before-close | push, or close of unpushed work | observe | S2 | U4 |
| N6 | P1 | require-accepted-proofs-behind-pushes | push | observe | S1 | U4 |
| N7 | P1 | lib/releases.ts | `unpushedOf(thread, folder)` | call | S3 | N1, N4 |
| N8 | P1 | lib/board.ts | `threadsAt`, every page | call | S1 | N3 |
| N9 | P2 | cmod Board | closes each `Ships:` thread of a completed release | observe | S1 | P2 |

| # | Place | Store | Description |
|---|---|---|---|
| S1 | P2 | Board | stage, verdict, task state, `Ships:` |
| S2 | P1 | `/tmp/<thread>` | the thread's temporary folder |
| S3 | P1 | git | the thread's commits and `origin/HEAD` |
