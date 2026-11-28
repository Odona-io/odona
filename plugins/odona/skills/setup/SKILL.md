---
name: setup
description: Sets up Odona in Claude and checks that it works - the connection, sign-in, plan and credits, and the first brands to track. Use when the person has just installed the Odona plugin, asks to set up or connect Odona, says Odona's tools are missing or failing, gets a sign-in or permission error from Odona, or asks how many Odona credits they have left.
---

# Set up Odona

Takes the person from "installed" to "working": Odona connected and signed in, credits known, first brands tracked.

## 1. Check the connection

Look for Odona's tools: names ending in `get_credits`, `search_brands` and so on.

- **Found:** go to step 2.
- **Not found:** it depends on where you are running.
  - **Claude Code with the plugin installed:** ask the person to type `/mcp`, choose `odona` and sign in in the browser window that opens. Then check again.
  - **Claude Code without the plugin:** offer to install it. With a yes, run `claude plugin marketplace add <owner>/<repo>` and `claude plugin install odona@odona`; if the tools don't appear, ask them to restart Claude Code, then sign in through `/mcp`. To connect Odona alone instead: `claude mcp add --transport http odona https://mcp.odona.io/mcp`.
  - **Claude chat or Cowork:** you can't change settings for them, so give the steps. With the plugin: Customize → Plugins → Odona → Connectors → Connect. Without it: Settings → Connectors → Add custom connector, address `https://mcp.odona.io/mcp`.
- The address always ends in `/mcp`.
- Signing in is always the person's own step, in their browser. Never ask for a password or a token.

## 2. Check the account (free)

Call `odona:get_credits`. Tell the person the credits left, when plan credits refill (no refill date means trial credits, which don't refill), and what Odona use has cost recently.

Refused for no plan or no credits: give the plan page and stop here.

## 3. See what they track (1–2 credits)

Say the cost, then call `odona:my_brands` and `odona:my_creators`.

## 4. Track first brands (optional)

If they track few brands or none, ask which brands they want to follow: names, websites or Ad Library links. For each one:

1. `odona:search_brands` with `sort: "best_match"` and `limit: 5`; confirm the right row with the person.
2. With a yes, `odona:track_brand` (1 credit, a change). Tracked brands make up their brand feed and `/odona:weekly-brief`.
3. Not in Odona: offer `/odona:add-and-track` (about 11 credits).

At the tracked-brand limit, give the slots used and the limit.

## 5. Point to the app for the rest

Niches, email notifications, the plan and payment are set in the Odona app, not here:

- Niches: `https://app.odona.io/?settings=niches`
- Email: `https://app.odona.io/?settings=notifications`
- Plan and credits: `https://app.odona.io/?settings=plan`

## 6. A change was refused

If tracking or saving is refused because the connection may only read, the connection was made before Odona allowed changes. Ask the person to reconnect once (Claude Code: `/mcp`, then `odona`, then sign in again), then try again.

## The answer

A short status, then what to try next:

```
Odona is ready.
- Connected and signed in
- Credits: 1,173 left, refill on 2026-12-24
- Tracking 4 brands and 1 creator
Try: /odona:brand-research Khaadi · /odona:weekly-brief · /odona:deep-research
```

## Reference

The full tool contract is in `references/odona-tools.md`: read it for a tool's inputs and limits.

<!-- shared:prices -->
## Credits

Odona charges the person's credits for what it sends:

| What | Credits |
| --- | --- |
| Each ad, in a list, on a board or through `odona:get_ad` | 1 |
| Each Instagram post, in a list or on a board | 1 |
| Brand, creator, board or analysis rows in a list | 1 per 5 rows |
| One record: a brand, its analytics, an Instagram account, the category list | 1 |
| A new AI analysis of a video ad or a reel | 11 |
| A new AI analysis of an image ad, a carousel or an image post | 6 |
| A new AI analysis of a brand | 51 for its top 10 ads, 101 for the whole brand, 5 per new ad + 1 to refresh it |
| An analysis this account already opened | 1 |
| Tracking, untracking, saving, unsaving; creating a board, adding, moving or removing board items | 1 |
| Adding a brand Odona doesn't have | 10 |
| The balance, feedback, an empty answer, "still working" or "fetching", a refused call | 0 |

Some of these rates are proposals and may still change; every answer's `credits` says what a call really cost.

- **Estimate, then get one go-ahead.** Before the first paid call of a task, count the calls you plan and multiply by the rates. Tell the person the estimate ("about 28 credits"), name each AI analysis and each change with its own price, and wait for a yes. After that, don't ask again at every step.
- **Small tasks go ahead.** A task of 3 credits or less needs no go-ahead (finding one brand, one ad); still say what it cost. Changes and AI analyses always need one.
- **Ask again only when the plan grows** past what was agreed: another brand, another analysis, more pages.
- **Keep lists small.** Every ad is a credit: ask for 10 ads or fewer. When you only need the right brand, 5 rows.
- **Count as you go.** Every answer's `credits.used` is that call's cost. End with "Odona credits used: 27 · left: 1,173", the last answer's `credits.left`.
- **Never guess the balance.** `odona:get_credits` is free.
<!-- /shared:prices -->

<!-- shared:links -->
## Links

Every brand and ad you mention gets a link, so the person can open it.

- **An ad:** its `odonaUrl` (opens it in Odona) and its Meta Ad Library page, `https://www.facebook.com/ads/library/?id=<libraryId>`.
- **A brand:** its `odonaUrl`, `https://app.odona.io/brands/<brandId>`. Add `?tab=creative-analysis` for its analysis, `?tab=instagram` for its Instagram.
- **A creator:** `https://app.odona.io/creators/<accountId>`.
- **An Instagram post:** its own link when the answer gives one; otherwise the account's Odona page.
- **A board or an analysis:** its `odonaUrl` from the answer.
- **The plan and credits page:** `https://app.odona.io/?settings=plan`.
- Use the links answers carry, or build them from these patterns with ids a tool returned. Never invent an id or a link.
- In a table, put links in a Link column. In prose, put the link on the name.
- Odona links open for signed-in Odona users; Ad Library links open for anyone.
<!-- /shared:links -->
