# MarketWorks animation fidelity ledger

The financial engine works in integer paise. The renderer can replay its ordered execution records at a slower speed. Screen distance, travel duration, package dimensions and the time a clerk takes to handle a receipt are illustrative. The exchange's timestamps and quantities come from the engine.

| Trigger and input | Operation and output | Visible action | Lesson |
| --- | --- | --- | --- |
| Dispatch or next station, current route distance | Advance to the next waypoint, then run its operation once | Cart eases away from the loading pad and brakes on approach | Travel carries one ticket between different financial operations |
| Broker accepts a ticket | Attach side, price instruction and quantity | A slip leaves the counter and enters the cart | Submission precedes execution |
| Risk check returns | Identify available cash or inventory | Inspection barrier lifts after checking the ticket | Buying power and inventory constrain what can fill |
| Seeded quotes reach the yard | Queue lots by price and arrival | Stock bays hold scaled stacks of lots | Depth is a quantity at a price |
| Arrival at exchange with opposite orders | Match quantities and produce ordered fill records | A gantry feeds parcels from resting lots into the matching bench, leaving the remaining quantity visible | One incoming order can need several counterparties |
| Passive or depleted balance | Rest or cancel unfilled quantity | The remaining ticket waits on the rack or exits by the return chute | Submitted and filled quantities may differ |
| Trade press receives fills | Publish one receipt per match | Paper moves through rollers, collecting on the output tray | A receipt records executed price and quantity |
| Chart factory receives receipts | Bucket executions by simulated time | Each incoming receipt updates the candle's OHLC and volume | A longer timeframe groups the same transactions differently |
| Clearing and settlement receive obligations | Transfer the learner's cash and inventory once | Cash and share markers travel in opposite directions between named parties | A fill creates obligations before ownership and cash transfer |

Visibility caps on stacks and paper keep large orders legible. Printed quantities and the execution tape give exact amounts. Other vehicles, harbor infrastructure, landmark architecture and people provide scale. Their appearance carries no forecasting signal.

## Comparative browser study

The four references were operated in Chrome through Playwright at 1200 × 760 and 390 × 844. Captures include the first station after dispatch in the three guided journeys, and the populated factory trainer in the EUV manual. Commands included Build or Run, station stepping, factory layout selection and trainer switching. The study recordings and screenshots are retained separately from the deployed application.

| Experience | Observation from operating the reference | Implementation decision in MarketWorks |
| --- | --- | --- |
| [Rocket Engine Works](https://laurentiugabriel.github.io/rocket-engine/) | Goods In frames the carrier, gantry, stock and belt together. The panel names the material in the carrier and shows a reading timer. The rendering code gives each mechanism its own phase. | Keep the order courier in view. The exchange gantry lifts and lowers a lot parcel once per fill. Its receipt identifies the actual maker and price. |
| [TokenTown](https://laurentiugabriel.github.io/token-town/) | The convoy makes tokenization visible. A separate stream readout identifies what the convoy represents. The simulation code stores route position and reading-stop duration separately. | A courier carries the ticket. The workbench explains instruction, fill and settled ownership separately. Travel and station processing have separate clocks. |
| [EngineWorks](https://laurentiugabriel.github.io/engineworks/) | A close camera frames raw stock beside the carrier. Visible part bins and a build sheet let the reader inspect one stage from two perspectives. The camera code takes the uncovered part of the viewport into account. | Put quantity on the loading bay and exact prices in the station guide. Keep the desktop side panel and phone bottom sheet outside the camera's focus area. |
| [EUV trainer](https://laurentiugabriel.github.io/euv-lithography/) | The factory trainer pairs recipes with physical machine inputs and output direction. Its demo layout makes the route visible. Source code converts canvas pointer positions into grid cells to operate the tools. | The routing exercise accepts a price-time choice, explains an incorrect choice and depletes the requested practice quantity. Learners can replay the real exchange separately. |

## Reading the motion

The exchange computes its result once, then the gantry illustrates its ordered fills. Gantry height and easing indicate a lifting cycle. A parcel represents a lot whose exact quantity appears in the execution tape. The chart factory reads successive prefixes of that same tape, and the candle display aggregates each prefix at the selected timeframe. Replay runs the visual operation without creating a second execution or applying settlement twice. Next station completes the current presentation and takes the cart to the next station. Reduce movement uses the system preference by default and is adjustable in the experiment lab.

At the routing pad, the practice bins have the same lot identifiers as the buttons in the guide. Choosing the first eligible lot subtracts its practice allocation. An incorrect selection leaves the practice queue intact. At the exchange, a large fill is grouped into at most six visible pieces during unloading. The printed fill quantity is authoritative.

Selecting **Resell 250** or **Issue 250 shares** in the ownership lesson moves cash and share markers in opposite directions at Market Square. The cash destination changes from an existing owner to the company treasury. The adjacent register changes its denominator only on issuance. The movement lasts about one second. Reduced motion shows the end state immediately. This is a separate ₹10-per-share example and does not modify the live ticket or the learner’s cash balance.
