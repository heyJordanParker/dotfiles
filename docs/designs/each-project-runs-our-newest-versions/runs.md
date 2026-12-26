# What was run for this design

All on 12-26.

## Dent's raises of PHP#

`git log origin/development` in Dent, each commit whose title says that Dent or its stack runs a PHP# version:

- 11-05 to 12-15 13:45, with the program that told a builder of a new version: 156 raises, a median of 1.4 hours apart.
- 12-15 13:45 to 12-26, after commit `325b091db` deleted it: 4 raises, to 0.16.72, 0.24.26, 0.24.46, and 0.24.79.
- 12-14 03:37 to 12-15 09:36: from 0.13.455 to 0.16.54. That one took `vendor/bin/sharp` for `vendor/bin/mago`, and built every singleton at the start of its host.

Of the 156, 138 changed only the version: the image, the lock, and the package files. The other 18 changed code too, from 1 file to 729.

PHP#'s releases page lists 54 public versions after 0.24.79, up to 0.24.209.

## cmod's library in each plugin

`node_modules/@cmodjs/core/package.json`, with 37.1.3 the newest on npm: cmod-claude-code 37.0.0, totalrecall 37.0.0, anyhost 36.0.1, cmod-web-ui 36.0.0, rulebook 35.5.0, oneclaude 35.3.1, cmod-herdr-ui 34.3.0. totalrecall is the one plugin whose release starts with a raise. npm lists between 5 and 27 versions a day since 12-20, so the command runs once a day. Dent's `package.json` names cmod's library 8.3.1 and rulebook 0.21.0, which is the newest.

## The check, on the real Board

A thread was blocked with 0.24.79 as the version in use, by a command that also asks for the time to be past 12:19Z, so that the wait shows.

- 12:16Z: the thread showed "waiting", with the command, and "which exited 1" after its first run.
- 12:19:17Z: the Board made the thread ready, and its assignee got a turn with "exited 0" as the reason.
- With 0.24.209, the newest, as the version in use, the same comparison exits 1 and holds.
- The claim ended with the block, so the builder claims the thread again when it wakes.

cmod runs each check once more when it restarts, so a check can come sooner than a day.

## A raise with nobody involved, in copies of three plugins

A script cloned the plugin, ran `bun update --latest @cmodjs/core` to 37.1.3, and ran the plugin's own tests. It pushed nothing. The Mac's load was about 290.

- **oneclaude, from 35.3.1:** passed in 109 s, with only `package.json` and `bun.lock` changed.
- **cmod-herdr-ui, from 34.3.0:** failed in 76 s. Three tests compare its own copies of the library's files with the library, and those copies have to be renewed. Four more miss a file that a fresh clone doesn't have, so its command has to make that file first.
- **rulebook, from 35.5.0:** no result. It was stopped after 7 minutes, with tests failing that nobody compared with the version before.
