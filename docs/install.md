# Install a template

You create the bot; a template only fills it in.

## Route 1: import (no commands)

1. In Orca: New bot, Import from another app…, Another app….
2. Add the template's folder, for example `templates/seo/seo-lead`.
3. The bot shows its plan before it sets anything up. Check that schedules are turned off and that every event rule sends its results to chat.

## Route 2: exact copy

1. Create a bot in Orca.
2. Find its folder under `~/.orca/bots/`.
3. From a clone of this repository:

```sh
node scripts/install.mjs <template-id> --bot <bot-folder> --force
```

The installer:

- copies `SOUL.md`, `template.json` and `skills/`, so the bot can read the automations it offers;
- creates the template's schedules **turned off**, and skips ones that already exist;
- prints event automations and connectors for you to add; it creates no events. Add `--results-to chat` to every event rule, and `in=<team>` or `project=<name>` to Linear rules;
- never touches `MEMORY.md`, `AGENTS.md`, `CLAUDE.md` or `bot.json`.

Without `--force` it stops if `SOUL.md`, `template.json` or a skill already exists and differs. A new bot already has a `SOUL.md`, so the first install needs `--force`. Replaced files are copied to `template-backups/` in the bot's folder first. When you update a bot you have edited, read the backup and carry your changes over.

Options: `--bots-dir <dir>` for another bots folder. The installer picks the CLI from `ORCA_BIN`, then `ORCA_CLI_COMMAND`, then `orca-ide` on Linux (plain `orca` there is often the GNOME screen reader), else `orca`. Each call times out after 30 seconds.

## After installing

1. Copy [the agency profile](../shared/agency-profile.md), filled in, to `agency-profile.md` in the bot's folder.
2. Rename the bot to the template's name if you can. Leads address specialists by name and check `orca bot list` first.
3. Set the recommended permission. Bots that read outside messages should be on **Ask for approval**.
4. Add only the connectors the bot needs.
5. Turn schedules on when you have seen one manual run.

## Optional skills

Templates name installed skills that help, and each has a fallback. None are required.
