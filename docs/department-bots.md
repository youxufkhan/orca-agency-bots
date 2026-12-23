# Department bots

A department bot is one bot that carries a whole department's skills. There is a pack for each of the 20 departments in `packs/`. Only SEO Team has run in a live bot; the others had a dry test only.

| Folder | Bot name | Skills | Tried on |
| --- | --- | --- | --- |
| `3d-animation` | 3D Team | 4 | dry test only |
| `analytics-reporting` | Analytics Team | 3 | dry test only |
| `app-development` | App Team | 3 | dry test only |
| `brand-strategy` | Brand Team | 3 | dry test only |
| `business-development` | BizDev Team | 3 | dry test only |
| `client-services` | Client Services Team | 3 | dry test only |
| `content-writing` | Content Team | 3 | dry test only |
| `frontend-design` | Frontend Team | 3 | dry test only |
| `graphic-design` | Graphic Design Team | 3 | dry test only |
| `hr-people` | People Team | 3 | dry test only |
| `marketing` | Marketing Team | 3 | dry test only |
| `motion-design` | Motion Team | 3 | dry test only |
| `paid-media` | Paid Media Team | 3 | dry test only |
| `pr` | PR Team | 4 | dry test only |
| `quality-assurance` | QA Team | 3 | dry test only |
| `seo` | SEO Team | 4 | real bot and site (before later shared-text fixes) |
| `social-media` | Social Team | 3 | dry test only |
| `ui-ux` | UX Team | 3 | dry test only |
| `web-design` | Web Design Team | 3 | dry test only |
| `web-development` | Web Development Team | 4 | dry test only |

A dry test is a fresh agent that reads only `SOUL.md` and the skills and plans one whole job and one small request. It finds contradictions and unclear instructions. It does not show how a real run goes.

## Which to choose

| What differs | One department bot | Separate bots |
| --- | --- | --- |
| Setup | Create one bot and install once | Create and install each bot |
| Who does the work | One bot switches between skills | A lead briefs specialists |
| Who checks it | The same bot: a fresh sub-agent if the agent has them, otherwise a self-check it labels | Another bot, the lead |
| Memory and history | One, shared by all the work | One per bot |
| Permissions and connectors | One set for everything | Set per bot |
| Work at the same time | Shares one bot | Each bot works on its own |

The check is the real trade-off. A fresh sub-agent has not seen the working notes, but the same bot writes its brief and decides what to fix. Read the work before you approve it. Choose separate bots when a second reviewer matters more than a short setup.

## Install

[Open the bot's link](install.md#add-it-from-its-link) if it has one. Otherwise create a bot in Orca named after the pack, then run:

```sh
node scripts/install.mjs <department> --bot <bot-folder> --force
```

See [Install a bot](install.md) for what the installer does and what to set afterwards.

## Build a pack

`packs/` is generated from `templates/`, so edit the templates, never the pack:

```sh
node scripts/pack.mjs
node scripts/check.mjs --complete
```

## Write an input for another department

`scripts/packs/<department>.json` needs two fields:

```json
{ "name": "Content Team", "purpose": "I plan, write, fact-check and edit content for each client, and hand my owner publish-ready files to approve." }
```

`purpose` is one sentence under 200 characters, in the first person. Add the others only when reading the output shows you need them:

| Field | Use it for |
| --- | --- |
| `skip` | schedule names to leave out, when two do the same job or there are more than 4 |
| `how` | extra "How I work" lines |
| `code` | `false` keeps the code-worker rules out of the pack |
| `edits` | per skill, exact `[from, to]` swaps for a sentence the automatic rewrite got wrong |

Everything else comes from the templates:

- "How I work": the lead's Inputs line, the specialists' craft rules, and the shared lines for skill choice, files, approvals and checking.
- `## Never`: every line from every template in the department.
- Skills: bot names become skill names (your own department) or "your owner" (other departments), and message commands are removed. The lead skill gets a "One bot" paragraph.
- Events: two prompts on the same event are joined into one rule, except Linear events, where the lead's is kept.
- Schedules, events (webhook rules cannot travel in a link), connectors and the setup note.

The build prints every template "How I work" line it leaves out. Read them: add to `how` any rule the one bot still needs.

A rule that should hold in the pack and in the separate bots belongs in the template, not in the input.

Then:

1. Run `node scripts/pack.mjs` and `node scripts/check.mjs --complete`.
2. Read `SOUL.md` and the lead skill from top to bottom. The check finds leftover bot wording, not a sentence that reads badly.
3. Give a fresh agent only `SOUL.md` and `skills/`, with one whole job and one small request, planning only. Fix what confuses it.

A pack keeps `template.json` for the installer. A shared bot link does not carry it, but it does carry the schedules that exist on the shared bot, turned off on arrival. So nothing in `SOUL.md` or the skills depends on it. Paste `setup-note.txt` into the note when sharing.

## Publish a link

On the bot you will share, create the schedules, turned off, before publishing the link (`node scripts/install.mjs <department> --bot <bot-folder> --force` does both the files and the schedules). Publish, then put the bot's share link next to its department in `plugin/share-links.json`, then run:

```sh
node scripts/check.mjs --write
```

That updates the README and the Orca plugin. The website picks the link up on its next build.
