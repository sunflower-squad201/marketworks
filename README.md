# MarketWorks

An offline, browser-based city that follows a fictional share order from intent through settlement. Open `index.html` directly or serve this directory over HTTP. The app needs no build step, library downloads, account or market feed.

Start the journey to follow the order automatically. Space pauses or resumes, S advances one station, R resets the tour, F toggles camera follow, and L toggles labels. Run again retains the shorter stops for lessons already visited. Use the experiment lab to compare liquidity, aggressive order size and limits while preserving the same seed. The OTC dealer comparison lives in the lab.

| Stop | Operation |
| --- | --- |
| Market Square | Opens the virtual account |
| Broker Office | Creates the order instruction |
| Risk Gate | Checks starting cash or inventory |
| Liquidity Yard | Generates book depth from the seed |
| Quote Tower | Captures the inside spread |
| Routing Hall | Routes to the Harbor book |
| Exchange | Matches against price-time priority |
| Trade Press | Publishes volume and weighted average price |
| Chart Factory | Aggregates time buckets from fills |
| Portfolio House | Marks the trade at a reference price |
| Clearing House | Computes cash and security obligations |
| Settlement Vault | Transfers balances |

## Fidelity ledger

- **Computed** — `js/model.js` matches by price and time, caps fills by affordability or inventory, calculates per-fill fees in paise and derives candles from timestamped fills. `js/sim.js` calculates marked trade P&L and settles cash and shares.
- **Simplified** — A seeded book of fictional resting orders, one long-only learner account, one venue and immediate gross settlement. Resting balances can be cancelled. This run has no later counterparty flow to execute a passive balance. FX dealer quotes demonstrate decentralized pricing and capacity.
- **Assumed** — Parameters, simulated timestamps, prices, starting portfolio and charges are instructional values. The spacing input changes prices across depth levels.
- **Illustrated** — City geometry, pedestrians, buildings and the vehicle are visual aids. The vehicle carries the live simulated instruction.
- **Limits** — No live trades, inter-venue routing, exchange latency, regulatory margin, tax, clearing default waterfall or derivatives execution. FX quotes are indicative in this lesson. The city does not forecast prices.

The [field guide](KNOWLEDGE.md) follows 33 lessons across five chapters. [The curriculum audit](CURRICULUM-AUDIT.md) compares the earlier guide, mentor sessions and Varsity chapters. Edit the lessons in `js/concepts.js` and run `node scripts/knowledge.cjs` to refresh the reference. Projection helpers come from [Learnscape](https://github.com/LaurentiuGabriel/learnscape) under the included upstream MIT license. MarketWorks scene, narration and exchange model are original.

## Verification

Run `node --test tests/*.test.cjs`. For browser checks, install Playwright and Chromium, then run `NODE_PATH=/path/to/node_modules node tests/browser.cjs`. Set `CHROME_BIN` to use a locally installed Chrome executable. The browser test supports `MARKETWORKS_URL` and `MARKETWORKS_SCREENSHOTS` for a served URL and screenshot output directory.

## Hands-on journey

Open **Your order** to choose a side and quantity. The camera follows the courier through the harbor. The liquidity stacks represent individual resting lots, with one layer per three shares rounded up and a nine-layer display cap. The execution tape gives exact quantities and prices. At Routing Hall, practice matching lots by price and arrival before the exchange executes the original ticket. At settlement, compare an alternate quantity against the same opening book and replay it. The station picker previews other landmarks without advancing the order.

The station guide includes the trading concept, its worked example, related lessons and the live buyer–seller interaction. Choose Buy or Sell on the opening ticket. Replay station action repeats the physical mechanism for the current stop. The [animation fidelity ledger and comparative study](MOTION.md) describes how each mechanism relates to the financial model.
