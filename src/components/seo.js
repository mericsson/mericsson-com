/**
 * SEO component that queries for data with
 *  Gatsby's useStaticQuery React hook
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from "react"
import PropTypes from "prop-types"
import Helmet from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"

function structuredData({ site, url, title, description, article }) {
  const person = {
    "@type": `Person`,
    "@id": `${site.siteUrl}/#person`,
    name: site.author,
    url: `${site.siteUrl}/`,
    jobTitle: `Director of Engineering`,
    worksFor: { "@type": `Organization`, name: `Twilio Segment` },
    sameAs: [
      `https://github.com/mericsson`,
      `https://www.linkedin.com/in/mericsson1`,
      `https://www.twilio.com/en-us/blog/authors/author.mericsson`,
    ],
  }
  const page = article
    ? {
        "@type": `BlogPosting`,
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        image: `${site.siteUrl}/social-card.png`,
        datePublished: article.published,
        dateModified: article.modified,
        author: { "@id": person[`@id`] },
      }
    : {
        "@type": `WebSite`,
        name: site.title,
        description,
        url,
        author: { "@id": person[`@id`] },
      }
  return { "@context": `https://schema.org`, "@graph": [page, person] }
}

// `path` is the page's canonical path. Leave it out for pages such as the 404.
function SEO({ description, lang, meta, keywords, title, path, article }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            siteUrl
          }
        }
      }
    `
  )

  const metaDescription = description || site.siteMetadata.description
  const url = path && site.siteMetadata.siteUrl + path

  const image = `${site.siteMetadata.siteUrl}/social-card.png`

  const link = [
    { rel: `describedby`, type: `text/plain`, href: `/llms.txt` },
    {
      rel: `alternate`,
      type: `application/rss+xml`,
      title: site.siteMetadata.title,
      href: `/rss.xml`,
    },
  ]
  if (url) link.push({ rel: `canonical`, href: url })
  if (article) {
    link.push({
      rel: `alternate`,
      type: `text/markdown`,
      href: `${url}index.md`,
    })
  }

  const script = url
    ? [
        {
          type: `application/ld+json`,
          innerHTML: JSON.stringify(
            structuredData({
              site: site.siteMetadata,
              url,
              title,
              description: metaDescription,
              article,
            })
          ).replace(/</g, `\\u003c`),
        },
      ]
    : []

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={title}
      titleTemplate={`%s | ${site.siteMetadata.title}`}
      link={link}
      script={script}
      meta={[
        {
          name: `description`,
          content: metaDescription,
        },
        {
          property: `og:title`,
          content: title,
        },
        {
          property: `og:description`,
          content: metaDescription,
        },
        {
          property: `og:type`,
          content: article ? `article` : `website`,
        },
        {
          property: `og:site_name`,
          content: site.siteMetadata.title,
        },
        {
          name: `twitter:card`,
          content: `summary_large_image`,
        },
        {
          property: `og:image`,
          content: image,
        },
        {
          property: `og:image:width`,
          content: `1200`,
        },
        {
          property: `og:image:height`,
          content: `630`,
        },
        {
          property: `og:image:alt`,
          content: `Marcus Ericsson, Software Engineer & People Leader`,
        },
      ]
        .concat(url ? { property: `og:url`, content: url } : [])
        .concat(
          article
            ? [
                {
                  property: `article:published_time`,
                  content: article.published,
                },
                {
                  property: `article:modified_time`,
                  content: article.modified,
                },
              ]
            : []
        )
        .concat(
          keywords.length > 0
            ? {
                name: `keywords`,
                content: keywords.join(`, `),
              }
            : []
        )
        .concat(meta)}
    />
  )
}

SEO.defaultProps = {
  lang: `en`,
  meta: [],
  keywords: [],
}

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.array,
  keywords: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string.isRequired,
  path: PropTypes.string,
  article: PropTypes.shape({
    published: PropTypes.string.isRequired,
    modified: PropTypes.string.isRequired,
  }),
}

export default SEO
