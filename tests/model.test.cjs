const {test} = require('node:test');
const assert = require('node:assert/strict');
const Market = require('../js/model.js');

test('price then time, maker pricing, partial fills and cent accounting', () => {
  const book = [
    {id: 1, side: 'sell', price: 10200, time: 1, qty: 10},
    {id: 2, side: 'sell', price: 10100, time: 2, qty: 2},
    {id: 3, side: 'sell', price: 10100, time: 3, qty: 3}
  ];
  const result = Market.execute(book, {side: 'buy', kind: 'market', qty: 4, time: 10},
    {cash: 100000, units: 0}, 10);
  assert.deepEqual(result.fills.map(f => [f.maker, f.qty, f.fee]), [[2, 2, 20], [3, 2, 20]]);
  assert.equal(result.cash, 59560);
  assert.equal(result.units, 4);
  assert.equal(book[2].qty, 1);
  assert.deepEqual(Market.candles(result.fills, 5),
    [{time: 10, open: 10100, high: 10100, low: 10100, close: 10100, volume: 4}]);
});

test('passive limit rests and can be cancelled', () => {
  const book = Market.book(Market.defaults);
  const order = {id: 99, side: 'buy', kind: 'limit', limit: 9990, qty: 5, time: 30};
  const result = Market.execute(book, order, {cash: 100000, units: 0}, 10);
  assert.equal(result.fills.length, 0);
  assert.equal(result.rest, true);
  assert.equal(Market.cancel(book, 99).qty, 5);
  assert.equal(Market.cancel(book, 99), null);
});

test('deterministic depth, quote pressure, and separate dealer capacity', () => {
  const p = Market.defaults;
  assert.deepEqual(Market.book(p), Market.book(p));
  assert.notDeepEqual(Market.book({...p, pressure: 70}), Market.book(p));
  assert(Market.dealerQuotes(p.seed, 100).every(quote => !quote.available));
});

test('selling more than the owned units preserves cash, inventory and the unfilled balance', () => {
  const book=[{id:4,side:'buy',price:9990,qty:12,time:1}];
  const before={cash:30000,units:3};
  const result=Market.execute(book,{side:'sell',qty:5,kind:'market',time:10},before,10);
  assert.equal(result.remaining,2);
  assert.equal(result.units,0);
  assert.equal(result.cash,30000+29970-30);
  assert.equal(result.fills[0].maker,4);
  assert.equal(book[0].qty,9);
  assert.deepEqual(before,{cash:30000,units:3});
});
