// Pure chess rules for a 6x6 board with pieces: king, queen, rook, knight, pawn.
// Coordinates: file 0..5 (a..f), rank 0..5. "you" start low ranks and move up (+rank); "rival" move down (-rank).
// No bishops, no castling, no en passant. Pawn promotes to queen on the far rank.
// Everything here is political-layer-free: it only answers "what are the legal board moves".

export const SIZE = 6;
export const OTHER = { you: 'rival', rival: 'you' };
export const FORWARD = { you: 1, rival: -1 };
export const PROMO_RANK = { you: SIZE - 1, rival: 0 };

export const inBounds = (f, r) => f >= 0 && f < SIZE && r >= 0 && r < SIZE;
export const key = (f, r) => `${f},${r}`;

// Build a quick lookup of square -> piece (alive, on board) from the piece map.
export function occupancy(pieces) {
  const map = new Map();
  for (const p of Object.values(pieces)) if (p.alive) map.set(key(p.file, p.rank), p);
  return map;
}

const SLIDES = {
  rook: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  queen: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]],
};
const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const KING = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

// Pseudo-legal destinations for one piece (ignores leaving your own king in check).
export function rawMoves(piece, occ) {
  const out = [];
  const { file: f, rank: r, side, type } = piece;
  const add = (nf, nr, opts = {}) => {
    if (!inBounds(nf, nr)) return false;
    const there = occ.get(key(nf, nr));
    if (there && there.side === side) return false;
    if (opts.quietOnly && there) return false;
    if (opts.capOnly && !there) return false;
    out.push({ file: nf, rank: nr, capture: there ? there.id : null });
    return !there; // can continue sliding only through empty squares
  };
  if (type === 'knight') { for (const [df, dr] of KNIGHT) add(f + df, r + dr); return out; }
  if (type === 'king') { for (const [df, dr] of KING) add(f + df, r + dr); return out; }
  if (type === 'rook' || type === 'queen') {
    for (const [df, dr] of SLIDES[type]) { let nf = f + df, nr = r + dr; while (add(nf, nr)) { nf += df; nr += dr; } }
    return out;
  }
  if (type === 'pawn') {
    const dir = FORWARD[side];
    add(f, r + dir, { quietOnly: true });            // one step forward
    add(f + 1, r + dir, { capOnly: true });          // diagonal captures
    add(f - 1, r + dir, { capOnly: true });
    return out;
  }
  return out;
}

// Is `side`'s king currently attacked?
export function inCheck(pieces, side) {
  const occ = occupancy(pieces);
  const king = Object.values(pieces).find(p => p.alive && p.side === side && p.type === 'king');
  if (!king) return false;
  for (const p of Object.values(pieces)) {
    if (!p.alive || p.side === side) continue;
    for (const m of rawMoves(p, occ)) if (m.file === king.file && m.rank === king.rank) return true;
  }
  return false;
}

// Apply a move to a *clone* of pieces (for legality testing). Returns the new map.
function simulate(pieces, pieceId, dest) {
  const clone = {};
  for (const [id, p] of Object.entries(pieces)) clone[id] = { ...p };
  const mover = clone[pieceId];
  if (dest.capture && clone[dest.capture]) clone[dest.capture].alive = false;
  mover.file = dest.file; mover.rank = dest.rank;
  if (mover.type === 'pawn' && dest.rank === PROMO_RANK[mover.side]) mover.type = 'queen';
  return clone;
}

// Legal moves for one piece: raw moves that do not leave your own king in check.
export function legalMovesFor(pieces, pieceId) {
  const piece = pieces[pieceId];
  if (!piece || !piece.alive) return [];
  const occ = occupancy(pieces);
  return rawMoves(piece, occ).filter(m => !inCheck(simulate(pieces, pieceId, m), piece.side));
}

// All legal moves for a side, as { pieceId, file, rank, capture }.
export function allLegalMoves(pieces, side) {
  const out = [];
  for (const p of Object.values(pieces)) {
    if (!p.alive || p.side !== side) continue;
    for (const m of legalMovesFor(pieces, p.id)) out.push({ pieceId: p.id, ...m });
  }
  return out;
}

// 'check' | 'checkmate' | 'stalemate' | 'none' for the side to move.
export function positionStatus(pieces, sideToMove) {
  const checked = inCheck(pieces, sideToMove);
  const hasMove = allLegalMoves(pieces, sideToMove).length > 0;
  if (checked && !hasMove) return 'checkmate';
  if (!checked && !hasMove) return 'stalemate';
  return checked ? 'check' : 'none';
}

export { simulate };
