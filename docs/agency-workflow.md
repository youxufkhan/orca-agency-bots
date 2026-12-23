# Agency workflow

The operating model behind the templates, and where its rules come from. Sources were opened in December 2026. Vendor documentation and policies change; recheck before relying on a detail.

## How work moves

The five stages below are a working convention. The guides cited for them are vendor and consultancy articles, not standards.

| Stage | What the templates do | What the guides say |
| --- | --- | --- |
| Intake | Goal, audience, deliverable, constraints, approver, deadline | Workzone puts a brief with goals, audience, deliverables and timeline at intake [2] |
| Strategy | The brief is approved before production starts | Workzone: lock direction before production, or revisions are built into the timeline [2]. Dribbble: production should start only when the brief is complete [1] |
| Production | One owner per deliverable | Dribbble: give every stage an entry condition, an exit condition and a decision owner [1] |
| Review | Internal QA against a written checklist before the client sees anything | Workzone lists creative review, strategy validation and QA before client review [2] |
| Delivery | One named approver; nothing ships without their yes | Dribbble separates file checks, content approval and permission to release [1] |

The written checklist per specialist and the owner's yes before anything leaves are our own rules.

## Handoffs

A handoff is complete when the receiver can start work without asking a question [1]. Templates ask for goal, inputs, constraints, deliverable, done-means and deadline.

The department lead checks the brief, hands work to specialists, reviews each return against the specialist's checklist and puts the result up for approval. If a specialist is not installed, the lead says so and does the work, or offers to create that bot. This is house practice.

## Sales to delivery

Bitrix24 describes a formal transfer of documented scope, approvals, ownership, dependencies and open risks, which delivery accepts, rejects with a reason, or accepts with conditions before work starts [5]. In the templates, BizDev hands a written brief to Client Services.

## Agency structure

Guides describe several structures [3][4]:

- **Departments:** teams by function under department heads (AgencyAnalytics calls this traditional).
- **Pods:** small cross-functional teams, each serving its own set of clients. Sakas puts them at typically 3 to 6 people.
- **Hybrid (matrix):** specialists belong to a department and also work on client or project teams.

Sakas also lists flat, on-demand (mostly freelance) and homegrown structures [4]. The templates are organised by department with one lead each. That is our choice; install only the bots a pod or a small team needs.

## How departments connect

A typical route, not a required one. This diagram is house practice.

```mermaid
flowchart LR
  BD[Business Development] --> CS[Client Services]
  CS --> ST[Brand Strategy, UI/UX]
  ST --> PR[Content, Design, Motion, 3D]
  ST --> BU[Web Design, Frontend, Web and App Development]
  PR --> CH[SEO, PR, Marketing, Social, Paid Media]
  BU --> QA[Quality Assurance]
  QA --> CH
  CH --> AN[Analytics and Reporting]
  AN --> CS
  HR[HR and People] -. supports .-> CS
```

## Motion and 3D approvals

Studio Liddell's guide puts script, visual development, storyboards and an animatic in pre-production, where approvals cost least, ahead of production and post-production [6]. The templates add sign-off at picture lock and before the final render; that is house practice.

## Guides cited above

1. [Creative production workflow](https://dribbble.com/resources/guides/creative-production-workflow) (Dribbble; works through a hypothetical campaign)
2. [Agency workflow explained](https://www.workzone.com/blog/agency-workflow-process-creative-teams/) (Workzone)
3. [What is the ideal marketing agency structure?](https://agencyanalytics.com/blog/agency-structure) (AgencyAnalytics)
4. [Agency team structure](https://sakasandcompany.com/team-structure/) (Sakas & Company)
5. [From promise to delivery](https://www.bitrix24.com/articles/promise-to-delivery-handoff-scope-trust.php) (Bitrix24)
6. [The animation production pipeline](https://studioliddell.com/news/the-animation-production-pipeline-a-complete-guide) (Studio Liddell)

## What is house practice

The step order, review gates, checklists and output formats in every department are our own working method. The sources below back specific rules inside them, not the whole workflow.

- No outside source at all: lead qualification, proposals and RFPs, positioning research, and the Client Status Reporter's status definitions.
- Numbers marked "house rule" in a skill are our choices. Change them to suit your agency.
- Crisis comms: the advice against over-reassuring is working practice, not from the CDC introduction cited.
- No ad platform sizes are written into any bot; bots read the current specification when they run.

## Known gaps

- ICO (UK regulator) pages could not be opened. No UK-specific consent or recruitment rule rests on them; have a qualified person check, including how sole traders are treated for email marketing.
- APMP and SPJ material could not be opened and is not used.
- App store rules (API levels, tester requirements, vitals thresholds, phased release) and ad platform policies change often. The skills say to re-read the current page.
- Print values (300 ppi, 3 mm bleed) are house rules with no prepress source. Confirm with your printer.
- Email rules cover the US and UK only.
- Accessibility tool limits and EU AI Act Article 50 dates should be rechecked before use.
- EU AI Act and GDPR article links point to unofficial mirrors.

## Sources by department

### Client services

- [How do project managers control the decision to make a change](https://apm.org.uk/blog/how-do-project-managers-control-the-decision-to-make-a-change) (APM)
- [The Scrum Guide](https://scrumguides.org/scrum-guide.html) (Definition of Done, transparency)
- [Governance principles for agile service delivery](https://www.gov.uk/service-manual/agile-delivery/governance-principles-for-agile-service-delivery) (GOV.UK)
- [GAO Cost Estimating and Assessment Guide, summary page](https://www.gao.gov/products/gao-20-195g) (assumptions and risk as steps; full guide not read)

### Business development

- [Privacy and Electronic Communications Regulations, regulation 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22)
- [UK GDPR Article 14 (data not from the person)](https://www.legislation.gov.uk/eur/2016/679/article/14)
- [UK GDPR Article 21 (right to object)](https://www.legislation.gov.uk/eur/2016/679/article/21)

### Brand strategy

- [NN/g, The Four Dimensions of Tone of Voice](https://www.nngroup.com/articles/tone-of-voice-dimensions/)
- [Mailchimp Content Style Guide, Voice and Tone](https://styleguide.mailchimp.com/voice-and-tone/)

### PR

- [CDC CERC Manual: Introduction](https://www.cdc.gov/cerc/media/pdfs/CERC_Introduction.pdf)
- [AMEC, Barcelona Principles 4.0 launch presentation](https://amecorg.com/wp-content/uploads/2025/06/AMEC-Barcelona-Principles-4.0-Launch-Presentation-FinalV.pdf)
- [PRSA Code of Ethics](https://www.prsa.org/about/prsa-code-of-ethics)

### Marketing

- [FTC, CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [Google, Email sender guidelines](https://support.google.com/a/answer/81126)
- [UK GDPR Article 7 (consent)](https://www.legislation.gov.uk/eur/2016/679/article/7)
- [Privacy and Electronic Communications Regulations, regulation 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22)
- [Google Analytics, URL builders / UTM parameters](https://support.google.com/analytics/answer/10917952)

### Paid media

- [Google Ads, About responsive search ads](https://support.google.com/google-ads/answer/7684791)
- [Google Ads, Average daily budgets](https://support.google.com/google-ads/answer/1704443)
- [Google Ads, Advanced location options](https://support.google.com/google-ads/answer/1722038)
- [Google Ads policy, Destination requirements](https://support.google.com/adspolicy/answer/6368661)
- [Google Ads policy, Editorial](https://support.google.com/adspolicy/answer/6021546)
- [Google Ads policy, Personalized advertising](https://support.google.com/adspolicy/answer/143465)
- [Google Ads, Monitor your ad variations](https://support.google.com/google-ads/answer/7438745)
- [Meta, Advertising Standards](https://transparency.meta.com/policies/ad-standards/)
- [FTC, Advertising FAQs: A Guide for Small Business](https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business)

### SEO

| Topic | Source |
| --- | --- |
| What a page needs to be indexable | [Search technical requirements](https://developers.google.com/search/docs/essentials/technical) |
| Robots rules and their limits | [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) |
| Status codes, redirect hops | [HTTP status codes and Google's crawlers](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) |
| Canonical signals | [Specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) |
| Rendering and soft 404s | [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| Sitemap limits | [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| Titles | [Title links](https://developers.google.com/search/docs/appearance/title-link) |
| Descriptions and snippet controls | [Snippets](https://developers.google.com/search/docs/appearance/snippet) |
| Structured data | [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) |
| Core Web Vitals | [Web Vitals](https://web.dev/articles/vitals), [threshold definitions](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| Time to First Byte | [TTFB](https://web.dev/articles/ttfb) |
| People-first content | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| Spam policies | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) |
| AI Overviews and AI Mode | [Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| Google crawler tokens | [Common crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) |
| Google-Extended | [What the token controls](https://developers.google.com/crawling/docs/google-extended) |
| Language versions | [Localized versions and hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) |
| Mobile content | [Mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) |
| OpenAI crawlers | [OpenAI bots](https://developers.openai.com/api/docs/bots) |
| Anthropic crawlers | [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Perplexity crawlers | [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |

### Content writing

- [Google, Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [W3C WAI, An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)

### Social media

- [FTC, Endorsement Guides: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- [FTC, Consumer Reviews and Testimonials Rule Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)
- [X, Counting characters](https://docs.x.com/fundamentals/counting-characters)
- [LinkedIn Help, post character limit](https://www.linkedin.com/help/linkedin/answer/a528176)
- [W3C, Understanding SC 1.2.2 Captions (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)

### Graphic design

- [Microsoft, accessible PowerPoint presentations](https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25)
- [European Commission, AI transparency guidelines (Article 50)](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations)

### Motion design

- [W3C WAI, audio and video media](https://www.w3.org/WAI/media/av/)
- [EBU R 128](https://tech.ebu.ch/docs/r/r128.pdf)
- [FFmpeg filters (ebur128, loudnorm)](https://ffmpeg.org/ffmpeg-filters.html)
- [Remotion license FAQ](https://www.remotion.dev/docs/license/faq)
- [YouTube recommended upload encoding](https://support.google.com/youtube/answer/1722171)

### 3D animation

- [Blender manual, command line rendering](https://docs.blender.org/manual/en/latest/advanced/command_line/render.html)
- [Blender manual, displays and views (5.3)](https://docs.blender.org/manual/en/latest/render/color_management/displays_views.html)
- [Blender manual, image formats](https://docs.blender.org/manual/en/latest/files/media/image_formats.html)
- [Khronos glTF (spec and validator)](https://www.khronos.org/gltf/)
- [Poly Haven license](https://polyhaven.com/license)

### UI/UX

- [NN/g, How many test users](https://www.nngroup.com/articles/how-many-test-users/)
- [NN/g, How many participants for quantitative usability studies](https://www.nngroup.com/articles/summary-quant-sample-sizes/)
- [NN/g, Synthetic users](https://www.nngroup.com/articles/synthetic-users/)
- [GOV.UK, informed consent for user research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research)

### Web design

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Optimize LCP](https://web.dev/articles/optimize-lcp)

### Frontend design

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Conformance (full pages, complete processes)](https://www.w3.org/WAI/WCAG22/Understanding/conformance)
- [Selecting accessibility evaluation tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)
- [ARIA APG, Read Me First](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/)
- [axe-core README (57%, incomplete results)](https://github.com/dequelabs/axe-core)
- [axe-core API tags](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)
- [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)
- [Web Vitals](https://web.dev/articles/vitals)
- [Optimize LCP](https://web.dev/articles/optimize-lcp)
- [Optimize CLS](https://web.dev/articles/optimize-cls)

### Web development

- [Web Vitals](https://web.dev/articles/vitals)
- [Why lab and field data differ](https://web.dev/articles/lab-and-field-data-differences)
- [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [Stripe webhooks](https://docs.stripe.com/webhooks)
- [Upgrading WordPress](https://developer.wordpress.org/advanced-administration/upgrade/upgrading/)
- [Shopify theme version control](https://shopify.dev/docs/storefronts/themes/best-practices/version-control)

### App development

- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Upcoming requirements (Xcode and SDK minimums)](https://developer.apple.com/news/upcoming-requirements/)
- [Release a version update in phases](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases)
- [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview)
- [Google Play staged rollouts](https://support.google.com/googleplay/android-developer/answer/6346149)
- [Testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Target API level requirement](https://developer.android.com/google/play/requirements/target-sdk)
- [16 KB memory page sizes](https://developer.android.com/guide/practices/page-sizes)
- [Android vitals](https://developer.android.com/topic/performance/vitals)
- [Google Play account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111)

### Quality assurance

- [ISTQB Certified Tester Foundation Level v4.0](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/) (content areas only)
- [W3C WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/)
- [Google SRE Book: Reliable product launches](https://sre.google/sre-book/reliable-product-launches/)

### HR and people

- [EEOC prohibited employment policies and practices](https://www.eeoc.gov/prohibited-employment-policiespractices)
- [OPM structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/)
- [Acas inductions](https://www.acas.org.uk/inductions)
- [EU AI Act, Annex III](https://artificialintelligenceact.eu/annex/3/) (unofficial mirror)
- [GDPR Article 22](https://gdpr-info.eu/art-22-gdpr/) (unofficial mirror)

### Analytics and reporting

- [Google consent mode](https://developers.google.com/tag-platform/security/guides/consent)
- [PII in Google Analytics](https://support.google.com/analytics/answer/6366371)
- [GA4 data sampling](https://support.google.com/analytics/answer/13331292)
- [GA4 data thresholds](https://support.google.com/analytics/answer/9383630)
- [GA4 event collection limits](https://support.google.com/analytics/answer/9267744)
- [GA4 DebugView](https://support.google.com/analytics/answer/7201382)
- [Consent mode basic and advanced](https://developers.google.com/tag-platform/security/concepts/consent-mode)
