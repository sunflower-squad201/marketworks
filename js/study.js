// The worked examples use their own stated assumptions, separate from the live ticket.
const Study = (() => {
  const get = id => document.getElementById(id);
  const format = value => new Intl.NumberFormat('en-IN', {maximumFractionDigits: 2}).format(value);
  const notes = new Map();
  let displayed;
  let registerTrade;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function action(text, fn) {
    const button = el('button', text);
    button.type = 'button';
    button.onclick = fn;
    return button;
  }

  function register() {
    const card = el('figure', undefined, 'register');
    const caption = el('figcaption', 'Harbor’s share register');
    const value = el('strong');
    const track = el('div', undefined, 'register-track');
    const stake = el('i');
    track.append(stake);
    const count = el('p');
    const actions = el('div', undefined, 'case-choices');
    const flow = el('p', undefined, 'cash-flow');
    flow.setAttribute('role', 'status');
    const choices = ['Before trade', 'Resell 250', 'Issue 250 shares'];
    const buttons = choices.map((text, i) => action(text, () => paint(i)));
    function paint(index) {
      registerTrade = index ? {fresh:index === 2, started:performance.now()} : null;
      const total = index === 2 ? 1250 : 1000;
      const pct = 50 / total * 100;
      stake.style.width = pct + '%';
      value.textContent = format(pct) + '%';
      count.textContent = 'You own 50 of ' + format(total) + ' shares';
      flow.textContent = [
        'Another investor wants 250 shares at ₹10 each.',
        '₹2,500 goes to the selling owner. Harbor receives ₹0.',
        '₹2,500 goes into Harbor’s treasury. Your 50 shares are now a smaller stake.'
      ][index];
      buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', i === index));
    }
    actions.append(...buttons);
    caption.append(value);
    card.append(caption, count, track, actions, flow);
    paint(0);
    return card;
  }

  function indexCandle() {
    const figure = el('figure', undefined, 'market-print');
    figure.append(el('figcaption', 'Nifty 50 · 4 June 2024'));
    const plot = el('div', undefined, 'index-plot');
    const candle = el('div', undefined, 'observed-candle');
    const body = el('i');
    body.style.height = (23179.5 - 21884.5) / (23179.5 - 21281.45) * 100 + '%';
    candle.append(body);
    plot.append(candle);
    for (const [label, number] of [['Open & high', 23179.5], ['Close', 21884.5], ['Low', 21281.45]]) {
      const line = el('span', label + '  ' + format(number));
      line.style.top = (23179.5 - number) / (23179.5 - 21281.45) * 100 + '%';
      plot.append(line);
    }
    figure.append(plot, el('small', 'Daily index observations · NSE'));
    return figure;
  }

  function tapeReplay() {
    const figure = el('figure', undefined, 'market-print');
    const side = el('div', undefined, 'case-choices');
    const tape = el('ol', undefined, 'tape-prices');
    const summary = el('p');
    const outcome = el('p');
    outcome.setAttribute('role', 'status');
    const next = action('Next print', () => { step++; paint(); });
    let highFirst = true, step = 0;
    const routes = ['High first', 'Low first'].map((title, i) => action(title, () => {
      highFirst = i === 0;
      step = 0;
      paint();
    }));
    function paint() {
      const prices = highFirst ? [100,106,96,102] : [100,96,106,102];
      const observed = prices.slice(0, step + 1);
      routes.forEach((btn,i) => btn.setAttribute('aria-pressed', i === (highFirst ? 0 : 1)));
      tape.replaceChildren(...prices.map((p,i) => el('li', i <= step ? '₹' + p : '…')));
      summary.textContent = 'Open 100 · High ' + Math.max(...observed) + ' · Low ' + Math.min(...observed) + ' · Last ' + observed.at(-1);
      outcome.textContent = step === 0 ? 'Long one share at ₹100. Target ₹105. Stop ₹97.' :
        highFirst ? 'Target crossed first. Exit at the assumed ₹105. Profit ₹5.' : 'Stop crossed first. Exit at the assumed ₹97. Loss ₹3.';
      next.disabled = step === prices.length - 1;
    }
    side.append(...routes);
    figure.append(el('figcaption', 'Replay four trades'), side, tape, summary, outcome, next);
    paint();
    return figure;
  }

  function practice(lesson) {
    const previous = notes.get(lesson.id) || {index: 0, entry: '', message: ''};
    notes.set(lesson.id, previous);
    const spec = lesson.experiment;
    const card = el('section', undefined, 'case-study');
    const title = el('h3', spec.label);
    const options = el('div', undefined, 'case-choices');
    const result = el('output');
    const bar = el('i');
    const track = el('div', undefined, 'case-track');
    track.setAttribute('aria-hidden', 'true');
    track.append(bar);
    const baseline = el('span');
    track.append(baseline);
    const values = spec.values.map(spec.calculate);
    const min = Math.min(0, ...values);
    const max = Math.max(0, ...values);
    const position = number => (number - min) / (max - min || 1) * 100;
    baseline.style.left = position(0) + '%';

    function choose(index) {
      previous.index = index;
      const value = values[index];
      for (const [i, btn] of Array.from(options.children).entries()) {
        btn.setAttribute('aria-pressed', i === index);
      }
      bar.style.left = Math.min(position(value), position(0)) + '%';
      bar.style.width = Math.abs(position(value) - position(0)) + '%';
      bar.classList.toggle('negative', value < 0);
      result.value = format(Math.abs(value) < 1e-9 ? 0 : value) + ' ' + spec.unit;
    }
    spec.values.forEach((v,i) => options.append(action(format(v), () => choose(i))));
    const reading = el('div', undefined, 'case-reading');
    reading.append(el('span', spec.output), result);
    card.append(title, options, reading, track, el('p', lesson.reason));
    choose(previous.index);

    const check = el('form', undefined, 'knowledge-check');
    const label = el('label', lesson.question);
    const input = el('input');
    Object.assign(input, {type:'number', step:'any', required:true, value:previous.entry, id:'case-answer'});
    label.htmlFor = input.id;
    input.addEventListener('input', () => { previous.entry = input.value; feedback.textContent = previous.message = ''; });
    const submit = el('button', 'Check answer');
    submit.type = 'submit';
    const line = el('div', undefined, 'answer-row');
    line.append(input, submit);
    const feedback = el('p', previous.message);
    feedback.setAttribute('role', 'status');
    check.onsubmit = event => {
      event.preventDefault();
      const ok = Math.abs(input.valueAsNumber - lesson.answer) < 0.005;
      previous.message = ok ? 'Correct. ' + format(lesson.answer) + ' ' + spec.unit + '. ' + lesson.reason : 'Try again. ' + lesson.reason;
      feedback.textContent = previous.message;
    };
    check.append(el('h3', 'Check your reasoning'), label, line, feedback);
    get('practice-view').replaceChildren(el('p', lesson.example, 'case-context'), card, check);
  }

  function show(lesson, selectLesson) {
    if (displayed === lesson) return;
    displayed = lesson;
    registerTrade = null;
    get('description').textContent = lesson.body;
    get('mechanism').textContent = lesson.mechanism;
    get('worked').textContent = lesson.example;
    get('boundary').open = false;
    get('boundary').querySelector('p').textContent = lesson.limit;
    const figure = get('lesson-figure');
    figure.replaceChildren();
    if (lesson.id === 'ownership') figure.append(register());
    if (lesson.id === 'candle') figure.append(indexCandle());
    if (lesson.id === 'path') figure.append(tapeReplay());
    const connections = get('connections');
    connections.replaceChildren();
    const links = (title, items) => {
      if (!items.length) return;
      const group = el('div', undefined, 'reading-links');
      group.append(el('h3', title));
      items.forEach(item => group.append(action(item.title, () => {
        selectLesson(item);
        get('station').focus({preventScroll:true});
      })));
      connections.append(group);
    };
    links('Builds on', lesson.prerequisites.map(id => Curriculum.lessons.find(item => item.id === id)));
    const ids = Curriculum.chapters.flatMap(([, sequence]) => sequence);
    const next = Curriculum.lessons.find(item => item.id === ids[ids.indexOf(lesson.id) + 1]);
    if (next) links('Next lesson', [next]);
    const evidence = get('evidence');
    evidence.open = false;
    evidence.querySelector('ul').replaceChildren(...lesson.sources.map(key => {
      const [label, url] = Curriculum.sources[key];
      const anchor = el('a', label);
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      const li = el('li');
      li.append(anchor);
      return li;
    }));
    practice(lesson);
  }
  return {show, get registerTrade() { return registerTrade; }};
})();
