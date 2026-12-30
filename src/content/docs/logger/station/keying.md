---
title: CW and voice keying
description: How to send CW messages and play voice memories from Ham2K Power Logger, write your own messages, and type CW live.
sidebar:
  order: 2
---

If your radio accepts keying over its CAT connection, Ham2K Power Logger sends CW for you: stored messages on the function keys, or whatever you type. In phone modes the same keys play voice memories. You need a connected radio or keyer for all of it, so start with [Radio control](/logger/station/radio-control/).

## The keyer control

When your station has something to key with, you'll see a **Keyer** control among the controls of the logging panel. In CW it shows the speed, such as `25 WPM`. In phone modes it reads **Voice**. In digital modes it's switched off.

Open it and you'll find:

- a button for each message, with the label you gave it, or M1 to M8,
- a keyboard button, **Type to send**,
- the **Repeat Message 1** switch,
- a button that opens **CW Keyer Messages** or **Phone Keyer Messages**, where you set everything up.

If you don't see the control, type `KEYER` in the call field. See [Commands](/logger/logging/commands/).

![The Keyer control open, reading 22 WPM, with the message buttons CQ, 5NN and KI2D and the buttons to type, repeat and edit messages](./keying-control.png)

## Send a message

Press <kbd>F1</kbd> to <kbd>F8</kbd>, or select the message's button in the keyer control. You can also press <kbd>Option/Alt-1</kbd> to <kbd>Option/Alt-8</kbd> <other-keys><kbd>Option/Alt-1</kbd> to <kbd>Option/Alt-8</kbd></other-keys>.

While a message goes out, you'll see its text in the logging panel, with what has gone out so far set apart and a progress bar under it. The progress is an estimate: the radio doesn't report it.

To stop:

- Press <kbd>Esc</kbd> to stop everything that's going out.
- Select the message in the logging panel to stop it.
- Type a callsign and the Logger stops message 1, on the idea that it's your CQ and somebody has answered. Other messages play to the end.

The Logger hands the text to the radio. Whether the radio then transmits depends on the radio's own break-in setting, which the Logger doesn't change.

## Write your CW messages

Open **CW Keyer Messages** from the keyer control, or from **Settings**, under **CAT Control**. To open one message directly, long-press or right-click its button.

- In **CW Keying**, choose what sends the CW: a keyer you added, or the radio itself.
- **Keyer speed** sets the speed in WPM.
- In **Message Set**, pick a ready-made set of messages: **Default** or **POTA**. Select **Manage CW Sets…** to keep sets of your own and save them to a file or load them from one.
- Each **Message** has its text and a short **Label** for its button.
- For **Repeat Message 1** and **Cooldown before repeat**, see "Repeat your CQ" below.

![The CW Keyer Messages dialog, with the keyer, speed and message set at the top, and the messages of the Default set with their keys](./keying-messages.png)

The **Default** set starts with these:

| Key | Message |
| --- | --- |
| <kbd>F1</kbd> | `CQ DE {{op.call}} K` |
| <kbd>F2</kbd> | `{{qso.call}} UR 5NN TU` |
| <kbd>F4</kbd> | `{{op.call}}` |

The **POTA** set differs in <kbd>F1</kbd>: `CQ POTA DE {{op.call}} K`.

### Values you can use in a message

The Logger fills in the parts in double braces when it sends the message. Select **Help** in the dialog to open **Writing CW Messages**, which lists them:

| Write | It sends |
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

Put them together, and `{{ qso.call }} {{ qso.rst | cut }} {{ qso.serial | pad: 3 | cut }}` sends `W1AW 5NN TT7`.

The Logger doesn't send a message it can't make sense of. You get a notice instead.

## Change the speed

Type the speed followed by `WPM` in the call field, such as `20WPM`, and press <kbd>Enter</kbd>. The Logger answers "Keyer speed set to 20 WPM". You can also change **Keyer speed** in **CW Keyer Messages**.

The speed belongs to whatever is doing the keying, the radio or the keyer, and the Logger sets it there. Without one that can key CW, the app answers "No connected radio can key CW".

## Type CW live

Select the keyboard button in the keyer control, or press <kbd>Option/Alt-K</kbd> <other-keys></other-keys>. Then type.

- Finish a word with a space and the Logger sends it. If you pause for half a second, it sends what you've typed so far.
- <kbd>Backspace</kbd> only reaches what hasn't gone out yet.
- Press <kbd>Enter</kbd>, or the shortcut again, to end typing. It also ends after five seconds without a key.
- Press <kbd>Esc</kbd> to end typing and stop what's going out.

## Repeat your CQ

Turn on **Repeat Message 1** and the Logger sends message 1 again and again, with the **Cooldown before repeat** (1 to 10 seconds) between sends. Only message 1 repeats.

The repeat ends when you press <kbd>Esc</kbd>, send another message, type a callsign, turn the switch off, or tune the radio away. It also ends by itself after five minutes.

## Voice keying

In phone modes, the same keys and buttons play voice memories. Set them up in **Phone Keyer Messages**, and choose the source in **Phone Keying**:

- **None**.
- **Memories in** your radio: the voice memories stored in the radio itself. Each **Voice memory** has a **Label** and a **Play on Radio** button. Where the radio lets the Logger record a memory, you'll find a **Record** button too. Otherwise you have to record the memories on the radio itself. How many memories you get depends on the radio.
- **Audio in this computer**, on desktop: sound files on your computer, which the Logger plays into the radio. Choose **Sound files on this computer** as the **Message Set**, then set **Send audio to** to the sound device that feeds your radio and **Record from** to your microphone. **Key-up delay** and **Unkey delay** set how long the radio stays keyed before and after the audio. Select **Manage Voice Sets…** to keep more than one set of recordings.

**Repeat Message 1** works for voice as it does for CW.

### Push to talk from the keyboard

To key the radio from the keyboard in phone modes, set **Control PTT with Keyboard**, under **CAT Control** in **Settings**:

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
- Any radio, if you add a **WinKeyer (K1EL or compatible)** as equipment.

:::caution[Yaesu radios]
The Logger keys a Yaesu radio by writing your text to its CW text memory 5 and playing that memory. This replaces whatever you had stored there, and once a message has started you can't cut it short from the app.
:::

The Logger can't key a radio connected through flrig, Ham Radio Deluxe, N3FJP or DXLab Commander. When a radio can't do it, the app says "Current radio does not support CW keying".

The Logger plays voice memories on radios that have them and offer them over CAT, among them recent Icom, Yaesu and Elecraft radios, FlexRadio and the SOTAcat.

Much of the keying support comes from the manufacturers' documentation and is untested on some radios. If it doesn't work on yours, select **Report** on the radio's page in **Station Configuration**.

## Enter sends messages

You can have <kbd>Enter</kbd> send the right message for each step of a contact, as contest loggers do. This is an experimental feature. See [Experimental features](/logger/customizing/experiments/).
