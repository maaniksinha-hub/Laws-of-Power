// The political layer on top of the chess rules: capital, loyalty, the hidden mole, capture-as-fall,
// the sacrifice, support (board confidence) and win detection. Deterministic given the seed.
import { SIZE, OTHER, allLegalMoves, legalMovesFor, positionStatus, inCheck, occupancy, rawMoves, simulate, key } from './rules.js';
import { FACTIONS, CENTER, WEIGHT, layoutFor } from '../data/roster.js';
import { LAWCARDS } from '../data/lawcards.js';
import { hashSeed, rand } from './rng.js';

export const START_CAPITAL = 2;
export const SUPPORT_RESIGN = 25;
export const MAX_TURNS = 24; // the succession is decided within this many rounds
const START_WEIGHT = 9 + 5 + 5 + 3 + 3 + 6; // queen + 2 rooks + 2 knights + 6 pawns

const centerSet = new Set(CENTER.map(([f, r]) => key(f, r)));

export function newGame({ seed = Date.now(), cardPool = null } = {}) {
  const seedNum = hashSeed(seed);
  const pieces = {};
  const tmp = { rngState: seedNum };
  for (const side of ['you', 'rival']) for (const p of layoutFor(side)) {
    pieces[p.id] = { ...p, alive: true, loyalty: p.major ? 55 + Math.floor(rand(tmp) * 20) : 50 };
  }
  // One mole per side: a non-king piece that secretly serves the enemy. Hidden from the player.
  const mole = {};
  for (const side of ['you', 'rival']) {
    const candidates = Object.values(pieces).filter(p => p.side === side && p.type !== 'king' && p.major);
    mole[side] = candidates[Math.floor(rand(tmp) * candidates.length)].id;
  }
  const hand = pickHand(cardPool, tmp);
  return {
    v: 1, seed, rngState: tmp.rngState,
    turn: 1, toMove: 'you', pieces, mole,
    capital: { you: START_CAPITAL, rival: START_CAPITAL },
    support: { you: 100, rival: 100 },
    known: { you: { investigated: {}, moleFound: false }, rival: { investigated: {}, moleFound: false } },
    fallen: [], hand, shields: {}, flags: {},
    status: 'playing', winner: null, winReason: null, lastLeak: null,
    log: [{ t: 0, kind: 'start', text: 'The board is set. The transition begins.' }],
  };
}

function pickHand(pool, tmp) {
  const ids = (pool || Object.keys(LAWCARDS)).slice();
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(rand(tmp) * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return { you: ids.slice(0, 3), rival: ids.slice(3, 6) };
}

const alive = (s, side) => Object.values(s.pieces).filter(p => p.alive && p.side === side);
const weightOf = (s, side) => alive(s, side).reduce((n, p) => n + WEIGHT[p.type], 0);
export const supportOf = (s, side) => Math.max(0, Math.round(100 * weightOf(s, side) / START_WEIGHT));
export const pieceAt = (s, f, r) => Object.values(s.pieces).find(p => p.alive && p.file === f && p.rank === r) || null;

// Would the square `dest` be attacked by `side`'s enemy after the piece moves there?
function attackedAfter(pieces, pieceId, dest) {
  const after = simulate(pieces, pieceId, dest);
  const mover = after[pieceId];
  const occ = occupancy(after);
  for (const p of Object.values(after)) {
    if (!p.alive || p.side === mover.side) continue;
    for (const m of rawMoves(p, occ)) if (m.file === dest.file && m.rank === dest.rank) return true;
  }
  return false;
}

// Legal moves for the side to move, each annotated with the political cost to execute it.
export function annotatedMoves(s, side = s.toMove) {
  return allLegalMoves(s.pieces, side).map(m => {
    const piece = s.pieces[m.pieceId];
    const risky = !!m.capture && attackedAfter(s.pieces, m.pieceId, m);
    const moleHesitate = m.pieceId === s.mole[side] && !!m.capture;
    const bold = s.flags.bold && s.flags.bold.side === side && s.flags.bold.turn === s.turn;
    // A trade the piece may balk at: risky capture with shaky loyalty, or the mole dodging a capture.
    const needsCompel = moleHesitate || (risky && piece.loyalty < 50 && !bold);
    return { ...m, risky, moleHesitate, needsCompel };
  });
}

function centerControl(s, side) {
  let n = 0;
  for (const sq of centerSet) { const p = Object.values(s.pieces).find(x => x.alive && key(x.file, x.rank) === sq); if (p && p.side === side) n++; }
  return n;
}

function logline(s, kind, text) { s.log.push({ t: s.turn, kind, text }); if (s.log.length > 80) s.log.shift(); }

// Execute a board move for the side to move. `compel` pays 1 capital to force a hesitant piece.
// Returns { ok, reason?, events[] }. On a refusal nothing changes and it is still that side's move.
export function applyMove(s, move, { compel = false } = {}) {
  if (s.status !== 'playing') return { ok: false, reason: 'over', events: [] };
  const side = s.toMove;
  const legal = annotatedMoves(s, side).find(m => m.pieceId === move.pieceId && m.file === move.file && m.rank === move.rank);
  if (!legal) return { ok: false, reason: 'illegal', events: [] };
  const piece = s.pieces[move.pieceId];
  const events = [];

  if (legal.needsCompel) {
    if (!compel) return { ok: false, reason: legal.moleHesitate ? 'hesitates' : 'reluctant', events: [{ kind: 'refuse', pieceId: piece.id, mole: legal.moleHesitate }] };
    if (s.capital[side] < 1) return { ok: false, reason: 'no_capital', events: [] };
    s.capital[side] -= 1;
    events.push({ kind: 'compel', pieceId: piece.id });
    logline(s, 'compel', `${piece.name} needed a push. You spent capital to make it happen.`);
  }

  // Capture -> fall from power.
  if (legal.capture) {
    const victim = s.pieces[legal.capture];
    victim.alive = false;
    s.fallen.push({ id: victim.id, side: victim.side, turn: s.turn, whisperUsed: false });
    s.capital[side] = Math.min(8, s.capital[side] + 1);
    events.push({ kind: 'capture', by: piece.id, victim: victim.id });
    logline(s, 'capture', `${piece.name} removed ${victim.name} from the board.`);
  }

  // Move the piece (promotion handled in rules.simulate shape; mirror here).
  piece.file = move.file; piece.rank = move.rank;
  if (piece.type === 'pawn' && move.rank === (side === 'you' ? SIZE - 1 : 0)) {
    piece.type = 'queen'; piece.role = 'Promoted Power Broker';
    events.push({ kind: 'promote', pieceId: piece.id });
    logline(s, 'promote', `${piece.name} rose to the top table.`);
  }

  // End-of-move capital from holding the center.
  if (centerControl(s, side) > centerControl(s, OTHER[side])) s.capital[side] = Math.min(8, s.capital[side] + 1);

  finishTurn(s, side, events);
  return { ok: true, events };
}

// Shared end-of-move bookkeeping: recompute support, flip side, detect the end of the game.
function finishTurn(s, side, events) {
  s.support.you = supportOf(s, 'you');
  s.support.rival = supportOf(s, 'rival');
  const next = OTHER[side];

  // No-confidence: a side whose board confidence collapses loses.
  if (s.support[side] <= SUPPORT_RESIGN) return endGame(s, next, 'no_confidence', events);
  if (s.support[next] <= SUPPORT_RESIGN) return endGame(s, side, 'no_confidence', events);

  const status = positionStatus(s.pieces, next);
  if (status === 'checkmate') return endGame(s, side, 'checkmate', events);
  if (status === 'stalemate') {
    const w = s.support.you === s.support.rival ? null : (s.support.you > s.support.rival ? 'you' : 'rival');
    return endGame(s, w, 'stalemate', events);
  }
  if (status === 'check') events.push({ kind: 'check', side: next });

  // Law 35 "Master timing": the acting side keeps the move instead of handing over.
  if (s.flags.extraMove === side) { delete s.flags.extraMove; events.push({ kind: 'extra', side }); return; }

  s.toMove = next;
  if (next === 'you') {
    s.turn += 1;
    // The board decides by the deadline: strongest confidence wins, then the center, else a hung board.
    if (s.turn > MAX_TURNS) {
      let w = s.support.you === s.support.rival ? null : (s.support.you > s.support.rival ? 'you' : 'rival');
      if (!w) { const cy = centerControl(s, 'you'), cr = centerControl(s, 'rival'); w = cy === cr ? null : (cy > cr ? 'you' : 'rival'); }
      return endGame(s, w, 'deadline', events);
    }
  }
}

function endGame(s, winner, reason, events) {
  s.status = 'over'; s.winner = winner; s.winReason = reason;
  events.push({ kind: 'end', winner, reason });
  const who = winner === 'you' ? 'You' : winner === 'rival' ? 'The Incumbents' : 'No one';
  logline(s, 'end', `${who} ${winner ? 'won the board' : 'reached a deadlock'} (${reason.replace('_', ' ')}).`);
}

// ---- special plays (each is one action; most cost capital) ----

export function investigate(s, pieceId) {
  const side = s.toMove;
  const p = s.pieces[pieceId];
  if (!p || p.side !== side) return { ok: false, reason: 'not_yours' };
  if (s.capital[side] < 1) return { ok: false, reason: 'no_capital' };
  s.capital[side] -= 1;
  s.known[side].investigated[pieceId] = true;
  const isMole = s.mole[side] === pieceId;
  if (isMole) { s.known[side].moleFound = true; logline(s, 'intel', `You dug into ${p.name}. The loyalty is a mask. ${p.name} is the mole.`); }
  else logline(s, 'intel', `You vetted ${p.name}. Clean, as far as you can tell.`);
  return { ok: true, isMole, loyalty: p.loyalty };
}

// Expose the mole: it leaves your board, but you deny the enemy their inside source and rally support.
export function exposeMole(s) {
  const side = s.toMove;
  if (!s.known[side].moleFound) return { ok: false, reason: 'unknown' };
  const id = s.mole[side];
  const p = s.pieces[id];
  if (!p || !p.alive) return { ok: false, reason: 'gone' };
  p.alive = false;
  s.fallen.push({ id, side, turn: s.turn, whisperUsed: true, exposed: true });
  s.capital[side] = Math.min(8, s.capital[side] + 2);
  logline(s, 'expose', `You walked ${p.name} out of the building. The leak is closed.`);
  const events = [{ kind: 'expose', pieceId: id }];
  finishTurn(s, side, events);
  return { ok: true, events };
}

// Sacrifice: give up one of your pieces next to an enemy to remove that enemy. Willing pieces (high loyalty)
// also hand you a fresh law card; reluctant ones go, but grudgingly.
export function sacrifice(s, pieceId, targetId) {
  const side = s.toMove;
  const p = s.pieces[pieceId], target = s.pieces[targetId];
  if (!p || p.side !== side || p.type === 'king') return { ok: false, reason: 'bad_piece' };
  if (!target || target.side === side || !target.alive) return { ok: false, reason: 'bad_target' };
  if (Math.abs(p.file - target.file) > 1 || Math.abs(p.rank - target.rank) > 1) return { ok: false, reason: 'not_adjacent' };
  if (target.type === 'king') return { ok: false, reason: 'king_safe' };
  const willing = p.loyalty >= 60;
  p.alive = false; target.alive = false;
  s.fallen.push({ id: p.id, side, turn: s.turn, whisperUsed: true, sacrificed: true });
  s.fallen.push({ id: target.id, side: target.side, turn: s.turn, whisperUsed: false });
  s.capital[side] = Math.min(8, s.capital[side] + (willing ? 2 : 1));
  const events = [{ kind: 'sacrifice', pieceId, targetId, willing }];
  logline(s, 'sacrifice', willing
    ? `${p.name} fell on the sword to take ${target.name} down. "For the team."`
    : `${p.name} went down with ${target.name}, and will be remembered badly.`);
  finishTurn(s, side, events);
  return { ok: true, events };
}

export function playCard(s, cardId, params = {}) {
  const side = s.toMove;
  const hand = s.hand[side];
  if (!hand.includes(cardId)) return { ok: false, reason: 'not_in_hand' };
  const card = LAWCARDS[cardId];
  if (!card) return { ok: false, reason: 'unknown' };
  if ((card.cost || 0) > s.capital[side]) return { ok: false, reason: 'no_capital' };
  const res = card.apply(s, side, params);
  if (res && res.ok === false) return res;
  s.capital[side] -= (card.cost || 0);
  s.hand[side] = hand.filter(c => c !== cardId);
  logline(s, 'law', `${side === 'you' ? 'You' : 'They'} played Law ${card.law}: ${card.title}.`);
  return { ok: true, ...(res || {}) };
}

// A fallen executive still has one favour to call in: drop an enemy piece's loyalty, or hand their old side capital.
export function callInWhisper(s, side, fallenId, mode = 'capital', targetId = null) {
  const f = s.fallen.find(x => x.id === fallenId && x.side === side && !x.whisperUsed);
  if (!f) return { ok: false, reason: 'spent' };
  if (mode === 'loyalty') {
    const t = s.pieces[targetId];
    if (!t || t.side === side || !t.alive) return { ok: false, reason: 'bad_target' };
    t.loyalty = Math.max(0, t.loyalty - 15);
    logline(s, 'whisper', `${s.pieces[fallenId].name} made a call. ${t.name} is wavering.`);
  } else {
    s.capital[side] = Math.min(8, s.capital[side] + 1);
    logline(s, 'whisper', `${s.pieces[fallenId].name} still has friends. Capital flows back.`);
  }
  f.whisperUsed = true;
  return { ok: true };
}

export { OTHER, FACTIONS, CENTER, legalMovesFor, annotatedMoves as moves };
