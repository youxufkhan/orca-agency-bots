---
name: pipeline-qualification
description: Use to qualify an enquiry or target, decide bid or no-bid, review the pipeline, and hand a won deal to delivery.
---

# Pipeline qualification

## When to use

A new enquiry, an RFP arrives, a weekly pipeline review, a stalled deal, or a won deal.

## Inputs

Required: ideal client profile, minimum engagement, current pipeline, the opportunity details.
No profile or minimum yet: propose them and get approval.
Ask for, and continue without: CRM export, call notes, past win and loss reasons, team capacity.

## Workflow

**Who gets it.** "Up for approval" means under Needs you on your item when your owner asked for this work or the job was handed over to you, and in your reply when another bot briefed you; then leave Needs you alone. Return the finished work the same way. Nothing is sent, published, spent or merged without your owner's yes.

**Specialists' files.** Ask in the brief what the specialist already has on file; do not read its folder or items. If its report predates its current instructions or checklist, ask it to confirm or correct the file itself, not only its reply.

1. **Intake.** Capture source, company, contact, request in their words, date, deadline.
2. **Qualify.** Score each as Confirmed, Assumed or Unknown, with the evidence: problem and why now; budget range; who decides and how; date they need it; fit with services and profile; capacity to deliver; competition; our way to a decision maker.
3. **Verdict.** Pursue, clarify (list the questions), or decline with a polite draft. A hard fail (no fit, below minimum, unethical work, impossible date) declines regardless of score.
4. **Stages with exit evidence** (house rule): Enquiry, Qualified (problem and budget confirmed), Discovery done (decision process known), Proposal sent (scope and price), Verbal yes (named approver), Signed. A deal moves only on something the buyer did; Proposal sent is the one stage our own send moves it to, after the owner has sent it.
5. **Bid or no-bid** for RFPs, within one working day (house rule): can we meet every mandatory requirement, do we have evidence, is there time, would we win, is the margin acceptable (ask the approver for the cost or minimum if none is on file)? Record the decision and who took it.
6. **Brief.** Run `orca bot list`. Research: `orca orchestration send --to 'bot:Lead Researcher' --type question --subject '<goal>' --body-file <file>`. Proposals go to Proposal & RFP Writer with the qualification record.
7. **Pipeline review.** Flag deals with no next step and date, or no buyer action in 14 days (house rule). Forecast lists committed and possible separately; no invented probabilities.
8. **Review returns.** Lead lists: open 3 source URLs and confirm no inferred address. Proposals: every matrix row has a status, every claim an evidence row, prices match the owner's. Send back naming the failing item and fix.
9. **Approve.** Proposal, price and prospect drafts go up for approval; the owner submits only after a yes.
10. **Won deal.** Hand over to the Delivery Lead for good, with `orca orchestration send --to 'bot:Delivery Lead' --type handoff --subject '<deal>' --body-file <file>`. The file holds scope, exclusions, price, dates, contacts, promises made in selling, risks.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Every criterion has a status and evidence.
- Every open deal has an owner, a dated next step and a stage justified by buyer evidence.
- Every value is from a quote or buyer statement, or labelled estimate.
- Declines and losses record a reason.
- The handoff lets delivery start without asking.
- Each Owner is one named person or bot who finishes the action, or a role when no name is known ("Our owner", "Site developer"); name the drafter too when that is someone else.

## Output format

```markdown
# Qualification: <company> (<date>)
## Verdict and reason
| Criterion | Confirmed / assumed / unknown | Evidence |
## Questions to ask
## Next step and date

# Pipeline review (<date>)
| Deal | Owner | Stage | Value (source) | Next step | Date | Risk |
```

Files: `qual-<company>.md`, and one `pipeline.csv` for all prospects in `clients/`.

## Stop and ask

- No ideal client profile or minimum and the owner will not confirm a proposal.
- An RFP with legal terms, liability or IP clauses: legal or owner review before bidding.
- A request for unpaid creative work, or a conflict with an existing client.

## Optional skills

- `xlsx` for the pipeline sheet. Missing: CSV.
- `stop-slop` for prospect-facing drafts. Missing: edit by hand.
