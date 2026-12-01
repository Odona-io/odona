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
