---
name: compare-brands
description: Compares two to five Meta advertisers side by side with Odona - live ads, 30-day change, formats, landing pages, calls to action and how long their ads run, with example ads and links. Use when the person asks to compare brands, says X vs Y, asks who is winning, bigger or growing faster, or lists several brands or links to put next to each other.
---

# Compare brands

Puts 2 to 5 brands side by side and says who leads on what.

## Steps

1. **Find each brand.** `odona:search_brands` with `sort: "best_match"` and `limit: 5` per brand (1 credit each). Pick rows by the rules below; ask when one is unclear. A brand Odona doesn't have: offer `/odona:add-and-track` and compare the rest.
2. **Estimate and go-ahead.** Numbers only: 2 credits a brand. With each brand's 3 longest-running ads: 5 a brand. Ask which they want and wait for a yes.
3. **Numbers.** `odona:get_brand_analytics` for each brand. In Claude Code, with 4 or more brands, the plugin's `researcher` agent can do this and return one table.
4. **Examples** (if wanted). `odona:get_brand_video_ads` with `sort: "longest"` and `limit: 3` per brand; for a brand with few videos, `odona:get_brand_ads` with `status: "active"` and `limit: 3`.
5. **Write the comparison.**

## The comparison

```
# <Brand A> vs <Brand B> vs …: Odona comparison, <date>

<Who leads, in two lines.>

|                                 | <Brand A> | <Brand B> | … |
| ---                             | ---       | ---       |   |
| Live ads                        |           |           |   |
| 30-day change                   |           |           |   |
| Launched / stopped (30 days)    |           |           |   |
| Main formats                    |           |           |   |
| Top landing sites               |           |           |   |
| Top calls to action             |           |           |   |
| How long live ads have run      |           |           |   |
| Odona page                      | link      | link      |   |

## What stands out
3 to 5 bullets: who is scaling, who is testing, who leans on one format or one offer.

## Example ads                    (if pulled)
| Brand | Ad | Format | Running since | Hook or headline | Links |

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
