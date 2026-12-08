import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';

const site = 'https://www.music4resilience.lu';

// Writes sitemap.xml after each build: every page in the three languages, with
// links between the language copies. New pages are added automatically.
// Left out: the error page, the news pictures and the old addresses that redirect.
function sitemap() {
  return {
    name: 'music4resilience-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const paths = pages
          .map((p) => '/' + p.pathname.replace(/^\/|\/$/g, ''))
          .filter((p) => p !== '/404' && !p.startsWith('/news-pictures') && !/^(\/(fr|de))?\/resources\/workshops/.test(p))
          .map((p) => (p === '/' ? '/' : p + '/'))
          .sort();
        const english = (p) => p.replace(/^\/(fr|de)(\/|$)/, '/');
        const groups = {};
        for (const p of paths) (groups[english(p)] ??= []).push(p);
        const langOf = (p) => (p.match(/^\/(fr|de)(\/|$)/)?.[1] ?? 'en');
        const entries = paths.map((p) => {
          const alts = groups[english(p)]
            .map((a) => `    <xhtml:link rel="alternate" hreflang="${langOf(a)}" href="${site}${a}"/>`)
            .join('\n');
          return `  <url>\n    <loc>${site}${p}</loc>\n${alts}\n  </url>`;
        });
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
        await writeFile(new URL('sitemap.xml', dir), xml);
      },
    },
  };
}

// The workshops used to live under Resources (/resources/workshops/…). They now have
// their own page (/workshops/…); the old addresses send visitors on to the new ones.
const redirects = {};
for (const pre of ['', '/fr', '/de']) {
  redirects[`${pre}/resources/workshops`] = `${pre}/workshops`;
  for (const n of [1, 2, 3, 4]) redirects[`${pre}/resources/workshops/workshop-${n}`] = `${pre}/workshops/workshop-${n}`;
}

export default defineConfig({
  site,
  integrations: [sitemap()],
  redirects,
});
