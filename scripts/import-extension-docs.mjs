// Imports the extension authors' documentation into the Extensions manual.
//
//   node scripts/import-extension-docs.mjs <catalog.ham2k.net checkout>
//
// The pages are written in the Ham2K Logger repository and published, at a
// pinned commit, on catalog.ham2k.net. This reads the catalog's published copy
// (`src/docs/*.md`, already link-rewritten for that site) and writes each page
// into `src/content/docs/extensions/<section>/`, with Starlight frontmatter in
// place of its `#` title and its links pointed at this site.
//
// It replaces every page it lists and removes nothing else, so a page written
// by hand beside them survives. Run `npm run build` afterwards: the link
// checker reports any anchor that no longer names a heading.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = 'src/content/docs/extensions';
const CATALOG = 'https://catalog.ham2k.net';

// Section and order follow the catalog's own navigation. `from` is the
// catalog's file, `page` our file name where it differs.
const SECTIONS = {
  basics: [
    { from: 'intro', title: 'Build your own extension', description: 'What an extension is, what you could build, and the path from an empty folder to the catalog.' },
    { from: 'overview', title: 'Overview', description: 'What an extension can do, the smallest one, how the pieces fit, and an index of every page.' },
    { from: 'getting-started', title: 'Getting started' },
    { from: 'concepts', title: 'How extensions run' },
    { from: 'manifest', title: 'The manifest' },
    { from: 'host', title: 'The host API' },
    { from: 'localization', title: 'Text and locale' },
  ],
  hooks: [
    { from: 'hooks', page: 'how-hooks-work', title: 'How hooks work' },
    { from: 'lookups', title: 'Lookups' },
    { from: 'spots', title: 'Spots' },
    { from: 'activities', title: 'Activities' },
    { from: 'import-export', title: 'Import & export' },
    { from: 'scoring', title: 'Scoring & chasing' },
    { from: 'commands', title: 'Commands & templates' },
    { from: 'panels', title: 'Panels' },
    { from: 'scenes', title: 'Panel scenes' },
    { from: 'assistants', title: 'Assistants' },
    { from: 'integrations', title: 'Integrations' },
    { from: 'radio', title: 'Radio control' },
    { from: 'accounts', title: 'Accounts & sync' },
    { from: 'settings', title: 'Settings panels' },
    { from: 'forms', title: 'Forms' },
    { from: 'templates', title: 'Templates' },
  ],
  shipping: [
    { from: 'guidelines', title: 'Guidelines' },
    { from: 'packaging', title: 'Packaging' },
    { from: 'publishing', title: 'Publishing' },
  ],
  tools: [
    { from: 'agents', title: 'AGENTS.md for your project' },
    { from: 'in-repo', title: 'Working in the Ham2K Logger repository' },
  ],
};

const catalogDir = process.argv[2];
if (!catalogDir) {
  console.error('usage: node scripts/import-extension-docs.mjs <catalog.ham2k.net checkout>');
  process.exit(1);
}

const pages = Object.entries(SECTIONS).flatMap(([section, list]) =>
  list.map((entry, index) => ({ ...entry, section, page: entry.page ?? entry.from, order: index + 1 })),
);
const urlOf = Object.fromEntries(pages.map((p) => [p.from, `/extensions/${p.section}/${p.page}/`]));

const sources = Object.fromEntries(
  await Promise.all(pages.map(async (p) => [p.from, await readFile(join(catalogDir, 'src/docs', `${p.from}.md`), 'utf8')])),
);

// The overview's "Every page" table is one line per page saying what it
// covers: the description of every page that does not carry its own above.
const covers = {};
for (const row of sources.overview.matchAll(/^\| \[[^\]]+\]\(\/docs\/([a-z-]+)\) \| (.+?) \|$/gm)) {
  covers[row[1]] ??= row[2];
}

/** Applies `fn` to the lines outside fenced code blocks. */
function outsideFences(markdown, fn) {
  let fence = null;
  return markdown
    .split('\n')
    .map((line) => {
      const mark = /^\s*(```+|~~~+)/.exec(line)?.[1];
      if (mark && fence === null) fence = mark[0];
      else if (mark && mark[0] === fence) fence = null;
      else if (fence === null) return fn(line);
      return line;
    })
    .join('\n');
}

// The docs write "Ham2K Logger" for the app; this site uses its full name. The
// quoted form is left alone: it is the value the app reports (`ctx.appName`).
const fullName = (text) => text.replace(/(?<!")Ham2K Logger\b/g, 'Ham2K Power Logger');

const unknown = new Set();
function rewriteLinks(line) {
  return line.replace(/\]\((\/[^)\s]*)\)/g, (whole, target) => {
    const [path, fragment] = target.split('#');
    const doc = /^\/docs(?:\/([a-z-]+))?$/.exec(path);
    if (!doc) return `](${CATALOG}${target})`; // another page of the catalog site
    const url = urlOf[doc[1] ?? 'intro'];
    if (!url) {
      unknown.add(target);
      return whole;
    }
    return `](${url}${fragment ? `#${fragment}` : ''})`;
  });
}

const yaml = (text) => `'${text.replace(/'/g, "''")}'`;

let ref = 'unknown';
try {
  ref = JSON.parse(await readFile(join(catalogDir, 'docs.lock.json'), 'utf8')).ref;
} catch {
  // A catalog checkout without a lock still imports; it just cannot say from where.
}

for (const p of pages) {
  const description = p.description ?? covers[p.from];
  if (!description) throw new Error(`${p.from}: no description, and the overview's table does not list it`);
  const body = sources[p.from].replace(/^# .*\n+/, '');
  const text = [
    '---',
    `title: ${yaml(fullName(p.title))}`,
    `description: ${yaml(fullName(description.replace(/`/g, '')))}`,
    'sidebar:',
    `  order: ${p.order}`,
    '---',
    '',
    outsideFences(body, (line) => fullName(rewriteLinks(line))).trimEnd(),
    '',
  ].join('\n');
  await mkdir(join(OUT, p.section), { recursive: true });
  await writeFile(join(OUT, p.section, `${p.page}.md`), text);
}

if (unknown.size) {
  console.error(`links to pages this import does not know: ${[...unknown].join(', ')}`);
  process.exit(1);
}
console.log(`imported ${pages.length} pages from the catalog's copy of ham2k/halo@${ref}`);
