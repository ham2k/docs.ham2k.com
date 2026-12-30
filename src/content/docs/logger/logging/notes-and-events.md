---
title: Notes and other log entries
description: How to add notes, to-dos, solar and weather readings and breaks to a log in Ham2K Power Logger, and how notes relate to your contacts.
sidebar:
  order: 4
---

Your log can hold more than contacts. Drop a note, a to-do, the solar conditions, the weather or a break into the list in Ham2K Power Logger, each at the time it happened. They sit among your contacts, so the log reads as a record of the whole outing.

You add all of them the same way: type a [command](/logger/logging/commands/) in the call field and press <kbd>Enter</kbd>. Before you select it, the information area tells you what the command is about to do.

| You type | What it adds |
| --- | --- |
| `NOTE` and some text | A note |
| `TODO` and some text | A to-do, which you can tick off later |
| `SOLAR` | The current solar conditions |
| `WEATHER` | The current weather where you're operating |
| `BREAK` | A break in the operation |

![A log with three entries highlighted between the contacts: a note, a solar reading and a to-do](./notes-in-log.png)

## Notes and to-dos

Type `NOTE`, a space, and what you want to remember:

```
NOTE Switched to the vertical, noise is lower
```

The Logger keeps the text as you typed it, capitals and all. `TODO` works the same way, for things to deal with later:

```
TODO Check the time on the contact with W1AW
```

You'll see both in the list as rows of their own, tinted so they stand apart from contacts, with the time, an icon and the text.

When you've dealt with a to-do, select it in the list. A checkbox appears at the start of its **Todo** field. Tick it and save, and the icon on its row turns into a check mark.

## Solar conditions and weather

`SOLAR` fetches the current solar numbers from hamqsl.com: solar flux, the A and K indices and the sunspot number. `WEATHER` fetches the temperature, sky, humidity and wind from Open-Meteo, for the grid square of the [operation](/logger/logging/operations/), or for your device's location when the operation has none. You'll see temperatures in Fahrenheit when your distances are in miles, and in Celsius otherwise.

While you type either command, you'll see the reading in the information area, so you can look at the conditions and then clear the field without logging anything. Press <kbd>Enter</kbd> to add the reading to the log. You need an internet connection for both commands.

To keep conditions on screen all the time, add the **Solar** or **Weather** panel to your [layout](/logger/customizing/layouts/).

## Breaks

`BREAK` marks a pause: what comes after it is a new stretch of the log. You'll see the break as a row across the list, with its time. `START` and `STOP` mark the beginning and the end of the operation in the same way.

Breaks matter most when you move between locations. See [Roving and segments](/logger/logging/rovers-and-segments/).

## Editing and deleting an entry

Select an entry in the list, as you would [a contact](/logger/logging/logging-contacts/). The main logging row tells you what kind it is, and you'll find:

- For a note or a to-do, a **Note** or **Todo** field where you can change the text.
- For a solar or weather entry, the reading, which you can't change.
- For any entry, the time, which you can change in the **Time** control.

Press <kbd>Enter</kbd> or select the save button to keep your changes. To delete the entry, select the trashcan button twice, as you would for a contact. Turn on **Show deleted QSOs** and you'll see deleted entries too.

## Notes and contacts

A note isn't necessarily tied to a contact. Often it's just a quick way to write down something you want to remember later: you changed antennas, the noise came up, someone stopped to ask about your radio. Type it, press <kbd>Enter</kbd> and get back to calling. The note takes its place in the log by its time, between the contacts you made before and after it, without belonging to either.

When what you want to remember is about one contact, you can also write it in the contact itself, in the **Notes** section of the **More** form. To have it closer at hand, turn on the **Notes** control in **Logging Controls**. A contact with a note carries a small marker on its row in the list.

Notes about a station, which come up every time you type its callsign, are something else: see [Callsign notes](/logger/finding-stations/callsign-notes/). An operation also has a **Notes** field of its own, in **Operation Details**.

## Notes in exports

The Logger treats notes as private. It leaves contact notes out of an export unless **Include private info** is on. It writes notes, to-dos, readings and breaks only to the **Full ADIF Export**, the complete copy of the log that you keep for yourself. See [Exporting logs](/logger/data/exporting/).
