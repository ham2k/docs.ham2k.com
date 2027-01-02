---
title: CW and voice keying
description: How Ham2K Power Logger sends CW messages and plays voice memories, and how to set up messages of your own.
sidebar:
  order: 2
---

Ham2K Power Logger can send CW through any radio that accepts keying over its CAT connection: stored messages on the function keys, or text as you type it. In phone modes the same keys play voice memories. All of it needs a connected radio or keyer, which [Radio control](/logger/station/radio-control/) covers.

## The keyer control

The **Keyer** control appears among the controls of the logging panel when the station has something to key with. In CW it shows the speed, such as `25 WPM`. In phone modes it reads **Voice**. In digital modes it's switched off.

Inside the control are:

- a button for each message, with its own label, or M1 to M8,
- a keyboard button, **Type to send**,
- the **Repeat Message 1** switch,
- a button that opens **CW Keyer Messages** or **Phone Keyer Messages**, with all the settings.

If the control is missing, type `KEYER` in the call field to show it. See [Commands](/logger/logging/commands/).

![The Keyer control open, reading 22 WPM, with the message buttons CQ, 5NN and KI2D and the buttons to type, repeat and edit messages](./keying-control.png)

## Sending a message

Press <kbd>F1</kbd> to <kbd>F8</kbd> to send one of the eight messages, or select its button in the **Keyer** control. <kbd>Option/Alt-1</kbd> to <kbd>Option/Alt-8</kbd> <other-keys><kbd>Option/Alt-1</kbd> to <kbd>Option/Alt-8</kbd></other-keys> work too.

While a message goes out, the logging panel shows its text, with what has gone out so far set apart and a progress bar under it. The progress is an estimate: the radio doesn't report it.

To stop a message:

- Press <kbd>Esc</kbd> to stop everything that's going out.
- Select the message in the logging panel to stop only that one.
- Type a callsign to stop message 1. The Logger assumes that it's your CQ and that somebody has replied. Other messages play to the end.

The Logger sends the text to the radio. Whether the radio then transmits depends on the radio's own break-in setting, which the Logger doesn't change.

## Writing CW messages

The **CW Keyer Messages** dialog has the messages and the keyer's settings. Open it from the **Keyer** control, or from **Settings**, under **CAT Control**. To go straight to one message, long-press or right-click its button.

- **CW Keying** selects what sends the CW: a keyer you added, or the radio itself.
- **Keyer speed** is the speed in WPM.
- **Message Set** offers two ready-made sets of messages, **Default** and **POTA**. Select **Manage CW Sets…** to organize your own sets, and to save them to a file or load them from one.
- Each **Message** has its text and a short **Label** for its button.
- **Repeat Message 1** and **Cooldown before repeat** control the [repeating CQ](#repeating-your-cq).

![The CW Keyer Messages dialog, with the keyer, speed and message set at the top, and the messages of the Default set with their keys](./keying-messages.png)

The **Default** set starts with these:

| Key | Message |
| --- | --- |
| <kbd>F1</kbd> | `CQ DE {{op.call}} K` |
| <kbd>F2</kbd> | `{{qso.call}} UR 5NN TU` |
| <kbd>F4</kbd> | `{{op.call}}` |

The **POTA** set differs in <kbd>F1</kbd>: `CQ POTA DE {{op.call}} K`.

### Values in a message

The Logger fills in the parts in double braces when it sends the message. Select **Help** in the dialog to see this list while you write:

| Value | What it sends |
| --- | --- |
| `{{ op.call }}` | Your callsign |
| `{{ qso.call }}` | Their callsign |
| `{{ qso.fullCall }}` | Their callsign if it is a valid call, nothing for a partial |
| `{{ qso.partial }}` | A partial call, nothing if there is a full valid call |
| `{{ qso.name }}` | Their first name, as you typed it or else from the lookup |
| `{{ qso.state }}` | Their state, as you typed it or else from the lookup |
| `{{ qso.rst }}` | The report you're sending |
| `{{ qso.serial }}` | Your serial number, in a contest that sends one |
| `{{ keyer.msg1 }}` | Message 1 as it would go out, inside another message. Works for messages 1 to 8 |

Two filters change how numbers go out:

- `{{ qso.serial | pad: 3 }}` pads with zeros to that many digits: 7 goes out as 007.
- `{{ qso.rst | cut }}` sends cut numbers, T for 0 and N for 9: 599 goes out as 5NN. `{{ qso.serial | cut: "0159" }}` chooses the digits to cut: 0 is T, 1 is A, 5 is E, 9 is N.

Together, `{{ qso.call }} {{ qso.rst | cut }} {{ qso.serial | pad: 3 | cut }}` sends `W1AW 5NN TT7`.

The Logger doesn't send a message it can't make sense of. It shows a notice instead.

## Keyer speed

To change the speed, type it in the call field followed by `WPM`, such as `20WPM`, and press <kbd>Enter</kbd>. The Logger confirms it with "Keyer speed set to 20 WPM". You can also change **Keyer speed** in **CW Keyer Messages**.

This changes the speed setting of the radio or keyer that sends the CW. If nothing connected can send it, the app says "No connected radio can key CW".

## Typing CW live

To send CW as you type, select the keyboard button in the **Keyer** control, or press <kbd>Option/Alt-K</kbd> <other-keys></other-keys>. Then type.

- The Logger sends each word when you type the space after it. If you pause for half a second, it sends what you've typed so far.
- <kbd>Backspace</kbd> deletes only what hasn't gone out yet.
- Press <kbd>Enter</kbd>, or the shortcut again, to finish. Typing also ends after five seconds without a key.
- Press <kbd>Esc</kbd> to finish and stop what's going out.

## Repeating your CQ

With **Repeat Message 1** turned on, the Logger sends message 1 again and again, with the **Cooldown before repeat** (1 to 10 seconds) between sends. Only message 1 repeats.

To stop it, press <kbd>Esc</kbd>, send another message, type a callsign, turn the switch off or tune to another frequency. It also stops after five minutes.

## Voice keying

In phone modes, the same keys and buttons play voice memories. Set them up in **Phone Keyer Messages**, where **Phone Keying** selects where they come from:

- **None**.
- **Memories in** your radio: the voice memories stored in the radio itself. Each **Voice memory** has a **Label** and a **Play on Radio** button. Where the radio lets the Logger record a memory, there's a **Record** button too. Otherwise, recording happens on the radio itself. The number of memories depends on the radio.
- **Audio in this computer**, on desktop: sound files on your computer, which the Logger plays into the radio. The **Message Set** for these is **Sound files on this computer**. **Send audio to** is the sound device connected to your radio, and **Record from** is your microphone. **Key-up delay** and **Unkey delay** set how long the radio stays keyed before and after the audio. Select **Manage Voice Sets…** to organize your own sets of recordings.

**Repeat Message 1** works for voice as it does for CW.

### Push to talk from the keyboard

**Control PTT with Keyboard**, under **CAT Control** in **Settings**, lets a key on the keyboard key the radio in phone modes:

- **No**: the keyboard doesn't key the radio.
- **Toggle**: press the **PTT Key** to key the radio, and press it again to unkey it.
- **Hold**: the radio transmits while you hold the key down.

Either way the radio unkeys after a minute. Press <kbd>Esc</kbd> to unkey it at once.

## Which radios can be keyed

For CW:

- **Icom:** IC-705, IC-7300, IC-7300 MK2, IC-7100, IC-7610, IC-7760, IC-9700, IC-905, IC-7850 and IC-7851.
- **Yaesu:** FT-891, FT-991/A, FT-710, FTDX10, FTX-1, FT-450, FTDX3000, FT-950, FTDX1200, FT-2000 and FTDX5000.
- **Elecraft:** K3, K3S, KX2, KX3 and K4.
- **Kenwood:** TS-590SG and TS-480.
- **Others:** FlexRadio, Xiegu X6100, RGO ONE, the SOTAcat, and an Apache Labs ANAN through Thetis.
- Any radio, through a **WinKeyer (K1EL or compatible)** added as equipment.

:::caution[Yaesu radios]
The Logger keys a Yaesu radio by writing your text to its CW text memory 5 and playing that memory. This replaces whatever was stored there, and the app can't cut a message short once it has started.
:::

The Logger can't key a radio connected through flrig, Ham Radio Deluxe, N3FJP or DXLab Commander. When a radio can't do it, the app says "Current radio does not support CW keying".

The Logger plays voice memories on radios that have them and offer them over CAT, among them recent Icom, Yaesu and Elecraft radios, FlexRadio and the SOTAcat.

Much of the keying support comes from the manufacturers' documentation and is untested on some radios. If it doesn't work on yours, select **Report** on the radio's page in **Station Configuration**.

## Enter sends messages

<kbd>Enter</kbd> can send the right message for each step of a contact, as it does in contest loggers. This is an experimental feature. See [Experimental features](/logger/customizing/experiments/).
