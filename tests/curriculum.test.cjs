const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const course = vm.runInNewContext(fs.readFileSync(require.resolve('../js/concepts.js'), 'utf8') + '\nCurriculum');
const byId = new Map(course.lessons.map(lesson => [lesson.id, lesson]));

// Hand-reconciled inputs and outputs, independently of the on-page calculations.
// Each entry includes the input used by the written knowledge check.
const cases = {
  ownership: [[0,5],[250,4],[1000,2.5]], orders: [[98,0],[100,3],[101,5]],
  cash: [[505,5],[500,4],[400,3]], depth: [[3,300],[5,502],[10,1007]],
  spread: [[4,2],[8,4]], venue: [[200,220],[300,336],[500,560]],
  queue: [[4,0],[6,2],[11,5]], fills: [[0,100],[2,100.4],[3,100.5]],
  candle: [[23179.5,-1295],[23263.9,-1379.4],[21281.45,603.05]],
  position: [[1227,1120],[1215,-80]], clear: [[3,494],[8,-16]],
  settle: [[5,499],[3,699]], purchasing: [[105,10],[125,8.4]],
  accounts: [[120,-30],[200,50]], bond: [[5,100],[20,87.5]],
  split: [[2,60],[3,40]], short: [[130,-300],[70,300]],
  futures: [[203,300],[195,-500]], option: [[102,-2],[90,-4]],
  chain: [[4,42],[2,44]], greeks: [[-6,-0.2],[4,1.8]],
  vertical: [[108,4],[125,6]], stop: [[91,90],[88,120]],
  size: [[40,0],[60,3]], levels: [[12,0],[20,8]], gold: [[25,2500],[-25,-2500]],
  path: [[106,5],[96,-3]], test: [[107,103],[95,99]], index: [[4,-0.5],[8,0.5]],
  diversify: [[80,25],[50,100]], cost: [[20,-40],[10,80]],
  discovery: [[4,103],[3,101]], instruments: [[400,10],[1200,30]]
};

test('every case reconciles with independent examples, including the learner answer', () => {
  assert.equal(byId.size, Object.keys(cases).length);
  for (const [id, points] of Object.entries(cases)) {
    const lesson = byId.get(id);
    for (const [input, expected] of points) {
      assert(lesson.experiment.values.includes(input), id);
      assert(Math.abs(lesson.experiment.calculate(input) - expected) < 1e-8, id);
    }
    assert.equal(lesson.answer, points.at(-1)[1], id);
  }
});

test('each lesson has chapter evidence and a reachable, acyclic prerequisite path', () => {
  function visit(id, path) {
    assert(!path.includes(id), 'cycle through ' + id);
    for (const prior of byId.get(id).prerequisites) visit(prior, [...path, id]);
  }
  for (const lesson of course.lessons) {
    visit(lesson.id, []);
    assert(lesson.sources.some(key => course.sources[key][1].includes('/varsity/chapter/')));
    for (const key of lesson.sources) assert(new URL(course.sources[key][1]).protocol === 'https:');
    assert(lesson.experiment.values.every(x => Number.isFinite(lesson.experiment.calculate(x))));
  }
  assert.equal(new Set(course.lessons.map(l => l.station)).size, 12);
});

test('the reading sequence introduces prerequisites before dependent lessons', () => {
  const read = new Set();
  for (const [, ids] of course.chapters) {
    for (const id of ids) {
      assert(!read.has(id), id);
      for (const prior of byId.get(id).prerequisites) assert(read.has(prior), id + ' needs ' + prior);
      read.add(id);
    }
  }
  assert.equal(read.size, byId.size);
});
