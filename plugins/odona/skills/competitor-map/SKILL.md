---
name: competitor-map
description: Maps a brand's competitors with Odona - its closest rivals in the same category, ranked, with each one's size, momentum and main formats, and where the brand sits among them, with links. Use when the person asks who their or a brand's competitors are, who else sells the same thing, who the rivals are, or for a competitive landscape around one brand.
---

# Competitor map

Finds a brand's closest rivals and places them: who is big, who is growing, who is fading.

## Steps

1. **Find the brand.** `odona:search_brands` with `sort: "best_match"` and `limit: 5`; pick the row by the rules below. For "my competitors", ask for their brand or website first.
2. **Estimate and go-ahead.** The rivals list (about 5) + numbers for the brand and its top 8 rivals (9): about 15 credits.
3. **Rivals.** `odona:get_brand_competitors`. A brand Odona hasn't classified yet gets none: say so, and offer `/odona:market-scan` for a category the person names.
4. **Numbers.** `odona:get_brand_analytics` for the brand and its top 8 rivals. In Claude Code the plugin's `researcher` agent can do this and return one table.
5. **Place them:** leaders (most live ads), risers (biggest 30-day growth), fading (shrinking), niche players (small but steady).
6. **Write the map.**

## The map

```
# <Brand>'s competitors: Odona map, <date>

<Where the brand stands among its rivals, in two lines.>

| # | Brand | Live ads | 30-day change | Main format | Role | Link |
(the brand itself is a row too, marked)

## Leaders · Risers · Fading · Niche players
One line each, naming the brands.

## What to watch
3 bullets: the rival to study first and why, a format or offer gap, a rival that just started scaling.

Odona credits used: N · left: M
```

## Reference

The full tool contract is in `references/odona-tools.md`: read it for a tool's inputs and limits.

<!-- shared:start -->
## Before you start

- **Tool names:** in these steps, `odona:<tool>` means the Odona tool of that name (for example `odona:search_brands`). A command with a slash, `/odona:<skill>`, is another Odona skill.
- **Is Odona connected?** Its tools have names ending in `search_brands`, `get_brand_analytics` and so on. If none are there, stop and tell the person to run `/odona:setup`, or, in Claude's chat apps, to connect Odona in the plugin's Connectors tab.
- **Refused calls cost nothing.** Read why and act on it:
  - No plan, or out of credits: say so, give the plan page (`https://app.odona.io/?settings=plan`) and stop calling Odona.
  - The connection may not change things: ask the person to reconnect Odona once (Claude Code: `/mcp`, then `odona`), then try again.
  - The tracked-brand limit is reached: give the slots used and the limit; suggest untracking one or upgrading.
  - Wrong input (an unknown brand, an invalid value): fix the input. Never repeat the same call unchanged.
- **A tool you need isn't there?** Skip that part, say it isn't available yet, and finish the rest. Don't imitate it with other calls.
<!-- /shared:start -->

<!-- shared:rules -->
## Reading Odona's data

- **Pick the right brand.** Search with `sort: "best_match"` and `limit: 5`. Choose the row whose website matches the brand and that has the most live ads. If two rows still fit, show both and ask. Never just take the first row.
- **A brand's size is its live ads,** never a "seen" or discovery counter.
- **A brand's country field is not where it advertises.** Don't infer where it runs ads from it.
- **Numbers before ads.** `odona:get_brand_analytics` answers "how big, how fast, which formats" for 1 credit; pull ads only to show examples.
- **Don't fetch a brand twice.** A row from a search or `odona:my_brands` already is its record.
- **30-day change** = live ads now minus live ads 30 days ago = launched + came back − stopped. When the 30-days-ago number is missing, the brand hasn't been tracked that long: say so. Mention "came back" only inside that sum.
- **Running time** is the days since `startedOn` for a live ad. A stopped ad has no stop date yet: don't say how long it ran.
- **Long copy:** when `adCopyTruncated` is true, the text stops at 1,000 characters; call `odona:get_ad` only if the rest matters.
- **Feeds:** `odona:browse_feed` holds live ads from every brand worldwide, up to 500 per sort and filter set, and its text search matches anywhere in an ad, hashtags included. For tracked brands keep `odona:my_brands_feed`'s default `random` sort, which is brand-balanced.
- **Paging:** pass `nextCursor` back unchanged with the same inputs; `null` means the end.
- **Say what Odona read.** Write "Odona tracks 120 live ads", not "Meta shows 120 ads"; Odona's counts can be lower than Meta's.
<!-- /shared:rules -->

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
