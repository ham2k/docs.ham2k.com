---
title: Settings
description: How to open Settings in Ham2K Power Logger, what each screen covers, and what its settings are for.
sidebar:
  order: 1
---

To open **Settings** in Ham2K Power Logger, select **Settings**, the gear icon at the bottom of the navigation rail. Select it again to go back to where you were. On a phone with the rail hidden, the gear icon is in the header. The command dialog, which opens with <kbd>Cmd/Ctrl-K</kbd> <other-keys></other-keys>, has a **Settings** entry too.

On a wide window, **Settings** shows a list of screens on the left and the selected one on the right. On a phone, each screen opens over the list.

![Settings in a wide window, with the list of screens on the left and Application Preferences on the right](./settings-screen.png)

The sections below follow the list from top to bottom.

## Callsign

The first entry shows your callsign. Select it to open **Station Profiles**, where you set the **Callsign** that new operations start with.

**Personal Info** holds your **Name**, **Email**, **Club** and section. The Logger might include these in the logs it generates when a submission calls for them.

## Application Preferences

Most switches and choices live here, grouped in categories. One category is open at a time. To find a setting without knowing its category, type in **Search preferences**: every category with a match opens.

**Common Preferences**, at the top, repeats the settings people change most, such as **Theme Mode**, **Language**, **Font Scale** and **Distance Units**.

### User Interface

| Setting | What it does |
| --- | --- |
| **Theme Mode** | **Light**, **Dark**, or **Follow system settings**. |
| **Language** | The language of the app, or **Follow system settings**. |
| **Font Scale** | The size of text, from **Smallest** to **Largest**. <kbd>Cmd/Ctrl-=</kbd> and <kbd>Cmd/Ctrl--</kbd> step through more sizes than the list offers, and <kbd>Cmd/Ctrl-0</kbd> goes back to **Normal** <other-keys><kbd>Cmd/Ctrl-=</kbd>, <kbd>Cmd/Ctrl--</kbd> and <kbd>Cmd/Ctrl-0</kbd></other-keys>. |
| **Layout Density** | How much space rows and controls take, from **Densest** to **Sparsest**. **Automatic** picks for you from the height of the window. A roomy choice gives way on a short window. |
| **Distance Units** | **Kilometers** or **Miles**. |
| **Grid Precision** | Whether you see grid locators with 6 digits (FN31pr) or 8 (FN31pr55). |
| **Keep Device Awake** | Stops the device from sleeping while you're on the logging view or a sync is in progress. |
| **Show deleted QSOs**, **Show deleted operations** | Keeps deleted items visible in their lists. |

### Logging

These settings change how you enter contacts. You can reach the same ones from the tune icon on the logging panel, which opens **Logging Settings**. [Logging contacts](/logger/logging/logging-contacts/) covers the fields themselves.

| Setting | What it does |
| --- | --- |
| **Country Flags** | Shows a flag beside each contact, only for DX contacts, or never. |
| **Suggest Operator** | Offers your callsign as the operator when an operation runs under a different station callsign. |
| **Show Bearing** | Shows the estimated bearing to the station. **Also show reverse bearing** adds the bearing from the other station back to you. |
| **Swap logging fields** | Whether the sent or the received fields come first. |
| **Auto-advance Fields** | Moves to the next field when you enter a full value. It applies to some fields only, marked with `*`. |
| **Track run / S&P operating styles** | Whether the Logger keeps track of running and search-and-pounce: **Never**, **When using a Keyer**, or **Always**. |
| **Default report** | The report you log when you leave **Sent** or **Rcvd** empty. There's one for phone, one for CW and data, and one for FT8 and weak-signal modes. |
| **Preferred Bands**, **Preferred Modes** | The bands and modes the Logger offers first: see [Bands and modes](/logger/logging/bands-and-modes/). |
| **Show RST fields**, **Show State field**, **Show Grid field**, **Show QSO Numbers** | Which fields and columns the logging panel shows. |

:::note[On a phone or tablet]
iOS and Android have a few settings of their own: **Leftie Mode** arranges the logging panel for left-handed use, and **Numbers Row** shows a row of number keys above the keyboard while logging, with an optional **Slash and period key** and **Vibrate on key press**.
:::

### Spotting

Choose how often to re-spot yourself (**Auto re-spot every**), whether re-spotting starts by itself, and, under **Destinations**, which of your spots go to each service. **Enable local spots** saves calls you hear to the spots list. When an extension uses the DX cluster, a **DX Cluster** section appears with the server and your login. [Spots](/logger/finding-stations/spots/) explains all of these.

### CAT Control

You'll find the settings for a connected radio here: keying it from the keyboard (**Control PTT with Keyboard** and **PTT Key**), **Avoid Zero-Beating on Spots**, the keyer messages, and **Track Station Info for each QSO**, which records the transceiver, power, antenna or key with each contact. The tuning and keyer settings show only when you've set up a transceiver. See [Radio control](/logger/station/radio-control/) and [Keying](/logger/station/keying/).

### Exports & Imports

In **File Export Options** you set how the Logger names exported files and what goes in them, including **Custom templates** for file names, titles and ADIF notes. See [Exporting](/logger/data/exporting/).

### Integrations

Look here for the settings of integrations that have any, and for **Links from Other Apps**, the list of apps you allowed or denied. [Working with other apps](/logger/customizing/integrations/) covers both. The category shows only when it has something in it.

### Privacy

You choose both when you first set up the app, where **Share app usage data** starts on and **Share operation data** starts off. You can change them here at any time.

- **Share app usage data** sends usage, configuration, crash and performance data to the Ham2K team. While it's off, the team can't detect crashes or other issues on your device.
- **Share operation data** shares some operation data publicly and with other users.

You'll find links to the **Privacy Policy** and **Terms of Service** in the same category.

## Station Configuration

Set up your radios and other equipment, and how the Logger connects to them. [Radio control](/logger/station/radio-control/) covers this screen.

## Cloud Sync

Back up your logs and keep them the same on all your devices: see [Sync](/logger/data/sync/).

## Accounts, Services & Data Sources

Sign in here to the services your extensions use, such as a callsign lookup service. Each account has **Connect**, **Disconnect** and **Test**.

**Offline Data** lists the data files that activities and lookups download, such as lists of park references, with the time of each one's last update. Select **Refresh** on one, or **Update All**.

:::note[On Linux]
The Logger stores account passwords in the system keyring, so you need one running: gnome-keyring, KWallet or KeePassXC.
:::

## Extensions & Features

Turn extensions on and off, and install new ones: see [Extensions](/logger/customizing/extensions/).

## Keyboard Shortcuts

Change the keys for the app's commands, or give a key to a command you'd otherwise type: see [Choosing your own keys](/logger/logging/keyboard/#choosing-your-own-keys).

## Settings added by extensions

An extension can bring settings of its own. They appear as a category in **Application Preferences**, sometimes under a shared heading such as **Activities**, **Hunting**, **Contests**, **Lookups** or **Dashboard**, and some extensions add an entry to the **Settings** list as well.

## Help & Resources

Use these links to reach the forums, the chat server and the other places to find the Ham2K community: see [Getting help](/logger/help/getting-help/).

## About

See the version you're running (select it to copy the version details), **Notices & Messages**, **Credits** and **Release Notes**.

**Check for Updates** looks for a newer version of the Logger. When it finds one, the Logger says **Update available**, or **Update ready** with **Restart now** once it has downloaded. On Windows, **Check automatically** looks for new versions in the background. Extensions update separately, from the **Extensions & Features** screen.

## Changing a setting with a command

The `SET`, `SHOW` and `HIDE` commands change settings without opening this screen: see [Commands](/logger/logging/commands/).
