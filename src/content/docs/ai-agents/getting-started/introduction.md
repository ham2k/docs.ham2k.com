---
title: Introduction
description: What connecting an AI agent to Ham2K Power Logger means, what the agent can and can't do, and what you need.
sidebar:
  order: 1
---

An agent app is a program such as Claude Code, Claude Desktop, Cursor or Gemini CLI: you talk to an AI model, and the model can use tools on your computer. Ham2K Power Logger can be one of those tools. Once you connect the two, the agent can see what's happening at your station while you operate, tell you things on screen, and, if you let it, do some of the work.

:::caution[Experimental]
Connecting agent apps is an experimental feature. It's off until you switch it on, it's only in the desktop app, and how it works may change between releases. [Connecting an agent app](/ai-agents/getting-started/connecting-an-agent/) explains how to switch it on.
:::

## What an agent can do

There are two levels of access, and you decide which one each agent app has.

With **Watch**, the agent can:

- read your operations and the contacts in them
- read the spots the Logger is showing, the state of your radio, and your antenna switches and rotators
- follow along as you log, without you asking each time
- show you a short message on the FYI line, or a notice

With **Make changes**, it can also:

- fill in the contact you're about to log
- tune the radio, and set its mode, power, keyer speed, filter or antenna
- switch antennas and turn a rotator
- mark spots and stretches of a band
- change settings, switch layouts and bring a panel to the front

[Permissions and safety](/ai-agents/guides/permissions/) covers both levels in detail.

## What an agent can never do

Whatever access you give it, an agent connected this way can't:

- **transmit**: no tune carrier, no CW, no voice message, no PTT
- **post a spot** to a spotting network or the cluster
- **log a contact**

The agent fills in the contact. You log it.

## What you need

- **Ham2K Power Logger on a desktop computer**: macOS, Windows or Linux. You can't connect phones or tablets.
- **An agent app on the same computer** that can run MCP servers. MCP, the Model Context Protocol, is the common way agent apps connect to tools, and most of them support it.

The agent app and the Logger talk only inside your computer. Nothing on your network, or on the internet, can connect to the Logger this way.

## Not the same as an extension

Two other things sound similar and are different:

- An **assistant** is an extension that runs inside the Logger and watches as you log. You install it like any other extension. Authors can read about them in [Assistants](/extensions/hooks/assistants/).
- If you're **writing an extension** with the help of a coding agent, the file to give it is [AGENTS.md for your project](/extensions/tools/agents/).

This manual is about neither. It's about an agent app outside the Logger, connecting to the Logger you're operating with.
