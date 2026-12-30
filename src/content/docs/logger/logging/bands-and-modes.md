---
title: Bands, modes and frequency
description: How to set the band, frequency, mode and power that Ham2K Power Logger records with each contact.
sidebar:
  order: 3
---

When you save a contact, Ham2K Power Logger records the band or frequency, and the mode, that are current at that moment. It keeps them from one contact to the next, so you only set them when they change. You can set them in the **Radio** control, by typing in the call field, or by letting a connected radio do it.

## The Radio control

**Radio** is one of the [secondary logging controls](/logger/logging/logging-contacts/#the-secondary-logging-controls). It shows where you are: the frequency and the mode, as in `14.285 • SSB`. When there's no frequency it shows the band, as in `20m • SSB`.

Select it to open its three fields:

- **Band** is a list of bands. Pick one and the Logger clears the frequency, then logs your contacts with the band alone until you enter a frequency.
- **Frequency** takes kHz, as in `14285`, or MHz with a decimal point, as in `14.285`. The band follows the frequency, and so does the mode: the Logger picks the one the band plan gives for that part of the band. You can also type a band here, as `40m`, `70cm` or `40` alone.
- **Mode** is a list of modes. You can type in it to narrow the list.

![The Radio control open, with its Band, Frequency and Mode fields highlighted above the secondary logging controls](./bands-radio-control.png)

Select the button beside the three fields to open **Station Configuration**, where you set up radios.

### What the control tells you

- The control turns red when there's no band, which includes a frequency that falls between two bands. You can't save a contact without a band or a frequency, and a mode.
- It also turns red, with `OOB` in place of the mode, when the frequency is inside a band but outside what your region allows there.
- Upper and lower sideband both show as `SSB` when the sideband is the usual one for the frequency. The control spells out an unusual one, such as LSB on 20m, in the warning color. Pick `SSB` as the mode and the Logger sets the usual sideband for you.

## Typing in the call field

You don't have to leave the call field to change band or mode. Type one of these and press <kbd>Enter</kbd>:

| You type | What it does |
| --- | --- |
| `20m`, `70cm` or `20` | Changes band, and clears the frequency |
| `10G` or `1.2G` | Changes to a microwave band by its name in GHz |
| `14285`, `14.285` or `14.200.5` | Sets the frequency, in kHz or MHz |
| `CW`, `SSB`, `USB`, `LSB`, `AM`, `FM`, `RTTY`, `FT8`, `FT4`, `FT2` | Sets the mode |
| `75W`, `5W` or `2.5W` | Sets the power, in watts |

As you type, the information area tells you what <kbd>Enter</kbd> will do, such as "Change band to 20m?". A frequency has to fall inside a band the Logger knows. When you type one here, you also set the mode the band plan gives for it.

[Commands](/logger/logging/commands/) lists everything else the call field understands.

## Which bands and modes are offered

The **Band** and **Mode** lists hold your preferred bands and modes, plus the one in use if it isn't among them. To choose them, open [Settings](/logger/customizing/settings/), then **Logging**, and change **Preferred Bands** and **Preferred Modes**.

To start with, the bands are 80m, 40m, 30m, 20m, 17m, 15m, 12m, 10m, 6m and 2m, and the modes are SSB, CW, FT8, FT4 and FM. Both settings open with the common choices, and you can have them show more: every band from 2190m to the sub-millimeter bands, and every mode ADIF defines.

The lists only decide what the menus offer. Type a frequency or a command and you can go to any band or mode, preferred or not.

## Power

The Logger doesn't record power unless you ask for it. To log it, turn on the **Power** control: select the gear button at the end of the secondary logging controls, then tick **Power** in **Logging Controls**. The control has one field, in watts, and the Logger logs that value with each contact until you change it. Clear the field to log no power.

Once you're tracking power, the **More** form shows a **Power** field after **Mode**, where you can correct it for one contact. Power is also one of the station details that **Track Station Info for each QSO** adds, in **Station Configuration**.

## With a radio connected

While you have a radio connected, the Logger follows its dial: frequency, mode and power come from the radio, and what you set in the Logger tunes the radio. Pick a band alone and the radio moves to that band, to the frequency it last used there, or to a usual one for the mode. See [Radio control](/logger/station/radio-control/).

## Satellites

For satellite contacts, there's the **Satellite Operations** activity, an [extension](/logger/customizing/extensions/) you install. Add it to an operation and you pick the satellite you're working, and your exports name it. See [Activities](/logger/activities/activities/).
