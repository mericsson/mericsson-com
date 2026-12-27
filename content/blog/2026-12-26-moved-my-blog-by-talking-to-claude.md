---
title: I Moved My Blog by Talking to Claude
description: "Gatsby to Astro and Netlify to Cloudflare in one conversation: how it worked, why MCP removed the friction, and what still needed me."
date: 2026-12-26T12:00:00.000Z
---

Nine years ago I [rebuilt this blog with Gatsby](/2017-03-29-rebuilt-blog-gatsby-js/), mostly as an excuse to play with React. I figured more changes would come. I didn't figure I'd make them by chatting.

The day after Christmas I tried a small experiment. I pointed Claude at my repo and my site and asked what it would improve. By that evening the blog had moved from Gatsby to Astro and from Netlify to Cloudflare, and I'd done it all in one conversation.

## What changed

- **Gatsby to Astro.** I was still on Gatsby 2. Nine packages became two, and the site is now plain static pages.
- **Netlify to Cloudflare.** Hosting, domain, HTTPS, redirects and analytics are in one place.
- **Easier to read and find.** There's a simpler homepage, a real [About page](/about/), an RSS feed, and a Markdown copy of every post for agents.

It took 13 pull requests and no rollbacks. The first one merged at 9:59am, and Cloudflare was serving the site before 11.

## How it worked

I gave Claude a goal and some room. Cloudflare was the north star. Group related changes into pull requests, merge without waiting for me, check the live site, and roll back if something breaks.

So it ran the same loop over and over: branch, build, open a PR, wait for checks, merge, look at the live page. For the Astro move, it compared all 15 pages before and after: text, links, metadata and screenshots.

My messages were short. A few were just "go for it." The longer ones were about direction and taste.

## MCP removed the friction

Writing the code was never going to be the hard part. A migration like this is mostly the stuff around the code: DNS records, build settings, redirects, and three dashboards I open once a year.

That's where MCP came in. I connected GitHub, Netlify and Cloudflare to Claude, and it could work with all three from the same chat.

Two things stood out:

- **Discovery is built in.** Claude can ask a connector what it's able to do. Cloudflare's lets it search the API and the docs, so I never had to know what a setting was called or where it lived.
- **Trying a tool costs almost nothing.** I didn't write an integration or learn a new CLI. I connected an account and said what I wanted.

My favorite part is that Netlify's connector helped me check on the old site while I was moving off Netlify.

If you build developer tools, I think this is the new front door. Good docs and a nice dashboard still matter, but an agent may be the first one to show up.

## What didn't go smoothly

- **The suggested settings failed.** Cloudflare filled in a build command that didn't work for a plain static site. I pasted a screenshot of the build, and Claude worked out the right one.
- **DNS needed me.** Claude was blocked from touching my domain while it was running on its own. I switched to approving each step, we moved the domain, and I switched back. That's friction I want to keep.
- **Taste was still my job.** Claude could check whether a page worked. Whether it sounded like me, and what was worth saying at all, was up to me.

## Building feels different now

This is a migration I would have put off for another few years. Nothing was broken, and a free weekend is worth more than a newer framework. When the cost drops to a conversation, the list of things worth doing gets longer.

In my [year in review](/2026-12-25-2026-year-in-review/) I wrote that the effort is moving to the two ends: describing the problem well, and verifying the result. That's exactly how this felt. I spent my time on what I wanted and whether it was right, and very little on the middle.

A personal blog is a forgiving place to try this. It's small, it's static, and undoing a change takes a minute. For a production system I'd want a lot more review. But that's what made it a good experiment: low stakes, real tools, and something I actually use at the end.

In 2017 I used this blog to learn React. This time I used it to learn how to work with agents. It was just as fun.

The site is [open source](https://github.com/mericsson/mericsson-com), so you can read the pull requests (#37 to #49). If you've tried something similar, I'd love to compare notes!
