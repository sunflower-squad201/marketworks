# MarketWorks remake report

**REMAKE COMPLETE**

The public simulator passed its desktop, phone and landscape browser checks on 4 December 2026. This status records the project’s acceptance checks. The upstream design skill supplies review guidance.

## Learning experience

The five-chapter reading sequence has 33 lessons in prerequisite order. The twelve stations still follow one equity ticket. The lesson picker, prerequisite links and next-lesson links let readers move between the two sequences. Every lesson includes a mechanism, a changing condition, a worked example, a limitation, chapter evidence, an interactive calculation and a numerical check with feedback.

Start with [the share register](https://sunflower-squad201.github.io/marketworks/#lesson-ownership), compare [two tapes with the same candle](https://sunflower-squad201.github.io/marketworks/#lesson-path), or inspect the [historical index session](https://sunflower-squad201.github.io/marketworks/#lesson-candle). The [field guide](KNOWLEDGE.md) publishes the same material in reading order. The [audit](CURRICULUM-AUDIT.md) records gaps, evidence decisions, chapter-level coverage and scope.

## Interface review

| Before | After | Why |
| --- | --- | --- |
| A share count without a company total | A register that responds to resale and issuance. Cash goes to the named recipient in the square | The same number of shares can represent different ownership percentages. |
| Station previews disconnected from hands-on work | Every lesson opens a working case and a check while the cart is paused | Learners can experiment immediately and return to the live ticket. |
| One route order served as a syllabus | Five subject chapters sequence prerequisites. Each topic also links to its station | Reading about options can start with what a share and a position mean. |
| A candle drawing summarized simulated fills | A sourced daily index candle and a four-print replay complement the live chart | The learner can distinguish measurable prices from an unknowable intraday sequence. |
| The opening mobile rail exposed little of the lesson | Reading uses a taller rail, the live order restores map room, and the initial frame includes the cart and destination | Both learning and travel remain usable at phone width. |

Applied the [Emil design-engineering skill](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/emil-design-eng). Input changes update the result immediately. Short transitions show quantity changes. Reduced motion removes those transitions and places transfer markers at their destination. The [reference comparison and motion ledger](MOTION.md) documents the four visual references.

## Verification

* Seven Node tests cover arithmetic fixtures, coverage, reading dependencies and the exchange model. The readable field guide must match the source that powers the interface.
* Chrome exercises every lesson check on desktop. Desktop, phone and landscape flows cover guided travel, buying and selling across the suite, matching priority, candles, settlement, replay and cancellation. Mobile layouts use viewport emulation.
* Historical observations were checked against the original NSE daily index and cash-equity files. Cases are educational and conditional. The simulator uses fictional counterparties and immediate gross settlement. Accuracy review used independent references and recalculations by the implementer.

The [Pages deployment](https://github.com/sunflower-squad201/marketworks/actions/runs/47307076033) published implementation `1811acf`. The served HTML, scripts, stylesheet, field guide and audit matched the reviewed local files byte for byte. During public verification a click test raced the moving camera. The revised check waits for a stationary target and requires the corresponding match receipt. The complete public suite then passed on all three viewports.
