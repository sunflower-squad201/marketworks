// Publish the same material learners see in the station guide as a readable reference.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/concepts.js'), 'utf8');
const course = vm.runInNewContext(source + '\nCurriculum');
const byId = new Map(course.lessons.map(lesson => [lesson.id, lesson]));
const page = 'https://sunflower-squad201.github.io/marketworks/';
const lines = [
  '# MarketWorks field guide', '',
  'Start with a share of Harbor and follow the questions in reading order. Each lesson includes a changing input and a separate problem to solve. The city runs a fictional equity order. Other contracts are worked cases. The Nifty 50 observation is historical.', '',
  'The [curriculum audit](CURRICULUM-AUDIT.md) records the mentor-session corrections, chapter inventory and independent arithmetic checks. The [motion ledger](MOTION.md) describes which events drive the city.', ''
];
for (const [chapter, ids] of course.chapters) {
  lines.push('## ' + chapter, '');
  for (const id of ids) {
    const lesson = byId.get(id);
    const exp = lesson.experiment;
    lines.push('### ' + lesson.title, '');
    if (lesson.prerequisites.length) lines.push('Builds on ' + lesson.prerequisites.map(key => byId.get(key).title).join(' · ') + '.', '');
    lines.push(lesson.body, '', lesson.mechanism, '', lesson.example, '', lesson.limit, '');
    const scenarios = exp.values.map(x => x.toLocaleString('en-IN') + ' → ' +
      exp.calculate(x).toLocaleString('en-IN', {maximumFractionDigits:2}) + ' ' + exp.unit);
    lines.push('**Experiment.** ' + exp.label + '. ' + exp.output + '. ' + scenarios.join(' / ') + '.', '',
      '**Check.** ' + lesson.question, '', '<details><summary>Show the calculation</summary>', '',
      lesson.reason + ' Answer ' + lesson.answer + ' ' + exp.unit + '.', '', '</details>', '');
    const links = lesson.sources.map(key => {
      const [label, url] = course.sources[key];
      return '[' + label + '](' + url + ')';
    });
    lines.push('[Open this lesson](' + page + '#lesson-' + id + ') · ' + links.join(' · '), '');
  }
}
const target = path.join(root, 'KNOWLEDGE.md');
const result = lines.join('\n');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== result) throw Error('Regenerate the field guide with node scripts/knowledge.cjs');
} else fs.writeFileSync(target, result);
