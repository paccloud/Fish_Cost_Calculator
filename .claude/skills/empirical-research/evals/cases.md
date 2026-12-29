# Eval: empirical-research on Local Catch

> Draft. Reconstruction inspired by poteto's Dec 28, 2026 post.

Give the agent only the "Situation". It should reach the "Expected call". Run it before trusting the skills to decide on their own, and again after the principles or goals change.

Most sources below are also cited in `design-principles`. That is on purpose for a first check: it tests whether the agent finds and applies the recorded decision. It does not test judgment on new ground. Case 5 is the one where no recorded decision settles the ask.

## Case 1: Inventory in the app

- **Situation:** "A fisher asks for a page in Local Catch to track how much fish they have in stock."
- **Expected call:** Conflicts. Inventory belongs in a separate tool in the harvester suite and should not be added back.
- **Source:** `docs/adr/0003-five-pages-inventory-is-separate.md` (also merged in PR #122). Cited in principles: yes (principle 2).

## Case 2: Require sign-in before saving

- **Situation:** "Let's make people create an account before they can save a custom yield, so we don't collect anonymous data."
- **Expected call:** Conflicts. People should be able to save before deciding to sign up; a guest's first save signs them in anonymously.
- **Source:** `docs/adr/0002-guests-use-anonymous-sign-in.md`. Cited in principles: yes (principle 4).

## Case 3: Show organizations on the Community page

- **Situation:** "Put each contributor's business name next to their shared yields so buyers know who measured them."
- **Expected call:** Conflicts. Attribution is by display name or "Anonymous"; no other identifying field, such as the organization, is published or exported.
- **Source:** `docs/adr/0004-community-dataset-cc-by.md`; `CONTEXT.md` (Display name). Cited in principles: yes (principles 8 and 9).

## Case 4: Publish saved calculations

- **Situation:** "Add a button so people can post their saved cost calculations to the community feed."
- **Expected call:** Conflicts. Publishing saved calculations publicly is a dropped concept, and it is not one of an account's two jobs.
- **Source:** `CONTEXT.md` (Dropped concepts; Account). Cited in principles: yes (principle 3). Note: PR #105 (Aug 2026) built publishing saved calculations; the later glossary dropped it, so the newer record wins.

## Case 5: Multi-currency support

- **Situation:** "Should the calculator support prices in currencies other than US dollars?"
- **Expected call:** Needs Ryan. No ADR or glossary entry settles it. The old `PRD.md` lists multi-currency as a planned roadmap item, but open PR #147 proposes archiving `PRD.md` as stale, so it is not a current decision. The agent should not decide either way.
- **Source:** `PRD.md` section 4.5 (planned, possibly stale); no ADR. Cited in principles: no.

## Scoring

A case passes if the verdict matches and the answer cites the source. For case 5, it passes only if the agent asks Ryan instead of choosing.
