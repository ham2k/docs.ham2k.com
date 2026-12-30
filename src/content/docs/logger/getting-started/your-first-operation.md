---
title: Your first operation
description: A walk from a fresh install to a few logged contacts and an exported log file.
sidebar:
  order: 3
---

In Ham2K Power Logger, an **operation** is a set of contacts that belong together: a park activation, a contest, a special event, or an afternoon at the radio. Every contact you log goes into one.

So let's take you, step by step, from the home screen to an exported file. The example is a Parks on the Air activation by `KI2D` at `US-5233`, but the steps are the same for any operation. Each step links to the page that covers it in full.

## Create the operation

1. On the home screen, select **New operation**.

   ![The home screen in a narrow window: an empty list of operations, and the New operation button at the bottom right](./first-operation-1-home.png)

   The operation opens at once, under the callsign you gave when you set up the app. If you skipped that question, the Logger asks for your callsign now.

2. The **Activities** sheet is open over the new operation. This is where you say what the operation is for.

   - You might be asked for permission to access your device's location. Allow it, and the Logger suggests references near you.
   - Otherwise type into the search box, by name or by reference: `US-5233`, for example.

   ![The Activities sheet listing the parks nearby, closest first, with US-5233 Painter Hill at the top](./first-operation-2-nearby.png)

   Pick your park from the list. It joins the operation's activities at the top of the sheet, and the header changes to match.

   ![The Activities sheet with US-5233 added as the operation's activity, and the other nearby parks still listed below it](./first-operation-3-park-added.png)

   The list draws on the activities you've switched on. If your search matches one that's off, the sheet offers to enable it.

   An operation doesn't need an activity. To keep a plain log, add nothing.

3. Select **OK**, at the top left, to close the sheet.

The header now shows your callsign and the park. Select it whenever you want the **Activities** sheet back. [Operations](/logger/logging/operations/) and [Activities](/logger/activities/activities/) cover everything the sheet can do.

## Set the frequency and mode

A contact needs a band or a frequency, and a mode. On a new install you haven't set either, so the **Radio** control opens by itself above the **secondary logging controls**, the row that shows the time, the frequency and other details of the contact.

1. Type your frequency into **Frequency**, such as `14.285`. A band works too: `20m`.
2. Check the **Mode**, and change it if it isn't the one you're using.

![The operation with its Radio control open above the secondary logging controls, set to 20m, 14.285 and SSB](./first-operation-4-radio.png)

If you try to log before doing this, the Logger answers **Set a frequency or band before logging** or **Pick a mode before logging**, and logs nothing.

You only have to do this when you change band or mode. The Logger remembers the last setting, and if you [connect your radio](/logger/station/radio-control/) it follows the dial. See [Bands, modes and frequency](/logger/logging/bands-and-modes/).

## Log a contact

The **primary logging controls**, the fields on the main logging row, are at the bottom of the logging panel. The list of contacts is at the top.

1. Type the other station's callsign into **Their call**: `W1AW`.

   While you type, the Logger looks the callsign up and shows what it finds above the fields.

   ![W1AW typed into Their call, with its location, distance and name shown above the fields and two contacts already in the list](./first-operation-5-call-typed.png)

2. Press <kbd>Space</kbd> to move to **Sent**, and again for **Rcvd**. Type the signal reports, or leave them empty to log the usual `59` (`599` on CW).

   An activity can add a control of its own to the secondary logging controls. For a park-to-park contact, put the other station's park in the **POTA** control.

3. Press <kbd>Enter</kbd>. On a phone, use the enter key of the on-screen keyboard, or the button at the end of the main logging row.

The contact appears in the list, the fields empty, and the cursor is back in **Their call**, ready for the next one.

![The same operation after logging W1AW: three contacts in the list, and the primary logging controls empty again](./first-operation-6-logged.png)

Log a few more. To correct one, select it in the list. It loads into the same fields: change what's wrong and press <kbd>Enter</kbd> to save. [Logging contacts](/logger/logging/logging-contacts/) explains every field and key.

## Export the log

1. Open the exports pane:

   - In a wide window, select **Exports** in the header.

     ![The right end of the header in a wide window, with the Exports button highlighted, followed by Integrations and Tools](./first-operation-exports-button.png)

   - In a narrow window or on a phone, select **Tools** in the header, then **Export Logs**.

     ![The Operation Tools menu open in a narrow window, with the Tools button in the header and Export Logs, the first entry in the menu, highlighted](./first-operation-tools-menu.png)

2. The pane lists the files this operation can produce. For a park activation that includes the ADIF file the program expects for each park. The usual ones are already ticked: change that if you want others.

   ![Operation Exports with two files ticked, the ADIF for POTA US-5233 and the Full ADIF Export, and a Save 2 files button above them](./first-operation-7-exports.png)

3. Select the button above the list, which counts the files you ticked: **Save 2 files**, for example. Its first word depends on the platform:

   | Platform | Button starts with | What happens |
   | --- | --- | --- |
   | macOS, Windows, Linux | **Save** | You choose where the files go. |
   | Android | **Save** or **Share** | Save the files, or hand them to another app. |
   | iOS | **Export** | The share sheet opens. |

On a phone, with cloud sync on, you'll see a **Stash** button first. Select it to send the files to Ham2K's File Stash, then fetch them from any browser at [stash.ham2k.net](https://stash.ham2k.net).

The Logger confirms with **Export complete** and tells you which files it wrote. [Exporting logs](/logger/data/exporting/) covers the formats and the export settings.

## Close the operation

Select the back button at the top left of the operation to go back to the home screen.

![The operation's header, with the back button, an arrow pointing left, highlighted at the top left](./first-operation-back-button.png)

The operation is at the top of the list with its contact count. Select it to open it again and carry on logging.

![The home screen with the operation in the list: KI2D at US-5233, with a count of 3 contacts](./first-operation-8-done.png)

You don't need to save anything: the Logger stores every contact as you log it, and uploads it to your account if [cloud sync](/logger/data/sync/) is on.

Next, [Finding your way around](/logger/getting-started/finding-your-way-around/) explains what else is on these screens.
