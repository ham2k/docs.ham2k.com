---
title: Roving and segments
description: How to split an operation into segments with BREAK and ROVERQTH when you change location, references or callsign, and what that does to scoring and exports.
sidebar:
  order: 8
---

As a rover, you move during an [operation](/logger/logging/operations/): to the next park, the next county, the next grid square. Ham2K Power Logger keeps one log for the whole trip and splits it into segments, so each contact stays tied to the place you made it from.

## What a segment is

A segment is a stretch of the log you make under one set of facts: the station callsign, the activity references, and the location, meaning the grid, the coordinates, the state and the county.

An operation starts as a single segment. Until you add a break, any change to its references or its location applies to every contact in the log.

A break ends one segment and starts the next. From then on, the changes you make to the operation's references or location apply to the contacts after the break, and the contacts before it keep what you made them under.

You'll see the break as a row in the QSO list, with the callsign, references and grid that apply from there on. With the first break in a log, the Logger also adds a start row ahead of the first contact, holding what you made the earlier contacts under. That's the operation's start marker, the same one `START` adds. See [Notes and other log entries](/logger/logging/notes-and-events/) for how these rows sit in the log.

![The QSO list of a rover's log, with the break row Now at US-5380, FN21sq highlighted between two groups of contacts](./rover-break.png)

## Moving to a new place

Add the break before you change anything, so the contacts you've made keep the old place.

1. Type `BREAK` in the call field and press <kbd>Enter</kbd>. See [Commands](/logger/logging/commands/).
2. Select the operation's title to open the **Activities** sheet.
3. Change the references to the ones for the new place: see [Activities](/logger/activities/activities/). To change the location, select the location beside the search field to open **Operation Location**.
4. Close the sheet and carry on logging.

When only your location changes, type `ROVERQTH` to do this in one go. It adds the break and opens **Operation Location**, where you type the new grid under **Selected Location** or pick **Device GPS**. You'll find the state and the county under **More Details**. If you cancel, the break stays, with the location you had before.

The same rule applies when you change the station callsign: type `BREAK` first, and the earlier contacts keep the callsign you made them with. See [Several stations and operators](/logger/logging/multi-operator/).

## Start and end markers

Type `START` to add a row that marks the start of the operation. An operation has one start marker, and the Logger refuses the command when it already has one.

Type `STOP`, or `END`, to add a row that marks the end. Type it again later and you move the end marker to the current time.

Neither one starts a new segment. Controls to start, pause and finish an operation are part of the experimental Operation Lifecycle feature: see [Experimental features](/logger/customizing/experiments/).

## Following your GPS

Turn on **Live GPS location**, a switch in **Operation Location**, to keep the operation's location current as you move.

- The Logger stamps each new contact with your position at the moment you log it.
- Every five minutes, the Logger moves the operation's own location if the grid square has changed. Contacts already in the log stay where you made them.
- It works only while the operation is open. The Logger doesn't track your position in the background.
- You set it for each operation on each device.
- It stays on only while the location comes from GPS. Type a grid, or pick a reference as the location, and it turns off.

If the Logger isn't allowed to use the device's location, you'll see **Live GPS location is paused** in the status bar until you allow it.

Following GPS changes the location only. For a new park, a new county or anything else you enter as a reference, add a break and change it yourself.

## Scoring

The Logger scores each contact with the references and the location of its own segment, so the score doesn't change when you move on.

In a QSO party, type `BREAK` and change your county in the party's setup each time you move. A station you worked from one county counts again when you work it from the next. Where a party allows county-line operation, enter both counties with a slash between them, and each contact counts for both.

In the ARRL VHF contests your grid comes from the segment the contact is in. As a rover, you earn a multiplier for each grid square you make contacts from, and a station you work again from a new grid isn't a duplicate.

[Contests](/logger/activities/contests/) covers scoring in general.

## Exports

- A file for one reference, such as a park, holds only the contacts you logged while that reference applied.
- The full ADIF export holds the whole log. Each contact carries the grid, coordinates, state and county of its segment.
- If you changed the station callsign at a break, each callsign's files hold only the contacts you made under it.

See [Exporting logs](/logger/data/exporting/).
