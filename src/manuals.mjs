// The manuals this site publishes. This is the one place a manual is declared:
// the per-manual sidebars (astro.config.mjs) and the library page's cards
// (src/components/ManualList.astro) are both built from it.
//
// A manual's pages live in src/content/docs/<id>/, with its cover page at
// index.md and one folder per section. Pages inside a section folder appear in
// the sidebar on their own, ordered by `sidebar.order` in their frontmatter.
//
// Titles and descriptions are keyed by language; `en` is required and is what
// any language without its own entry shows.

/**
 * @typedef {{ en: string } & Record<string, string>} Localized
 * @typedef {{ id: string, title: Localized }} Section
 * @typedef {{ id: string, icon: string, title: Localized, description: Localized, sections: Section[] }} Manual
 */

/** @type {Manual[]} */
export const manuals = [
  {
    id: 'logger',
    icon: 'open-book',
    title: {
      en: 'Ham2K Logger Users’ Guide',
      es: 'Guía del usuario de Ham2K Logger',
    },
    description: {
      en: 'Install Ham2K Logger, set it up, and learn your way around it.',
      es: 'Instala Ham2K Logger, configúralo y aprende a usarlo.',
    },
    sections: [
      { id: 'getting-started', title: { en: 'Getting Started', es: 'Primeros pasos' } },
      { id: 'guides', title: { en: 'Guides', es: 'Guías' } },
    ],
  },
  {
    id: 'extensions',
    icon: 'puzzle',
    title: {
      en: 'Ham2K Extensions Technical Docs',
      es: 'Documentación técnica de las extensiones de Ham2K',
    },
    description: {
      en: 'Build extensions for Ham2K apps and publish them to the catalog.',
      es: 'Crea extensiones para las aplicaciones de Ham2K y publícalas en el catálogo.',
    },
    sections: [
      { id: 'getting-started', title: { en: 'Getting Started', es: 'Primeros pasos' } },
      { id: 'reference', title: { en: 'Reference', es: 'Referencia' } },
    ],
  },
  {
    id: 'ai-agents',
    icon: 'comment-alt',
    title: {
      en: 'Using AI Agents with Ham2K Apps',
      es: 'Cómo usar agentes de IA con las aplicaciones de Ham2K',
    },
    description: {
      en: 'Connect an AI agent to your Ham2K apps and put it to work.',
      es: 'Conecta un agente de IA a tus aplicaciones de Ham2K y ponlo a trabajar.',
    },
    sections: [
      { id: 'getting-started', title: { en: 'Getting Started', es: 'Primeros pasos' } },
      { id: 'guides', title: { en: 'Guides', es: 'Guías' } },
    ],
  },
];

/**
 * The text for one language, falling back to English.
 * @param {Localized} text
 * @param {string} lang
 */
export function localized(text, lang) {
  return text[lang] ?? text.en;
}
