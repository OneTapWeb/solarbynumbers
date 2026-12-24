// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pages whose figures change with each nightly upload, dated by the newest daily file.
const NIGHTLY = ['/', '/stats/', '/ev/', '/faq/', '/axle-energy-review/', '/intelligent-octopus-go-review/'];
const lastDay = readdirSync(new URL('./data/daily/', import.meta.url))
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
  .sort()
  .at(-1)
  ?.slice(0, 10);

// https://astro.build/config
export default defineConfig({
  site: 'https://solarbynumbers.co.uk',
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const post = path.match(/^\/journey\/(\d{4}-\d{2}-\d{2})-/);
        const lastmod = post ? post[1] : NIGHTLY.includes(path) ? lastDay : undefined;
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      theme: 'vitesse-light',
    },
  },
});
