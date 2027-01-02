---
title: Logging contacts
description: How to enter, save, correct and delete contacts in the logging panel of Ham2K Power Logger.
sidebar:
  order: 2
---

The logging panel of Ham2K Power Logger, below the list of QSOs in an [operation](/logger/logging/operations/), is where you log contacts. From the bottom up, it has three parts:

1. The **primary logging controls**, on the main logging row: the call field, the fields that follow it, and the log button.
2. The information area, which tells you what the Logger knows about the callsign you're typing. When the call field is empty, it shows the operation's statistics.
3. The **secondary logging controls**, a row that shows and sets the rest of the contact: time, frequency and mode, activity references and more.

![The logging panel with W1AW typed, and its three parts numbered from the bottom up: the primary logging controls, the information area and the secondary logging controls](./logging-contacts-panel.png)

## The call field

Type the other station's callsign into **Their call**. The Logger starts looking the station up while you're still typing.

If you missed part of the call, type a `?` in its place, like `W1A?`, and log it. The list shows the call in orange until you correct it, and the Logger doesn't look it up or score it until then.

You can type more than a single callsign here:

- Several callsigns separated by commas, as in `KN2X,W8NI`, to log a contact with each of them. See [Multiple operators](#multiple-operators).
- A partial call and a full one separated by `//`, as in `K2//W1AW`, when several stations call you at once. See [Call stacking](#call-stacking).
- A [command](/logger/logging/commands/), such as `20m` or `NOTE`.

:::tip[On a phone]
Type a period in a callsign and it turns into a slash, so `KI2D.P` gives you `KI2D/P` without changing keyboards. Turn on **Numbers Row**, in the **Logging** settings, to add a row of number keys above the keyboard.
:::

## Reports and other fields

**Sent** and **Rcvd** follow the call field. Leave them empty to log the default report for the mode, which each field shows as a faint hint: `59` on phone, `599` on CW and data modes, `+0` on FT8 and the other weak-signal modes. To change the three defaults, open [Settings](/logger/customizing/settings/), then **Logging**.

You only need to type what differs from the default:

| You type | Phone | CW |
| --- | --- | --- |
| `5` | `55` | `559` |
| `7` | `57` | `579` |
| `2` | `32` | `329` |
| `57` | `57` | `579` |
| `5NN` | `599` | `599` |

The Logger completes the report when you leave the field or log the contact, and turns cut numbers into digits. On FT8 and the other weak-signal modes, it logs the report exactly as you typed it.

Activities and contests add fields of their own to the main logging row, such as a serial number or a section. Two more are optional: select the settings button at the top of the log to open **Logging Settings**, and turn on **Show State field** or **Show Grid field**. If you don't log reports, **Show RST fields** is there too. When the lookup finds a state or grid, the field shows it as a hint. Type over it only when the station tells you otherwise.

Press <kbd>Space</kbd> or <kbd>Tab</kbd> to move to the next field. The arrow keys work too: at the end of a value, <kbd>→</kbd> moves to the next field, and at the start, <kbd>←</kbd> moves back to the previous one. [Keyboard shortcuts and the command palette](/logger/logging/keyboard/) has the rest of the keys.

## The information area

While you type a callsign, the information area shows what the Logger knows about that station:

- The station's location, with a country flag for DX stations. If your operation has a location of its own, the distance is there too. Turn on **Show Bearing**, in the **Logging** settings, to add the bearing.
- The operator's name, or your [callsign note](/logger/finding-stations/callsign-notes/) for that station.
- A row of small colored labels that tell you what the contact is worth. **Dupe!** shows at once when the contact would be a duplicate. Pause for a moment and the others follow: how many times you've worked the station before, whether the band, mode or entity is new, with **New Band**, **New Mode** or **New DXCC**, and what an activity or contest has to say about it.

Select the information area to see everything about the station: on the **INFO** tab in a wide window, in a pane of its own on a phone. Select the **Dupe!** label, or the one that counts your earlier contacts, to see your other contacts with that station in the log. [Callsign lookups](/logger/finding-stations/callsign-lookups/) explains where the information comes from.

## Saving a contact

Press <kbd>Enter</kbd> in any field of the main logging row, or select the log button at the end of the row. The contact joins the list, the fields clear, and the cursor returns to the call field.

A contact needs a band or a frequency, and a mode. If one is missing, the Logger doesn't save: it tells you what's missing and opens the **Radio** control so you can set it. A red **No Band** or **No Mode** warning stays above the main logging row until you do. See [Bands, modes and frequency](/logger/logging/bands-and-modes/).

To throw away what you've typed, select the **Wipe** button beside the information area, or press <kbd>Option/Alt-W</kbd> <other-keys></other-keys>. Changed your mind? For five seconds the button reads **Undo**, and puts it all back.

If you move to another frequency in the middle of a contact, the Logger wipes what you typed, since you're no longer listening to that station. This happens when you change band or mode, or move more than 1 kHz on phone or 200 Hz on CW and digital modes, whether you turn the radio's dial, select a spot or type a command. The button then offers the same **Undo**, and it puts the frequency back as well. If you change the frequency in the **Radio** control you're correcting the contact, so the Logger doesn't wipe anything.

## The time

The Logger records the current time with each contact you log. The **Time** control shows the clock, in UTC.

To log contacts you made earlier, open **Time** and type the time, the date or both. The Logger then stays at the time you set, and the control shows a pause sign. After each contact the time moves on by the **Increment per QSO** you choose in the control's **Manual Time** settings: none, or 1, 2, 5 or 10 minutes. Select **Now** to go back to the clock.

![The Time control open, with its Time (UTC) and Date fields highlighted above the secondary logging controls](./logging-contacts-time.png)

You can also set the time from the call field, with commands such as `12:33` or `NOW`.

## The secondary logging controls

The secondary logging controls are in a row above the information area, and each one shows its current value. Select a control to open its fields right above the row. Select it again, or select another one, to close it. Select the arrow button at the end of the row to spread the controls over several rows.

- **Time** and **Radio** are always there. **Radio** has the band, frequency and mode.
- Each activity adds controls for its own references, such as the park of the station you're working.
- **Self-spotting** appears when you can send spots from the operation. It reads **Spotting** while you have a logged contact selected. See [Spots and self-spotting](/logger/finding-stations/spots/).
- **Operator** appears when the operation has an operator other than its station callsign, or more than one station callsign. See [Several stations and operators](/logger/logging/multi-operator/).
- **Power** and **Notes** stay hidden until you turn them on.
- **More** opens a form with every field of the contact.

To choose which controls appear and in what order, select the gear button in the row to open **Logging Controls**. Tick or untick a control to show or hide it, and drag it by the handle icon beside its name to move it. You can't hide **Time** and **Radio**.

![The secondary logging controls spread over two rows, with the arrow button and the gear button highlighted](./logging-contacts-gear.png)

![The Logging Controls dialog, listing each control with a handle to drag it and a checkbox to show it. Time and Radio are ticked and locked](./logging-contacts-controls.png)

### More

**More** opens the full contact, in four sections:

- **QSO**: date, time, frequency, band, mode, and the reports.
- **Their info**: call, name, city, state, entity, CQ and ITU zones, grid, coordinates and their power. Stations in the United States also have county and ARRL section.
- **Our info**: operator and position.
- **Notes**: a free-text note about this contact.

![The Edit QSO form for a contact, showing the date, time, frequency, band, mode and reports of the QSO section](./logging-contacts-more.png)

## Editing and deleting a contact

Select a contact in the list to load it into the logging panel. Change any field or control, then press <kbd>Enter</kbd> or select the save button, which takes the log button's place. Once you've changed something, the second button reads **Revert**: select it to put the contact back as it was. To leave the contact without saving, select it again or press <kbd>Esc</kbd>.

![A contact with W1AW selected in the list and loaded into the logging panel, which has turned blue and has a trashcan button and a save button](./logging-contacts-edit.png)

If you were typing something before you selected the contact, the Logger remembers it and brings it back when you're done.

To delete the contact you've selected:

1. Select the trashcan button beside the information area. The fields lock, and the Logger asks you to select the trashcan button one more time.
2. Select the trashcan button that has taken the save button's place. To cancel instead, select **Undo delete**.

This is on purpose: to prevent accidental deletions, it takes two taps, and the second one is in a different place than the first.

The list hides the contacts you delete. To see them, struck through, turn on **Show deleted QSOs** in **Logging Settings**. To bring one back, select it and then select **Restore**.

## Advanced logging

### Multiple operators

Sometimes one station has several operators who take turns at the microphone. Separate their callsigns with commas to log one contact for each: `KN2X,W8NI` saves two contacts, five seconds apart, that share everything else you entered. The Logger looks each callsign up on its own. If one of them isn't a plausible callsign, it logs nothing.

In a contest where you send serial numbers, the Logger logs the callsigns one at a time, so each operator gets the number you sent them.

When it's your own station that has several operators, see [Several stations and operators](/logger/logging/multi-operator/).

### Call stacking

When several stations call you at once, you often copy one full call and only pieces of the others. Call stacking keeps those partial calls in the call field while you work the station you did copy. Separate the calls with two slashes, or on a phone with two periods.

For example, you call CQ. You hear a station starting with `K2`, then `W1AW` on top of it, and finally one ending in `2D`:

1. Type `K2//W1AW//2D` in the call field.
2. Answer W1AW, the only full call. Fill in the signal reports and press <kbd>Enter</kbd> or select the log button. The Logger logs `W1AW` and leaves `K2//2D` in the call field.
3. Transmit "OK, the K2 station, go ahead now". Put the cursor right after `K2` and complete the call, so the field reads `K2HRC//2D`. Give the report and log the contact. Now only `2D` is left.
4. Transmit "OK, the 2D station, go ahead now". Complete the call to `KI2D`, give the report and log that contact too. The field is clear, and you can call CQ again.

A few things to know:

- The Logger logs one call at a time: the one the cursor is in. If that one is still a partial, it logs the closest full call to its left. That's why step 2 logs `W1AW` even with the cursor at the end, after `2D`.
- Work the calls in any order. Put the cursor in the one you want before you log.
- Each contact starts fresh. The reports and other details you entered for one station don't carry over to the next.
- Don't add a `?` to a partial you plan to complete. The Logger treats a call with a `?`, such as `W1A?`, as one you want to log the way it is.
- You can stack full calls as well: `W1AW//K2HRC`.

### Call expansion

You can log a group of callsigns by typing a short name for it. The group comes from your [callsign notes](/logger/finding-stations/callsign-notes/#expanding-a-note-into-callsigns): an entry whose note is a comma-separated list of callsigns.

For example, if the note for `CLUB` is `KN2X,W8NI`, type `//CLUB` and press <kbd>Enter</kbd>. The list replaces the name, so you can check and correct it. Press <kbd>Enter</kbd> again to log one contact for each callsign. You can also expand a name inside a stack.

## Other tools

Select the settings button at the top of the log to open **Logging Settings**, which has two more tools:

- **Find in Log** jumps to a QSO number, or filters the list by callsign. You can also type `FIND` in the call field: see [Commands](/logger/logging/commands/).
- **Lookup all QSOs** looks up every contact in the operation again.
