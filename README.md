# Odona Claude plugin

The Odona plugin for Claude Code, Claude chat and Cowork: the connection to the Odona MCP plus research skills. This folder is also a plugin marketplace, so it can be published as a repository of its own.

## Layout

```
.claude-plugin/marketplace.json   the marketplace: one plugin, odona
plugins/odona/                    the plugin, exactly as customers receive it
  .claude-plugin/plugin.json      name, version, description, license, links
  .mcp.json                       the Odona MCP: https://mcp.odona.io/mcp
  skills/<name>/SKILL.md          one folder per skill (+ references/)
  README.md, LICENSE              what customers read
shared/                           the ONE source of text every skill carries
  tools.md                        the tool contract: each tool's inputs, records, limits
  rules.md                        how to read Odona's data
  answers.md                      how to write an answer (the defaults every skill follows)
  links.md                        how to link brands and ads
  prices.md                       what calls cost in credits
scripts/sync-shared.mjs           copies shared/ into every skill and checks the skills
templates/skill/SKILL.md          the starting point for a new skill
```

`shared/` and `templates/` stay outside `plugins/odona/`, so customers get only the copies inside each skill.

## How the shared text reaches each skill

A plugin installs straight from git with no build step, and a skill that reads files outside its own folder loads unreliably outside Claude Code. So every skill carries its own copy:

- In `SKILL.md`, the text between `<!-- shared:rules -->` and `<!-- /shared:rules -->` is replaced with `shared/rules.md` (likewise `answers`, `links`, `prices`).
- `references/odona-tools.md` is a copy of `shared/tools.md`, which the skill reads only when it needs a tool's details.

Never edit a copy. Edit the file in `shared/`, run the script, and commit the source and the copies together.

## Commands

```
node scripts/sync-shared.mjs            # update every copy
node scripts/sync-shared.mjs --check    # change nothing; fail on a stale copy or a broken check
claude plugin validate --strict plugins/odona
claude plugin validate --strict .       # the marketplace
claude --plugin-dir plugins/odona       # try the plugin in Claude Code
```

The check also refuses:

- a skill that names a tool (`odona:<tool>`) the contract doesn't define
- frontmatter keys that some Claude surfaces reject (only `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools` are allowed)
- a `name` that isn't its folder name
- a `description` over 1,024 characters

## Adding a skill

1. Copy `templates/skill/SKILL.md` to `plugins/odona/skills/<name>/SKILL.md`.
2. Write the description (what it produces and when to use it) and the steps. Name tools as `odona:<tool>`.
3. Run `node scripts/sync-shared.mjs`; it fills the shared blocks and adds `references/odona-tools.md`.

## When the MCP changes

1. Update `shared/tools.md`, and `shared/prices.md` if prices changed. Each tool has its own heading there: `` #### `<tool>` ``.
2. Run `node scripts/sync-shared.mjs` to update every copy.
3. Run `node scripts/sync-shared.mjs --check`. It lists every skill that still names a tool that no longer exists.
4. Raise `version` in `plugins/odona/.claude-plugin/plugin.json`. Installs stay on the old version until it changes.

## Release: only with Salman's go-ahead

The plugin is dev / local. Nothing is submitted to Anthropic's portal, pushed to a public repo or marketplace, or uploaded as a zip until Salman says so. Before that, all of these must be true:

- [ ] **The icon:** a square PNG, 512–2048 px a side, under 2 MB, at `plugins/odona/.claude-plugin/icon.png` (SVG and WebP are refused). The portal takes the icon only once, the first time the plugin is saved or submitted, so never save or submit without the final one.
- [ ] Every `<owner>/<repo>` names the public repo (`grep -rn "<owner>/<repo>" plugins/`: the plugin README and the setup skill).
- [ ] The tool contract (`shared/tools.md`) and prices (`shared/prices.md`) match the final MCP contract, not the draft.
- [ ] **No tool is still "(assumed)".** The sync check warns while any is. Each one (image and Instagram analyses, boards, `analyze_brand` scope and refresh, fetching an unseen ad, `my_analyses`) is confirmed against the final contract and was tested only once its phase was live.
- [ ] `node scripts/sync-shared.mjs --check` and `claude plugin validate --strict` (plugin and marketplace) pass.
- [ ] `version` in `plugins/odona/.claude-plugin/plugin.json` is raised.
- [ ] The skills were tested against the final tool contract on a test account.

The MCP connector and the plugin are two separate submissions in the portal.

## License

Apache-2.0. See `LICENSE`.
