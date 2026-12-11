---
name: deep-research
description: Runs a complete, interactive research job on a brand with Odona - it asks what to include (competitors, comparisons with named brands, creatives and hooks, the category's market, Instagram, ad teardowns, a creative brief, a board of the best ads), asks for the inputs each part needs such as brands or links to compare, shows a credit estimate, and after a go-ahead writes one complete report with links. Use when the person asks for a deep research, a full or complete report, everything about a brand, or a competitive analysis with several parts.
---

# Deep research

Every Odona research part in one job and one report. It asks before it runs: what to include, the inputs each part needs, and a credit estimate the person approves.

## 1. Confirm the brand (1 credit)

The person gives a name, a website or an Ad Library link. Say the lookup costs 1 credit, call `odona:search_brands` with `sort: "best_match"` and `limit: 5`, and show the matching rows with their website and live ads. Ask which one unless one row clearly matches. Not in Odona: offer `/odona:add-and-track` first.

## 2. Pick the parts

Ask one multiple-choice question, with the defaults ticked. Use your question tool if you have one; otherwise ask in the conversation.

| Part | Default | Estimate |
| --- | --- | --- |
| Snapshot and momentum | yes | 11 |
| Competitors: the 5 closest, side by side | yes | 10 |
| Compare with brands the person names | | 2 per brand |
| Creatives and hooks: the 10 longest-running video ads | yes | 10 |
| The category's market: leaders, risers, fallers | | 12 |
| Instagram: the account and 5 posts | yes | 6 |
| Ad teardowns: ads the person pastes | | 1 per ad; + 11 for a video's AI analysis, + 6 for an image's |
| A creative brief for the person's own brand | | 0 |
| Save the best ads to a board | | 1, + 1 for a new board |

## 3. Ask for each part's inputs

Only for the parts picked, in one message:

- **Compare:** "Which brands? Type names or paste links (website, Facebook page or Ad Library)."
- **Ad teardowns:** "Paste the ad links (Odona or Ad Library)." Ads Odona hasn't seen are fetched from Meta. Ask whether each gets an AI analysis (11 for a video, 6 for an image or carousel, 1 if already opened).
- **Board:** "Which board, or the name of a new one?" (`odona:list_boards` shows theirs.)
- **Market:** confirm the brand's category or let them pick another; ask where the person sells and about an audience (women, men, kids, unisex).
- **Creative brief:** "Your brand, product, offer and audience."
- **Instagram:** the handle, only if Odona has no account for the brand (you find out in step 6).

## 4. Pick the depth

| Depth | Adds | Credits |
| --- | --- | --- |
| Standard | No AI analysis | 0 |
| Deep | AI analysis of the brand's top 10 ads: hooks, angles, Brand DNA | 51, or 1 if already opened |
| Deep, whole brand | The same over its top 100 videos | 101 |
| Deep + rivals | The top-10 analysis for its top 3 rivals as well | 153 more |

A brand the account analyzed before, with new ads since, can be refreshed instead: 5 per new ad + 1.

## 5. Show the estimate and wait for go

Get the balance with `odona:get_credits` (free), then show:

```
Deep research: Khaadi (khaadi.com)

Part                                   Credits
Snapshot and momentum                       11
Competitors (5)                             10
Compare with Sapphire, Limelight             4
Creatives and hooks                         10
Instagram                                    6
Creative brief for your brand                0
AI analysis of Khaadi (Deep)                51

Estimate: about 92 credits, about 20 Odona calls · you have 1,173
Takes a few minutes; the AI analysis adds several more.
Reply "go", change a part, or drop the analysis.
```

Don't start until the person says go.

## 6. Run the parts

In this order, with one short line as each finishes ("Competitors done: 5 rivals, 10 credits"):

1. **Deep:** start `odona:analyze_brand` for the brand first (`scope: "top10"` or `"whole"`, or `refresh: true`, as agreed), and for the top 3 rivals right after part 3; follow "Waiting for slow work".
2. **Snapshot and momentum:** `odona:get_brand_analytics`; `odona:get_brand_ads` with `status: "active"` and `limit: 10`.
3. **Competitors:** `odona:get_brand_competitors`; the first 5, each with `odona:get_brand_analytics`.
4. **Compare:** for each named brand, find it (`odona:search_brands`, best match, 5 rows; ask if unclear) and call `odona:get_brand_analytics`. An Ad Library link goes straight into the search.
5. **Creatives and hooks:** `odona:get_brand_video_ads` with `sort: "longest"` and `limit: 10`.
6. **Market:** `odona:get_category_brands` with the category (and audience) and `limit: 20`; `odona:get_brand_analytics` for the top 8.
7. **Instagram:** `odona:get_instagram`, then `odona:get_instagram_posts` with `limit: 5`.
8. **Ad teardowns:** `odona:get_ad` per ad (an ad Odona hasn't seen answers `fetching` first); `odona:analyze_ad` where agreed.
9. **Creative brief:** from everything above; no extra calls.
10. **Board:** `odona:create_board` if it is a new one, then `odona:add_to_board` with the chosen ads in one call.

In Claude Code, the plugin's `researcher` agent can run parts 3, 4 and 6 and hand back tables, keeping long answers out of the conversation. It can't ask the person anything, so every question comes before step 6.

If spending reaches the estimate before the end, stop and ask before going on. A deep research is a request for everything, so the report covers every part picked in one go; "How to answer" still applies to how each section reads.

## 7. Write the complete report

Keep only the sections for the parts picked:

```
> **Full data saved:** <n> brands, <n> ads → `<file>`
> Every brand, number and link Odona returned is in that file. Below are the highlights.

# <Brand>: Odona deep research, <date>

<Verdict: three to five lines.>

## Snapshot
## Momentum (30 days)
## Top inspirations         the long-running ads worth looking at, with links
## Brand DNA                (Deep)
## Top competitors          table with links
## Compared with <brands>   table with links
## The <category> market    leaders, risers, fallers, with links
## Who to follow, copy and study   one line each, with why
## Instagram
## Ad teardowns             one block per ad
## Creative brief for <the person's brand>
## Opportunities            3 to 7 moves, each tied to evidence
## Saved to <board>         link, and the ads saved
## Data notes               what Odona read and since when; anything missing
## What next                3 or 4 next steps, each with its Odona cost or "no Odona credits", also asked as a question

> **Full data saved:** <n> brands, <n> ads → `<file>`
```

- **An ad teardown block:** hook (first line, or first seconds), angle, offer, call to action and landing page, format and variants, running since, why it may work, what to borrow.
- **The creative brief:** objective, audience, 3 to 5 angles to test (each with the ads that back it), 5 to 10 hooks, offers, formats, what to avoid. Borrow structure, never a competitor's words.

In Claude Code, also save it as `odona-deep-<brand>-<yyyy-mm-dd>.md` in the current folder unless the person says otherwise; in Claude's chat apps, an artifact when you can.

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
