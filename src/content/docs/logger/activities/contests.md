---
title: Contests
description: How to set up a contest, QSO party or Field Day operation in Ham2K Power Logger, log its exchange and keep score.
sidebar:
  order: 2
---

A contest in Ham2K Power Logger is an activity you add to an operation. It puts the contest's exchange in the primary logging controls, checks each contact against the rules, keeps the score, and writes the log file the sponsor asks for.

No contest comes with the app. Each one is an extension you install from the catalog, which takes a moment. You can do it from the operation itself.

## Add a contest to an operation

1. Create an operation, or open one, and open its **Activities** sheet. [Activities](/logger/activities/activities/) explains the sheet.
2. Type the contest's name in the search field, such as `cq ww`.
3. If the result says **Install** and the contest's name, select it and confirm. If it says **Enable**, select it to turn the contest on.

   ![The Activities sheet with cq ww in the search field, and the row Install CQ World Wide DX Contest highlighted](./contests-install.png)

4. Select the contest. If the contest has several runnings, you'll see each with its date, such as the RTTY, SSB and CW weekends of CQ World Wide.
5. Fill in the setup that opens, and save it.

![The CQ WW Setup form, with SSB chosen as Contest Mode, zone 5 in Our CQ Zone, and the category fields below](./contests-setup.png)

The setup asks for what you send and how you enter. For CQ World Wide that's **Contest Mode**, **Our CQ Zone**, **Operator Category**, **Band Category**, **Power** and **Overlay**. Other contests ask for their own, such as your section, your name or your county.

If you close the setup without finishing, the contest stays on the operation marked **Not configured!**, and the Logger scores nothing until you fill it in. To change the setup later, open the **Activities** sheet and select the contest's row.

You can also install contests ahead of time in **Settings**, under **Extensions & Features**, in the **Contests** group. See [Extensions](/logger/customizing/extensions/).

:::note
Some contests forbid spotting yourself, or forbid using spots at all, in certain entry categories. When your setup puts you in one, the Logger turns off self-spotting or assistance for that operation and says which rules it's following. [Operations](/logger/logging/operations/) has more about those two switches.
:::

## The exchange fields

The contest's exchange joins the call and the reports in the primary logging controls: **Zone** for CQ World Wide, **Class** and **Sect** for Field Day, **Name** and **Nr** for the CWT. Press <kbd>Space</kbd> to move from one field to the next, as described in [Logging contacts](/logger/logging/logging-contacts/).

When the Logger can work out part of the exchange, it shows it in the field as a suggestion. The zone comes from the callsign, for example. Leave a correct suggestion alone and the Logger logs it. Type over it when the station sends something else.

![The logging panel in CQ World Wide with PY1AA typed: the Zone field shows 11, and the labels New DXCC and New Mult appear above the call](./contests-exchange.png)

If a field holds a value the contest doesn't expect, the Logger tints it. When a contact's exchange is missing or wrong, you'll see **No Exchange** or **Bad Exchange** among the colored labels above the call.

## Serial numbers

In a contest that numbers its contacts, such as CQ WPX or Sweepstakes, you'll see two more fields: **Our #** and **Their #**.

- **Our #** shows the number to send. The Logger sets it when you log the contact, so you never type it, and <kbd>Space</kbd> and <kbd>Tab</kbd> pass over it.
- **Their #** is the number you copy. With the cursor in it, press <kbd>.</kbd> to add one and <kbd>,</kbd> to take one away.
- In an operation you share with other stations, you won't see your number until you start a contact.
- If you type a list of calls separated by commas in one of these contests, the Logger logs it one call at a time, so that you send each station the number on screen.

In a contest where you send more than a number, the field also shows the rest of what you send, after the number. In Sweepstakes, for example, you see your precedence, callsign, check and section, ready to read out in order:

![The logging panel in ARRL Sweepstakes with W9YB typed: the Our # field is highlighted and shows the number 1, followed in gray by A KI2D 20 ENY](./contests-our-exchange.png)

To hide it, turn off **Include our exchange in logging fields** in the logging panel's settings menu.

## Dupes, multipliers and warnings

The small colored labels above the call tell you what a contact is worth before you log it:

| Label | Meaning |
| --- | --- |
| **Dupe!** | You already worked this station, by this contest's rules. |
| **New Mult**, **New Zone**, **New Section**, **New State**, **New Province**, **New DXCC** | The contact adds a multiplier of that kind. |
| **Rare County!**, **Bonus Station!** | A QSO party's rare county or bonus station. |
| **Wrong Band**, **Wrong Mode** | The contest doesn't run on this band or mode. |
| **Not Workable** | The rules give no credit for this station, such as DX working DX in a contest where everyone works the US and Canada. |
| **Time Over** | The contact comes after the operating time the contest allows. |

In the **SPOTS** tab, you can step through only the spots that would be new multipliers. See [Spots and self-spotting](/logger/finding-stations/spots/).

## The score

In the **INFO** tab you'll find a section for the contest, headed with its name and the points so far. Under it, you'll see the contacts, points and multipliers for each band. For QSO parties, you'll also see how many counties you've worked out of the total.

![The CQWW SSB section of the INFO tab, with 108 points and a table of contacts, points, zones and countries for each band](./contests-score.png)

While you type a callsign, **INFO** shows that station instead. To keep the score in view the whole time, keep an **Operation Summaries** panel in your layout. See [Layouts and panels](/logger/customizing/layouts/).

## Sending in your log

A contest adds its own files to the operation's exports, usually **Cabrillo for** and **ADIF for** followed by the contest's name. The Cabrillo file carries the categories from your setup. [Exporting](/logger/data/exporting/) explains how to produce and send them.

## Field Day and Winter Field Day

ARRL Field Day's setup asks for **Our class**, **Our section**, **Highest transmitter power** and **Power source**, and has a **Bonus points** list to fill in as you earn them. The Logger adds the bonuses to your total, but doesn't report them for you: claim them on your submission as well. The exports are **Field Day ADIF** and **Field Day Cabrillo**.

Winter Field Day's setup asks for **Our class** and **Our section**, and has a list of **Objectives**, each of which raises your multiplier. Claim those on your submission too. The export is **Winter Field Day ADIF**.

For a group with several stations, see [Several stations and operators](/logger/logging/multi-operator/).

## QSO parties

Each state and provincial QSO party is an extension of its own. The setup asks for **Entry Class**, **Station**, **Mode**, **Power** and, where the party has them, **Overlay**. **Our QP Location** is what you send: your county when you're inside the party's area, your state or province when you're not. For each contact you log the other station's **QP Location**, and parties with numbered contacts add **Our #** and **Their #**.

If you operate from a county line, and the party allows it, the setup tells you how to enter both counties. If you're roving, type `BREAK` in the call field and change your county each time you move. [Rovers and segments](/logger/logging/rovers-and-segments/) covers that in full.

The state-park events in the tables below score the parks you work. For those, turn on the Parks on the Air activity as well.

## Contests you can install

These are the contests Ham2K publishes. You'll find the current list in the catalog inside the app.

| Contest | When |
| --- | --- |
| ARRL International DX Contest | Mid February (CW), early March (Phone) |
| ARRL 10-Meter Contest | Second full weekend of December |
| ARRL 160-Meter Contest | First full weekend of December |
| ARRL November Sweepstakes | First full weekend of November (CW), third (Phone) |
| ARRL VHF Contests | January, June and September, and the 222 MHz and Up and 10 GHz and Up contests |
| ARRL Field Day | Late June |
| Winter Field Day | Late January |
| CQ World Wide DX Contest | Late September (RTTY), late October (SSB), late November (CW) |
| CQ WPX Contest | Mid February (RTTY), late March (SSB), late May (CW) |
| CWops CWT | Four one-hour sessions a week |
| IARU HF World Championship | Mid July |
| North American QSO Party | January and August (CW and SSB), late February and mid July (RTTY) |
| 9A DX Contest | Third full weekend of December |
| NRRL Nasjonal Field Day | Early September |
| IARU Region 1 Field Day | Early June (CW), early September (SSB) |
| IARU R1 VHF Contests | Region 1's VHF, UHF and microwave contests. Exports an EDI file. |
| RSGB VHF Contests | The RSGB's VHF, UHF and microwave contests. Exports an EDI file. |
| Generic Simple Contest | Any contest with one free-form exchange, scored one point per contact |

For a contest that isn't on the list, use Generic Simple Contest. It logs the exchange you type and counts the contacts.

### QSO parties

| Region | QSO parties |
| --- | --- |
| United States | Alabama, Arizona, Arkansas, California, Colorado, Delaware, Florida, Georgia, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maine, Maryland-DC, Michigan, Minnesota, Mississippi, Missouri, Nebraska, Nevada, New Hampshire, New Jersey, New Mexico, New York, North Carolina, North Dakota, Ohio, Oklahoma, Pennsylvania, South Carolina, South Dakota, Tennessee, Texas, Vermont, Virginia, Washington Salmon Run, West Virginia, Wisconsin |
| Several states | 7th Call Area QSO Party, New England QSO Party |
| Canada | Atlantic Canada, British Columbia, Canadian Prairies, Ontario, Quebec |
| State-park events | Florida State Parks on the Air, Georgia State Parks on the Air, Ohio State Parks On The Air, Texas State Parks On The Air, Wisconsin Parks on the Air |

### Your contest isn't here?

New extensions appear all the time, so search for the contest first: type its name in the **Activities** sheet, or in **Search extensions** under **Settings**, **Extensions & Features**. You can also browse [the catalog](https://catalog.ham2k.net) on the web. If nobody has published it, ask on the [Ham2K Discord](/logger/help/getting-help/#discord), where someone may already be working on it.

Or even better, write it yourself and share it with the rest of the world. You don't have to be an expert programmer: an AI coding agent can do much of the work. Start with [Build your own extension](/extensions/basics/intro/), and give your agent [the file we wrote for it](/extensions/tools/agents/).
