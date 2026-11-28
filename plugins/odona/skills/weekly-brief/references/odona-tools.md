<!-- Copied from shared/tools.md by scripts/sync-shared.mjs. Edit that file, then run the script. -->

# Odona MCP tools

Contract v1, DRAFT of 2026-11-27: the 28 tools of the Odona MCP contract, plus the tools and behaviour the API plan's phases 2, 3, 4, 5 and 6 add. Anything marked **(assumed)** is not in the MCP contract yet: its name, inputs or price are our assumption, to be confirmed and tested only once it is live. Skills name a tool as `odona:<tool>`; the sync check refuses any name that has no heading of its own below.

## Connection

- Server: `https://mcp.odona.io/mcp`. The `/mcp` path is required.
- Sign-in: OAuth with the person's Odona account, in their browser. There is no API key. A connection made before the tools that change things existed signs in again once to allow them.
- Tool names differ by how Odona was connected: through this plugin in Claude Code they read `mcp__plugin_odona_odona__<tool>`, added by hand `mcp__odona__<tool>`, in Claude's chat apps under the Odona connector. Match on the part after the prefix.

## How every tool behaves

- **Credits:** every answer carries `credits`: `used` by this call, `left` on the account, `resetsOn` (the day plan credits refill). A list never costs more than its `limit`. Rates are in the Credits section.
- **Lists:** `limit` is 10 by default; ads, posts and board items take at most 15, brand rows at most 50. Public lists page by `cursor`: pass the answer's `nextCursor` back with the same inputs; `null` means the end. The account's own lists (`my_…`, boards) page by `page`.
- **Ids:** `brandId` is the Odona id on every brand row; `libraryId` is Meta's Ad Library id of an ad; `accountId` is an Instagram account's Odona id; `postId` is an Instagram post's id; `boardId` is a board's id.
- **Refused calls cost nothing:** wrong input (an unknown brand, an invalid value, a cursor from another list), no plan, no credits, a tracked-brand limit reached, a connection that may not change things. The answer says why.
- **Changes:** `add_brand`, `track_brand`, `untrack_brand`, `save_ad`, `unsave_ad`, `track_creator`, `untrack_creator` and the board changes are marked as changes; the app may show its own allow prompt. There is no quote or confirm step: rates are fixed and told up front.

## Records

### The ad

Every tool that sends an ad sends this form. `get_ad` sends the same form with `adCopy` up to 5,000 characters and up to 10 media files.

| Field | What it holds |
| --- | --- |
| `libraryId` | Meta's Ad Library id. Public page: `https://www.facebook.com/ads/library/?id=<libraryId>` |
| `brand` | `{ id, name, liveAds }`; left out where the brand is already known (`get_brand_ads`, `get_brand_video_ads`) |
| `status` | `active` or `inactive` |
| `startedOn` | The day Meta says the ad started, `yyyy-mm-dd` |
| `displayFormat` | `IMAGE`, `VIDEO`, `DCO`, `DPA`, … |
| `platforms` | `facebook`, `instagram`, … |
| `headline`, `ctaText` | Headline and button text |
| `adCopy` | The ad's text, up to 1,000 characters |
| `adCopyTruncated`, `adCopyLength` | `true` when the text was cut, and its full length |
| `destination`, `destinationHost` | The landing link (up to 300 characters) and its site |
| `variants` | How many ads share this creative |
| `media`, `mediaCount` | Up to 3 files `{ kind: video, image or thumb, url }`, and how many files the ad has in all |
| `isSaved` | Whether this account saved it |
| `odonaUrl` | Opens the ad in the Odona app (`…/brands/<brandId>?ad=<libraryId>`) |

### Other records

The brand row, analytics, competitor rows, Meta pages, analyses, Instagram accounts and posts, boards, categories and the credit summary are described in words until the contract fixes their fields. Every brand row carries the brand's id, its name, its live ads and its `odonaUrl` (`https://app.odona.io/brands/<brandId>`); boards and analyses carry an `odonaUrl` too (assumed). Read the other values (website domain, category, dates, 30-day numbers) from the fields the answer holds.

## Tools

| Tool | Use it for | Credits |
| --- | --- | --- |
| `odona:search_brands` | Find a brand by name, domain, Ad Library link or Meta page id | 1 per 5 rows |
| `odona:get_brand` | One brand's record; also the re-check for a brand just added | 1 |
| `odona:get_brand_ads` | One brand's ads, live and stopped | 1 per ad |
| `odona:get_brand_analytics` | A brand's numbers in one call | 1 |
| `odona:list_categories` | The category list with live-brand counts | 1 |
| `odona:get_category_brands` | A category's brands, most active first | 1 per 5 rows |
| `odona:get_brand_competitors` | A brand's closest rivals | 1 per 5 rows |
| `odona:my_brands` | The brands this account tracks | 1 per 5 rows |
| `odona:find_brand_on_meta` | Meta's own page search, for a brand Odona may not have | 1 per 5 rows |
| `odona:add_brand` | Add a Meta page Odona doesn't have | 10 |
| `odona:track_brand` | Track a brand | 1 |
| `odona:untrack_brand` | Stop tracking a brand | 1 |
| `odona:browse_feed` | Live ads from every brand | 1 per ad |
| `odona:my_brands_feed` | Live ads from the tracked brands | 1 per ad |
| `odona:get_ad` | One ad in full; fetches an ad Odona hasn't seen yet (assumed) | 1 |
| `odona:my_saved_ads` | This account's saved ads | 1 per ad |
| `odona:save_ad` | Save an ad (it files into the most recent board) | 1 |
| `odona:unsave_ad` | Unsave an ad (it leaves every board) | 1 |
| `odona:get_brand_video_ads` | A brand's video ads ranked by days running, with their analysis state | 1 per ad |
| `odona:analyze_ad` | AI analysis of one ad: video, image or carousel | 11 for a video, 6 for an image or carousel, the first time; 1 after |
| `odona:analyze_brand` | AI analysis of a brand (Brand DNA) | 51 top 10 ads, 101 whole brand, refresh 5 per new ad + 1; 1 after |
| `odona:my_analyses` | Everything this account has analyzed (assumed) | 1 per 5 rows |
| `odona:get_instagram` | A brand's or creator's Instagram account | 1 |
| `odona:get_instagram_posts` | Posts and reels, newest first | 1 per post |
| `odona:analyze_instagram_post` | AI analysis of one Instagram post (assumed) | 11 for a reel, 6 for an image or carousel, the first time; 1 after |
| `odona:my_creators` | The Instagram creators this account tracks | 1 per 5 rows |
| `odona:track_creator` | Track an Instagram creator | 1 |
| `odona:untrack_creator` | Stop tracking a creator | 1 |
| `odona:list_boards` | This account's boards, most recent first (assumed) | 1 per 5 rows |
| `odona:get_board` | The ads and posts on one board (assumed) | 1 per item |
| `odona:create_board` | Create a board (assumed) | 1 |
| `odona:add_to_board` | Add ads or posts to a board (assumed) | 1 a call |
| `odona:move_board_items` | Move items from one board to another (assumed) | 1 a call |
| `odona:remove_from_board` | Take items off one board (assumed) | 1 a call |
| `odona:get_credits` | Credits left, refill date, recent use | 0 |
| `odona:send_feedback` | Report wrong data or a problem to Odona | 0 |

### Brands

#### `search_brands`

- Inputs: `query?` (a name, a domain, an Ad Library link or a Meta page id), `type?`, `sort?` (`best_match`, `live_ads`, `last_seen`, `first_seen`), `cursor?`, `limit?`.
- Returns: brand rows. Pass `sort` every time: `best_match` with a query, `live_ads` without one.

#### `get_brand`

- Inputs: `brandId`. Returns: one brand's record.
- A brand just added reads `fetching` until its first read lands, then `ready`; checking while it fetches is free.

#### `get_brand_ads`

- Inputs: `brandId`, `format?`, `cta?`, `age?` (`new` under 7 days, `mid` 7–30, `old` over 30), `status?` (`active`, `inactive`; omit for both), `cursor?`, `limit?`.
- Returns: ads, last seen first.

#### `get_brand_analytics`

- Inputs: `brandId`. Returns: live ads, the format, CTA and landing-site mixes, ads launched and stopped.

#### `list_categories`

- Inputs: none. Returns: every category's key, name and live-brand count.

#### `get_category_brands`

- Inputs: `category` (a key from `list_categories` or a brand row), `audience?` (`women`, `men`, `kids`, `unisex`), `cursor?`, `limit?`.
- Returns: brand rows, most active first.

#### `get_brand_competitors`

- Inputs: `brandId`. Returns: up to 24 brand rows, closest rivals first (about 5 credits).

#### `my_brands`

- Inputs: `page?`, `limit?`. Returns: the brand rows this account tracks.

#### `find_brand_on_meta`

- Inputs: `query`. Returns: up to 15 Meta pages, each saying whether Odona already has it.

#### `add_brand`

- Inputs: `pageId` or `adLibraryUrl`. Returns: the new brand's `brandId`, state `fetching`.
- A change. Its first ads arrive in 2–5 minutes for a big brand: text first, media after.

#### `track_brand`

- Inputs: `brandId`. Returns: tracked, with the slots used and the plan's limit. A change.

#### `untrack_brand`

- Inputs: `brandId`. Returns: untracked. A change.

### Ads

#### `browse_feed`

- Inputs: `search?`, `format?`, `type?`, `cta?`, `age?`, `sort?` (`newest`, `longest`, `recent`), `cursor?`, `limit?`.
- Returns: live ads from every brand worldwide; at most 500 per sort and filter set.

#### `my_brands_feed`

- Inputs: `brands?` (ids this account tracks), `search?`, `format?`, `cta?`, `age?`, `sort?` (`random`, `newest`, `longest`, `recent`), `seed?`, `page?`, `limit?`.
- Returns: live ads from the tracked brands. `random` (default) is brand-balanced; pass `seed` back to keep its order.

#### `get_ad`

- Inputs: `libraryId`. Returns: one ad with its whole copy and all media.
- An ad Odona has never seen (assumed, API plan phase 6): the first call fetches it from Meta and answers `fetching` with `retryAfterSeconds`, free; a later call returns the ad. One Meta can't serve answers `not_found`.

#### `my_saved_ads`

- Inputs: `page?`, `limit?`. Returns: the saved ads, newest save first.

#### `save_ad`

- Inputs: `libraryId`. Returns: saved, and the board it was filed into (the most recent one). A change.

#### `unsave_ad`

- Inputs: `libraryId`. Returns: removed from the saved ads and from every board. A change.

### Analysis

#### `get_brand_video_ads`

- Inputs: `brandId`, `sort?` (`longest`, `newest`), `page?`, `limit?`.
- Returns: video ads ranked by days running, each with its analysis state for this account.

#### `analyze_ad`

- Inputs: `libraryId`.
- Returns: `running`, then on a later call the analysis. See Waiting.
- A video ad: hook (text, type, first seconds), angle, emotions, script and its language, on-screen text, summary.
- An image or carousel ad (API plan phase 2): hook and its type, up to four angles, the ad type, the offer and its prices, the call to action, products, people, the look, languages, sale events, a summary, and the text on each image. No emotions. Images Odona already tagged open at once.

#### `analyze_brand`

- Inputs: `brandId`, `scope?` (`top10`, the default, or `whole`) (assumed), `refresh?` (assumed: `true` analyzes the ads that appeared since the last brand analysis).
- Returns: `running`, then on a later call the brand analysis (Brand DNA): summary, takeaways, dominant angles and emotions, hook patterns, offers, formats, tone, and a short line per ad. See Waiting.
- Prices (API plan phase 5, proposed): 50 for the top 10 ads, 100 for the whole brand (its top 100 videos), 5 per new ad for a refresh; each + 1.

#### `my_analyses` (assumed)

- Inputs: `kind?` (`ad`, `instagram_post`, `brand`), `brandId?`, `page?`, `limit?`.
- Returns: this account's analyses, newest first: what was analyzed, its state, the day, an `odonaUrl`. Reading one in full is the analysis tool again, for 1 credit.

### Instagram

#### `get_instagram`

- Inputs: `brandId` or `accountId`.
- Returns: the account: handle, followers, totals over the posts Odona tracks, state. The first time: `fetching`, then `ready`, `not_found`, `private`, or `unavailable` when the fetch could not start.

#### `get_instagram_posts`

- Inputs: `brandId` or `accountId`, `page?`, `limit?`.
- Returns: posts and reels, newest first, each with its `postId`, marked when boosted (also running as an ad) or getting traction. Views are Instagram plays.

#### `analyze_instagram_post` (assumed)

- Inputs: `postId`.
- Returns (API plan phase 4): `running`, then the analysis: a reel gets the video analysis, an image or carousel the image analysis, with the caption in place of the ad copy. A post whose files aren't stored yet is fetched first (`not_ready` until then). See Waiting.

#### `my_creators`

- Inputs: `page?`, `limit?`. Returns: the creator rows this account tracks.

#### `track_creator`

- Inputs: `handle`. Returns: tracked, state `fetching`; takes one tracked slot. A change.

#### `untrack_creator`

- Inputs: `accountId`. Returns: untracked. A change.

### Boards

A board holds saved ads and Instagram posts; an item can sit on several boards (API plan phase 3). Saving an ad files it into the most recent board; unsaving takes it off every board; removing it from one board leaves the others.

#### `list_boards` (assumed)

- Inputs: `page?`, `limit?`. Returns: this account's boards, most recent first (by the latest item added or opened): `boardId`, name, item count, `odonaUrl`.

#### `get_board` (assumed)

- Inputs: `boardId`, `page?`, `limit?`. Returns: the board's items: ads in the ad form, posts in the post form.

#### `create_board` (assumed)

- Inputs: `name`. Returns: the new `boardId`. A change.

#### `add_to_board` (assumed)

- Inputs: `boardId?` (omit for the most recent board), `libraryIds?`, `postIds?`. Returns: the items added and the board's name. Safe to repeat. A change.

#### `move_board_items` (assumed)

- Inputs: `fromBoardId`, `toBoardId`, `libraryIds?`, `postIds?`. Returns: the items moved. Safe to repeat. A change.

#### `remove_from_board` (assumed)

- Inputs: `boardId`, `libraryIds?`, `postIds?`. Returns: the items removed from that board only. Safe to repeat. A change.

### Account

#### `get_credits`

- Inputs: none. Returns: credits left, the refill date, recent MCP use. Free.

#### `send_feedback`

- Inputs: `message`, `brandId?`, `libraryId?`. Returns: received. Free.

## Waiting

Four things take time: an AI analysis (minutes), adding a brand (2–5 minutes), a brand's Instagram the first time, and an ad Odona hasn't seen yet (assumed). The tool answers at once; the assistant calls again later.

| What waits | Call again | States |
| --- | --- | --- |
| An analysis of one ad | `odona:analyze_ad`, same inputs | `running` → `done` or `failed` |
| An analysis of an Instagram post (assumed) | `odona:analyze_instagram_post`, same inputs | `running` → `done` or `failed` |
| A brand analysis | `odona:analyze_brand`, same inputs | `running` → `done` or `failed` |
| A brand just added | `odona:get_brand` | `fetching` → `ready` |
| Instagram, the first time | `odona:get_instagram` | `fetching` → `ready`, `not_found`, `private` or `unavailable` |
| An ad Odona hasn't seen (assumed) | `odona:get_ad` | `fetching` → the ad, or `not_found` |

- The first analysis call charges and answers `running` with `retryAfterSeconds`. Calling again while it runs is free; `done` returns the result. `failed` refunds the credits and gives the reason.
- An analysis can also answer: `not_ready` (the files aren't stored yet; try later), `not_supported` (that kind can't be analyzed), `not_found` (Odona doesn't hold it), `insufficient_credits` (nothing charged; the balance is given).
- A finished analysis stays open for the account; reading it again costs 1.

## Assumed: test only once live

These were built into the skills ahead of the MCP contract, from the API plan. Confirm each against the final contract, and test it only once it is live:

| Phase | What the skills assume |
| --- | --- |
| 2: image and carousel ads | `odona:analyze_ad` takes image and carousel ads at 6 credits and answers the image fields above |
| 3: boards | The six board tools above; `odona:save_ad` files into the most recent board |
| 4: Instagram analyses | `odona:analyze_instagram_post` at 11 for a reel, 6 for an image or carousel |
| 5: brand analysis | `odona:analyze_brand` takes `scope` and `refresh` at 51 / 101 / 5 per new ad + 1 |
| 6: paste links | `odona:get_ad` fetches an ad Odona hasn't seen, answering `fetching` first |
| 1: the analyses list | `odona:my_analyses` |
