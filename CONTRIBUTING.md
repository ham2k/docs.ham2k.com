# Contributing to the Ham2K docs

Every page on docs.ham2k.com is a Markdown file in this repository, and changes
arrive as GitHub pull requests. Fixing a typo takes a minute and no setup.

## Fixing a page

Click **Edit page** at the bottom of the page. GitHub opens the file in its
editor; make your change and choose **Propose changes**. That opens a pull
request, which a maintainer reviews and merges.

For anything bigger, fork the repository and run the site on your own machine;
[README.md](README.md) says how.

The extension docs are the exception: most of them are imported from the app's repository
at each release, so a fix made here would be lost. Fix those pages in
[ham2k/halo](https://github.com/ham2k/halo/tree/main/docs/extensions) instead.

## Writing a page

A page is a `.md` file in a section's folder, for example
`src/content/docs/logger/logging/logging-contacts.md`. It starts with a few lines
of settings, then the text:

```md
---
title: Logging contacts
description: How to log contacts in Ham2K Power Logger.
sidebar:
  order: 2
---

Your text, in Markdown.
```

- `title` is the page's heading and its name in the sidebar. Don't repeat it as
  a `#` heading in the text; start your own headings at `##`.
- `description` is one sentence, shown in search results and link previews.
- `sidebar.order` places the page among its neighbors, lowest first.

The file's name becomes its address, so keep it short, lowercase and hyphenated,
and avoid renaming a page once it is published.

### What's new

Each manual has a What's new page, `whats-new.md` in its folder. Add to it when you add a
page, cover a new feature, or change something a reader may have learned from the old
text. Leave out typos and small rewording.

Put the newest date first. If the change came with a release of the app, name the release
under the date, as in "January ’27 release". For the extension docs, name the API version, as in
"Extension API 36". Leave the line out if the change is only to the manual.

```md
## January 15, 2027

<p class="release">January ’27 release</p>

- **[Maps](/logger/finding-stations/maps/)**: how to save a map for when you're offline.
```

If today's date is already there, add to its list. One date can have several releases:
put each label above its own changes.

### Voice

Describe the app: what each feature is, what it does and when it helps. When there's
something for the reader to do, tell them to do it. Keep sentences active.

- **The feature comes first.** Write "The **Keyer** control shows the speed in CW", not
  "In CW you'll see the speed in the **Keyer** control".
- **The app acts.** Write "The Logger looks each callsign up", not "Each callsign is
  looked up". The passive is fine when nobody knows or cares who acts ("if your phone
  gets lost").
- **Actions are instructions.** When the reader presses, selects or types something, use
  the imperative: "Press <kbd>Esc</kbd> to stop everything", "Select **Manage CW Sets…**
  to organize your own sets". Use a numbered list for steps done in order.
- **"You" is the operator.** Use it for what belongs to them or is theirs to decide:
  "your callsign", "a keyer you added". Most sentences don't need to begin with it, but
  "you can" is right when the point is something the reader can do: "You can type
  commands as well as callsigns into the call field". Don't turn that around and make a
  field or a menu do it.
- **Headings name the subject**: "Keyer speed" or "Writing CW messages", not "Change the
  speed".
- **Descriptions say what a page or manual contains**, as in "How to install, use and get
  the most out of Ham2K Power Logger" or "The commands you can type into the call field".
  They don't tell the reader to do something.
- **"We" is the Ham2K team**, and only where the team is really speaking: "We'd
  love to hear from you". The app is never "we".
- Use contractions: don't, it's, you'll.

This applies to the Logger and AI agents manuals. The pages of the Extensions
manual are imported from the app's own repository, so changes to those belong
there.

### Names

The app is **Ham2K Power Logger** the first time a page mentions it, and in titles
and descriptions. After that, "the Logger" is fine. The older phone app is
"Ham2K Portable Logger (PoLo)", then "PoLo".

In the logging panel, the **primary logging controls** are the fields on the main
logging row, such as **Their call**. The **secondary logging controls** are the row
above, such as **Time** and **Radio**. Call one of them a control, not a chip.

Put the name of a specific screen, dialog, sheet, panel, tab, field or button in bold,
spelled as the app shows it: the **Operations List**, the **Activities** sheet, the
**SPOTS** tab, **Settings**. General words stay plain: the home screen, the logging
panel, the command palette.

Say what an icon is: "the gear button" or "the gear icon", not "the gear". Don't use
terms from app design or programming that most readers won't know. Instead of "pill" or
"chip", write "small colored label". A part of the screen can "collapse", not "fold".
The extension docs can use these terms, since their readers are developers.

### Plain words

Some words are common in software but sound odd to everyone else. Most of them treat the
app as a container or as a person. Use the plain word when you mean what's in the middle
column. Ordinary uses are fine: "keep score", "hold the key down".

| Instead of | As in | Write |
| --- | --- | --- |
| keep | "The Logger keeps your log on the device" | store, save, have, remember, organize |
| hold | "A contest file holds the contacts" | have, contain |
| carry | "The contact carries a marker" | have, show, include |
| answer | "The Logger answers 'Unknown experiment'" | say, show |
| reach | "Links don't reach the Logger" | connect to, get to, work with |
| take | "The call field takes commands" | you can type, use, get, allow, need |
| hand, pass | "Sharing hands the file to another app" | send, give |
| live, sit | "Most switches live here" | be: "Most switches are here" |
| stamp | "The Logger stamps each contact with the time" | record |
| pin | "The Logger pins your spots to the top" | always show at the top |
| draw | "The map draws the outline of a park" | show |
| land on | "The control you land on" | go to, select |
| belong to | "The position belongs to the device" | be a setting of, be part of |
| fall back | "The distance falls back to the state" | use the state instead |
| stand aside | "The shortcut stands aside" | not work while |
| merge, fold | "The Logger merges the two" | combine |
| on offer | "The files on offer" | available |
| entry | "A generic entry" in a list of radios | option (an entry in the log is fine) |
| carry on | "Carry on logging" | continue logging |

Words that the app shows on screen stay as the app spells them.

### Keys

Put a key in `<kbd>`: `<kbd>Esc</kbd>`. Write a shortcut that differs between systems
once, with both names for the first key, and each reader sees the one for their system:

```md
Press <kbd>Cmd/Ctrl-K</kbd> <other-keys></other-keys> to open the command palette.
```

On a Mac, this reads "Press ⌘K (Ctrl-K on Windows and Linux) to open the command
palette." On Windows and Linux, it reads "Press Ctrl-K (⌘K on Macs) to open the command
palette." The other keys you can use are `Option/Alt` and `Shift`, as in
`<kbd>Shift-Option/Alt-Y</kbd>`.

The page draws each key as a keycap and hides the dash between them. The dash is still
there when a reader copies the text.

`<other-keys></other-keys>` repeats the shortcut before it, for the other system. Leave
it out where the brackets would get in the way, such as in a table. To cover several
shortcuts at once, put them inside:

```md
Press <kbd>Cmd/Ctrl-↓</kbd> for the next spot up the band and <kbd>Cmd/Ctrl-↑</kbd> for the
next one down <other-keys><kbd>Cmd/Ctrl-↓</kbd> and <kbd>Cmd/Ctrl-↑</kbd></other-keys>.
```

Any other text can differ too, but keep it to a few words. Readers can't see what the
other version says, so anything they might need for another computer belongs in plain text:

```md
Written here for <span class="on-mac">Macs</span><span class="on-pc">Windows and Linux</span>.
```

### Links

Link to another page by its address on the site, starting with `/` and ending
with `/`:

```md
See [Your first operation](/logger/getting-started/your-first-operation/).
```

The build checks these, and fails if a link or a `#heading` in it does not exist.

### Notes and warnings

```md
:::note
Something worth knowing.
:::

:::caution[Before you transmit]
Something that can go wrong.
:::
```

`tip` and `danger` work the same way.

### Images

Put the image file next to the page that uses it and link it by its file name:

```md
![The log screen, with the newest contact at the top](./log-screen.png)
```

The text in the brackets is read aloud to people who cannot see the image, so
describe what it shows. Images are resized and compressed when the site is
built; use the original screenshot rather than shrinking it yourself.

When a step is about one part of a busy screen, put a spotlight on it.
`scripts/spotlight.mjs` dims the rest of a screenshot and draws a ring around the
part that matters, and can crop it to a fragment:

```sh
node scripts/spotlight.mjs original.png log-screen.png --spot 434,484,150,56
node scripts/spotlight.mjs original.png header.png --crop 400,0,600,80 --spot 644,4,90,36
```

The numbers are `x,y,width,height`, in the app's own pixels, from the top left of
the original. To tour the parts of a screen, give several `--spot`s and add
`--number`, which numbers them to match a numbered list in the text. Add
`--scale 1` if the screenshot isn't from a high-density
(Retina) display.

### Animations

To show something moving, such as a short walk through a screen, record it as an
animated GIF and add it the way you add an image:

```md
![Tapping a contact to open it, then editing its time](./edit-contact.gif)
```

It plays on its own, in a loop and without sound, so keep it to a few seconds
and say in the text what it shows. Video files are not used on this site yet.

## Translating

A translation of a page is a file with the same name in the same place, under
the language's folder. The Spanish version of
`src/content/docs/logger/logging/logging-contacts.md` is
`src/content/docs/es/logger/logging/logging-contacts.md`.

- Translate `title`, `description` and the text. Leave the file name, the other
  settings and any code as they are.
- Links point at the translated address: `/es/logger/…`. It is fine to link to a
  page that has not been translated yet; readers get the English one.
- An image that sits next to the English page is linked from the translation by
  its path, for example `../../../logger/logging/log-screen.png`, unless you are
  replacing it with a translated screenshot of your own.

Pages without a translation are shown in English with a notice, so a language
can be translated a page at a time.

## License

This repository uses the [Apache License 2.0](LICENSE), and what you contribute is
shared under it too.
