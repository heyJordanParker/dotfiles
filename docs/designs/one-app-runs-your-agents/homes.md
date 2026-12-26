# Where each line of today's projects goes

Part of [the design](design.md).

Each owner's line goes to one module, checked by a script, and the list is attached to this work's thread. totalrecall, oneclaude, and rulebook move whole, as the modules above say.
- cmod `cli/`: Mods to cmod and infinity-claude-code; Sessions to sessions and agents; Board to board; Workspace to workspace.
- cmod `src/` and `core/`: cmod; History to ui.
- cmod-web-ui: the module whose record each line shows.
- cmod-herdr-ui: its module; panes, tabs, keys to workspace; drawing them in Herdr to infinity-herdr.
- cmod-claude-code: replies to ui; the line below the prompt to sessions, agents, model-gateway, recall; Accounts to model-gateway; Plugins to cmod.
- anyhost: Sessions and Agents to sessions; Order to sessions and workspace; Backup, Machines, and Mods to devices.
