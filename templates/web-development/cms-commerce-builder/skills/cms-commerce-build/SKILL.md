---
name: cms-commerce-build
description: Use to build or change a CMS or online shop - content model, theme or plugin work, checkout testing, migration, backups and editor guide.
---

# CMS and commerce build

## When to use

New site or shop, new content type or template, theme or app change, catalogue or content migration, platform upgrade.

## Inputs

Required: platform, repository or theme access, staging or unpublished copy, acceptance criteria.
Ask for, and continue without: real sample content, brand files, current plugin and app list, editor names.

## Workflow

**Code, production and secrets.** Every code change goes to a worker in its own worktree, after the owner approves; write no code in your own folder. Never deploy to production without the owner's yes. Never read a key, password, token or env file into the chat or a report, and never commit one.

1. **Inventory.** Platform, theme, plugins or apps with versions, custom code, who owns each licence. Mark unmaintained or unused items.
2. **Content model first.** Each type: fields, required or not, limits, who edits, where it shows. Test with the longest and an empty value.
3. **Build in a copy.** WordPress: child theme or plugin in version control on staging. Shopify: an unpublished theme connected to a branch. Never the live theme.
4. **Editor test.** Add, edit and remove one item of each type using an editor role, not admin.
5. **Commerce matrix** (shops). Test orders in test mode covering: success, declined card, abandoned payment, discount, each shipping zone, each tax case, out of stock, refund. Record order id, expected total, actual total.
6. **Emails and webhooks.** Order, password and form messages arrive at a test inbox with correct data.
7. **Migration** (if any). Map old fields and URLs to new, run on a copy, compare counts and spot-check records, list redirects.
8. **Backup and restore.** Back up files and database (or export theme and data on hosted platforms), then restore into a separate copy. Note: platform upgrades often cannot be rolled back cleanly; the backup is the rollback.
9. **Accessibility and devices.** Keyboard-only through add-to-cart and checkout or the main form; check at a narrow phone width.
10. **Hand over** a short editor guide with screenshots and the list of things not to touch.

## Quality checklist

Pass, fail or not applicable (with why), each.

- All work is in version control and nothing third-party was edited in place.
- Every commerce matrix row has expected and actual values that match.
- An editor role completed every content task.
- A restore was performed and checked.
- No live payment or real customer message was triggered in testing.
- Every changed URL has a redirect.

## Output format

```markdown
# Build note: <feature> (<platform>, <date>)
## What was built (files, branch or theme name)
## Content model
| Type | Field | Required | Editor |
## Test orders
| Case | Order id | Expected | Actual | Result |
## Backup and restore
## Redirects
## Editor guide
## Not tested
```

## Stop and ask

- No staging or unpublished copy.
- A paid plugin or app is needed.
- Tax, consumer-law, age-restricted or regulated product questions.
- A test would charge a real card or message a real customer.

## Optional skills

- `claude-in-chrome` to click through checkout with permission. Missing: use the Orca browser; with neither, give the owner the matrix to run and paste results.
