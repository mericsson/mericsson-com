import { getCollection } from 'astro:content';
import { site } from './site';

/** Every post, newest first by publish date. */
export async function getPosts() {
  const entries = await getCollection('blog');
  return entries
    .map((entry) => ({
      entry,
      ...entry.data,
      slug: entry.id,
      path: `/${entry.id}/`,
      url: `${site.url}/${entry.id}/`,
      published: entry.id.slice(0, 10),
      updated: entry.data.date.toISOString().slice(0, 10),
    }))
    .sort((a, b) => b.published.localeCompare(a.published));
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const formatDate = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const formatShortDate = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Root-relative Markdown links need the domain when read away from the site. */
export const absoluteLinks = (markdown: string) =>
  markdown.replace(/\]\(\/(?!\/)/g, `](${site.url}/`);
