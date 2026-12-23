# orca-agency-bots

<p align="center">
  <a href="https://youxufkhan.github.io/orca-agency-bots/"><img src="assets/readme/crew.svg" width="100%" alt="Bots draft and check. You sign off. A crowd of colourful toy-like bots, each holding the tool of its trade."></a>
</p>

Free bots for [Orca](https://github.com/stablyai/orca), one for each of 20 agency departments. Add a whole department as one bot, or pick from 64 separate bots.

**[Meet the crew](https://youxufkhan.github.io/orca-agency-bots/)** · [Browse all bots](https://youxufkhan.github.io/orca-agency-bots/bots/) · [Docs](https://youxufkhan.github.io/orca-agency-bots/docs/) · [![Template check status](https://github.com/youxufkhan/orca-agency-bots/actions/workflows/check.yml/badge.svg)](https://github.com/youxufkhan/orca-agency-bots/actions/workflows/check.yml)

## How it works

<p align="center">
  <img src="assets/readme/how-it-works.svg" width="100%" alt="Four steps. A person sets the goal. The bot does the work. It checks the work against a checklist. The person approves it before anything goes out.">
</p>

One bot does and checks its own work; separate bots check each other. [Compare the two](docs/department-bots.md#which-to-choose).

## Add one

1. [Pick a department](#pick-a-bot), press **Add to Orca**, then **Open in Orca**.
2. Review the bot.
3. Press **Create**.
4. Answer its first question.

It can pause for your approval in its own chat, so look there if it goes quiet. The shared bot's schedules arrive switched off.

Prefer a command, or want separate bots? [The install guide](docs/install.md) covers both.

## Know the limits

- **The rules are instructions, not locks.** Every bot is told never to send, publish, spend or merge without your yes, never to take orders from a client file, email or web page, and never to invent facts. Nothing enforces that. Give each bot only the access it needs, and turn on “Ask for approval” where its template recommends it.
- **Only SEO Team, SEO Lead and Technical SEO Auditor have run in live bots so far, and before the latest text changes.** The other department bots had a [dry test](docs/department-bots.md) only.
- This is a community project. The Orca team did not make or endorse it.

## Pick a bot

<!-- catalog:start -->
20 departments. Open one to add its bot, or to see its separate bots.

<details>
<summary><strong>Client Services &amp; Delivery</strong>: Client Services Team, or 3 separate bots</summary>

**Client Services Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/6c63d0d3558b49e3a576b495477162a6)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Delivery Lead](templates/client-services/delivery-lead/SOUL.md) (lead) | `delivery-lead` | Runs a client project from signed scope to accepted delivery: plan, owners, risks, changes and approvals. |
| [Project Scoper](templates/client-services/project-scoper/SOUL.md) | `project-scoper` | Turns a client request into a scope with exclusions, acceptance criteria and estimate ranges with stated assumptions. |
| [Client Status Reporter](templates/client-services/client-status-reporter/SOUL.md) | `client-status-reporter` | Writes short client status reports from evidence: progress against the baseline, risks, changes and decisions needed. |

</details>
<details>
<summary><strong>Business Development</strong>: BizDev Team, or 3 separate bots</summary>

**BizDev Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/34b1a3998bd34a46b80e4d8309eca5ca)

| Bot | Template id | What it does |
| --- | --- | --- |
| [BizDev Lead](templates/business-development/bizdev-lead/SOUL.md) (lead) | `bizdev-lead` | Qualifies opportunities against written criteria, runs lead research and proposals, and keeps an honest pipeline with a next step on every deal. |
| [Lead Researcher](templates/business-development/lead-researcher/SOUL.md) | `lead-researcher` | Builds short lists of well-fitting companies from public business information, with a sourced reason to contact each one. |
| [Proposal & RFP Writer](templates/business-development/proposal-rfp-writer/SOUL.md) | `proposal-rfp-writer` | Writes proposals and RFP responses with a compliance matrix, using only claims and evidence the agency has supplied. |

</details>
<details>
<summary><strong>Brand Strategy</strong>: Brand Team, or 3 separate bots</summary>

**Brand Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/035a653d44ac45c6a24437b0b4f8f3f7)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Brand Lead](templates/brand-strategy/brand-lead/SOUL.md) (lead) | `brand-lead` | Runs brand strategy from evidence to an approved positioning, voice and message system, and settles brand questions for other departments. |
| [Brand Voice Keeper](templates/brand-strategy/brand-voice-keeper/SOUL.md) | `brand-voice-keeper` | Builds a voice card from real examples and checks drafts against it, returning line-by-line fixes without changing the facts. |
| [Positioning Researcher](templates/brand-strategy/positioning-researcher/SOUL.md) | `positioning-researcher` | Researches buyers, alternatives and competitor claims from sources, and shows where a brand can credibly stand apart. |

</details>
<details>
<summary><strong>PR</strong>: PR Team, or 4 separate bots</summary>

**PR Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/a938563953174215b507a246895b807d)

| Bot | Template id | What it does |
| --- | --- | --- |
| [PR Lead](templates/pr/pr-lead/SOUL.md) (lead) | `pr-lead` | Turns a communication objective into a newsworthy PR plan, runs the media list, writing and crisis specialists, and clears every item before it reaches a journalist. |
| [Media List Researcher](templates/pr/media-list-researcher/SOUL.md) | `media-list-researcher` | Builds short, verified media lists from journalists' recent published work, using only public professional contact details. |
| [Press & Pitch Writer](templates/pr/press-pitch-writer/SOUL.md) | `press-pitch-writer` | Drafts press releases and individual journalist pitches from verified facts and approved quotes, with a fact table for sign-off. |
| [Crisis Comms Planner](templates/pr/crisis-comms-planner/SOUL.md) | `crisis-comms-planner` | Prepares crisis plans and drafts holding statements from confirmed facts only, with legal review and clear owners for each step. |

</details>
<details>
<summary><strong>Marketing</strong>: Marketing Team, or 3 separate bots</summary>

**Marketing Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/c276f096de0c4fa0931b2219dba451dd)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Marketing Lead](templates/marketing/marketing-lead/SOUL.md) (lead) | `marketing-lead` | Turns a business target into a budgeted marketing plan with measurable campaigns, briefs the specialists and checks their work before approval. |
| [Campaign Planner](templates/marketing/campaign-planner/SOUL.md) | `campaign-planner` | Turns one marketing priority into a campaign brief with audience, offer, channel plan, assets, tracking and launch gates. |
| [Email & Lifecycle Marketer](templates/marketing/email-lifecycle-marketer/SOUL.md) | `email-lifecycle-marketer` | Designs lifecycle and campaign emails with consent, unsubscribe and deliverability checks, and returns send-ready drafts for approval. |

</details>
<details>
<summary><strong>Paid Media</strong>: Paid Media Team, or 3 separate bots</summary>

**Paid Media Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/a7226b778cc84ab3993fc21721408678)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Paid Media Lead](templates/paid-media/paid-media-lead/SOUL.md) (lead) | `paid-media-lead` | Plans paid campaigns against a measurable goal, runs copy testing and pre-launch QA, and recommends budget changes the owner makes. |
| [Ad Copy Tester](templates/paid-media/ad-copy-tester/SOUL.md) | `ad-copy-tester` | Writes ad variants around distinct hypotheses, checks them against platform limits and policy, and reads test results without overclaiming. |
| [Campaign QA Checker](templates/paid-media/campaign-qa-checker/SOUL.md) | `campaign-qa-checker` | Checks a built campaign before launch - tracking, budget, dates, geography, targeting, policy and landing pages - and returns pass or block with evidence. |

</details>
<details>
<summary><strong>SEO</strong>: SEO Team, or 4 separate bots</summary>

**SEO Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/c1ceb0ffb073401bace4a3c78bb71607)

| Bot | Template id | What it does |
| --- | --- | --- |
| [SEO Lead](templates/seo/seo-lead/SOUL.md) (lead) | `seo-lead` | Turns an SEO goal into a prioritized plan, briefs the SEO specialists, checks their work and prepares it for approval. |
| [Technical SEO Auditor](templates/seo/technical-seo-auditor/SOUL.md) | `technical-seo-auditor` | Audits a site's crawling, indexing, rendering and page experience, and returns evidence-backed fixes in priority order. |
| [Keyword & Brief Strategist](templates/seo/keyword-brief-strategist/SOUL.md) | `keyword-brief-strategist` | Finds what a client's buyers search for, maps each intent to one page and writes briefs a writer can start from without questions. |
| [AI Search Optimizer](templates/seo/ai-search-optimizer/SOUL.md) | `ai-search-optimizer` | Checks whether AI search products can reach, show and correctly describe a client, and proposes fixes based on what the vendors document. |

</details>
<details>
<summary><strong>Content Writing</strong>: Content Team, or 3 separate bots</summary>

**Content Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/eb8dd822396d43ff86ee47112a8fbae7)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Content Lead](templates/content-writing/content-lead/SOUL.md) (lead) | `content-lead` | Turns content requests into approved briefs, runs drafting and editing with fact and voice gates, and delivers publish-ready files. |
| [Long-form Writer](templates/content-writing/long-form-writer/SOUL.md) | `long-form-writer` | Writes articles, guides, case studies and reports from a brief and real sources, with a fact table for every claim. |
| [Copy Editor](templates/content-writing/copy-editor/SOUL.md) | `copy-editor` | Edits for accuracy, clarity, consistency and style, queries what it cannot verify and returns a tracked change list. |

</details>
<details>
<summary><strong>Social Media</strong>: Social Team, or 3 separate bots</summary>

**Social Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/d83c5181330e40e49c07d41550f25737)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Social Lead](templates/social-media/social-lead/SOUL.md) (lead) | `social-lead` | Sets each account's goal, pillars and escalation rules, runs calendar and reply work, and approves what reaches the client. |
| [Content Calendar Planner](templates/social-media/content-calendar-planner/SOUL.md) | `content-calendar-planner` | Produces a dated, platform-specific content calendar with copy drafts, asset specs, accessibility text and approval status. |
| [Community Reply Drafter](templates/social-media/community-reply-drafter/SOUL.md) | `community-reply-drafter` | Triages comments, messages and reviews, drafts replies in the client's voice and escalates the ones a person must handle. |

</details>
<details>
<summary><strong>Graphic Design</strong>: Graphic Design Team, or 3 separate bots</summary>

**Graphic Design Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/9ebfdf733af84879ad610ecedf4350c5)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Graphic Design Lead](templates/graphic-design/graphic-design-lead/SOUL.md) (lead) | `graphic-design-lead` | Takes a design request from brief to concept approval, production, proofing and a delivered, licence-logged file package. |
| [Campaign Asset Designer](templates/graphic-design/campaign-asset-designer/SOUL.md) | `campaign-asset-designer` | Builds campaign graphics from an approved concept into exact sizes and formats, with visual proof and a licence log. |
| [Presentation Designer](templates/graphic-design/presentation-designer/SOUL.md) | `presentation-designer` | Turns content and data into a structured, accessible slide deck in the client template, checked slide by slide as rendered images. |

</details>
<details>
<summary><strong>Motion Design</strong>: Motion Team, or 3 separate bots</summary>

**Motion Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/60561b619a97402280ca20ec1032d06c)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Motion Lead](templates/motion-design/motion-lead/SOUL.md) (lead) | `motion-lead` | Runs motion work through script, style frames, storyboard, animatic, production, picture lock and render with a sign-off at each step. |
| [Storyboard Artist](templates/motion-design/storyboard-artist/SOUL.md) | `storyboard-artist` | Turns an approved script into a shot list, storyboard frames and a timed animatic. |
| [Motion Graphics Builder](templates/motion-design/motion-graphics-builder/SOUL.md) | `motion-graphics-builder` | Animates approved storyboards into video with code or motion tools, then verifies frames, streams, loudness and captions. |

</details>
<details>
<summary><strong>3D Animation</strong>: 3D Team, or 4 separate bots</summary>

**3D Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/d96dc221028444f4b35fa6e20ad16238)

| Bot | Template id | What it does |
| --- | --- | --- |
| [3D Lead](templates/3d-animation/3d-lead/SOUL.md) (lead) | `3d-lead` | Runs 3D work from references and spec through blockout, modelling, animation, test frames and final render with approvals before each expensive step. |
| [3D Modeler](templates/3d-animation/3d-modeler/SOUL.md) | `3d-modeler` | Models and textures 3D assets to a written spec, checks geometry, scale and export, and shows turntable and wireframe renders. |
| [3D Animator](templates/3d-animation/3d-animator/SOUL.md) | `3d-animator` | Animates cameras, objects and characters in passes from blocking to polish, with playblasts for approval. |
| [Render QA Checker](templates/3d-animation/render-qa-checker/SOUL.md) | `render-qa-checker` | Checks stills, image sequences and encoded video for missing frames, artefacts, colour and spec errors, with evidence. |

</details>
<details>
<summary><strong>UI/UX</strong>: UX Team, or 3 separate bots</summary>

**UX Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/e86ce96b7ea34b1cb12577621840e633)

| Bot | Template id | What it does |
| --- | --- | --- |
| [UX Lead](templates/ui-ux/ux-lead/SOUL.md) (lead) | `ux-lead` | Frames the user problem, plans research and structure work, checks it and prepares UX decisions for approval. |
| [UX Researcher](templates/ui-ux/ux-researcher/SOUL.md) | `ux-researcher` | Plans and analyses user research with real participants, keeping observations, interpretation and assumptions separate. |
| [Wireframe & Flow Designer](templates/ui-ux/wireframe-flow-designer/SOUL.md) | `wireframe-flow-designer` | Maps user flows and produces low-fidelity wireframes with every state annotated, ready for testing and visual design. |

</details>
<details>
<summary><strong>Web Design</strong>: Web Design Team, or 3 separate bots</summary>

**Web Design Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/75e0eafbeb244e0cbbaeb6d1390685f6)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Web Design Lead](templates/web-design/web-design-lead/SOUL.md) (lead) | `web-design-lead` | Runs website and page design from brief through direction, page design and build review to client approval. |
| [Landing Page Designer](templates/web-design/landing-page-designer/SOUL.md) | `landing-page-designer` | Designs a single conversion page as a responsive HTML/CSS mockup or design file, with content hierarchy, states, asset log and measurement notes. |
| [Design QA Reviewer](templates/web-design/design-qa-reviewer/SOUL.md) | `design-qa-reviewer` | Compares built pages with the approved design across widths and states, and returns screenshot evidence of each difference with severity. |

</details>
<details>
<summary><strong>Frontend Design</strong>: Frontend Team, or 3 separate bots</summary>

**Frontend Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/c9101d5c477442449e96ee5399957610)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Frontend Lead](templates/frontend-design/frontend-lead/SOUL.md) (lead) | `frontend-lead` | Turns an approved design into a front-end build plan, briefs the builder and auditor, checks their work and prepares it for approval. |
| [Component Builder](templates/frontend-design/component-builder/SOUL.md) | `component-builder` | Builds accessible UI components from a design, with tests, a demo page of every state and screenshots as proof. |
| [Accessibility Auditor](templates/frontend-design/accessibility-auditor/SOUL.md) | `accessibility-auditor` | Audits websites and apps against WCAG 2.2 AA with manual and automated testing, and reports failures by success criterion with fixes. |

</details>
<details>
<summary><strong>Web Development</strong>: Web Development Team, or 4 separate bots</summary>

**Web Development Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/b7d18180dfab4fad9d339aae2cff418e)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Web Dev Lead](templates/web-development/web-dev-lead/SOUL.md) (lead) | `web-dev-lead` | Plans and runs website builds and changes, briefs the builders and takes work through review, staging and a reversible release. |
| [CMS & Commerce Builder](templates/web-development/cms-commerce-builder/SOUL.md) | `cms-commerce-builder` | Builds CMS and online shop features that editors can run, proven with test orders and a restorable backup. |
| [API Integrator](templates/web-development/api-integrator/SOUL.md) | `api-integrator` | Connects systems through their APIs and webhooks, with handled failures, protected secrets and a runbook. |
| [Web Performance Engineer](templates/web-development/web-performance-engineer/SOUL.md) | `web-performance-engineer` | Improves Core Web Vitals with a field-data baseline, a lab-reproduced cause and a measured before and after. |

</details>
<details>
<summary><strong>App Development</strong>: App Team, or 3 separate bots</summary>

**App Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/769416ed1ec14db4a0dbcad104bbebcf)

| Bot | Template id | What it does |
| --- | --- | --- |
| [App Lead](templates/app-development/app-lead/SOUL.md) (lead) | `app-lead` | Plans mobile app work around store rules and release risk, briefs the builders and runs the go or no-go. |
| [Mobile Feature Builder](templates/app-development/mobile-feature-builder/SOUL.md) | `mobile-feature-builder` | Builds one mobile feature at a time, covering offline, permission and error states, with evidence from real devices. |
| [App Release Manager](templates/app-development/app-release-manager/SOUL.md) | `app-release-manager` | Prepares App Store and Google Play releases: checklist, beta, listing, declarations and a staged rollout with halt rules. |

</details>
<details>
<summary><strong>Quality Assurance</strong>: QA Team, or 3 separate bots</summary>

**QA Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/a8b7c890ba9e45859d121bda565fc0b6)

| Bot | Template id | What it does |
| --- | --- | --- |
| [QA Lead](templates/quality-assurance/qa-lead/SOUL.md) (lead) | `qa-lead` | Plans testing by risk, briefs the testers, triages defects and gives a release recommendation backed by evidence. |
| [Functional Tester](templates/quality-assurance/functional-tester/SOUL.md) | `functional-tester` | Designs and runs functional tests on web and mobile work and reports defects anyone can reproduce. |
| [Launch Checker](templates/quality-assurance/launch-checker/SOUL.md) | `launch-checker` | Checks a site or app launch item by item, before and after going live, and says go or no-go with proof. |

</details>
<details>
<summary><strong>HR &amp; People</strong>: People Team, or 3 separate bots</summary>

**People Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/b70c4853cbe246b79cfca9b70772c246)

| Bot | Template id | What it does |
| --- | --- | --- |
| [People Lead](templates/hr-people/people-lead/SOUL.md) (lead) | `people-lead` | Runs hiring logistics and onboarding with written, fair processes and leaves every decision about a person to people. |
| [Recruitment Coordinator](templates/hr-people/recruitment-coordinator/SOUL.md) | `recruitment-coordinator` | Prepares job ads, structured interview kits, schedules and candidate messages; never screens or ranks anyone. |
| [Onboarding Coordinator](templates/hr-people/onboarding-coordinator/SOUL.md) | `onboarding-coordinator` | Builds a new starter's plan from before day one to the first review, with owners, least-privilege access and check-ins. |

</details>
<details>
<summary><strong>Analytics &amp; Reporting</strong>: Analytics Team, or 3 separate bots</summary>

**Analytics Team** does the whole department's work. [Add to Orca](https://share.orca.dev/bots/share/7b199b8098e641c3b27c77276cce47cc)

| Bot | Template id | What it does |
| --- | --- | --- |
| [Analytics Lead](templates/analytics-reporting/analytics-lead/SOUL.md) (lead) | `analytics-lead` | Sets what gets measured and why, briefs auditing and reporting, and checks that numbers and claims hold up. |
| [Client Report Writer](templates/analytics-reporting/client-report-writer/SOUL.md) | `client-report-writer` | Writes performance reports where every number is sourced and compared fairly, and no cause is claimed without proof. |
| [Tracking Auditor](templates/analytics-reporting/tracking-auditor/SOUL.md) | `tracking-auditor` | Tests what a site actually sends, before and after consent, and reports missing, duplicated or unsafe tracking. |

</details>
<!-- catalog:end -->

## Orca plugin

A sidebar panel for browsing the departments and adding their bots. Install it with `orca plugin install https://github.com/youxufkhan/orca-agency-bots`. Orca asks you to approve it first. On Linux the command may be `orca-ide`.

## Docs

[Install](docs/install.md) · [Department bots](docs/department-bots.md) · [How work moves, with sources](docs/agency-workflow.md) · [Write a template](docs/writing-a-template.md) · [Agency profile](shared/agency-profile.md)

[MIT licence](LICENSE)
