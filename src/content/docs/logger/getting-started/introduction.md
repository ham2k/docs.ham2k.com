---
title: Introduction
description: What Ham2K Power Logger is, how to install it and keep it up to date, how it relates to Ham2K Portable Logger, and how this guide is organized.
sidebar:
  order: 1
---

Ham2K Power Logger (or Logger, for short) is a logging app for amateur radio operators. It records the contacts you make, whether you're activating a park, working a contest or operating from home, and exports them as files you can submit or upload.

## What it does

- Organizes your contacts into **operations**: one for each activation, contest, event or session at the radio.
- Supports programs such as Parks on the Air, Summits on the Air and World Wide Flora & Fauna, and contests such as ARRL Field Day, Winter Field Day and the state QSO parties, among many others. It asks for the right exchange and keeps score.
- Shows spots, and lets you spot yourself.
- Controls your radio, so the frequency and mode in the log follow the dial, and can send CW and voice messages through it.
- Exports ADIF and Cabrillo files, fine-tuned to what each program or event needs.
- Backs up your log and syncs it between your devices through Ham2K Log Filer.
- Grows with extensions: anybody can [create one](/extensions/) to support a new program, contest, spotting service or dashboard panel.

Ham2K Power Logger is free and open source.

## Installation

Ham2K Power Logger is the same app on every platform. A wide window shows several panels side by side, and a phone shows them as tabs. Where a feature exists only on some platforms, the page about it says so.

- On macOS, download the [disk image](https://ham2k.com/downloads/?platform=macos-universal), open it and install the app as you'd install any other.
- On Windows, download the [installer](https://ham2k.com/downloads/?platform=windows-x64) and open it.
- On Linux, download the AppImage for [x64 computers](https://ham2k.com/downloads/?platform=linux-x64) (Intel or AMD) or for [ARM64 computers](https://ham2k.com/downloads/?platform=linux-arm64) (Raspberry Pi, Ampere). To save your account logins, the Logger needs a keyring service running, such as gnome-keyring, KWallet or KeePassXC.
- On Android, join the [Play Store testing program](https://play.google.com/apps/testing/com.ham2k.logger.next), and the store installs the app.
- On iPhone and iPad, join on [TestFlight](https://testflight.apple.com/join/bYNsH8B5), and it installs the app.

The [downloads page](https://ham2k.com/downloads/) has every build. The macOS and Windows downloads are signed. The Linux builds aren't, so your system may warn you before it opens one.

### Editions

The app comes in two editions:

- **Official Release** is the regular edition, for macOS, Windows and Linux. Choose this one if you prefer more stability and updates only once a month.
- **Next Edition** is a preview of the next release, for every platform, and for now the only edition on phones and tablets. It's updated weekly and gets new features as they're being developed, so things can be a bit more unstable, but you can help us test it and drive the direction of these features.

The two editions are separate apps with separate data and settings, so you can install both on one device. The Next Edition has "(Next)" in its name, and after each update it opens with a caution screen that lists what's new in that build.

Each edition has docs of its own: [docs.ham2k.com](https://docs.ham2k.com) describes the Official Release, and [next-docs.ham2k.com](https://next-docs.ham2k.com) the Next Edition.

## The first time you start it

A new install asks a few questions before it shows the home screen. Select **Back** to return to the previous question. You can change every answer later in **Settings**.

1. **Link an existing account?** This appears only on a phone or tablet that has another Ham2K app installed, such as Ham2K Portable Logger. Choose the option that starts with **Link with** to use the same account, which brings your callsign and logs across, or **Set up fresh** to start empty.
2. **What's your callsign?** Type it into **Operator's Callsign**. If you already sync other devices through Ham2K Log Filer, select **Already have an account?** to link this device to that account.
3. **Favorite Activities.** Switch on any of **Parks On The Air**, **Summits On The Air** and **World Wide Flora & Fauna** that you take part in. You can choose from many more later: see [Activities](/logger/activities/activities/).
4. **Cloud Sync.** With **Enable Cloud Sync** on, Ham2K Log Filer stores a backup of your logs and syncs them between your devices. It's free, and a paid subscription makes it faster. With it off, your log is on this device only. See [Sync and accounts](/logger/data/sync/).
5. **Data & Privacy.** **Share app usage data** sends performance, crash and usage data to the Ham2K team. It starts on: switch it off if you'd rather not. **Share Operation Data** allows features that share your operation data with other users. You can change both at any time.
6. Select **Done**. The Logger downloads the reference data for the activities you chose, then opens the home screen.

![The What's your callsign? screen of the first-run setup, with KI2D typed into Operator's Callsign and an Already have an account? link under it](./setup-callsign.png)

## Automatic updates

An **Update available** notice appears when a newer version is out. Select **Get it** to open the page to download it from. How you get the new version depends on the platform:

- **macOS and Windows**: the app has its own updater. It offers the new version, downloads it and installs it.
- **Linux**: there's no built-in updater. Download the newer AppImage from the downloads page and use it in place of the old one.
- **Android and iOS**: updates come through the Play Store and TestFlight.

Smaller fixes arrive between releases without a new download. The Logger fetches them in the background and then says **Update ready**. On a computer, select **Restart now**. On a phone, the fix applies the next time you open the app.

To check by hand, open **Settings**, choose **About** and select **Check for Updates**, or type `UPDATE APP` wherever you can enter commands. On Windows, use the **Check automatically** switch under it to turn the background check on or off. The change takes effect the next time you start the app.

Two messages are worth knowing about:

- **An important update is waiting** means a fix you should have is ready. Restart the app to apply it, or select **Ignore for now** if you're in the middle of something.
- **This build has expired** means the build is old enough that you should replace it. **Visit ham2k.com** takes you to a newer one, and **Continue anyway** lets you go on logging.

After an update, the Logger shows once what changed. The same notes are under **Release Notes** in **Settings**, **About**.

## Working without an internet connection

The Logger stores your log on the device you log on, so you can log with no connection at all. It needs the internet for these things only:

- callsign lookups from online services
- spots, and spotting yourself
- cloud sync
- refreshing reference data, such as the lists of parks and summits
- installing new extensions

You can look up callsigns offline too: the [offline lookup extensions](/logger/finding-stations/callsign-lookups/#where-the-information-comes-from) store a copy of the data for certain countries, including the US and Canada, on your device.

The Logger downloads reference data ahead of time, so that it's there in the field. **Offline Data** in **Settings**, in the **Accounts, Services & Data Sources** panel, lists each file and lets you refresh it.

A cloud icon at the right end of the status bar shows whether the Logger is connected to the internet. Select it to read **Internet: connected** or **Internet: OFFLINE**. While you're offline, the Logger pauses lookups, spots and data files, and logging continues. Contacts you log offline wait on the device, and the Logger uploads them once sync can connect to the server again.

## If you are coming from Ham2K Portable Logger

Ham2K Portable Logger (PoLo) is the older Ham2K app for phones and tablets. Ham2K Power Logger is its successor: it keeps PoLo's way of working, with operations, activities and commands typed into the call field, and adds desktop platforms, radio control and layouts you can rearrange.

The two are separate apps, and you can install both on the same device. Both sync through Ham2K Log Filer, so when you link the Logger to the account PoLo uses, your callsign and your logs come across. On a phone that has PoLo installed, the Logger offers to do this the first time it starts. [Sync and accounts](/logger/data/sync/) has the details.

## How this guide is organized

- **Getting Started**: this page, [Your first operation](/logger/getting-started/your-first-operation/), and a tour of the screens in [Finding your way around](/logger/getting-started/finding-your-way-around/).
- **Logging**: operations, logging contacts, bands and modes, commands and the keyboard. Start at [Operations](/logger/logging/operations/).
- **Activities and Contests**: portable programs and contest logging. Start at [Activities](/logger/activities/activities/).
- **Lookups, Spots, Maps and More**: finding out who you're working and who's on the air, and making a postcard of your operation. Start at [Callsign lookups](/logger/finding-stations/callsign-lookups/).
- **Your Station**: connecting a radio and keying it. Start at [Radio control](/logger/station/radio-control/).
- **Your Data**: importing, exporting and syncing logs. Start at [Importing logs](/logger/data/importing/).
- **Settings and Customizing**: preferences, layouts, extensions and other apps. Start at [Settings](/logger/customizing/settings/).
- **Help**: [Tips and tricks](/logger/help/tips-and-tricks/) and [Getting help](/logger/help/getting-help/).

If you're new, read the Getting Started pages in order. After that, each page stands on its own.

## Where to get help

The [Ham2K forums](/logger/help/getting-help/#forums) and [Discord server](/logger/help/getting-help/#discord) are the quickest way to reach other operators and the people who make the app. [Getting help](/logger/help/getting-help/) lists every channel and explains what to include when you report a problem.
