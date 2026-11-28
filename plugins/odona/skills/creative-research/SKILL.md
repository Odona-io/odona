---
name: creative-research
description: Researches ad creatives with Odona - the hooks, angles, offers and formats behind the ads that keep running, for one brand or across a category, with links to every example, and saves the best ads to a board on request. Use when the person asks what hooks or angles work, what ads are working in a niche or for a brand, for winning or longest-running ads, for creative inspiration, or for a swipe file.
---

# Creative research

Finds the ads that keep running and pulls out what they share: hooks, angles, offers, formats.

## Two modes

- **One brand:** "what's working for Khaadi".
- **A category:** "what hooks work in skincare". Map the words to a category key with `odona:list_categories` (1 credit), unless a brand row already gives it.

## Steps

1. **Find the subject.** A brand: `odona:search_brands` with `sort: "best_match"` and `limit: 5`. A category: pick its key; ask if two fit.
2. **Estimate and go-ahead.**
   - One brand: its 10 longest-running videos (10) + 5 live image ads (5): about 16 credits.
   - A category: its top 5 brands (1) + each one's 3 longest-running videos (15): about 17 credits.
   - AI analyses only when asked, named with their price: a brand's top 10 for 51, one video for 11, one image or carousel for 6 (1 if already opened).
3. **Pull the ads.**
   - One brand: `odona:get_brand_video_ads` with `sort: "longest"` and `limit: 10`; `odona:get_brand_ads` with `format: "IMAGE"`, `status: "active"` and `limit: 5`.
   - A category: `odona:get_category_brands` with `limit: 5`; then `odona:get_brand_video_ads` with `sort: "longest"` and `limit: 3` for each.
4. **Use analyses already opened.** `odona:my_analyses` with the `brandId` (1 credit per 5 rows) lists what this account already analyzed, and video ads carry their analysis state. `odona:analyze_ad` returns an opened analysis for 1 credit: use it rather than guessing the hook.
5. **Deeper, if agreed:** `odona:analyze_brand` or `odona:analyze_ad` (videos, images and carousels), following "Waiting for slow work".
6. **Find the patterns.** From copy, headlines, calls to action, formats, running time and any analyses: the hook (first line, or first seconds of a video), the angle (the reason to buy it argues), the offer, the format. Count how often each appears among the long-runners.
7. **Save to a board, if asked.** List the ads you would save and ask which board: one from `odona:list_boards`, or a new one with `odona:create_board` (1). After a yes, `odona:add_to_board` with all of them in one call (1 credit, a change). Saving with `odona:save_ad` instead files each ad into the most recent board (1 each).
8. **Write it up.**

## The write-up

```
# What works: <brand or category>, Odona creative research, <date>

<The two or three patterns that matter most.>

## Patterns
| Pattern | Kind (hook, angle, offer, format) | Seen in | Example ads |

## The long-runners
| Brand | Ad | Format | Running since | Hook or headline | Links |

## Try this
3 to 5 concrete creative ideas, each pointing to the ads that back it.

Saved to: <board> (link)          (when saved)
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
