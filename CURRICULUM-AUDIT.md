# MarketWorks curriculum review

The original twelve stops followed one cash-equity order. The two mentor sessions also asked how to read a market, compare instruments and evaluate a trading decision. A learner could finish the original route without explaining who received their money, why the next trade printed at a different price, or how a profitable-looking idea lost money. This review uses the route as a worked example inside a broader course.

## What needed rebuilding

| Existing treatment | Question raised by the sessions | Finding and replacement |
| --- | --- | --- |
| A share was a unit in a wallet | What did I actually buy? | Count the total outstanding shares. Distinguish fresh issuance, resale, a loan, and a split. Read earnings beside actual cash receipts before interpreting price. |
| Buy or sell ticket | Can I make money when prices fall? | Selling owned inventory closes exposure. A short sale introduces an obligation to return units. Compare equal-sized price moves on each side. |
| Risk gate checked cash | How do I choose size, stop and target? | Affordability and loss tolerance answer different questions. Use a gap through a stop, per-share risk and expected results after costs. |
| Yard showed static piles | Is a large red candle a large trader forcing a move? | Trace consumed and canceled quantities, compare quotes with prints and withhold claims about identity or motive. |
| Spread and priority definitions | Why did my price differ from the screen? | Compare equal-size immediate round trips, walk a thin book, break a tie by arrival, then reconcile only the filled units. |
| Dealer list | Can I buy any symbol shown on TradingView? | Identify the underlying, venue, currency and quantity. Compare executable dealer capacity and RBI conditions. Cash equity, crypto spot, gold futures and an index level have different units and claims. |
| Candles assembled from a tiny simulated tape | What survives a timeframe change? What does a drawn line prove? | Keep grouping the original fills. Also examine a real index session, construct opposite intrabar paths with identical OHLC and test a moving-average update without future information. |
| One marked trade | What does a rise in Nifty say about my holdings? | Compute weighted contribution, distinguish a price index from total return, and compare firm-specific exposure with portfolio drawdown. |
| One related paragraph on F&O | What does the expiry or option-chain row change? | Reconcile futures collateral and daily P&L, long call and put rights, writer obligations, a two-leg spread, open interest versus volume and local premium sensitivities. |
| Gross clearing and instant account update | Does the confirmation mean I already have the shares? | Net offsetting obligations in an eligible example, compare those with Harbor’s single-order transfers, then reconcile a demat credit and a business-day cycle. |
| Gold unit and turnover links | Is a dollar a fixed number of gold pips? Does gold always fall with DXY? | Convert quote units into contract units. ICE defines a currency basket. No algebraic identity makes it the inverse of gold. |
| No evaluation of a trading rule | Do a longer timeframe, visual pattern or patience guarantee better outcomes? | Separate a measured drawdown or retracement from a forecast. Include an unseen-period test, costs, the sample boundaries of the academic findings and dated SEBI outcomes. |

## Evidence decisions

* **Price discovery.** NSE's continuous-market description specifies price, time, and execution at the passive order’s price. The simulated opposite-side receipt uses those rules. It omits auctions, quote replenishment, latency and multiple equity venues. [NSE trading system](https://www.nseindia.com/static/products-services/equity-market-trading-system)
* **Settlement.** Varsity’s general T+1 explanation needs segment context. NSE Clearing lists both the normal cycle and a T+0 segment, with different handling for shortages. A fee appears separately in the learner’s ledger. Real clearing and fee collection involve distinct intermediaries. [Varsity chapter](https://zerodha.com/varsity/chapter/clearing-and-settlement-process/) · [NSE Clearing](https://www.nseclearing.in/clearing-settlement/capital-market/settlement-cycle)
* **Index observations.** The Nifty 50 row dated 04-06-2024 gives O 23,179.50, H 23,179.50, L 21,281.45, C 21,884.50 and a daily change of −1,379.40. Previous close inferred as 21,884.50 + 1,379.40 = 23,263.90. Range 1,898.05. Open-to-close −1,295.00. The index represents a basket and its index-point readings are distinct from the tape of a particular stock. [Official daily CSV](https://archives.nseindia.com/content/indices/ind_close_all_04062024.csv) · [Index construction](https://www.niftyindices.com/indices/equity/broad-based-indices/nifty--50)
* **Contracts and access.** Individual-stock delivery at expiry is a counterexample to a blanket cash-settlement rule. RBI's FX guidance distinguishes authorised persons, permitted purposes and electronic venues. A product being chartable says nothing about whether a resident can transact in it through a particular provider. Broker endorsements, circumvention instructions and unverified tax percentages in the notes are excluded. [Delivery chapter](https://zerodha.com/varsity/chapter/quick-note-on-physical-settlement/) · [RBI FAQ](https://rbi.org.in/Scripts/FAQView.aspx?Id=146)
* **Inference from charts.** The volume chapter counts each matched unit once. Its participant-identity heuristics do not follow from that accounting identity. Lo, Mamaysky and Wang tested defined patterns against return distributions in historical US stocks. One selected pattern or one Indian index session cannot establish an executable net advantage. [Volume chapter](https://zerodha.com/varsity/chapter/volumes/) · [Original research](https://www.nber.org/papers/w7613)
* **Profit and loss.** The mentor example yields ₹1,200 before charges. A call worth ₹2 at expiry can lose its buyer money if the premium paid was ₹4. Vega and delta are local approximations and a theta sign needs a position and convention. [Put payoff](https://zerodha.com/varsity/chapter/the-put-option-buying/) · [Volatility and vega](https://zerodha.com/varsity/chapter/vega/)
* **Population evidence.** The Barber–Odean brokerage sample concerns US households in 1991–96. SEBI’s 93% figure concerns individual Indian equity derivatives traders over FY22–FY24. Neither study is a forecast for a particular trade. [Authors’ abstract](https://faculty.haas.berkeley.edu/odean/papers/returns/returns.html) · [SEBI release](https://www.sebi.gov.in/media-and-notifications/press-releases/sep-2024/updated-sebi-study-reveals-93-of-individual-traders-incurred-losses-in-equity-fando-between-fy22-and-fy24-aggregate-losses-exceed-1-8-lakh-crores-over-three-years_86906.html)

## Scope of the chapter review

The following inventory distinguishes individual chapters consulted from other listings inspected for scope. The linked chapters informed the explanations and evidence decisions. The remaining titles identify further study. MarketWorks teaches prerequisites for the mentor topics. Specialist strategy catalogs, business valuation models, filing procedures, individual commodity specifications, statistical arbitrage and portfolio optimization require separate courses. The broader insurance, retirement, fund-selection, sector-analysis, social-stock-exchange and language-edition material fall outside the trading curriculum reviewed here.

### [Introduction to stock markets](https://zerodha.com/varsity/module/introduction-to-stock-markets/)

Individual chapters reviewed — [the need to invest](https://zerodha.com/varsity/chapter/the-need-to-invest/), [regulators](https://zerodha.com/varsity/chapter/regulators/), [financial intermediaries](https://zerodha.com/varsity/chapter/financial-intermediaries/), [the ipo markets part 1](https://zerodha.com/varsity/chapter/the-ipo-markets-part-1/), [the stock markets](https://zerodha.com/varsity/chapter/the-stock-markets/), [the stock markets index](https://zerodha.com/varsity/chapter/the-stock-markets-index/), [the trading terminal](https://zerodha.com/varsity/chapter/the-trading-terminal/), [clearing and settlement process](https://zerodha.com/varsity/chapter/clearing-and-settlement-process/), [five corporate actions and its impact on stock prices](https://zerodha.com/varsity/chapter/five-corporate-actions-and-its-impact-on-stock-prices/), [supplementary note ipo ofs fpo](https://zerodha.com/varsity/chapter/supplementary-note-ipo-ofs-fpo/), [supplementary note the 20 market depth](https://zerodha.com/varsity/chapter/supplementary-note-the-20-market-depth/).

Further study — the ipo markets part 2, commonly used jargons, key events and their impact on markets, getting started.

### [Technical analysis](https://zerodha.com/varsity/module/technical-analysis/)

Individual chapters reviewed — [chart types](https://zerodha.com/varsity/chapter/chart-types/), [getting started candlesticks](https://zerodha.com/varsity/chapter/getting-started-candlesticks/), [support resistance](https://zerodha.com/varsity/chapter/support-resistance/), [volumes](https://zerodha.com/varsity/chapter/volumes/), [moving averages](https://zerodha.com/varsity/chapter/moving-averages/), [fibonacci retracements](https://zerodha.com/varsity/chapter/fibonacci-retracements/), [interesting features on tradingview](https://zerodha.com/varsity/chapter/interesting-features-on-tradingview/).

Further study — background, introducing technical analysis, single candlestick patterns part 1, single candlestick patterns part 2, single candlestick patterns part 3, multiple candlestick patterns part 1, multiple candlestick patterns part 2, multiple candlestick patterns part 3, indicators part 1, indicators part 2, dow theory part 1, dow theory part 2, finale helping get started, supplementary notes 1, the central pivot range.

### [Fundamental analysis](https://zerodha.com/varsity/module/fundamental-analysis/)

Individual chapters reviewed — [understanding pl statement part1](https://zerodha.com/varsity/chapter/understanding-pl-statement-part1/), [cash flow statement](https://zerodha.com/varsity/chapter/cash-flow-statement/), [financial ratios part 3](https://zerodha.com/varsity/chapter/financial-ratios-part-3/).

Further study — introduction fundamental analysis, mindset investor, read annual report company, understanding pl statement part2, understanding balance sheet statement part 1, understanding balance sheet statement part 2, financial ratio analysis, financial ratios part 2, investment due diligence, equity research part 1, dcf primer, equity research part 2, finale.

### [Futures trading](https://zerodha.com/varsity/module/futures-trading/)

Individual chapters reviewed — [leverage payoff](https://zerodha.com/varsity/chapter/leverage-payoff/), [margin m2m](https://zerodha.com/varsity/chapter/margin-m2m/), [shorting](https://zerodha.com/varsity/chapter/shorting/), [hedging futures](https://zerodha.com/varsity/chapter/hedging-futures/), [open interest](https://zerodha.com/varsity/chapter/open-interest/), [quick note on physical settlement](https://zerodha.com/varsity/chapter/quick-note-on-physical-settlement/).

Further study — background forwards market, introducing futures contract, futures trade, margin calculator part 1, margin calculator part 2, nifty futures, futures pricing.

### [Option theory](https://zerodha.com/varsity/module/option-theory/)

Individual chapters reviewed — [call option basics](https://zerodha.com/varsity/chapter/call-option-basics/), [basic option jargons](https://zerodha.com/varsity/chapter/basic-option-jargons/), [the put option buying](https://zerodha.com/varsity/chapter/the-put-option-buying/), [the option greeks delta part 1](https://zerodha.com/varsity/chapter/the-option-greeks-delta-part-1/), [gamma part 1](https://zerodha.com/varsity/chapter/gamma-part-1/), [theta](https://zerodha.com/varsity/chapter/theta/), [vega](https://zerodha.com/varsity/chapter/vega/).

Further study — buying a call option, sellingwriting a call option, the put option selling, summarizing call put options, moneyness of an option contract, delta part 2, delta part 3, gamma part 2, understanding volatility part 1, volatility calculation historical, volatility normal distribution, volatility applications, greek interactions, greek calculator, re introducing call put options, case studies wrapping it all up, quick note on physical settlement 2, options m2m and pl.

### [Option strategies](https://zerodha.com/varsity/module/option-strategies/)

Individual chapters reviewed — [bull call spread](https://zerodha.com/varsity/chapter/bull-call-spread/).

Further study — orientation, bull put spread, call ratio back spread, bear call ladder, synthetic long arbitrage, bear put spread, bear call spread, put ratio back spread, the long straddle, the short straddle, the long short strangle, max pain pcr ratio, iron condor.

### [Markets and taxation](https://zerodha.com/varsity/module/markets-and-taxation/)

Individual chapters reviewed — [classifying your market activity](https://zerodha.com/varsity/chapter/classifying-your-market-activity/).

Further study — introduction setting the context, basics, taxation for investors, taxation for traders, turnover balance sheet and pl, itr forms, foreign stocks and taxation.

### [Commodities currency government securities](https://zerodha.com/varsity/module/commodities-currency-government-securities/)

Individual chapters reviewed — [currency basics](https://zerodha.com/varsity/chapter/currency-basics/), [the usd inr pair](https://zerodha.com/varsity/chapter/the-usd-inr-pair/), [gold part 2](https://zerodha.com/varsity/chapter/gold-part-2/), [government securities](https://zerodha.com/varsity/chapter/government-securities/).

Further study — reference rates impact of events, impact of events brexit interest rate parity, the usd inr pair part 2, eur gbp and jpy, gold part 1, silver, crude oil part 1 digging the past, crude oil part 2 the crude oil eco system, crude oil part 3 the crude oil contract, copper aluminium, lead nickel, cardamom mentha oil, natural gas, commodity options, cross currency pairs, electricity derivatives.

### [Risk management](https://zerodha.com/varsity/module/risk-management/)

Individual chapters reviewed — [risk part 4 correlation matrix portfolio variance](https://zerodha.com/varsity/chapter/risk-part-4-correlation-matrix-portfolio-variance/), [expected returns](https://zerodha.com/varsity/chapter/expected-returns/), [position sizing active traders part 2](https://zerodha.com/varsity/chapter/position-sizing-active-traders-part-2/), [trading biases](https://zerodha.com/varsity/chapter/trading-biases/).

Further study — orientation note, risk part 1, risk part 2 variance covariance, risk part 3 _variance covariance matrix, equity curve, port opt, po2, var, position sizing, position sizing active traders part 3, kellys criterion, tradingbiases p2.

### [Trading systems](https://zerodha.com/varsity/module/trading-systems/)

Individual chapters reviewed — [momentum portfolios](https://zerodha.com/varsity/chapter/momentum-portfolios/).

Further study — what to expect, pair trading basics, tracking pairs, pair stats, pre trade setup, the density curve, the pair trade, straight line equation, linear regression, the error ratio, the adf test, trade identification, live example, live example 2, calendar spreads.

## Cross-module reading

The index lesson also draws on the personal-finance chapters on [index funds](https://zerodha.com/varsity/chapter/introduction-to-index-funds/) and [exchange-traded funds](https://zerodha.com/varsity/chapter/exchange-traded-funds-etf/). Their distinction between a benchmark, a fund’s assets and an executable unit price fills an omission in the market-index chapter alone. The remaining personal-finance chapters concern product selection, portfolio planning and retirement.

The financial-modelling chapter on [historical data](https://zerodha.com/varsity/chapter/historical-data/) grounds the accounts lesson in past financial statements. Forecast spreadsheets, debt schedules and terminal valuation are further study. The Innerworth essay on [the psychology of stops](https://zerodha.com/varsity/chapter/the-psychology-of-stops/) discusses the reluctance to recognize a loss. The risk lesson pairs that behavioral decision with exchange trigger and fill rules. The essay collection is further reading on behavior.

For the trade receipt, a second original NSE file supplies an individual security on the same day as the index case. The TCS EQ row reports 3,395,997 shares, 274,839 trades, traded value ₹12,545,796,705.45, last trade ₹3,732.55 and closing price ₹3,715. Dividing traded value by share volume gives ₹3,694.29 to the nearest paise. None of these three prices is interchangeable. [NSE cash-market file](https://archives.nseindia.com/content/historical/EQUITIES/2024/JUN/cm04JUN2024bhav.csv.zip)

## Independent accuracy pass before interface implementation

Reviewed claims against the issuer, exchange, regulator or research sample identified above. In a separate arithmetic pass, derived check answers and boundary cases directly from each written scenario, then compared them with the curriculum functions using Node’s test runner. The fixtures include cheaper quote exhaustion, one-dealer capacity, signed cash receivable, dilution, unchanged-price losses, a capped spread and the historical candle. Checks also require chapter evidence and acyclic prerequisite links. These are source and arithmetic checks by the implementer. No independent human subject-matter sign-off was obtained.
