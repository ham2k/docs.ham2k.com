---
title: Finding your way around
description: A tour of Ham2K Power Logger's screens, from the home screen to an open operation, and how they differ between a desktop window and a phone.
sidebar:
  order: 4
---

Ham2K Power Logger has a small number of screens. This page names their parts, so the rest of the guide can refer to them.

The layout depends on how wide the window is. A wide window, such as a desktop window, a tablet or a large phone held sideways, shows panels side by side. A narrow one, such as a phone held upright or a desktop window dragged narrow, shows one panel at a time.

## The home screen

The Logger opens on the home screen. In a wide window it has three parts:

1. The navigation rail
2. The **Operations List**
3. **Quick Lookup**

![The home screen in a wide window, with three numbered areas: the navigation rail down the left edge, the Operations List with the New operation button, and the Quick Lookup field along the bottom](./way-around-home.png)

### The navigation rail

The rail runs down the left edge and takes you between the main parts of the app:

- **Operations**: the list of your operations. This is where the app starts.
- **Maps**: a map of the references around you. See [Maps](/logger/finding-stations/maps/).
- **Settings**, at the bottom. Select it again to go back to where you were.

On narrow screens, such as on mobile phones, the rail is hidden until you tap on the Ham2K logo. On wide screens, select the logo to show or hide the labels beside the icons.

![The Ham2K logo highlighted at the top left, and the navigation rail below it with its labels showing: Operations, Maps, and Settings at the bottom](./way-around-rail.png)

Some [experimental features](/logger/customizing/experiments/) add options to the rail.

### The Operations List

Each row is one operation: its callsign and title, how many contacts it has, what it was for, and its date. The most recent is at the top. Select a row to open the operation.

Select **New operation** to create an operation and open it. [Operations](/logger/logging/operations/) covers what you can do with them.

You can rearrange the home screen's panels: see [Layouts and panels](/logger/customizing/layouts/).

### Quick Lookup

The **Quick Lookup** field runs along the bottom of the home screen. Type a callsign to see what the Logger knows about that station, and press <kbd>Enter</kbd> for the full details. You can also type [commands](/logger/logging/commands/) here, to change a setting or go to another screen. <kbd>Esc</kbd> clears the field.

## The Maps screen

**Maps** fills the window with a map centered on where you are, showing nearby references such as parks and summits. Search for a place or a reference in the header. Use the buttons down the right edge to zoom, choose which activities you see, choose the map layers, and return to your location. Select the map to list what's at that spot. From that list you can start a new operation at the references you pick.

![The Maps screen with parks marked on the map, and two areas highlighted: the search field in the header, and the column of buttons down the right edge](./way-around-maps.png)

## An open operation

An operation fills the whole window, covering the rail. Select the back button at the top left to return to the home screen.

In a wide window, an operation has:

1. The header
2. The logging panel
3. More panels, as tabs: **INFO**, **SPOTS** and **MAP**

![An operation in a wide window, with three numbered areas: the header across the top, the logging panel on the left, and the INFO, SPOTS and MAP tabs on the right](./way-around-operation.png)

On a narrow screen, such as on a phone, the logging panel and the other panels all appear as a single set of tabs. The menus in the header might move inside the **Tools** menu if there isn't enough room for them on the header.

### The header

![The header of an operation in a wide window, with the title at the left and the Exports, Integrations and Tools buttons at the right highlighted](./way-around-header.png)

- **The title** shows the station callsign and what the operation is for. Select it to open the **Activities** sheet, where you choose the operation's activities and references.
- **Exports** opens the list of files the operation can produce. See [Exporting logs](/logger/data/exporting/).
- **Integrations** is where you import an ADIF file into the operation and connect it to other programs. See [Importing logs](/logger/data/importing/) and [Working with other apps](/logger/customizing/integrations/).
- **Tools** opens **Operation Tools**, which has **Operation Details** and **Delete Operation**.

### The panels

| Panel | What it shows |
| --- | --- |
| **QSOs** | The logging panel: the log and the fields you type contacts into. Its tab shows the contact count. |
| **INFO** | What the Logger knows about the station you're working, or the operation's statistics when you haven't typed a callsign. |
| **SPOTS** | Stations spotted on the air. See [Spots and self-spotting](/logger/finding-stations/spots/). |
| **MAP** | Where your contacts are. |

More panels are available, for example a clock, the weather, solar conditions, radio controls, a panadapter and more, and you can arrange them as you like. See [Layouts and panels](/logger/customizing/layouts/).

## The logging panel

From top to bottom, the logging panel has:

1. **The list of contacts**, oldest at the top. Select a contact to load it into the fields and change it.
2. **The secondary logging controls**: **Time**, **Radio** and others, which show the time, frequency, mode and other details the Logger will save with your next contact. Select a control to open its fields above the row. **More** opens every field of the contact.
3. **The information area**. While you type a callsign, it shows the lookup for that station, along with notes such as **Worked Before** or **Dupe!**. When the call field is empty, it shows a summary of the operation. Select it to open the full information: the **INFO** panel if the window has one, a sheet over the log if not.
4. **The FYI line**, which has its own section below.
5. **The primary logging controls**, the fields on the main logging row: **Their call**, then **Sent** and **Rcvd**, then any fields the operation's contest or activity adds. <kbd>Space</kbd> moves to the next field and <kbd>Enter</kbd> logs.

![The logging panel with its five parts numbered from top to bottom: the list of contacts, the secondary logging controls, the information area, the FYI line and the primary logging controls](./way-around-logging-panel.png)

Select the button on the panel's tab, or on its header, to open **Logging Settings** and choose which fields you see.

[Logging contacts](/logger/logging/logging-contacts/) explains the fields and [Bands, modes and frequency](/logger/logging/bands-and-modes/) the **Radio** control.

### The FYI line

The FYI line is a single line directly above the primary logging controls for news about your station as it is right now: a message the keyer is sending, a high SWR reading from the radio, who just spotted you. It takes no room when there's nothing to say, and each message disappears when it stops being true.

![The FYI line highlighted between the information area and the primary logging controls, with the message Spotted by W1AW on 14.285.0](./way-around-fyi.png)

## The status area

A bar across the bottom of the window shows what the Logger is doing.

- **Messages** appear in the bar: a sync in progress, a data file downloading, the result of a command you typed. Most go away by themselves. When several are waiting, select the bar to list them. If a message is too long for the bar, select it to open it in full.
- **Status icons** are at the right end. The cloud icon shows whether the Logger is connected to the internet, and a radio you've set up has an icon too. Select any of them for a list that says what each one means, such as **Internet: connected**.
- **Notices** are cards that appear above the bar for things you shouldn't miss, such as a failed download or an available update. Dismiss them when you've read them. Earlier ones are under **Notices & Messages** in **Settings**, **About**.

![The right end of the bar with the cloud icon selected, and the list above it saying Internet: connected](./way-around-status.png)

## Settings

**Settings** is a list of panels:

![Settings in a wide window: the list of panels highlighted on the left, and Application Preferences open beside it](./way-around-settings.png)

| Panel | What's in it |
| --- | --- |
| **Callsign** | Your operator callsign and details about you. |
| **Application Preferences** | How the app looks and behaves: language, theme, font scale, logging options. It has a search box. |
| **Station Configuration** | Your radios and other equipment. See [Radio control](/logger/station/radio-control/). |
| **Cloud Sync** | Backup and sync through Ham2K Log Filer. See [Sync and accounts](/logger/data/sync/). |
| **Accounts, Services & Data Sources** | Logins for services such as QRZ.com, and the reference data stored on the device. |
| **Extensions & Features** | Activities, contests, panels and other features you can switch on. See [Extensions](/logger/customizing/extensions/). |
| **Keyboard Shortcuts** | The keys for the app's commands, which you can change. This is an experimental feature for now. See [Choosing your own keys](/logger/logging/keyboard/#choosing-your-own-keys). |
| **Help & Resources** | Links to the community and to support. |
| **About** | The version you're running, updates, notices, release notes and credits. |

Extensions can add panels of their own to the list. [Settings](/logger/customizing/settings/) goes through the panels one by one.

## The command palette

If you have a keyboard, press <kbd>Cmd/Ctrl-K</kbd> <other-keys></other-keys> to open the command palette from any screen. Type a callsign to look it up, a command to run it, or the name of an operation or a screen to go there. See [Keyboard shortcuts and the command palette](/logger/logging/keyboard/).

![The command palette open over the home screen, with "map" typed into it and the command GO MAPS offered below](./way-around-palette.png)
