---
title: Working with an agent
description: How an agent follows what you do, how it talks to you while you operate, and things to ask it.
sidebar:
  order: 2
---

Once you've connected an agent app, you talk to it in its own window, in your own words. This page describes what it has to work with on the Logger's side, so you know what's worth asking.

## How it follows you

You don't have to ask an agent each time. It can wait for things to happen at your station and react. The Logger tells it when:

- you open an operation, or change something on one
- you log contacts, with the contacts themselves
- the radio changes frequency, mode or status, or starts or stops transmitting
- an antenna switch or a rotator changes
- the spots move, at most once a minute

The Logger doesn't tell it what you type. A half-typed call is yours until you log it.

Events only arrive while you have an operation open and the **Agent apps** assistant is on. See [Permissions and safety](/ai-agents/guides/permissions/#switching-off-what-agents-see-as-you-log).

An agent only follows along if you ask it to. "Keep watching my operation and…" is the kind of instruction that starts it.

## How it talks to you

While you're operating you're looking at the Logger, not at the agent app. The agent has two ways to reach you there:

- **The FYI line**, under the call information: one short line that the agent can replace as things change. An agent can hold up to four lines at once.
- **A notice**, which stays on screen until you dismiss it. This is for things that need your attention, and the Logger limits an agent to ten a minute.

Tell the agent which you want. "Tell me on the FYI line" keeps it quiet; "show me a notice" is for what should interrupt you.

## Things to ask

These work with **Watch only**:

- "Have I worked EA3XYZ before? When, and on which bands?"
- "I copied K, something, HRC. Which calls in my log could that be?"
- "Which of the spots showing now have I not worked in this operation?"
- "Keep watching, and put a line on the FYI line when I reach ten contacts."
- "Summarize this operation so far: contacts per band and per hour."
- "What frequency and mode is the radio on?"

These need **Watch and make changes**:

- "Tune the radio to 14.285 USB."
- "Fill in W1AW with 59 both ways." You then check it and log it.
- "Mark the spots I have not worked so they stand out."
- "Turn the rotator to 45 degrees."
- "Bring the Spots panel to the front."
- "Make the text in the app a bit bigger."

How well an agent does any of these depends on the agent, not on the Logger. The Logger supplies the facts and carries out the changes; the model decides what to make of your request. Check what it tells you the way you would check anything else you're about to put in your log.

## Good habits

- **Say what you want it to stay out of.** An agent that may make changes will make them when it thinks they help. If you want the radio left alone, say so.
- **Ask it to say what it changed.** The Logger already asks agents to do this, and when an agent changes a setting, the status bar tells you too.
- **Look before you log.** A contact the agent filled in is a draft like any other.
