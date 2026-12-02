(function (root) {
  'use strict';

  const defaults = Object.freeze({
    capital: 10000, participants: 24, qty: 18, side: 'buy', kind: 'market',
    limit: 101, liquidity: 1, pressure: 0, fee: 10, timeframe: 5,
    volatility: 1, seed: 42
  });

  function random(seed) {
    let state = seed >>> 0;
    return () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function book(parameters) {
    const next = random(parameters.seed);
    return Array.from({length: parameters.participants}, (_, index) => {
      const side = index % 2 ? 'sell' : 'buy';
      const direction = side === 'sell' ? 1 : -1;
      const depth = Math.floor(index / 4);
      return {
        id: index + 1, side, time: index,
        price: 10000 + direction * (25 + depth * Math.round(35 * parameters.volatility)),
        qty: Math.max(1, Math.round((3 + next() * 9) * parameters.liquidity *
          (1 - direction * parameters.pressure / 100)))
      };
    });
  }

  function quotes(orders) {
    const bids = orders.filter(order => order.side === 'buy' && order.qty > 0)
      .sort((a, b) => b.price - a.price || a.time - b.time);
    const asks = orders.filter(order => order.side === 'sell' && order.qty > 0)
      .sort((a, b) => a.price - b.price || a.time - b.time);
    return {bids, asks};
  }

  function cancel(orders, id) {
    const index = orders.findIndex(order => order.id === id);
    return index < 0 ? null : orders.splice(index, 1)[0];
  }

  function execute(orders, order, account, feeRate) {
    const {bids, asks} = quotes(orders);
    const buy = order.side === 'buy';
    const candidates = buy ? asks : bids;
    const fills = [];
    let remaining = order.qty;
    let cash = account.cash;
    let units = account.units;

    for (const resting of candidates) {
      if (order.kind === 'limit' &&
          (buy ? resting.price > order.limit : resting.price < order.limit)) break;
      let qty = Math.min(remaining, resting.qty, buy ? remaining : units);
      while (buy && qty && qty * resting.price + feeFor(qty * resting.price, feeRate) > cash) qty--;
      if (!qty) break;
      const value = qty * resting.price;
      const fee = feeFor(value, feeRate);
      resting.qty -= qty;
      remaining -= qty;
      cash += buy ? -value - fee : value - fee;
      units += buy ? qty : -qty;
      fills.push({price: resting.price, qty, value, fee, maker: resting.id, time: order.time + fills.length * 2});
      if (!remaining) break;
    }

    const rest = order.kind === 'limit' && remaining > 0 && (buy
      ? cash >= remaining * order.limit + remaining * feeFor(order.limit, feeRate)
      : units >= remaining);
    if (rest) orders.push({...order, price: order.limit, qty: remaining});
    return {fills, remaining, cash, units, rest, status: rest ? 'Resting' :
      !remaining ? 'Filled' : fills.length ? 'Partially filled · balance cancelled' : 'Unfilled · cancelled'};
  }

  function feeFor(value, rate) {
    return Math.round(value * rate / 10000);
  }

  function candles(fills, interval) {
    const buckets = new Map();
    for (const fill of [...fills].sort((a, b) => a.time - b.time)) {
      const time = Math.floor(fill.time / interval) * interval;
      if (!buckets.has(time)) buckets.set(time, {
        time, open: fill.price, high: fill.price, low: fill.price, close: fill.price, volume: 0
      });
      const candle = buckets.get(time);
      candle.high = Math.max(candle.high, fill.price);
      candle.low = Math.min(candle.low, fill.price);
      candle.close = fill.price;
      candle.volume += fill.qty;
    }
    return [...buckets.values()];
  }

  function dealerQuotes(seed, quantity) {
    const next = random(seed);
    return ['Aster', 'Birch', 'Cedar'].map(dealer => {
      const spread = 1 + Math.ceil(next() * 6);
      const mid = 108000 + Math.floor(next() * 30);
      const capacity = 10 + Math.floor(next() * 40);
      return {dealer, bid: mid - spread, ask: mid + spread, capacity, available: quantity <= capacity};
    });
  }

  const api = {defaults, book, quotes, cancel, execute, candles, dealerQuotes};
  if (typeof module === 'object') module.exports = api;
  else root.Market = api;
})(globalThis);
