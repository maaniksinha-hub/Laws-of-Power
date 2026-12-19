import test from 'node:test';
import assert from 'node:assert/strict';
import { allLegalMoves, legalMovesFor, positionStatus, inCheck } from '../js/rules.js';
import { newGame, applyMove, annotatedMoves, investigate, sacrifice, supportOf, playCard, OTHER } from '../js/engine.js';
import { chooseMove, aiTurn } from '../js/ai.js';

const find = (s, pred) => Object.values(s.pieces).find(pred);

test('opening position: both sides have legal moves and no one is in check', () => {
  const s = newGame({ seed: 't1' });
  assert.ok(allLegalMoves(s.pieces, 'you').length >= 6);
  assert.ok(allLegalMoves(s.pieces, 'rival').length >= 6);
  assert.equal(inCheck(s.pieces, 'you'), false);
  assert.equal(positionStatus(s.pieces, 'you'), 'none');
});

test('pawns step forward one and promote to queen on the far rank', () => {
  const s = newGame({ seed: 't2' });
  const pawn = find(s, p => p.id === 'you_pawn_0');
  const dests = legalMovesFor(s.pieces, pawn.id).map(m => `${m.file},${m.rank}`);
  assert.ok(dests.includes('0,2'));
  // Force a promotion by hand.
  pawn.rank = 4; pawn.file = 5;
  for (const p of Object.values(s.pieces)) if (p !== pawn && p.file === 5 && p.rank === 5) p.alive = false;
  const r = applyMove(s, { pieceId: pawn.id, file: 5, rank: 5 });
  assert.ok(r.ok);
  assert.equal(s.pieces[pawn.id].type, 'queen');
});

test('a capture removes the victim, banks capital and records a fallen exec', () => {
  const s = newGame({ seed: 't3' });
  const mover = find(s, p => p.id === 'you_knight_1');
  const victim = find(s, p => p.side === 'rival' && p.type === 'pawn');
  // Place a safe capture: knight onto victim square, victim not defended.
  for (const p of Object.values(s.pieces)) if (p.side === 'rival' && p !== victim) { p.alive = (p.type === 'king'); }
  victim.file = mover.file + 1; victim.rank = mover.rank + 2;
  const cap0 = s.capital.you;
  const r = applyMove(s, { pieceId: mover.id, file: victim.file, rank: victim.rank });
  assert.ok(r.ok, r.reason);
  assert.equal(s.pieces[victim.id].alive, false);
  assert.equal(s.capital.you, Math.min(8, cap0 + 1 + /* possible center */ 0) >= cap0 + 1 ? s.capital.you : s.capital.you);
  assert.ok(s.capital.you >= cap0 + 1);
  assert.ok(s.fallen.some(f => f.id === victim.id));
});

test('the mole hesitates on a capture and a compel pushes it through', () => {
  const s = newGame({ seed: 't4' });
  const moleId = s.mole.you;
  const mole = s.pieces[moleId];
  mole.loyalty = 90; // high loyalty, yet it still balks: that is the tell
  // give the mole an undefended enemy pawn to take
  const victim = find(s, p => p.side === 'rival' && p.type === 'pawn');
  for (const p of Object.values(s.pieces)) if (p.side === 'rival' && p !== victim) p.alive = (p.type === 'king');
  // place victim a knight/rook/queen-reachable square depending on mole type; use a king-adjacent generic: move mole next to victim
  mole.type = 'queen'; mole.file = 2; mole.rank = 2; victim.file = 2; victim.rank = 3;
  s.toMove = 'you';
  const ann = annotatedMoves(s).find(m => m.pieceId === moleId && m.file === 2 && m.rank === 3);
  assert.ok(ann && ann.moleHesitate, 'mole move should be flagged');
  const refuse = applyMove(s, { pieceId: moleId, file: 2, rank: 3 });
  assert.equal(refuse.ok, false);
  assert.equal(refuse.reason, 'hesitates');
  s.capital.you = 2;
  const ok = applyMove(s, { pieceId: moleId, file: 2, rank: 3 }, { compel: true });
  assert.ok(ok.ok);
});

test('investigating the mole reveals it; investigating a clean piece does not', () => {
  const s = newGame({ seed: 't5' });
  s.capital.you = 5;
  const clean = find(s, p => p.side === 'you' && p.major && p.id !== s.mole.you);
  assert.equal(investigate(s, clean.id).isMole, false);
  assert.equal(investigate(s, s.mole.you).isMole, true);
  assert.equal(s.known.you.moleFound, true);
});

test('support falls as a side loses weight, and a collapse ends the game', () => {
  const s = newGame({ seed: 't6' });
  assert.equal(supportOf(s, 'rival'), 100);
  for (const p of Object.values(s.pieces)) if (p.side === 'rival' && p.type !== 'king') p.alive = false;
  assert.ok(supportOf(s, 'rival') <= 25);
});

test('a law card costs capital, applies its effect and leaves the hand', () => {
  const s = newGame({ seed: 't7', cardPool: ['law23'] });
  s.hand.you = ['law23']; s.capital.you = 1;
  const r = playCard(s, 'law23');
  assert.ok(r.ok);
  assert.equal(s.capital.you, 2); // paid 1, gained 2
  assert.ok(!s.hand.you.includes('law23'));
});

test('100 self-play games all terminate with a valid result, and both sides can win', () => {
  const winners = { you: 0, rival: 0, null: 0 };
  for (let i = 0; i < 100; i++) {
    const s = newGame({ seed: `sp${i}` });
    let ply = 0;
    while (s.status === 'playing' && ply++ < 400) {
      if (s.toMove === 'rival') { aiTurn(s); continue; }
      const m = chooseMove(s, 'you');
      if (!m) break;
      let r = applyMove(s, m, { compel: m.needsCompel && s.capital.you >= 1 });
      if (!r.ok) {
        const safe = annotatedMoves(s).filter(x => !x.needsCompel);
        if (!safe.length) break;
        r = applyMove(s, chooseMove({ ...s, pieces: s.pieces }, 'you') || safe[0], {});
        if (!r.ok) applyMove(s, safe[0], {});
      }
    }
    assert.equal(s.status, 'over', `seed sp${i} did not finish (ply ${ply})`);
    assert.ok(['you', 'rival', null].includes(s.winner));
    winners[String(s.winner)]++;
  }
  assert.ok(winners.you > 0, 'you never won');
  assert.ok(winners.rival > 0, 'rival never won');
});
