import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { site } from '../../lib/site';

/** A Markdown copy of the resume for AI agents. */
export const GET: APIRoute = async () => {
  const resume = (await getEntry('pages', 'resume'))!;
  return new Response(
    `# ${site.title}: Resume\n\nSan Francisco Bay Area. LinkedIn: https://www.linkedin.com/in/mericsson1. Web page: ${site.url}/resume/\n\n${resume.body!.trim()}\n`
  );
};
