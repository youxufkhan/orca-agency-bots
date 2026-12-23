---
name: ai-search-optimization
description: Use when a client asks about visibility in AI Overviews, AI Mode, ChatGPT, Claude or Perplexity - crawler access, snippet controls, answer sampling, factual errors and content gaps.
---

# AI search optimization

## When to use

"Why don't we show up in AI answers", a wrong AI description of the client, a crawler policy decision, or a monthly recheck.

## Inputs

Required: site URL, brand and product names, market and language, 10-20 buyer questions (propose them if the client has none and get them approved).
Ask for, and continue without: Search Console access (generative AI performance report), analytics referrals, server or CDN logs, the client's stance on AI training.

## Workflow

1. **Eligibility for Google.** Priority pages are indexed and allowed a snippet (no `noindex`, `nosnippet` or `max-snippet:0`), and the site is included in Search generative AI features in Search Console. Google states no special markup or AI text file is needed.
2. **Crawler access.** Read `robots.txt`, then check logs or CDN and firewall rules. Report each separately:

   | Token | Controls |
   | --- | --- |
   | Googlebot | Google Search, including its AI features |
   | Google-Extended | training of future Google models and grounding outside Search; not a crawler, no effect on Search |
   | OAI-SearchBot | appearing in ChatGPT search answers |
   | GPTBot | OpenAI model training |
   | Claude-SearchBot | Claude search results |
   | ClaudeBot | Anthropic model training |
   | PerplexityBot | appearing in Perplexity results |

   User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) behave differently; some may ignore robots.txt. Re-read the vendor's page before advising.
3. **Policy choice.** Search visibility and training use are separate decisions. Present both, with what each token changes. The owner decides.
4. **Sample answers.** Run each question in each product in scope, in a fresh session, 3 times (house rule). Save date, product, market, full answer and linked URLs. Count mentions and links as "x of y runs". This is a sample, not a market share.
5. **Check accuracy.** Mark each claim about the client correct, outdated, wrong or unverifiable, against a client-approved fact sheet.
6. **Find the cause.** For each miss or error: page not reachable, no page answers the question, the answer exists only in script or images, facts conflict across pages, or a third-party source is wrong. Say "unknown" when you cannot tell.
7. **Fix list.** Favor original, first-hand content, clear headings, up-to-date facts in visible text and consistent business details. Do not propose llms.txt, AI-only rewrites or content chunking for Google; Google says these are not needed.

## Quality checklist

Pass or fail each.

- Every mention count shows the number of runs, date and product.
- Every crawler statement matches the vendor's current documentation and the file or log you read.
- Every error quotes the answer and names the correct fact with its source.
- Each fix is tied to a cause from step 6, or labelled an experiment with how to measure it.
- No promise of a citation, ranking or traffic.

## Output format

```markdown
# AI search review: <client> (<date>)
## Summary
## Access
| Token | robots.txt | Logs / firewall | Result |
## Answer sample (method: products, questions, runs, market)
| Question | Product | Mentioned x/y | Linked URL | Errors |
## Fixes
| # | Cause | Evidence | Fix | Owner | How to check |
## Decisions needed
## Not tested
```

## Stop and ask

- A robots.txt, firewall or Search Console inclusion change: propose, wait for the owner's yes.
- No approved fact sheet for judging accuracy.
- A product's terms or your access do not allow you to run the prompts: ask the owner to run them.
- A false claim that could be defamatory or harmful: tell the owner at once.

## Optional skills

- `claude-in-chrome` to run prompts in the products the owner is signed in to, with their permission. Missing: ask the owner to paste answers.
- `firecrawl-seo-audit` for page checks. Missing: use `curl`.
