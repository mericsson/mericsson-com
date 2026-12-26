import type { APIRoute } from 'astro';
import { escapeXml, getPosts } from '../lib/posts';
import { site } from '../lib/site';

// Feed readers show posts away from the site, so root-relative links need the domain.
const absoluteUrls = (html: string) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${site.url}/`);

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts.map((p) =>
    [
      `    <item>`,
      `      <title>${escapeXml(p.title)}</title>`,
      `      <link>${p.url}</link>`,
      `      <guid isPermaLink="true">${p.url}</guid>`,
      `      <pubDate>${new Date(`${p.published}T12:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${escapeXml(p.description)}</description>`,
      `      <content:encoded>${escapeXml(absoluteUrls(p.entry.rendered?.html ?? ''))}</content:encoded>`,
      `    </item>`,
    ].join('\n')
  );
  return new Response(
    [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">`,
      `  <channel>`,
      `    <title>${escapeXml(site.title)}</title>`,
      `    <link>${site.url}/</link>`,
      `    <description>${escapeXml(site.description)}</description>`,
      `    <language>en</language>`,
      `    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>`,
      ...items,
      `  </channel>`,
      `</rss>`,
      ``,
    ].join('\n')
  );
};
