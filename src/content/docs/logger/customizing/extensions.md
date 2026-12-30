---
title: Extensions
description: What extensions are in Ham2K Power Logger, and how to turn them on, install, update and remove them.
sidebar:
  order: 3
---

An extension teaches Ham2K Power Logger something it doesn't do on its own: an activity program such as POTA, a contest, a callsign lookup, a source of spots, a panel for your layout, or a connection to another service. Much of what the Logger does comes from extensions, so you choose which ones you want. Each one runs in a sandbox: it has no access to your files, and it reaches only the network addresses you approved when you installed it.

## The extensions screen

Open [Settings](/logger/customizing/settings/) and select **Extensions & Features**.

The screen groups extensions by what they do: **Activities**, **Awards**, **Contests**, **Callsign Lookups**, **Spot Sources**, **Dashboard Panels**, **Integrations** and **Other Extensions**. Type in **Search extensions** to find one by name.

Each row has the extension's name, a short description, its version and a switch. Select the row or the switch to turn the extension on or off. Select the info button, **Details**, to read more about it and see where it came from: **Pre-installed**, downloaded from the catalog, or **Installed from a file**. An extension that's part of the app itself shows **Built in** in place of a version.

Under the same headings, **Suggested** and **More available** list extensions from the catalog that you don't have yet. Suggestions depend on where your callsign is from and on the date: the Logger suggests a contest near the days it runs.

![The Extensions & Features screen with Activities open. POTA is installed, with its switch on, and four suggested activities each have an Install button](./extensions-screen.png)

## What comes with the app

The Logger arrives with these extensions on board. You don't need to download them, and you turn each one on or off like any other:

- Activities: POTA, SOTA, WWFF and Custom Activity
- Awards: DXCC and WAS
- Callsign lookups: Ham2K Lookup Service, QRZ.com, Call History, Callsign Notes and Spot History
- Spot sources: Band Plan
- Dashboard panels: Band Scope and Rotator

Everything else, including every contest, comes from the catalog.

## Installing an extension

The Ham2K extension catalog is at [catalog.ham2k.net](https://catalog.ham2k.net). You can install from it in several ways, or from a file someone gave you. Each way ends at the same screen, which the next section describes.

- **In the app.** Find the extension under **Suggested** or **More available**, or search for it, and select **Install**.
- **From the catalog's website.** An extension's page has an install button that opens the Logger, and a download link for the file in case the button doesn't reach the app. On Linux, links from web pages don't reach the Logger, so use the download link.
- **From a file.** Extension files end in `.h2kext`. Select the **Install from file…** button beside the search field and pick the file. You can also drag the file onto the Logger's window, or open it from your file manager.
- **From a link.** Paste the address of an extension's catalog page, or an `https` address that ends in `.h2kext`, into **Search extensions**, then select **Install from link**.

## What the Logger asks before installing

Every install opens a screen with the extension's name as its title. It shows the version, where the file came from when that isn't your own disk, and a list headed **This extension can contact**. The list is everything the extension can reach outside the app, for example:

- web addresses, each one named
- devices or programs on your local network
- your location
- your radio, antenna switches and rotators, either to read their settings or to control them and transmit
- the DX cluster, logged in as you
- your settings or your layouts, to change them

An extension that needs none of these says **It asks for nothing outside the app.**

Read the list, then select **Install**, or **Cancel** to leave things as they were.

![The install screen for SOTA: Summits on the Air, with the list of servers under This extension can contact highlighted](./extensions-install.png)

:::caution
A warning at the top of this screen means the extension deserves a closer look. One kind marks an unstable or bleeding-edge release, which its publisher hasn't called finished and which may misbehave. The other marks an assistant: an extension that watches what you do while you operate and acts without you asking. Install an assistant only from a source you really trust.
:::

## Updating extensions

At most once a day, the Logger asks the catalog whether your extensions have newer releases. It never installs one without asking. When there are updates:

- the status bar shows **Extension updates**, with **Update all** and **More info**
- the extensions screen lists them under **Pending Updates**, and marks each row **Update available**

Select **Update** on a row to see the same screen as for an install, with what the new version asks for, even when that hasn't changed. **Update all** takes every pending update after one confirmation that names each of them.

If an update comes from a different place than the copy you have, for example a file over a catalog install, the Logger asks whether the new copy may use the logins you saved for the old one. Select **Allow**, or **Remove them** to sign in again later.

### Unstable releases

The list in the app shows finished releases only. If you install an extension from an unstable release, for example through a link its author gave you, it shows **Unstable** or **Bleeding** beside its name, and from then on the Logger offers you unstable updates for it as well. To go back, open **Details** and select **Follow stable releases only**.

## Turning off or removing an extension

Turn an extension off with its switch. It stays installed and keeps its settings, and you can turn it on again at any time.

To remove one, open **Details** and select **Remove**. This removes the extension and its settings. It doesn't touch your logs.

## When an extension stops working

The Logger tells you when it stops an extension, and the extension's row says why:

| Mark | What it means |
| --- | --- |
| **Revoked** | The catalog withdrew the version you have, so the Logger has disabled it. Update to a newer version to use the extension again. |
| **Disabled by Ham2K** | Ham2K has disabled the extension for now. |
| **Did not load** | The extension wouldn't run. |
| **Replaced by** another extension | Another extension takes its place. Select **Replace** to switch over: its settings move to the new one, and your logs stay as they are. |

If extensions you installed aren't on this device, the Logger shows **Some of your extensions are missing** and offers to download them again from the catalog. Select **Install**, **Later**, or **Forget**.

## Writing your own

You write extensions in TypeScript, and anyone can publish one. The [Ham2K Extensions Technical Docs](/extensions/) explain how.
