import test from 'node:test';
import assert from 'node:assert/strict';
import { changeMeter, applyFx, newReport } from '../js/effects.js';
import { resolveEnding, endingView } from '../js/gameEngine.js';
import { METERS, MAX_TURN } from '../data/world.js';
import { fresh } from './helpers.js';

test('meter changes clamp to 0..100 and report the real delta', () => {
  const s = fresh();
  s.meters.authority = 95;
  const r = newReport();
  assert.equal(changeMeter(s, 'auth', 20, r), 5);
  assert.equal(s.meters.authority, 100);
  assert.equal(r.meters.authority, 5);
  s.meters.loyalty = 3;
  assert.equal(changeMeter(s, 'loy', -50), -3);
  assert.equal(s.meters.loyalty, 0);
  assert.equal(changeMeter(s, 'res', 0), 0);
  assert.equal(changeMeter(s, 'nonsense', 5), 0);
});

test('short and long meter keys are equivalent in fx', () => {
  const s = fresh();
  const before = { ...s.meters };
  applyFx(s, { m: { auth: 3, reputation: -2 } });
  assert.equal(s.meters.authority, before.authority + 3);
  assert.equal(s.meters.reputation, before.reputation - 2);
});

const crisis = [
  ['authority', 0, 'sidelined'], ['loyalty', 0, 'team_left'], ['resources', 0, 'out_of_capacity'], ['reputation', 0, 'credibility_gone'],
  ['authority', 100, 'feared_alone'], ['reputation', 100, 'golden_title'], ['loyalty', 100, 'yes_people'],
];
for (const [meter, value, ending] of crisis) {
  test(`${meter}=${value} triggers "${ending}"`, () => {
    const s = fresh();
    s.meters[meter] = value;
    if (value === 100 && meter !== 'loyalty') s.meters.loyalty = 30; // feared_alone and golden_title need a cold team
    const e = resolveEnding(s);
    assert.equal(e?.id, ending);
    assert.equal(s.ending.id, ending);
  });
}

test('design debt of ten triggers "debt_collapse", nine does not', () => {
  const s = fresh(); s.stats.debt = 9;
  assert.equal(resolveEnding(s), null);
  s.stats.debt = 10;
  assert.equal(resolveEnding(s).id, 'debt_collapse');
});

test('no crisis for mid-range meters, and extremes are not always success', () => {
  const s = fresh();
  for (const m of METERS) s.meters[m] = 50;
  assert.equal(resolveEnding(s), null);
  for (const m of ['authority', 'reputation', 'loyalty', 'resources']) for (const v of [0, 100]) {
    const t = fresh(); t.meters[m] = v; if (v === 100 && m !== 'loyalty') t.meters.loyalty = 30;
    const e = resolveEnding(t);
    if (m === 'resources' && v === 100) { assert.equal(e, null, 'a full capacity meter alone is not a crisis'); continue; }
    assert.ok(e && e.kind !== 'triumph', `${m}=${v} must not be a triumph`);
  }
});

test('the same extreme gives a different ending depending on state', () => {
  const a = fresh(); a.meters.authority = 100; a.meters.loyalty = 30;
  const b = fresh(); b.meters.authority = 100; b.meters.loyalty = 80;
  assert.equal(resolveEnding(a).id, 'feared_alone');
  assert.equal(resolveEnding(b).id, 'too_big');
  const c = fresh(); c.meters.reputation = 100; c.meters.loyalty = 30;
  const d = fresh(); d.meters.reputation = 100; d.meters.loyalty = 60;
  assert.equal(resolveEnding(c).id, 'golden_title');
  assert.equal(resolveEnding(d), null, 'a loved leader with a great name is fine');
});

test('ending is not re-evaluated once set', () => {
  const s = fresh(); s.meters.loyalty = 0; resolveEnding(s);
  s.meters.loyalty = 50; s.meters.authority = 0;
  assert.equal(resolveEnding(s).id, 'team_left');
});

test('crisis endings fire before the 30 weeks are over; the final ones wait for week 31', () => {
  const s = fresh(); s.turn = 10; s.flags.charter_overall = true; s.flags.stay = true;
  assert.equal(resolveEnding(s), null, 'a final ending cannot fire early');
  s.meters.authority = 0;
  assert.equal(resolveEnding(s).id, 'sidelined');
});

test('reaching the turn limit produces a final ending', () => {
  const s = fresh(); s.turn = MAX_TURN; assert.equal(resolveEnding(s), null);
  s.turn = MAX_TURN + 1;
  const e = resolveEnding(s);
  assert.equal(e.trigger, 'final');
  assert.equal(e.id, 'legacy_survivor', 'with no story flags and middle meters the fallback applies');
});

test('final endings: every structure outcome and legacy variant is reachable', () => {
  const mk = f => { const s = fresh(); s.turn = MAX_TURN + 1; Object.assign(s.meters, { authority: 40, reputation: 40, loyalty: 40, resources: 40 }, f.m); Object.assign(s.flags, Object.fromEntries((f.flags || []).map(x => [x, true]))); return resolveEnding(s).id; };
  const strong = { authority: 60, reputation: 60 };
  assert.equal(mk({ m: strong, flags: ['charter_overall', 'stay', 'regent'] }), 'enterprise_head');
  assert.equal(mk({ m: { authority: 40, reputation: 60 }, flags: ['charter_overall', 'stay'] }) === 'enterprise_head', false, 'the charter needs Authority 50 to hold');
  assert.equal(mk({ m: { reputation: 55 }, flags: ['stay', 'sponsor_backing', 'charter_parallel'] }), 'strategic_seat');
  assert.equal(mk({ m: { reputation: 55 }, flags: ['stay', 'sponsor_backing', 'charter_above'] }) === 'strategic_seat', false, 'a head above you blocks the seat');
  assert.equal(mk({ m: { reputation: 45 }, flags: ['leave', 'leave_offer'] }), 'bigger_role');
  assert.equal(mk({ m: {}, flags: ['stay', 'accepted_vague', 'charter_above'] }), 'vague_promise');
  assert.equal(mk({ m: {}, flags: ['stay', 'charter_above'] }), 'under_new_head');
  assert.equal(mk({ m: {}, flags: ['stay', 'charter_fragmented'] }), 'owned_by_product');
  assert.equal(mk({ m: {}, flags: ['stay', 'charter_shared'] }), 'two_leaders');
  assert.equal(mk({ m: {}, flags: ['stay', 'charter_parallel', 'candidate_partner'] }), 'two_leaders');
  assert.equal(mk({ m: {}, flags: ['leave', 'leave_blank'] }), 'left_for_less');
  assert.equal(mk({ m: { resources: 70, reputation: 60 } }), 'legacy_builder');
  assert.equal(mk({ m: { loyalty: 70, reputation: 55 } }), 'legacy_beloved');
  assert.equal(mk({ m: { authority: 70 } }), 'legacy_iron');
  assert.equal(mk({ m: {} }), 'legacy_survivor');
});

test('under_new_head and two_leaders show different text depending on what you did earlier', () => {
  const view = flags => { const s = fresh(); s.turn = MAX_TURN + 1; Object.assign(s.flags, flags); resolveEnding(s); return endingView(s).text; };
  assert.notEqual(view({ stay: true, charter_above: true, asked_key_question: true }), view({ stay: true, charter_above: true }));
  assert.notEqual(view({ stay: true, charter_parallel: true, candidate_partner: true }), view({ stay: true, charter_parallel: true }));
});

test('forced endings from events take precedence over meters', () => {
  const s = fresh(); s.forcedEnding = 'left_for_less'; s.meters.loyalty = 0;
  assert.equal(resolveEnding(s).id, 'left_for_less');
});
