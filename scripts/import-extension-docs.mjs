// Imports the extension authors' documentation into the Extensions manual.
//
//   node scripts/import-extension-docs.mjs <halo checkout> <tag or commit>
//
// The pages are written in the app's repository (github.com/ham2k/halo), under
// `docs/extensions/`. This reads them as they were at a release, from git, and
// writes each one into `src/content/docs/extensions/<section>/` with Starlight
// frontmatter in place of its `#` title and its links pointed at this site.
//
// It replaces every page it lists and removes nothing else: the introduction
// and What's new are written here, by hand. Run `npm run build` afterwards: the
// link checker reports any anchor that no longer names a heading.

import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, posix } from 'node:path';

const OUT = 'src/content/docs/extensions';
const SOURCE = 'docs/extensions';

// Files outside `docs/extensions/` are linked on `main`, not at the release:
// the public repository's history is rewritten when it is published, so a
// commit can stop resolving while `main` always does.
const REPO = 'https://github.com/ham2k/halo';

// Our sections and order. `from` is the source file, `page` our file name where
// it differs. Order 1 of the basics is `intro`, which is written here.
const SECTIONS = {
  basics: [
    { from: 'README', page: 'overview', title: 'Overview', description: 'What an extension can do, the smallest one, how the pieces fit, and an index of every page.' },
    { from: 'getting-started', title: 'Getting started' },
    { from: 'plain-scripts', title: 'An extension without a build' },
    { from: 'concepts', title: 'How extensions run' },
    { from: 'manifest', title: 'The manifest' },
    { from: 'host', title: 'The host API' },
    { from: 'trust', title: 'Trust and isolation' },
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
    { from: 'themes', title: 'Themes' },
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

// Wording this site changes, by source file. Each one must still be found: a
// miss means the source was reworded, and the change needs another look.
const REWORDED = {
  README: [
    [
      /The copy on \[catalog\.ham2k\.net\]\(https:\/\/catalog\.ham2k\.net\/docs\) describes\nthe latest\./,
      'The pages on this site describe the version named in\n[What’s new](/extensions/whats-new/).',
    ],
  ],
  activities: [[/A KI2D 79 ENY/g, 'A KI2D 20 ENY']],
  commands: [[/⌘K palette/g, 'command palette']],
  // GitHub counts the page's own title among its headings; here it isn't one.
  hooks: [[/themes\.md#themes-1/g, 'themes.md#themes']],
  scoring: [[/\(⌘↑ and ⌘↓\)/g, '(<kbd>Cmd/Ctrl-↑</kbd> and <kbd>Cmd/Ctrl-↓</kbd>)']],
};

const [checkout, ref] = process.argv.slice(2);
if (!checkout || !ref) {
  console.error('usage: node scripts/import-extension-docs.mjs <halo checkout> <tag or commit>');
  process.exit(1);
}

const git = (...args) => execFileSync('git', ['-C', checkout, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });

const pages = Object.entries(SECTIONS).flatMap(([section, list]) =>
  list.map((entry, index) => ({
    ...entry,
    section,
    page: entry.page ?? entry.from,
    order: index + (section === 'basics' ? 2 : 1),
  })),
);
const urlOf = Object.fromEntries(pages.map((p) => [`${p.from}.md`, `/extensions/${p.section}/${p.page}/`]));

const listed = git('ls-tree', '--name-only', ref, `${SOURCE}/`)
  .split('\n')
  .filter((path) => path.endsWith('.md'))
  .map((path) => posix.basename(path));
const missing = listed.filter((file) => !urlOf[file]);
if (missing.length) {
  console.error(`pages with no place in SECTIONS: ${missing.join(', ')}`);
  process.exit(1);
}

const sources = Object.fromEntries(
  pages.map(({ from }) => {
    let text = git('show', `${ref}:${SOURCE}/${from}.md`);
    for (const [pattern, replacement] of REWORDED[from] ?? []) {
      const reworded = text.replace(pattern, replacement);
      if (reworded === text) throw new Error(`${from}.md no longer says ${pattern}`);
      text = reworded;
    }
    return [from, text];
  }),
);

// The overview's "Every page" table is one line per page saying what it
// covers: the description of every page that does not carry its own above.
const covers = {};
for (const row of sources.README.matchAll(/^\| \[[^\]]+\]\(([a-z-]+)\.md\) \| (.+?) \|$/gm)) {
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

/** Where a relative link in the source leads on this site, or on GitHub. */
function resolve(target) {
  const [path, fragment] = target.split('#');
  const anchor = fragment ? `#${fragment}` : '';
  if (!path) return target;
  const url = urlOf[path.replace(/^\.\//, '')];
  if (url) return url + anchor;
  const file = posix.join(SOURCE, path);
  // `git cat-file` fails, and stops the import, when there is no such file.
  const kind = git('cat-file', '-t', `${ref}:${file}`).trim();
  return `${REPO}/${kind}/main/${file}${anchor}`;
}

// Absolute links, and ones already pointed at this site, stay as they are.
const rewriteLinks = (line) =>
  line.replace(/\]\((?!https?:|mailto:|data:|\/)([^)\s]+)\)/g, (_, target) => `](${resolve(target)})`);

const yaml = (text) => `'${text.replace(/'/g, "''")}'`;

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

console.log(`imported ${pages.length} pages from ${ref}`);
