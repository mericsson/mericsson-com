---
title: Hosting Two Roundtables at ELC Annual 2026
description: "What stuck with me from hosting two ELC Annual 2026 roundtables, on engineers owning the customer loop and on operational excellence."
date: 2026-10-21T12:00:00.000Z
path: /2026-10-21-elc-annual-2026-roundtables/
---

Last week I hosted two roundtables at [ELC Annual](https://sfelc.com/annual2026) in San Francisco:

- [Customer as North Star: Empowering Engineers to Own the Customer Loop](https://sfelc.com/annual2026/roundtables/customer-as-north-star-empowering-engineers-to-own-the-customer-loop)
- [What Operational Excellence Looks Like in Complex, High-Scale Systems](https://sfelc.com/annual2026/roundtables/what-operational-excellence-looks-like-in-complex-high-scale-systems)

Both topics are evergreen, but AI gives them a new edge. When building gets cheap, the hard part shifts to knowing what to build, and shipping it safely.

The ground rule was to take ideas away, but not names or companies. So what follows is my own point of view and what stuck with me, not a transcript. Opinions are my own. :)

## Customer as North Star

I came in with this question: how do I get engineers close to customer pain without Product becoming a bottleneck, or the product fragmenting?

We had a big group, from startups to large enterprises, and it was a lot of fun to compare what works across such different cultures. We talked about three things: creating a culture of customer focus, setting engineers up to succeed, and adding the right guardrails.

Where I land:

- **Give engineers direct access to the signal.** Support queues, telemetry, and customer calls. If every problem arrives pre-digested as a spec, engineers never build the instinct for what matters.
- **Agree on who decides.** An engineer finding a problem is great. It should be clear when they can just go fix it, and when it needs a wider conversation.
- **Keep rituals honest.** A support rotation that never changes what gets built is theater.
- **Measure the outcome.** How long does it take to get from customer pain to a fix? That tells you more than how many calls engineers sat in on.

## Operational Excellence

I started this one by sharing some of my own failures, which was cathartic. It also seemed like the fastest way to get past best practices and into real stories. From there we dug into using AI to move fast while still protecting our systems.

My challenge for this one: the postmortem is cheap. The fix that prevents a repeat is the hard part, and it competes with the roadmap every time.

Where I land:

- **Fix the class, not the instance.** For every repair item specific to an incident, ask what would prevent that whole type of failure.
- **A closed ticket is not a fix.** Go back a few months later and check that it still holds.
- **Name who makes the call.** Repair items die somewhere between "we should do this" and "not this quarter." Someone needs to own that tradeoff.
- **Say no on purpose.** If you aren't going to do it, close it and write down who accepted the risk. A backlog of fixes nobody intends to do helps no one.

AI raises the stakes here. More change going to production means more chances to learn the same lesson twice.

## The insight that stuck with me

One idea applied to both conversations: metrics are the feedback loop that scales.

On the ops side that's SLOs. On the product side it's adoption. When those metrics are tied to company strategy, they tell engineers whether what they shipped actually mattered.

They tell agents too. In February I wrote about [building agents from my phone](/2026-02-19-my-new-dev-setup/) and wondered what useful, persistent agents look like. A clear measure of "did this work?" seems like a big part of the answer, for agents and for people.

## On hosting

A few notes for anyone thinking about hosting a roundtable:

- **Share your own challenge first.** It gives everyone else permission to be honest.
- **Collect topics from the room, then go deep on a few.** Three questions with real stories beat six with platitudes.
- **Ask for the smallest version.** "What could you start on Monday?" is my favorite way to get from an idea to an action.

Thank you to everyone who joined and shared real scar tissue, and to the ELC team for a great event. I was nervous walking in, and I'd do it again.

If you're working on either of these, I'd love to compare notes!
