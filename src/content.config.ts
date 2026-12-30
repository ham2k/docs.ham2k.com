import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Our own wording for parts of Starlight's interface, one file per language.
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
