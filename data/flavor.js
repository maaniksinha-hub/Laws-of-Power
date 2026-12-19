// All player-facing narrative for Power Play, kept apart from the engine. Safe, working defaults live here;
// the prose is meant to be enriched. Keyed by the starting piece ids from data/roster.js where relevant.

export const INTRO = {
  title: 'THE 48 LAWS: POWER PLAY',
  tagline: 'The top job is open. Everyone in the room is lying.',
  premise: [
    'The CEO is finished, and the board has not agreed on who takes the chair.',
    'You run the Challengers. The Incumbents own the building. The pieces are people with careers to protect.',
    'People do not always do what you tell them. One of yours already answers to the other side.',
  ],
};

export const DOSSIERS = {
  you_rook_0: { trait: 'Owns the files nobody reads.', bio: 'A division head who sits on open corridors and old paperwork. Slow to move, hard to shift once she digs in.' },
  you_knight_1: { trait: 'Comes at you from the side.', bio: 'Diego Ramos: a fixer who never walks through the front door. He reaches squares your plan did not even see.' },
  you_queen_2: { trait: 'Knows the room before it speaks.', bio: 'Priya Nair, your chief of staff and your longest reach. Lose her early and the whole campaign starts to list.' },
  you_king_3: { trait: 'Does not flinch.', bio: 'Your candidate for the chair. He stays calm while the board circles. Corner him and the campaign is finished.' },
  you_knight_4: { trait: 'Takes the line that is open.', bio: 'Grace Okoro: your second operator, cool and patient. Best spent jumping a block the rest of the board cannot.' },
  you_rook_5: { trait: 'Holds a rank and dares you.', bio: 'A division head who defends a line and does not blink. Useful for the long, grinding stretch of a siege.' },
  rival_rook_0: { trait: 'Keeps the ledger closed.', bio: 'A division head of the old order, loyal to the numbers and to whoever signs them.' },
  rival_knight_1: { trait: 'Erratic on purpose.', bio: 'An operator who answers to the regime today and will answer to it tomorrow, probably.' },
  rival_queen_2: { trait: 'Remembers every favour.', bio: 'The power broker who built the old guard. The most dangerous piece on the far side, and she knows it.' },
  rival_king_3: { trait: 'Outlasted three clean-outs.', bio: 'Victor Graves, the sitting CEO. Charm over a long memory. Corner him and the board quietly stops defending him.' },
  rival_knight_4: { trait: 'Hits from the flank.', bio: 'The regime\'s second operator, kept close and used late.' },
  rival_rook_5: { trait: 'Will not give the rank.', bio: 'A division head of the old order, parked on a line he intends to die on.' },
};

export const TUTORIAL = [
  'Tap one of your people, then a glowing square, to move. These are careers, not tokens.',
  'Capital, top left, buys pressure: force a reluctant move, open an investigation, or play a law card.',
  'One of your own is a mole. Loyal pieces take a clean capture. Watch for the one that hesitates.',
  'Win by cornering the rival CEO, breaking the board\'s confidence in the regime, or leading when time runs out.',
];

export const MOLE_REVEAL = {
  found: 'The loyalty was an act. This one has been briefing the other side the whole time.',
  hintFirst: 'One of yours just passed up a clean capture. Loyal people do not do that.',
};

// Keyed by [winner === 'you' ? 'you' : winner === 'rival' ? 'rival' : 'draw'][reason].
export const RESULT = {
  you: {
    checkmate: { title: 'The Chair Is Yours', line: 'You cornered Graves and the board had no one left to phone. The top floor changes hands tonight.' },
    no_confidence: { title: 'No Confidence', line: 'You took the regime apart hire by hire, until the board stopped pretending it still worked.' },
    deadline: { title: 'You Held the Room', line: 'The clock ran out with the room behind you. The succession goes your way, cleanly, on the record.' },
    stalemate: { title: 'Last One Standing', line: 'Nobody could move without losing. You were the one who could afford to wait.' },
  },
  rival: {
    checkmate: { title: 'Escorted Out', line: 'They boxed in your candidate. Your badge is already waiting at the front desk.' },
    no_confidence: { title: 'The Board Turned', line: 'You bled people faster than you could replace them. The old regime never had to break a sweat.' },
    deadline: { title: 'Out of Time', line: 'Time ran out and the room still trusted the incumbents more than it trusted you.' },
    stalemate: { title: 'Frozen Out', line: 'The board locked solid, and when it did the old guard held the stronger hand.' },
  },
  draw: {
    deadline: { title: 'A Hung Board', line: 'Neither side could land the blow. The fight is tabled and picked up again next quarter.' },
    stalemate: { title: 'Deadlock', line: 'No one could move. The succession is postponed and nobody puts the knives away.' },
  },
};

export const AUTOPSY_INTRO = 'The real board, now that it is safe to show you who was working for whom:';
