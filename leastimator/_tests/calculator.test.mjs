import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimate} from '../lease-math.js';

const input = {start: '2026-01-01', today: '2026-03-07', months: 12,
  allowance: 10000, initial: 100, current: 1700, rate: .25};
test('non-zero starting odometer and 300 calendar days left', () => {
  const result = estimate(input);
  assert.equal(result.remaining, 300);
  assert.equal(result.daily, 28);
  assert.equal(result.projected, 8955);
  assert.equal(result.variance, -207);
  assert.equal(estimate({...input, trip: 600}).daily, 26);
});
test('only the extra distance over the allowance is charged', () => {
  const result = estimate({...input, trip: 1500});
  assert.equal(result.daily, 23);
  assert.equal(result.excess, 355);
  assert.equal(result.extraCost, 88.75);
  assert.equal(estimate({...input, allowance: 7000, trip: 100}).extraCost, 25);
});
test('month end, leap years and exhausted budget', () => {
  const result = estimate({...input, start:'2024-02-29', today:'2025-02-27', current: 10101});
  assert.equal(result.remaining, 1);
  assert.equal(result.daily, 0);
});
test('invalid dates, reversed readings and expired leases', () => {
  for (const bad of [{today:'2027-01-01'}, {today:'2026-02-29'}, {current:99}, {months:0}, {rate:-1}]) {
    assert.throws(() => estimate({...input, ...bad}));
  }
});
test('trip surcharge subtracts rounded fees, matching iOS', () => {
  const result = estimate({...input, allowance:8854, trip: 1, rate: .125});
  assert.equal(result.cost, .25);
  assert.equal(result.extraCost, .12);
});
