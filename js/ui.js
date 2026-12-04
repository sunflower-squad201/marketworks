(function () {
  const get = id => document.getElementById(id);
  const money = cents => '₹' + (cents / 100).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
  const fields = [
    ['capital','Starting cash',0,1000000,1], ['participants','Resting orders',4,80,2],
    ['qty','Order shares',1,250,1], ['side','Side',['buy','sell']],
    ['kind','Order type',['market','limit']], ['limit','Limit price',1,200,0.01],
    ['liquidity','Depth multiplier',0.1,4,0.1], ['pressure','Buy pressure',-90,90,5],
    ['fee','Fee per fill (bps)',0,100,1], ['timeframe','Candle bucket (s)',1,60,1],
    ['volatility','Depth price spacing',0.1,5,0.1], ['seed','Replay seed',0,999999,1]
  ];
  let inspected = -1;
  let last = '';
  let displayedStage;
  const jump = get('jump');

  let selection;
  const readingOrder = Curriculum.chapters.flatMap(([, ids]) => ids);
  const core = World.stations.map((_, index) => Curriculum.lessons.find(item => item.station === index));
  for (const [name, ids] of Curriculum.chapters) {
    const group = document.createElement('optgroup');
    group.label = name;
    for (const id of ids) {
      const item = Curriculum.lessons.find(lesson => lesson.id === id);
      group.append(new Option(item.title, item === core[item.station] ? String(item.station) : item.id));
    }
    jump.append(group);
  }

  let guideView = 'lesson';
  function setView(next) {
    guideView = next;
    get('panel').dataset.view = next;
    get('study-view').hidden = next !== 'lesson';
    get('practice-view').hidden = next !== 'practice';
    get('order-view').hidden = next !== 'order';
    for (const button of document.querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed', String(next === button.dataset.view));
    }
  }

  for (const button of document.querySelectorAll('[data-view]')) {
    button.onclick = () => {
      if (button.dataset.view !== 'order') Sim.state.playing = false;
      if (button.dataset.view === 'order' && inspected >= 0) inspect(-1);
      setView(button.dataset.view);
    };
  }
  get('try-lesson').onclick = () => {
    Sim.state.playing = false;
    setView('practice');
    get('panel').scrollTop = 0;
    get('practice-view').querySelector('button').focus({preventScroll:true});
  };

  for (const [key, label, min, max, step] of fields) {
    const wrapper = document.createElement('label');
    wrapper.textContent = label;
    const input = document.createElement(Array.isArray(min) ? 'select' : 'input');
    input.name = key;
    input.setAttribute('aria-label',label);
    if (Array.isArray(min)) min.forEach(value => input.add(new Option(value,value)));
    else Object.assign(input,{type:'number',required:true,min,max,step});
    input.value = Market.defaults[key];
    wrapper.append(input);
    get('fields').append(wrapper);
  }

  function inspect(index) {
    inspected = index;
    selection = undefined;
    if (index >= 0) setView('lesson');
    if(index>=0){Sim.state.playing=false;get('follow').checked=true;}
    jump.value = index < 0 ? '' : index;
    last = '';
  }

  function reset(parameters, replay) {
    Sim.reset(parameters,replay);
    for(const [key] of fields) get('settings').elements[key].value=parameters[key];
    inspect(-1);
    get('guess').value='';
  }

  function readFields() {
    return Object.fromEntries(fields.map(([key,, min]) => {
      const value = get('settings').elements[key].value;
      return [key, Array.isArray(min) ? value : Number(value)];
    }));
  }

  function quotes() {
    const p=readFields();
    get('dealers').replaceChildren(...Market.dealerQuotes(p.seed,p.qty).map(row => {
      const line=document.createElement('p');
      line.textContent=row.dealer+' · '+(row.bid/100000).toFixed(5)+' / '+(row.ask/100000).toFixed(5)+
        ' · '+row.capacity+' lots'+(row.available?' available':' · size exceeds quote');
      return line;
    }));
  }

  function play() {
    if (Sim.state.finished) get('guess').value='';
    inspect(-1);
    setView('order');
    Sim.toggle();
  }

  function step() {
    inspect(-1);
    setView('order');
    Sim.step();
  }

  get('reduced').checked=matchMedia('(prefers-reduced-motion: reduce)').matches;
  get('replay-action').onclick=()=>{Sim.replay();last='';};
  get('play').onclick=play;
  get('step').onclick=step;
  get('reset').onclick=()=>reset(Sim.state.parameters,true);
  get('cancel').onclick=()=>Sim.cancel();
  function selectLesson(item) {
    inspect(item.station);
    selection = item;
    jump.value = item === core[item.station] ? String(item.station) : item.id;
    update();
    get('panel').scrollTop = 0;
  }
  jump.onchange = () => {
    if (jump.value === '') {
      inspect(-1);
      setView('order');
    } else {
      selectLesson(core[jump.value] || Curriculum.lessons.find(item => item.id === jump.value));
    }
  };
  function openLinkedLesson() {
    const item = Curriculum.lessons.find(lesson => location.hash === '#lesson-' + lesson.id);
    if (item) selectLesson(item);
  }
  window.addEventListener('hashchange', openLinkedLesson);
  get('guess').onchange=()=>{last='';};
  get('about').onclick=()=>get('about-dialog').showModal();
  get('lab').onclick=()=>{quotes(); get('lab-dialog').showModal();};
  get('settings').oninput=quotes;
  get('settings').onsubmit=event=>{
    event.preventDefault();
    reset(readFields());
    get('lab-dialog').close();
  };
  for(const dialog of document.querySelectorAll('dialog')){
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();
    });
  }
  document.addEventListener('keydown',event=>{
    if(document.querySelector('dialog[open]') || event.target.closest('button,input,summary,select,a')) return;
    const key=event.key.toLowerCase();
    if(key===' '){ event.preventDefault(); play(); }
    if(key==='s') step();
    if(key==='r') reset(Sim.state.parameters,true);
    if(key==='f') get('follow').click();
    if(key==='l') get('labels').click();
  });

  function chart(candles) {
    const canvas=get('chart');
    canvas.hidden=!candles?.length;
    if(canvas.hidden) return;
    const ctx=canvas.getContext('2d');
    const {width,height}=canvas;
    const low=Math.min(...candles.map(c=>c.low))-3;
    const high=Math.max(...candles.map(c=>c.high))+3;
    const y=price=>height-8-(price-low)/(high-low)*(height-16);
    ctx.clearRect(0,0,width,height);
    const spacing=width/(candles.length+1);
    candles.forEach((c,index)=>{
      const x=spacing*(index+1);
      const w=Math.min(14,spacing*.55);
      ctx.fillStyle=c.close>=c.open?'#32674d':'#aa473e';
      ctx.fillRect(x-1,y(c.high),2,Math.max(1,y(c.low)-y(c.high)));
      ctx.fillRect(x-w/2,Math.min(y(c.open),y(c.close)),w,Math.max(2,Math.abs(y(c.close)-y(c.open))));
    });
    const label=candles.map(c=>'O '+money(c.open)+', H '+money(c.high)+', L '+money(c.low)+', C '+money(c.close)+', volume '+c.volume).join('. ');
    canvas.title=label;
    canvas.setAttribute('aria-label',label);
  }

  function update() {
    const s=Sim.state;
    const meter=get('reading');
    meter.hidden=!(s.wait>0 && s.playing && inspected<0);
    meter.value=s.readTime?s.wait/s.readTime:0;
    const visibleTrades=s.index===8?Math.min(s.result.fills.length,Math.floor(s.sceneTime/.8)):0;
    const key=[s.index,s.active,s.playing,s.finished,s.history.length,inspected,Boolean(s.wait),s.stopOnArrival,(s.index===6?Workbench.fillIndex:0),visibleTrades,Boolean(s.travelTime),s.parameters.timeframe].join('/');
    if(key===last) return;
    last=key;
    const index=inspected<0?s.index:inspected;
    if(displayedStage!==index){get('panel').scrollTop=0; displayedStage=index;}
    const chapter=Math.max(0,index);
    const concept=selection || core[chapter];
    const lesson=World.stations[chapter];
    get('progress').textContent=(readingOrder.indexOf(concept.id)+1)+' / '+readingOrder.length;
    get('play').textContent=s.playing?'Pause':s.finished?'Run again':s.active?'Resume':'Start journey';
    get('step').disabled=s.finished || (s.stopOnArrival && s.playing);
    get('tag').textContent=lesson?.name.toUpperCase()??'GUIDED JOURNEY';
    get('station').textContent=concept.title;
    Study.show(concept, selectLesson);
    get('order-lesson').textContent = concept.body;
    get('replay-action').hidden=![1,2,5,6,7,8,11].includes(index) || inspected>=0 || s.travelTime>0;
    Workbench.show(s,index,reset);
    const rows=[];
    if(s.order) rows.push(['Order',s.order.side+' '+s.order.qty+' HBR'],['Order type',s.order.kind==='limit'?'Limit '+money(s.order.limit):'Market'],['Status',s.status]);
    if(s.inside) rows.push(['Opening bid / ask',money(s.inside.bid)+' / '+money(s.inside.ask)],['Opening spread',money(s.inside.ask-s.inside.bid)]);
    if(s.result) rows.push(['Filled',s.order.qty-s.result.remaining],['Fees',money(s.result.fills.reduce((v,f)=>v+f.fee,0))]);
    if(s.average!=null) rows.push(['Average execution',money(s.average)]);
    if(s.mark) rows.push(['Trade P&L at mark',money(s.mark.pnl)]);
    if(s.obligation) rows.push(['Cash transfer',money(s.obligation.cash)],['Share transfer',s.obligation.units]);
    if(s.finished) rows.push(['Settled balance',money(s.account.cash)],['Settled shares',s.account.units]);
    get('metrics').replaceChildren(...rows.flatMap(([label,value])=>{
      const dt=document.createElement('dt'), dd=document.createElement('dd');
      dt.textContent=label; dd.textContent=value;
      return [dt,dd];
    }));
    get('events').replaceChildren(...s.history.map((message,i)=>{
      const li=document.createElement('li');
      li.textContent=(World.stations[i]?World.stations[i].name+' · ':'')+message;
      return li;
    }));
    get('prediction').hidden=s.index!==5 || inspected>=0;
    get('cancel').hidden=!s.result?.rest;
    const guess=get('guess').value;
    const activity=s.history.at(-1)??'';
    const moved=s.result?.fills.some(fill=>fill.price!==(s.order.side==='buy'?s.inside.ask:s.inside.bid));
    get('activity').textContent=guess && s.result
      ? activity+' '+(moved?'The order reached beyond the opening quote.':'The order did not trade beyond the opening quote.')
      : s.playing && s.wait?'Reading stop · '+activity:activity;
    if(s.index===5 && !s.playing) get('activity').textContent='Practice on the lots above, then select Next station to send your ticket to the exchange.';
    if(s.playing && !s.wait && !s.finished) get('activity').textContent='Cart heading to '+World.stations[s.index+1].name+'…';
    if (inspected>=0) get('activity').textContent='';
    chart(index===8 && inspected<0?Market.candles(s.result.fills.slice(0,visibleTrades),s.parameters.timeframe):null);
  }

  window.UI={get,inspect,update,chart,get guideView(){return guideView;},get browsing(){return inspected>=0;},get selected(){return inspected<0?Sim.state.index:inspected;}};
  openLinkedLesson();
})();
