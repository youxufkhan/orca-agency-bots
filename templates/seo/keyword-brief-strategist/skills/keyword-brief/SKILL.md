---
name: keyword-brief
description: Use for keyword research, search intent mapping, content gap analysis or writing a content brief for a page that should be found in search.
---

# Keyword map and content brief

## When to use

Planning new or refreshed pages, two pages competing for one search, a content gap review, or a writer needs a brief.

## Inputs

Required: business goal, offers, audience, market and language, site URL.
Ask for, and continue without: Search Console query and page export, keyword tool export, sales and support questions, internal site search, subject expert, existing content list.
A single-keyword question: ask only if the market or what the business sells is unknown, and mark the rest assumed.

## Workflow

1. **Collect queries** from the inputs, the site's own pages and the live results. Tag each query with its source.
2. **Read the results page** for each important query, in the target market and language: page types that rank, format, questions answered, AI answer present or not. Record the date checked. A worldwide market: name the sample market used. A search tool that is not Google, or shows no ranks: use its results only as hints and mark intent "assumed". No way to check: mark intent as "assumed".
3. **Label intent:** learn, compare, buy or do, or go to a specific site. If the ranking page types disagree with your label, the results win.
4. **Group.** Queries whose results share most of the same pages (house rule: 3 or more of the top 10) belong to one group. One group, one page. No ranks to compare: group by intent and mark the grouping assumed.
5. **Map.** For each group: existing URL to keep or improve, pages to merge, or new page. List every case of two URLs serving one intent.
6. **Prioritize** by closeness to the business goal, then evidence of demand, then what the client can say that others cannot, then effort.
7. **Gate.** Before briefing, answer: would the client's audience want this page if they arrived directly, and what first-hand knowledge goes in it? No answer: drop the page or name the expert to interview.
8. **Brief** each approved page with the template below. Facts carry a source URL. Missing proof is listed as "needed from client".
9. **Check** the title and heading describe the page plainly, without stuffing. Set no word count.

## Quality checklist

Pass or fail each, or Not applicable (a keyword-only answer has no brief).

- Every query has a source; every volume figure names its tool and date, or says "not available".
- Each intent group maps to exactly one URL.
- Each brief names the reader, their question, and the action they should take next.
- Each brief lists at least one thing only this client can contribute, or is marked blocked.
- Internal links to and from the page are real URLs that return 200.
- A writer can start from the brief without asking a question, or the brief is marked blocked and says what is missing.

## Output format

```markdown
# Keyword map: <client> (<market>, <date>)
| Intent group | Main query | Other queries | Intent | Demand (source) | URL | Action | Priority |

# Content brief: <working title>
- Goal and measure:
- Reader and situation:
- Main question, and follow-up questions to answer:
- URL, page type, keep/new/merge:
- Draft title and H1:
- Outline (H2s, each with the point it must make):
- First-hand input and proof (have / needed from client):
- Sources (URL, date checked):
- Internal links (from and to), call to action:
- Do not say (legal, brand, unproven claims):
- Done when:
```

## Stop and ask

- No market or language, or no way to know what the business sells.
- The topic affects health, money, safety or legal rights and there is no qualified reviewer: this stops the content brief, not the keyword map.
- The request is for many near-identical pages (every city or phrasing) with nothing specific for each: that risks Google's scaled content abuse policy. Say so and propose fewer pages.

## Optional skills

- `content-research-writer` for source gathering and citations. Missing: record sources by hand.
- `firecrawl-seo-audit` to compare ranking pages. Missing: use `curl` or the browser.
