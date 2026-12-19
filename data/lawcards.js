// Playable "law plays": a small hand drawn from the 48 Laws. Each is one real law turned into a board effect.
// apply(state, side, params) mutates state and may return { ok:false, reason } to refuse. The engine pays the cost
// and discards the card only on success. Keep effects deterministic. Full law text lives in data/laws.js / the codex.

const majors = (s, side) => Object.values(s.pieces).filter(p => p.alive && p.side === side && p.type !== 'pawn');
const backRank = side => (side === 'you' ? 0 : 5);

export const LAWCARDS = {
  law6: {
    law: 6, title: 'Court Attention', cost: 1,
    blurb: 'Rally the room. Every senior piece you own gains loyalty.',
    apply(s, side) { for (const p of majors(s, side)) p.loyalty = Math.min(100, p.loyalty + 8); },
  },
  law15: {
    law: 15, title: 'Crush Your Enemy', cost: 1,
    blurb: 'Finish them. Every fallen rival loses the favour they were saving.',
    apply(s, side) { const foe = side === 'you' ? 'rival' : 'you'; for (const f of s.fallen) if (f.side === foe) f.whisperUsed = true; },
  },
  law23: {
    law: 23, title: 'Concentrate Your Forces', cost: 1,
    blurb: 'Pull your resources into one push. Gain capital.',
    apply(s, side) { s.capital[side] = Math.min(8, s.capital[side] + 2); },
  },
  law33: {
    law: 33, title: 'Find the Weak Point', cost: 1,
    blurb: 'Press a rival where it hurts. One enemy piece loses loyalty.',
    apply(s, side, { targetId } = {}) {
      const t = s.pieces[targetId];
      if (!t || !t.alive || t.side === side) return { ok: false, reason: 'bad_target' };
      t.loyalty = Math.max(0, t.loyalty - 20);
    },
  },
  law28: {
    law: 28, title: 'Enter With Boldness', cost: 1,
    blurb: 'No hesitation this turn. Your pieces take risky captures without a push.',
    apply(s, side) { s.flags.bold = { side, turn: s.turn }; },
  },
  law35: {
    law: 35, title: 'Master Your Timing', cost: 2,
    blurb: 'Act twice. Your next move does not end your turn.',
    apply(s, side) { s.flags.extraMove = side; },
  },
  law3: {
    law: 3, title: 'Conceal Your Intentions', cost: 1,
    blurb: 'Quietly map your own camp. The mole in your ranks is revealed.',
    apply(s, side) { s.known[side].moleFound = true; s.known[side].investigated[s.mole[side]] = true; },
  },
  law11: {
    law: 11, title: 'Keep People Dependent', cost: 1,
    blurb: 'Bring a fallen ally back as an associate on your back rank.',
    apply(s, side) {
      const fallen = s.fallen.find(f => f.side === side && s.pieces[f.id] && !s.pieces[f.id].alive);
      if (!fallen) return { ok: false, reason: 'none_fallen' };
      const r = backRank(side);
      let file = -1;
      for (let f = 0; f < 6; f++) if (!Object.values(s.pieces).some(p => p.alive && p.file === f && p.rank === r)) { file = f; break; }
      if (file < 0) return { ok: false, reason: 'no_room' };
      const p = s.pieces[fallen.id];
      p.alive = true; p.type = 'pawn'; p.file = file; p.rank = r; p.loyalty = 55;
    },
  },
};
