---
title: 'Overview'
description: 'What an extension can do, the smallest one, how the pieces fit, and an index of every page.'
sidebar:
  order: 2
---

An extension teaches Ham2K Power Logger something it does not know on its own: an
award program and its references, a contest and its exchange, a callsign
lookup service, a spot source, an export format, a panel on the dashboard, a
front panel for a radio. The app itself knows nothing about any of these. It
calls **hooks**, functions an extension registers, with plain JSON, and reads
plain JSON back.

An extension is a TypeScript project built against `@ham2k/extension-sdk`,
packaged with `@ham2k/extension-tools` into a single `.h2kext` file, and
installed into the app from that file or from the
[extension catalog](https://catalog.ham2k.net). It runs in a sandbox inside
the app: no filesystem, no network beyond the hosts its manifest names, no
access to the app's UI toolkit. Everything it declares about itself lives in
one `manifest.json`, which the app reads before deciding whether to run it and
the catalog reads before deciding where to list it.

## What an extension can do

| Shape | What it registers | Page |
| --- | --- | --- |
| An award program (POTA, SOTA, WWFF…) | references the operator activates and hunts, an offline list of them, logging controls, ADIF fields, a spot feed | [Activities](/extensions/hooks/activities/), [Import & export](/extensions/hooks/import-export/), [Spots](/extensions/hooks/spots/) |
| A contest | the exchange fields, a scorer, a Cabrillo or ADIF export | [Activities](/extensions/hooks/activities/), [Scoring & chasing](/extensions/hooks/scoring/) |
| An award checklist (DXCC, WAS) | what each contact counts toward | [Scoring & chasing](/extensions/hooks/scoring/) |
| A callsign lookup | who a station is, from a service or from local data | [Lookups](/extensions/hooks/lookups/) |
| A spot source or destination | spots in, spots out, the DX cluster | [Spots](/extensions/hooks/spots/) |
| A dashboard panel | a document the app draws, or a scene it keeps live | [Panels](/extensions/hooks/panels/), [Panel scenes](/extensions/hooks/scenes/) |
| An assistant, a coach | what it notices as the operator logs, tunes and types, said on the FYI line, in a notice or on the band | [Assistants](/extensions/hooks/assistants/) |
| An integration | an operation's contacts sent on as they are logged: a log service, an online scoreboard, another program | [Integrations](/extensions/hooks/integrations/) |
| A radio panel | reading and commanding the operator's transceiver | [Radio control](/extensions/hooks/radio/) |
| A command | text the operator types in the call field | [Commands & templates](/extensions/hooks/commands/) |
| A theme | the app's colors, for the operator to pick | [Themes](/extensions/hooks/themes/) |
| An account, a settings panel | credentials in the keychain, preferences in Settings | [Accounts & sync](/extensions/hooks/accounts/), [Settings panels](/extensions/hooks/settings/) |

One extension may be several of these at once. POTA is an activity, a lookup
source, a spot source and destination, an exporter and a settings panel.

Whatever the shape, [Guidelines](/extensions/shipping/guidelines/) says what operators expect
of it: the dupe checks, alerts, prefilled fields, suggestions and files an
activity or a contest offers, and how a panel looks at home in the app.

## What you could build

The app ships with none of these. Each is an extension away:

- **Your region's award program**: lighthouses along a coast, castles,
  islands of a lake, the trails of a state. A reference list as a
  `dataFile`, the `referenceActivity` factory, an activation threshold, the
  program's own submission file, and a spot feed if it has one.
- **Your club's contest or weekly sprint**: its exchange, its dupe rules,
  its multipliers, its Cabrillo, and a call history file so the regulars'
  names and numbers are filled in before they finish sending them.
- **A state event scored over another program's references**: parks within
  a state, counted the way the event counts them.
- **An award checklist**: counties, grid fields, prefixes, provinces,
  members of a club, worked and confirmed, marked on the spots that would
  add to it.
- **A membership lookup**: a club's roster or numbers, from a published
  list or a service, answering as the operator types the call.
- **A spot source**: a program's spotting site, a chat channel, a feed the
  app does not read, and posting back to it.
- **A dashboard panel**: a contest clock with off-time remaining, the
  multipliers still needed, beam heading and distance to the station being
  typed, a gray line, a rate goal, the band plan for the operator's
  license.
- **A command**: anything the operator can ask for by typing in the call
  field.
- **An export**: a sponsor's own file format, an award application, a QSL
  service's upload.

## The smallest extension

```ts
import { defineExtension } from "@ham2k/extension-sdk"
import type { PanelHook } from "@ham2k/extension-sdk"

import manifest from "../manifest.json"

const HelloPanel: PanelHook = {
  async getPanels() {
    return [{ key: "hello", title: "Hello World", icon: "hand-wave-outline" }]
  },
  async render() {
    return { kind: "markdown", content: "# Hello, World!" }
  },
}

defineExtension({
  ...manifest,
  onActivation({ registerHook }) {
    registerHook("panel", { key: manifest.key, hook: HelloPanel })
  },
})
```

The manifest is spread into `defineExtension` rather than retyped: the packer
reads the file, and the app reads the definition, and the two must agree.

## How the pieces fit

1. **You write** a `manifest.json` and a `src/index.ts` that calls
   `defineExtension`. [Getting started](/extensions/basics/getting-started/) walks through it.
2. **The build** compiles your source into one `build/index.js`, rewriting
   the libraries the app already carries into lookups on the app's copy.
3. **The packer** checks the manifest and the bundle and writes a `.h2kext`,
   a zip of the two plus optional assets. [Packaging](/extensions/shipping/packaging/).
4. **The app** installs it, shows the operator what it asks for, and evaluates
   the bundle inside its sandbox alongside every other extension.
5. **At run time** the app calls your hooks and your hooks call the host:
   `host.fetch`, `host.kvSet`, `host.showForm` and the rest.
   [How extensions run](/extensions/basics/concepts/), [The host API](/extensions/basics/host/).
6. **The catalog** is how other operators find it. [Publishing](/extensions/shipping/publishing/).

## Reading path

Read in this order the first time:

1. [Getting started](/extensions/basics/getting-started/): an empty directory to a bundle
   installed in your own app.
2. [How extensions run](/extensions/basics/concepts/): the sandbox, activation, hooks, the
   host, budgets, API levels. The mental model the rest assumes.
3. [The manifest](/extensions/basics/manifest/): every field, and what the packer refuses.
4. [The host API](/extensions/basics/host/): every call an extension can make, and what each
   hook is handed in its context.
5. [How hooks work](/extensions/hooks/how-hooks-work/), then the reference page for the shape you
   are building.
6. [Guidelines](/extensions/shipping/guidelines/) for that shape: what operators expect it to
   do, and the checklist to build against.
7. [Packaging](/extensions/shipping/packaging/) and [Publishing](/extensions/shipping/publishing/).

No Node on the machine, or an extension small enough not to want a build?
[An extension without a build](/extensions/basics/plain-scripts/) is two files written by hand.

Writing with a coding agent? Put [AGENTS.md](/extensions/tools/agents/) in your project. It
is the same material, condensed for an agent that reads it before touching
anything.

## Every page

| Page | What it covers |
| --- | --- |
| [Getting started](/extensions/basics/getting-started/) | Setup, the project layout, build, pack, install, the dev server |
| [An extension without a build](/extensions/basics/plain-scripts/) | Two hand-written files and no Node: linking the folder in Developer settings, what a plain `index.js` can import, how the app runs it, exporting the `.h2kext` |
| [How extensions run](/extensions/basics/concepts/) | Sandbox, bundles, activation, hooks, host calls, storage, budgets, API levels |
| [The manifest](/extensions/basics/manifest/) | Every manifest field; grants; relevance; settings placement; the packer's rules |
| [The host API](/extensions/basics/host/) | Every `host.*` call, the hook context, the in-runtime `hooks.*` calls, the budgets |
| [Trust and isolation](/extensions/basics/trust/) | What the app assumes about an extension by where it came from, who a call is from, what one extension is kept from |
| [Text and locale](/extensions/basics/localization/) | Translating your strings, numbers and dates, what the engine lacks |
| [How hooks work](/extensions/hooks/how-hooks-work/) | Registration, keys and priority, invocation shapes, isolation, the category list |
| [Lookups](/extensions/hooks/lookups/) | `lookup`, `recentContextLookup`, and how answers merge |
| [Spots](/extensions/hooks/spots/) | `spots`, `cluster`, `bandAnnotations` |
| [Activities](/extensions/hooks/activities/) | `activity`, `ref:<type>`, `dataFile`, the `referenceActivity` factory |
| [Import & export](/extensions/hooks/import-export/) | `export`, `adifFields`, `adifImport`, `import`, `transfer` |
| [Scoring & chasing](/extensions/hooks/scoring/) | `scoring`, `chasing` |
| [Commands & templates](/extensions/hooks/commands/) | `command`, `template` |
| [Panels](/extensions/hooks/panels/) | `panel`: documents, triggers, config, previews, budgets |
| [Panel scenes](/extensions/hooks/scenes/) | Scenes: layers, bindings, controls, layout, spectrum, radio values |
| [Assistants](/extensions/hooks/assistants/) | `assistant`: watching every open operation, triggers, pacing |
| [Integrations](/extensions/hooks/integrations/) | `integration`: an operation's changes sent outside the app, switched on per operation |
| [Radio control](/extensions/hooks/radio/) | Reading, setting, keying and commanding radios |
| [Accounts & sync](/extensions/hooks/accounts/) | `account`, `syncTransport` |
| [Settings panels](/extensions/hooks/settings/) | `settingsPanel`, placement, field types, reading and writing settings |
| [Forms](/extensions/hooks/forms/) | The form schema shared by dialogs and settings |
| [Templates](/extensions/hooks/templates/) | Liquid templates, their vocabulary and filters |
| [Themes](/extensions/hooks/themes/) | `themes`: theme documents, color values, tokens |
| [Guidelines](/extensions/shipping/guidelines/) | What operators expect of every extension, and of an activity, a contest, an award checklist and a dashboard panel |
| [Packaging](/extensions/shipping/packaging/) | The `.h2kext` format, building, keys, the packer, API levels |
| [Publishing](/extensions/shipping/publishing/) | The catalog: tokens, channels, review, screenshots, what the app does after |
| [AGENTS.md](/extensions/tools/agents/) | A file to put in your project for the agent writing your extension |
| [Working in the Ham2K Power Logger repository](/extensions/tools/in-repo/) | For contributors to the app itself: the dev server, `halo-ext`, the test harness |

## Examples

Nine worked samples ship inside `@ham2k/extension-sdk`, under `samples/`
once it is installed, and in the repository under
[`extensions/samples`](https://github.com/ham2k/halo/tree/main/extensions/samples): the smallest panel, a
lookup behind an account, an award program, a contest, a chasing program, an
HTML panel, every scene control, an assistant and an integration. Each builds, each packs,
and the header comment in each `src/index.ts` says what it leaves out.

Every extension Ham2K publishes lives in
[ham2k/extensions](https://github.com/ham2k/extensions), MIT-licensed and
built the same way yours is. When the reference leaves you unsure what a
hook's answer should look like, find the extension closest to yours and read
it.

## Versions

The extension API is a number. Each level adds calls, hook methods or
manifest fields, and a bundle declares in its manifest the lowest level that
has what it uses, so every app that can run it is offered it. The SDK and the
tools follow the same numbering: SDK 1.36 describes API 36 and exports it as
`API_VERSION`. [Packaging](/extensions/shipping/packaging/#api-levels) lists what each level
added.

The docs shipped inside the SDK describe the version installed beside them.
The pages on this site describe the version named in
[What’s new](/extensions/whats-new/).
