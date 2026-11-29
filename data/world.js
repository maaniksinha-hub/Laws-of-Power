// World configuration: meters, ranks, starting backgrounds, systemic pressures and strategic styles.
// Data files use short meter keys (auth/rep/loy/res); the engine maps them to the full names.

export const METERS = ['authority', 'reputation', 'loyalty', 'resources'];
export const METER_ALIAS = { auth: 'authority', rep: 'reputation', loy: 'loyalty', res: 'resources' };

export const METER_INFO = {
  authority: { label: 'Authority', icon: 'bolt', blurb: 'How clearly Design, Product and the business see you as the owner of the Design charter.' },
  reputation: { label: 'Reputation', icon: 'star', blurb: 'How leaders rate your judgement, your numbers and your name.' },
  loyalty: { label: 'Team trust', icon: 'team', blurb: 'Whether your twelve designers and leads will back you when it counts.' },
  resources: { label: 'Capacity', icon: 'coin', blurb: 'Time, headcount, budget and energy to get the work done.' },
};

export const MAX_TURN = 30;

// The ladder is about the size of your mandate, not a job title change. Each step needs the average of Authority and Credibility to be 40+.
export const RANKS = [
  { title: 'VP of Design', address: 'vp' },
  { title: 'Design Owner', address: 'owner' },
  { title: 'Strategic Partner', address: 'partner' },
  { title: 'Business Leader', address: 'leader' },
  { title: 'Enterprise Head of Design', address: 'head' },
];
// Week at which each rank may be earned. The top rank is only given by the story (the `regent` flag).
export const RANK_TURNS = [0, 5, 11, 18, 25];

export const BACKGROUNDS = [
  {
    id: 'transformer', name: 'The Transformer',
    desc: 'You came to rebuild Design, and you have a plan. A plan is not yet a mandate.',
    meters: { authority: 50, reputation: 50, loyalty: 50, resources: 45 },
    chars: { vask: { trust: 4 } }, unlock: null,
  },
  {
    id: 'delivery_hero', name: 'The Delivery Hero',
    desc: 'Product loves how fast you ship. Your own team feels a little used.',
    meters: { authority: 52, reputation: 58, loyalty: 38, resources: 50 },
    chars: { vask: { trust: 12 }, kovane: { trust: -6 } }, unlock: null,
  },
  {
    id: 'people_leader', name: 'The People Leader',
    desc: 'Your team would follow you anywhere. Product still sees you as a craft manager.',
    meters: { authority: 40, reputation: 44, loyalty: 66, resources: 45 },
    chars: { kovane: { trust: 14 }, vask: { trust: -6 } }, unlock: null,
  },
  {
    id: 'well_briefed', name: 'The Well Briefed',
    desc: 'A quiet word with a friend in HR told you what Rohan really plans. You already know one secret goal.',
    meters: { authority: 46, reputation: 48, loyalty: 48, resources: 46 },
    reveal: ['agenda_vask'], unlock: { reigns: 1, text: 'Finish one career.' },
  },
  {
    id: 'comeback', name: 'The Comeback',
    desc: 'You were passed over once and came back stronger. You know how this firm works, and you have few friends left. You already know one secret goal.',
    meters: { authority: 44, reputation: 40, loyalty: 40, resources: 48 },
    revealAgenda: 1, unlock: { endings: 3, text: 'Reach three different endings.' },
  },
  {
    id: 'sponsors_pick', name: "The Sponsor's Pick",
    desc: 'A senior executive pushed for your hire, and she expects a favour back.',
    meters: { authority: 52, reputation: 50, loyalty: 46, resources: 52 },
    chars: { isaura: { obligation: 30, trust: 25 } }, flags: ['veiled_patron'],
    unlock: { achievement: 'unmasked', text: 'Find the Silent Sponsor in any career.' },
  },
];

// Systemic pressure: extremes are never purely good. Applied once per turn while `when` holds.
// `$all` addresses every non-generic character still on the team.
export const PRESSURES = [
  { id: 'tyranny', when: { meter: { auth: [85, null] } }, warn: 'You decide everything, and your leads have stopped bringing you early work.', fx: { chars: { $all: { fear: 3, resent: 2 } }, m: { loy: -1 } } },
  { id: 'envy_fame', when: { meter: { rep: [85, null] } }, warn: 'Your name is in every leadership deck, and some peers are not pleased about it.', fx: { chars: { $all: { resent: 2, suspicion: 1 } }, m: { rep: -2 } } },
  { id: 'entitlement', when: { meter: { loy: [85, null] } }, warn: 'Your leads now expect you to win every fight for them.', fx: { m: { auth: -1, res: -1 } } },
  { id: 'envy_wealth', when: { meter: { res: [85, null] } }, warn: 'People notice your headcount and budget before they hear your ideas.', fx: { chars: { $all: { resent: 2 } }, m: { res: -1 } } },
  { id: 'weakness', when: { meter: { auth: [null, 25] } }, warn: 'Your asks get "will look later" replies.', fx: { chars: { $all: { ambition: 3, resent: 1 } } } },
  { id: 'disrepute', when: { meter: { rep: [null, 25] } }, warn: 'The chat goes quiet when you join a thread.', fx: { chars: { $all: { trust: -2 } } } },
  { id: 'desertion', when: { meter: { loy: [null, 25] } }, warn: 'Fewer people come to your reviews. The chairs stay empty.', fx: { chars: { $all: { trust: -2 } } } },
  { id: 'penury', when: { meter: { res: [null, 25] } }, warn: 'Rohan has started to remind you, kindly, what Product has done for you.', fx: { chars: { vask: { obligation: 3 } } } },
];

// Flags that mirror state (set while the condition holds, cleared when it stops).
export const STATE_FLAGS = [
  { flag: 'coalition', when: { enemies: [3, null] } },
];

export const STYLES = {
  guile: { label: 'Trickery', blurb: 'You steer with half-truths, quiet pressure and other people\'s hands.' },
  force: { label: 'Force', blurb: 'You win by making it costly to say no to your design.' },
  charm: { label: 'Charm', blurb: 'You win rooms with warm words, good demos and careful handling of egos.' },
  restraint: { label: 'Patience', blurb: 'You wait, hold back and let others over-reach before you move.' },
  candour: { label: 'Honesty', blurb: 'You say what the data says and accept the heat.' },
  pragmatism: { label: 'Deal-making', blurb: 'To you every working friendship is a trade, and you keep good notes.' },
};

export const STATUS_TEXT = {
  exiled: 'left Northbridge',
  dead: 'has left Northbridge',
  defected: 'has turned against you',
  imprisoned: 'was cut from the team',
};
