/**
 * Writes the files that search crawlers and AI agents look for into `public/`:
 * sitemap.xml, llms.txt, a Markdown copy of every post, and the Netlify
 * _headers and _redirects files. Generated so they stay current with the posts.
 */
const fs = require("fs")
const path = require("path")

const QUERY = `
  {
    site {
      siteMetadata {
        title
        description
        siteUrl
      }
    }
    allMarkdownRemark(sort: { fields: [frontmatter___date], order: DESC }) {
      edges {
        node {
          excerpt(pruneLength: 160)
          rawMarkdownBody
          fields {
            slug
          }
          frontmatter {
            title
            date
            path
          }
        }
      }
    }
  }
`

const withSlashes = p => `/${p.replace(/^\/+|\/+$/g, "")}/`

const escapeXml = s =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")

function sitemap(siteUrl, posts) {
  const urls = [{ loc: `${siteUrl}/` }].concat(
    posts.map(p => ({ loc: p.url, lastmod: p.date }))
  )
  const entries = urls.map(
    u =>
      `  <url><loc>${escapeXml(u.loc)}</loc>` +
      (u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : "") +
      `</url>`
  )
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries,
    `</urlset>`,
    ``,
  ].join("\n")
}

function llmsTxt(site, posts) {
  return [
    `# ${site.title}`,
    ``,
    `> ${site.description}`,
    ``,
    `Each post below links to its Markdown version. Drop \`index.md\` from a link for the web page.`,
    ``,
    `## Posts`,
    ``,
    ...posts.map(p => `- [${p.title}](${p.url}index.md): ${p.date}. ${p.excerpt}`),
    ``,
  ].join("\n")
}

function postMarkdown(site, post) {
  const body = post.body
    // Images are renamed by the build, so point at the web page instead.
    .replace(/!\[([^\]]*)\]\(\.\/[^)\s]+(?:\s+"([^"]*)")?\)/g, (_, alt, title) =>
      `[Image: ${title || alt}](${post.url})`
    )
    .replace(/\]\(\/(?!\/)/g, `](${site.siteUrl}/`)
    .trim()
  return [
    `# ${post.title}`,
    ``,
    `By ${site.title}. Last updated ${post.date}. Web page: ${post.url}`,
    ``,
    body,
    ``,
  ].join("\n")
}

// Tell search engines the web page, not the Markdown copy, is the original.
const headers = posts =>
  posts
    .map(p =>
      [
        `${p.slug}index.md`,
        `  Content-Type: text/markdown; charset=utf-8`,
        `  Link: <${p.url}>; rel="canonical"`,
        ``,
      ].join("\n")
    )
    .join("\n")

// `path` in the frontmatter is the post's old URL, from before dated slugs.
const redirects = posts =>
  posts
    .filter(p => p.oldPath && p.oldPath !== p.slug)
    .map(p => `${p.oldPath} ${p.slug} 301\n`)
    .join("")

module.exports = function writeDiscoveryFiles(graphql, publicDir) {
  return graphql(QUERY).then(({ data, errors }) => {
    if (errors) throw errors

    const site = data.site.siteMetadata
    const posts = data.allMarkdownRemark.edges.map(({ node }) => ({
      slug: node.fields.slug,
      url: site.siteUrl + node.fields.slug,
      title: node.frontmatter.title,
      date: node.frontmatter.date.slice(0, 10),
      oldPath: node.frontmatter.path && withSlashes(node.frontmatter.path),
      excerpt: node.excerpt.replace(/\s+/g, " "),
      body: node.rawMarkdownBody,
    }))

    const write = (file, content) =>
      fs.writeFileSync(path.join(publicDir, file), content)

    write("sitemap.xml", sitemap(site.siteUrl, posts))
    write("llms.txt", llmsTxt(site, posts))
    write("_headers", headers(posts))
    write("_redirects", redirects(posts))
    posts.forEach(p => write(`${p.slug}index.md`, postMarkdown(site, p)))
  })
}
