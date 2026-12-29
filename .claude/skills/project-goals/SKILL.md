---
name: project-goals
description: How Ryan measures whether Local Catch is working, overall and for each part of the app, with the existing tests that show each outcome. Use when judging whether a change, request, or idea helps the project. Reconstruction inspired by poteto's Dec 28, 2026 post, not her skill.
---

# Project goals (Local Catch)

> Reconstruction inspired by Lauren Tan's (poteto) post of Dec 28, 2026. Not her skill; she has not published it.

## Overall goal

Ryan, Dec 29, 2026:

> "The way I measure that it's working is I check to see if users are able to get the information they need from our existing database, upload and save their own data to their account, and then choose to share it."

That gives three outcomes. There are no numeric targets. Ryan has not set any, so do not add any.

## Outcomes and the parts that serve them

| # | Outcome (Ryan's words) | Parts of the app | Existing checks that show it works |
|---|---|---|---|
| 1 | "users are able to get the information they need from our existing database" | Calculator; reference yields in `app/src/data/fish_data_v3.js` (from MAB-37); merging reference and custom yields in `app/src/lib/fishDataMerge.js`; cost and weight math in `app/src/lib/calcEngine.js` | `app/src/data/fish_data.test.js` (species completeness, schema, valid yields); `app/src/lib/fishDataMerge.test.js` (reference and custom yields merge); `app/src/lib/calcEngine.test.js` (cost mode, weight mode, yield range bounds); `app/src/lib/fishDataShape.test.js` (bundled conversions usable offline, from PR #113) |
| 2 | "upload and save their own data to their account" | My data: custom yields, saved calculations, import; guest saving and guest adoption; sync | `app/src/lib/__tests__/userDataHandler.test.js` (create, update, delete, owner checks); `app/src/lib/__tests__/savedCalcsHandler.test.js` (save needs auth, idempotent retry); `app/src/lib/__tests__/importRows.test.js` (Excel/CSV yields import correctly); `app/src/lib/guestAdoption.test.js` (guest records move into the account) |
| 3 | "choose to share it" | Submitting a custom yield, reviewer approval, Community page and its download | `app/src/lib/yieldSharing.test.js` (confirmation before sharing, cancel shares nothing, preview lists exactly the public fields); `app/src/lib/__tests__/communityDataHandler.test.js` (public fields only, no identifiers, unshared rows excluded, CSV formula sanitizing) |

Run the checks with `cd app && npm test`. CI runs lint, test, build and a secret scan (`.github/workflows/ci.yml`).

## Notes

- Outcome 3 is about custom yields. `CONTEXT.md` lists publishing saved calculations publicly as a dropped concept.
- `main` still runs the old stack (Express/SQLite, Vercel/Neon). The accepted ADRs describe the Firebase target. A check named above tests current `main`; it does not prove the Firebase version yet.
- Open PRs #140 and #144 change the calculator and the reference yields. If they merge, re-check the file names in this table.

## How to use

- For a change or idea, say which outcome it helps, hurts, or leaves alone, and name the check that would show it.
- If a change helps one outcome but breaks a principle in `../design-principles/SKILL.md`, report both.
- If it is unclear which outcome matters more, ask Ryan. Do not rank them yourself.
