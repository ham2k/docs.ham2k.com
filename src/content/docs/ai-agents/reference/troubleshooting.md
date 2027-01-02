---
title: Troubleshooting
description: What to check when an agent app can't connect to Ham2K Power Logger, or connects and does less than you expected.
sidebar:
  order: 2
---

## Connected Apps is not in Settings

**Connected Apps** appears under **Settings**, **Application Preferences**, **Integrations** only while the experiment is on. Type `EXP MCP` in the call field of an open operation and press <kbd>Enter</kbd>.

It's only in the desktop app. Phones and tablets don't have it.

## The Logger shows a message instead of a command

| Message | What to do |
| --- | --- |
| "This build of Ham2K Power Logger does not include the halo-mcp command." | This copy of the app doesn't include the command, so you can't set up agent apps with it. |
| "Ham2K Power Logger is running from a temporary location. Move it to your Applications folder and open it from there to set up an agent app." | On a Mac, the app is running from its disk image or from where you downloaded it. Quit it, move it to Applications, and open it from there. |
| "Another program holds port 47380, or the system reserves it, so agent apps cannot connect." | Something else on the computer is using the port the Logger listens on. Close that program, then check again. Other editions of the Logger use the ports just above this one, and the message names the one in question. |
| "Ham2K Power Logger could not listen on port 47380, so agent apps cannot connect. It keeps trying." | The Logger couldn't open its port. It retries on its own, and agent apps can connect once it succeeds. |

## The agent app says the server failed or timed out

This usually means the Logger was waiting for your answer.

1. Look at the Logger. If it's asking whether to allow the app, answer.
2. If the question says the app stopped waiting, allow it anyway. The Logger remembers your approval.
3. In the agent app, reconnect the server or start a new session.

If the Logger didn't ask you anything:

- Make sure the Logger is running. The agent app can only connect to it while it's open.
- Make sure the agent app is running the command the Logger gave you. If you've moved or reinstalled the Logger since, copy the command again from **Connected Apps** and replace the old one.
- If you run more than one edition of the Logger, make sure the edition you set up is the one that's open.

## The agent is connected but never reacts to what I do

- The Logger tells agents about your operating only while an operation is open.
- Check that the **Agent apps** assistant is on, under **Settings**, **Application Preferences**, **Assistants**.
- An agent follows along only when you've asked it to keep watching. Say so in the agent app.
- The Logger doesn't tell the agent what you type, only what you log and change.

## The agent says it is not allowed to do something

- If the app has **Watch only** access, it can't change anything. Change it to **Watch and make changes** under **Settings**, **Application Preferences**, **Integrations**, **Connected Apps**.
- Filling in a contact works only for the operation that's open in front.
- No agent is ever allowed to transmit, post a spot or log a contact. See [Permissions and safety](/ai-agents/guides/permissions/#what-is-never-allowed).

## I want to start again

Under **Connected Apps**, choose **Remove** for the app. The Logger disconnects the app and forgets it. The next time the app connects, the Logger asks you about it as if it were new.

To switch the whole feature off, type `EXP MCP` again.
