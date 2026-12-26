# mericsson-com

Personal home page and blog: [mericsson.com](https://mericsson.com). Static site is built using [Astro](https://astro.build/).

## Installation

Needs Node 22 (see `.nvmrc`).

`npm install`

## Development

`npm run dev`

## New post

Add `content/blog/YYYY-MM-DD-slug.md`. The date in the file name is the publish date and becomes part of the URL.

```
---
title: Post title
description: "One sentence, about 150 characters. Shown on the home page, in search results, link previews and the feed."
date: 2026-01-01T12:00:00.000Z
---
```

`date` is the last update. When it differs from the file name, the post shows "Updated".

## Build

`npm run build && npm run preview`

The build writes plain static files to `dist/`: the pages, plus `sitemap.xml`, `rss.xml`, `llms.txt`, a Markdown copy of each post, and the `_headers` and `_redirects` files that both Netlify and Cloudflare read.

## Deploy

[Netlify](https://netlify.com) redeploys anytime `master` branch is updated.

Current status: 

[![Netlify Status](https://api.netlify.com/api/v1/badges/fe53cda8-1134-4116-8c99-c89b05af6c3f/deploy-status)](https://app.netlify.com/sites/mericsson-com/deploys)

### Moving to Cloudflare

The plan is to host on Cloudflare Workers static assets. A copy already runs at [mericsson-com.mericsson.workers.dev](https://mericsson-com.mericsson.workers.dev), and Cloudflare redeploys it on every push to `master`. `mericsson.com` itself is still on Netlify.

Build settings in the Cloudflare dashboard:

- Build command: `npm run build`
- Deploy command: `npx cf deploy ./dist`
- Preview command: `npx cf previews deploy ./dist`

Cloudflare suggests `npx cf build` and `npx cf deploy --prebuilt`, but those fail here: they expect a build format that a plain static site doesn't produce.

`npm run check:cloudflare` builds the site and does a dry run without deploying or signing in.

Still to do:

1. Point `mericsson.com` at the Worker as a custom domain, and redirect `www` to it.
2. Once that is live, disconnect Netlify and delete `netlify.toml`.

## Blog Post Ideas:

- Personal finance after having children.
- Making JIRA palatable.
- Beware of ISOs.
- GROW doc template and best practices.
- Why all startups should adopt simple 10-year extended exercise window.
- Slack best practices -- Manager's IDE
  - why does slack not yet have ai summaries?
- Healthy team checklist
- 401k advice
  - [linkedin post on trueup](https://www.linkedin.com/posts/andrenader_i-almost-lost-5000-this-year-for-some-activity-7273438286751100928-No39/?utm_source=share&utm_medium=member_ios#)
  - mega backdoor, etc

