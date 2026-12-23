# Product

<!-- impeccable:product-schema 1 -->

Facts below are inferred from the repository and the project brief; no interview was held.

## Platform

web

## Stack
delegated: a small Node build script in `site/` that writes static HTML, hosted on GitHub Pages.

## Users
Agency owners and team leads, many not technical, deciding whether bots can take drafting and checking work off their team, then adding one. The main path is one bot per department, added from its share link. They skim: say it in few words and keep the full text one click away.

## Product Purpose
Bot templates for Orca covering the departments of a service agency. A bot drafts and checks; a person keeps the decisions.

## Positioning
Each department comes as one bot that does the work and checks it, or as separate bots: a lead that briefs specialists, checks every return against a written checklist, and puts the result in front of a person before anything leaves.

## Operating Context
The reader knows briefs, handoffs, department org charts, QA checklists, approval sign-off and job tickets. Bots are created in Orca and filled from a template.

## Capabilities and Constraints
- Templates: a role (SOUL.md), a workflow skill with a quality checklist, connectors, schedules (created turned off), suggested events.
- Limits are instructions to the bot, not enforced locks.
- Importing a template through Orca's screens has not been tested on a real bot; the installer script has. Adding SEO Team from its share link has been tested too.
- Community project, not affiliated with Orca.
- MIT licence.

## Brand Commitments
Name: orca-agency-bots. Plain, direct English. No Orca logo. Each bot has its own drawn character; see DESIGN.md. No generated art.

## Evidence on Hand
Templates, docs with cited sources, scripts. Only SEO Team, SEO Lead and Technical SEO Auditor have run in live bots; the other department bots had a dry test only. No users, testimonials or metrics; do not invent any.

## Product Principles
- A person decides, and is always shown as a person.
- Anything taken from a bot's Never list keeps the word Never.
- Every claim is checkable in the repository.
- Readable by someone who does not use a terminal.

## Accessibility & Inclusion
WCAG 2.2 AA, keyboard, reduced motion, content without JavaScript.
