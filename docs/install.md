# Install a bot

Start with a department bot: one bot that does a whole department's work.

## Add it from its link

1. [Pick a department](https://youxufkhan.github.io/orca-agency-bots/bots/) and press **Add to Orca**. On the page that opens, press **Open in Orca**.
2. Review the bot. The page says "Not reviewed", so read what it will do before you go on.
3. Press **Create**.
4. Answer its first question.

A new bot can pause and wait for your approval in its own chat. If it goes quiet, look there. The schedules set up on the shared bot arrive turned off.

No **Add to Orca** button? That department has no link yet. Use the command below.

## Install it with one command

You need Git and Node 22 or later.

1. Create a bot in Orca. Give it the department bot's name, for example `BizDev Team`.
2. Find its folder under `~/.orca/bots/`.
3. Get this repository once:

```sh
git clone https://github.com/youxufkhan/orca-agency-bots.git
cd orca-agency-bots
```

4. Run the command shown for your department. It looks like this:

```sh
node scripts/install.mjs business-development --bot <bot-folder> --force
```

A new bot already has a `SOUL.md`. `--force` backs it up and replaces it.

## Use separate bots instead

One bot does and checks its own work; separate bots check each other. They take longer to set up, because you create and install each one. [Compare the two](department-bots.md#which-to-choose).

Use the same command with a template id, for example `seo-lead`. Start with the lead. If it is missing a specialist, it does that part itself and says so. Name each bot after its template: leads find specialists by name in `orca bot list`.

You can also import a template without commands. **This has not been tested on a real bot yet.**

1. In Orca: New bot, Import from another app…, Another app….
2. Add the template's folder, for example `templates/seo/seo-lead`.
3. The bot shows its plan first. Check that schedules are off and every event rule sends its results to chat.

## After installing

1. Fill in [the agency profile](../shared/agency-profile.md) and copy it to `agency-profile.md` in the bot's folder.
2. Set the recommended permission. Bots that read outside messages should be on **Ask for approval**.
3. Add only the connectors the bot needs.
4. Turn schedules on once you have seen one manual run.

Optional skills named in a template all have a fallback.

## What the installer does

- It copies `SOUL.md`, `template.json` and `skills/`, so the bot can offer its automations.
- It creates the schedules **turned off**, and skips ones that already exist.
- It prints event automations and connectors for you to add; it creates no events.
- It never touches `MEMORY.md`, `AGENTS.md`, `CLAUDE.md` or `bot.json`.

Replaced files are copied to `template-backups/` in the bot's folder. Without `--force`, the installer stops if `SOUL.md`, `template.json` or a skill exists and differs. After updating a bot you edited, carry your changes over from the backup.

Add `--results-to chat` to every event rule. Linear rules also need `in=<team>` or `project=<name>`.

Options: `--bots-dir <dir>` for another bots folder. The installer picks the CLI from `ORCA_BIN`, then `ORCA_CLI_COMMAND`, then `orca-ide` on Linux (plain `orca` there is often the GNOME screen reader), else `orca`. Each call times out after 30 seconds.
