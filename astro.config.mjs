// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightSidebarTopics from 'starlight-sidebar-topics';

import { manuals } from './src/manuals.mjs';

// Each manual gets its own sidebar: one group per section, filled from the
// pages in that section's folder.
const topics = manuals.map((manual) => ({
  id: manual.id,
  label: manual.title,
  link: `/${manual.id}/`,
  icon: manual.icon,
  items: manual.sections.map(({ id, title: { en, ...translations } }) => ({
    label: en,
    translations,
    items: [{ autogenerate: { directory: `${manual.id}/${id}` } }],
  })),
}));

export default defineConfig({
  site: 'https://docs.ham2k.com',
  integrations: [
    starlight({
      title: 'Ham2K Docs',
      description: 'Manuals and technical documentation for Ham2K apps.',
      logo: { src: './src/assets/ham2k-logo.png', alt: '' },
      favicon: '/favicon-32x32.png',
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ham2k/docs.ham2k.com' }],
      editLink: { baseUrl: 'https://github.com/ham2k/docs.ham2k.com/edit/main/' },
      lastUpdated: true,
      customCss: ['@fontsource-variable/outfit', './src/styles/ham2k.css'],
      // Ours keeps a cover image's shape; Starlight's crops it square.
      components: { Hero: './src/components/Hero.astro' },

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
