// The two factions and where every executive stands on the board at the start.
// Piece types drive movement (see js/rules.js). Named pieces are real characters; pawns are associates.
// `weight` feeds the Support meter (board confidence). `hue` tints the portrait. All names are invented.
// Content/flavour (bios, the four marquee dossiers) can be enriched in data/dossiers.js without touching this.

export const CENTER = [[2, 2], [2, 3], [3, 2], [3, 3]];
export const WEIGHT = { king: 0, queen: 9, rook: 5, knight: 3, pawn: 1 };

// Back rank, files 0..5: Division Head, Operator, Power Broker, CEO, Operator, Division Head.
const BACK = ['rook', 'knight', 'queen', 'king', 'knight', 'rook'];

export const FACTIONS = {
  you: {
    id: 'you', name: 'The Challengers', side: 'you', backRank: 0, pawnRank: 1,
    blurb: 'Outsiders with a plan for the top floor and one leak they cannot see.',
    names: ['Maya Serrano', 'Diego Ramos', 'Priya Nair', 'Adrian Cole', 'Grace Okoro', 'Thomas Vance'],
    roles: ['Division Head', 'Political Operator', 'Chief of Staff', 'CEO Candidate', 'Political Operator', 'Division Head'],
    pawnName: 'Associate',
  },
  rival: {
    id: 'rival', name: 'The Incumbents', side: 'rival', backRank: 5, pawnRank: 4,
    blurb: 'The sitting regime. It did not reach the top floor by being gentle.',
    names: ['Lena Fischer', 'Sean Doyle', 'Eleanor Voss', 'Victor Graves', 'Ravi Kapoor', 'Omar Said'],
    roles: ['Division Head', 'Political Operator', 'Power Broker', 'Sitting CEO', 'Political Operator', 'Division Head'],
    pawnName: 'Loyalist',
  },
};

// Build the starting piece list for one faction.
export function layoutFor(side) {
  const f = FACTIONS[side];
  const pieces = [];
  for (let file = 0; file < 6; file++) {
    const type = BACK[file];
    pieces.push({
      id: `${side}_${type}_${file}`, side, type, file, rank: f.backRank,
      name: f.names[file], role: f.roles[file], major: type !== 'pawn',
    });
  }
  for (let file = 0; file < 6; file++) {
    pieces.push({
      id: `${side}_pawn_${file}`, side, type: 'pawn', file, rank: f.pawnRank,
      name: `${f.pawnName} ${file + 1}`, role: f.pawnName, major: false,
    });
  }
  return pieces;
}
