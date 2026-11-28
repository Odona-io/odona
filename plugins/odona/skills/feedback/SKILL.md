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
