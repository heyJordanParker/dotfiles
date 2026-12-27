# Precedent

zsh's own startup files: https://zsh.sourceforge.io/Doc/Release/Files.html. The check in `rm` copies safe-rm, https://launchpad.net/safe-rm: an `rm` that judges the paths it receives when it runs, and passes the rest on.

Deviation: safe-rm lists what may never be deleted, for everyone, and ours lists where an agent may delete, because that is the guard we have.
