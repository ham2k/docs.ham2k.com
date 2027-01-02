---
title: Connecting an agent app
description: How to switch the feature on, give your agent app the command it needs, and approve it the first time it connects.
sidebar:
  order: 2
---

To connect, switch the feature on in Ham2K Power Logger, give your agent app the command it needs, and approve the app the first time it connects.

## 1. Switch the feature on

Agent apps are an experimental feature, off by default.

1. Open an operation.
2. In the call field, type `EXP MCP` and press <kbd>Enter</kbd>.

The Logger confirms that the **Agent Apps** experiment is enabled. Type the same command again to switch it off.

## 2. Copy the command

An agent app connects to the Logger by running a small command, `halo-mcp`, which comes with the Logger. You don't need to find it: the Logger gives you the exact command for your install.

1. Open **Settings**, then **Application Preferences**, then **Integrations**.
2. Find **Connected Apps**. It offers three things. Choose one to copy it to the clipboard:

| Row | What it copies | Use it for |
| --- | --- | --- |
| **Add to Claude Code** | A complete `claude mcp add` line | Claude Code |
| **Add to another agent app** | An `mcpServers` entry, as JSON | Claude Desktop, Cursor, Gemini CLI and other apps that read that format |
| **The halo-mcp command** | The command on its own | Any app that asks for a command to run |

:::note[On a Mac]
If the Logger says it's running from a temporary location, move it to your Applications folder and open it from there first. The command points at where the app is, so it has to be somewhere that stays put.
:::

## 3. Add the Logger to your agent app

### Claude Code

Paste the copied line into a terminal and run it. It looks like this, with the path to your own install where the placeholder is:

```sh
claude mcp add --scope user ham2k-logger -- <the halo-mcp command>
```

This adds the Logger to Claude Code for every project. Start a new Claude Code session afterwards.

### Other agent apps

Most other agent apps store their list of MCP servers in a JSON configuration file. The entry the Logger copies looks like this:

```json
{
  "mcpServers": {
    "ham2k-logger": {
      "command": "<the halo-mcp command>",
      "args": []
    }
  }
}
```

Add it to your agent app's configuration: if the file already has an `mcpServers` section, put the `ham2k-logger` entry inside it and leave the others alone. To find out where that file is, and whether you need to restart the app, check your agent app's own documentation.

## 4. Approve the app

The first time the agent app connects, the Logger asks you about it, wherever you are in the app, with the agent app's name in the title. Choose what it may do:

- **Watch**: read your operations and their QSOs, spots, the radio and your equipment, observe what you do as you log, and show messages.
- **Make changes**: all of that, and fill in the QSO, mark spots, control the radio and equipment, and change settings and layouts.

Then choose **Allow**, or **Don't Allow** to turn it away.

:::tip[Start with Watch]
You can change an app's access at any time, so it costs you nothing to start with **Watch** and see what the agent does with it.
:::

Agent apps don't wait long for a new server to answer, and yours may give up before you've read the question. The Logger tells you if the app stopped waiting. Allow it anyway: the Logger remembers your approval, and the app gets in the next time it connects.

## 5. Check that it works

Go back to **Settings**, **Application Preferences**, **Integrations**, **Connected Apps**. The app is now in the list, with its access, and marked as connected while it is.

Then ask the agent something only the Logger could answer, such as:

> What operation do I have open in Ham2K Power Logger, and how many contacts are in it?

## More than one install

If you run more than one edition of the Logger on the same computer, each has its own command and its own server name (`ham2k-logger` for the regular one), and each has its own list of connected apps. You can set up one agent app for both.

On Linux, an AppImage has no separate `halo-mcp` file: the command the Logger copies runs the AppImage itself.
