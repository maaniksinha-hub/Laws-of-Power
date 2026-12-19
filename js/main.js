// Boot: wire the menu and global controls, then show the menu.
import { showMenu, startGame, resumeGame, openCodex, openHowTo } from './ui.js';

const $ = id => document.getElementById(id);
$('btn-new').addEventListener('click', () => startGame());
$('btn-continue').addEventListener('click', () => resumeGame());
$('btn-howto').addEventListener('click', openHowTo);
$('btn-codex').addEventListener('click', openCodex);
$('btn-codex-game').addEventListener('click', openCodex);
$('btn-menu-game').addEventListener('click', showMenu);
$('dlg-close').addEventListener('click', () => $('dlg').close());
$('dlg').addEventListener('click', e => { if (e.target === $('dlg')) $('dlg').close(); });

showMenu();
import * as UI from './ui.js';
window.__pp = UI;
