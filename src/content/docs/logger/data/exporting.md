---
title: Exporting logs
description: How to get ADIF, Cabrillo and other log files out of an operation in Ham2K Power Logger, and how to control what goes in them and what they're called.
sidebar:
  order: 2
---

Ham2K Power Logger writes the files that award programs, contest sponsors and other logging programs ask for. You export from inside an operation, and the Logger works out which files that operation needs from its activities, its station callsigns and its contacts.

## Open the exports

Open the operation and select **Exports** in its header. On a narrow screen, select **Tools** and then **Export Logs**.

**Operation Exports** opens, with the number of contacts in its title and one row for each file the operation can produce.

![Operation Exports for a park activation, with the ADIF for POTA US-5233 and the Full ADIF Export both ticked, and the Save 2 files button](./exporting-dialog.png)

## The files on offer

What you see depends on the operation:

| File | When you'll see it |
| --- | --- |
| **Full ADIF Export** | Always. It holds every contact in the operation. |
| ADIF for an activity and reference, such as a park | For each reference you activated. One file per reference, and, for programs that count each UTC day separately, one per day. |
| Hunter Log | When you worked stations in an activity you weren't activating yourself. |
| Cabrillo for a contest | When the operation has a [contest](/logger/activities/contests/). Some contests also offer an ADIF file, or a REG1TEST (EDI) file for VHF contests that use it. |

ADIF files end in `.adi`, Cabrillo files in `.log`, and REG1TEST files in `.edi`.

Activity and contest files come first in the list, and the **Full ADIF Export** after them, already ticked. The files on offer come from your [activities](/logger/activities/activities/).

### Which contacts go in each file

You don't pick contacts by hand. A file for a reference or a contest holds the contacts you made while that reference or contest was part of the operation. If you moved from one park to another during the day, each park's file gets its own contacts. See [Roving and segments](/logger/logging/rovers-and-segments/).

If you used [more than one station callsign](/logger/logging/multi-operator/) in an operation, the Logger groups the files by callsign, and each callsign gets only its own contacts.

## Save, share or download

Tick the files you want, then use the button above the list. It counts the ticked files, and it reads differently on each platform. Every row also has its own button for that one file.

| Where | Button | What happens |
| --- | --- | --- |
| macOS, Windows, Linux | **Save** | One file opens a save dialog. Several ask for a folder. |
| Android | **Save**, and **Share** on each row | Saving asks where to put each file. Sharing hands the file to another app. |
| iPhone, iPad | **Export** | The share sheet opens: save to Files, or send to another app. |

When the app has finished, it tells you how many files it exported and, on desktop, where they went.

### File Stash

On a phone or tablet, with sync turned on, you'll see a **Stash** button first, ahead of the ones above. It sends the files to Ham2K's File Stash, and you pick them up at [stash.ham2k.net](https://stash.ham2k.net) in any browser, on the computer where you want them. **Email Me a Link** sends you a direct link.

To use the stash, you need a confirmed email address on your sync account. If you have none, the app says so: select **Open Cloud Sync** to go to where you add it. Free accounts keep one stash at a time, so the app warns you before a new one replaces one you haven't downloaded yet. See [Sync and accounts](/logger/data/sync/).

## Private information

The Logger leaves private information out of ADIF files for activities unless you ask for it. With **Include private info** off, it omits names, addresses, emails and notes, and limits locations to six-character grids. Turn it on to include them, along with precise locations.

You can turn on **Include lookup data** once private info is on. It adds what [callsign lookups](/logger/finding-stations/callsign-lookups/) found. Leave it off to keep only values you typed yourself.

The **Full ADIF Export** is your complete record. It includes private information unless you turn that off in its own export settings.

## Export settings

Select the gear button, **Export settings**, in **Operation Exports**. You'll find the same settings in **Settings**, under **Exports & Imports**, as **File Export Options**.

- **Use compact file names** switches between readable names, like `2026-07-27 KI2D at US-5233.adi`, and short names built for uploaders, like `KI2D@US-5233-20260727.adi`.
- **Defaults** holds the settings every export starts from: **Include private info**, **Include lookup data**, and the templates (see below).
- Each kind of export then has its own row. Open one to give that kind its own settings. Turn on **Custom templates** there to use your own templates for it. Turn it off to go back to the default templates. The Logger keeps yours for later.

![The Export Settings dialog, with Use compact file names, Defaults, Full ADIF Export and POTA ADIF](./exporting-settings.png)

### Templates

Use templates to decide the name of a file and what goes into a few ADIF fields. In **Defaults** you'll find them in three groups:

- **Reference Activities**, for exports tied to a reference such as a park: **File name template**, **Compact file name template** and **Title template**.
- **Other Activities**, the same three for everything else.
- **ADIF Fields**: **ADIF QSO Notes**, **ADIF QSO Comments** and **ADIF QSL Message**.

A template is text with values in double braces. The default file name for a reference activity is:

```
{{ op.date }} {{ log.station }} at {{ log.ref }} {{ log.modifier }}
```

As you type, the editor shows a **Preview** made from sample data. **Template reference** lists the **Available Attributes**, **Filters** and **Flow Control** you can use, and you can select **Reset** to go back to the default.

:::note[Coming from PoLo]
Templates in Ham2K Portable Logger (PoLo) use a different syntax. Don't paste them here: start from the defaults and the **Template reference**.
:::

## Station details in ADIF

If you turned on **Track Station Info for each QSO**, the **Include in ADIF exports** switch next to it writes the transceiver, power, antenna and key you logged to your ADIF files. See [Radio control](/logger/station/radio-control/).

## Sync status

At the bottom of **Operation Exports** you'll see **Ham2K Cloud Sync** for this operation: whether the operation and all its contacts have reached your sync account, and a **Sync Now** button if some are still waiting. It's a quick way to check that a log is safely backed up before you leave a site.
