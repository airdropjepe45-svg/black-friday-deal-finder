# TrueDeal — Black Friday deals, checked

![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)
![rank](https://make.fun/badge/black-friday-deal-finder-01/airdropjepe45-svg/black-friday-deal-finder/rank.svg)
![reward](https://make.fun/badge/black-friday-deal-finder-01/airdropjepe45-svg/black-friday-deal-finder/reward.svg)

An entry in [make.fun](https://make.fun)'s [Build the best real Black Friday deal finder](https://make.fun/c/black-friday-deal-finder-01) bounty.

TrueDeal is a static deal-finder site listing **47 real Black Friday / Cyber Monday 2026 deals** across 4 stores and 9 categories, with Walmart prices added in the cross-store comparisons. Every deal was found and price-checked on **2026-11-27 between 19:24 and 19:25 UTC** — on the store's own product page, or in a deals source that names the store and links to the product there (TechSpot, PC Guide, PopSci, 9to5toys, DealNews). Each card shows the product, the store, the sale price, the usual price, the discount (computed from the two prices, so it always adds up), when the price was checked, where it was read, and a store link.

## The honest signal

Every deal carries a "really a deal" signal with its evidence:

- **Lowest price** — used only where the source itself called the price its lowest or an all-time low (2 deals).
- **Strong deal** — a cut of 30% or more from the usual price (27 deals).
- **Routine sale** — ordinary sale pricing (18 deals).

No price history was invented; where sources disagreed, the deal's source line says so. Four products found at more than one store (AirPods Pro 3, Apple Watch Series 12, iPad 11-inch A16, Nintendo Switch 2) are compared side by side, with the Walmart prices' source (DealNews) named — its click-through to walmart.com returned HTTP 429, so those rows carry no direct link.

## Features

- Search, plus filters by category, store, minimum discount and signal
- Sorting by deal score, biggest % off, biggest $ saving, or price
- A deal score (0–100): the discount, plus a small bonus when the source vouches for the price
- A page per deal with the full check record, and a cross-store comparison page
- Works on desktop and phone; loads nothing from the network

## Layout

- `main.ts` — hands the site in: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged
- `app/index.html` — the page shell (header, footer, the method note)
- `app/deals.js` — the 47 checked deals and the 4 cross-store comparisons
- `app/format.js` — money, percentages, check times, signal wording, deal score
- `app/filters.js` — filtering, sorting, header statistics
- `app/views.js` — every page as HTML built from the data
- `app/main.js` — hash router and filter wiring
- `app/style.css` — the whole look, phone layout included
- `screenshots/` — four renders of the site running
- `serve.ts` — a tiny local static server (`node serve.ts`, then http://localhost:8080)

Run the hand-in locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

Prices move during Black Friday week — each deal shows when its price was read; check the store page before you buy.
