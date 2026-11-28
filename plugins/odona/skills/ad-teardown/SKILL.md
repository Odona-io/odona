---
name: ad-teardown
description: Tears down one ad with Odona - its hook, angle, offer, call to action and landing page, format and variants, how long it has run, why it may be working and what to borrow, with an optional AI analysis of a video, image or carousel ad; an ad Odona hasn't seen yet is fetched from Meta. Use when the person pastes an ad link or Ad Library id, or asks to break down, analyse or explain an ad, or why an ad works.
---

# Ad teardown

Takes one ad apart and says what to borrow from it.

## Steps

1. **Get the ad's id.** From an Odona link (`?ad=<libraryId>`), an Ad Library link (`?id=<libraryId>`) or a bare id. A link to a Facebook post or page isn't an ad: ask for the Ad Library link.
2. **The ad.** `odona:get_ad` (1 credit). An ad Odona hasn't seen yet answers `fetching` while Odona fetches it from Meta (free); follow "Waiting for slow work". `not_found` means Meta couldn't serve it either: say so and stop.
3. **AI analysis.** Offer it with its price: 11 credits for a video, 6 for an image or carousel, or 1 if already opened. With a yes, `odona:analyze_ad`, following "Waiting for slow work". An image analysis has no emotions; it adds the offer and its prices, products, people, the look, and the text on each image.
4. **Write the teardown.**

## The teardown

```
# Ad teardown: <brand>, <format>, running since <date>

| Brand | Format | Platforms | Running since | Variants | Links |

**Hook:** the first line, or the first seconds of the video.
**Angle:** the reason to buy it argues.
**Offer:** price, discount, bundle, guarantee.
**Call to action and landing page:** the button, where it goes, whether they match.
**Format:** what the media is and how it is cut.
**From the AI analysis, when run:** emotions and script (a video); offer prices, products, people, the look and the text on each image (an image or carousel).

## Why it may be working
2 to 4 points: running time, variants, what it does differently.

## What to borrow
2 to 4 concrete moves for the person's own ads.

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

<!-- shared:waiting -->
## Waiting for slow work

An AI analysis takes minutes, adding a brand 2–5 minutes; a brand's Instagram the first time it is opened, and an ad Odona hasn't seen before, take a moment too.

1. Start slow work first. The first call answers `running` with `retryAfterSeconds` (an added brand, a first Instagram read or an ad being fetched answers `fetching`).
2. Carry on with the other steps meanwhile.
3. After `retryAfterSeconds`, call again: the same analysis tool with the same inputs, `odona:get_brand` for an added brand, `odona:get_instagram` for Instagram, `odona:get_ad` for an ad being fetched. Checking while it still works is free.
   - In Claude Code, run `sleep <seconds>` as a background command; its finish wakes you to check, and you can keep working meanwhile.
   - Without a timer, check again at your next step.
4. After about 15 minutes of checks, stop. Tell the person it is still running and that asking again later costs nothing extra.
5. Other answers:
   - `done`: use the result.
   - `failed`: the credits came back; say why.
   - `not_ready`: the ad's or post's files are still being stored; try later.
   - `not_supported`: that kind can't be analyzed; say so.
   - `not_found`: Odona doesn't hold it, and Meta couldn't serve it.
   - `insufficient_credits`: nothing was charged; give the plan page.
<!-- /shared:waiting -->
