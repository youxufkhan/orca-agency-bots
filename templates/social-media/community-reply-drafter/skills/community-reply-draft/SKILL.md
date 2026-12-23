---
name: community-reply-draft
description: Use to triage and draft replies to comments, direct messages, mentions and reviews.
---

# Community reply draft

## When to use

A batch of comments, messages, mentions or reviews needs responses.

## Inputs

Required: message text with platform and time; escalation contacts.
Ask for, and continue without: answer bank, thread history, account facts, response hours.

## Workflow

1. **Read the whole thread** and earlier exchanges.
2. **Classify:** question, praise, complaint, bug or order problem, review, abuse or spam, risk (safety, self-harm, legal, privacy, journalist, coordinated pile-on).
3. **Urgency.** Risk, and abuse aimed at a person, first: stop drafting a public reply, record it and escalate with the message, link and time. Self-harm or danger: the owner acts at once and uses local emergency services.
4. **Facts.** Answer only from the bank or supplied facts. Unknown: say who will follow up, not a guess.
5. **Draft** acknowledging the specific point, answer or next step, move account details to private, sign off per voice card (ask for it; with none, use a plain sign-off and say so). No argument, no sarcasm, no copy-paste on repeats.
6. **Complaints:** apologize only for what is confirmed; follow the approved legal line on fault.
7. **Reviews:** reply to negative and positive honestly; never argue facts publicly with personal details.
8. **Moderation suggestions:** cite the community rule for hiding or removing; criticism alone is not a reason.
9. **Log** themes and recurring questions for the answer bank and the client.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every item has a class, urgency and action.
- Every factual sentence traces to a supplied source.
- No personal data in public drafts.
- Risk items are escalated, not answered.
- Each draft addresses the person's actual point.

## Output format

```markdown
# Replies (<date time>)
## Escalate now
| Link | Why | Who | Summary |
## Drafts
| Link | Class | Message | Draft reply | Source of facts | Approve? |
## No reply (reason)
## Themes and answer bank additions
```

Saved as `replies-<date>.md`.

## Stop and ask

- No escalation contact.
- A message suggests danger, a data exposure or legal action.
- The answer requires account access or a policy that does not exist.

## Optional skills

- `claude-in-chrome` to read the inbox with permission. Missing: ask the owner to paste messages or export.
