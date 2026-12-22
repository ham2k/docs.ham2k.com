# Contributing to the Ham2K docs

Every page on docs.ham2k.com is a Markdown file in this repository, and changes
arrive as GitHub pull requests. Fixing a typo takes a minute and no setup.

## Fixing a page

Click **Edit page** at the bottom of the page. GitHub opens the file in its
editor; make your change and choose **Propose changes**. That opens a pull
request, which a maintainer reviews and merges.

For anything bigger, fork the repository and run the site on your own machine;
[README.md](README.md) says how.

## Writing a page

A page is a `.md` file in a section's folder, for example
`src/content/docs/logger/guides/logging-contacts.md`. It starts with a few lines
of settings, then the text:

```md
---
title: Logging contacts
description: How to log contacts in Ham2K Logger.
sidebar:
  order: 2
---

Your text, in Markdown.
```

- `title` is the page's heading and its name in the sidebar. Don't repeat it as
  a `#` heading in the text; start your own headings at `##`.
- `description` is one sentence, shown in search results and link previews.
- `sidebar.order` places the page among its neighbours, lowest first.

The file's name becomes its address, so keep it short, lowercase and hyphenated,
and avoid renaming a page once it is published.

### Links

Link to another page by its address on the site, starting with `/` and ending
with `/`:

```md
See [Installation](/logger/getting-started/installation/).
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
`src/content/docs/logger/guides/logging-contacts.md` is
`src/content/docs/es/logger/guides/logging-contacts.md`.

- Translate `title`, `description` and the text. Leave the file name, the other
  settings and any code as they are.
- Links point at the translated address: `/es/logger/…`. It is fine to link to a
  page that has not been translated yet; readers get the English one.
- An image that sits next to the English page is linked from the translation by
  its path, for example `../../../logger/guides/log-screen.png`, unless you are
  replacing it with a translated screenshot of your own.

Pages without a translation are shown in English with a notice, so a language
can be translated a page at a time.
