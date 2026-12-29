---
name: design-principles
description: Local Catch's durable decision principles, each pointing at the recorded source it comes from (CONTEXT.md, docs/adr/). Use when choosing between options, reviewing a proposal, or deciding whether a change fits the project. Reconstruction inspired by poteto's Dec 28, 2026 post, not her skill.
---

# Design principles (Local Catch)

> Reconstruction inspired by Lauren Tan's (poteto) post of Dec 28, 2026. Not her skill; she has not published it.

These principles are an index, not a second source of truth. Each one points at the file that records it. If a principle here and its source ever disagree, the source wins. Use the glossary's words from `CONTEXT.md` (`docs/agents/domain.md`).

Ryan adds or changes a principle only by recording it in `CONTEXT.md` or an ADR (for example through `/grill-with-docs`). Then update the pointer here.

## Principles

1. **The app is the calculator and what an account needs around it.** Five pages: Calculator, My data, Community, About, and Review (reviewers only). Sign-in is a panel, not a page. Source: `docs/adr/0003-five-pages-inventory-is-separate.md`.
2. **Inventory is a separate tool.** It belongs in the harvester suite and is not added back here. Source: ADR 0003.
3. **An account has two jobs only:** keeping a person's custom yields and saved calculations across devices, and submitting custom yields to the community dataset. A reviewer can also review. Contributor profiles and publishing saved calculations publicly are dropped. Source: `CONTEXT.md` (Account, Dropped concepts).
4. **People can save before they sign up.** A guest's first save signs them in anonymously; signing in later links to that same user. People who only use the calculator never get an account. Source: `docs/adr/0002-guests-use-anonymous-sign-in.md`.
5. **Custom yields are private unless approved.** A submitted yield stays private until a reviewer approves it; a rejected one goes back to private. Source: `CONTEXT.md` (Custom yield, Submitted yield).
6. **Only a non-anonymous account can submit yields,** so every submitted yield has a real owner. Source: ADR 0002, Consequences.
7. **Sharing is the owner's choice, shown before it happens.** The share flow opens a confirmation that previews what becomes public, and nothing is shared until the owner confirms. Source: `app/src/lib/yieldSharing.test.js` ("Share with community" opens the confirmation without calling the share API; cancel makes no share request).
8. **Public identity is the display name or "Anonymous", never the email.** The display name is optional and chosen by the person. Source: `CONTEXT.md` (Display name, Community dataset); `docs/adr/0004-community-dataset-cc-by.md`.
9. **The community dataset is CC BY 4.0, and no other identifying field is published or exported.** CSV exports neutralize cells that start with `=`, `+`, `-` or `@`. Source: ADR 0004.
10. **Approved yields are exposed only through public copies holding public fields** (species, conversion, yield, display name). The owner's user id, source note, submission details and review note stay private. Source: `docs/adr/0001-firebase-auth-and-firestore.md`, Consequences.
11. **One provider, no server of our own.** Firebase Auth, Cloud Firestore and Firebase Hosting replace the two backends, Neon, the legacy password login and the custom sync engine. Source: ADR 0001. Note: `main` still runs the old stack until the move lands, so code on `main` can lag this decision.
12. **A yield is a percentage above 0 and up to 100.** Source: `CONTEXT.md` (Yield); ADR 0001 (the copy refuses yields outside that range).
13. **Reference yields come from the MAB-37 research.** Source: `CONTEXT.md` (Reference yield). PRs cite any new or updated yield data (`AGENTS.md`, Commit & Pull Request Guidelines).

## How to use

- Name the principle and cite its source file when you rely on it.
- If a proposal contradicts an ADR, say so plainly instead of overriding it (`docs/agents/domain.md`, "Flag ADR conflicts").
- If no principle covers the choice, say that. Do not invent one; it goes to Ryan.
