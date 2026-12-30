---
title: Radio control
description: How to connect a radio to Ham2K Power Logger so the log follows its frequency, mode and power, and what else you can add to your station setup.
sidebar:
  order: 1
---

Ham2K Power Logger can talk to your radio over its CAT connection. Once you connect a radio, the frequency, mode and power in the logging panel follow it, and when you type a frequency or pick a spot, the radio tunes to it.

You don't need a connected radio to log. Without one, you set the band, frequency and mode by hand. See [Bands, modes and frequency](/logger/logging/bands-and-modes/).

## What works where

How you can connect a radio depends on the device you run the Logger on.

| Connection | macOS, Windows, Linux | Android | iPhone, iPad |
| --- | --- | --- | --- |
| **USB Serial** | Yes | Yes | No |
| **Bluetooth Serial** | Yes | Yes | No |
| **Network/WiFi**, **Secure Network/WiFi** | Yes | Yes | Yes |

**Bluetooth Serial** is for a radio with its own Bluetooth serial port, such as the IC-705. Pair the radio with your device first: the Logger then sees it as one more serial port.

**Serial over TCP** is for a radio whose serial port a serial bridge (ser2net, a serial device server, socat) shares on your network. You'll find it under **Other…** in the connection choices, on desktop and Android.

:::note[On an iPhone or iPad]
You can't use serial ports on an iPhone or iPad, so you'll see a shorter list in **Add equipment**: the radios that have a network connection of their own.
:::

## Add a radio

1. Open **Settings** and go to **Station Configuration**.
2. Under **Equipment Inventory**, select **Add**.
3. In **Add equipment**, pick your radio. Radios that announce themselves on your network appear at the top, under **Detected Equipment**, and need nothing more. Otherwise open the shelf for your radio's maker, or type in **Search equipment**.
4. Give it a **Name** if you like ("Left Radio"), choose the **Connection**, and fill in what that connection asks for: a **Serial port** and **Speed (baud)**, or an **Address** and **Port**.
5. Select **Connect**.

![The Add equipment dialog, with a search field and a shelf for each maker: Elecraft, FlexRadio, Icom, Kenwood, Yaesu and others](./radio-add-equipment.png)

![The page of an Icom IC-7300, with the Connection choices highlighted: USB Serial or Placeholder, the serial port, the speed and the CI-V address](./radio-connection.png)

The first radio you add becomes the **Main VFO**, the radio the logging panel follows. If you have more than one radio, choose which one that is under **Current Configuration**.

If the speed doesn't match the radio's own CAT setting, the radio sends back garbage and no error, so check it against the radio's menu. On each radio's page you'll also find a **Troubleshooting Notes** section with the settings that most often go wrong for that model, and an **Advanced Settings** section for the serial lines (**Hold RTS high**, **Hold DTR high**). Leave those off unless the notes tell you otherwise: on many cables those lines key the transmitter.

### Supported radios

- **Elecraft:** K3, K3S, KX2, KX3, K4, and a generic entry.
- **FlexRadio:** radios running SmartSDR.
- **Icom:** IC-705, IC-7300, IC-7300 MK2, IC-706MKIIG, IC-7100, IC-7200, IC-7610, IC-7760, IC-9700, IC-905, IC-7850, IC-7851, and a generic entry.
- **Kenwood:** TS-590SG, TS-480SAT, TS-480HX, TS-2000, and a generic entry.
- **Yaesu:** FT-891, FT-991/A, FT-710, FTDX10, FTX-1, FT-450/FT-450D, FTDX3000, FT-950, FTDX1200, FT-2000/FT-2000D, FTDX5000, FT-817/FT-818, FT-857, FT-897, and a generic entry.
- **Other brands:** Apache Labs ANAN (through Thetis), Expert Electronics SunSDR (through ExpertSDR3), Xiegu X6100 and G90, QRP Labs QMX and QCX, BG2FX FX-4CR, Guohetec Q900, RGO ONE, Ten-Tec Eagle, Orion and Orion II, and the SOTAcat for an Elecraft KX2 or KX3.

Support for several of these comes from the manufacturer's documentation and is untested on a real radio. Their **Troubleshooting Notes** say so. If yours works, half-works or doesn't work, select **Report** on the radio's page and tell us: the report goes to the Ham2K team.

Most radios connect by **USB Serial**. A FlexRadio, the SOTAcat and the SDR programs connect over the network. The IC-705 also connects over **Network/WiFi** and **Bluetooth Serial**, the IC-7300 MK2, IC-7610, IC-7760, IC-9700, IC-905, IC-7850 and IC-7851 also connect over **Network/WiFi**, and the K4 also connects over **Network/WiFi** and **Secure Network/WiFi**.

You can also choose **Placeholder** as the connection for any radio. A placeholder radio connects to nothing: use it to keep track of which rig you're using, for logging purposes.

### Through another program

If another program already controls your radio, the Logger can follow the radio through it. Look under **Software Intermediaries**:

- **Radio controlled via rigctld** (Hamlib). Start the daemon first. The port is 4532 unless you started it with `-t`.
- **Radio controlled via flrig**. Start flrig first and connect its transceiver. The port is 12345 unless you changed it.
- **Radio controlled via Ham Radio Deluxe®**. Start Rig Control first and enable its IP server. The port is 7809.
- **Radio controlled via N3FJP**. Turn on **TCP API Enabled** in the N3FJP program. The port is 1100. N3FJP reports band, mode and frequency only.
- **Radio controlled via DXLab Commander**. Turn on Commander's **Net Serv**. The port is 52002.

To reach one of these from another computer, set that program to accept connections from your network, and let them through the firewall.

## What the Logger does with a connected radio

- **The log follows the radio.** Turn the dial or change mode on the radio and you'll see it in the logging panel. Move to another frequency partway through a contact and the Logger wipes what you typed: see [Saving a contact](/logger/logging/logging-contacts/#saving-a-contact).
- **The radio follows the log.** Type a frequency, pick a mode, or set the power, and the Logger sends it to the radio.
- **Picking a band moves the radio.** Choose a band without a frequency and the Logger tunes the radio to the last frequency the Logger saw it use on that band in the same kind of mode, or to a sensible starting frequency for your region.
- **Picking a spot tunes the radio.** Select a spot and the Logger sets the frequency and mode at once. See [Spots and self-spotting](/logger/finding-stations/spots/).
- **It reconnects.** When you start the app, the Logger reconnects the radio on the Main VFO, with a couple of retries. When you quit, it disconnects every radio.

On CW, everyone who picks the same spot lands on exactly the same frequency. Turn on **Avoid Zero-Beating on Spots**, under **CAT Control Preferences**, and the Logger tunes a few Hz off a CW spot instead. It's off to begin with, and only acts while you have a radio connected.

On radios that support it, you'll also find a **Split** switch in **Station Configuration**.

## Checking on the radio

Each piece of equipment shows its state: **Connected**, **Connecting…**, **Not responding**, **Not connected** or **Connection failed**. **Not responding** means the connection is open but the radio has gone quiet, so what you see may be out of date.

While you're logging, the **Radio** control in the logging panel has a button with the radio's name. Select it to open a short version of **Station Configuration** with the radio in use, its **Connect** button and a power field. The radio status in the status bar opens the same thing. Select **More Settings** to go to the full page.

![The Radio control open with a radio connected, and the button with the radio's name highlighted](./radio-connected.png)

You can also place a **Radio** panel in your layout, which shows a radio's frequency, mode and power as a front panel would. See [Layouts and panels](/logger/customizing/layouts/).

## Other equipment

You'll also find things that aren't radios in **Add equipment**:

- **Antennas and keys**, which you add by name under **Other Equipment (Antennas, Keys, etc)**. To see these rows, turn on **Track Station Info for each QSO**, under **CAT Control Preferences**, and choose **Antenna** or **CW Key** in **What to track?**. The Logger then records the transceiver, power, antenna and key you picked with each contact, and **Include in ADIF exports** writes them to your exports.
- **WinKeyer (K1EL or compatible)**, for sending CW. See [CW and voice keying](/logger/station/keying/).
- **GPS Receiver (USB, Serial or Network)** and **gpsd (GPS Daemon)**, as a source for your location.
- **Antenna switches:** 4O3A Antenna Genius and Sierra Radio CX-1.
- **Rotators:** Yaesu GS-232A, PstRotator, BuddiHex, Hamlib rotctld, and Green Heron Everyware.
- **Amplifiers:** SPE Expert 1.3K-FA, 1.5K-FA and 2K-FA.

You can let other programs control your radio through the Logger with CAT Server, an experimental feature. See [Experimental features](/logger/customizing/experiments/).

## When it does not connect

The app tells you what it found. The most common answers:

- **Device is in use**, or the bridge "hung up at once": another program has the radio's port. WSJT-X, fldigi and rigctld all keep it open.
- **The radio didn't respond in time**: check that it's powered on and reachable.
- **Cannot find the radio over the network**: check its address, and that it's on the same network.
- **Connected, but no frequency shows**: the speed or the CAT settings in the radio's menu don't match. Open the radio's **Troubleshooting Notes**.
- An Icom radio that is slow to follow the dial: turn on the radio's **CI-V Transceive** setting, so it reports each change as it happens.
- An Icom radio that shows two serial ports: Port A is usually the right one. If the radio never answers, try the other.
- An Icom radio over the network that ignores the login: the radio allows a single remote-control session, and another program such as wfview or RS-BA1 is probably holding it.

If the app stopped responding the last time it connected to a radio on its own, it doesn't try again at the next start. Select **Connect** to try again.
