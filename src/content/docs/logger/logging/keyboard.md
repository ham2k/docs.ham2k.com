---
title: Keyboard shortcuts and the command palette
description: The command palette, the keyboard shortcuts of Ham2K Power Logger, and the keys that move between the logging controls.
sidebar:
  order: 6
---

With a keyboard attached, you can run Ham2K Power Logger without touching the mouse or the screen. This page lists the keys. Most of it applies to a computer, or to a phone or tablet with a hardware keyboard. The last section covers what's left on a touch screen alone.

In the tables, the first column of keys is for macOS and the second for Windows and Linux.

## The command palette

Press <kbd>Cmd/Ctrl-K</kbd> <other-keys></other-keys> to open the command palette from anywhere in the app. It opens only from the keyboard.

Type into **Search callsigns or type a command**. As you type, the palette lists what matches:

- **Commands**: first what your text would do as a command, then the [commands](/logger/logging/commands/) whose name or keywords start with what you typed. Commands that work on an operation appear only while one is open.
- **Go to**: **New operation**, **Home** and **Settings**.
- **Operations**: your operations whose title matches. Select one to open it.

If you type a callsign, the Logger looks it up and shows the result below the list.

Use <kbd>↑</kbd> and <kbd>↓</kbd> to move through the list and <kbd>Enter</kbd> to run the highlighted row. If the command needs a value, as `NOTE` does, the palette types it into the field for you to finish. After a command runs, the palette shows the result for a few seconds and then closes. Press <kbd>Enter</kbd> to close it sooner.

The first few times you open the palette, it suggests two commands to **Try** while the field is empty. The palette also remembers what you pick: type the same text again, and the row you chose for it comes first.

To close the palette without running anything, press <kbd>Esc</kbd> or the shortcut again, or select anywhere outside it.

The palette doesn't open while a settings panel or a dialog is showing. The status bar shows **Cannot use commands while a panel or dialog is open** instead.

![The command palette with GO typed, listing the commands GO HOME, GO MAPS, GO SETTINGS, GO PROFILE and GO STATION](./keyboard-palette.png)

## Shortcuts

### App

These work anywhere in the app.

| Action | macOS | Windows, Linux |
| --- | --- | --- |
| Open the command palette | <kbd>⌘</kbd><kbd>K</kbd> | <kbd>Ctrl</kbd>-<kbd>K</kbd> |
| Switch between light and dark | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>D</kbd> | <kbd>Ctrl</kbd>-<kbd>Shift</kbd>-<kbd>D</kbd> |
| Switch between English and Spanish | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd>-<kbd>Shift</kbd>-<kbd>L</kbd> |
| Larger text | <kbd>⌘</kbd><kbd>=</kbd> | <kbd>Ctrl</kbd>-<kbd>=</kbd> |
| Smaller text | <kbd>⌘</kbd><kbd>-</kbd> | <kbd>Ctrl</kbd>-<kbd>-</kbd> |
| Normal text size | <kbd>⌘</kbd><kbd>0</kbd> | <kbd>Ctrl</kbd>-<kbd>0</kbd> |
| Roomier layout | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>=</kbd> | <kbd>Ctrl</kbd>-<kbd>Shift</kbd>-<kbd>=</kbd> |
| Denser layout | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>-</kbd> | <kbd>Ctrl</kbd>-<kbd>Shift</kbd>-<kbd>-</kbd> |
| Automatic layout density | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>0</kbd> | <kbd>Ctrl</kbd>-<kbd>Shift</kbd>-<kbd>0</kbd> |

### Logging

| Action | macOS | Windows, Linux |
| --- | --- | --- |
| Find in the log | <kbd>⌘</kbd><kbd>F</kbd> | <kbd>Ctrl</kbd>-<kbd>F</kbd> |
| Clear the contact being logged | <kbd>⌥</kbd><kbd>W</kbd> | <kbd>Alt</kbd>-<kbd>W</kbd> |
| Next suggested call | <kbd>⌥</kbd><kbd>Y</kbd> | <kbd>Alt</kbd>-<kbd>Y</kbd> |
| Previous suggested call | <kbd>⇧</kbd><kbd>⌥</kbd><kbd>Y</kbd> | <kbd>Shift</kbd>-<kbd>Alt</kbd>-<kbd>Y</kbd> |

Find opens a bar at the top of the QSO list. Type a number to jump to that QSO, or part of a callsign to filter the list. Add a period at the end to ask for the exact call: `K2HRC.` Press <kbd>↓</kbd> or <kbd>Enter</kbd> to load the match, and <kbd>Esc</kbd> to close the bar.

The suggested call keys work while an extension is suggesting calls that fit what you've typed.

### Keying

These work in an operation, with a radio that the Logger can key. See [CW and voice keying](/logger/station/keying/).

| Action | macOS | Windows, Linux |
| --- | --- | --- |
| Send message 1 to 8 | <kbd>F1</kbd> to <kbd>F8</kbd>, or <kbd>⌥</kbd><kbd>1</kbd> to <kbd>⌥</kbd><kbd>8</kbd> | <kbd>F1</kbd> to <kbd>F8</kbd>, or <kbd>Alt</kbd>-<kbd>1</kbd> to <kbd>Alt</kbd>-<kbd>8</kbd> |
| Stop sending | <kbd>Esc</kbd> | <kbd>Esc</kbd> |
| Keyboard mode on or off | <kbd>⌥</kbd><kbd>K</kbd> | <kbd>Alt</kbd>-<kbd>K</kbd> |
| Push to talk | <kbd>&#39;</kbd> | <kbd>&#39;</kbd> |
| Switch between Run and S&P | <kbd>⌥</kbd><kbd>U</kbd> | <kbd>Alt</kbd>-<kbd>U</kbd> |

Push to talk works in phone modes, once you've set **Control PTT with Keyboard** to **Toggle** or **Hold**.

### Station

These work in an operation while you're entering a new contact, not while you have a logged contact loaded. See [Radio control](/logger/station/radio-control/) and [Spots and self-spotting](/logger/finding-stations/spots/).

| Action | macOS | Windows, Linux |
| --- | --- | --- |
| VFO up one fine step | <kbd>⌥</kbd><kbd>↓</kbd> | <kbd>Alt</kbd>-<kbd>↓</kbd> |
| VFO down one fine step | <kbd>⌥</kbd><kbd>↑</kbd> | <kbd>Alt</kbd>-<kbd>↑</kbd> |
| VFO up one coarse step | <kbd>⇧</kbd><kbd>⌥</kbd><kbd>↓</kbd> | <kbd>Shift</kbd>-<kbd>Alt</kbd>-<kbd>↓</kbd> |
| VFO down one coarse step | <kbd>⇧</kbd><kbd>⌥</kbd><kbd>↑</kbd> | <kbd>Shift</kbd>-<kbd>Alt</kbd>-<kbd>↑</kbd> |
| Next spot up the band | <kbd>⌘</kbd><kbd>↓</kbd> | <kbd>Ctrl</kbd>-<kbd>↓</kbd> |
| Next spot down the band | <kbd>⌘</kbd><kbd>↑</kbd> | <kbd>Ctrl</kbd>-<kbd>↑</kbd> |
| Next new multiplier up the band | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>↓</kbd> | <kbd>Shift</kbd>-<kbd>Ctrl</kbd>-<kbd>↓</kbd> |
| Next new multiplier down the band | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>↑</kbd> | <kbd>Shift</kbd>-<kbd>Ctrl</kbd>-<kbd>↑</kbd> |

The down arrow goes up in frequency. A fine step is 10 Hz on CW and data modes and 100 Hz on phone, and a coarse step is ten times that. The spot keys fill in the call of the nearest spot in that direction and tune the radio to it, as when you select the spot.

### Fixed keys

| Key | What it does |
| --- | --- |
| <kbd>Enter</kbd> | Logs the contact, or runs the command in the call field. |
| <kbd>Space</kbd> | Moves to the next field. |
| <kbd>Tab</kbd>, <kbd>Shift</kbd>-<kbd>Tab</kbd> | Moves to the next or the previous field. |
| <kbd>←</kbd>, <kbd>→</kbd> | Move through the text you're typing and, at either end of it, to the previous or the next field. In the secondary logging controls, they move between controls. |
| <kbd>↑</kbd>, <kbd>↓</kbd> | Move up to the secondary logging controls and the log, and back down. In the log, they move from contact to contact. |
| <kbd>Esc</kbd> | Stops sending, backs out one step, or closes. |
| <kbd>Cmd/Ctrl-Z</kbd> <other-keys></other-keys> | Takes back a wipe or a delete. |

A shortcut that would type a character, such as <kbd>&#39;</kbd> or a combination with <kbd>⌥</kbd>, doesn't work while you're in a field for free text, such as a note.

### Choosing your own keys

Choosing your own keys is an [experimental feature](/logger/customizing/experiments/) for now. Type `EXP KB` in the call field to turn it on. **Keyboard Shortcuts**, in **Settings**, then lets you change the keys in these tables, except the fixed ones, and give a key to a command you'd otherwise type.

The keys the Logger comes with are a set called **App Defaults**, which you can't change. To make your own, open **Manage Shortcut Sets…**, duplicate **App Defaults**, and change the copy. You can have several sets, and export or import them as files.

![The Keyboard Shortcuts screen, with the App Defaults set chosen, a search field, and the App commands with their keys](./keyboard-shortcuts.png)

## Moving between the logging controls

With a keyboard attached, the cursor starts in the call field when you open an operation, and returns there after each contact you log. [Logging contacts](/logger/logging/logging-contacts/) describes the fields themselves.

### Along the primary logging controls

The primary logging controls are the fields on the main logging row.

- Press <kbd>Space</kbd> to move to the next field, and from the last field back to the call field. <kbd>Shift</kbd>-<kbd>Space</kbd> moves back one field.
- <kbd>Tab</kbd> and <kbd>Shift</kbd>-<kbd>Tab</kbd> go round the same fields and never leave the row.
- At the end of a value, press <kbd>→</kbd> to move to the next field. At the start, press <kbd>←</kbd> to move to the previous one.
- In an empty field, press <kbd>Backspace</kbd> to move to the end of the field before it.

<kbd>Space</kbd> and <kbd>Tab</kbd> put the cursor at the end of the field's value, with nothing selected. They pass over some fields, such as your own serial number in a contest. Press <kbd>←</kbd> and <kbd>→</kbd> to get to those.

Press <kbd>Enter</kbd> in any field of the row to log the contact.

With **Auto-advance Fields** turned on, in the **Logging** settings, some fields move on by themselves once their value is complete. **Swap logging fields**, in the same place, changes whether your fields or theirs come first.

### Up to the secondary logging controls and the log

1. Press <kbd>↑</kbd> in the main logging row to move up to the secondary logging controls. The control you go to opens, with the cursor in its field.
2. Press <kbd>←</kbd> and <kbd>→</kbd> to move between controls. <kbd>Tab</kbd> steps through the fields of the open control first.
3. Press <kbd>↓</kbd> or <kbd>Enter</kbd> to close the control and return to the field you came from. <kbd>Enter</kbd> doesn't log the contact from a control.
4. Press <kbd>↑</kbd> again to go on to the QSO list. The newest contact loads into the fields for editing.

In the list, press <kbd>↑</kbd> and <kbd>↓</kbd> to move from contact to contact. <kbd>Page Up</kbd> and <kbd>Page Down</kbd> move a screenful, and so do <kbd>Option/Alt-↑</kbd> and <kbd>Option/Alt-↓</kbd> <other-keys><kbd>Option/Alt-↑</kbd> and <kbd>Option/Alt-↓</kbd></other-keys>. <kbd>Cmd/Ctrl-↑</kbd> and <kbd>Cmd/Ctrl-↓</kbd> <other-keys><kbd>Cmd/Ctrl-↑</kbd> and <kbd>Cmd/Ctrl-↓</kbd></other-keys> go to the oldest and the newest contact. Press <kbd>↓</kbd> past the newest contact, or <kbd>Esc</kbd>, to return to the contact you were entering, still as you left it.

### Backing out

Each press of <kbd>Esc</kbd> backs out one layer: it stops a message that's being sent, then closes an open menu, then an open control, then the logged contact you have loaded. It never wipes the contact you're entering. For that, use <kbd>Option/Alt-W</kbd> <other-keys></other-keys>.

## Without a hardware keyboard

On a phone or tablet with only its on-screen keyboard:

- The Logger doesn't select the call field when you open an operation, so the keyboard stays out of the way until you select a field. Select the empty call field once more to put the keyboard away.
- <kbd>Space</kbd> still moves to the next field.
- The command palette isn't available. Type commands into the call field, or into **Quick Lookup** on the home screen.
- **Find in Log** is in **Logging Settings**, which opens from the settings button at the top of the log.
