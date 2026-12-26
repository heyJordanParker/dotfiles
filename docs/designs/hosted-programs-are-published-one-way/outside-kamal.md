# What Kamal doesn't publish, and why

## The pool of Claude accounts
The pool of Claude accounts is the mod oneclaude, installed on the shared server. It gets there the way it gets onto anyone's computer, by `cmod publish` and oneclaude's own install step, which sets up the pool. An image for Kamal would be a second way to install oneclaude, for us alone, and a worse one:

- The pool that runs now started on 12-26 at 04:57, and took in six new versions that day without a restart. No agent waits for one.
- Kamal replaces the whole container. As an accessory, the old pool stops first, and every agent's reply breaks off. Behind the proxy, the old and the new pool run together with the same logins, and Anthropic takes each refresh token once, so an account can be signed out.

## The voice server on the Mac Studio
It needs Apple's chip, which no rented server of ours has. Its log since it started on 12-24 holds no request for speech, so nothing calls it today.
