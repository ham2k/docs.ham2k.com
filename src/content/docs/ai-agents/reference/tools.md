---
title: Tools
description: Every tool Ham2K Power Logger offers a connected agent, and the access each one needs.
sidebar:
  order: 1
---

An agent works through tools: named actions the Logger offers and the agent chooses between. You never call them yourself, but the list is the exact answer to "what can an agent do here?". The Logger shows an agent only the tools its access allows.

This feature is experimental, and a new release may add, rename or remove tools.

## Tools for watching

The Logger offers these to every connected agent.

| Tool | What it does |
| --- | --- |
| `wait_for_events` | Waits for something to happen: an operation opened or changed, contacts logged, the radio or equipment changing, the spots moving. |
| `list_operations` | Lists your operations, most recent first, with title, station call, references, grid, contact count and times, and which one is open in front. |
| `get_operation` | Reads one operation's details. |
| `get_qsos` | Reads the contacts in an operation: the latest ones, or those since a given time. |
| `get_call_history` | Reads your latest contacts with one callsign, across every operation. |
| `find_calls` | Finds callsigns in your log that a partial one could be, with `?` standing for any one character. |
| `get_radio` | Reads a radio's frequency, mode, power, meters and whether it's transmitting. |
| `list_radios` | Lists every radio the Logger knows, with its state. |
| `list_equipment` | Lists antenna switches and rotators: which antenna is on each port, and each rotator's heading. |
| `get_spots` | Reads the spots as your **SPOTS** panel filters them, with whether each is already worked or a new multiplier for an operation. |
| `get_band_annotations` | Reads the marks on a band: your own band tags and what extensions marked. |
| `search_settings` | Finds a setting from the words you'd use for it, and its current value. |
| `list_layouts` | Lists each view's layouts and the panels in an open view. |
| `post_fyi` | Puts a short line on the FYI line. It replaces the agent's earlier line with the same key, and an agent can have up to four. |
| `clear_fyi` | Takes the agent's line off the FYI line. |
| `show_notice` | Shows a notice that stays until you dismiss it. |

Tools that read an operation use the one open in front unless the agent names another.

## Tools for making changes

The Logger offers these only to an agent you've allowed to **Watch and make changes**.

| Tool | What it does |
| --- | --- |
| `update_draft` | Fills in the contact you're composing, as typing in its fields would. Setting its frequency, band or mode moves the radio too. It works only on the operation open in front, and it doesn't log the contact. |
| `set_radio` | Sets a radio's frequency, mode, power, keyer speed, filter or antenna. It never transmits. |
| `set_antenna` | Puts an antenna switch's port on an antenna. |
| `set_rotator` | Turns a rotator to a heading. |
| `stop_rotator` | Stops a rotator where it is. |
| `mark_spots` | Marks spots with an icon, a color or a note, moves them up the list, or hides them. |
| `unmark_spots` | Takes the agent's marks off spots. |
| `annotate_band` | Marks stretches of a band, on every panel that shows bands. |
| `clear_band_annotations` | Takes the agent's band marks away. |
| `update_setting` | Changes a setting. The status bar tells you. |
| `switch_layout` | Switches a view to another of its layouts. |
| `focus_panel` | Brings a panel to the front. |

If the Logger refuses a change, it tells the agent that the change failed and why, so that the agent doesn't report it to you as done.
