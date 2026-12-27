import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { site } from '../lib/site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  return new Response(
    [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
      `  <url><loc>${site.url}/</loc></url>`,
      `  <url><loc>${site.url}/about/</loc></url>`,
      `  <url><loc>${site.url}/experience/</loc></url>`,
      ...posts.map((p) => `  <url><loc>${p.url}</loc><lastmod>${p.updated}</lastmod></url>`),
      `</urlset>`,
      ``,
    ].join('\n')
  );
};
