import React from 'react';
import { Link, graphql } from 'gatsby';

import Layout from '../components/layout';
import SEO from '../components/seo';

class BlogPostTemplate extends React.Component {
  render() {
    const post = this.props.data.markdownRemark;
    const { previous, next } = this.props.pageContext;
    const siteTitle = this.props.data.site.siteMetadata.title;

    return (
      <Layout location={this.props.location} title={siteTitle}>
        <SEO
          title={post.frontmatter.title}
          description={post.frontmatter.description}
          path={post.fields.slug}
          article={{
            published: post.fields.isoPublished,
            modified: post.frontmatter.isoDate,
          }}
        />
        <article className="post">
          <header className="post-header">
            <h1 className="post-title">{post.frontmatter.title}</h1>
            <p className="post-meta">
              <time dateTime={post.fields.isoPublished}>
                {post.fields.published}
              </time>
              {post.frontmatter.isoDate !== post.fields.isoPublished && (
                <span>
                  {` · Updated `}
                  <time dateTime={post.frontmatter.isoDate}>
                    {post.frontmatter.date}
                  </time>
                </span>
              )}
            </p>
          </header>
          <div className="post-content">
            <div dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>
        <nav className="post-nav" aria-label="More posts">
          {previous && (
            <Link to={previous.fields.slug} rel="prev">
              <span className="post-meta">Older</span>
              {previous.frontmatter.title}
            </Link>
          )}
          {next && (
            <Link to={next.fields.slug} rel="next" className="post-nav-next">
              <span className="post-meta">Newer</span>
              {next.frontmatter.title}
            </Link>
          )}
        </nav>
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
      html
      fields {
        slug
        published(formatString: "MMMM D, YYYY")
        isoPublished: published(formatString: "YYYY-MM-DD")
      }
      frontmatter {
        title
        description
        date(formatString: "MMMM D, YYYY")
        isoDate: date(formatString: "YYYY-MM-DD")
      }
    }
  }
`;
