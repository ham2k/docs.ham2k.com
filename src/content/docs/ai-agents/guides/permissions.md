---
title: Permissions and safety
description: The two levels of access, what no agent is ever allowed to do, how to change or remove an app, and what approval does and doesn't protect you from.
sidebar:
  order: 1
---

No agent app gets access to Ham2K Power Logger until you approve it, and you choose how much it may do. This page is about that choice.

## Watch, or make changes

| Access | What the agent may do |
| --- | --- |
| **Watch only** | Read your operations and their QSOs, the spots, the radio and your equipment. Follow what you do as you log. Show you messages on the FYI line and as notices. |
| **Watch and make changes** | Everything above, and: fill in the QSO you're composing, mark spots and bands, control the radio and other equipment, and change settings and layouts. |

If a watching agent asks to change something, the Logger refuses and tells it why, so it can tell you.

Showing you a message counts as watching. An agent with **Watch only** can still put a line on the FYI line or raise a notice.

## What is never allowed

No level of access lets an agent:

- transmit: tune, send CW, play a voice message or key the PTT
- post a spot
- log a contact

An agent that may make changes can type a callsign, a report and an exchange into the contact for you, and can move your radio to a frequency. Putting the contact in the log is always your keypress.

## Changing or removing an app

Open **Settings**, **Application Preferences**, **Integrations**, **Connected Apps**. The list has every app you've allowed, with what it may do. For each one you can choose:

- **Watch only** or **Watch and make changes**: the new access applies from the app's next request. It doesn't need to reconnect.
- **Remove**: the Logger disconnects the app at once and forgets it. If it connects again, the Logger asks you again as if it were new.

## Switching off what agents see as you log

Agents follow your operating through an assistant called **Agent apps**. Its switch is under **Settings**, **Application Preferences**, **Assistants**, and it's on to begin with.

While it's off, the Logger doesn't tell agents when you log a contact, change something on the operation, or move the radio. They can still read the log and the radio when they ask.

## What approval protects you from

Approval does these things:

- **Only programs on this computer can ask.** The Logger doesn't listen on your network.
- **Every new agent app comes to you once** before it gets in, and you can cut any of them off.

It doesn't do these:

- **It doesn't prove who's asking.** The name in the question is whatever the app says its name is. Allow only an app you started yourself.
- **It doesn't stop other software running under your account.** A program that can read your files can read the key your agent app was given, as it could read the Logger's own data.

## What the agent does with what it reads

Whatever an agent reads from the Logger, such as callsigns, contacts and locations, becomes part of its conversation. From there, the agent app and the AI service behind it handle it, under their terms and not Ham2K's. If your log has something you wouldn't paste into that agent yourself, don't connect it.
