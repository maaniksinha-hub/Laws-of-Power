// Save and restore a full game. State is plain JSON now (the rng is just an integer), so this is a clean round-trip.
const KEY = 'powerplay.save';
export function saveGame(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
export function loadGame() { try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch { return null; } }
export function clearGame() { try { localStorage.removeItem(KEY); } catch {} }
export function hasGame() { try { return !!localStorage.getItem(KEY); } catch { return false; } }
