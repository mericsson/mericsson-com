# mericsson-com

Personal home page and blog: [mericsson.com](https://mericsson.com). Static site is built using [Gatsby JS](https://www.gatsbyjs.org/).

## Installation

`npm install`

## Development

`npm run develop`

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

`npm run build && npm run serve`

## Deploy

[Netlify](https://netlify.com) redeploys anytime `master` branch is updated.

Current status: 

[![Netlify Status](https://api.netlify.com/api/v1/badges/fe53cda8-1134-4116-8c99-c89b05af6c3f/deploy-status)](https://app.netlify.com/sites/mericsson-com/deploys)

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

