module.exports = {
  siteMetadata: {
    title: `Marcus Ericsson`,
    author: `Marcus Ericsson`,
    description: `Marcus Ericsson is a software engineer and people leader, currently Director of Engineering at Twilio Segment. He writes about engineering leadership, AI agents and personal finance.`,
    siteUrl: `https://mericsson.com`,
  },
  plugins: [
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              // It's important to specify the maxWidth (in pixels) of
              // the content container as this plugin uses this as the
              // base for generating different widths of each image.
              maxWidth: 590,
            },
          },
        ],
      },
    },
  ],
};
