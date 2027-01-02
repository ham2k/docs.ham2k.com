// The manuals this site publishes. This is the one place a manual is declared:
// the per-manual sidebars (astro.config.mjs) and the library page's list
// (src/components/ManualList.astro) are both built from it.
//
// A manual's pages live in src/content/docs/<id>/, with its cover page at
// index.md and one folder per section. Pages inside a section folder appear in
// the sidebar on their own, ordered by `sidebar.order` in their frontmatter.
//
// The `featured` manual gets the big panel on the library page.
//
// Titles and descriptions are keyed by language; `en` is required and is what
// any language without its own entry shows.

/**
 * @typedef {{ en: string } & Record<string, string>} Localized
 * @typedef {{ id: string, title: Localized }} Section
 * @typedef {{ id: string, icon: string, title: Localized, description: Localized, sections: Section[], featured?: boolean }} Manual
 */

/** @type {Manual[]} */
export const manuals = [
  {
    id: 'logger',
    icon: 'open-book',
    featured: true,
    title: {
      en: 'Ham2K Power Logger Users’ Guide',
      es: 'Guía del usuario de Ham2K Power Logger',
    },
    description: {
      en: 'How to install, use and get the most out of Ham2K Power Logger.',
      es: 'Cómo instalar, usar y aprovechar al máximo Ham2K Power Logger.',
    },
    sections: [
      { id: 'getting-started', title: { en: 'Getting Started', es: 'Primeros pasos' } },
      { id: 'logging', title: { en: 'Logging', es: 'Registro de contactos' } },
      { id: 'activities', title: { en: 'Activities and Contests', es: 'Actividades y concursos' } },
      { id: 'finding-stations', title: { en: 'Lookups, Spots, Maps and More', es: 'Búsquedas, spots, mapas y más' } },
      { id: 'station', title: { en: 'Your Station', es: 'Tu estación' } },
      { id: 'data', title: { en: 'Your Data', es: 'Tus datos' } },
      { id: 'customizing', title: { en: 'Settings and Customizing', es: 'Ajustes y personalización' } },
      { id: 'help', title: { en: 'Help', es: 'Ayuda' } },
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
      en: 'How to build and share extensions for Ham2K Power Logger, with a complete technical reference.',
      es: 'Cómo crear y compartir extensiones para Ham2K Power Logger, con una referencia técnica completa.',
    },
    sections: [
      { id: 'basics', title: { en: 'The Basics', es: 'Conceptos básicos' } },
      { id: 'hooks', title: { en: 'Hook Reference', es: 'Referencia de hooks' } },
      { id: 'shipping', title: { en: 'Building and Shipping', es: 'Preparación y publicación' } },
      { id: 'tools', title: { en: 'Development Tools', es: 'Herramientas de desarrollo' } },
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
      en: 'How to connect an agent app such as Claude to Ham2K Power Logger, and decide what it may do.',
      es: 'Cómo conectar una aplicación de agente, como Claude, a Ham2K Power Logger y decidir qué puede hacer.',
    },
    sections: [
      { id: 'getting-started', title: { en: 'Getting Started', es: 'Primeros pasos' } },
      { id: 'guides', title: { en: 'Guides', es: 'Guías' } },
      { id: 'reference', title: { en: 'Reference', es: 'Referencia' } },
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
