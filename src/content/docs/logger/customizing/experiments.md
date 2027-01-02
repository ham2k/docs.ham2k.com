---
title: Experimental features
description: What experiments are in Ham2K Power Logger, how to turn one on or off, and what each of them adds.
sidebar:
  order: 5
---

An experiment is a feature that's in Ham2K Power Logger but isn't finished. Almost all of them stay switched off, out of sight, until you turn them on. The rest of this guide describes the Logger without them, so this page is the only one that explains them.

:::caution
Experiments are unfinished. One may work differently from how this page describes it, have rough edges, or change from one version of the Logger to the next. Turn one on to try it, and turn it off again if it gets in your way.
:::

## Turning an experiment on or off

Use the `EXP` command, followed by the experiment's short name from the table below.

1. Select the callsign field of the logging panel, or open the command dialog with <kbd>Cmd/Ctrl-K</kbd> <other-keys></other-keys>.
2. Type `EXP` and the name, for example `EXP LAYOUTS`. The Logger shows what's about to happen: "Enable experiment NAMED LAYOUTS?".
3. Press <kbd>Enter</kbd>. The Logger confirms with "Named Layouts enabled".

![EXP LAYOUTS typed into Their call, and the question Enable experiment NAMED LAYOUTS? highlighted in the information area](./experiments-command.png)

The same command turns it off again: `EXP LAYOUTS` now asks "Disable experiment NAMED LAYOUTS?".

Capitals don't matter, and you can type only one name after `EXP`. If the Logger says "Unknown experiment", check the spelling against the table. The Logger remembers your choices the next time it starts.

The list of commands shows `EXP` only while Developer Mode is on, but it works whenever you type it in full. [Commands](/logger/logging/commands/) explains how typed commands work.

### The Experiments screen

There's also a screen with a switch for each experiment, at **Settings › Developer Settings › Experiments**. **Developer Settings** appears in the **Settings** list only while Developer Mode is on. Developer Mode turns on debugging tools that this guide doesn't cover, and you don't need it to use experiments: the `EXP` command works without it.

## The experiments

| Experiment | Type | What it adds |
| --- | --- | --- |
| Enter Sends Messages | `EXP ESM` | <kbd>Enter</kbd> sends the exchange's CW messages or voice memories as it moves through a contact. |
| CAT Server | `EXP SERVER` | Lets other apps, such as WSJT-X and other logging programs, control the radio through the Logger. |
| Logs | `EXP LOGS` | A Logs screen, opened from the navigation rail, that lists all your QSOs across operations, by station callsign. |
| Native Map | `EXP NATIVEMAP` | Shows the map with MapLibre's own engine instead of a web view. This one is on already: turn it off to go back to the web view. |
| Peer Devices | `EXP P2P` | Shares the open operation with your other devices on the same network. It adds a **Peer Devices** screen to **Settings**. |
| Named Layouts | `EXP LAYOUTS` | Lets you have several layouts for one screen, switch between them, and export or import them as files. See [Layouts and panels](/logger/customizing/layouts/) for layouts as they normally work. |
| Operation Lifecycle | `EXP CYCLE` | Lets you start, pause and finish an operation, and shows its state where the main logging row is. |
| Control Boards | `EXP BOARDS` | A Control Board panel that you can place in a layout, with buttons and meters that you lay out in its settings. |
| Import Vault | `EXP VAULT` | Stores each ADIF file you import, and brings in only what changed when you import the file again. |
| Keyboard Shortcuts | `EXP KB` | Lets you change the keys for the app's commands, give a key to a command you'd otherwise type, and import or export your choices as files. See [Choosing your own keys](/logger/logging/keyboard/#choosing-your-own-keys). |
| Themes | `EXP THEMES` | Lets you pick a color theme in **Settings**, and import or export one as a file. |

Some experiments have other names as well: `EXP PEERS` for Peer Devices, `EXP DASHBOARDS` for Named Layouts, and `EXP LIFECYCLE` for Operation Lifecycle.
