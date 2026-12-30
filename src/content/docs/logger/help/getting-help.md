---
title: Getting help
description: Where to ask questions about Ham2K Power Logger, how to report a problem and what to include, and how to improve this guide.
sidebar:
  order: 2
---

If this guide doesn't answer your question, ask the community or the people who make the app.

## Where to ask

You'll find these links in the app too, in **Settings** under **Help & Resources**. To go there, type `GO HELP` wherever you can enter commands. The Ham2K website also has a [support page](https://ham2k.com/support/).

### Forums

Use the [Ham2K Forums](https://forums.ham2k.com/) for questions, bug reports and feature ideas. Posts stay findable, so this is the best place for anything others may run into too.

### Discord

Join [Ham2K Chat](https://discord.gg/c4Th9QkByJ), the Discord server, for quick questions and conversation with other operators and the developers.

### Email

Write to [help@ham2k.com](mailto:help@ham2k.com) about anything private, such as a question about your account. For everything else, try the forums or chat first.

### News and updates

To follow what's happening with Ham2K:

- [YouTube](https://www.youtube.com/@Ham2KApps) for videos and live streams
- [Bluesky](https://bsky.app/profile/ham2k.com) for news and updates
- [Instagram](https://www.instagram.com/ham2kapps/) for photos

## Reporting a problem

Ham2K Power Logger is in beta, and reports from operators are how it gets better. Before you write one, check that you're up to date: open **Settings**, choose **About** and select **Check for Updates**. The problem may already be fixed.

To give the Ham2K team a report they can act on, say:

1. **What you were doing**, step by step, and in which operation or screen.
2. **What you expected** to happen, and **what happened instead**. Copy the exact words of any message. You'll find notices you've dismissed under **Notices & Messages** in **Settings**, **About**.
3. **Whether it happens every time**, and how to make it happen again.
4. **Your diagnostic information**, described below.

A screenshot helps when the problem is something you can see. If it involves particular contacts, say which ones.

### Diagnostic information

The Logger can gather the facts support usually asks for.

1. Type `DIAGINFO` into the call field of an operation, into **Quick Lookup** on the home screen, or into the command palette, and press <kbd>Enter</kbd>.
2. The **Diagnostic Information** pane opens and shows the report exactly as you'll send it.
3. Select **Copy** and paste the text into your forum post or email. Or select **Send to server** to send it straight to Ham2K, and then mention in your message that you did, and under which callsign.
4. Select **Done** to close the pane.

![The Diagnostic Information pane with a report, and the Copy and Send to server buttons highlighted](./diagnostic-information.png)

The report covers:

- the app: version, edition, build, language, and any experimental features that are on
- the device: operating system, model, memory and free disk space, and the size of the log database
- the log: your operator callsign, how many operations and contacts it holds, and your radio if you've set one up
- cloud sync: whether it's on, your account number, and how much is waiting to upload
- the extensions you've switched on

It leaves out your account's email address, your logins for any service, your location and the name you gave your device. The Logger writes it in English, whatever language the app is set to, so that support can read it.

If you're offline, **Send to server** can't work. Copy the text and send it when you can.

:::tip[The version on its own]
To copy the version details alone, open **Settings**, choose **About** and select the version at the top.
:::

### Sharing app usage data

With **Share app usage data** on, under **Privacy** in **Settings**, the Logger reports crashes and errors to the Ham2K team as they happen. Turn it off and the team can't see them, so what you write in a report is all they have to go on.

## Improving this guide

You'll find this guide, written in Markdown, in a public repository: [github.com/ham2k/docs.ham2k.com](https://github.com/ham2k/docs.ham2k.com). We welcome corrections, new pages and translations.

- **To fix a page**, use the **Edit page** link at the bottom of it. GitHub opens the page's source, and you send your change as a pull request for review.
- **To propose something bigger**, such as a new page, open a pull request in the repository.
- **If you'd rather not use GitHub**, post the correction on the forums.
