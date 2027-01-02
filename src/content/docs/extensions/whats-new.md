---
title: What’s new
description: The latest changes to the Ham2K extensions documentation, by date and extension API version.
---

These are the changes to these docs that are worth knowing about, newest first. When one came with a new version of the extension API, a label under the date says which.

## December 30, 2026

<p class="release">Extension API 36</p>

The extension docs are now here, beside the Logger's guide, and you can search them all together. They cover version 36 of the extension API, the one in the December ’26 release, which is the Next Edition for now. The November ’26 release has version 33. The docs on the catalog site stop at version 33, so if you've read those, this is what's new:

- **Themes.** An extension can offer color themes for the whole app. See [Themes](/extensions/hooks/themes/).
- **Extensions without a build.** Two files written by hand, with no Node on the machine. See [An extension without a build](/extensions/basics/plain-scripts/).
- **Trust between extensions**: what the app assumes about an extension, and what it keeps one from doing to another. See [Trust and isolation](/extensions/basics/trust/).
- **Contacts logged by an extension**, once the operator allows it, with `host.logQso`. See [The host API](/extensions/basics/host/).
- **More of the radio**: split, RIT and XIT, and muting its audio. See [Radio control](/extensions/hooks/radio/).
- **Panels that carry an integration's settings**, and panels opened over the view in front. See [Panels](/extensions/hooks/panels/).

[API levels](/extensions/shipping/packaging/#api-levels) lists everything versions 34, 35 and 36 added.

**Writing your first extension?** Start with [the introduction](/extensions/basics/intro/).
