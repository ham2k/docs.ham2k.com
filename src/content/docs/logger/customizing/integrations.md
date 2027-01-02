---
title: Working with other apps
description: How Ham2K Power Logger gets contacts from N1MM Logger+ and WSJT-X, sends contacts on to other services, and acts on links from other apps and web pages.
sidebar:
  order: 4
---

Ham2K Power Logger can add the contacts another program logs, send your contacts to an online service, and act on links that other apps and web pages send it.

## An operation's integrations

Most of the setup is per operation, in the **Integrations** dialog. On a wide window, select **Integrations** in the operation's header. On a phone, open the operation's **Tools** menu and select **Integrations**.

![The header of an operation, with the Integrations button highlighted between Exports and Tools](./integrations-button.png)

The dialog lists:

- **Import QSOs from ADIF**: see [Importing](/logger/data/importing/)
- one row for each integration your extensions provide, with a switch and, when it has settings, a tune icon
- **Listen for N1MM Logger+** and **Listen for WSJT-X**

**Manage your Integration extensions…** at the bottom opens the extensions screen, where you can install more. [Extensions](/logger/customizing/extensions/) explains how.

## Contacts from N1MM Logger+ and WSJT-X

Both programs can announce each contact they log on the local network. The Logger listens for those announcements and adds the contacts to your operation as you make them. The programs can run on the same computer as the Logger or on another one on the same network.

Each program has an extension of its own to handle it, **N1MM Logger+** and **WSJT-X**. If you don't have it yet, the **Integrations** dialog shows a row that offers to install it.

1. In the **Integrations** dialog, turn on **Listen for N1MM Logger+** or **Listen for WSJT-X**. The switch applies to the whole app, not only to this operation.
2. Set up the other program to send its contacts. The sections below explain how, and the listener's settings in the dialog have the same instructions, with this computer's address filled in.
3. Look under **Listening for QSOs**, which has a row for each computer the Logger hears the program from. The row says **Receiving data** while announcements arrive.
4. Select **Add to operation** on that row. Contacts from that computer now join this operation as the program logs them. Select **Stop adding** to end that.

Contacts the Logger hears before you select **Add to operation** wait on the row, which shows how many. You can **Discard** the ones you don't want. If the Logger captured more earlier, before a gap in the data, it asks whether to include those too: **Just the recent ones** or all of them.

A row warns you when the program logged the contacts under a callsign that isn't this operation's station callsign.

### Setting up N1MM Logger+

The listener has two settings: **UDP Port**, which is 12060 unless you change it, and **IP Address**, which you leave empty when N1MM sends to this computer alone.

In N1MM Logger+, open **Config → Configure Ports, Mode Control… → Broadcast Data**, check **Contacts**, and set its address, followed by a colon and the port:

- `127.0.0.1:12060` when N1MM runs on the same computer as the Logger.
- The address of the Logger's computer, such as `192.168.1.20:12060`, when N1MM runs on another one. The listener's settings show the address to use.
- A broadcast address, such as `192.168.1.255:12060`, or a multicast address, such as `239.255.12.60:12060`, when other programs listen for N1MM too. Enter the same address, without the port, in **IP Address**. Broadcast and multicast are unreliable over Wi-Fi.

When you fix or delete a contact in N1MM, the Logger makes the same change. Older versions of N1MM, from before its contacts had their own IDs, still send contacts, but their edits and deletes don't come through.

### Setting up WSJT-X

The listener's **UDP Port** is 2237 unless you change it.

In WSJT-X, open **File → Settings → Reporting**. In the **UDP Server** section, set **UDP Server port number** to the same port, and **UDP Server** to:

- `127.0.0.1` when WSJT-X runs on the same computer as the Logger. Leave the listener's **IP Address** empty.
- The address of the Logger's computer when WSJT-X runs on another one. Leave **IP Address** empty.
- A multicast address, such as `239.239.0.2`, when other programs such as JTAlert or GridTracker listen for WSJT-X too. Enter the same address in **IP Address**. WSJT-X doesn't send to a broadcast address, and multicast is unreliable over Wi-Fi.

The Logger gets only the contacts you accept in WSJT-X's Log QSO dialog. If you edit or delete one later in WSJT-X's log, the Logger doesn't get the change.

### If nothing arrives

- **No data received recently** or **Nothing yet** on the row means the Logger isn't getting any announcements. Check the address and port on both sides.
- **Port in use by another app** means another program on this computer is listening on the same port. Only one program hears what's sent to a single computer, so when several need to listen, send to a broadcast or multicast address as the setup sections above explain.

## Sending contacts to other services

An extension can add an integration that sends your contacts somewhere as you log them, for example to a live log on Club Log or to a contest scoreboard. After you install one, it has a row in the **Integrations** dialog.

Its switch applies to that operation, on this device. An integration that needs an account uses the one you set up under **Settings › Accounts, Services & Data Sources**.

Integrations that have settings of their own also show them under **Settings › Application Preferences › Integrations**.

## Links from other apps and web pages

Other apps and web pages can send the Logger a link that asks it to do something. A link can ask the Logger to:

- tune the radio to a frequency and mode
- fill in a contact with one or more callsigns, with or without tuning the radio
- open the operation for a park, summit or other reference, starting one if needed
- install an extension, which continues on the [install screen](/logger/customizing/extensions/)

Links work on macOS, Windows, iOS and Android. They don't work on Linux.

### Approving a link

The Logger asks before it acts on a link. The prompt's title is **Link from** and the name of the app that sent it, or **Link from another app**. It says what the link would do, such as tuning the radio or filling in a contact with a callsign. Select **Allow** or **Deny**. Closing the prompt refuses that one link.

Tick **Don't ask again** before you answer to use the same answer for every later link from that sender. The Logger can name the sender only on iOS and Android. Everywhere else, and whenever it doesn't know the sender, it counts all links as coming from **Any other apps**. You can deny these for good, but you can't allow them for good.

A link that fills in a contact needs an open operation. With none open, the Logger tells you to start one and send the contact again.

### Changing your answers

The answers the Logger remembers are in **Settings › Application Preferences › Integrations › Links from Other Apps**. Each sender shows as **Allowed** or **Denied**. Select **Remove** on one to have the Logger ask again the next time that sender sends a link.

## Radio control from other apps

The CAT Server lets other programs control your radio through the Logger. It's an experiment: see [Experimental features](/logger/customizing/experiments/).

## AI agent apps

An AI agent app can connect to the Logger too. That has a manual of its own: [Using AI Agents with Ham2K Apps](/ai-agents/).
