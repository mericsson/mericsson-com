import React from 'react';
import { Link, graphql } from 'gatsby';

import { Intro, WorkAndFavorites } from '../components/bio';
import Layout from '../components/layout';
import SEO from '../components/seo';

class BlogIndex extends React.Component {
  render() {
    const { data } = this.props;
    const siteTitle = data.site.siteMetadata.title;
    const posts = data.allMarkdownRemark.edges;

    return (
      <Layout location={this.props.location} title={siteTitle}>
        <SEO
          title="Software Engineer & People Leader"
          path="/"
          keywords={[`blog`, `marcus ericsson`, `engineer`]}
        />
        <Intro />
        <h2 className="page-heading" id="writing">Writing</h2>
        <ul className="post-list">
          {posts.map(({ node }) => {
            const title = node.frontmatter.title || node.fields.slug;
            return (
              <li className="posts-item" key={node.fields.slug}>
                <span className="post-meta">{node.fields.published}</span>
                <h3 className="post-link">
                  <Link to={node.fields.slug}>{title}</Link>
                </h3>
                <p className="post-summary">{node.frontmatter.description}</p>
              </li>
            );
          })}
        </ul>
        <WorkAndFavorites />
      </Layout>
    );
  }
}

export default BlogIndex;

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(sort: { fields: [fields___published], order: DESC }) {
      edges {
        node {
          fields {
            slug
            published(formatString: "MMMM D, YYYY")
          }
          frontmatter {
            title
            description
          }
        }
      }
    }
  }
`;
