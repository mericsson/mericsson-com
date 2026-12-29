# mericsson-com

Personal home page and blog: [mericsson.com](https://mericsson.com). Static site is built using [Astro](https://astro.build/).

## Installation

Needs Node 22 (see `.nvmrc`).

`npm install`

## Development

`npm run dev`

## About

`/about/`, including work experience, comes from `content/pages/about.md`. This repo is public, so keep the phone number and email address out of it.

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

Add `featured: true` to list a post under "Selected writing" on the home page, with its description. Keep it to the best three or four. Add `archived: true` to list it on `/archive/` instead of the home page. Its address stays the same.

## Build

`npm run build && npm run preview`

The build writes plain static files to `dist/`: the pages, plus `sitemap.xml`, `rss.xml`, `llms.txt`, a Markdown copy of each post, and the `_headers` and `_redirects` files that Cloudflare reads.

## Deploy

[mericsson.com](https://mericsson.com) is hosted on Cloudflare Workers static assets. Cloudflare redeploys it on every push to `master`, and builds a preview for other branches.

Build settings in the Cloudflare dashboard:

- Build command: `npm run build`
- Deploy command: `npx cf deploy ./dist`
- Preview command: `npx cf previews deploy ./dist`

Cloudflare suggests `npx cf build` and `npx cf deploy --prebuilt`, but those fail here: they expect a build format that a plain static site doesn't produce.

`npm run check:cloudflare` builds the site and does a dry run without deploying or signing in.

Set in the Cloudflare dashboard, not in this repo: the `mericsson.com` custom domain, the redirect from `www`, Always Use HTTPS, and Web Analytics, which Cloudflare adds to each page automatically.

Netlify still builds the site as a fallback after the December 2026 move. To retire it, disconnect the repo in Netlify and delete `netlify.toml`.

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

