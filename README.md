# THE 48 LAWS: POWER PLAY

> One organisation. Eight careers. Every move has a cost.

A living-chess game of corporate power. You command **The Challengers** against an AI regime, **The Incumbents**,
on a 6×6 board where the pieces are executives, not tokens. It is the fourth game in the *48 Laws of Power* family
(the others are swipe games); this one is a turn-based strategy board, published under `/powerplay/`.

## The idea
Chess, but the pieces have loyalty and their own agenda — like Wizard's Chess in a modern boardroom.

- **Capture is a fall from power, not a death.** A removed executive leaves the board but is remembered.
- **Loyalty gates the risky moves.** A shaky piece balks at a bad trade unless you spend **capital** to force it.
- **One of your pieces is a mole.** It will hesitate on a clean capture even when it looks loyal — that is your tell.
  Investigate to confirm it, then expose it.
- **Sacrifice** a piece to take an enemy down with it. A loyal piece goes willingly; a reluctant one goes badly.
- **Law cards** turn eight of the 48 Laws into plays (bold captures, an extra move, rallying the room, and so on).

## Win the board by
- **The Crown** — corner the rival CEO (checkmate).
- **No confidence** — break the regime's board support by taking it apart.
- **The deadline** — lead on confidence when the succession is called (round 24).

At the end, a **political autopsy** reveals the real board: who the moles were, who fell, and how it played out.

## Run it
```bash
npm start          # http://localhost:8080  (PORT=3000 npm start to change)
npm test           # engine + rules unit tests (node:test)
```
Vanilla HTML/CSS/JS (ES modules). No backend, no build step, no API keys. All art is CSS/SVG and system/serif type.

## Layout
- `js/rules.js` — pure chess rules for the 6×6 board (movement, check, checkmate, stalemate).
- `js/engine.js` — the political layer: capital, loyalty, the mole, capture-as-fall, sacrifice, support, win detection.
- `js/ai.js` — the deterministic opponent (heuristic move search; never reads hidden state).
- `js/ui.js`, `js/main.js`, `js/save.js` — rendering, interaction, save/restore.
- `data/roster.js`, `data/flavor.js`, `data/lawcards.js`, `data/laws.js` — the cast, the prose, the playable laws, the codex.
- `tests/engine.test.js` — rules, the mole, support, law cards, and 100 self-play games that must all terminate.

Every name and company in the game is invented.
