---
name: market-scan
description: Scans one market or category with Odona - who the person is up against where they sell, the ads worth looking at, and who to follow, copy and study, with links and the full data in a file. Use when the person asks what is happening in a market, niche or category, who the biggest advertisers in a space are, who is growing, how to enter or launch in a market, or for a market overview such as lawn, skincare or furniture.
---

# Market scan

Who the person is up against in one category, where they sell: the top competitors, the ads worth looking at, and who to follow, copy and study.

## Steps

1. **Pick the category.** Map the person's words to a category key with `odona:list_categories` (1 credit). If two fit, ask in step 2.
2. **One question, before anything else is paid for.** Ask, in one question dialog:
   - **Depth**, always these three options with these labels and estimates (plus, if the request suggests one, one option of your own):
     | Depth | What it covers | Estimate |
     | --- | --- | --- |
     | Lighter | The top 20 brands, numbers for the 5 biggest that sell where the person does, 2 long-running ads from each of the top 3 | about 16 credits |
     | Recommended | The top 40 brands, numbers for the 8 biggest that sell there, 4 long-running ads from each of the top 5 | about 37 credits |
     | Deeper | The top 60 brands, numbers for the 10 biggest that sell there, 5 ads from each of the top 6, and two searches across all ads for the category's own words | about 73 credits |
   - **Where they sell:** always **Pakistan** and **Global (every country)**, plus up to two countries the data suggests. Odona's lists hold every country (see "Where the person sells matters").
   - **Audience** (everyone, women, men, kids), only when the category is split that way.
3. **Brands.** `odona:get_category_brands` with the key (and audience), 20 or 30 rows a page, paging with `nextCursor` up to the depth's rows. Keep the brands that sell where the person sells, and note how you judged each one.
4. **Numbers.** `odona:get_brand_analytics` for the biggest of those brands, as many as the depth allows. In Claude Code the plugin's `researcher` agent can do this and return one table.
5. **Ads.** For the top brands, `odona:get_brand_ads` with `status: "active"`, `age: "old"` and the depth's limit: ads running longest are the ones most likely to sell. For the brand that launches the most new ads, add its newest (`age: "new"`).
6. **Deeper only: search all ads.** `odona:browse_feed` with `sort: "longest"` and words only this category uses (plus the country or currency); drop off-topic rows.
7. **Save the full data** (see "How to answer"): every brand, number and ad, with links and how each brand's country was judged.
8. **Write the scan.** When the person also asked for a plan, the plan is the first next step, not part of this answer.

## The scan

```
> **Full data saved:** <n> brands, <n> ads → `<file>`
> Every brand, number and link Odona returned is in that file. Below are the highlights.

# <Category> in <where they sell>: who you're up against

**In short:** two or three lines: how crowded it is, what most brands sell on, where there is room.

*Source: Odona's tracked Meta ads, read <date>. Counts are what Odona tracks and can be lower than Meta's own.*

## Your top competitors
| Brand | Ads now | 30-day change | Sells on | Link |               (the top 5; "Sells on" in a few words)
One or two lines under it: what the top brands have in common.

## Top inspirations: ads to look at
| Brand | The ad, in a few words | Running for | Why look | Links |   (3 to 5 long-runners)

## Who to follow, copy and study
- **Follow:** the brand to watch week to week, and why.
- **Copy:** the closest model for a newcomer, and what to copy (the structure, never the words).
- **Study:** the brand doing something different (testing the most, another angle), and what to learn from it.

## What this means for you
2 or 3 bullets.

## What next
3 or 4 next steps, one line each, each with its Odona cost or "no Odona credits", also asked as a question.

> **Full data saved:** <n> brands, <n> ads → `<file>`
```

## Reference

The full tool contract is in `references/odona-tools.md`: read it for a tool's inputs and limits.

<!-- shared:answers -->
## How to answer

These are defaults. When the person asks for something else (everything at once, every row, a credit count), do what they ask.

- **The goal is guidance.** Give advice and analysis backed by the data Odona returned. The data supports the answer; it isn't the answer.
- **Plain words.** Section titles and table headers in everyday words ("Ads running now", "Running for"). Never Odona's field names (`liveAds`, `medianActiveAgeDays`) or Meta's format codes (say "auto-mixed ad" for DCO, "catalog ad" for DPA).
- **The skill's layout is the answer.** Keep every section of it, in its order and with its headings. A section with nothing to show says so in one line; never drop it.
- **Show a little of the data.** In each section, one table of the top 3 to 5, then a short read of what it means. Don't walk through every row.
- **Tables stay narrow.** At most 5 columns, and every cell a name, a number or a few words (under about 40 characters, never a sentence). Put the explanation in a line or two under the table. A wide table turns into a stack of cards in a terminal and can't be scanned.
- **Keep the full data in a file.** When the answer is built on lists of brands or ads, save everything this task fetched (every brand, number, ad and link, at the depth the person picked) to a file. In Claude Code, a markdown file in the current folder named `odona-<topic>-<yyyy-mm-dd>.md`; in Claude's chat apps, an artifact or a file when you can. Open the answer with this callout and close it with the first line of it again, so the person sees at once that nothing was left out:

  > **Full data saved:** 12 brands, 40 ads → `odona-<topic>-<date>.md`
  > Every brand, number and link Odona returned is in that file. Below are the highlights.

  Only the counts and where it is saved; no list of what is inside.
- **Only claim what the data shows.** Every brand, number and ad in the answer comes from a tool answer in this conversation. Advice from general know-how is fine, but say it is general advice, not Odona data. Never name a brand, a price or a result you didn't get from a source.
- **Say where numbers came from when sources mix.** When the request uses Odona together with other sources (a file, a document, a web search, another tool, your own knowledge), say which data came from Odona and which from the others. Group it or say it in passing ("from Odona: …; from the web: …"); don't tag every line. With Odona the only source, one source line under the title is enough.
- **Ask before writing for the person's own business.** A launch plan, a brief, a script or an ad of theirs is about their brand, so before writing it, ask for what is missing and wait: the brand name, products and prices, the look (colours, style), the audience, the offer, the budget, the language. Ask only what that step needs and this conversation doesn't already have, in one question dialog: each item offers "Suggest one for me" and "Skip, use a placeholder" (a typed answer goes in the dialog's own text box). When several steps were picked at once, ask once, before any of them. Never present an invented name, price or audience as theirs; a skipped item becomes a marked placeholder, such as [BRAND].
- **One step per answer.** Answer what was asked, then stop. When a request bundles several steps ("research the market and give me a plan"), do the first one now and offer the rest as next steps, unless the person says to do it all at once.
- **End with what to do next.** 3 or 4 next steps, one line each, only ones this connection can do (see "Offer only what this connection can do"). Each one says whether it uses Odona again and what that costs:
  - Works only from the data already fetched (a plan, a brief from this scan): "no Odona credits".
  - Calls Odona: its estimate ("about 6 Odona credits"), and what makes it bigger (an AI analysis: "+11 for a video").
  - Changes something in the account (tracking, saving, a board), offered only when the connection has that tool: say so and give its cost.

  If you have a question tool, also ask them as a question with those options, so the person picks the next step in one click; otherwise list them and ask which one. A pick of an option that showed its cost and, for a change or an AI analysis, said what it does, is the go-ahead for that step.
<!-- /shared:answers -->

<!-- shared:start -->
## Before you start

- **Tool names:** in these steps, `odona:<tool>` means the Odona tool of that name (for example `odona:search_brands`). A command with a slash, `/odona:<skill>`, is another Odona skill.
- **Is Odona connected?** Its tools have names ending in `search_brands`, `get_brand_analytics` and so on. If none are there, stop and tell the person to run `/odona:setup`, or, in Claude's chat apps, to connect Odona in the plugin's Connectors tab.
- **Refused calls cost nothing.** Read why and act on it:
  - No plan, or out of credits: say so, give the plan page (`https://app.odona.io/?settings=plan`) and stop calling Odona.
  - The connection may not change things: ask the person to reconnect Odona once (Claude Code: `/mcp`, then `odona`), then try again.
  - The tracked-brand limit is reached: give the slots used and the limit; suggest untracking one or upgrading.
  - Wrong input (an unknown brand, an invalid value): fix the input. Never repeat the same call unchanged.
- **Offer only what this connection can do.** Some Odona tools are still being built (tracking, saving, boards, brand and Instagram analyses, feedback). Before you offer anything (a next step, a depth, an action), check that the tools it needs are in your tool list right now. A step whose tool isn't there is never offered. If the person asks for it anyway, say it isn't available through Claude yet, and point to the Odona app (`https://app.odona.io`) when it can be done there.
- **A tool you need isn't there in the middle of a task?** Skip that part, say it isn't available yet, and finish the rest. Don't imitate it with other calls.
<!-- /shared:start -->

<!-- shared:rules -->
## Reading Odona's data

- **Pick the right brand.** Search with `sort: "best_match"` and `limit: 5`. Choose the row whose website matches the brand and that has the most live ads. If two rows still fit, show both and ask. Never just take the first row.
- **A brand's size is its live ads,** never a "seen" or discovery counter.
- **Where the person sells matters.** Odona holds advertisers from every country and its lists can't be filtered by country, so a category's biggest advertisers are often foreign. When a task is about a market, ask where the person sells (in the same question as the depth). The options always include **Pakistan** and **Global (every country)**; add up to two more countries the data suggests. Anything else is typed. Then keep the brands that sell there, judged from what the data shows: a country web domain (`.co.uk`, `.de`), the currency in ads and prices, the country named in ad copy or landing pages. Say how you judged, and mark a brand as a guess when the data doesn't settle it. Page further down a list (within the agreed depth) when the local brands sit lower in it.
- **A brand's country field is not where it advertises.** Don't use it to judge where a brand runs ads.
- **Numbers before ads.** `odona:get_brand_analytics` answers "how big, how fast, which formats" for 1 credit; pull ads only to show examples.
- **Don't fetch a brand twice.** A row from a search or `odona:my_brands` already is its record.
- **30-day change** = live ads now minus live ads 30 days ago = launched + came back − stopped. When the 30-days-ago number is missing, the brand hasn't been tracked that long: say so. Mention "came back" only inside that sum.
- **Running time** is the days since `startedOn` for a live ad. A stopped ad has no stop date yet: don't say how long it ran.
- **Long copy:** when `adCopyTruncated` is true, the text stops at 1,000 characters; call `odona:get_ad` only if the rest matters.
- **Feeds:** `odona:browse_feed` holds live ads from every brand worldwide, up to 500 per sort and filter set, and its text search matches anywhere in an ad, hashtags included. It has no category filter, so a common phrase brings back other categories' ads: search with words only the category uses (adding the country or currency when it matters), and drop off-topic rows before using them. The same creative can come back as several ads: count it once. For tracked brands keep `odona:my_brands_feed`'s default `random` sort, which is brand-balanced.
- **Paging:** pass `nextCursor` back unchanged with the same inputs; `null` means the end.
- **Say what Odona read.** Odona's counts can be lower than Meta's own. A number that stands alone is worded as Odona's ("Odona tracks 120 live ads", not "Meta shows 120 ads"); for tables, one source line under the title covers it ("Counts are what Odona tracks and can be lower than Meta's own").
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

- **Research and costly tasks start with three depths.** Before the first paid call of a task, ask ONE question with three options, each with what it covers and its estimate (count the calls you plan and multiply by the rates): **Lighter** (10 ads or fewer), **Recommended** (mark it so), **Deeper** (more brands, more ads, a wider search). These three are always offered, with these labels; a skill that lists its own depths fills them in. You may add one option of your own when the request suggests one (for example, only the brands they named). Ask the task's other setup questions (where the person sells, the audience, which brands) in the same dialog. Use your question tool if you have one; otherwise ask in the conversation. Name each AI analysis and each change with its own price. Wait for a pick, then don't ask again at every step.
- **Small tasks go ahead.** A task of 3 credits or less needs no question (finding one brand, one ad). Changes and AI analyses always need a yes.
- **Ask again only when the plan grows** past the pick: another brand, another analysis, more pages.
- **Fetch what the pick allows.** Lighter keeps lists to 10 ads or fewer; when you only need the right brand, 5 rows. The full data file holds everything the picked depth fetched.
- **Don't talk about credits in the answers.** No running count, no "credits used" or "left" line. The person's credits are there to be used. Costs appear only where the person decides what to spend: the question that asks for a go-ahead, and each next step that would call Odona again (one that works only from data already fetched says "no Odona credits").
- **Warn once when the balance runs low.** When an answer's `credits.left` falls below about 15–20% of the plan's monthly credits (Trial 200, Starter 1,000, Pro 5,000, Agency 20,000; if you can't tell the plan, take the smallest of these at or above the first balance you saw), say it once, in one line, with the credits left and the plan page. Not again in this conversation.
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
