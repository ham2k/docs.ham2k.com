---
title: Callsign notes
description: Short notes and emojis that Ham2K Power Logger shows next to a callsign, from the built-in list and from notes files of your own.
sidebar:
  order: 2
---

A callsign note is a short line of text that Ham2K Power Logger shows whenever a particular call comes up: the name of a friend, a club member, a special event station, the person you promised a sked. Notes come from plain text files, one built in and as many of your own as you like.

You'll see a note in the information area above the primary logging controls, where it takes the place of the name, and in full in the [call info details](/logger/finding-stations/callsign-lookups/). The Logger keeps notes on your device, so they work offline.

## The built-in list

The Logger comes with one notes file, **Ham2K's Hams of Note**. It lists people and stations from around the Ham2K community and the wider hobby: the Ham2K team and testers, special event stations and others.

To stop showing it:

1. Open **Settings** and find **Callsign Notes** under **Lookups**.
2. Under **Built-in Notes**, turn off **Ham2K's Hams of Note**.

![The Callsign Notes settings, with a switch for Ham2K's Hams of Note and an Add custom note file button](./notes-settings.png)

## The emojis next to calls

A note can start with an emoji, and most of the built-in ones do. That emoji is the note's marker, and you'll see it wherever you see the call:

- in the call info as you type the call
- in the log, in front of the station's name
- in the [Spots](/logger/finding-stations/spots/) list, next to the call

So if you don't recognize an emoji in your log, it comes from a notes file. Open the contact's call info to read the note behind it.

When a call has several notes, you see the text of the first one while logging, and the markers of the others line up beside its own. The call info details list every note.

![A log with the emojis of two callsign notes highlighted, in front of the names of K2HRC and W1AW](./notes-in-log.png)

![The details of K2HRC, with the Notes section highlighted](./notes-details.png)

## Adding your own notes file

A notes file is a plain text file that you keep somewhere the Logger can download it from.

1. Write the file (see the format below) and put it online. A direct link to a plain text file works, and so does a share link from Dropbox, Google Drive, Google Docs or a GitHub Gist. You must share the file so that anyone with the link can read it.
2. Open **Settings** and find **Callsign Notes** under **Lookups**.
3. Under **Custom note files**, add a file.
4. Give it a **Name**, and paste the link into **File URL**.

The Logger downloads the file, keeps it for offline use, and checks for a new version once a day. To fetch your changes right away, open **Settings**, then **Accounts, Services & Data Sources**, and select **Refresh** next to the file under **Offline Data**. To do the same for every notes file, type `UPDATE NOTES` in the call field.

To stop using a custom file, delete it from the list.

## The file format

Write one entry per line: a callsign, a space, then the note.

```
KI2D 🤩 Sebastián - Ham2K PoLo Creator
W1AW Hiram Percy Maxim Memorial Station
K2HRC 📻 Club station, meets on Thursdays
# This line is a comment
```

- The Logger ignores blank lines and lines that start with `#`. Use them for a title or comments.
- Capitals don't matter in the callsign.
- You can put the same call on several lines. The Logger keeps every note, in the order of the file.
- Start a note with an emoji to give the call a marker.
- You can use a link in a note, written `[text](https://example.com)`, and simple formatting such as `**bold**`.

A note for `KI2D` also shows for `KI2D/P` and other forms of the same call, unless a file has a note for that exact form.

## When several files mention a call

The Logger keeps all the notes. Their order decides which one you see first while logging:

- Files lower in the list come first. The last file in **Custom note files** wins, and the built-in list comes after all of your own.
- Within a file, earlier lines come first.

Drag the files in the list to change their order.

:::note[Moving from PoLo]
In Ham2K Portable Logger (PoLo) the first custom file wins. In the Logger the last one does, so check the order after you add your files again.
:::

## Expanding a note into callsigns

If an entry's note is only a list of callsigns separated by commas, you can type the entry as a shortcut. With this line in a notes file:

```
DAN WD4DAN,WD4JMM
```

type `//DAN` in the call field and the Logger offers to replace it with `WD4DAN,WD4JMM`, ready to log both stations. The key before the note doesn't have to be a callsign, but it must be at least three characters long. See [Commands](/logger/logging/commands/) for the other things the call field understands.
