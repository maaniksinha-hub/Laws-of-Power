// Deterministic opponent. It scores every legal move with a chess-plus-politics heuristic and takes the best,
// compelling a hesitant piece when it can afford to. It never reads hidden state it should not: it only sees the
// board, its own capital, and public loyalties. No lookahead beyond "will this square be taken back".
import { moves as annotatedMoves, applyMove, OTHER } from './engine.js';
import { simulate, occupancy, rawMoves, inCheck, key } from './rules.js';
import { WEIGHT, CENTER } from '../data/roster.js';
import { rand } from './rng.js';

const VALUE = { king: 1000, queen: 9, rook: 5, knight: 3, pawn: 1 };
const centerSet = new Set(CENTER.map(([f, r]) => key(f, r)));

function squareAttackedBy(pieces, f, r, bySide) {
  const occ = occupancy(pieces);
  for (const p of Object.values(pieces)) {
    if (!p.alive || p.side !== bySide) continue;
    for (const m of rawMoves(p, occ)) if (m.file === f && m.rank === r) return true;
  }
  return false;
}

export function scoreMove(s, m, side) {
  const piece = s.pieces[m.pieceId];
  let score = 0;
  if (m.capture) score += VALUE[s.pieces[m.capture].type] * 10;
  // Will the piece be recaptured on its new square? Discount by what we would lose.
  const after = simulate(s.pieces, m.pieceId, m);
  if (squareAttackedBy(after, m.file, m.rank, OTHER[side])) {
    const defended = squareAttackedBy(after, m.file, m.rank, side);
    score -= VALUE[piece.type] * (defended ? 4 : 9);
  }
  if (centerSet.has(key(m.file, m.rank))) score += 6;
  if (piece.type === 'pawn') score += (side === 'rival' ? (5 - m.rank) : m.rank) * 0.6; // push pawns
  if (inCheck(after, OTHER[side])) score += 7; // giving check is pressure
  if (m.needsCompel && s.capital[side] < 1) score -= 50; // cannot afford to force it
  return score;
}

// Choose the rival's move (or null if none). Tie-break deterministically via the game rng.
export function chooseMove(s, side = s.toMove) {
  const list = annotatedMoves(s, side);
  if (!list.length) return null;
  let best = [], bestScore = -Infinity;
  for (const m of list) {
    const sc = scoreMove(s, m, side) + rand(s) * 0.5;
    if (sc > bestScore) { bestScore = sc; best = [m]; } else if (sc === bestScore) best.push(m);
  }
  return best[0];
}

// Play one full rival turn. Returns the move events (may be empty if stuck).
export function aiTurn(s) {
  if (s.status !== 'playing' || s.toMove === 'you') return { ok: false, events: [] };
  let guard = 0;
  let allEvents = [];
  while (s.toMove !== 'you' && s.status === 'playing' && guard++ < 4) {
    const m = chooseMove(s);
    if (!m) break;
    const res = applyMove(s, m, { compel: m.needsCompel && s.capital.rival >= 1 });
    if (!res.ok) {
      // Refused (hesitant piece, no capital): take the best move that needs no compel.
      const safe = annotatedMoves(s).filter(x => !x.needsCompel);
      if (!safe.length) break;
      let pick = safe[0], ps = -Infinity;
      for (const x of safe) { const sc = scoreMove(s, x, 'rival') + rand(s) * 0.5; if (sc > ps) { ps = sc; pick = x; } }
      const r2 = applyMove(s, pick, {});
      allEvents = allEvents.concat(r2.events || []);
      if (!r2.ok) break;
    } else {
      allEvents = allEvents.concat(res.events || []);
    }
  }
  return { ok: true, events: allEvents };
}
