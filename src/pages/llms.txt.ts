import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { site } from '../lib/site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const list = (archived: boolean) =>
    posts
      .filter((p) => p.archived === archived)
      .map((p) => `- [${p.title}](${p.url}index.md): ${p.published}. ${p.description}`);
  return new Response(
    [
      `# ${site.title}`,
      ``,
      `> ${site.description}`,
      ``,
      `About: [Leadership principles, work and experience, talks, projects and a short bio](${site.url}/about/index.md)`,
      ``,
      `Each post below links to its Markdown version. Drop \`index.md\` from a link for the web page.`,
      ``,
      `## Posts`,
      ``,
      ...list(false),
      ``,
      `## Archive`,
      ``,
      ...list(true),
      ``,
    ].join('\n')
  );
};
