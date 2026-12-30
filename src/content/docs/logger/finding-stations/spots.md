---
title: Spots and self-spotting
description: How to find stations to work in the Spots tab, and tell the world where you are with the Self-spotting control and the SPOT, QRV, QRT and QSY commands.
sidebar:
  order: 3
---

A spot says that a station is on a frequency right now. Ham2K Power Logger collects spots from the programs you take part in, lists them in an operation's **SPOTS** tab, and can post spots of its own: of you, or of a station you worked.

## Where spots come from

Spots come from extensions. Each activity brings its program's spots: POTA from pota.app, SOTA from SOTAwatch, WWFF from wwff.co, and so on for the [other activities](/logger/activities/activities/). Spot sources that belong to no single activity are extensions of their own, which you install from the catalog. They include:

- **Cluster Spots**: everything your DX cluster node announces. Pick the node in **Settings**, under **DX Cluster**.
- **PnP: ParksnPeaks Spots**: WWFF and SiOTA spots from Australia and New Zealand.

See [Extensions](/logger/customizing/extensions/) for how to install them.

Spots need **Assistance** to be on for the operation. It's a switch under **Advanced** in the operation's details, and some contests turn it off to follow their rules. With it off, the tab tells you spots are disabled for the operation.

## The Spots tab

![The SPOTS tab, with the filter buttons, Your Spots and a worked station highlighted. The spots are grouped by band, and the worked one is dimmed and struck through](./spots-tab.png)

Each row shows a frequency, band and mode, the station's call, and what it's doing: a park, a summit, a comment. You'll see a [callsign note](/logger/finding-stations/callsign-notes/)'s emoji next to the call. The Logger dims and strikes through the stations you've already worked on that band and mode.

The list refreshes every two minutes. To fetch spots now, select the refresh button above it.

The Logger pins spots of your own station to the top of the list under **Your Spots**, whatever the filters say.

### Filters

Select the row with the spot count to open **Filter Spots**. The Logger remembers your choices.

| Filter | What it does |
| --- | --- |
| **Band** | **Automatic** follows the band you're on. Or pick **All Bands** or one band. |
| **Mode** | **Automatic** follows your mode. Or pick **All Modes**, **Phone & CW**, or Phone, CW or Digital alone. |
| **Age** | Hides spots older than 15, 30, 60 or 180 minutes. |
| **Sources** | Switches each spot source on or off. |
| **Continent** | Shows only stations in the continents you leave ticked. |
| **Sorting** | **By Spot Time** or **By Frequency**. |
| **Group by Band** | Splits the list into a section for each band. |
| **Group Calls with Notes** | Adds a **Calls of Note** section at the top, with the spots of stations that have a callsign note. They stay in the main list too. |

![The Filter Spots dialog, with the Band, Mode and Age lists, the Sorting choices, and a switch for the POTA.app source](./spots-filters.png)

## Working a spot

Select a spot. The Logger fills the call, frequency, mode and references into the logging controls, and tunes your radio if one is [connected](/logger/station/radio-control/). Make the contact and log it as usual.

![The logging panel after selecting a spot of W9YB, with the call, the frequency and the park filled in and highlighted](./spots-picked.png)

If you'd already started typing another contact, the Logger asks first. Select **Go back** to keep what you had, or **Clear and log spot** to replace it.

You can also slide a row sideways:

- Slide right to **Log it**: you log the contact in one move.
- Slide left to **Ignore** a spot, which marks it as worked. Slide again to **Restore** it.

From the keyboard, press <kbd>Cmd/Ctrl-↓</kbd> to pick the next spot up the band and <kbd>Cmd/Ctrl-↑</kbd> the next one down <other-keys><kbd>Cmd/Ctrl-↓</kbd> and <kbd>Cmd/Ctrl-↑</kbd></other-keys>. Add <kbd>Shift</kbd> to stop only at new multipliers. These keys skip stations you've already worked.

### Avoid zero-beating

With a radio connected, **Avoid Zero-Beating on Spots** tunes a few hertz away from a CW spot instead of exactly onto it, so that everyone answering the spot isn't calling on the same note. Use **Zero-Beat: Avoidance range** to set how far, from 10 to 75 Hz. Search for both in **Settings**.

## Spotting yourself

When you spot yourself, the Logger posts your call, frequency and mode to every program your operation is part of that takes spots: a POTA activation goes to pota.app, a SOTA activation to SOTAwatch, and so on. Other destinations are extensions you add, such as **Cluster Spots** for the DX cluster or **Discord Spotterbot** for Discord servers. Some need an account, which you set up under **Accounts, Services & Data Sources** in **Settings**.

Before you can spot, you must have a frequency set, and the operation must allow **Self-spotting**. You'll find that switch next to **Assistance** in the operation's details, and a contest that forbids self-spotting turns it off.

### The Self-spotting control

**Self-spotting** is one of the [secondary logging controls](/logger/logging/logging-contacts/#the-secondary-logging-controls).

1. Open **Self-spotting**. The icons show where the spot will go.
2. Type a **Comment** if you want one.
3. Select **Self-spot at** followed by your frequency.

![The Self-spotting control open, with the Comment field and the Self-spot at 14.328 button highlighted](./spots-self-spot.png)

Each icon turns green or red to show whether its destination took the spot.

Right after a self-spot, the button offers **Re-spot every** so many minutes. Accept it and the Logger repeats the spot for you, counting down on the control. Auto re-spotting stops when you change frequency, when you spot with `QRT` or `QRX`, or when you stop it from the control.

### The commands

It's quicker to type a command in the call field. Press <kbd>Enter</kbd> to send it.

| Command | What it does |
| --- | --- |
| `SPOT` | Self-spot. Add a comment after a space: `SPOT calling CQ`. `SPOTME`, `SPME` and `SELFSPOT` do the same. |
| `QRV`, `QRT`, `QSY`, `QRX` | Self-spot with that Q-code as the start of the comment: `QRT thanks all`. |
| `SPOT pota: hunters first` | A source name and a colon first sends the spot to that source alone. |
| `RESPOT` | Turn on auto re-spot. `RESPOT 15` sets the interval, from 5 to 60 minutes. `RESPOT OFF` stops it. |
| `SPOTLAST` | Spot the station you logged last. |
| `W1AW:SPOT` | Spot the station whose call comes before the colon. |
| `CLUSTER` | Open the DX cluster console. |

[Commands](/logger/logging/commands/) lists everything else the call field understands.

### Spotting settings

In **Settings**, under **Spotting**:

- **Auto re-spot every** sets the usual interval.
- **Auto re-spot by default** starts auto re-spotting after any spot, without waiting for you to accept the offer.
- **Pulse before each auto re-spot** makes the control pulse blue just before a re-spot goes out, your last chance to stop it.
- Under **Destinations**, choose what each destination receives: **All spots**, **Only QRV and QRT**, **Any except auto re-spots**, or **Don't send spots**.
- **Enable local spots** adds the calls you hear to your own **SPOTS** list. They stay on your device.

## Spotting another station

Many activators have no coverage to spot themselves. To spot one you just worked, select the contact in the log. The control now reads **Spotting**: open it, and its button reads **Spot**, the call, and the frequency. You can only do this for a recent contact. After that, the Logger says it's too late to spot.

To do the same from the call field, use `SPOTLAST` or the `W1AW:SPOT` form.

## Several stations under one call

When several devices log one operation under the same station call, give each an **Operating Position (multi-station)** number, under **Advanced** in the operation's details or with the `POSITION` command. The Logger then adds it to your self-spots, so position 1 spots as `KI2D/OP1` and position 2 as `KI2D/OP2`, and hunters can tell the stations apart. See [Several stations and operators](/logger/logging/multi-operator/).
