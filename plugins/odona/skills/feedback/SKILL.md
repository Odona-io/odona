---
name: feedback
description: Sends feedback to Odona about wrong or missing data - a wrong brand match, numbers that look off, a missing brand or ad, a broken link - with what was asked and what came back. Use when the person says Odona's data is wrong, something doesn't match, a brand or ad is missing, or asks to report or tell Odona about a problem.
---

# Feedback to Odona

## Steps

1. **Collect.** What the person asked, which tool answered and with what (the brand's id, the ad's library id), what was wrong, and what they expected.
2. **Show the message** you will send, and wait for a yes. It goes to Odona's team with the person's account. Leave out anything personal that isn't needed.
3. **Send.** `odona:send_feedback` with `message`, plus `brandId` or `libraryId` when there is one. It is free.
4. **Confirm** in one line.

## The message

```
What was asked: …
What came back: <tool>, <ids>, <the wrong value>
What's wrong: …
Expected: …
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
