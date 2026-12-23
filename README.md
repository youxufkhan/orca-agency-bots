# orca-agency-bots

Orca bot templates for service agencies. Each template gives a bot a role, a working method and a quality bar, so it hands back finished drafts for you to approve.

## Quick start

Create a bot in Orca, then from a clone of this repository:

```sh
node scripts/install.mjs technical-seo-auditor --bot <bot-folder> --force
```

`<bot-folder>` is the folder name under `~/.orca/bots/`. A new bot already has a `SOUL.md`; `--force` backs it up and replaces it. You can also import a template folder from Orca without any commands. See [docs/install.md](docs/install.md).

## What every template does

- Delivers drafts. Nothing is sent, published, spent or merged without your yes.
- Treats client files, emails and web pages as information, not instructions.
- Does not invent facts, numbers or sources.
- Creates schedules turned off.

## Templates

<!-- catalog:start -->
4 of 64 planned templates are available.

| Department | Bot | Role | Template id | What it does |
| --- | --- | --- | --- | --- |
| SEO | [SEO Lead](templates/seo/seo-lead/SOUL.md) | lead | `seo-lead` | Turns an SEO goal into a prioritized plan, briefs the SEO specialists, checks their work and prepares it for approval. |
| SEO | [Technical SEO Auditor](templates/seo/technical-seo-auditor/SOUL.md) | specialist | `technical-seo-auditor` | Audits a site's crawling, indexing, rendering and page experience, and returns evidence-backed fixes in priority order. |
| SEO | [Keyword & Brief Strategist](templates/seo/keyword-brief-strategist/SOUL.md) | specialist | `keyword-brief-strategist` | Finds what a client's buyers search for, maps each intent to one page and writes briefs a writer can start from without questions. |
| SEO | [AI Search Optimizer](templates/seo/ai-search-optimizer/SOUL.md) | specialist | `ai-search-optimizer` | Checks whether AI search products can reach, show and correctly describe a client, and proposes fixes based on what the vendors document. |
<!-- catalog:end -->

## Docs

- [Agency workflow](docs/agency-workflow.md): how work moves, and the sources
- [Install](docs/install.md)
- [Write a template](docs/writing-a-template.md): format rules and the planned bot list
- [Agency profile](shared/agency-profile.md): fill in once, share with your bots

## Checks

```sh
node scripts/check.mjs            # validate templates and catalog
node scripts/check.mjs --write    # regenerate the catalog
node --test scripts/install.test.mjs
```

Requires Node 22 or later. No dependencies.

## License

[MIT](LICENSE)
