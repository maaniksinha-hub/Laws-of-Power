import test from 'node:test';
import assert from 'node:assert/strict';
import { ECHOES } from '../data/echoes.js';
import { EVENTS } from '../data/events.js';
import { check } from '../js/conditions.js';
import { echoText, eventText } from '../js/eventEngine.js';
import { expression } from '../js/characterEngine.js';
import { portraitSVG, THEME_SCENE } from '../js/portraits.js';
import { advance, choose, continueReign, newReign } from '../js/gameEngine.js';
import { DEFAULT_SETTINGS } from '../js/saveManager.js';
import { CHARACTERS } from '../data/characters.js';
import { fresh } from './helpers.js';

test('every echo belongs to a real event, has a valid condition and a short line', () => {
  for (const [id, list] of Object.entries(ECHOES)) {
    assert.ok(EVENTS[id], `echo for unknown event ${id}`);
    assert.ok(EVENTS[id].echo, `${id} echo merged into the event`);
    for (const e of list) { assert.ok(e.text.length > 20 && e.text.length < 140, `${id} echo length`); assert.doesNotThrow(() => check(e.when, fresh())); }
  }
  assert.deepEqual(Object.keys(ECHOES).sort(), ['v_charter_meeting', 'v_follow_up', 'v_key_question', 'v_meet_vikram']);
});

test('an echo appears only when the earlier decision happened', () => {
  const s = fresh();
  assert.equal(echoText(s, EVENTS.v_follow_up), '');
  s.choices.v_phone_brief = 'right'; s.played.v_phone_brief = 1;
  assert.match(echoText(s, EVENTS.v_follow_up), /one-page summary/);
  s.choices.v_phone_brief = 'left';
  assert.equal(echoText(s, EVENTS.v_follow_up), '');
  // flag-based echoes
  assert.equal(echoText(s, EVENTS.v_meet_vikram), '');
  s.flags.vague_assurance = true; assert.match(echoText(s, EVENTS.v_meet_vikram), /reports to/);
  assert.equal(echoText(s, EVENTS.v_key_question), ''); s.flags.hr_glimpse = true; assert.match(echoText(s, EVENTS.v_key_question), /HR/);
  assert.equal(echoText(s, EVENTS.v_charter_meeting), ''); s.flags.case_built = true; assert.match(echoText(s, EVENTS.v_charter_meeting), /numbers/);
});

test('expressions follow hidden state, and a mask slips before it breaks', () => {
  const s = fresh();
  assert.equal(expression(s, 'vask'), 'warm', 'masked and calm: a friendly face');
  s.chars.vask.resent = 40; assert.equal(expression(s, 'vask'), 'slip', 'mask slipping');
  s.chars.vask.resent = 85; assert.ok(['hostile', 'wary'].includes(expression(s, 'vask')), 'mask gone');
  s.chars.vask.agendaKnown = true; s.chars.vask.resent = 0; s.chars.vask.trust = 5; s.chars.vask.suspicion = 0;
  assert.ok(['wary', 'neutral'].includes(expression(s, 'vask')));
  s.chars.vask.status = 'exiled'; assert.equal(expression(s, 'vask'), 'neutral');
  assert.equal(expression(s, 'ysolde'), 'neutral', 'a neutral mask does not smile');
  assert.equal(expression(s, 'dorne'), 'warm', 'Karan\'s warm mask smiles');
});

test('portraits render every expression, face shape and scene without breaking', () => {
  const seen = new Set();
  for (const ex of ['neutral', 'warm', 'slip', 'wary', 'hostile', 'afraid']) for (const face of ['round', 'long', 'square']) for (const scene of [...new Set(Object.values(THEME_SCENE))]) {
    const svg = portraitSVG({ hue: 40, face, hat: 'crown' }, { expression: ex, scene, label: 'X' });
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>')); seen.add(svg);
  }
  assert.ok(seen.size >= 100, 'portraits are visibly distinct');
  assert.match(portraitSVG({}, { expression: 'slip' }), /expr-slip/);
  assert.ok(portraitSVG({}, { expression: 'nonsense' }).includes('expr-neutral'));
  for (const id of Object.keys(CHARACTERS)) assert.ok(CHARACTERS[id].look.face, `${id} has a face shape`);
});

test('every theme maps to a scene', () => {
  for (const t of ['ambition', 'reputation', 'loyalty', 'secrets', 'rivalry', 'negotiation', 'fear', 'scarcity', 'revenge', 'opportunity', 'timing']) assert.ok(THEME_SCENE[t], t);
});

test('the reign records a meter trace for the summary timeline', () => {
  const s = fresh('trace'); let e = advance(s), n = 0;
  while (e && n < 8) { choose(s, 'left'); n++; e = continueReign(s); }
  assert.equal(s.trace.length, n);
  assert.ok(s.trace.every(r => r.length === 5 && r.slice(1).every(v => v >= 0 && v <= 100)));
});

test('the daily career is the same reign for everyone on the same day, and differs between days', () => {
  const sig = seed => { const s = newReign({ reigns: 0 }, { seed, background: 'transformer' }); return JSON.stringify([s.objective.id, s.chars.varen.variant, s.chars.vask.variant, s.chars.kovane.variant]); };
  assert.equal(sig('daily-2026-10-20'), sig('daily-2026-10-20'));
  const set = new Set(['2026-10-20', '2026-10-21', '2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25'].map(d => sig(`daily-${d}`)));
  assert.ok(set.size >= 3);
});

test('hint dots default on, and the new VP content is in the deck', () => {
  assert.equal(DEFAULT_SETTINGS.hintDots, true);
  assert.ok(Object.keys(EVENTS).length >= 80);
  for (const id of ['v_candidate_news', 'v_key_question', 'v_charter_meeting', 'v_final_call', 'v_routine_inbox']) assert.ok(EVENTS[id]);
});

test('the story spine is stored as urgent, story or fallback scenes in the right weeks', () => {
  const spine = ['v_candidate_news', 'v_vision_call', 'v_deck_review', 'v_invite_moved', 'v_phone_brief', 'v_follow_up', 'v_meet_vikram', 'v_key_question', 'v_charter_meeting', 'v_final_call'];
  for (const id of spine) assert.ok(EVENTS[id].urgent && EVENTS[id].once, `${id} is a once-only urgent scene`);
  assert.deepEqual(EVENTS.v_candidate_news.when.turn, [1, 2]);
  assert.ok(EVENTS.v_final_call.when.turn[1] <= 30);
  assert.equal(Object.values(EVENTS).filter(e => e.fallback).length, 3);
});

test('card text starts with a capital letter even when it opens with the address word', () => {
  const s = fresh(); // rank 0 address is "newcomer"
  for (const ev of Object.values(EVENTS)) { const t = eventText(s, ev); assert.match(t, /^[A-Z'"]/, `${ev.id}: ${t.slice(0, 30)}`); }
});
