---
title: Operations
description: What an operation is, and how to create, set up, review and delete one in Ham2K Power Logger.
sidebar:
  order: 1
---

In Ham2K Power Logger, an operation is a set of contacts that belong together: a park activation, a contest, a special event, or an afternoon at the radio. Every contact you log goes into one.

The operation also holds what those contacts have in common: the station callsign, who's operating, where you are, and the activities you're taking part in.

## The Operations List

The **Operations List** is the main screen of the Logger, the one you see when you open the app. The most recent operation comes first: the one with the most recent contact, or the most recently created operation.

Each row shows the station callsign and the operation's title, a line about its activities under it, the number of QSOs, and the date of the last contact. Select a row to open the operation.

![The Operations List with four operations, each with its title, its activity, the number of QSOs and the date](./operations-list.png)

## Creating an operation

1. On the **Operations List**, select **New operation**.
2. The new operation opens with its **Activities** sheet showing. Add the activities you're taking part in, or none for a general operation. [Activities](/logger/activities/activities/) explains how.
3. Select **OK**, at the top left of the screen, to close the sheet. You're ready for [logging contacts](/logger/logging/logging-contacts/).

The operation starts with your own callsign as its station callsign. If the Logger doesn't have your callsign yet, it asks you for it first.

You can also start an operation from the [Maps](/logger/finding-stations/maps/) view, with the references you pick on the map.

## Setting up an operation

Select the operation's title, at the top of the operation, to open the **Activities** sheet again. This is where you set the operation up:

![The Activities sheet with eight numbered parts: the OK button at the top left, the station callsign and edit button, the activity added to the operation, the search field, the Map button, the location, the nearby parks, and the Activity Types](./operations-setup.png)

1. **OK** closes the sheet and takes you back to the log.
2. The station callsign. You'll also see the operator and the title here once you set them, and a marker when the operation has notes. Select any of them, or the pencil button, to open **Operation details**.
3. The activities you've added. Select the trashcan button to remove one.
4. The search field. Type a name or a reference to find an activity to add.
5. **Map** shows the same suggestions or search results on a map, where you can pick one to add. Select **Search** to go back to the list.
6. The operation's location. Select it to open **Operation Location**.
7. Suggestions: the references closest to your location, or the results of your search. Select one to add it.
8. **Activity Types** lists the activities you've turned on. Select one to search in it alone, or select **Manage** to add more.

### Operation details

| Field | What it is for |
| --- | --- |
| **Station Callsign** | The callsign you use on the air. To run the operation under more than one, separate them with commas: see [Several stations and operators](/logger/logging/multi-operator/). |
| **Operator Callsign** | Who's at the radio, when that isn't the station callsign. |
| **Title (optional)** | Your own name for the operation. The Logger shows it ahead of the title it builds from the activities. |
| **Notes** | Free text about the operation as a whole. |

![The Operation details dialog, with the Station Callsign, Operator Callsign, Title and Notes fields, and Advanced closed below them](./operations-details.png)

If the Logger can't make sense of a callsign, you'll see a warning under the field, but it still accepts what you typed.

When you change the station callsign, you also change it on the contacts already logged in the current part of the log. Contacts from before an earlier break keep the callsign you made them under (see [Roving and segments](/logger/logging/rovers-and-segments/)). When you change the operator, the dialog tells you who has operated so far, and offers to record the new operator on the contacts already logged as well.

Under **Advanced** you'll find four more settings:

- **Operating Position (multi-station)**: a number for this device's position when several stations log into the same operation.
- **Station Owner Callsign**: the callsign of the station's owner, when the station isn't your own.
- **Assistance**: whether this operation uses spotting services and other sources of information.
- **Self-spotting**: whether this operation allows features that report your own frequency.

If the rules of an activity or contest forbid assistance or self-spotting, it switches that off for you, and tells you which rules it follows.

### Location

The Logger uses the operation's location for distances and bearings, for finding nearby references, for the maps and for the weather. An operation gets one in three ways:

- From its first activity reference that has a location, such as a park. If you replace that reference, the location follows.
- From your device's GPS, while the **Activities** sheet is open on a new operation with no contacts.
- From you. In the **Activities** sheet, select the location beside the search field to open **Operation Location**.

In **Operation Location**, type a grid under **Selected Location**, or pick one of the **Suggested Locations**: **Device GPS**, or one of the operation's references. Under **More Details** you can fill in the optional **State or Province** and **County**. Once you set a location yourself, a reference never replaces it.

![The Operation Location dialog: a grid under Selected Location, then Device GPS, Live GPS location and POTA US-5233 under Suggested Locations, and the More Details section](./operations-location.png)

When your GPS position and a reference you add are in different places, the Logger asks **Which location should we use?** and tells you the distance between them.

Turn on **Live GPS location**, a switch in **Operation Location**, to keep the location current while you move. The Logger then stamps each new contact with where you were when you made it, and checks every five minutes whether you've left the operation's grid square. If you have, it moves the operation's own location too.

## Activities

The activities you add to an operation decide which extra fields you see in the logging panel, how the Logger scores your contacts, where you can spot yourself and which export files you get. Add and remove them in the **Activities** sheet. For contests, see [Contests](/logger/activities/contests/).

## Statistics and summaries

The **INFO** tab shows what the operation adds up to. In a wide window it's the first of the tabs beside the log. On a phone, select the line of statistics above the call field to open it.

- **Operation Stats** has the number of QSOs and the time they span, the time since the last one, and your rate over the last 10 and the last 100 contacts once you've logged more than that many. When the log has duplicates, you'll see their count here.
- **Each day** appears when the operation spans more than one day, with that day's count and scores.
- One section for each contest and activity, with its score and tallies, followed by general tallies such as DXCC entities, states and bands.

You can collapse each section to just its heading, or drag it to another place in the list.

While you type a callsign, **INFO** shows what the Logger knows about that station instead. To keep the summaries in view the whole time, add an **Operation Summaries** panel to the layout: it shows the same sections and never switches to the callsign. In each panel's settings, you choose its sections and their order. See [Layouts and panels](/logger/customizing/layouts/).

From the **MAP** tab you can turn the operation into an [**Operation Postcard**](/logger/finding-stations/postcards/), an image of the map with the summary, to save or share.

## Operation tools

Select **Tools**, at the top right of the operation, to open **Operation Tools**:

- **Operation Details** opens the same dialog as above.
- **Share** and **Archive** are greyed out: they aren't ready yet.
- **Delete Operation** deletes the operation.

![The Operation Tools dialog, with Operation Details, Share, Archive and Delete Operation](./operations-tools.png)

On a narrow screen you'll also find **Export Logs** ([Exporting logs](/logger/data/exporting/)), **Integrations** ([Working with other apps](/logger/customizing/integrations/)) and **Edit Layout** in the same menu. A wide window has room for **Exports** and **Integrations** as buttons of their own beside **Tools**.

## Deleting and undeleting

To delete an operation, open **Tools** and select **Delete Operation**, or press and hold its row in the **Operations List**. The Logger names the operation, its QSO count and its dates, and asks you to confirm.

When you delete an operation, the Logger hides it rather than destroying it. To get one back:

1. In [Settings](/logger/customizing/settings/), under **User Interface**, turn on **Show deleted operations**. You'll see your deleted operations in the list, faded and struck through.
2. Open the operation. It's read-only, and says so.
3. Select **Undelete Operation**, there or in **Tools**.

The operation comes back together with its contacts.

:::caution
When you delete a test operation, one whose station callsign has `/T` or `/TEST` in it, such as `KI2D/TEST`, the Logger removes it for good, contacts included.
:::
