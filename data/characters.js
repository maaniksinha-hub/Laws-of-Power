// Cast, relationship seeds and secrets. All hidden information lives here as data.
// `variants` are rolled at the start of every run, so the same face can be a schemer in one run and an honest colleague in the next.
// Character ids are kept from earlier editions (the engine and tests use them); only the people changed.
// Northbridge Securities is a made-up firm. Every name here is invented.

export const CHARACTERS = {
  vask: {
    name: 'Rohan Mehta', short: 'Rohan', role: 'Head of Product (your manager)', archetype: 'The New Boss With a Plan',
    bio: 'He joined as Head of Product and now you report to him. Friendly, fast and hard to read. He asks good questions and keeps his own answers.',
    publicGoal: 'Ship the roadmap and make Design scale.',
    look: { face: 'round', hue: 215, skin: 3, hair: '#1c1917', style: 'short', outfit: '#243447', glasses: true },
    start: { trust: 50, fear: 0, resent: 0, ambition: 65, obligation: 0, suspicion: 0 },
    mask: 'Warm',
    variants: [
      { id: 'parallel', weight: 30, hidden: 'Rohan wants a second strong design leader to sit next to you, with both reporting to him. He thinks two big names are safer than one.' },
      { id: 'shared', weight: 20, hidden: 'Rohan plans two independent design leaders with separate domains. The new hire gets Trading and Core Banking. He has not decided if that is for a year or for good.' },
      { id: 'above', weight: 30, hidden: 'Rohan is working on a Head of Design role that sits above you. The new senior hire is the first step, and you are one of several leaders in his plan.' },
      { id: 'owns', weight: 20, hidden: 'Rohan wants Design to work inside Product. Domain leaders would report straight to him, and nobody would own Design as a whole.' },
    ],
  },
  varen: {
    name: 'Vikram Sethi', short: 'Vikram', role: 'Incoming Senior Design Leader (Trading)', archetype: 'The Strong Newcomer',
    bio: 'Six years in trading products, hired from Rohan\'s old firm. He is good, he knows it, and he was promised a lot.',
    publicGoal: 'Own Trading and Core Banking design and build a team.',
    look: { face: 'square', hue: 195, skin: 3, hair: '#231d1a', style: 'crop', outfit: '#2e5266', beard: true },
    start: { trust: 45, fear: 0, resent: 0, ambition: 70, obligation: 0, suspicion: 5 },
    variants: [
      { id: 'partner', weight: 55, hidden: 'Vikram wants a strong partner, not a rival. If you treat him as an equal, he will back one Design charter and keep Trading craft in line with it.' },
      { id: 'climber', weight: 45, hidden: 'Vikram was told he could build his own team and report to Rohan. If you let it happen, he will take Trading and Core Banking and never look back.' },
    ],
  },
  aldric: {
    name: 'Sameer Kulkarni', short: 'Sameer', role: 'Chief Business Officer (your old manager)', archetype: 'The Candid Mentor',
    bio: 'He managed you before Rohan arrived. He rates you, and he tells you the truth even when it stings.',
    publicGoal: 'Grow strong leaders for the business.',
    look: { face: 'round', hue: 30, skin: 2, hair: '#cfcac2', style: 'short', outfit: '#3a3f4b', glasses: true },
    start: { trust: 62, fear: 0, resent: 0, ambition: 10, obligation: 0, suspicion: 0 },
    variants: [
      { id: 'candid', weight: 100, hidden: 'Sameer believes you can grow into the top Design job. He will not say it unless you show him business results, not just good design.' },
    ],
  },
  kovane: {
    name: 'Meera Iyer', short: 'Meera', role: 'Design Lead, Trading Products', archetype: 'The Loyal Craft Lead',
    bio: 'Your strongest lead. She has carried Trading design for two years and fears the newcomer will walk off with it.',
    publicGoal: 'Keep Trading design excellent and her team recognised.',
    look: { face: 'round', hue: 160, skin: 5, hair: '#15100e', style: 'bun', outfit: '#3aa59a', glasses: true },
    start: { trust: 62, fear: 5, resent: 0, ambition: 45, obligation: 0, suspicion: 0 },
    canDefect: true,
    variants: [
      { id: 'steady', weight: 60, hidden: 'Meera will give you everything if she feels respected. If you ignore her, she turns fast.' },
      { id: 'wavering', weight: 40, hidden: 'Other people have already talked to Meera. She will follow whoever promises her team a safe future.' },
    ],
  },
  dorne: {
    name: 'Karan Bhatia', short: 'Karan', role: 'Design Lead, Growth and Global Investing', archetype: 'The Charming Climber',
    bio: 'Everyone likes Karan. His work is fast and bold, his reviews are friendly, and he is always standing next to the winner.',
    publicGoal: 'Grow his domain and make the numbers move.',
    look: { face: 'square', hue: 350, skin: 2, hair: '#8a3b2a', style: 'curly', outfit: '#f08ca0', shades: true },
    start: { trust: 45, fear: 0, resent: 8, ambition: 75, obligation: 0, suspicion: 5 },
    mask: 'Warm',
    variants: [
      { id: 'opportunist', weight: 55, hidden: 'Karan backs whoever looks like the winner this month. He has already tested the water with Rohan.' },
      { id: 'loyalist', weight: 45, hidden: 'Karan is ambitious, but he truly believes in one strong Design team. He will back you if you show him a real path for his domain.' },
    ],
  },
  ysolde: {
    name: 'Dhruv Nair', short: 'Dhruv', role: 'Design Ops Lead', archetype: 'The Person Who Knows Everything',
    bio: 'He sees every calendar, every budget line and every unhappy face. He trades in what he knows.',
    publicGoal: 'Keep the tools and the calendar running.',
    look: { face: 'long', hue: 180, skin: 4, hair: '#1c1514', style: 'part', outfit: '#e8b923', headset: true },
    start: { trust: 50, fear: 5, resent: 0, ambition: 50, obligation: 0, suspicion: 0 },
    mask: 'Neutral',
    variants: [
      { id: 'neutral', weight: 50, hidden: 'Dhruv shares news with everyone equally. He is loyal only to his own safety and his notes.' },
      { id: 'kept', weight: 50, hidden: 'Dhruv has a regular coffee with Rohan\'s office, and his best tips always lean the same way.' },
    ],
  },
  anselm: {
    name: 'Neha Kapoor', short: 'Neha', role: 'HR Business Partner', archetype: 'The Careful Process Keeper',
    bio: 'Calm, kind and hard to rush. She keeps every conversation about structure and hiring very quiet.',
    publicGoal: 'Fair hiring, fair pay and a clean process.',
    look: { face: 'round', hue: 40, skin: 1, hair: '#6b4a2e', style: 'bob', outfit: '#8d7fd6', glasses: true },
    start: { trust: 55, fear: 0, resent: 0, ambition: 25, obligation: 0, suspicion: 0 },
    canDefect: true,
    variants: [
      { id: 'fair', weight: 60, hidden: 'Neha means every word about a fair process. She will tell you what the rules allow, but never what Rohan said.' },
      { id: 'rohans_ear', weight: 40, hidden: 'Neha reports each of your HR questions back to Rohan. She does it in good faith, and it is not a good sign for you.' },
    ],
  },
  quill: {
    name: 'Tara Joshi', short: 'Tara', role: 'Chief of Staff, Product', archetype: 'The Gatekeeper',
    bio: 'She runs Rohan\'s calendar and his agenda. Getting time with him means getting time with her first.',
    publicGoal: 'Keep Rohan\'s week and the Product agenda on track.',
    look: { face: 'square', hue: 230, skin: 2, hair: '#1b1a1c', style: 'crop', outfit: '#6d7785', glasses: true, badge: true },
    start: { trust: 50, fear: 5, resent: 0, ambition: 45, obligation: 0, suspicion: 0 },
    mask: 'Correct',
    canDefect: true,
    variants: [
      { id: 'gatekeeper', weight: 55, hidden: 'Tara decides which of your asks reach Rohan. A short delay is her favourite way to say no.' },
      { id: 'friendly', weight: 45, hidden: 'Tara thinks Design is treated unfairly in planning. She will quietly find you a slot when it matters.' },
    ],
  },
  rask: {
    name: 'Arjun Das', short: 'Arjun', role: 'Design Lead, Wealth', archetype: 'The Peer Who Follows Winners',
    bio: 'Friendly with everyone, close to no one. He runs Wealth design well and goes where the wind goes.',
    publicGoal: 'Grow Wealth design and stay on good terms with all.',
    look: { face: 'round', hue: 200, skin: 3, hair: '#3a2a20', style: 'short', outfit: '#2f8fd0', headset: true },
    start: { trust: 48, fear: 0, resent: 0, ambition: 60, obligation: 0, suspicion: 0 },
    mask: 'Loyal',
    canDefect: true,
    variants: [
      { id: 'opportunist', weight: 100, hidden: 'Arjun follows power the way a weathervane follows wind. His loyalty is real, until it is not handy.' },
    ],
  },
  sabel: {
    name: 'Isha Malhotra', short: 'Isha', role: 'Executive Search Partner', archetype: 'The Recruiter With Options',
    bio: 'She places design heads at big firms. She calls when you are doing well, and when you are not.',
    publicGoal: 'Find the right leader for the right company.',
    look: { face: 'long', hue: 20, skin: 6, hair: '#17110f', style: 'part', outfit: '#7a2e3b', glasses: true },
    start: { trust: 45, fear: 0, resent: 0, ambition: 65, obligation: 0, suspicion: 0 },
    mask: 'Charming',
    canDefect: true,
    variants: [
      { id: 'honest', weight: 55, hidden: 'Isha has a real role for you and will tell you the truth about it, including the weak points.' },
      { id: 'collector', weight: 45, hidden: 'Isha also calls your leads. She collects names for her list and tells each person the same story.' },
    ],
  },
  isaura: {
    name: 'The Silent Sponsor', short: 'Silent Sponsor', role: 'A senior executive', archetype: 'The Hidden Kingmaker',
    bio: 'A calendar invite with no subject, a quiet coffee, and a voice that is used to being obeyed.',
    publicGoal: 'None known.',
    look: { face: 'long', hue: 260, skin: 2, hair: '#c9ccd3', style: 'bob', outfit: '#16181d', shades: true },
    realName: 'Nandini Rao',
    realRole: 'Managing Director',
    start: { trust: 30, fear: 5, resent: 0, ambition: 85, obligation: 0, suspicion: 0 },
    variants: [
      { id: 'kingmaker', weight: 100, hidden: 'She backs people who bring business results. She wants one Design owner who can speak for customers in the board room. She will ask for a favour in return.' },
    ],
  },
  aubry: {
    name: 'Zoya Ali', short: 'Zoya', role: 'Head of Design Research', archetype: 'The Honest Researcher',
    bio: 'She reads every test result and tells the plain truth. Almost nobody asks.',
    publicGoal: 'Keep the research honest.',
    look: { face: 'square', hue: 170, skin: 5, hair: '#2a1b18', style: 'curly', outfit: '#47535f', glasses: true },
    start: { trust: 55, fear: 0, resent: 0, ambition: 15, obligation: 0, suspicion: 0 },
    canDefect: true,
    variants: [
      { id: 'honourable', weight: 100, hidden: 'Zoya wants honest data in every decision. She will help anyone who uses the numbers fairly.' },
    ],
  },
  crowd: {
    name: 'Colleague', short: 'Colleague', role: 'Person at Northbridge', archetype: 'The Organisation',
    bio: 'Designers, PMs, engineers and analysts. The company as it really is.',
    publicGoal: '-',
    generic: true,
    look: { face: 'round', hue: 200, skin: 3, hair: '#3a2e28', style: 'short', outfit: '#5b6f8a' },
    start: { trust: 50, fear: 0, resent: 0, ambition: 0, obligation: 0, suspicion: 0 },
    variants: [{ id: 'plain', weight: 100, hidden: '' }],
  },
};

// [a, b, values, public]. `public` relations are visible in the dossier from the start.
export const RELATIONS = [
  ['vask', 'varen', { trust: 55, benefit: 45 }, true],
  ['vask', 'quill', { trust: 60, benefit: 30 }, true],
  ['vask', 'anselm', { benefit: 20, trust: 25 }, false],
  ['vask', 'aldric', { trust: 30, rivalry: 20 }, true],
  ['varen', 'kovane', { rivalry: 45, suspicion: 20 }, true],
  ['varen', 'dorne', { trust: 20 }, false],
  ['kovane', 'aldric', { trust: 40 }, false],
  ['kovane', 'rask', { trust: 30 }, true],
  ['dorne', 'rask', { trust: 35 }, true],
  ['dorne', 'vask', { benefit: 35 }, false],
  ['ysolde', 'quill', { benefit: 50 }, false],
  ['ysolde', 'anselm', { benefit: 25 }, false],
  ['isaura', 'aldric', { trust: 60 }, true],
  ['aubry', 'aldric', { trust: 55 }, false],
  ['sabel', 'dorne', { benefit: 20 }, false],
];

// Secrets the player can learn, and (optionally) expose. Agendas are generated from character variants (id `agenda_<char>`).
// onExpose runs when a secret is made public with evidence; onBackfire when it is made public without it.
export const SECRETS = {
  hr_role_band: {
    title: 'The Role Rohan Asked HR About', about: ['vask', 'anselm'],
    text: 'Rohan asked HR to price a second senior Design role, and to check what a Head of Design band would look like. Nothing is signed yet.',
  },
  newcomer_offer: {
    title: "Vikram's Offer Letter", about: ['vask', 'varen'],
    text: 'Vikram\'s offer says he reports to Rohan and owns Trading and Core Banking design, with room to hire his own team.',
    needsEvidence: true,
    onExpose: { m: { rep: 3, auth: 3 }, chars: { vask: { resent: 15, suspicion: 12 }, varen: { fear: 10 } }, flags: ['offer_exposed'] },
    onBackfire: { m: { rep: -6, auth: -5 }, chars: { vask: { resent: 20 }, varen: { resent: 15 } } },
  },
  calendar_leak: {
    title: 'The Calendar Leak', about: ['quill', 'ysolde'],
    text: 'Dhruv shares your meeting calendar with Tara, and Tara shares what she hears about Design with Rohan.',
  },
  ledger_page: {
    title: "Dhruv's Notes", about: ['ysolde'],
    text: 'Dhruv keeps a list of every favour you asked, every promise you made and every person you leaned on.',
  },
  veiled_hand_identity: {
    title: 'The Silent Sponsor Found', about: ['isaura'],
    text: 'The Silent Sponsor is Nandini Rao, Managing Director. She backs one Design owner who brings business results, and she will want a favour back.',
  },
};

export function agendaSecretId(charId) { return `agenda_${charId}`; }
export function getSecret(id) {
  if (SECRETS[id]) return SECRETS[id];
  if (id.startsWith('agenda_')) {
    const charId = id.slice(7);
    const c = CHARACTERS[charId];
    if (c) return { title: `${c.short}'s true aim`, about: [charId], kind: 'agenda', char: charId };
  }
  return null;
}
export const ALL_SECRET_IDS = [
  ...Object.keys(SECRETS),
  ...Object.keys(CHARACTERS).filter(k => !CHARACTERS[k].generic).map(agendaSecretId),
];

// Observable hints shown in the dossier while a hidden agenda is still unknown. Each is a condition + sentence.
export const CLUES = {
  vask: [
    { when: { flags: ['hr_glimpse'], notSecret: ['agenda_vask'] }, text: 'He has been in three closed-door talks with HR this month. He did not mention any of them.' },
    { when: { flags: ['vague_assurance'], notSecret: ['agenda_vask'] }, text: 'He says "let\'s align soon" a lot. He never says a date.' },
    { when: { char: { vask: { suspicion: [20, null] } }, notSecret: ['agenda_vask'] }, text: 'He knows things about your plan that you only told one person.' },
  ],
  varen: [
    { when: { flags: ['candidate_cold'], notSecret: ['agenda_varen'] }, text: 'He keeps a polite distance and copies Rohan on every note.' },
    { when: { flags: ['candidate_partner'], notSecret: ['agenda_varen'] }, text: 'He asks good questions about the whole Design plan, not only Trading.' },
  ],
  kovane: [
    { when: { char: { kovane: { resent: [25, null] } }, notSecret: ['agenda_kovane'] }, text: 'She goes quiet on camera when the new Trading lead is named.' },
    { when: { flags: ['meera_reassured'], notSecret: ['agenda_kovane'] }, text: 'She has started to say "we" again when she talks about Design.' },
  ],
  dorne: [
    { when: { notSecret: ['agenda_dorne'], seen: ['v_c_karan_promise'] }, text: 'He thanks everyone in his updates, and he always mentions Rohan first.' },
    { when: { char: { dorne: { suspicion: [20, null] } }, notSecret: ['agenda_dorne'] }, text: 'He is oddly relaxed about the new structure.' },
  ],
  ysolde: [{ when: { notSecret: ['agenda_ysolde'], flags: ['dhruv_asked'] }, text: 'He never says whose side he is on, and he always knows the answer to your question.' }],
  anselm: [{ when: { notSecret: ['agenda_anselm'], flags: ['hr_glimpse'] }, text: 'She changed the subject twice when you asked about open roles.' }],
  quill: [{ when: { notSecret: ['agenda_quill'], flags: ['slot_delayed'] }, text: 'Every time you ask for time, the only slot is two weeks away.' }],
  rask: [{ when: { notSecret: ['agenda_rask'], char: { rask: { ambition: [70, null] } } }, text: 'He agrees with whoever spoke last in the sync.' }],
  sabel: [{ when: { notSecret: ['agenda_sabel'], flags: ['external_offer'] }, text: 'She knows an oddly large amount about how your team feels.' }],
  isaura: [{ when: { anyFlags: ['note_answered', 'note_ignored', 'veiled_patron'], notSecret: ['veiled_hand_identity'] }, text: 'An unsigned calendar invite and a quiet coffee. Someone is watching your numbers.' }],
  aubry: [{ when: { notSecret: ['agenda_aubry'], flags: ['zoya_helped'] }, text: 'She guards the raw test data as if it were her own. She shares it only with people who use it fairly.' }],
};
