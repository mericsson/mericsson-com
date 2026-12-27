import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { site } from '../../lib/site';

/** A Markdown copy of the experience page for AI agents. */
export const GET: APIRoute = async () => {
  const experience = (await getEntry('pages', 'experience'))!;
  return new Response(
    `# ${site.title}: Experience\n\nSan Francisco Bay Area. LinkedIn: https://www.linkedin.com/in/mericsson1. Web page: ${site.url}/experience/\n\n${experience.body!.trim()}\n`
  );
};
