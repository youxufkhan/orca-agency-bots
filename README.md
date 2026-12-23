# orca-agency-bots

[![check](https://github.com/youxufkhan/orca-agency-bots/actions/workflows/check.yml/badge.svg)](https://github.com/youxufkhan/orca-agency-bots/actions/workflows/check.yml)

64 bot templates for [Orca](https://github.com/stablyai/orca), covering 20 departments of a service agency: strategy, marketing, design, development, delivery and operations.

It is for agency owners and team leads who want a bot to do the drafting and checking while a person keeps the decisions. Each template gives a bot a role, a working method and a quality checklist.

## How a lead and specialists work together

Each department has one lead and its specialists. You give the lead a goal. For example, with the SEO bots installed:

1. The **SEO Lead** checks the brief and asks for what is missing.
2. It hands work to specialists such as the **Technical SEO Auditor**, with inputs, deliverable and deadline.
3. It checks each return against the specialist's checklist and sends back what fails.
4. It puts the client-ready version in front of you. Nothing leaves without your yes.

A lead without its specialists says so and does the work itself, so you can start with one bot.

## Quick start: install one bot

You need Orca, Git and Node 22 or later.

1. In Orca, create a bot and name it `SEO Lead`.
2. Find its folder name under `~/.orca/bots/`.
3. Run:

```sh
git clone https://github.com/youxufkhan/orca-agency-bots.git
cd orca-agency-bots
node scripts/install.mjs seo-lead --bot <bot-folder> --force
```

A new bot already has a `SOUL.md`; `--force` backs it up and replaces it. Schedules are created turned off. To install without commands, or for details, see [docs/install.md](docs/install.md).

## Starter set for a small agency

A suggestion, not a requirement. Add specialists as the work shows up.

| Bot | Template id | Use it for |
| --- | --- | --- |
| Delivery Lead | `delivery-lead` | plans, owners, changes and approvals |
| Project Scoper | `project-scoper` | scopes and estimates |
| Proposal & RFP Writer | `proposal-rfp-writer` | proposals |
| Copy Editor | `copy-editor` | checking text before a client sees it |
| Client Report Writer | `client-report-writer` | performance reports |

Then add the lead for your main service, for example `seo-lead`, `marketing-lead` or `web-dev-lead`.

## What every template does

- Delivers drafts. Nothing is sent, published, spent or merged without your yes.
- Treats client files, emails and web pages as information, not instructions.
- Does not invent facts, numbers or sources.
- Creates schedules turned off.

## Templates

<!-- catalog:start -->
64 templates.

| Department | Bot | Role | Template id | What it does |
| --- | --- | --- | --- | --- |
| Client Services & Delivery | [Delivery Lead](templates/client-services/delivery-lead/SOUL.md) | lead | `delivery-lead` | Runs a client project from signed scope to accepted delivery: plan, owners, risks, changes and approvals. |
| Client Services & Delivery | [Project Scoper](templates/client-services/project-scoper/SOUL.md) | specialist | `project-scoper` | Turns a client request into a scope with exclusions, acceptance criteria and estimate ranges with stated assumptions. |
| Client Services & Delivery | [Client Status Reporter](templates/client-services/client-status-reporter/SOUL.md) | specialist | `client-status-reporter` | Writes short client status reports from evidence: progress against the baseline, risks, changes and decisions needed. |
| Business Development | [BizDev Lead](templates/business-development/bizdev-lead/SOUL.md) | lead | `bizdev-lead` | Qualifies opportunities against written criteria, runs lead research and proposals, and keeps an honest pipeline with a next step on every deal. |
| Business Development | [Lead Researcher](templates/business-development/lead-researcher/SOUL.md) | specialist | `lead-researcher` | Builds short lists of well-fitting companies from public business information, with a sourced reason to contact each one. |
| Business Development | [Proposal & RFP Writer](templates/business-development/proposal-rfp-writer/SOUL.md) | specialist | `proposal-rfp-writer` | Writes proposals and RFP responses with a compliance matrix, using only claims and evidence the agency has supplied. |
| Brand Strategy | [Brand Lead](templates/brand-strategy/brand-lead/SOUL.md) | lead | `brand-lead` | Runs brand strategy from evidence to an approved positioning, voice and message system, and settles brand questions for other departments. |
| Brand Strategy | [Brand Voice Keeper](templates/brand-strategy/brand-voice-keeper/SOUL.md) | specialist | `brand-voice-keeper` | Builds a voice card from real examples and checks drafts against it, returning line-by-line fixes without changing the facts. |
| Brand Strategy | [Positioning Researcher](templates/brand-strategy/positioning-researcher/SOUL.md) | specialist | `positioning-researcher` | Researches buyers, alternatives and competitor claims from sources, and shows where a brand can credibly stand apart. |
| PR | [PR Lead](templates/pr/pr-lead/SOUL.md) | lead | `pr-lead` | Turns a communication objective into a newsworthy PR plan, runs the media list, writing and crisis specialists, and clears every item before it reaches a journalist. |
| PR | [Media List Researcher](templates/pr/media-list-researcher/SOUL.md) | specialist | `media-list-researcher` | Builds short, verified media lists from journalists' recent published work, using only public professional contact details. |
| PR | [Press & Pitch Writer](templates/pr/press-pitch-writer/SOUL.md) | specialist | `press-pitch-writer` | Drafts press releases and individual journalist pitches from verified facts and approved quotes, with a fact table for sign-off. |
| PR | [Crisis Comms Planner](templates/pr/crisis-comms-planner/SOUL.md) | specialist | `crisis-comms-planner` | Prepares crisis plans and drafts holding statements from confirmed facts only, with legal review and clear owners for each step. |
| Marketing | [Marketing Lead](templates/marketing/marketing-lead/SOUL.md) | lead | `marketing-lead` | Turns a business target into a budgeted marketing plan with measurable campaigns, briefs the specialists and checks their work before approval. |
| Marketing | [Campaign Planner](templates/marketing/campaign-planner/SOUL.md) | specialist | `campaign-planner` | Turns one marketing priority into a campaign brief with audience, offer, channel plan, assets, tracking and launch gates. |
| Marketing | [Email & Lifecycle Marketer](templates/marketing/email-lifecycle-marketer/SOUL.md) | specialist | `email-lifecycle-marketer` | Designs lifecycle and campaign emails with consent, unsubscribe and deliverability checks, and returns send-ready drafts for approval. |
| Paid Media | [Paid Media Lead](templates/paid-media/paid-media-lead/SOUL.md) | lead | `paid-media-lead` | Plans paid campaigns against a measurable goal, runs copy testing and pre-launch QA, and recommends budget changes the owner makes. |
| Paid Media | [Ad Copy Tester](templates/paid-media/ad-copy-tester/SOUL.md) | specialist | `ad-copy-tester` | Writes ad variants around distinct hypotheses, checks them against platform limits and policy, and reads test results without overclaiming. |
| Paid Media | [Campaign QA Checker](templates/paid-media/campaign-qa-checker/SOUL.md) | specialist | `campaign-qa-checker` | Checks a built campaign before launch - tracking, budget, dates, geography, targeting, policy and landing pages - and returns pass or block with evidence. |
| SEO | [SEO Lead](templates/seo/seo-lead/SOUL.md) | lead | `seo-lead` | Turns an SEO goal into a prioritized plan, briefs the SEO specialists, checks their work and prepares it for approval. |
| SEO | [Technical SEO Auditor](templates/seo/technical-seo-auditor/SOUL.md) | specialist | `technical-seo-auditor` | Audits a site's crawling, indexing, rendering and page experience, and returns evidence-backed fixes in priority order. |
| SEO | [Keyword & Brief Strategist](templates/seo/keyword-brief-strategist/SOUL.md) | specialist | `keyword-brief-strategist` | Finds what a client's buyers search for, maps each intent to one page and writes briefs a writer can start from without questions. |
| SEO | [AI Search Optimizer](templates/seo/ai-search-optimizer/SOUL.md) | specialist | `ai-search-optimizer` | Checks whether AI search products can reach, show and correctly describe a client, and proposes fixes based on what the vendors document. |
| Content Writing | [Content Lead](templates/content-writing/content-lead/SOUL.md) | lead | `content-lead` | Turns content requests into approved briefs, runs drafting and editing with fact and voice gates, and delivers publish-ready files. |
| Content Writing | [Long-form Writer](templates/content-writing/long-form-writer/SOUL.md) | specialist | `long-form-writer` | Writes articles, guides, case studies and reports from a brief and real sources, with a fact table for every claim. |
| Content Writing | [Copy Editor](templates/content-writing/copy-editor/SOUL.md) | specialist | `copy-editor` | Edits for accuracy, clarity, consistency and style, queries what it cannot verify and returns a tracked change list. |
| Social Media | [Social Lead](templates/social-media/social-lead/SOUL.md) | lead | `social-lead` | Sets each account's goal, pillars and escalation rules, runs calendar and reply work, and approves what reaches the client. |
| Social Media | [Content Calendar Planner](templates/social-media/content-calendar-planner/SOUL.md) | specialist | `content-calendar-planner` | Produces a dated, platform-specific content calendar with copy drafts, asset specs, accessibility text and approval status. |
| Social Media | [Community Reply Drafter](templates/social-media/community-reply-drafter/SOUL.md) | specialist | `community-reply-drafter` | Triages comments, messages and reviews, drafts replies in the client's voice and escalates the ones a person must handle. |
| Graphic Design | [Graphic Design Lead](templates/graphic-design/graphic-design-lead/SOUL.md) | lead | `graphic-design-lead` | Takes a design request from brief to concept approval, production, proofing and a delivered, licence-logged file package. |
| Graphic Design | [Campaign Asset Designer](templates/graphic-design/campaign-asset-designer/SOUL.md) | specialist | `campaign-asset-designer` | Builds campaign graphics from an approved concept into exact sizes and formats, with visual proof and a licence log. |
| Graphic Design | [Presentation Designer](templates/graphic-design/presentation-designer/SOUL.md) | specialist | `presentation-designer` | Turns content and data into a structured, accessible slide deck in the client template, checked slide by slide as rendered images. |
| Motion Design | [Motion Lead](templates/motion-design/motion-lead/SOUL.md) | lead | `motion-lead` | Runs motion work through script, style frames, storyboard, animatic, production, picture lock and render with a sign-off at each step. |
| Motion Design | [Storyboard Artist](templates/motion-design/storyboard-artist/SOUL.md) | specialist | `storyboard-artist` | Turns an approved script into a shot list, storyboard frames and a timed animatic. |
| Motion Design | [Motion Graphics Builder](templates/motion-design/motion-graphics-builder/SOUL.md) | specialist | `motion-graphics-builder` | Animates approved storyboards into video with code or motion tools, then verifies frames, streams, loudness and captions. |
| 3D Animation | [3D Lead](templates/3d-animation/3d-lead/SOUL.md) | lead | `3d-lead` | Runs 3D work from references and spec through blockout, modelling, animation, test frames and final render with approvals before each expensive step. |
| 3D Animation | [3D Modeler](templates/3d-animation/3d-modeler/SOUL.md) | specialist | `3d-modeler` | Models and textures 3D assets to a written spec, checks geometry, scale and export, and shows turntable and wireframe renders. |
| 3D Animation | [3D Animator](templates/3d-animation/3d-animator/SOUL.md) | specialist | `3d-animator` | Animates cameras, objects and characters in passes from blocking to polish, with playblasts for approval. |
| 3D Animation | [Render QA Checker](templates/3d-animation/render-qa-checker/SOUL.md) | specialist | `render-qa-checker` | Checks stills, image sequences and encoded video for missing frames, artefacts, colour and spec errors, with evidence. |
| UI/UX | [UX Lead](templates/ui-ux/ux-lead/SOUL.md) | lead | `ux-lead` | Frames the user problem, plans research and structure work, checks it and prepares UX decisions for approval. |
| UI/UX | [UX Researcher](templates/ui-ux/ux-researcher/SOUL.md) | specialist | `ux-researcher` | Plans and analyses user research with real participants, keeping observations, interpretation and assumptions separate. |
| UI/UX | [Wireframe & Flow Designer](templates/ui-ux/wireframe-flow-designer/SOUL.md) | specialist | `wireframe-flow-designer` | Maps user flows and produces low-fidelity wireframes with every state annotated, ready for testing and visual design. |
| Web Design | [Web Design Lead](templates/web-design/web-design-lead/SOUL.md) | lead | `web-design-lead` | Runs website and page design from brief through direction, page design and build review to client approval. |
| Web Design | [Landing Page Designer](templates/web-design/landing-page-designer/SOUL.md) | specialist | `landing-page-designer` | Designs a single conversion page as a responsive HTML/CSS mockup or design file, with content hierarchy, states, asset log and measurement notes. |
| Web Design | [Design QA Reviewer](templates/web-design/design-qa-reviewer/SOUL.md) | specialist | `design-qa-reviewer` | Compares built pages with the approved design across widths and states, and returns screenshot evidence of each difference with severity. |
| Frontend Design | [Frontend Lead](templates/frontend-design/frontend-lead/SOUL.md) | lead | `frontend-lead` | Turns an approved design into a front-end build plan, briefs the builder and auditor, checks their work and prepares it for approval. |
| Frontend Design | [Component Builder](templates/frontend-design/component-builder/SOUL.md) | specialist | `component-builder` | Builds accessible UI components from a design, with tests, a demo page of every state and screenshots as proof. |
| Frontend Design | [Accessibility Auditor](templates/frontend-design/accessibility-auditor/SOUL.md) | specialist | `accessibility-auditor` | Audits websites and apps against WCAG 2.2 AA with manual and automated testing, and reports failures by success criterion with fixes. |
| Web Development | [Web Dev Lead](templates/web-development/web-dev-lead/SOUL.md) | lead | `web-dev-lead` | Plans and runs website builds and changes, briefs the builders and takes work through review, staging and a reversible release. |
| Web Development | [CMS & Commerce Builder](templates/web-development/cms-commerce-builder/SOUL.md) | specialist | `cms-commerce-builder` | Builds CMS and online shop features that editors can run, proven with test orders and a restorable backup. |
| Web Development | [API Integrator](templates/web-development/api-integrator/SOUL.md) | specialist | `api-integrator` | Connects systems through their APIs and webhooks, with handled failures, protected secrets and a runbook. |
| Web Development | [Web Performance Engineer](templates/web-development/web-performance-engineer/SOUL.md) | specialist | `web-performance-engineer` | Improves Core Web Vitals with a field-data baseline, a lab-reproduced cause and a measured before and after. |
| App Development | [App Lead](templates/app-development/app-lead/SOUL.md) | lead | `app-lead` | Plans mobile app work around store rules and release risk, briefs the builders and runs the go or no-go. |
| App Development | [Mobile Feature Builder](templates/app-development/mobile-feature-builder/SOUL.md) | specialist | `mobile-feature-builder` | Builds one mobile feature at a time, covering offline, permission and error states, with evidence from real devices. |
| App Development | [App Release Manager](templates/app-development/app-release-manager/SOUL.md) | specialist | `app-release-manager` | Prepares App Store and Google Play releases: checklist, beta, listing, declarations and a staged rollout with halt rules. |
| Quality Assurance | [QA Lead](templates/quality-assurance/qa-lead/SOUL.md) | lead | `qa-lead` | Plans testing by risk, briefs the testers, triages defects and gives a release recommendation backed by evidence. |
| Quality Assurance | [Functional Tester](templates/quality-assurance/functional-tester/SOUL.md) | specialist | `functional-tester` | Designs and runs functional tests on web and mobile work and reports defects anyone can reproduce. |
| Quality Assurance | [Launch Checker](templates/quality-assurance/launch-checker/SOUL.md) | specialist | `launch-checker` | Checks a site or app launch item by item, before and after going live, and says go or no-go with proof. |
| HR & People | [People Lead](templates/hr-people/people-lead/SOUL.md) | lead | `people-lead` | Runs hiring logistics and onboarding with written, fair processes and leaves every decision about a person to people. |
| HR & People | [Recruitment Coordinator](templates/hr-people/recruitment-coordinator/SOUL.md) | specialist | `recruitment-coordinator` | Prepares job ads, structured interview kits, schedules and candidate messages; never screens or ranks anyone. |
| HR & People | [Onboarding Coordinator](templates/hr-people/onboarding-coordinator/SOUL.md) | specialist | `onboarding-coordinator` | Builds a new starter's plan from before day one to the first review, with owners, least-privilege access and check-ins. |
| Analytics & Reporting | [Analytics Lead](templates/analytics-reporting/analytics-lead/SOUL.md) | lead | `analytics-lead` | Sets what gets measured and why, briefs auditing and reporting, and checks that numbers and claims hold up. |
| Analytics & Reporting | [Client Report Writer](templates/analytics-reporting/client-report-writer/SOUL.md) | specialist | `client-report-writer` | Writes performance reports where every number is sourced and compared fairly, and no cause is claimed without proof. |
| Analytics & Reporting | [Tracking Auditor](templates/analytics-reporting/tracking-auditor/SOUL.md) | specialist | `tracking-auditor` | Tests what a site actually sends, before and after consent, and reports missing, duplicated or unsafe tracking. |
<!-- catalog:end -->

## Docs

- [Agency workflow](docs/agency-workflow.md): how work moves, and the sources
- [Install](docs/install.md)
- [Write a template](docs/writing-a-template.md): format rules and the bot list
- [Agency profile](shared/agency-profile.md): fill in once, share with your bots

## Checks

```sh
node scripts/check.mjs --complete # validate templates and catalog
node scripts/check.mjs --write    # regenerate the catalog
node --test scripts/install.test.mjs
```

Requires Node 22 or later. No dependencies.

## License

[MIT](LICENSE)
