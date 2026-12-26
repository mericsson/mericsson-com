const React = require("react");

// Cloudflare Web Analytics. The token is public (it ships in the page source).
exports.onRenderBody = ({ setPostBodyComponents }) => {
  // Skip `gatsby develop` so local page views aren't counted.
  if (process.env.NODE_ENV !== "production") return;

  setPostBodyComponents([
    <script
      key="cloudflare-web-analytics"
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon='{"token": "f8bc61471f9c49bdab42f026d8f62bdd"}'
    />,
  ]);
};
