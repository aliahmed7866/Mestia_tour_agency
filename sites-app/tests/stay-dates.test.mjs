import test from 'node:test';
import assert from 'node:assert/strict';
import {stayDates} from '../app/lib/stay-dates.ts';
const today = '2030-01-01';
test('checkout starts the day after arrival and ends at thirty nights', () => {
  assert.deepEqual(stayDates('2030-01-20', '2030-01-21', today), {min:'2030-01-21',max:'2030-02-19',nights:1});
  assert.equal(stayDates('2030-01-20', '2030-02-19', today).nights,30);
  for (const end of ['', '2030-01-19', '2030-01-20', '2030-02-20', '2030-02-30']) assert.equal(stayDates('2030-01-20', end, today).nights,null);
});
test('calendar arithmetic handles leap days, year rollover and DST independently of local time', () => {
  assert.equal(stayDates('2032-02-28','2032-03-01',today).nights,2);
  assert.equal(stayDates('2030-12-31','2031-01-01',today).min,'2031-01-01');
  assert.equal(stayDates('2030-03-30','2030-04-01',today).nights,2);
});
test('missing, invalid and past arrival do not constrain checkout to a stale range', () => {
  for (const arrival of ['', '2029-12-20','2030-02-30']) {
    const result=stayDates(arrival,'',today);
    assert.equal(result.min,'2030-01-02'); assert.equal(result.max,undefined); assert.equal(result.nights,null);
  }
});

test('past arrival never produces a valid stay preview', () => {
  assert.equal(stayDates('2029-12-31', '2030-01-02', today).nights,null);
});
