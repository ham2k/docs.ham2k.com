---
title: Importing logs
description: How to bring contacts from an ADIF file into an operation in Ham2K Power Logger, and what the importer does with duplicates, callsigns and references.
sidebar:
  order: 1
---

Ham2K Power Logger reads ADIF files, the format nearly every logging program can write. Import a file into an operation, and its contacts join the ones already there. Use this to add contacts you logged on paper and typed up elsewhere, or a short log from another program.

## Import an ADIF file

1. Open the [operation](/logger/logging/operations/) the contacts belong to.
2. Select **Integrations** in the operation's header. On a narrow screen, select **Tools** and then **Integrations** in the **Operation Tools** menu.
3. Select **Import QSOs from ADIF** and choose the file.
4. Read the summary, then select **Import**.

The file should end in `.adi` or `.adif`. The Logger still accepts anything else if its contents are ADIF. Otherwise it tells you the file "does not look like an ADIF file".

:::tip[On desktop]
You can also drag the file onto the Logger's window. You'll see **Drop your file here**, and if the file could go to more than one place, the app asks where. Choose **Import into** followed by the operation's name.
:::

You can import up to 1,000 contacts from a file into an operation at a time. To import a whole logbook, use the **Logs** view, which is an experimental feature. See [Experimental features](/logger/customizing/experiments/).

## Read the summary before you import

The Logger writes nothing to your log until you select **Import**. First it reads the file and tells you what it would do:

![The summary for a file called paper-log.adi: 4 new contacts, 2 that will merge, 2 already in the log, and a checkbox to add its activation of US-5380 to the operation](./importing-summary.png)

- **New contacts** are the ones the Logger will add.
- Contacts that **will merge with existing contacts** match one you already have, and bring something it lacks. See the next section.
- The count **already in your log** is how many of your contacts the file matched. For a file you've imported before, you'll see this line and nothing to add.
- Records that **cannot be imported** have no callsign, or no date. The Logger doesn't make up a time for a record without one.
- Records that **need a closer look** come in with the rest, but have a field the app couldn't make sense of.

If the Logger can't import anything in the file, the summary says so and you can only select **Done**.

While the Logger reads and imports the file, the status bar says so, and then tells you how many contacts came in.

## Duplicates

The Logger takes a record in the file for a contact already in the operation when the callsign, band and mode agree and the times are within five minutes of each other. `USB` and `SSB` count as the same mode.

The Logger merges a match and doesn't add it a second time: it combines what the file knows about the contact with what you already have. That makes it safe to import the same file twice, or a newer version of a file you imported before.

If the file itself holds the same contact twice, the two records become one.

## Bands and frequencies

The band comes from the file's band field. When a record has only a frequency, the Logger works out the band from it.

## Station callsigns

When your operation has a single station callsign, the Logger logs every imported contact under it. If the file gives another call for its contacts, the summary warns you first:

> Warning: this ADIF has QSOs from W1AW, but they will be imported as KI2D if you continue.

Select **Cancel** if that's not what you want. When an operation has [several station callsigns](/logger/logging/multi-operator/), the contacts keep the calls the file gives them.

## Activity references

The Logger recognizes the references that other programs write for [activities](/logger/activities/activities/) such as parks and summits. A park the other station was in stays with the contact.

The Logger handles your own references differently. If the file records that you were activating, for example, `US-5233`, the summary says "This file records an activation of" that reference and offers **Add it to this operation**. Tick it to add the reference to the operation. It's off to begin with, so importing a file never changes what your operation is about without your say.

If the Logger couldn't read the references or confirmations in some records, the summary tells you how many contacts that affects.

## Moving from PoLo

If you use Ham2K Portable Logger (PoLo), you don't need to import anything: sign this app in to the same sync account and your operations come across. On a phone or tablet that still has PoLo installed, the Logger offers this during its first run, as **Link with account in older version**. [Sync and accounts](/logger/data/sync/) has the details.

If you don't sync, export an ADIF file from PoLo for each operation and import it into an operation here.

## Contacts from other programs, as you make them

A program such as a digital-mode application can pass each contact to the Logger as it logs it, with no file involved. Set that up in the same **Integrations** sheet. See [Working with other apps](/logger/customizing/integrations/).
