---
title: A Second Brain for Me and My Agents
description: "How I built a second brain of over 1,000 markdown notes that Claude can read and write: capture, organize, index and instruct."
date: 2026-12-18T12:00:00.000Z
path: /2026-12-18-second-brain-for-me-and-my-agents/
---

In February I wrote about [building agents from my phone](/2026-02-19-my-new-dev-setup/). I ended that post saying the real work was figuring out what useful, persistent agents actually look like.

The answer for me turned out to be memory. An agent that starts from zero every session is a smart stranger. An agent that knows what I've read, what was decided, and why is much more useful.

This summer I started keeping my notes in one place that Claude can read and write: articles, decisions, plans, meeting prep. It's now over 1,000 notes. Here is how it works and what I learned.

## The setup

It's a folder of markdown files on my laptop. No database to run and no app to log into. I can read it, search it, and move it somewhere else whenever I want.

There are four parts:

1. **Capture** - get things in with almost no effort
2. **Organize** - link notes to each other and to a central hub
3. **Index** - make it fast for an agent to search
4. **Instruct** - tell the agent how to use it all

### Capture

I built a small Chrome extension that saves the current page with one click. A tiny local server has Claude pick a category, write a short summary, and add it to a queue. Later I ask Claude to work through the queue and turn the good ones into real notes.

If saving something takes more than a few seconds, I won't do it. So this part matters most.

### Organize

A pile of notes is not a memory. Three things turn it into one:

- **Notes link to each other.** Related notes, the decision that came out of a meeting, the newer version of an older doc. An agent can follow links just like a person can.
- **Topic hubs.** I have about 15 hub pages, each with a short "start here" and links to everything on that topic. They cut across folders, since most things belong to more than one topic.
- **One front door.** A single index page links to all the hubs. Any session can start there and find its way.

A script generates the index and collects the links for the hubs. If I had to maintain them by hand, they would be out of date within a week.

### Index

Agents can search through files one by one, but it's slow and fills up their context with things that don't matter. So I keep a local search index using [qmd](https://github.com/tobi/qmd), a command line search tool for markdown. A search takes a fraction of a second and returns the few notes worth opening.

I only use plain keyword search and it works well, with one catch: you have to use the words that are in the note. So each new note gets a line of search aliases, which are the other words someone might use for the same thing. It's a simple trick, and it helps.

I also keep a small list of test questions with the note each one should find. When I change how things are organized, I run it to see if search got better or worse.

### Instruct

A short instructions file tells the agent where to start, how to search, where new notes go, and to save what it learned when a task is done. That last part is what makes it compound. Every session leaves the memory a bit better for the next one.

## What I learned

- **Capture has to be nearly free.** See above. :)
- **Structure beats volume.** The first few hundred notes were helpful. Linking and indexing them is what made them reliable.
- **Notes go stale.** An outdated note is worse than no note, because the agent will confidently repeat it. I mark old notes as replaced, point to the newer one, and keep archived notes out of search.
- **Keep the original.** Summaries are handy, but I save the source next to them for when the exact wording matters.
- **Ask for sources.** When an answer links to the note it came from, I can check it quickly.
- **Explain it twice, then write a skill.** If I'm describing the same workflow again, it should be a file the agent loads.
- **Be thoughtful about what goes in.** The files and the index are local, but whatever the agent reads is still sent to the model. Use tools you're approved to use, and leave out what doesn't belong.

## Where to start

You don't need 1,000 notes or any of my scripts. If I were starting over:

1. Make a folder and put your 10 most useful notes in it as markdown.
2. Write one index page that links to them.
3. Add a short instructions file telling your agent to read the index first and save what it learns.
4. Add search when finding things gets slow.

I've been telling engineers to [Write It Down](/2022-12-30-about-me/) for years. I used to do it so that people could work async. It turns out I was also writing for my agents.

If you have a setup like this, I'd love to compare notes. Literally, in this case!
