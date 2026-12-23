# Install a template

You create the bot. The template fills it in.

## Route 1: import (no commands)

**This route has not been tested on a real bot yet.** Route 2 has.

1. In Orca: New bot, Import from another app…, Another app….
2. Add the template's folder, for example `templates/seo/seo-lead`.
3. The bot shows its plan first. Check that schedules are off and every event rule sends its results to chat.

## Route 2: exact copy

You need Git and Node 22 or later.

1. Create a bot in Orca.
2. Find its folder under `~/.orca/bots/`.
3. From a clone of [this repository](https://github.com/youxufkhan/orca-agency-bots), run:

```sh
node scripts/install.mjs <template-id> --bot <bot-folder> --force
```

A new bot already has a `SOUL.md`, so the first install needs `--force`. Replaced files are copied to `template-backups/` in the bot's folder. Without `--force`, the installer stops if `SOUL.md`, `template.json` or a skill exists and differs. After updating a bot you edited, carry your changes over from the backup.

The installer:

- copies `SOUL.md`, `template.json` and `skills/`, so the bot can offer its automations;
- creates the template's schedules **turned off**, and skips ones that already exist;
- prints event automations and connectors for you to add; it creates no events;
- never touches `MEMORY.md`, `AGENTS.md`, `CLAUDE.md` or `bot.json`.

Add `--results-to chat` to every event rule. Linear rules also need `in=<team>` or `project=<name>`.

Options: `--bots-dir <dir>` for another bots folder. The installer picks the CLI from `ORCA_BIN`, then `ORCA_CLI_COMMAND`, then `orca-ide` on Linux (plain `orca` there is often the GNOME screen reader), else `orca`. Each call times out after 30 seconds.

## After installing

1. Fill in [the agency profile](../shared/agency-profile.md) and copy it to `agency-profile.md` in the bot's folder.
2. Give the bot the template's name if you can. Leads find specialists by name in `orca bot list`.
3. Set the recommended permission. Bots that read outside messages should be on **Ask for approval**.
4. Add only the connectors the bot needs.
5. Turn schedules on once you have seen one manual run.

Optional skills named in a template all have a fallback.
