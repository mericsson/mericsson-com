import React from 'react';
import { graphql } from 'gatsby';

import Layout from '../components/layout';
import SEO from '../components/seo';

class BlogPostTemplate extends React.Component {
  render() {
    const post = this.props.data.markdownRemark;
    const siteTitle = this.props.data.site.siteMetadata.title;

    return (
      <Layout location={this.props.location} title={siteTitle}>
        <SEO
          title={post.frontmatter.title}
          description={post.excerpt}
          path={post.fields.slug}
          article={{
            // The slug keeps the original date; the frontmatter date is the last update.
            published: post.fields.slug.slice(1, 11),
            modified: post.frontmatter.isoDate,
          }}
        />
        <article className="post">
          <header className="post-header">
            <h1 className="post-title">{post.frontmatter.title}</h1>
            <p className="post-meta">
              <time dateTime={post.frontmatter.isoDate}>
                Last updated {post.frontmatter.date}
              </time>
            </p>
          </header>
          <div className="post-content">
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>
      </Layout>
    );
  }
}

export default BlogPostTemplate;

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    site {
      siteMetadata {
        title
        author
      }
    }
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 160)
      html
      fields {
        slug
      }
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        isoDate: date(formatString: "YYYY-MM-DD")
      }
    }
  }
`;
