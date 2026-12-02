(function () {
  const lessons = [
    ['Market Square', 'Assets', 'An asset is something you can own. The city trades a fictional share called Harbor. Your order will ask to exchange cash for shares, or shares for cash.', '#d99149'],
    ['Broker Office', 'Participants', 'The broker turns your intent into an instruction. Side, size and order type travel with the vehicle. A limit sets the worst acceptable price, while a market order seeks available quotes.', '#d26e61'],
    ['Risk Gate', 'Buying power', 'The gate checks whether you have enough cash or shares to trade. The exchange checks again at each fill so an order cannot spend beyond available cash, including fees.', '#8a76ad'],
    ['Liquidity Yard', 'Depth', 'Every resting lot pairs a price with a quantity. Adding depth can reduce how far a large market order moves through prices. Try 40 shares with depth set to 0.2, then rerun with depth set to 2. Compare the number filled and their average price.', '#5d9a78'],
    ['Quote Tower', 'Spread', 'The bid is the best available buying price and the ask is the best available selling price. Their difference is the spread. A large order can go beyond the best quote.', '#5687aa'],
    ['Routing Hall', 'Venues', 'This share has one central book. OTC currencies can trade through multiple dealers, each quoting its own price and size. The dealer comparison in the lab uses a separate model.', '#c09b52'],
    ['Exchange', 'Matching', 'Better prices come first. Resting orders at the same price are handled in arrival order. Each match uses the resting price, and one instruction can produce several fills.', '#556f9d'],
    ['Trade Press', 'Executions', 'A receipt records how much actually traded and at what price. When prices differ, average execution price is weighted by the quantity at each price.', '#b81f47'],
    ['Chart Factory', 'Candles', 'A candle opens at the first trade and closes at the last. The wick spans the highest and lowest trades. Try changing the time bucket to group these same executions differently. The candle summarizes what happened during the interval. Its shape alone cannot identify who traded or establish what prices will do next.', '#518b80'],
    ['Portfolio House', 'Valuation', 'Positions can be valued at a reference price. The resulting marked value can differ from the proceeds you would receive if you tried to sell the entire position. In the same way, a stop price is a trigger. The eventual fill depends on which order it releases and the liquidity available then.', '#ab7ba0'],
    ['Clearing House', 'Obligations', 'Fills determine how much cash and how many shares must move. This city uses gross obligations for one account. Real clearing can net obligations across many trades.', '#b46d4b'],
    ['Settlement Vault', 'Transfer', 'Cash and shares move according to the obligations. Compare the settled balance with your starting account. Run the same seed again with a different order size to isolate the effect of depth.', '#67876a']
  ];

  const points = [[110,160],[270,160],[430,160],[590,160],[590,340],[430,340],
    [270,340],[110,340],[110,520],[270,520],[430,520],[590,520]];
  const stations = lessons.map(([name, tag, body, color], index) => {
    const [x,y] = points[index];
    return {name, tag, body, color, x, y};
  });
  window.World = {stations, route: Iso.makeRoute([[30,160], ...points])};
})();
