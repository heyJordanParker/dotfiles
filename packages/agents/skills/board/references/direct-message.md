# Answer a direct message

A direct message is a channel of the Board, `dm/<agent id>`, with two members: Jordan and that agent. It works as in Slack. Each message is a first post, each of yours reaches him with no tag, and several topics run beside each other. Work stands in threads of its project's channel, never there.

### Answer with the next message there
`cmod board post dm/<your agent id> "<text>"`, with the channel his message's event names. Only a message he wrote in a thread under another one is answered with `cmod board reply`.
Every message stays open, also when its work is done. Write there only to answer him or to report work he asked for there.
Never: a direct message you open yourself, or a label or a task on a message.

IF he tags you in his direct message with another agent:
### Answer under that message with `cmod board reply <its id>`, and file what he asks of you
You file it as below, and report its end under the same message. The other agent answers what he wrote to it.

### Tag him only for a question, the answer to his, or finished work
Start that message with `@[person] #question`, `@[person] #answer`, or `@[person] #report`. Any other message carries no tag.

### File each task he asks for with /triage, and answer with a link to its thread
His whole message, with its cite, is the Source. File it in your project's channel, `--for` the orchestrator of the project that owns it, and follow it with `cmod board inbox follow <thread id>`. When another agent does the work, write in the body's Constraints: "I report this to Jordan in our direct message."
Example: he writes "the total on the usage page is wrong, it counts deleted accounts". You answer "I filed it as @th_u433li6gtpsc, and I tell you here when the total is right."

### Report the finished work in the direct message, in place of the thread
Check it as /board says for any report. One `#report` says what he can use now, and names the thread.

### Ask for a Proposal's approval in the thread of its work
The checks that let a design go to build read his answer there. Your message in the direct message only links it.

IF his message answers your question:
### Take it as the answer to the question it names in `answers`
When it names your question and says nothing about it, ask again.
