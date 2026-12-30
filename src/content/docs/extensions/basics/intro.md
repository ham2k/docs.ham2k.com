---
title: 'Build your own extension'
description: 'What an extension is, what you could build, and the path from an empty folder to the catalog.'
sidebar:
  order: 1
---

An extension is a TypeScript module that teaches Ham2K Power Logger something it does
not know on its own: an award program and its references, a contest and its
exchange, a callsign lookup service, a spot source, an export format, a panel,
a front panel for a radio. It runs in a sandbox inside the app, with no
filesystem and no network beyond the hosts its manifest names, and talks to
the app through **hooks**: functions the app calls with plain JSON and reads
plain JSON back from. Everything it declares about itself lives in one
`manifest.json`, which the app reads before deciding whether to run it and
this catalog reads before deciding where to list it.

The documentation is written for someone with the SDK from npm and the coding
agent working beside them, and ships inside the SDK package as well as here.

## What you could build

The app knows nothing about any program, contest or panel until an extension
teaches it, so the list of what it can do is the list of what has been written.
Some of what has not:

- **Your region's award program**: lighthouses along a coast, castles,
  islands of a lake, the trails of a state, with its reference list, its
  activation rules, its submission file and its spots.
- **Your club's contest or weekly sprint**: its exchange, dupe rules,
  multipliers and Cabrillo, and a call history file that fills in the
  regulars before they finish sending.
- **An award checklist**: counties, grid fields, prefixes, a club's members,
  worked and confirmed, marked on the spots that would add to it.
- **A lookup or a spot source**: a club roster, a program's spotting site,
  a chat channel.
- **A dashboard panel**: a contest clock with off-time remaining, the
  multipliers still needed, beam heading to the station being typed, a gray
  line, a rate goal.

Whatever you build, **[Guidelines](/extensions/shipping/guidelines/)** lists what operators
expect of it: dupe checks and alerts by the program's rules, prefilled
exchanges and references, suggestions ranked by date or distance, setup forms
that ask what the Cabrillo categories and the spotting rules need, exports
that carry only what the sponsor reads, and panels that take their colors
from the app and offer their own.

## The path

1. **[Getting started](/extensions/basics/getting-started/)**: Node 20 or later, one
   command to scaffold a project named after your callsign, then build, pack
   and install the result in your own copy of the app. Every command is
   spelled out.
2. **[How extensions run](/extensions/basics/concepts/)**: the sandbox, activation, hooks,
   the host, where an extension keeps things, the budgets, the API levels.
   The mental model the reference assumes.
3. **[The manifest](/extensions/basics/manifest/)**, **[the host API](/extensions/basics/host/)** and
   **[how hooks work](/extensions/hooks/how-hooks-work/)**, then the reference page for the shape
   you are building, under *Hook reference* in the navigation.
4. **[Guidelines](/extensions/shipping/guidelines/)**: what operators expect of an activity,
   a contest or a panel — the checklist to build against.
5. **[Packaging](/extensions/shipping/packaging/)**: the `.h2kext` bundle, the build, keys,
   what the packer refuses, and what each API level added.
6. **[Publishing](/extensions/shipping/publishing/)**: a grant for your callsign prefix and
   an API token from [Publish](https://catalog.ham2k.net/publish), then `h2kext-publish`; channels,
   review, screenshots, and what the app does with a release afterwards.

Writing with a coding agent? Put **[AGENTS.md](/extensions/tools/agents/)** in your
project. It is the same material, condensed for an agent that reads it before
touching anything; the scaffold writes a pointer to the copy inside the SDK.

## Examples

Every extension Ham2K publishes here lives in
[ham2k/extensions](https://github.com/ham2k/extensions), MIT-licensed: 109 of
them, each its own small workspace — a `manifest.json`, a `src/`, a
`build.mjs` — built with the same `@ham2k/extension-sdk` and
`@ham2k/extension-tools` you install, and published with `h2kext-publish`
like any other. When the reference leaves you unsure what a hook's answer
should look like, find the extension closest to yours and read it.

Smaller still are the eight worked samples that ship inside
`@ham2k/extension-sdk`, in `node_modules/@ham2k/extension-sdk/samples/` once
you have installed it, and in
[halo's `extensions/samples`](https://github.com/ham2k/halo/tree/main/extensions/samples):
`k2hrc-hello-world`, the smallest possible extension, a panel that says hello;
`k2hrc-hamqth`, a callsign lookup behind a free account; `k2hrc-llota`, an
award program's references and activation scoring; `k2hrc-cqww`, a
contest's points and multipliers; `k2hrc-dxcc`, a chasing program;
`k2hrc-radio`, a big frequency readout across the room; `k2hrc-panel-scenes`,
every [panel scene](/extensions/hooks/scenes/) control; and `k2hrc-panafall`, a radio's
panadapter and waterfall.

### Where to start

| To write… | Start with | Then look at |
|---|---|---|
| An award program with references, spots and an ADIF export | [`ham2k-wwbota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-wwbota) | [`ham2k-hota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-hota) for an operator's own API key, entered as an `account`; [`ham2k-pota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-pota) for everything at once |
| A contest | [`ham2k-simple-contest`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-simple-contest), one free-form exchange | [`ki2d-ssb-sprint`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ki2d-ssb-sprint), a whole contest, with a call history file; [`ham2k-cqww`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-cqww) |
| An event scored over another program's refs | [`ham2k-wispota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-wispota), Wisconsin's parks over POTA | the other state-park events below |
| An award checklist | [`ham2k-was`](https://github.com/ham2k/extensions/tree/main/extensions/awards/ham2k-was) | [`ham2k-dxcc`](https://github.com/ham2k/extensions/tree/main/extensions/awards/ham2k-dxcc) |
| A callsign lookup | [`ham2k-lookup`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-lookup), about a hundred lines | [`ham2k-qrz`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-qrz), behind a login |
| A spot source | [`ham2k-parksnpeaks`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ham2k-parksnpeaks), a feed in and spots out | [`ki2d-discord-spotting`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ki2d-discord-spotting), posting only, with its own settings panel |
| A dashboard panel | [`ki2d-weather-panel`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-weather-panel) | [`ki2d-rate-chart`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-rate-chart), [`ki2d-band-map`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-band-map) |
| A command for the call field | [`ham2k-satellites`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-satellites) | [`ham2k-call-notes`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-call-notes) |

The `ki2d-` extensions carry a callsign prefix rather than `ham2k-`, exactly
as yours will.

### All of them

**Activities** — references to activate and chase:
[`ham2k-bca`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-bca),
[`ham2k-blha`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-blha),
[`ham2k-eca`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-eca),
[`ham2k-ela`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-ela),
[`ham2k-gma`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-gma),
[`ham2k-mota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-mota),
[`ham2k-tota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-tota) and
[`ham2k-wca`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-wca), which share
[`@ham2k/lib-gma-spots`](https://github.com/ham2k/extensions/tree/main/packages/lib-gma-spots) to post to cqgma.org;
[`ham2k-hota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-hota),
[`ham2k-llota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-llota),
[`ham2k-pota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-pota),
[`ham2k-ppota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-ppota),
[`ham2k-sota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-sota),
[`ham2k-wwbota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-wwbota),
[`ham2k-wwff`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-wwff) and
[`ham2k-zlota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-zlota), each with its own spot feed;
[`ham2k-pga`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-pga) and
[`ham2k-siota`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-siota), with none;
[`ham2k-satellites`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-satellites); and
[`ham2k-custom`](https://github.com/ham2k/extensions/tree/main/extensions/activities/ham2k-custom), for a program nobody has written yet.

**Contests** —
[`ham2k-arrl-dx`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-arrl-dx),
[`ham2k-arrl-ss`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-arrl-ss),
[`ham2k-arrl-vhf-tests`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-arrl-vhf-tests),
[`ham2k-cqwpx`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-cqwpx),
[`ham2k-cqww`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-cqww),
[`ham2k-cwt`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-cwt),
[`ham2k-fd`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-fd),
[`ham2k-iaru-hf`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-iaru-hf),
[`ham2k-naqp`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-naqp),
[`ham2k-nrrl-nfd`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-nrrl-nfd),
[`ham2k-r1-fd`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-r1-fd),
[`ham2k-r1-vhf-tests`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-r1-vhf-tests),
[`ham2k-rsgb-vhf-tests`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-rsgb-vhf-tests),
[`ham2k-simple-contest`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-simple-contest),
[`ham2k-wfd`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-wfd) and
[`ki2d-ssb-sprint`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ki2d-ssb-sprint).
Most share [`@ham2k/lib-contest-rules`](https://github.com/ham2k/extensions/tree/main/packages/lib-contest-rules),
what a contest's rules allow of spotting assistance and self-spotting, and
[`@ham2k/lib-contest-exchange`](https://github.com/ham2k/extensions/tree/main/packages/lib-contest-exchange),
the received exchange guessed at save time.

**State-park events** —
[`ham2k-flspota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-flspota),
[`ham2k-gaspota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-gaspota),
[`ham2k-ohspota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-ohspota),
[`ham2k-txspota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-txspota) and
[`ham2k-wispota`](https://github.com/ham2k/extensions/tree/main/extensions/contests/ham2k-wispota),
scored over POTA's parks, each written from its own sponsor's rules and
sharing no code.

**QSO parties** — 49 of them, one extension per event (`ham2k-7qp`,
`ham2k-acqp` through `ham2k-wvqp`), each about fifty lines around
[`@ham2k/lib-qso-party`](https://github.com/ham2k/extensions/tree/main/packages/lib-qso-party),
the shared engine, and its party's rules from
[`@ham2k/qso-parties`](https://github.com/ham2k/extensions/tree/main/packages/qso-parties).
A family of near-identical events can be one library and many small
extensions; [the generator](https://github.com/ham2k/extensions/blob/main/scripts/generate-event-extensions.mjs)
shows how.

**Awards** —
[`ham2k-dxcc`](https://github.com/ham2k/extensions/tree/main/extensions/awards/ham2k-dxcc) and
[`ham2k-was`](https://github.com/ham2k/extensions/tree/main/extensions/awards/ham2k-was),
checklists of what the log has worked, confirmed and had credited.

**Lookups** —
[`ham2k-lookup`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-lookup),
[`ham2k-qrz`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-qrz),
[`ham2k-call-history`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-call-history), from the operator's own log,
[`ham2k-call-notes`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-call-notes), from shared notes files, and
[`ham2k-spot-history`](https://github.com/ham2k/extensions/tree/main/extensions/lookups/ham2k-spot-history), references from recent spots.

**Spots** —
[`ham2k-cluster-spots`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ham2k-cluster-spots), the DX cluster both ways,
[`ham2k-parksnpeaks`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ham2k-parksnpeaks),
[`ki2d-hamalert`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ki2d-hamalert),
[`ki2d-qso-party-spots`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ki2d-qso-party-spots),
[`ki2d-aprs-spotting`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ki2d-aprs-spotting), self-spots as an APRS beacon, and
[`ki2d-discord-spotting`](https://github.com/ham2k/extensions/tree/main/extensions/spots/ki2d-discord-spotting).

**Dashboard panels** —
[`ham2k-custom-text`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ham2k-custom-text),
[`ki2d-rate-chart`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-rate-chart),
[`ki2d-band-map`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-band-map), and three panels drawn as
[panel scenes](/extensions/hooks/scenes/),
[`ki2d-weather-panel`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-weather-panel),
[`ki2d-solar-panel`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-solar-panel) and
[`ki2d-radio-panel`](https://github.com/ham2k/extensions/tree/main/extensions/dashboard/ki2d-radio-panel).
[`@ham2k/lib-panel-themes`](https://github.com/ham2k/extensions/tree/main/packages/lib-panel-themes)
is the themes they offer.
