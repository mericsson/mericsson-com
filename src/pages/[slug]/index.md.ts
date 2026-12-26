import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, type Post } from '../../lib/posts';
import { site } from '../../lib/site';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getPosts()).map((post) => ({ params: { slug: post.slug }, props: { post } }));

/** A Markdown copy of the post for AI agents. */
export const GET: APIRoute = ({ props }) => {
  const post = props.post as Post;
  const dates =
    `Published ${post.published}` + (post.updated === post.published ? '' : `, updated ${post.updated}`);
  const body = (post.entry.body ?? '').replace(/\]\(\/(?!\/)/g, `](${site.url}/`).trim();
  return new Response(
    `# ${post.title}\n\nBy ${site.title}. ${dates}. Web page: ${post.url}\n\n${body}\n`
  );
};
