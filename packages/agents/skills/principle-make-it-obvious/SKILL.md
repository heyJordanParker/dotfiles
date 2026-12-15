---
name: principle-make-it-obvious
description: "Apply when you name something, place a file or folder, or pick an approach. Build what people and Agents already expect, so their first guess at the name, the place, and the behavior is right, copying the Principle of Least Astonishment."
user-invocable: false
---

# Make It Obvious

People and Agents guess before they read. An Agent learned from millions of projects, so it guesses the common name, the common folder, and the common approach, and looks there first. A right guess finds the code at once and changes it the expected way. A wrong guess searches, misreads, or builds a second copy beside the one it missed.

- Name a thing the word its readers would search for: the framework's word first, then the industry's.
- Put a file where the framework's own layout puts it, as Laravel puts controllers in `app/Http/Controllers`. Name a folder for what it holds.
- Take the approach the framework documents: its router, its ORM, its test runner, its config file. A custom layer over a built-in one is a surprise.
- Make the behavior match the name. A getter that writes, a `delete` that archives, and a flag that means its opposite each surprise the caller.
- Remove the need for an explanation. When a Prompt or a comment says where a thing lives or what its name means, rename or move the thing until that sentence can go.

The test: show the name, the path, or the call to a reader who has never seen the project. They predict what it does and where it lives without opening it.

Related: principle-no-creativity, principle-one-way.
