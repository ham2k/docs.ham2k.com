---
title: Callsign lookups
description: What Ham2K Power Logger shows about a station as you type its call, where that information comes from, and what still works offline.
sidebar:
  order: 1
---

As soon as you've typed three characters of a call, Ham2K Power Logger starts looking the station up. You'll see what it finds above the primary logging controls, and the Logger saves it with the contact when you log it.

![An operation with W1AW typed: the lookup is highlighted in the information area above the call, and in full in the INFO tab](./lookup-typed.png)

## What you see as you type

The information area, above the primary logging controls, has up to three lines:

- **Where the station is.** The country's flag, then the distance from your operation's location to the station's town, state or country. Turn on **Show Bearing** in **Settings**, under **Logging**, to add the bearing, and **Also show reverse bearing** for the bearing from the other station back to you. The Logger marks a call signed `/P`, `/M`, `/MM` or `/AM` as portable or mobile.
- **Who it is.** The operator's name, or a [callsign note](/logger/finding-stations/callsign-notes/) when there's one for that call.
- **What the contact is worth.** Small colored labels such as **Dupe!**, **New Band**, **New DXCC** or **New Mult**, and a count of your earlier contacts with the station, such as "3 today + 48 QSOs".

Select the information area for the full details. On a wide window they show in the **INFO** tab. On a phone they open as their own pane.

## The call info details

The details show the call, name, town, state and country, and below them:

- The station's photo, when QRZ.com has one. Select it to see it full size, or use the eye button to hide it. Select **Show Image** to bring it back. If the photo is on a site the Logger doesn't know, it offers **Load photo from** and the site's name, and loads the photo only when you ask.
- A **QRZ** button that opens the station's QRZ.com page in your browser.
- The distance, and bearing if you show it.
- **Notes**: every callsign note for the call.
- Your contacts with the station in this operation, then in other operations, each with its band, mode and time, and the park or summit you were activating if there was one.

## Where the information comes from

Apart from the callsign itself, each source is a lookup extension. The five in this table come with the app, and you manage them in **Settings**, under **Extensions & Features**. See [Extensions](/logger/customizing/extensions/).

| Source | What it gives | Needs |
| --- | --- | --- |
| The callsign itself | Country, flag, CQ and ITU zones, and whether the station is portable | Nothing: the country list is part of the app |
| Callsign Notes | Notes and emojis from notes files | Nothing once the files are downloaded |
| QRZ.com Callsign Lookups | Name, address, grid square, zones, photo, email and QSL manager | A QRZ.com account and an internet connection |
| Ham2K Lookup Service | Name and location for calls from the US, Canada, Germany and Norway, with a grid square for US and Canadian calls, and license class where known | An internet connection. No account |
| Call History | Name and home location from your last contact with the station | Nothing: it reads your own log |
| Spot History | The park, summit or other reference from a spot of the station in the last 30 minutes | Spots coming in |

Activities add to this. When a contact carries a park or summit, POTA and SOTA supply the location of the reference.

You can install two more lookup extensions from the catalog. **Offline Lookups: HF Callsigns** and **Offline Lookups: All Callsigns** keep a copy of the Ham2K Lookup Service's data on your device, so you can look up callsigns with no connection. Both cover only the US, Canada, Germany and Norway:

- **HF Callsigns** has the stations with HF privileges, and takes about 125 MB. It leaves out US Technicians, for example.
- **All Callsigns** has every public callsign in those countries, and takes about 225 MB. It includes everything in the other one, so you don't need both.

### How the answers combine

For who and where the station is, the Logger asks the sources in the order of the table, and the first one to answer a question keeps it. QRZ.com answers before the Ham2K Lookup Service, which fills in what QRZ.com left out. The Logger asks your own log last, so the log only fills in what nothing else answered. Spot History is separate: it looks for a park, summit or other reference, not for who the station is.

The Logger takes a location whole from one source, so you never get one source's town with another's grid square.

When a station is away from home, the Logger doesn't use its home address as its location. That's the case for a call signed portable or mobile, and for a contact with a park, summit or other reference. If there's a reference, the Logger uses the reference's own location instead.

Anything you type yourself for the other station's grid or state replaces what the lookups found.

## Setting up a QRZ.com account

1. Open **Settings**, then **Accounts, Services & Data Sources**.
2. Choose **QRZ.com**.
3. In **Login (your callsign)**, enter your callsign. QRZ.com doesn't accept your email address here.
4. Enter your **Password**.
5. Select **Test**. If the login works, you'll see a green check with your call and name.
6. Select **Save**.

If your QRZ.com account has no subscription, you get a shorter answer: a name and an address, with no grid square. Without a grid square the map and the distance fall back to the station's state or country.

QRZ.com also limits how many lookups a free account can make each day, so it might stop answering in the middle of a long operation. The Logger doesn't show a message when that happens: you just stop seeing what only QRZ.com provides, such as photos. The other sources keep answering, and you can carry on logging as usual.

You don't need to set up the Ham2K Lookup Service, Call History or Spot History.

## Lookups after you log

Logging never waits for a lookup. The Logger saves your contact at once. Any online lookup still running finishes in the background, and the Logger adds the result to the contact.

### After an operation with no coverage

If you operated somewhere with no data coverage, your contacts have only what the Logger could work out [offline](#what-works-offline). The online lookups wait, and they start by themselves when you're connected again, as long as you haven't closed the app in the meantime.

If you did close it, look the contacts up yourself once you're back online:

1. Open the operation.
2. Select the settings button at the top of the log to open **Logging Settings**.
3. Select **Lookup all QSOs**.

The Logger looks up every contact in the operation again, and fills in the names and locations as the answers arrive. You can do this at any time, for example after you set up a QRZ.com account.

## Quick Lookup

Use the **Quick Lookup** field at the bottom of the home screen to look up a call without opening an operation. Type a call to see its location, name or note, and how often you've worked it. Select the result or press <kbd>Enter</kbd> for the full details. Press <kbd>Esc</kbd> to clear the field.

You won't see a distance here, since there's no operation to measure from. You can also type [commands](/logger/logging/commands/) into the same field.

## What works offline

Without an internet connection the Logger skips QRZ.com and the Ham2K Lookup Service and answers from what's on your device: the country from the callsign, callsign notes, your own log, recent spots it already received and, if you installed one, an offline callsign set. The background lookups of contacts you logged [wait until the connection is back](#after-an-operation-with-no-coverage).

When an operation has **Assistance** turned off in its details, the Logger treats it the same way, because looking a station up online counts as outside help in some contests. **Lookup all QSOs** asks you before going online for such an operation.
