---
name: debug
description: Find what really causes a fault before anything is changed. Use when something is broken, a test fails, or behaves differently than its User expects.
---

# Find the cause

## 1. See the fault happen where it was reported, with that page, data, and version
Only read until you have the cause.

IF it doesn't happen:
### Rule out your own tools, then look for the condition you haven't met
Start the browser, the server, and the login fresh.

## 2. List what could cause it, and make the observation that rules out the most
Go on until one cause is left. Use logs and values, never guesses from reading.

## 3. Prove the cause both ways
Take it away, and the fault is gone. Put it back, and the fault returns.

IF the fault happened once:
### Prove the cause in the logs of that time

## 4. Go on with /root-cause-analysis
The code you found is one answer to why, and never the last one.

## 5. Change that decision, with a test that failed before
Check it where the fault was reported.

IF two fixes failed:
### Test what both of them take for granted, before a third
