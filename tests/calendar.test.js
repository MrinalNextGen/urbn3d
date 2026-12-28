import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeCalendar } from '../src/metro/planner/calendar.js';

const dayOf = (text) => Date.parse(`${text}T00:00:00Z`) / 864e5,
  [friday, saturday, sunday, monday] = ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28'].map(dayOf);

test('Saturday has trains of its own only where the timetable says so', () => {
  assert.equal(makeCalendar({}).serviceOf(saturday), 'weekday');
  assert.equal(makeCalendar({}, true).serviceOf(saturday), 'saturday');
  for (const hasSaturdays of [false, true])
    assert.deepEqual([friday, sunday, monday].map(makeCalendar({}, hasSaturdays).serviceOf), ['weekday', 'sunday', 'monday']);
});

test('a holiday goes before the day of the week', () => {
  const { serviceOf, isQuietDay } = makeCalendar({ 20261226: 'holiday' }, true);
  assert.equal(serviceOf(saturday), 'holiday');
  assert.deepEqual([friday, saturday, sunday, monday].map(isQuietDay), [false, true, true, false]);
});
