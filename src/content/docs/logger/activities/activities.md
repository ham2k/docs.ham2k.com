---
title: Activities
description: How to add parks, summits and other on-the-air programs to an operation in Ham2K Power Logger, and what each one changes.
sidebar:
  order: 1
---

An activity is a program you take part in while you operate: Parks on the Air, Summits on the Air, a contest. You add activities to an operation, and each one tells Ham2K Power Logger which references you're operating from, what to ask for on each contact, how to count the contacts and which files to produce afterwards.

Every activity is an extension. A few come with the app and the rest are in the catalog. [Contests](/logger/activities/contests/) have a page of their own, but you add them the same way.

## Add an activity to an operation

1. Open the **Activities** sheet. When you create a new operation, it's already showing. Later, select the operation's title at the top of the operation.
2. Look at the suggestions. With the search field empty, the sheet lists the references nearest to the operation's location, from every activity you've turned on. A new operation takes its location from your device.
3. To find something else, type in the field marked **Search by name, reference or anything else…**. You can type a name, part of a name or a reference such as `US-5233`.
4. Select a reference to add it to the operation. It joins the list at the top of the sheet.

![The Activities sheet with POTA US-5233 added at the top, the search field under it, and a list of nearby parks with their distances](./activities-sheet.png)

Select the **Map** button beside the search field to see the same results on a map, which helps when several parks sit close together. Select one there, then **Add to Operation**. Select **Search** to go back to the list.

Some things that help with a search:

- To search one program only, start with its name and a colon: `pota: bear mountain`. You can also select the program's row under **Activity Types**, at the bottom of the sheet.
- If a reference is too new to be on the Logger's list, search for it with the program's name in front, such as `pota: US-5233`. The Logger offers it as you typed it.
- If a row says **Enable** and a name, you have that activity but haven't turned it on. If it says **Install** and a name, that activity comes from the catalog. Select the row to get it.

With Parks on the Air, you can have several parks in an operation at once, for when one spot lies inside two or more of them. For a program that takes one reference at a time, picking a second one replaces the first.

To take an activity off the operation, use **Remove** on its row. If an activity has a setup of its own, such as a custom activity or a contest, select its row to open that setup.

:::note
If the sheet can't tell where you are, it says so instead of listing nearby references. Select **Allow location access** if the sheet offers it, set the operation's location by hand, or search by name. [Operations](/logger/logging/operations/) explains how an operation gets its location.
:::

## While you log

Each activity you've turned on adds a control of its own to the secondary logging controls, named after the program: **POTA**, **SOTA**, **WWFF**. It holds the reference of the station you're working. Use it when you hunt an activator, or for a park-to-park or summit-to-summit contact while you're activating yourself. [Logging contacts](/logger/logging/logging-contacts/) describes them.

The **POTA** control saves you some typing. Enter the number alone, such as `5233`, and it adds the prefix for the other station's country, giving `US-5233` for a station in the United States. Separate two parks with a space or a comma.

![The POTA control open, with US-5380 in its field and a check mark on the control](./activities-pota-control.png)

Select a spot that carries a reference and the Logger fills the control in for you. See [Spots and self-spotting](/logger/finding-stations/spots/).

Activities also change what the Logger tells you about a contact:

- The small colored labels above the call follow the program's rules. In an activation, a station you've already worked isn't always a duplicate. Depending on the program, **New Band**, **New Mode**, **New Day** or **New Ref** tells you why the contact counts again, and **Dupe!** tells you it doesn't.
- The **INFO** tab and the day headings in the log count toward the activation. For a park that needs ten contacts you'll see `7/10`, and then the count with a check mark once you have enough. With several references, you'll see one check mark for each.
- When the other station is at a reference too, the Logger counts the contact separately, as P2P for parks and S2S for summits.

## What an activity adds elsewhere

- **Spots.** A program with a spotting site of its own adds those spots to the **SPOTS** tab, and lets you spot yourself there while you activate one of its references.
- **Lookups.** A reference brings its name with it, and for parks and summits its location too. The [map](/logger/finding-stations/maps/) places a contact with a station in a park at the park, not at the operator's home address.
- **Outlines.** For the programs that publish them, the map draws the outline of a park or the activation zone of a summit.
- **Exports.** Among the operation's exports you'll find a file for each reference you activated, named for the program and the reference, ready to send to the program. Parks on the Air takes one file for all the parks of an operation. For Summits on the Air, you can upload straight to the SOTA database once you connect your SOTA account in **Settings**, under **Accounts, Services & Data Sources**. See [Exporting](/logger/data/exporting/).

## Reference lists and updates

Most activities keep their full list of references on your device, so search, nearby suggestions and names work with no connection. The lists are large, and the Logger refreshes them by itself when they get old and you're online.

To see them, open **Settings**, then **Accounts, Services & Data Sources**, then **Offline Data**. Each list shows when it last updated and has a **Refresh** button. Select **Update All** to refresh everything.

From the call field, type `UPDATE POTA` to refresh one program's list, or `UPDATE DATA` to refresh them all. Do this before you leave for somewhere with no coverage.

## Activities you can add

These are the activities Ham2K publishes. You'll find the current list in the catalog inside the app, which also carries activities from other authors.

| Activity | What it covers |
| --- | --- |
| POTA: Parks on the Air | Parks worldwide. Spots on pota.app. Comes with the app. |
| SOTA: Summits on the Air | Summits worldwide. Spots on SOTAwatch, and uploads to the SOTA database. Comes with the app. |
| WWFF: World Wide Flora & Fauna | Nature parks and protected areas worldwide. Spots on wwff.co. Comes with the app. |
| Custom Activity | Any program with no extension of its own. You type the program's name and your reference, and they go into the export. Comes with the app. |
| BCA: Belgium Castles & Fortresses | Castles and fortresses in Belgium. Spots on cqgma.org. |
| BLHA: Belgian Lighthouses and Lightships | Lighthouses and lightships in Belgium. Spots on cqgma.org. |
| ECA: English Castles Awards | Castles in England. Spots on cqgma.org. |
| ELA: English Lighthouse Awards | Lighthouses in England. Spots on cqgma.org. |
| GMA: Global Mountain Activity | Summits and other sites worldwide. Spots on cqgma.org. |
| HOTA: History on the Air | Historic sites more than 200 years old. Spots on cqhota.app. Marked as beta. |
| LLOTA: Lakes and Lagoons on the Air | Lakes and lagoons worldwide. Spots on llota.app. |
| MOTA: Mills on the Air | Windmills and watermills. Spots on cqgma.org. |
| PGA: Polish Gmina Award | Polish municipalities. |
| PPOTA: Pueblos y Parajes On The Air | Villages and small rural places in Argentina, Spain, Portugal, Uruguay, Chile and more. Spots on ppota.app. Marked as beta. |
| Satellite Operations | Contacts through satellites. Pick the satellite for the operation, or type `SAT` and its name in the call field to change it for one contact. |
| SiOTA: Silos on the Air | Australian grain silos. |
| Tiles on the Air | The six-character grid square you're standing in. Spots on tilesontheair.com. Marked as beta. |
| TOTA: Towers on the Air | Lookout towers worldwide. Spots on rozhledny.eu. |
| USI: US Islands | Islands in the US states and territories. |
| WCA: World Castles Awards | Castles worldwide. Spots on cqgma.org. |
| WWBOTA: Bunkers on the Air | Bunkers worldwide. Spots on wwbota.org. |
| ZLOTA: ZL on the Air | Huts, islands, lakes and more across New Zealand. Spots on ontheair.nz. |

### Your activity isn't here?

New extensions appear all the time, so search for the program first: type its name in the **Activities** sheet, or in **Search extensions** under **Settings**, **Extensions & Features**. You can also browse [the catalog](https://catalog.ham2k.net) on the web. If nobody has published it, ask on the [Ham2K Discord](/logger/help/getting-help/#discord), where someone may already be working on it. In the meantime, Custom Activity lets you log any program.

Or even better, write it yourself and share it with the rest of the world. You don't have to be an expert programmer: an AI coding agent can do much of the work. Start with [Build your own extension](/extensions/basics/intro/), and give your agent [the file we wrote for it](/extensions/tools/agents/).

## Which ones come with the app

Parks on the Air, Summits on the Air, World Wide Flora & Fauna and Custom Activity come with the app, with no download. The first time you run the Logger it asks which of the first three you want. You can turn on any of the four later in **Settings**, under **Extensions & Features**.

You install everything else from the catalog, either from an **Install** row in the **Activities** sheet or from **Extensions & Features**. [Extensions](/logger/customizing/extensions/) covers installing, updating and removing them.
