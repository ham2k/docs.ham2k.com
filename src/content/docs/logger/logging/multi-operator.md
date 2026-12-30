---
title: Several stations and operators
description: How Ham2K Power Logger handles a club or special-event callsign, guest operators, several callsigns on the air at once, and operating positions.
sidebar:
  order: 7
---

Most [operations](/logger/logging/operations/) have one callsign and one person at the radio. Ham2K Power Logger also covers the other cases: a club or special-event callsign with operators taking turns, two friends who activate a park together under both their calls, and a station with several operating positions.

You set the callsigns in **Operation details**. To open it, select the title at the top of the operation and then the callsign in the header of the **Activities** sheet, or open **Tools** and select **Operation Details**.

## A station callsign with its own operator

For a club or special-event station, put the callsign you use on the air in **Station Callsign** and your own in **Operator Callsign**. The top of the operation then reads `K2HRC (op KI2D)`.

Turn on **Suggest Operator**, in the **Logging** settings, and the Logger offers your callsign as the operator whenever an operation runs under a different station callsign. Turn it off and the operator stays blank until you fill it in.

Each contact records who the operator is at the moment you log it. When someone else sits down, change the operator in one of three ways:

- Type `OPER KN2X` in the call field. See [Commands](/logger/logging/commands/).
- Open the **Operator** control in the logging panel and type the callsign. The Logger offers the control when the operation has an operator other than its station callsign, or more than one station callsign.
- Change **Operator Callsign** in **Operation details**.

With the first two, you change the operator for the contacts that follow, and leave the log as it is. **Operation details** tells you who has operated so far, and has a checkbox to record the new operator on the contacts already logged as well.

To correct the operator of one contact, select the contact, open **More**, and change **Operator** under **Our info**.

## Several callsigns on the air together

When two or more operators make every contact together, each under their own callsign, type all the callsigns into **Station Callsign**, separated by commas or spaces: `KI2D, KN2X`.

The Logger then records each contact under every callsign that's on the air at that moment. The **Operator** control in the logging panel, which reads **2 calls** when there are two, shows which ones are:

- Untick a callsign when that operator steps away. Contacts you log from then on leave that callsign out. One callsign always stays ticked.
- Select **Edit list** to open **Station Callsigns**, where you add and remove callsigns. A callsign you add counts from the next contact on. A callsign you remove keeps the contacts already logged under it.

While you have a logged contact loaded, the same control changes the callsigns of that contact alone.

![The Operator control open, reading 2 calls, with ticked checkboxes for KI2D and KN2X and the Edit list button beside them](./multi-operator-control.png)

An operation with several station callsigns has no separate operator, so the Logger switches **Operator Callsign** off.

Self-spots go out only for the callsigns that are on the air. See [Spots and self-spotting](/logger/finding-stations/spots/).

When you export, you get a set of files for each callsign, holding the contacts you logged under it. A callsign with no contacts gets no files. If you have a contact with one of the operation's own callsigns, the Logger leaves it out of that callsign's files. See [Exporting logs](/logger/data/exporting/).

## Changing the station callsign part-way

When you change **Station Callsign** in **Operation details**, the contacts in the current part of the log change with it. To keep the earlier contacts under the callsign you made them with, type `BREAK` in the call field first, then change the callsign. Contacts before the break keep theirs. [Roving and segments](/logger/logging/rovers-and-segments/) explains breaks.

## Operating positions

When several devices log into the same operation, as in a multi-operator contest, give each one a position number. Type `POSITION 2` in the call field, or fill in **Operating Position (multi-station)** under **Advanced** in **Operation details**. To clear it, type `POSITION 0` or clear the field.

The position belongs to the device. The Logger doesn't sync it, so each device keeps its own number in the shared operation. Each position also has its own operator: type `OPER` on one device and you don't change who's operating at the others.

With a position set:

- The top of the operation reads `K2HRC (op KI2D /OP2)`.
- Each contact records the position you logged it from. You can correct it in **More**, under **Our info**.
- Self-spots carry the position after the station callsign, as in `K2HRC/OP2`, which tells spots from different positions apart.

The devices share the operation through sync: see [Sync and accounts](/logger/data/sync/). To sync between devices on your local network, without the internet, you need the experimental Peer Devices feature: see [Experimental features](/logger/customizing/experiments/).

## What exports record

In an ADIF file, the Logger writes:

- `STATION_CALLSIGN`, always.
- `OPERATOR`, when the operator differs from the station callsign.
- `OWNER_CALLSIGN`, from **Station Owner Callsign**, under **Advanced** in **Operation details**.
- The operating position, when **Include private info** is on in the export settings, and always in the full ADIF export.
