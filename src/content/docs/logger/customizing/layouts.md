---
title: Layouts and panels
description: How to arrange the panels of Ham2K Power Logger's screens, which panels you can add, and how the layout adapts to a phone.
sidebar:
  order: 2
---

You can arrange the panels that make up two of Ham2K Power Logger's screens: the **Operations** screen and an open operation. A panel is one piece of the screen with one job, such as the log, the spots list or a clock. Panels sit side by side, stacked, or as tabs that share the same space.

## What you start with

On a wide window, an operation shows **QSOs**, the log and the logging controls, on the left, and a group of three tabs on the right: **INFO**, **SPOTS** and **MAP**. The **Operations** screen shows **Operation List** beside **Current Version**.

On a narrow window, such as a phone, an operation is one strip of tabs: **QSOs**, **SPOTS** and **MAP**. The **Operations** screen shows **Operation List** alone.

## Everyday adjustments

You can do these at any time, without editing the layout:

- Drag the divider between two panels to resize them.
- Select a tab to bring its panel to the front.
- Double-click or double-tap a panel's title to show it at full size. Press <kbd>Esc</kbd>, select the close box, or select outside the panel to put it back.
- Select the tune icon on a panel's tab to open that panel's own settings.

## Editing a layout

1. Select the layout button in the header, labeled **Edit Layout**. The header now reads **Editing Layout**.
2. Rearrange the panels. The sections below explain how.
3. Select **Save** to keep the new layout, or **Discard layout changes** to go back to how it was.

The Logger doesn't keep any of your changes until you select **Save**.

![An operation in Editing Layout mode. The header buttons are highlighted, and so is the INFO tab, which now has a handle to drag it and a layout settings button](./layouts-editing.png)

### Adding a panel

Select the plus button in the header to open **Add a Panel**. Type in **Search panels** to narrow the list, select a panel's thumbnail to preview it, and select its row to add it. Once it's in the layout, drag it where you want it.

![The Add a Panel sheet, with a search field and a list of panels: Clock, Weather, Solar, Web Site, Radio and Operation Summaries](./layouts-add-panel.png)

If a panel you search for comes from an extension that's off or that you haven't installed, the list offers to enable or install it. The sheet also has a button that opens the extensions screen, showing the extensions that provide panels.

### Moving a panel

While you're editing, every tab is a handle. Drag a tab and drop it:

- on another group's tabs, to join that group or change the order of the tabs
- on the top, bottom, left or right edge of a panel, to split that panel's space
- on the edge of the window, to give the panel a full row or column
- on the upper or lower half of the middle of a panel, to stack the two inside one tab. The tab reads **More** until you give it a title of its own

### Removing a panel

Drag the panel's tab to the circle that appears at the top of the window, or open the panel's layout settings and select **Remove**. A view always keeps at least one panel.

### A panel's layout settings

While you're editing, the button on a panel's tab opens its layout settings in place of the panel's own. There you can give the panel its own **Title**, hide its header with **Show header**, and set a **Font Scale**, **Layout Density** and **Theme Mode** for that panel alone. **Panel Settings** opens the panel's own settings, and **Restore Defaults** puts the panel's title, header and size back.

To put the whole view back the way it came, select **View layout options** in the header, then **Restore Defaults**.

## Panels you can add

| Panel | What it shows | Where |
| --- | --- | --- |
| **QSOs** | The log and the logging controls | Operation |
| **INFO** | What the Logger knows about the station you're working | Operation |
| **SPOTS** | Spots from the clusters and activity programs | Operation |
| **MAP** | Where the contacts are | Operation |
| **Operation Summaries** | The operation's stats and scores, in the sections and order you pick | Operation |
| **Operation List** | Your operations, most recent first | Operations screen |
| **Current Version** | The app's name and the build you're running | Operations screen |
| **Clock** | A clock face, **LCD** or **Analog**, in **UTC** or the time of **This device** | Both |
| **Weather** | Conditions now and for the next eight hours, where you're operating | Both |
| **Solar** | Solar and geomagnetic conditions, with band-by-band propagation | Both |
| **Web Site** | A web page of your choosing, reloaded as often as you set | Both |
| **Radio** | A radio's front panel: frequency, mode and power, under CAT control | Both |

You can add some panels more than once, each with its own settings: two **Clock** panels can show two time zones, and two **Radio** panels two radios.

### Panels from extensions

Extensions add panels too. Two come with the app and are ready once you turn them on in **Settings › Extensions & Features**, under **Dashboard Panels**:

| Panel | What it shows |
| --- | --- |
| **Band Scope** | A radio's spectrum and waterfall, with the band plan |
| **Rotator** | Where the antenna points, on a map of the world centered on your station |

The catalog has more, such as **Custom Text Panel**, which holds notes that you write yourself. [Extensions](/logger/customizing/extensions/) explains how to install them.

If you turn off or remove an extension, its panel stays in the layout as a placeholder that says the extension is missing, with **Enable** or **Install…** to bring it back.

## Radio and station settings

The radio controls on the logging panel and the radio status in the status bar open **Station Configuration**, where you set up your radios and other equipment. It's a settings screen, not a panel you place: see [Radio control](/logger/station/radio-control/).

## On a phone

The Logger keeps two arrangements for each screen, one for wide windows and one for narrow ones. They're separate: rearrange one and the other stays as it was. Make a desktop window narrow enough and it switches to the narrow arrangement, sooner if you've set a larger **Font Scale**. If the window changes width while you're editing, **Save** and **Discard layout changes** apply to both arrangements.

On a narrow operation, you'll find **Edit Layout** in the operation's **Tools** menu, and **QSOs** stays where it is: you can't move or remove it. You can add **INFO** or any other panel as one more tab.

Named layouts, which let you keep several layouts for one screen and switch between them, are an experiment: see [Experimental features](/logger/customizing/experiments/).
