import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { site } from '../lib/site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  return new Response(
    [
      `# ${site.title}`,
      ``,
      `> ${site.description}`,
      ``,
      `About: [Background, talks, projects and a short bio](${site.url}/about/index.md)`,
      ``,
      `Experience: [Marcus Ericsson's roles and work](${site.url}/experience/index.md)`,
      ``,
      `Each post below links to its Markdown version. Drop \`index.md\` from a link for the web page.`,
      ``,
      `## Posts`,
      ``,
      ...posts.map((p) => `- [${p.title}](${p.url}index.md): ${p.published}. ${p.description}`),
      ``,
    ].join('\n')
  );
};
