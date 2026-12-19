// All rendering and interaction for Power Play. The engine holds the truth; this file only draws it and sends actions.
import { newGame, applyMove, moves as annotatedMoves, investigate, exposeMole, sacrifice, playCard, MAX_TURNS, OTHER, pieceAt } from './engine.js';
import { aiTurn, chooseMove } from './ai.js';
import { LAWCARDS } from '../data/lawcards.js';
import { LAWS } from '../data/laws.js';
import { FACTIONS } from '../data/roster.js';
import { INTRO, DOSSIERS, TUTORIAL, MOLE_REVEAL, RESULT, AUTOPSY_INTRO } from '../data/flavor.js';
import { saveGame, loadGame, clearGame, hasGame } from './save.js';

const $ = id => document.getElementById(id);
const GLYPH = {
  you: { king: '♔', queen: '♕', rook: '♖', knight: '♘', pawn: '♙' },
  rival: { king: '♚', queen: '♛', rook: '♜', knight: '♞', pawn: '♟' },
};
const LAWBYN = Object.fromEntries(LAWS.map(l => [l.n, l]));

let S = null;            // game state
let sel = null;          // selected piece id
let mode = 'idle';       // 'idle' | 'sacrifice' | 'lawTarget'
let pendingCard = null;  // card id awaiting a target
let busy = false;        // true while the rival is thinking / animating
const pieceEls = new Map();

const reduce = () => document.documentElement.getAttribute('data-motion') === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches;
const delay = ms => new Promise(r => setTimeout(r, reduce() ? 0 : ms));

// ---------------- menu ----------------
export function showMenu() {
  for (const s of ['game', 'autopsy']) $(`screen-${s}`).hidden = true;
  $('screen-menu').hidden = false;
  $('menu-tagline').textContent = INTRO.tagline;
  $('menu-premise').innerHTML = INTRO.premise.map(p => `<p>${esc(p)}</p>`).join('');
  $('btn-continue').hidden = !hasGame();
}

// ---------------- start ----------------
export function startGame(seed) {
  S = newGame({ seed: seed ?? Math.random().toString(36).slice(2) });
  sel = null; mode = 'idle'; pendingCard = null; busy = false;
  pieceEls.clear();
  openGameScreen();
  buildBoard();
  render();
  banner('Your move', 'you');
  saveGame(S);
}
export function resumeGame() {
  const data = loadGame(); if (!data) return startGame();
  S = data; sel = null; mode = 'idle'; pendingCard = null; busy = false; pieceEls.clear();
  openGameScreen(); buildBoard(); render();
  if (S.status !== 'playing') showAutopsy();
}
function openGameScreen() {
  $('screen-menu').hidden = true; $('screen-autopsy').hidden = true; $('screen-game').hidden = false;
  $('hud-maxround').textContent = MAX_TURNS;
}

// ---------------- board scaffold ----------------
function buildBoard() {
  const board = $('board');
  board.innerHTML = '';
  const cells = document.createElement('div'); cells.className = 'cells';
  for (let r = 5; r >= 0; r--) for (let f = 0; f < 6; f++) {
    const c = document.createElement('div');
    c.className = 'cell' + ((f + r) % 2 ? ' dark' : '') + ((f === 2 || f === 3) && (r === 2 || r === 3) ? ' center' : '');
    c.dataset.f = f; c.dataset.r = r;
    c.addEventListener('click', () => onCell(f, r));
    cells.appendChild(c);
  }
  board.appendChild(cells);
  const layer = document.createElement('div'); layer.className = 'pieces'; layer.id = 'pieces-layer';
  board.appendChild(layer);
}

// ---------------- render ----------------
function render() {
  renderHud();
  renderPieces();
  renderHighlights();
  renderPanel();
  renderFeed();
}

function renderHud() {
  $('hud-round').textContent = S.turn;
  $('hud-capital').textContent = S.capital.you;
  $('support-you').style.width = (S.support.you / 2) + '%';
  $('support-rival').style.width = (S.support.rival / 2) + '%';
}

function renderPieces() {
  const layer = $('pieces-layer');
  const seen = new Set();
  for (const p of Object.values(S.pieces)) {
    if (!p.alive) continue;
    seen.add(p.id);
    let el = pieceEls.get(p.id);
    if (!el) {
      el = document.createElement('div');
      el.className = 'piece enter';
      el.innerHTML = `<div class="piece-inner"><span class="glyph"></span><span class="loyband"><i></i></span><span class="initials"></span></div>`;
      el.addEventListener('click', e => { e.stopPropagation(); onPieceClick(p.id); });
      layer.appendChild(el); pieceEls.set(p.id, el);
      setTimeout(() => el.classList.remove('enter'), 260);
    }
    el.style.setProperty('--f', p.file);
    el.style.setProperty('--r', p.rank);
    el.className = `piece ${p.side} ${p.type}`
      + (p.id === sel ? ' selected' : '')
      + (p.loyalty < 45 ? ' lowloy' : '')
      + (p.side === 'you' && S.known.you.moleFound && S.mole.you === p.id ? ' moleknown' : '');
    el.querySelector('.glyph').textContent = GLYPH[p.side][p.type];
    el.querySelector('.loyband i').style.width = Math.max(4, p.loyalty) + '%';
    el.querySelector('.loyband').style.display = p.side === 'you' ? '' : 'none';
    // Names live in the dossier panel, not on the board, so the pieces stay clean and legible.
    el.querySelector('.initials').textContent = '';
  }
  // remove captured pieces with a fall animation
  for (const [id, el] of pieceEls) {
    if (!seen.has(id)) {
      el.classList.add('falling');
      pieceEls.delete(id);
      setTimeout(() => el.remove(), reduce() ? 0 : 420);
    }
  }
}

function clearCellMarks() {
  document.querySelectorAll('.cell').forEach(c => c.classList.remove('move', 'capture', 'risky', 'sacchoice', 'selectable'));
}

function renderHighlights() {
  clearCellMarks();
  const yourTurn = S.toMove === 'you' && S.status === 'playing' && !busy;
  // mark your pieces as pickable
  for (const el of pieceEls.values()) el.classList.remove('selectable');
  if (!yourTurn) return;
  for (const p of Object.values(S.pieces)) if (p.alive && p.side === 'you') pieceEls.get(p.id)?.classList.add('selectable');

  if (mode === 'sacrifice' && sel) {
    for (const t of adjacentEnemies(sel)) cellEl(t.file, t.rank)?.classList.add('sacchoice');
    return;
  }
  if (mode === 'lawTarget' && pendingCard === 'law33') {
    for (const p of Object.values(S.pieces)) if (p.alive && p.side === 'rival') cellEl(p.file, p.rank)?.classList.add('sacchoice');
    return;
  }
  if (sel) {
    for (const m of movesFor(sel)) {
      const c = cellEl(m.file, m.rank); if (!c) continue;
      c.classList.add('selectable', m.capture ? 'capture' : 'move');
      if (m.capture && m.risky) c.classList.add('risky');
    }
  }
}

// ---------------- panel ----------------
function renderPanel() {
  const dossier = $('panel-dossier');
  const p = sel ? S.pieces[sel] : null;
  if (!p) {
    dossier.innerHTML = `<p class="panel-hint">${S.toMove === 'you' ? 'Select one of your pieces to begin.' : 'The incumbents are deciding…'}</p>`;
  } else {
    const d = DOSSIERS[p.id] || {};
    const investigated = S.known.you.investigated[p.id];
    dossier.innerHTML = `
      <div class="dossier-name">${esc(p.name)} <span style="color:var(--muted);font-size:13px">${GLYPH[p.side][p.type]}</span></div>
      <div class="dossier-role">${esc(p.role)}</div>
      ${d.trait ? `<div class="dossier-trait">${esc(d.trait)}</div>` : ''}
      ${d.bio ? `<div class="dossier-bio">${esc(d.bio)}</div>` : ''}
      <div class="dossier-meta">
        ${p.side === 'you' ? `<span>Loyalty <b>${p.loyalty}</b></span>` : ''}
        ${investigated ? `<span>${S.mole.you === p.id ? '<b style="color:var(--red)">Confirmed mole</b>' : 'Vetted clean'}</span>` : ''}
      </div>`;
  }
  renderPlays();
}

function renderPlays() {
  const box = $('panel-plays');
  const yourTurn = S.toMove === 'you' && S.status === 'playing' && !busy;
  if (!yourTurn) { box.innerHTML = '<span class="plays-empty">Wait for your move.</span>'; return; }
  const btns = [];
  const p = sel ? S.pieces[sel] : null;
  if (p && p.side === 'you') {
    if (!S.known.you.investigated[p.id]) btns.push(play('investigate', `Investigate ${shortName(p.name)}`, 1));
    if (adjacentEnemies(p.id).length) btns.push(play('sacrifice', `Sacrifice ${shortName(p.name)}`, 0, mode === 'sacrifice'));
  }
  if (S.known.you.moleFound && S.pieces[S.mole.you]?.alive) btns.push(play('expose', 'Expose the mole', 0));
  for (const cid of S.hand.you) {
    const card = LAWCARDS[cid];
    btns.push(`<button class="play law" data-card="${cid}" ${card.cost > S.capital.you ? 'disabled' : ''} title="${esc(card.blurb)}">Law ${card.law}: ${esc(card.title)} ${card.cost ? `<span class="cost">${card.cost}◆</span>` : ''}</button>`);
  }
  box.innerHTML = btns.length ? btns.join('') : '<span class="plays-empty">Select a piece, or play a law.</span>';
  box.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => onPlay(b.dataset.play)));
  box.querySelectorAll('[data-card]').forEach(b => b.addEventListener('click', () => onCard(b.dataset.card)));
}
function play(id, label, cost, active) {
  return `<button class="play${active ? ' law' : ''}" data-play="${id}">${esc(label)} ${cost ? `<span class="cost">${cost}◆</span>` : ''}</button>`;
}

function renderFeed() {
  const feed = $('panel-feed');
  feed.innerHTML = S.log.slice(-14).reverse().map(l => `<div class="feed-line ${l.kind}">${esc(l.text)}</div>`).join('');
}

// ---------------- interaction ----------------
function onPieceClick(id) {
  if (busy || S.status !== 'playing' || S.toMove !== 'you') return;
  const p = S.pieces[id];
  if (mode === 'sacrifice' && sel && p.side === 'rival') return doSacrifice(sel, id);
  if (mode === 'lawTarget' && pendingCard === 'law33' && p.side === 'rival') return doCardTarget(id);
  if (p.side === 'you') { sel = id; mode = 'idle'; renderHighlights(); renderPanel(); renderPiecesSelection(); }
}
function renderPiecesSelection() { for (const [id, el] of pieceEls) el.classList.toggle('selected', id === sel); }

function onCell(f, r) {
  if (busy || S.status !== 'playing' || S.toMove !== 'you') return;
  const target = pieceAt(S, f, r);
  if (mode === 'sacrifice' && sel && target && target.side === 'rival') return doSacrifice(sel, target.id);
  if (mode === 'lawTarget' && pendingCard === 'law33' && target && target.side === 'rival') return doCardTarget(target.id);
  if (!sel) { if (target && target.side === 'you') onPieceClick(target.id); return; }
  const m = movesFor(sel).find(x => x.file === f && x.rank === r);
  if (m) return doMove(m);
  if (target && target.side === 'you') onPieceClick(target.id);
}

async function doMove(m) {
  const piece = S.pieces[m.pieceId];
  let compel = false;
  if (m.needsCompel) {
    if (S.capital.you < 1) return toast(`${shortName(piece.name)} won't risk it, and you have no capital to force the issue.`);
    const why = m.moleHesitate
      ? `${shortName(piece.name)} hesitates on this capture. Loyal pieces don't do that. Force it?`
      : `${shortName(piece.name)} is reluctant to trade here. Force it?`;
    const ok = await confirm(why, 'Force it (1◆)');
    if (!ok) return;
    compel = true;
  }
  const res = applyMove(S, m, { compel });
  if (!res.ok) return toast('That move did not hold.');
  sel = null; mode = 'idle';
  await playEvents(res.events);
  afterAction();
}

async function onPlay(kind) {
  if (kind === 'investigate') {
    const r = investigate(S, sel);
    if (!r.ok) return toast(r.reason === 'no_capital' ? 'Not enough capital.' : 'Cannot investigate that.');
    toast(r.isMole ? MOLE_REVEAL.found : `${shortName(S.pieces[sel].name)} looks clean, as far as you can tell.`);
    render(); saveGame(S); return;
  }
  if (kind === 'sacrifice') { mode = mode === 'sacrifice' ? 'idle' : 'sacrifice'; renderHighlights(); renderPlays(); return; }
  if (kind === 'expose') {
    const r = exposeMole(S);
    if (!r.ok) return toast('No mole to expose.');
    toast('The leak is closed. The building is quieter.');
    await playEvents(r.events); afterAction(); return;
  }
}
async function doSacrifice(pieceId, targetId) {
  const r = sacrifice(S, pieceId, targetId);
  if (!r.ok) return toast('That sacrifice is not possible.');
  sel = null; mode = 'idle';
  await playEvents(r.events); afterAction();
}

function onCard(cid) {
  const card = LAWCARDS[cid];
  if (card.cost > S.capital.you) return toast('Not enough capital.');
  if (cid === 'law33') { pendingCard = 'law33'; mode = 'lawTarget'; toast('Choose a rival piece to press.'); renderHighlights(); return; }
  const r = playCard(S, cid);
  if (!r.ok) return toast(cardError(r.reason));
  toast(`Law ${card.law}: ${card.title}.`);
  mode = 'idle'; render(); saveGame(S);
  if (cid === 'law35') toast('You have the floor again. Make it count.');
}
function doCardTarget(targetId) {
  const r = playCard(S, 'law33', { targetId });
  if (!r.ok) { pendingCard = null; mode = 'idle'; return toast(cardError(r.reason)); }
  toast(`You pressed ${shortName(S.pieces[targetId].name)} where it hurts.`);
  pendingCard = null; mode = 'idle'; render(); saveGame(S);
}
function cardError(reason) { return reason === 'no_capital' ? 'Not enough capital.' : reason === 'bad_target' ? 'Pick a rival piece.' : reason === 'none_fallen' ? 'No fallen ally to bring back.' : reason === 'no_room' ? 'No room on your back rank.' : 'That play did not land.'; }

// After any of your actions: save, re-render, and if it's now the rival's turn, let them move.
async function afterAction() {
  render(); saveGame(S);
  if (S.status !== 'playing') return endFlow();
  if (S.toMove === 'rival') await rivalTurn();
}

async function rivalTurn() {
  busy = true; renderHighlights(); renderPlays();
  banner('Their move', 'rival');
  await delay(650);
  const res = aiTurn(S);
  await playEvents(res.events);
  busy = false;
  render(); saveGame(S);
  if (S.status !== 'playing') return endFlow();
  banner('Your move', 'you');
}

// Play a batch of engine events as little animations / toasts.
async function playEvents(events) {
  for (const ev of events || []) {
    if (ev.kind === 'compel') { pieceEls.get(ev.pieceId)?.classList.add('compelled'); setTimeout(() => pieceEls.get(ev.pieceId)?.classList.remove('compelled'), 240); }
    if (ev.kind === 'capture' || ev.kind === 'sacrifice' || ev.kind === 'expose' || ev.kind === 'promote') { renderPieces(); await delay(260); }
    if (ev.kind === 'check') { const b = $('board'); b.classList.add('checked'); setTimeout(() => b.classList.remove('checked'), 2400); toast(ev.side === 'you' ? 'Your candidate is under threat.' : 'You have the rival CEO under threat.'); }
  }
  renderPieces();
}

function endFlow() { render(); setTimeout(showAutopsy, 700); }

// ---------------- banners / toast / confirm ----------------
function banner(text, side) {
  const b = $('turn-banner'); b.className = `turn-banner ${side}`; b.innerHTML = `<span>${esc(text)}</span>`;
  void b.offsetWidth; b.classList.add('show');
}
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3200); }
function confirm(text, okLabel) {
  return new Promise(resolve => {
    const dlg = $('dlg');
    $('dlg-title').textContent = 'Decision';
    $('dlg-body').innerHTML = `<p style="font-size:15px;line-height:1.5;color:var(--ivory-dim)">${esc(text)}</p>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px">
        <button class="btn btn-ghost" id="c-no">Hold off</button><button class="btn btn-gold" id="c-yes">${esc(okLabel)}</button></div>`;
    dlg.showModal();
    const done = v => { dlg.close(); resolve(v); };
    $('c-yes').onclick = () => done(true); $('c-no').onclick = () => done(false);
    dlg.addEventListener('close', () => resolve(false), { once: true });
  });
}

// ---------------- autopsy ----------------
export function showAutopsy() {
  $('screen-game').hidden = true; $('screen-autopsy').hidden = false;
  const winner = S.winner; const kind = winner === 'you' ? 'win' : winner === 'rival' ? 'lose' : 'draw';
  const bucket = winner === 'you' ? RESULT.you : winner === 'rival' ? RESULT.rival : RESULT.draw;
  const res = (bucket && bucket[S.winReason]) || { title: 'The Board Settles', line: 'The succession is decided.' };
  const card = p => `<div class="reveal-card ${!p.alive ? 'fallen' : ''} ${S.mole[p.side] === p.id ? 'mole' : ''}">
    <div class="nm">${esc(p.name)}</div><div class="ro">${esc(p.role)}</div>
    ${S.mole[p.side] === p.id ? `<span class="tag">Mole for the ${p.side === 'you' ? 'incumbents' : 'challengers'}</span>` : ''}
    ${!p.alive ? '<span class="tag" style="color:var(--muted)">Fell from power</span>' : ''}</div>`;
  const yours = Object.values(S.pieces).filter(p => p.side === 'you');
  const theirs = Object.values(S.pieces).filter(p => p.side === 'rival');
  const timeline = S.log.filter(l => ['capture', 'sacrifice', 'expose', 'promote', 'law', 'intel', 'end'].includes(l.kind)).slice(-12);
  $('autopsy-inner').innerHTML = `
    <h1 class="${kind}">${esc(res.title)}</h1>
    <p class="verdict">${esc(res.line)}</p>
    <section class="autopsy-sec"><h2>${esc(AUTOPSY_INTRO)}</h2>
      <h3 style="color:var(--you);font-size:13px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Your side</h3>
      <div class="reveal-grid">${yours.map(card).join('')}</div>
      <h3 style="color:var(--rival);font-size:13px;letter-spacing:.1em;text-transform:uppercase;margin:16px 0 8px">The incumbents</h3>
      <div class="reveal-grid">${theirs.map(card).join('')}</div></section>
    <section class="autopsy-sec"><h2>How it played out</h2>
      <div class="timeline">${timeline.map(l => `<div class="t">${esc(l.text)}</div>`).join('') || '<div class="t">A quiet, careful game.</div>'}</div></section>
    <div class="autopsy-actions"><button class="btn btn-gold" id="au-new">Play again</button><button class="btn btn-ghost" id="au-menu">Main menu</button></div>`;
  clearGame();
  $('au-new').onclick = () => startGame();
  $('au-menu').onclick = () => showMenu();
}

// ---------------- codex / how to ----------------
export function openCodex() {
  $('dlg-title').textContent = 'The 48 Laws';
  const cardLaw = new Set(Object.values(LAWCARDS).map(c => c.law));
  $('dlg-body').innerHTML = LAWS.map(l => `<div class="codex-law"><span class="n">LAW ${l.n}</span><h3>${esc(l.title)}</h3><p>${esc(l.plain || l.principle)}</p>${cardLaw.has(l.n) ? `<div class="playable">Playable in this game.</div>` : ''}</div>`).join('');
  $('dlg').showModal();
}
export function openHowTo() {
  $('dlg-title').textContent = 'How to play';
  $('dlg-body').innerHTML = `<ol class="howto">${TUTORIAL.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
  $('dlg').showModal();
}

// ---------------- helpers ----------------
function movesFor(id) { return annotatedMoves(S, 'you').filter(m => m.pieceId === id); }
function adjacentEnemies(id) {
  const p = S.pieces[id]; if (!p || p.type === 'king') return [];
  return Object.values(S.pieces).filter(t => t.alive && t.side !== p.side && t.type !== 'king' && Math.abs(t.file - p.file) <= 1 && Math.abs(t.rank - p.rank) <= 1);
}
const cellEl = (f, r) => document.querySelector(`.cell[data-f="${f}"][data-r="${r}"]`);
const shortName = n => (n || '').split(' ')[0];
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// Debug/test hook (no gameplay effect): lets the smoke test read state and jump to the end.
export const _debug = {
  state: () => S,
  forceEnd: (winner = 'you', reason = 'checkmate') => { S.status = 'over'; S.winner = winner; S.winReason = reason; showAutopsy(); },
  autoplay: (plies = 40) => {
    for (let i = 0; i < plies && S.status === 'playing'; i++) {
      if (S.toMove === 'rival') { aiTurn(S); continue; }
      const m = chooseMove(S, 'you'); if (!m) break;
      let r = applyMove(S, m, { compel: m.needsCompel && S.capital.you >= 1 });
      if (!r.ok) { const safe = annotatedMoves(S, 'you').filter(x => !x.needsCompel); if (!safe.length) break; applyMove(S, safe[0], {}); }
    }
    render();
    return { status: S.status, winner: S.winner, reason: S.winReason };
  },
};
