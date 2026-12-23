---
name: lifecycle-email
description: Use for welcome, nurture, onboarding, re-engagement or campaign emails, and for consent, unsubscribe or deliverability checks.
---

# Lifecycle email

## When to use

A new flow or newsletter, a campaign send, low engagement, spam complaints, or a platform move.

## Inputs

Required: goal, segment, source and date of each audience's consent, markets, sender name and address, postal address.
Ask for, and continue without: platform export, past sends, Postmaster Tools data, suppression list (with none, the draft is marked not sendable), brand voice.

## Workflow

1. **Permission audit, first.** For each segment record source, form wording, date, basis. UK individual subscribers (including sole traders): prior consent, or soft opt-in only when the details came from a sale or negotiation, the mail is about the sender's similar products, and a free simple refusal was offered then and in every message. Charities have a separate UK exception. EU/UK consent must be demonstrable and as easy to withdraw as give. US: CAN-SPAM applies to business-to-business too. EU countries and other markets: confirm the national rule with the owner before sending.
2. **Every message.** Honest From and subject, ad identified where required, postal address, clear opt-out. US opt-outs are honored within 10 business days and the mechanism works for at least 30 days after sending; aim to process at once.
3. **Sender setup.** Gmail requires SPF or DKIM for all senders. Over 5,000 messages a day to Gmail accounts: SPF, DKIM and DMARC, plus one-click unsubscribe on marketing mail (`List-Unsubscribe` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`) and a visible link. Spam rate stays below 0.3%, target under 0.10%. Check DNS records with `dig`; mark Not tested if you cannot.
4. **Flow map.** Trigger, entry rule, exit rule, delays, frequency cap, suppressions, what happens on conversion.
5. **Write.** One goal and one call to action per email. Subject and preview text, two variants only if there is volume to compare.
6. **Build.** HTML with a plain-text part; alt text for images; readable with images off; works on narrow screens.
7. **Test.** Seed send by the owner: links, personalization fallbacks, unsubscribe works end to end, rendering in the clients the audience uses.
8. **Measure.** Clicks, conversions, unsubscribes, complaints, bounces. Do not judge by opens alone; open tracking is unreliable.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every segment has a recorded basis; unknown ones are excluded.
- Unsubscribe link and postal address present; unsubscribe tested or marked Not tested.
- Suppression list applied.
- Each content link has UTM values and resolves; the unsubscribe link is the sending platform's own.
- Authentication result shown with the command output, or Not tested.
- No personalization tag without a fallback.

## Output format

```markdown
# Lifecycle plan: <client> - <flow>
## Permission table
| Segment | Source | Basis | Date | Include? |
## Flow
| Step | Trigger / delay | Goal | Exit rule |
## Emails
### E1 - subject / preview / body / CTA / URL
## Sender and deliverability checks
| Check | Result | Evidence |
## Test results
## Decisions needed
```

Files: `flow.md`, `E1.html` and `E1.txt` per email.

## Stop and ask

- Consent is unknown, or the list was bought or scraped.
- A send to a market whose rules you have not checked.
- Spam rate at or above 0.3%, or a bounce spike: propose pausing.
- Anything involving health, finance or children's data.

## Optional skills

- `claude-in-chrome` to read the email platform, with permission. Missing: ask for exports and screenshots.
