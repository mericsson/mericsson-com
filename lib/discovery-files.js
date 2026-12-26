/**
 * Writes the files that search crawlers and AI agents look for into `public/`:
 * sitemap.xml, rss.xml, llms.txt, a Markdown copy of every post, and the Netlify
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
    allMarkdownRemark(sort: { fields: [fields___published], order: DESC }) {
      edges {
        node {
          html
          rawMarkdownBody
          fields {
            slug
            published
          }
          frontmatter {
            title
            description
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
    .replace(/"/g, "&quot;")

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

// Feed readers show posts away from the site, so root-relative links need the domain.
const absoluteUrls = (html, siteUrl) =>
  html.replace(/(["\s])\/(?=static\/|\d{4}-\d{2}-\d{2}-)/g, `$1${siteUrl}/`)

function rss(site, posts) {
  const items = posts.map(p =>
    [
      `    <item>`,
      `      <title>${escapeXml(p.title)}</title>`,
      `      <link>${p.url}</link>`,
      `      <guid isPermaLink="true">${p.url}</guid>`,
      `      <pubDate>${new Date(`${p.published}T12:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${escapeXml(p.description)}</description>`,
      `      <content:encoded>${escapeXml(
        absoluteUrls(p.html, site.siteUrl)
      )}</content:encoded>`,
      `    </item>`,
    ].join("\n")
  )
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">`,
    `  <channel>`,
    `    <title>${escapeXml(site.title)}</title>`,
    `    <link>${site.siteUrl}/</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    `    <language>en</language>`,
    `    <atom:link href="${site.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>`,
    ...items,
    `  </channel>`,
    `</rss>`,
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
    ...posts.map(p => `- [${p.title}](${p.url}index.md): ${p.published}. ${p.description}`),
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
    `By ${site.title}. Published ${post.published}${
      post.date === post.published ? "" : `, updated ${post.date}`
    }. Web page: ${post.url}`,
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
      published: node.fields.published,
      description: node.frontmatter.description,
      html: node.html,
      body: node.rawMarkdownBody,
    }))

    const write = (file, content) =>
      fs.writeFileSync(path.join(publicDir, file), content)

    write("sitemap.xml", sitemap(site.siteUrl, posts))
    write("rss.xml", rss(site, posts))
    write("llms.txt", llmsTxt(site, posts))
    write("_headers", headers(posts))
    write("_redirects", redirects(posts))
    posts.forEach(p => write(`${p.slug}index.md`, postMarkdown(site, p)))
  })
}
