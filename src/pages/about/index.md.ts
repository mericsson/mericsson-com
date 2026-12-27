import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { absoluteLinks } from '../../lib/posts';
import { site } from '../../lib/site';

/** A Markdown copy of the About page for AI agents. */
export const GET: APIRoute = async () => {
  const about = (await getEntry('pages', 'about'))!;
  return new Response(
    `# About ${site.title}\n\nWeb page: ${site.url}/about/\n\n${absoluteLinks(about.body!).trim()}\n`
  );
};
