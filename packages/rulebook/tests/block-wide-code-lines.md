<!-- rulebook-expect global/block-wide-code-lines -->
```
/Users/jordan/.ssh  ->  ~/Developer/dotfiles/ssh/.ssh/      <- a folder git doesn't track, left over from the January layout
                         ├── agent/
                         ├── authorized_keys               <- the login key
                         ├── known_hosts
                         └── config -> ../../packages/ssh/config
```

```
/Users/jordan/.ssh/
├── agent/
├── authorized_keys
├── known_hosts
└── config -> ~/Developer/dotfiles/packages/ssh/config           <- one hundred columns fit in a row
```

Prose in a reply wraps cleanly in the terminal, so a sentence this long stays readable and the rule leaves it alone at its full 140 columns.
