import { estimate } from './lease-math.js';
import { track } from './web-events.js';

const form = document.querySelector('form');
const summary = document.querySelector('#summary');
const error = document.querySelector('#error');
const tripMode = document.body.dataset.page === 'trip';
const money = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
const example = estimate({start: '2026-01-01', today: '2026-03-07', months: 12,
  allowance: 10000, initial: 100, current: 1700, rate: .25, trip: tripMode ? 1500 : 0});

function localToday() {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function display(result, isExample = false) {
  const unit = form.elements.unit.value;
  const distance = n => n.toLocaleString('en-US') + ' ' + unit;
  const {variance, remaining, projected, excess, daily, before, left, cost, extraCost} = result;
  const pace = variance ? distance(Math.abs(variance)) + (variance > 0 ? ' over' : ' under') : 'On pace';
  summary.querySelector('h2').textContent = isExample ? 'Example estimate' : 'Your estimate';
  summary.querySelector('#headline').textContent = tripMode ? money.format(extraCost) : distance(daily);
  summary.querySelector('#detail').textContent = tripMode
    ? 'Added overage cost for this trip' : 'Daily budget for the next ' + remaining + (remaining === 1 ? ' day' : ' days');
  const rows = tripMode ? [
    ['Daily budget before', distance(before)], ['Daily budget after', distance(daily)],
    ['Turn-in odometer', distance(projected)], ['Total estimated fee', money.format(cost)]
  ] : [
    ['Today’s pace', pace], ['Turn-in odometer', distance(projected)],
    ['Projected overage', distance(excess)], ['Estimated fee', money.format(cost)]
  ];
  const list = summary.querySelector('dl');
  list.replaceChildren();
  for (const [label, value] of rows) {
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    list.append(term, detail);
  }
  summary.querySelector('#explanation').textContent = isExample
    ? 'Example with ' + distance(8400) + ' left over 300 days' +
      (tripMode ? ', a ' + distance(1500) + ' trip and $0.25/' + unit : '') + '.'
    : left < 0 ? distance(-left) + ' beyond the total allowance' + (tripMode ? ' including this trip.' : '.')
    : distance(left) + ' available for everyday driving' + (tripMode ? ' after this trip.' : '.');
}

let exampleVisible = true;
form.elements.start.max = localToday();
display(example, true);
form.addEventListener('input', event => {
  error.textContent = '';
  if (!exampleVisible || event.target.name === 'unit') {
    for (const element of document.querySelectorAll('[data-unit]')) element.textContent = form.elements.unit.value;
    display(example, true);
    exampleVisible = true;
  }
});
form.addEventListener('input', () => track('Web Calculator Started'), {once: true});
form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(form));
  let result;
  try {
    result = estimate({start: fields.start, today: localToday(), months: +fields.months,
      allowance: +fields.allowance, initial: +fields.initial, current: +fields.current,
      rate: +fields.rate, trip: tripMode ? +fields.trip : 0});
  } catch (e) {
    error.textContent = e.message;
    return;
  }
  display(result);
  exampleVisible = false;
  track('Web Calculator Completed');
  summary.focus({preventScroll: true});
  summary.scrollIntoView({block: 'nearest'});
});
