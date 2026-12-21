// Calendar dates are local YYYY-MM-DD values. UTC arithmetic keeps a DST change
// from turning a lease day into 23 or 25 hours.
function calendarDate(value) {
  const date = new Date(value + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error('Check the lease start date.');
  }
  return date;
}

export function estimate({start, today, months, allowance, initial, current, rate, trip = 0}) {
  const from = calendarDate(start);
  const now = calendarDate(today);
  if (from > now) throw new Error('Enter a lease start date on or before today.');
  if (![initial, current, allowance, months, trip].every(x => Number.isSafeInteger(x) && x >= 0)
    || !months || !allowance || !Number.isFinite(rate) || rate < 0) {
    throw new Error('Check your lease terms and readings.');
  }
  if (current < initial) throw new Error('Today’s odometer must be at least the starting reading.');
  const end = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + months + 1, 0));
  end.setUTCDate(Math.min(from.getUTCDate(), end.getUTCDate()));
  const remaining = (end - now) / 86400000;
  if (remaining <= 0) throw new Error('This lease has ended. Check your start date and term.');

  // Match ComputeUtils for the gauge and MileageBudgetService for the remaining days.
  const used = current - initial;
  const days = 1 + (now - from) / 86400000;
  const term = months / 12 * 365.25;
  const variance = used - Math.round(allowance / term * days);
  const projected = current + Math.round(Math.max(0, term - days) * (used / days));
  const budget = extra => Math.floor(Math.max(0, allowance - used - extra) / remaining);
  const overage = extra => Math.max(0, projected - initial + extra - allowance);
  const cents = extra => Math.round(overage(extra) * rate * 100);
  return {
    variance, remaining, projected: projected + trip, excess: overage(trip),
    daily: budget(trip), before: budget(0), left: allowance - used - trip,
    cost: cents(trip) / 100, extraCost: (cents(trip) - cents(0)) / 100
  };
}
