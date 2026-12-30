---
title: Tips and tricks
description: Shortcuts for entering callsigns, reports, times and commands in Ham2K Power Logger, and a few keys worth learning.
sidebar:
  order: 1
---

Small things that save time once you know them. Each links to the page that covers its subject in full.

## Type commands where you type callsigns

You can type commands into the call field as well as callsigns. Type one and the Logger shows what it's about to do, such as "Change band to 20m?". Press <kbd>Enter</kbd> to do it.

| Type | To |
| --- | --- |
| `20m`, `70cm` | Change band. |
| `14.285` or `14285` | Set the frequency. |
| `.290` | Change the kilohertz only: from 14.285 it takes you to 14.290. |
| `CW`, `SSB`, `FT8` | Change mode. |
| `5W` | Set your power. |
| `QRV`, `QSY`, `QRT` | Spot yourself with that word as the comment. `SPOTME` spots you with no comment. |
| `NOTE` and some text | Add a note to the log. |
| `OPER KI2D` | Say who is operating. |
| `FIND W1AW` | Find a station in the log. |
| `GO MAPS`, `GO SETTINGS` | Go to another screen. |

Most of these also work in **Quick Lookup** on the home screen and in the command palette. For the ones about an operation, such as spotting, you need an operation open. [Commands](/logger/logging/commands/) has the full list.

## Callsigns

- **Several stations in one go.** Separate callsigns with commas, `KN2X,W8NI`, and <kbd>Enter</kbd> logs one contact for each with the same details. This is handy when one station hands the microphone around. In a contest where you send serial numbers, the Logger logs only the callsign the cursor is in, and the others wait in the field.
- **Hold other callers.** Several stations called at once, and you copied `W1AW` and part of another? Type `K2//W1AW` to keep `K2` in the field while you work `W1AW`, then complete it for the next contact. See [Call stacking](/logger/logging/logging-contacts/#call-stacking).
- **Not sure of a callsign?** Type a `?` in place of what you missed, like `W1A?`, and log it. You'll see the call in orange in the list, so you can find and fix it later. The Logger doesn't look it up, and it doesn't count toward a score until you complete it.
- **On a phone, type a period for a slash.** `EA3XYZ.P` becomes `EA3XYZ/P`, which saves a trip to the symbols keyboard.
- **On a phone, add a row of numbers.** Turn on the **Numbers Row** setting to put number keys above the on-screen keyboard while you log. **Slash and period key** adds one more key to it.

## Signal reports

- **Leave them empty.** With nothing in **Sent** or **Rcvd**, you log the default: `59` on phone, `599` on CW.
- **Type the part that matters.** `5` becomes `55`, and on CW `5` becomes `559` and `57` becomes `579`.
- **Cut numbers are fine.** Type `5NN` and you log `599`.
- **Change the defaults.** You'll find the **Default report** settings, one each for phone, CW and data, and FT8 and weak-signal modes, among the logging options in **Settings**.

## Parks on the Air references

In a POTA reference field, type the park number alone and the Logger adds the prefix for the other station's country and the dash. For a park-to-park contact with `W1AW`, `5233` becomes `US-5233`. `US5233` works too.

## Logging from a paper log

Set the time of the next contact from the call field. This switches the Logger to manual time, where the clock stops following the real time.

| Type | To |
| --- | --- |
| `14:30` | Set the time, in UTC. |
| `:34` | Set the minutes only. |
| `-1h`, `+15m`, `+3d` | Move the time back or forward. A bare `+1` is one minute. |
| `3/18` | Set the date, in the order your device writes dates. |
| `NOW` | Go back to the real time. |

In manual time, each contact you log moves the clock on by the **Increment per QSO**, one minute unless you change it in the **Time** control's settings. The band, mode and frequency commands above help here too.

## Keys worth learning

These need a keyboard. They're written here for <span class="on-mac">Macs</span><span class="on-pc">Windows and Linux</span>, and [Keyboard shortcuts and the command palette](/logger/logging/keyboard/) has them for every system, with all the others.

| Key | Does |
| --- | --- |
| <kbd>Space</kbd> | Moves to the next logging field. |
| <kbd>Esc</kbd> | Backs out one step: closes an open control, then returns to the call field. It never wipes the contact you're typing. |
| <kbd>Option/Alt-W</kbd> | Wipes the contact you're typing. <kbd>Cmd/Ctrl-Z</kbd> brings it back for a few seconds. |
| <kbd>Cmd/Ctrl-K</kbd> | Opens the command palette from anywhere. |
| <kbd>Cmd/Ctrl-F</kbd> | Finds a contact in the log. |
| <kbd>Cmd/Ctrl-↓</kbd> and <kbd>Cmd/Ctrl-↑</kbd> | Jump to the next spot up or down the band. Down goes up in frequency, like turning a dial. |
| <kbd>Cmd/Ctrl-=</kbd>, <kbd>Cmd/Ctrl--</kbd> and <kbd>Cmd/Ctrl-0</kbd> | Make everything larger, smaller, or the normal size. |
| <kbd>Cmd/Ctrl-Shift-D</kbd> | Switches between the light and dark themes. |

## Around the app

- **Look a station up without logging it.** Type the callsign into **Quick Lookup** at the bottom of the home screen.
- **See everything about the station you're working.** Select the information area above the primary logging controls.
- **Work a spot.** Select a spot in the **SPOTS** panel to fill in its callsign and set its frequency. A connected radio tunes there too.
- **Find a setting by name.** Type `SET` and a word, such as `SET awake`, to find the setting that matches and see its value. Add a value to change it.
- **Keep the screen on.** **Keep Device Awake** in **Settings** stops the device from sleeping while you're logging.
- **Refresh reference data before you leave home.** Type `UPDATE DATA` to check every data file, such as the park and summit lists, for a newer copy.
- **Reporting a problem?** Type `DIAGINFO` to gather the details that help. See [Getting help](/logger/help/getting-help/).
