import { readdir, writeFile, access } from 'node:fs/promises';
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

const site = 'https://mericsson.com';

// Tell search engines the web page, not the Markdown copy, is the original.
const markdownHeaders = {
  name: 'markdown-headers',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const rules = [];
      for (const slug of (await readdir(dir)).sort()) {
        const exists = await access(new URL(`${slug}/index.md`, dir)).then(() => true, () => false);
        if (!exists) continue;
        rules.push(
          `/${slug}/index.md\n  Content-Type: text/markdown; charset=utf-8\n  Link: <${site}/${slug}/>; rel="canonical"\n`
        );
      }
      await writeFile(new URL('_headers', dir), rules.join('\n'));
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [markdownHeaders],
  // Leave quotes, dashes and code blocks exactly as written.
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ features: { smartPunctuation: false } }),
  },
});
