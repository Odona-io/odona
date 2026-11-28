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
- **Market:** confirm the brand's category or let them pick another; ask about an audience (women, men, kids, unisex).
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

If spending reaches the estimate before the end, stop and ask before going on.

## 7. Write the complete report

Keep only the sections for the parts picked:

```
# <Brand>: Odona deep research, <date>

<Verdict: three to five lines.>

## Snapshot
## Momentum (30 days)
## Creative strategy        the long-running ads, with links
## Brand DNA                (Deep)
## Competitors              table with links
## Compared with <brands>   table with links
## The <category> market    leaders, risers, fallers, with links
## Instagram
## Ad teardowns             one block per ad
## Creative brief for <the person's brand>
## Opportunities            3 to 7 moves, each tied to evidence
## Saved to <board>         link, and the ads saved
## Data notes               what Odona read; credits used N of the estimated M, left L
```

- **An ad teardown block:** hook (first line, or first seconds), angle, offer, call to action and landing page, format and variants, running since, why it may work, what to borrow.
- **The creative brief:** objective, audience, 3 to 5 angles to test (each with the ads that back it), 5 to 10 hooks, offers, formats, what to avoid. Borrow structure, never a competitor's words.

In Claude Code, also save it as `odona-deep-<brand>-<yyyy-mm-dd>.md` in the current folder unless the person says otherwise; in Claude's chat apps, an artifact when you can.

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
