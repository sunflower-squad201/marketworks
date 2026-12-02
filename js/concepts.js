(function(){
  const lessons=[
    ['Shares and ownership','Buying 5 Harbor shares adds five units of ownership to your account once the trade settles.'],
    ['Market and limit orders','A ₹100 buy limit accepts ₹100 or less. If the cheapest seller asks ₹101, the order waits.'],
    ['Buying power','With ₹500, five shares at ₹100 use all your cash. A positive fee makes five unaffordable.'],
    ['Liquidity and market depth','If sellers offer 3 shares at ₹100 and 7 at ₹101, a market buy for 5 needs both prices.'],
    ['Bid, ask and spread','A ₹99.75 bid and ₹100.25 ask are ₹0.50 apart. A small immediate buy crosses to the ask.'],
    ['Exchanges and FX dealers','Two dealers can quote different prices for the same currency pair. Compare their quoted size as well as their price.'],
    ['Price and time priority','Two sellers ask ₹100. The earlier order gets the first fill. Both take priority over a seller asking ₹101.'],
    ['Fills and average price','Buying 3 at ₹100 and 2 at ₹101 costs ₹502 before fees. The average fill is ₹502 ÷ 5, or ₹100.40.'],
    ['Candlesticks and timeframes','Trades at ₹100, ₹103 and ₹101 in one interval give an open of ₹100, high of ₹103, low of ₹100 and close of ₹101.'],
    ['Position value and profit','A purchase of 5 at ₹100 marked at ₹102 has a ₹10 gain before fees. Selling the shares determines the realized proceeds.'],
    ['Clearing obligations','A fill of 5 at ₹100 plus a ₹1 fee creates a ₹501 cash obligation for the buyer and a claim to 5 shares.'],
    ['Settlement','If you begin with ₹1,000 and 2 shares, settling that ₹501 obligation leaves ₹499 and 7 shares.']
  ];
  const extras=[
    ['Futures and options','A futures contract commits its parties to the contract terms. An option gives its buyer a right in exchange for a premium.','A call with a ₹100 strike and ₹4 premium has ₹6 profit per unit at expiry if the underlying settles at ₹110, before fees.'],
    ['Commodities and contract size','Gold and other commodities trade in specified units. Price quotations and contract sizes together determine exposure.','For a hypothetical 10-unit contract, a ₹2 move per unit changes the contract value by ₹20.'],
    ['Stops and risk','A stop price triggers an order. Liquidity and the released order type determine what happens next.','If the price jumps down past a sell stop, a market order may fill below the trigger. A limit order may wait.'],
    ['Support and resistance','Traders use these terms for areas where they expect buying or selling interest. The available orders can change.','A large bid at ₹100 may absorb several sales. Once its quantity runs out, the next sale can reach a lower bid.'],
    ['Indices and weights','An equity index combines constituent prices using a specified weighting method.','In a two-stock example, a 2% rise in a stock with 25% weight adds about 0.5% to the index if the other stock stays flat.']
  ];
  const list=document.getElementById('concept-list');
  function entry(title,body,example,place){
    const item=document.createElement('details');
    const summary=document.createElement('summary');
    summary.textContent=title;
    const definition=document.createElement('p');
    definition.textContent=body;
    const worked=document.createElement('p');
    worked.textContent=example;
    item.append(summary,definition,worked);
    if(place){
      const caption=document.createElement('small');
      caption.textContent='Journey stop · '+place;
      item.append(caption);
    }
    list.append(item);
  }
  lessons.forEach(([title,example],i)=>entry(title,World.stations[i].body,example,World.stations[i].name));
  extras.forEach(([title,body,example])=>entry(title,body,example));
  document.getElementById('concepts').onclick=()=>{
    Sim.state.playing=false;
    document.getElementById('concept-dialog').showModal();
  };
  window.Concepts=lessons;
})();
