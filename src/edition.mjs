// The site is published twice: `main` describes the Official Release of the apps, at
// docs.ham2k.com, and `next` describes the Next Edition, at next-docs.ham2k.com. Both
// branches have this same code, and it finds out here which one it's building, so
// merging one branch into the other never has to change it. Cloudflare Pages sets
// CF_PAGES_BRANCH; to try the other edition at hand, set DOCS_EDITION=next.
export const isNext = (process.env.DOCS_EDITION ?? process.env.CF_PAGES_BRANCH) === 'next';

export const officialSite = 'https://docs.ham2k.com';
export const nextSite = 'https://next-docs.ham2k.com';

export const site = isNext ? nextSite : officialSite;
export const branch = isNext ? 'next' : 'main';

/** The notice at the top of every page of the Next docs, by language. */
export const nextNotice = {
  en: (url) =>
    `These docs describe the <strong>Next Edition</strong>, a preview of the next release. <a href="${url}">See the docs for the Official Release</a>.`,
  es: (url) =>
    `Estos documentos describen la <strong>Next Edition</strong>, un adelanto de la próxima versión. <a href="${url}">Ver los de la Official Release</a>.`,
};
