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
