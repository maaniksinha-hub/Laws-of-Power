import test from 'node:test';
import assert from 'node:assert/strict';
import { OBJECTIVES } from '../data/objectives.js';
import { assignObjective, objectiveView, updateObjective } from '../js/objectives.js';
import { revealSecret } from '../js/effects.js';
import { fresh } from './helpers.js';

const make = (id, seed = 2) => { const s = fresh(seed); assignObjective(s, OBJECTIVES, id); return s; };

test('every objective can be assigned and viewed', () => {
  for (const o of OBJECTIVES) {
    const s = make(o.id);
    const v = objectiveView(s);
    assert.equal(v.id, o.id); assert.ok(v.brief.length > 10); assert.ok(!v.brief.includes('{'));
    assert.ok(v.steps.every(st => !st.label.includes('{')));
    assert.equal(s.objective.status, 'active');
  }
});

// Each objective must be achievable: construct a state satisfying its stated conditions and check it completes.
const achieve = {
  enterprise: s => { s.flags.charter_overall = true; s.meters.authority = 60; },
  read_rohan: s => { revealSecret(s, 'agenda_vask'); },
  partner_vikram: s => { s.chars.varen.trust = 70; s.meters.authority = 55; },
  prove_it: s => { s.stats.impact = 4; s.meters.reputation = 60; },
  stay_calm: s => { s.stats.poise = 4; },
  twelve: s => { s.meters.loyalty = 65; },
  sponsor: s => { revealSecret(s, 'veiled_hand_identity'); },
  options: s => { s.flags.external_offer = true; s.meters.authority = 50; },
};
for (const o of OBJECTIVES) {
  test(`objective "${o.id}" is achievable and completes`, () => {
    const s = make(o.id);
    assert.ok(achieve[o.id], 'test recipe exists');
    assert.equal(updateObjective(s, { final: false }), 'active', 'not done before the recipe');
    achieve[o.id](s);
    updateObjective(s, { final: true });
    assert.equal(s.objective.status, 'done');
  });
}

test('every objective needs all of its steps, not just one', () => {
  for (const o of OBJECTIVES.filter(x => x.steps.length > 1)) {
    const s = make(o.id); achieve[o.id](s);
    // undo the meter half of the recipe
    for (const m of ['authority', 'reputation', 'loyalty']) s.meters[m] = 10;
    assert.notEqual(updateObjective(s, { final: true }), 'done', `${o.id} must fail when a step is not met`);
  }
});

test('"final" objectives only lock in when the reign ends', () => {
  const s = make('prove_it'); achieve.prove_it(s);
  assert.equal(updateObjective(s), 'active');
  assert.equal(updateObjective(s, { final: true }), 'done');
});

test('non-final objectives complete as soon as their conditions are met', () => {
  const s = make('sponsor'); assert.equal(updateObjective(s), 'active');
  revealSecret(s, 'veiled_hand_identity'); assert.equal(updateObjective(s), 'done');
  const t = make('read_rohan'); assert.equal(updateObjective(t), 'active');
  revealSecret(t, 'agenda_vask'); assert.equal(updateObjective(t), 'done');
});

test('looking worried fails "Never Look Worried" for good', () => {
  const s = make('stay_calm'); s.stats.poise = -3;
  assert.equal(updateObjective(s), 'failed');
  s.stats.poise = 6; assert.equal(updateObjective(s, { final: true }), 'failed', 'a locked failure stays failed');
});

test('a betrayal fails "Keep the Twelve"', () => {
  const s = make('twelve'); achieve.twelve(s); s.stats.betrayals = 1;
  assert.equal(updateObjective(s, { final: true }), 'failed');
});

test('unfinished objectives fail at the end of the reign', () => {
  const s = make('enterprise'); assert.equal(updateObjective(s, { final: true }), 'failed');
});

test('no objective has a pool or a target any more', () => {
  for (const id of OBJECTIVES.map(o => o.id)) {
    const s = make(id);
    assert.equal(s.objective.target, null);
    assert.equal(s.params.target, undefined);
  }
});

test('objectives are assigned at random across seeds', () => {
  const ids = new Set();
  for (let i = 0; i < 80; i++) { const s = fresh('o' + i); ids.add(s.objective.id); }
  assert.ok(ids.size >= 6);
});
