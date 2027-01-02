// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightSidebarTopics from 'starlight-sidebar-topics';

import { branch, isNext, site } from './src/edition.mjs';
import { manuals } from './src/manuals.mjs';
import { systemKeys, systemKeysScript } from './src/plugins/system-keys.mjs';

// Each manual gets its own sidebar: its What's new page, then one group per
// section, filled from the pages in that section's folder.
const topics = manuals.map((manual) => ({
  id: manual.id,
  label: manual.title,
  link: `/${manual.id}/`,
  icon: manual.icon,
  items: [
    { slug: `${manual.id}/whats-new`, label: 'What’s new', translations: { es: 'Novedades' } },
    ...manual.sections.map(({ id, title: { en, ...translations } }) => ({
      label: en,
      translations,
      items: [{ autogenerate: { directory: `${manual.id}/${id}` } }],
    })),
  ],
}));

export default defineConfig({
  site,
  // Shows each reader the keyboard shortcuts of their own system.
  markdown: { processor: satteri({ mdastPlugins: [systemKeys()] }) },
  integrations: [
    starlight({
      title: isNext ? 'Ham2K Docs (Next)' : 'Ham2K Docs',
      description: 'Manuals and technical documentation for Ham2K apps.',
      favicon: '/favicon-32x32.png',
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'script', content: systemKeysScript },
        // Searches should find the docs for the Official Release.
        ...(isNext ? [{ tag: /** @type {const} */ ('meta'), attrs: { name: 'robots', content: 'noindex' } }] : []),
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ham2k/docs.ham2k.com' }],
      editLink: { baseUrl: `https://github.com/ham2k/docs.ham2k.com/edit/${branch}/` },
      lastUpdated: true,
      customCss: [
        '@fontsource-variable/roboto',
        '@fontsource-variable/roboto/wght-italic.css',
        '@fontsource-variable/roboto-slab',
        './src/styles/ham2k.css',
      ],
      // Ours keeps a cover image's shape; Starlight's crops it square.
      // Our header shows the logo with a title that doesn't repeat "Ham2K".
      components: {
        Hero: './src/components/Hero.astro',
        // Switches manuals with a dropdown.
        Sidebar: './src/components/Sidebar.astro',
        // On narrow screens, dropdowns for the manual, the chapter and its headers.
        MobileTableOfContents: './src/components/MobileTableOfContents.astro',
        // On a phone, the round menu button has only links and settings.
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        SiteTitle: './src/components/SiteTitle.astro',
      },

      // Keeps What's new out of the Previous and Next links.
      routeMiddleware: './src/route-data.ts',

      // English lives at the root (/logger/…); other languages under their
      // code (/es/logger/…). A page with no translation shows the English one
      // with a notice. To add a language, add it here and mirror the English
      // tree under src/content/docs/<code>/.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },

      plugins: [
        // The library page belongs to no manual, so it gets no manual sidebar.
        starlightSidebarTopics(topics, { exclude: ['/', '/es'] }),
        // Fails the build on a broken internal link or anchor. A translated page may
        // link to one that is still only in English.
        starlightLinksValidator({ errorOnFallbackPages: false }),
      ],
    }),
  ],
});
