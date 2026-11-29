import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, buildSummary, choose, continueReign, newReign, DEFAULT_CONTENT } from '../js/gameEngine.js';
import { EVENT_LIST, EVENTS } from '../data/events.js';
import { MAX_TURN } from '../data/world.js';
import { validateState } from '../js/saveManager.js';
import { isEligible } from '../js/eventEngine.js';
import { updateObjective } from '../js/objectives.js';
import { ENDINGS } from '../data/endings.js';
import { ev } from './helpers.js';
import { fresh } from './helpers.js';

// Force a specific card onto the table the way advance() would.
function show(s, id) {
  s.pendingResult = null; s.current = { id, source: 'test', turn: s.turn };
  s.played[id] = (s.played[id] || 0) + 1; s.lastTurn[id] = s.turn; s.recent.push(id);
  for (const c of [EVENTS[id].char, ...(EVENTS[id].others || [])]) if (s.chars[c]) s.chars[c].met = true;
}
const play = (s, id, side) => { show(s, id); const r = choose(s, side); assert.ok(r, `${id} ${side} resolved`); s.pendingResult = null; return r; };
const seedWith = (pred, opts) => { for (let i = 0; i < 500; i++) { const s = newReign({ reigns: 0 }, { seed: `find${i}`, ...opts }); if (pred(s)) return s; } throw new Error('no seed'); };

test('a complete scripted reign runs to an ending, with consistent history and valid state', () => {
  const s = fresh('script');
  const script = ['left', 'right', 'right', 'left', 'right', 'left', 'left', 'right'];
  let e = advance(s), i = 0;
  while (e) {
    assert.deepEqual(validateState(s), []);
    const r = choose(s, script[i++ % script.length]);
    assert.equal(r.eventId, e.id);
    assert.equal(s.history.length, i);
    for (const m of Object.values(s.meters)) assert.ok(m >= 0 && m <= 100);
    e = continueReign(s);
    assert.ok(i <= MAX_TURN + 1, 'reign must end');
  }
  assert.ok(s.ending, 'ending set');
  const sum = buildSummary(s);
  assert.equal(sum.turns, s.turn - 1);
  assert.ok(sum.ending.title && sum.style.text && sum.objective);
});

test('duplicate choices while a result is pending are ignored', () => {
  const s = fresh(1); advance(s);
  const before = JSON.stringify(s.meters);
  const r1 = choose(s, 'left');
  const meters = JSON.stringify(s.meters);
  assert.ok(r1); assert.equal(choose(s, 'left'), null); assert.equal(choose(s, 'right'), null);
  assert.equal(JSON.stringify(s.meters), meters);
  assert.equal(s.history.length, 1);
  assert.notEqual(before, undefined);
});

test('invalid sides are rejected and no choice is possible after the ending', () => {
  const s = fresh(1); advance(s);
  assert.equal(choose(s, 'up'), null);
  s.forcedEnding = 'team_left'; choose(s, 'left'); assert.ok(s.ending); assert.equal(s.ending.id, 'team_left');
  assert.equal(continueReign(s), null); assert.equal(choose(s, 'left'), null);
});

test('both choices of every event resolve without error and leave valid state', () => {
  for (const ev of EVENT_LIST) for (const side of ['left', 'right']) for (const seed of ['p', 'q', 'r']) {
    const s = fresh(seed + ev.id);
    s.turn = 20; s.rank = 2; s.chars[ev.char].status = 'court';
    if (ev.allowAbsent) s.chars.rask.status = 'defected';
    show(s, ev.id);
    let r;
    assert.doesNotThrow(() => { r = choose(s, side); }, `${ev.id}.${side}`);
    assert.ok(r && typeof r.text === 'string', `${ev.id}.${side} result`);
    assert.deepEqual(validateState(s), [], `${ev.id}.${side} state`);
    for (const q of s.queue) assert.ok(EVENTS[q.id]);
  }
});

test('200 random reigns: no crash, always an ending, never invalid, deck never dry', () => {
  for (let n = 0; n < 200; n++) {
    const s = fresh('bot' + n);
    let e = advance(s), g = 0;
    while (e) {
      assert.ok(e, 'deck produced a card');
      choose(s, (n * 31 + g * 17 + (g >> 2)) % 5 < 2 ? 'left' : 'right'); g++;
      assert.deepEqual(validateState(s), [], `reign ${n} turn ${g}`);
      e = continueReign(s);
      assert.ok(g <= MAX_TURN + 1);
    }
    assert.ok(s.ending);
  }
});

// ---- consequence chains
const queued = (s, id) => s.queue.find(q => q.id === id);

test('Chain: the new hire news leads to the vision call, then to the deck review', () => {
  const s = fresh('chain1'); s.turn = 1;
  assert.ok(!isEligible(s, EVENTS.v_vision_call), 'the call needs the vague assurance first');
  play(s, 'v_candidate_news', 'left');
  assert.ok(s.flags.vague_assurance && s.flags.asked_reporting);
  assert.equal(queued(s, 'v_vision_call').due, 2);
  s.turn = 2; assert.ok(isEligible(s, EVENTS.v_vision_call));
  assert.ok(!isEligible(s, EVENTS.v_deck_review), 'no deck review before a plan exists');
  play(s, 'v_vision_call', 'left');
  assert.ok(s.flags.vision_drafted && queued(s, 'v_deck_review'));
  s.turn = 4; assert.ok(isEligible(s, EVENTS.v_deck_review));
  play(s, 'v_deck_review', 'left');
  assert.ok(s.flags.zoya_helped && s.stats.impact >= 1);
  s.turn = 6; assert.ok(isEligible(s, EVENTS.v_invite_moved));
});

test('Chain: sharing the plan queues the HR glimpse and the vague follow-up; the glimpse needs the brief first', () => {
  const s = fresh('chain2'); s.turn = 7;
  assert.ok(!isEligible(s, EVENTS.v_hr_glimpse) && !isEligible(s, EVENTS.v_follow_up));
  play(s, 'v_phone_brief', 'left');
  assert.ok(s.flags.proposal_shared && s.flags.full_deck_shared);
  assert.equal(queued(s, 'v_hr_glimpse').due, 9); assert.equal(queued(s, 'v_follow_up').due, 12);
  s.turn = 9; assert.ok(isEligible(s, EVENTS.v_hr_glimpse));
  play(s, 'v_hr_glimpse', 'right');
  assert.ok(s.flags.hr_glimpse && s.flags.held_calm);
  s.turn = 12; assert.ok(isEligible(s, EVENTS.v_follow_up));
  play(s, 'v_follow_up', 'left');
  assert.ok(s.flags.date_requested); assert.ok(queued(s, 'v_key_question'));
  s.turn = 15; assert.ok(isEligible(s, EVENTS.v_key_question));
});

test('Chain: the way you brief Rohan changes how he sees you (full deck vs summary)', () => {
  const a = fresh('brief'), b = fresh('brief'); a.turn = b.turn = 7;
  const t = a.chars.vask.trust, su = b.chars.vask.suspicion;
  play(a, 'v_phone_brief', 'left'); play(b, 'v_phone_brief', 'right');
  assert.ok(a.chars.vask.trust > t); assert.ok(b.chars.vask.suspicion > su);
  assert.ok(b.flags.summary_only && !a.flags.summary_only);
});

test('Chain: asking the key question reveals Rohan\'s plan, and the plan flag matches his hidden variant', () => {
  for (const variant of ['parallel', 'shared', 'above', 'owns']) {
    const s = seedWith(x => x.flags[`vask_${variant}`]);
    s.turn = 15; s.flags.proposal_shared = true; s.played.v_follow_up = 1;
    assert.ok(!s.secrets.agenda_vask);
    play(s, 'v_key_question', 'left');
    assert.ok(s.secrets.agenda_vask && s.chars.vask.agendaKnown, `${variant}: agenda known`);
    assert.ok(s.flags.asked_key_question && s.flags.rohan_plan_known);
    assert.ok(s.flags[`plan_${variant}`], `plan_${variant} set`);
    for (const other of ['parallel', 'shared', 'above', 'owns'].filter(v => v !== variant)) assert.ok(!s.flags[`plan_${other}`]);
  }
  const t = fresh('avoid'); t.turn = 15; t.flags.proposal_shared = true; t.played.v_follow_up = 1;
  play(t, 'v_key_question', 'right');
  assert.ok(!t.secrets.agenda_vask && t.flags.avoided_question && !t.flags.asked_key_question);
});

test('Chain: a secret objective can be completed in play (learn Rohan\'s plan)', () => {
  const s = fresh('read'); s.objective = { id: 'read_rohan', status: 'active', themes: [] };
  s.turn = 15; s.flags.proposal_shared = true; s.played.v_follow_up = 1;
  show(s, 'v_key_question'); choose(s, 'left');
  assert.equal(s.objective.status, 'done');
});

test('Chain: a warm welcome builds Vikram as a partner; a cold welcome costs trust and flags it', () => {
  const warm = seedWith(x => x.flags.varen_partner); warm.turn = 10;
  play(warm, 'v_meet_vikram', 'left');
  assert.ok(warm.flags.candidate_partner && warm.chars.varen.trust >= 45 + 16);
  const cold = seedWith(x => x.flags.varen_partner); cold.turn = 10;
  play(cold, 'v_meet_vikram', 'right');
  assert.ok(cold.flags.candidate_cold && cold.chars.varen.trust < 45 && cold.chars.varen.resent >= 5);
  const guarded = seedWith(x => x.flags.varen_climber); guarded.turn = 10;
  const susp = guarded.chars.varen.suspicion;
  play(guarded, 'v_meet_vikram', 'left');
  assert.ok(guarded.chars.varen.suspicion > susp, 'a climber stays guarded even at a warm lunch');
});

test('the same sponsor meeting gives different outcomes depending on your numbers (impact)', () => {
  const run = impact => { const s = fresh('sp'); s.turn = 18; s.stats.impact = impact; play(s, 'v_sponsor_coffee', 'left'); return s; };
  const strong = run(3), some = run(1), none = run(0);
  assert.ok(strong.flags.sponsor_backing && strong.flags.case_built && strong.chars.isaura.obligation >= 10);
  assert.ok(some.flags.case_started && !some.flags.sponsor_backing);
  assert.ok(none.flags.sponsor_cold && none.meters.reputation < 50);
});

// The structure meeting is the heart of the run: strong numbers and backing win the whole charter.
const meeting = (s, side) => { s.turn = 26; play(s, 'v_charter_meeting', side); };

test('Chain: a strong case at the structure meeting wins the whole charter and the top rank', () => {
  const strong = x => { Object.assign(x.stats, { impact: 5, poise: 3 }); x.meters.authority = 55; x.flags.sponsor_backing = true; x.chars.varen.trust = 50; };
  const s = seedWith(x => x.flags.vask_parallel); strong(s);
  meeting(s, 'left');
  assert.ok(s.flags.charter_overall && s.flags.regent);
  assert.equal(s.rank, 4, 'regent flag gives the top rank');
  assert.ok(!s.flags.charter_above && !s.flags.charter_parallel);
  // Rohan's plan to hire a head above you, or to keep Design inside Product, needs a much stronger case
  const t = seedWith(x => x.flags.vask_above); strong(t);
  meeting(t, 'left'); assert.ok(!t.flags.charter_overall && t.flags.charter_above);
  const u = seedWith(x => x.flags.vask_owns); strong(u); Object.assign(u.stats, { impact: 7, poise: 5 });
  meeting(u, 'left'); assert.ok(u.flags.charter_overall);
  // without the numbers, a calm head, a sponsor, Vikram's trust or authority, it does not
  for (const mut of [x => { x.stats.impact = 4; }, x => { x.stats.poise = 2; }, x => { delete x.flags.sponsor_backing; }, x => { x.chars.varen.trust = 30; }, x => { x.meters.authority = 45; }]) {
    const w = seedWith(x => x.flags.vask_parallel); strong(w); mut(w);
    meeting(w, 'left'); assert.ok(!w.flags.charter_overall && !w.flags.regent);
  }
});

test('Chain: without proof, the structure meeting follows Rohan\'s hidden plan, whichever way you play it', () => {
  const expectFlag = { parallel: 'charter_parallel', shared: 'charter_shared', above: 'charter_above', owns: 'charter_fragmented' };
  for (const [variant, flag] of Object.entries(expectFlag)) for (const side of ['left', 'right']) {
    const s = seedWith(x => x.flags[`vask_${variant}`]);
    meeting(s, side);
    // the 'left' branch for 'shared' and 'parallel' differ; both of the quiet-yes branches match the variant too
    assert.ok(s.flags[flag], `${variant}/${side} -> ${flag}`);
    assert.ok(!s.flags.charter_overall);
    assert.equal(!!s.flags.accepted_vague, side === 'right');
  }
});

test('Chain: v_final_call sets stay or leave flags and the final ending follows from the whole story', () => {
  const finish = (setup, side) => { const s = fresh('fin'); setup(s); s.turn = 30; s.played.v_charter_meeting = 1; play(s, 'v_final_call', side); return s; };
  const win = finish(x => { Object.assign(x.flags, { charter_overall: true, regent: true }); x.meters.authority = 70; x.meters.reputation = 60; }, 'left');
  assert.ok(win.flags.stay); assert.equal(win.ending.id, 'enterprise_head');
  const out = finish(x => { x.flags.external_offer = true; }, 'right');
  assert.ok(out.flags.leave && out.flags.leave_offer && !out.flags.leave_blank); assert.equal(out.ending.id, 'bigger_role');
  const blank = finish(() => {}, 'right');
  assert.ok(blank.flags.leave_blank); assert.equal(blank.ending.id, 'left_for_less');
  const vague = finish(x => { Object.assign(x.flags, { accepted_vague: true, charter_above: true }); }, 'left');
  assert.equal(vague.ending.id, 'vague_promise', 'a soft yes beats the plain reporting-line ending');
  const above = finish(x => { x.flags.charter_above = true; }, 'left'); assert.equal(above.ending.id, 'under_new_head');
});

test('Chain: Meera left to resent you eventually defects, a betrayal that fails "Keep the Twelve"', () => {
  const s = fresh('defect'); s.objective = { id: 'twelve', status: 'active', themes: [] };
  s.meters.loyalty = 70;
  s.chars.kovane.trust = 15; s.chars.kovane.resent = 70;
  show(s, 'v_routine_inbox'); choose(s, 'left');
  assert.equal(s.chars.kovane.status, 'defected'); assert.equal(s.stats.betrayals, 1);
  assert.equal(updateObjective(s, { final: true }), 'failed');
});

test('a powerful player attracts new threats: extreme meters trigger systemic pressure', () => {
  const s = fresh('power'); s.turn = 5; s.meters.authority = 90;
  const before = s.chars.dorne.resent;
  show(s, 'v_routine_inbox'); const r = choose(s, 'left');
  assert.ok(s.chars.dorne.resent > before);
  assert.ok(r.notes.some(n => n.kind === 'warning'));
});

test('rank advances with time when authority and reputation are healthy, and rank 4 comes only from the story', () => {
  const s = fresh('rank'); s.turn = 5; s.meters.authority = 60; s.meters.reputation = 60;
  show(s, 'v_routine_inbox'); const r = choose(s, 'left');
  assert.equal(s.rank, 1); assert.ok(r.rankUp);
  for (let i = 0; i < 30 && s.turn < MAX_TURN; i++) { s.meters.authority = 70; s.meters.reputation = 70; s.meters.loyalty = 50; s.meters.resources = 50; show(s, 'v_routine_standup'); s.played.v_routine_standup = 0; s.lastTurn.v_routine_standup = -99; choose(s, 'left'); s.pendingResult = null; }
  assert.equal(s.rank, 3, 'time and meters alone stop at Business Leader');
  s.flags.regent = true; show(s, 'v_routine_standup'); choose(s, 'left');
  assert.equal(s.rank, 4);
  // poor meters stop the climb
  const t = fresh('rank2'); t.turn = 20; t.meters.authority = 30; t.meters.reputation = 30;
  show(t, 'v_routine_inbox'); choose(t, 'left'); assert.equal(t.rank, 0);
});

test('starting backgrounds and objectives vary the reign', () => {
  const mk = background => newReign({ reigns: 0 }, { seed: 1, background });
  const a = mk('transformer'), b = mk('delivery_hero'), c = mk('people_leader');
  assert.notDeepEqual(a.meters, b.meters);
  assert.ok(c.chars.kovane.trust > b.chars.kovane.trust);
  assert.ok(b.chars.vask.trust > a.chars.vask.trust);
  assert.ok(mk('sponsors_pick').flags.veiled_patron);
  const wb = mk('well_briefed'); assert.ok(wb.secrets.agenda_vask && wb.chars.vask.agendaKnown);
  const cb = mk('comeback'); assert.equal(Object.values(cb.chars).filter(c => c.agendaKnown).length, 1);
  assert.ok(!cb.chars.isaura.agendaKnown && !cb.chars.aldric.agendaKnown);
  const varen = new Set(), vask = new Set();
  for (let i = 0; i < 80; i++) { const n = newReign({ reigns: 0 }, { seed: 'v' + i }); varen.add(n.chars.varen.variant); vask.add(n.chars.vask.variant); }
  assert.equal(varen.size, 2); assert.equal(vask.size, 4);
});

test('a synthetic event can force an ending, which wins over meters', () => {
  const forcer = ev('v_test_forced', { char: 'crowd', right: { label: 'R', style: 'force', fx: { end: 'legacy_builder' }, result: 'r' } });
  const content = { ...DEFAULT_CONTENT, events: { ...EVENTS, v_test_forced: forcer } };
  const s = fresh('forced'); s.meters.loyalty = 5;
  s.current = { id: 'v_test_forced', source: 'test', turn: 1 };
  const r = choose(s, 'right', content);
  assert.equal(r.ending, 'legacy_builder'); assert.equal(s.ending.id, 'legacy_builder');
  assert.ok(ENDINGS.some(e => e.id === 'team_left'), 'loyalty 5 alone would not have ended it');
});

test('a full 30-week run always reaches a final or crisis ending that exists in the data', () => {
  for (const pattern of [() => 'left', () => 'right', g => (g % 2 ? 'left' : 'right')]) {
    const s = fresh('full' + pattern(1)); let e = advance(s), g = 0;
    while (e) { choose(s, pattern(g++)); e = continueReign(s); assert.ok(g <= MAX_TURN + 1); }
    assert.ok(ENDINGS.some(x => x.id === s.ending.id));
  }
});
