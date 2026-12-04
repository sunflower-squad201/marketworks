(function () {
  const seen = new Set();
  let state;

  function reset(parameters, replay = false) {
    if (replay) seen.clear();
    state = {parameters: {...parameters}, index: -1, distance: 0, wait: 0, travelTime: 0, sceneTime: 0, clock: 0, replayAction: false,
      readTime: 0, playing: false, active: false, finished: false, stopOnArrival: false, history: []};
    return state;
  }

  const operations = [
    s => {
      s.account = {cash: Math.round(s.parameters.capital * 100), units: 50};
      s.start = {...s.account};
      return 'Opened a virtual account with cash and 50 Harbor shares.';
    },
    s => {
      const p = s.parameters;
      s.order = {id: 1000, side: p.side, kind: p.kind, qty: p.qty,
        limit: Math.round(p.limit * 100), time: 32};
      s.status = 'Submitted';
      return 'Packed ' + p.qty + ' shares into the order instruction.';
    },
    s => {
      s.status = s.order.side === 'buy' ? (s.account.cash > 0 ? 'Cash available' : 'No buying power') :
        (s.account.units >= s.order.qty ? 'Shares available' : 'Limited inventory');
      return s.status + '. The final fill size is checked at execution.';
    },
    s => {
      s.book = Market.book(s.parameters);
      return 'Opened ' + s.book.length + ' resting lots.';
    },
    s => {
      const {bids, asks} = Market.quotes(s.book);
      s.inside = {bid: bids[0].price, ask: asks[0].price};
      return 'Captured the best bid and ask before routing.';
    },
    s => {
      s.status = 'Routed';
      return 'Sent the instruction to the Harbor order book.';
    },
    s => {
      s.openingBook = s.book.map(lot=>({...lot}));
      s.result = Market.execute(s.book, s.order, s.account, s.parameters.fee);
      s.status = s.result.status;
      return s.status + ' · ' + s.result.fills.length + ' executions.';
    },
    s => {
      const fills = s.result.fills;
      const total = fills.reduce((sum, fill) => sum + fill.qty, 0);
      s.average = total ? fills.reduce((sum, fill) => sum + fill.value, 0) / total : null;
      return total ? 'Published ' + total + ' executed shares.' : 'No execution receipt was produced.';
    },
    s => {
      s.candles = Market.candles(s.result.fills, s.parameters.timeframe);
      return 'Built ' + s.candles.length + ' candles from the trade receipts.';
    },
    s => {
      const mark = s.result.fills.at(-1)?.price ?? (s.inside.bid + s.inside.ask) / 2;
      s.mark = {price: mark, pnl: s.result.cash - s.start.cash + (s.result.units - s.start.units) * mark};
      return 'Marked the projected position at the latest trade or opening mid.';
    },
    s => {
      s.obligation = {cash: s.result.cash - s.account.cash, units: s.result.units - s.account.units};
      return 'Recorded the cash and share transfers due.';
    },
    s => {
      s.account.cash += s.obligation.cash;
      s.account.units += s.obligation.units;
      return 'Applied the obligations to the settled account.';
    }
  ];

  function arrive() {
    state.index++;
    state.sceneTime=0;
    state.travelTime=0;
    state.distance = World.route.cum[state.index+1];
    state.history.push(operations[state.index](state));
    const body = Curriculum.lessons[state.index].body + ' ' + Curriculum.lessons[state.index].example;
    state.wait = seen.has(state.index) ? 1.2 : Math.max(13, body.split(/\s+/).length / 3.8 + 4);
    state.wait=Math.max(state.wait,actionDuration());
    state.readTime = state.wait;
    if(state.index===5 && !seen.has(5)) state.playing=false;
    const stepped=state.stopOnArrival;
    if(stepped){
      state.playing=false;
      state.sceneTime=actionDuration();
    }
    state.stopOnArrival=false;
    seen.add(state.index);
    if (state.index === operations.length - 1) {
      state.finished = true;
      state.replayAction=!stepped;
      state.playing=!stepped;
    }
  }

  function actionDuration() {
    const fills=state.result?.fills.length || 0;
    return [6,7,8].includes(state.index)?Math.max(2, fills*.8+1.2):2.6;
  }

  function replay() {
    if(state.index<0) return;
    state.sceneTime=0;
    state.wait=Math.max(actionDuration(),state.wait);
    state.playing=true;
    state.replayAction=true;
  }

  function tick(seconds) {
    if (!state.playing) return;
    state.clock+=seconds;
    if(state.replayAction || state.wait>0){
      state.sceneTime=Math.min(actionDuration(),state.sceneTime+seconds);
      if(state.replayAction && state.sceneTime>=actionDuration()){
        state.replayAction=false;
        state.playing=false;
      }
      state.wait = Math.max(0, state.wait - seconds);
      return;
    }
    const target = World.route.cum[state.index + 2];
    const start=World.route.cum[state.index+1];
    const duration=(target-start)/96;
    state.travelTime=Math.min(duration,state.travelTime+seconds);
    const t=state.travelTime/duration;
    state.distance=start+(target-start)*t*t*(3-2*t);
    if (state.distance >= target) arrive();
  }

  function step() {
    if (state.finished) return;
    state.active = true;
    state.wait = 0;
    state.replayAction=false;
    state.sceneTime=actionDuration();
    state.stopOnArrival = true;
    state.playing = true;
  }

  function toggle() {
    if (state.finished && !state.replayAction) reset(state.parameters);
    state.active = true;
    state.playing = !state.playing;
  }

  function cancel() {
    if (state.result?.rest && Market.cancel(state.book, state.order.id)) {
      state.result.rest = false;
      state.cancelClock=state.clock;
      state.status = 'Resting balance cancelled';
      state.history.push(state.status);
    }
  }

  window.Sim = {reset, tick, step, toggle, cancel,replay,actionDuration, get state() { return state; }};
  reset(Market.defaults);
})();
