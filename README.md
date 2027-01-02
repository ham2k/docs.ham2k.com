# docs.ham2k.com

The documentation site for Ham2K apps. It is a library of **manuals**, each with
its own cover page, sections and sidebar, written in Markdown and built into a
static site with [Astro Starlight](https://starlight.astro.build).

To fix or add to a page, see [CONTRIBUTING.md](CONTRIBUTING.md). This file is
about the site itself.

## Running it

You need Node 24 (`mise install` picks it up from `mise.toml`).

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit
```

Search does not work in `dev`: the index is made by the build. To try it, and to
see exactly what will be published:

```sh
npm run build      # into dist/; fails on a broken internal link
npm run preview    # serves dist/
```

`npm run check` type-checks the config and components and validates every
page's frontmatter.

## How it is published

The site is published twice, from two branches:

| Branch | Address | Describes |
| --- | --- | --- |
| `main` | [docs.ham2k.com](https://docs.ham2k.com) | the Official Release, updated once a month |
| `next` | [next-docs.ham2k.com](https://next-docs.ham2k.com) | the Next Edition |

- **Corrections to what's already published** go to `main`, and then `main` is merged
  into `next`.
- **Changes that come with a Next release** go to `next`. Once it describes a release,
  tag it with the build's number, as in `next-204`.
- **When an Official Release comes out**, merge the tag of the Next build it was made
  from into `main`.

`src/edition.mjs` has what differs between the two: the address, the notice at the top
of each page, and a tag that asks search engines to leave the Next docs out. Run
`DOCS_EDITION=next npm run build` to see them.

Cloudflare Pages builds and publishes every push to either branch, and gives every other
branch and pull request a preview of its own. The project is `docs-ham2k-com` in the Ham2K account. It
runs the same check and build as above, after fetching the full git history, which the
"Last updated" dates come from. If either fails, the site stays as it was.

## How it is laid out

```
src/
  manuals.mjs              the list of manuals: ids, titles, sections
  edition.mjs              what differs between the Official and the Next docs
  content/docs/
    index.mdx              the library page
    logger/                one folder per manual, named by its id
      index.md             the manual's cover page
      whats-new.md         its changes, by date and app release
      getting-started/     one folder per section
        introduction.md    a page
    es/                    a translation: the same tree, one language down
      logger/index.md
  components/
    ManualList.astro       the manuals on the library page
    Hero.astro             the top of the library page and of each cover
    Sidebar.astro          the sidebar, with the manual dropdown at the top
    ManualPicker.astro     the dropdown that switches manuals
    MobileTableOfContents.astro
                           the bar of dropdowns under the header on narrow screens
    MobileMenuFooter.astro the links and settings in the menu on phones
    SiteTitle.astro        the logo and title in the header bar
  route-data.ts            the notice on the Next docs; keeps What's new
                           out of the Previous and Next links
  styles/ham2k.css         Ham2K's colors, fonts and header bar
  assets/                  images shared between pages
public/                    files served as they are (favicons)
astro.config.mjs           site settings, languages, plugins
```

English pages are at the root (`/logger/…`) and each other language under its
code (`/es/logger/…`). A page that has not been translated is served in English,
with a notice, at the translated address.

## Adding a manual

1. Add an entry to `src/manuals.mjs`: an `id`, an icon, a title and description,
   and its sections. The sidebar and the library page's card both come from it.
2. Create `src/content/docs/<id>/index.md` as its cover and `whats-new.md` beside it
   (copy existing ones), and a folder for each section with at least one page in it.

To add a section to a manual, add it to that manual's `sections` and create the
folder. Pages inside a section need no registration.

## Updating the extension docs

Most of the Extensions manual is written in the app's repository,
[ham2k/halo](https://github.com/ham2k/halo), in `docs/extensions`. After a release,
import it from a checkout of that repository, naming the release's tag:

```sh
node scripts/import-extension-docs.mjs ../halo next-v26.12.0+204
```

The script replaces every page but the introduction, What's new and the cover, which
are written here. It stops when the app has a page that isn't in its list of sections,
or when one of the wording changes it makes no longer applies. Then add what the new
API versions bring to `src/content/docs/extensions/whats-new.md`.

## Adding a language

1. Add it to `locales` in `astro.config.mjs`.
2. Add its titles to `src/manuals.mjs`, next to `en` and `es`.
3. Create `src/content/docs/<code>/` and translate pages into it, keeping the
   English file names and folders.

Starlight's own interface text (search, "Edit page", and so on) already comes
in most languages. The few phrases we word our own way are in
`src/content/i18n/<code>.json`.

## License

The documentation and the code of this site are available under the
[Apache License 2.0](LICENSE).
