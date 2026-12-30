---
title: Sync and accounts
description: How Ham2K Power Logger backs up your logs and keeps them the same on all your devices, and where it keeps your logins to other services.
sidebar:
  order: 3
---

Ham2K Power Logger keeps your log on the device you're using. Cloud sync adds a copy in the cloud, on the service called Ham2K Log Filer, and brings that copy to every other device where you use a Ham2K app. It's the same service Ham2K Portable Logger (PoLo) syncs with, so both apps can share one log.

You can log without it. Everything works offline, and sync catches up when a connection returns.

## Turn sync on

The first time you open the app, the setup offers **Enable Cloud Sync**. If you turn it down, the app warns you that this raises your chances of losing data, for example if your device crashes or gets lost.

To change it later, open **Settings** and go to **Cloud Sync**. Under **Sync Configuration**, use the **Sync with Ham2K Log Filer** switch to turn it on or off. Turn it off and your log stays on this device only.

![The Cloud Sync settings with sync turned off: the Sync with Ham2K Log Filer switch reads Off — staying on this device only](./sync-settings.png)

## What is synced

Sync covers your operations, their contacts, and the other entries in the log. **Synced Data** shows how much is on this device and on the server, and how much is still waiting to upload.

The Logger doesn't sync your logins to other services. See "Other accounts" below.

## Your account

You don't have to sign up before you sync. Until you give it an email address, your account is anonymous, and **Account** shows it as an anonymous account with a number.

Select **Account** to give it an **Account email**. The service sends a confirmation message to that address, and the account shows as pending confirmation until you open the link in it. Select **Resend Confirmation Email** to send it again. You need an email address to link another device by email, and to pick up files from the File Stash. See [Exporting logs](/logger/data/exporting/).

## Add another device

To add a second device, link it to the account the first one uses. Start on the new device:

1. With sync turned on, open **Settings**, **Cloud Sync**, **Switch Accounts**.
2. Under **Link to another account**, choose how:
   - **Link with a QR code** shows a QR code. Point the camera of a phone that already uses the account at it. The link it holds opens the Ham2K app on that phone.
   - **Link with an email address** asks for the account's **Email address**. Select **Link account**, and the new device shows a short code and waits.
3. Approve the request on a device that already uses the account. After a QR scan, **Confirm a Device** is already open there. For a code, you'll see **Connection Requests** in that device's **Cloud Sync** settings while a request is waiting: open it, type the **Code** and select **Look Up**.
4. Check the name of the device that is asking, and select **Link Device**.

A device you link can read and change every operation and contact in the account, so only approve your own devices. Codes expire after 10 minutes. If one has run out, ask the new device for a fresh one.

If you have no other device at hand, choose **Send a confirmation email instead** on the code screen, and confirm from the message.

### On the same phone as PoLo

If PoLo is installed on the same phone or tablet, the Logger finds it during setup and offers **Link with account in older version**. Your callsign and logs come across. You'll find the same choice in **Switch Accounts** afterwards.

## When the device already has a log

If a device with operations of its own joins a different account, the Logger doesn't guess what you want. A banner, **New Ham2K Log Filer account detected**, asks:

- **Combine** keeps this device's operations and contacts and merges them into the account.
- **Replace** clears them from this device and downloads the account's data in their place. The app asks you to confirm, with a count of what will go.

A backup stays on the device either way. A device with nothing of its own to sort out takes the account's log without asking.

## Subscription

Sync is free. The **Subscription** row describes the difference a subscription makes, in the app's words: "The free plan syncs your last 7 days between two devices at limited speed. A subscription syncs all your operations across all your devices at full speed."

If you bought your subscription on a phone, manage it in that phone's app store.

## Working offline

The status bar shows when the app has lost the internet. Select the status for details: whether there's no network at all, or a network with no server answering, which often means a sign-in page waiting in a browser. In a list of **Services** you'll see when each one last responded. Select **Retry now** to check again.

While you're offline, the Logger pauses lookups, spots and data files, but not logging. It keeps what you log on the device and uploads it once the connection is back.

If the status says sync can't connect, check your callsign: select **Open Sync settings** to go there.

## Other accounts

Logins to services such as callsign lookups, spotting networks and logbooks are separate from your sync account. You'll find them in **Settings**, under **Accounts, Services & Data Sources**. An account appears there when one of your enabled [extensions](/logger/customizing/extensions/) uses it. Each has **Connect**, **Disconnect** and **Test**, and with some you finish signing in through your web browser.

The Logger stores these logins in your device's secure storage, and they never leave it, so you sign in again on each device.

:::caution[On Linux]
The Logger needs a keyring service to store logins. Without one you'll see **Account logins can't be saved**, and sync stays off too. Install and start gnome-keyring, KWallet or KeePassXC, or unlock the keyring you have, then restart the app.
:::

## Devices nearby

You can share the open operation directly with your other devices on the same network through Peer Devices, an experimental feature. See [Experimental features](/logger/customizing/experiments/).
