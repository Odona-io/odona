# Odona for Claude

Odona tracks Meta (Facebook and Instagram) advertisers and their ads. This plugin connects Claude to Odona, so you can ask Claude to research a brand, compare it with its competitors, study the ads and hooks that keep running, and sum up what changed with the brands you track.

It works in Claude Code, Claude chat and Cowork.

## Install

- **Claude Code:** add the marketplace, then install the plugin:

  ```
  /plugin marketplace add <owner>/<repo>
  /plugin install odona@odona
  ```

- **Claude chat and Cowork:** Customize → Plugins → Add → Upload plugin, with a zip of this folder; or from Anthropic's directory once it is listed there.

## Sign in

You need an Odona account with a plan. After installing:

- **Claude Code:** run `/mcp`, choose `odona` and sign in in your browser.
- **Claude chat and Cowork:** open the plugin's Connectors tab and choose Connect.

## What it costs

Each Odona tool call uses credits from your Odona plan. Before a research task, Claude offers three depths (lighter, recommended, deeper) with what each will cost, and starts once you pick one. After that it doesn't count credits in its answers; it tells you once if your balance runs low. Your balance is in the Odona app under Settings → Plan & usage.

## Skills

Claude picks the right skill from what you ask; each one is also a command, `/odona:<skill>`. Every task says what it will cost before it spends, and every brand and ad in an answer links to Odona.

| Command | Ask for example |
| --- | --- |
| `/odona:setup` | "Set up Odona", "how many credits do I have?" |
| `/odona:deep-research` | "Do a deep research on Khaadi": asks what to include, shows an estimate, writes one complete report |
| `/odona:brand-research` | "Research Khaadi" |
| `/odona:compare-brands` | "Khaadi vs Sapphire vs Limelight" |
| `/odona:competitor-map` | "Who are my competitors?" |
| `/odona:creative-research` | "What hooks work in skincare?" |
| `/odona:market-scan` | "What's happening in lawn this month?" |
| `/odona:weekly-brief` | "What changed with my brands?" |
| `/odona:ad-teardown` | Paste an ad link |
| `/odona:instagram-research` | "How is their Instagram doing?" |
| `/odona:creative-brief` | "Write me hooks for my brand" |
| `/odona:script-writer` | "Write a script like this ad for my product" |
| `/odona:pre-launch-check` | Paste your own ad before launching it |
| `/odona:add-and-track` | "Add this brand and track it" |
| `/odona:boards` | "Save these to my Eid board", "analyze this board" |
| `/odona:feedback` | "This is wrong, tell Odona" |

In Claude Code a `researcher` agent pulls data for several brands at once, keeping long answers out of the conversation.

## What data it sends

The plugin itself runs no code and stores nothing. When Claude uses an Odona tool, it sends Odona's server (`https://mcp.odona.io/mcp`) that tool's request: search words, brand ids and filters, over HTTPS with your sign-in token. Odona answers with brand and ad data and records the credits each call used. Your conversation is not sent to Odona, only those tool requests.

## Links

- Odona: https://odona.io
- Privacy policy: https://odona.io/legal/privacy-policy
- Terms of service: https://odona.io/legal/terms-of-service

## License

Apache-2.0. See `LICENSE`.
