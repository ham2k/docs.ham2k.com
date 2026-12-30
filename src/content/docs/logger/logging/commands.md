---
title: Commands
description: The commands you can type into the call field of Ham2K Power Logger, how to enter them, and what each one does.
sidebar:
  order: 5
---

You can type commands as well as callsigns into the call field of Ham2K Power Logger. Use them to change the band, set the time, add a note, send a spot or open a screen, without taking your hands off the keyboard.

## Typing a command

1. Type the command into **Their call** while you're entering a new contact.
2. Read the information area. After a short pause it tells you what the command is about to do.
3. Press <kbd>Enter</kbd>, or select the log button. The Logger runs the command, clears the field and shows a confirmation.

![20M typed into Their call, and the question Change band to 20m? highlighted in the information area](./commands-typed.png)

If a command can't run, it tells you why, and your text stays in the field so you can correct it. <kbd>Enter</kbd> doesn't run a command that's still waiting for its value, such as `OPER` with no callsign.

The Logger doesn't recognize commands while you're editing a contact that's already in the log.

The call field writes in capitals, so it doesn't matter how you type a command. This page shows them in capitals.

### Spaces

<kbd>Space</kbd> in the call field normally moves you to the next field. Once you've typed a command that takes text, such as `NOTE` or `SET`, <kbd>Space</kbd> types a space instead, and the text keeps the capitals and small letters you give it. To leave the field with the keyboard after that, press <kbd>Space</kbd> twice at the end of the text.

In some commands you can also type a slash in place of the space: `OPER/KI2D`, `POSITION/2`, `GO/MAPS`, `FIND/W1AW`, `SPOT/QRT`.

### Other places that take commands

- **Quick Lookup**, on the home screen, runs commands when you have no operation open. A command that works on an operation tells you that it needs an open one.
- The command palette lists the commands and runs them from anywhere in the app. See [Keyboard shortcuts and the command palette](/logger/logging/keyboard/).

## Band, mode and frequency

[Bands, modes and frequency](/logger/logging/bands-and-modes/) explains how the Logger records these. With a radio connected, it also sends the radio any frequency, mode or power you set this way.

| Type | What it does |
| --- | --- |
| `20M`, `20`, `70CM` | Changes to that band and clears the frequency. Any band the Logger knows works, including ones you haven't turned on in **Settings**. `75M` gives 80m. |
| `10G`, `1.2G`, `5.7GHZ` | Changes to a microwave band by its frequency in GHz: `1.2G` is 23cm, `10G` is 3cm. |
| `14285`, `14.285`, `146.52` | Sets the frequency, in kHz or MHz. It has to fall inside a band the Logger knows. |
| `.285` | Sets the kHz and keeps the MHz you're on: on 14.200 it gives 14.285. |
| `CW`, `SSB`, `USB`, `LSB`, `FM`, `AM`, `RTTY`, `FT8`, `FT4`, `FT2` | Sets the mode. |
| `75W`, `5W`, `2.5W` | Sets the power logged with your contacts. |

## Time

Use these to set the time of the contact you're entering, in UTC, and stop the clock there. [Logging contacts](/logger/logging/logging-contacts/) explains what happens to the time after each contact.

| Type | What it does |
| --- | --- |
| `12:33`, `12:33:30` | Sets the time and keeps the date. |
| `:34` | Sets the minutes and keeps the hour. The seconds go to zero. |
| `::30` | Sets the seconds only. |
| `3/18` | Sets the date and keeps the year. The order is the one your device uses for dates, so a device set to day first reads `18/3`. |
| `+5M`, `-1H`, `+30S`, `+3D` | Moves the time forward or back by minutes, hours, seconds or days. A number with no letter counts as minutes: `+5`. |
| `NOW` | Goes back to the clock. |

## Notes and log entries

Each of these adds a row to the log. See [Notes and other log entries](/logger/logging/notes-and-events/).

| Type | What it does |
| --- | --- |
| `NOTE antenna down for repairs` | Adds a note. |
| `TODO check the last call` | Adds a to-do. |
| `SOLAR` | Fetches the current solar conditions and adds them to the log. |
| `WEATHER` | Fetches the current weather at the operation's location, or at your device's location when the operation has none, and adds it to the log. |

`NOTE` and `TODO` need an open operation. `SOLAR` and `WEATHER` also work without one: they show the reading and log nothing.

## Spotting

[Spots and self-spotting](/logger/finding-stations/spots/) explains where spots go. You need an open operation for these commands.

| Type | What it does |
| --- | --- |
| `SPOT`, `SPOT calling cq` | Spots you on your current frequency, with the comment if you give one. `SPOTME` does the same. |
| `SPOT pota: hunters first` | A name followed by a colon sends the spot to that one service. |
| `QRV`, `QRT`, `QSY`, `QRX` | Spots you with that Q-code at the start of the comment: `QRT thanks all`. |
| `SPOTLAST`, `SPOTLAST loud here` | Spots the station you logged most recently. |
| `W1AW:SPOT` | Spots the station whose call comes before the colon, on your frequency. The call stays in the field, so you can carry on logging it. It needs a frequency, and the time has to be the live clock. |
| `RESPOT` | Turns on **Auto re-spot** at your usual interval. `RESPOT 15` sets the minutes, from 5 to 60. `RESPOT OFF` turns it off. |

`CLUSTER` opens the **Cluster Console**. It's available when one of your extensions uses the DX cluster, and you don't need an operation for it.

## Operation and segments

| Type | What it does |
| --- | --- |
| `BREAK` | Adds a break to the log and starts a new segment. |
| `ROVERQTH` | Adds a break, then opens **Operation Location** for your new location. |
| `START` | Marks the start of the operation. |
| `STOP`, `END` | Marks the end of the operation. |
| `FIND 25` | Jumps to QSO number 25. |
| `FIND K2` | Filters the log to callsigns that contain `K2`. A period at the end asks for the exact call: `FIND K2HRC.` |
| `FIND` | Opens the find bar. |
| `W1AW:FIND`, `W1AW:?` | Shows your contacts with that station, and leaves the call in the field. |

![The find bar above the list, with W1 typed and the log filtered to two contacts: W1AW and W1MX](./commands-find.png)

[Roving and segments](/logger/logging/rovers-and-segments/) explains breaks and the start and end markers.

## Operator and position

| Type | What it does |
| --- | --- |
| `OPER KI2D` | Records `KI2D` as the operator of the contacts you log from now on. `OPERATOR` does the same. |
| `POSITION 2` | Sets this device's operating position, from 1 to 99. `POSITION 0` clears it. |

See [Several stations and operators](/logger/logging/multi-operator/).

## Radio and keying

| Type | What it does |
| --- | --- |
| `20WPM` | Sets the CW keyer speed of the connected radio. |
| `KEYER` | Shows the keyer and its messages. It needs an open operation and a radio that can send CW or play voice messages. `MACROS` does the same. |
| `RUN` | Sets your operating style to running. |
| `SNP` | Sets your operating style to search and pounce. `SP` and `S&P` do the same. |

The Logger refuses `RUN` and `SNP` while **Track run / S&P operating styles**, in the **Logging** settings, is set to **Never**. See [Radio control](/logger/station/radio-control/) and [CW and voice keying](/logger/station/keying/).

## Settings

| Type | What it does |
| --- | --- |
| `SET` and a name | Finds settings by name and opens the ones that match, for you to change. |
| `SET` with a name and a value | Changes the setting: `SET ZEROBEAT OFF` turns off **Avoid Zero-Beating on Spots**. |
| `SHOW` and a name | Turns a setting on: `SHOW GRID` turns on **Show Grid field**. |
| `HIDE` and a name | Turns a setting off: `HIDE NUMBERS` turns off **Numbers Row**. |

For the name, you can type part of the setting's label. When it matches one setting, you'll see that setting's current value in the information area before you press <kbd>Enter</kbd>. A setting that takes on or off accepts `ON`, `OFF`, `YES`, `NO`, `Y` or `N`. A setting you can't type on one line opens for you to edit. [Settings](/logger/customizing/settings/) describes the settings themselves.

## Getting around

Type `GO` and a place to open that part of the app. The first letters are enough when they fit one place only: `GO MA`.

| Type | Opens |
| --- | --- |
| `GO HOME` | The **Operations List**. |
| `GO MAPS` | [Maps](/logger/finding-stations/maps/). |
| `GO SETTINGS` | **Settings**. |
| `GO PROFILE` | Your callsign and profile. |
| `GO STATION` | **Station Configuration**. `GO CAT` does the same. |
| `GO SYNC` | The sync settings. |
| `GO ACCOUNTS` | Your accounts and data sources. `GO DATA` does the same. |
| `GO EXTENSIONS` | **Extensions & Features**. |
| `GO HELP` | **Help & Resources**. |
| `GO ABOUT` | **About**. |

Go to a place on the home screen and you leave the operation you're in. A settings panel opens over it. Close any open dialog before you use `GO`.

## Updates

| Type | What it does |
| --- | --- |
| `UPDATE DATA` | Checks every data file for a newer copy. `UPDATE ALL` does the same. |
| `UPDATE POTA` | Checks the data files whose names match the words you give. |
| `UPDATE APP` | Checks for a newer version of the Logger. |
| `UPDATE EXT` | Checks your installed extensions for updates. |

You can type `UPD` in place of `UPDATE`.

## Sync and support

| Type | What it does |
| --- | --- |
| `SYNCALL` | Replaces this device's log with the copy in your account. See the caution below. |
| `REPORT` and a description | Sends a problem report to the developers. It can include account, app and operation information. |
| `DIAGINFO` | Opens **Diagnostic Information**, which you can copy or send to the developers. |

:::caution
`SYNCALL` asks **Replace this device's log?** and, when you select **Wipe and Resync**, backs up and clears the log on this device, then downloads your account's log again. Contacts that haven't synced yet don't come back.
:::

You need sync turned on for `SYNCALL` and `REPORT`: see [Sync and accounts](/logger/data/sync/). For other ways to reach the developers, see [Getting help](/logger/help/getting-help/).

## Commands from extensions

[Extensions](/logger/customizing/extensions/) can add commands of their own. You'll find them in the command palette along with the ones on this page.
