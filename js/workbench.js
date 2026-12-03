// Receipts, queues and recall exercises read the same run as the carrier.
window.Workbench = (() => {
  const root=document.getElementById('workbench');
  const currency=n=>'₹'+(n/100).toFixed(2);
  const answers=new Map();
  const attempts=new Map();
  let run;
  let stage;
  function element(tag,text,cls){
    const node=document.createElement(tag);
    node.textContent=text;
    if(cls) node.className=cls;
    return node;
  }
  function row(label,value){
    const line=element('div','','receipt-row');
    line.append(element('span',label),element('strong',value));
    root.append(line);
  }
  function exercise(prompt,choices,correct,hint,explanation){
    const card=element('div','','exercise');
    card.append(element('h3',prompt));
    const buttons=element('div','','choices');
    const feedback=element('p',answers.get(stage)?.message||'');
    feedback.setAttribute('role','status');
    for(const choice of choices){
      const btn=element('button',choice);
      btn.onclick=()=>{
        Sim.state.playing=false;
        const ok=choice===correct;
        const message=ok?explanation:hint+' Try again.';
        answers.set(stage,{message,ok});
        feedback.textContent=message;
        if(ok) Array.from(buttons.children).forEach(b=>b.disabled=true);
      };
      btn.disabled=Boolean(answers.get(stage)?.ok);
      buttons.append(btn);
    }
    card.append(buttons,feedback);
    root.append(card);
  }
  function matchingBench(s){
    const buy=s.order.side==='buy';
    const quotes=Market.quotes(s.book);
    const lots=(buy?quotes.asks:quotes.bids).slice(0,3);
    if(lots.length<2) return;
    let attempt=attempts.get('match');
    if(!attempt){
      const target=lots[0].qty+1;
      attempt={target,remaining:target,next:0,message:''};
      attempts.set('match',attempt);
    }
    const card=element('div','','exercise');
    const heading=element('h3','Try the matching engine');
    const prompt=element('p','Fill a practice market '+s.order.side+' for '+attempt.target+' shares. Tap the lots on the loading pad or choose them below in execution order. At the same price, the earlier arrival goes first.');
    const list=element('div','','queue');
    const feedback=element('p','');
    feedback.setAttribute('role','status');
    function paint(){
      list.replaceChildren();
      for(const [i,lot] of [...lots.entries()].reverse()){
        const button=element('button','Lot '+lot.id+' · '+currency(lot.price)+' × '+lot.qty+' shares · arrival '+(lot.time+1));
        button.dataset.lot=lot.id;
        button.disabled=i<attempt.next || attempt.remaining===0;
        button.onclick=()=>{
          Sim.state.playing=false;
          if(i!==attempt.next) attempt.message='Check price first, then the arrival number. '+attempt.remaining+' shares still needed.';
          else {
            const taken=Math.min(attempt.remaining,lot.qty);
            attempt.remaining-=taken;
            attempt.next++;
            attempt.message='Matched '+taken+' at '+currency(lot.price)+'. '+(attempt.remaining?attempt.remaining+' still needed.':'Practice order filled. The original lots are ready for your real simulation order.');
          }
          paint();
        };
        list.append(button);
      }
      feedback.textContent=attempt.message;
    }
    paint();
    card.append(heading,prompt,list,feedback);
    root.append(card);
  }
  function tradeView(s,index,reset){
    const buying=s.parameters.side==='buy';
    const fills=s.result?.fills;
    if(fills && !fills.length){
      root.append(element('h3','No buyer–seller match'),element('p',s.status+'. No cash or shares will move for this ticket.'));
      return;
    }
    const n=fillIndex();
    const f=fills?.[n];
    const settled=s.finished;
    const title=f ? (settled?'Settled transfer':'Matched trade')+' · '+(n+1)+' of '+fills.length :
      s.book?'Waiting for a match':'How your trade works';
    root.append(element('h3',title));
    const view=element('div','','trade-flow');
    const other=f?'Order #'+f.maker:'Counterparty';
    function party(role,who){
      const block=element('div','','party');
      block.append(element('strong',role),element('span',who));
      return block;
    }
    const parties=element('div','','parties');
    parties.append(party('Buyer',buying?'You':other),party('Seller',buying?other:'You'));
    view.append(parties);
    const cash=element('div',f?currency(f.value)+' cash':'Cash','trade-lane cash');
    const shares=element('div',f?f.qty+' HBR shares':'HBR shares','trade-lane shares');
    cash.setAttribute('aria-label',cash.textContent+' from buyer to seller');
    shares.setAttribute('aria-label',shares.textContent+' from seller to buyer');
    if(settled) view.classList.add('settled');
    view.append(cash,shares);
    root.append(view);
    if(f){
      root.append(element('p',f.qty+' × '+currency(f.price)+' per share. Your fee is '+currency(f.fee)+
        '. '+(settled?'The vault has transferred the balances.':'Cash and shares are due at settlement.')));
      if(fills.length>1){
        const next=element('button','View next match');
        next.onclick=()=>{
          s.playing=false;
          attempts.set('fill',(n+1)%fills.length);
          if(index===6) s.sceneTime=Sim.actionDuration();
          show(s,index,reset);
        };
        root.append(next);
      }
    }else if(s.book){
      const q=Market.quotes(s.book);
      row('Highest buyer bid',currency(q.bids[0].price));
      row('Lowest seller ask',currency(q.asks[0].price));
    }else{
      root.append(element('p',buying?'As the buyer, you pay cash and receive shares if your ticket matches a seller.':'As the seller, you deliver shares and receive cash if your ticket matches a buyer.'));
    }
  }

  function show(s,index,reset){
    if(run!==s){answers.clear();attempts.clear();run=s;}
    stage=index;
    root.replaceChildren();
    if(index!==s.index){
      root.append(element('p','Station preview. Return to the current order to continue.'));
      const btn=element('button','Return to order');
      btn.onclick=()=>UI.inspect(-1);
      root.append(btn);
      return;
    }
    const p=s.parameters;
    const side=p.side==='buy'?'Buy':'Sell';
    if(index<0){
      root.append(element('h3','Build your order'));
      const direction=element('div','','choices');
      for(const value of ['buy','sell']){
        const button=element('button',value==='buy'?'Buy':'Sell');
        button.setAttribute('aria-pressed',value===p.side);
        button.onclick=()=>reset({...p,side:value});
        direction.append(button);
      }
      root.append(direction);
      row('Company','Harbor (HBR)');
      const picks=element('div','','choices');
      for(const n of [5,18,48]){
        const btn=element('button',side+' '+n+' shares');
        btn.setAttribute('aria-pressed',n===p.qty);
        btn.onclick=()=>reset({...p,qty:n});
        picks.append(btn);
      }
      root.append(picks);
      row('Ticket',side+' '+p.qty+' · '+p.kind+' order');
      tradeView(s,index,reset);
      return;
    }
    if([1,4,6,7,11].includes(index)) tradeView(s,index,reset);
    if(index===0){
      row('Cash in your wallet',currency(s.account.cash));
      row('Shares you own',s.account.units+' HBR');
      exercise('What do you own when you buy one HBR share?', ['Part of Harbor','A loan to Harbor'],'Part of Harbor',
        'A lender is owed repayment. Think about ownership.','Yes. Each share represents a small ownership stake.');
    } else if(index===1 || index===2){
      row('Instruction',side+' '+p.qty+' HBR');
      row('Price instruction',p.kind==='market'?'Take available prices':currency(s.order.limit)+' limit');
      row('Shares in wallet',s.account.units+' HBR');
      exercise('Has submitting this ticket changed your share balance?', ['Yes','No'],'No',
        'The ticket still has to meet an opposite order.','Correct. A submitted instruction can finish with zero, some, or all shares filled.');
    } else if(index<=5){
      const q=Market.quotes(s.book);
      const levels=new Map();
      const opposite=p.side==='buy'?q.asks:q.bids;
      for(const lot of opposite) levels.set(lot.price,(levels.get(lot.price)||0)+lot.qty);
      const best=opposite[0];
      root.append(element('h3',p.side==='buy'?'Sellers waiting for buyers':'Buyers waiting for sellers'));
      for(const [price,qty] of [...levels].slice(0,3)) row(currency(price),qty+' shares');
      if(index===3 && levels.size>1){
        const prices=[...levels.keys()].slice(0,3).reverse().map(currency);
        exercise('Pick the price a market '+p.side+' would reach first.',prices,currency(best.price),
          'Look for the most favorable price for the incoming '+p.side+' order.',
          'Correct. '+currency(best.price)+' has first priority. Earlier orders at that price fill first.');
      }else if(index===4){
        row('Best bid',currency(s.inside.bid));
        row('Best ask',currency(s.inside.ask));
        const spread=currency(s.inside.ask-s.inside.bid);
        exercise('How wide is the spread?', [currency(s.inside.bid),spread],spread,
          'Subtract the highest bid from the lowest ask.','Correct. Crossing the spread costs '+spread+' per share on an immediate round trip at these quotes, before fees.');
      }else if(index===5){
        matchingBench(s);
        row('Submitted quantity',p.qty+' shares');
        row('At the best price',levels.get(best.price)+' shares');
      }
    }else if(index<=8){
      const fills=s.result.fills;
      root.append(element('h3',fills.length?'Execution tape':'No trades on this ticket'));
      for(const f of fills) row('T + '+f.time+' s · '+f.qty+' shares',currency(f.price));
      if(!fills.length) row('Order outcome',s.status);
      if(index===7 && fills.length){
        const filled=p.qty-s.result.remaining;
        exercise('How many shares actually changed hands?', [String(filled+1),String(filled)],String(filled),
          'Add the quantities on the execution tape.','Correct. '+filled+' shares contribute to the average price.');
      }
      if(index===8 && s.candles.length){
        const c=s.candles[0];
        row('First candle · opens / closes',currency(c.open)+' / '+currency(c.close));
        row('High / low',currency(c.high)+' / '+currency(c.low));
        const label=element('label','Regroup these same trades ');
        const bucket=document.createElement('select');
        for(const seconds of [...new Set([1,5,s.parameters.timeframe,10,60])].sort((a,b)=>a-b)){
          bucket.add(new Option(seconds+' seconds',seconds));
        }
        bucket.value=s.parameters.timeframe;
        const summary=element('p','');
        function regroup(){
          const bars=Market.candles(fills,Number(bucket.value));
          UI.chart(bars);
          summary.textContent=bars.length+(bars.length===1?' candle':' candles')+' from the same '+fills.length+' executions. Total volume stays at '+bars.reduce((sum,bar)=>sum+bar.volume,0)+' shares.';
        }
        bucket.onchange=()=>{s.playing=false;s.parameters.timeframe=Number(bucket.value);s.candles=Market.candles(fills,s.parameters.timeframe);document.getElementById('settings').elements.timeframe.value=bucket.value;show(s,index,reset);};
        label.append(bucket);
        root.append(label,summary);
        regroup();
      }
    }else{
      row('Before the trade',s.start.units+' HBR');
      row('Executed change',(s.result.units-s.start.units>0?'+':'')+(s.result.units-s.start.units)+' HBR');
      if(index===10){
        exercise('Rebuild the final share balance.',[String(s.result.units),String(s.result.units+2)],String(s.result.units),
          'Apply the signed change to your starting shares.','Correct. The vault will transfer the executed quantity.');
      }
      if(index===11){
        row('After settlement',s.account.units+' HBR');
        row('Starting cash',currency(s.start.cash));
        row('Ending cash',currency(s.account.cash));
        const newQty=p.qty===5?48:5;
        const comparison=Market.execute(Market.book(p),{...s.order,qty:newQty},s.start,p.fee);
        const quantity=newQty-comparison.remaining;
        root.append(element('h3','Same market, different size'));
        row('Your '+p.qty+' shares · average',s.average==null?'No fill':currency(s.average));
        row('Try '+newQty+' shares · average',quantity?currency(comparison.fills.reduce((v,f)=>v+f.value,0)/quantity):'No fill');
        const replay=element('button','Replay with '+newQty+' shares');
        replay.onclick=()=>{reset({...p,qty:newQty});Sim.toggle();};
        root.append(replay);
      }
    }
  }
  function fillIndex(){
    if(run?.index===6 && run.sceneTime<Sim.actionDuration()){
      return Math.min(Math.floor(run.sceneTime/.8),Math.max(0,run.result.fills.length-1));
    }
    return attempts.get('fill')||0;
  }
  return {show,get fillIndex(){return fillIndex();},get practice(){return attempts.get('match');}};

})();
