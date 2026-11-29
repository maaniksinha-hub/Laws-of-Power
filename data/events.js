// Event table. Each file under data/events/ exports an array of event definitions; add new files here.
// s.js is the fixed story spine (the structure decision). v1 to v4 are the repeatable and one-off scenes of office life.
// Consequence echoes (data/echoes.js) are merged in by event id.
import s from './events/s.js';
import v1 from './events/v1.js';
import v2 from './events/v2.js';
import v3 from './events/v3.js';
import v4 from './events/v4.js';
import { VIA } from './channels.js';
import { ECHOES } from './echoes.js';

export const EVENT_LIST = [...s, ...v1, ...v2, ...v3, ...v4].map(ev => ({ ...ev, via: ev.via || VIA[ev.id] || 'meeting', ...(ECHOES[ev.id] ? { echo: ECHOES[ev.id] } : {}) }));
export const EVENTS = Object.fromEntries(EVENT_LIST.map(ev => [ev.id, ev]));
