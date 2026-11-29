// Secret objectives. One is assigned at the start of each career.
// `steps` are condition lists; the objective is done when every step holds. `final: true` objectives are only
// locked in when the career ends (the state must still hold then). `fail` locks the objective as failed.

export const OBJECTIVES = [
  {
    id: 'enterprise', title: 'The Whole Charter', brief: 'End up as the owner of Design across the firm.',
    themes: ['ambition', 'reputation'], final: true,
    steps: [
      { label: 'Win the overall Design charter', when: { flags: ['charter_overall'] } },
      { label: 'Keep Authority above 50', when: { meter: { auth: [50, null] } } },
    ],
  },
  {
    id: 'read_rohan', title: 'What Does Rohan Want?', brief: 'Find out how Rohan really sees the Design structure.',
    themes: ['secrets', 'negotiation'],
    steps: [{ label: 'Learn his true plan', when: { secret: ['agenda_vask'] } }],
  },
  {
    id: 'partner_vikram', title: 'A Partner, Not a Rival', brief: 'Make Vikram a real partner without giving up the charter.',
    themes: ['rivalry', 'loyalty'], final: true,
    steps: [
      { label: 'Vikram trusts you', when: { char: { varen: { trust: [60, null] } } } },
      { label: 'Keep Authority above 45', when: { meter: { auth: [45, null] } } },
    ],
  },
  {
    id: 'prove_it', title: 'Prove It With Numbers', brief: 'Tie Design to results the business can count.',
    themes: ['reputation', 'opportunity'], final: true,
    steps: [
      { label: 'Earn four impact points', when: { stat: { impact: [4, null] } } },
      { label: 'Reputation at least 55', when: { meter: { rep: [55, null] } } },
    ],
  },
  {
    id: 'stay_calm', title: 'Never Look Worried', brief: 'Stay calm through every hard moment.',
    themes: ['fear', 'timing'], final: true,
    steps: [{ label: 'Calm points of four or more', when: { stat: { poise: [4, null] } } }],
    fail: { stat: { poise: [null, -3] } },
  },
  {
    id: 'twelve', title: 'Keep the Twelve', brief: 'Keep your team together and trusting through the change.',
    themes: ['loyalty', 'scarcity'], final: true,
    steps: [
      { label: 'Team trust at least 60', when: { meter: { loy: [60, null] } } },
      { label: 'Nobody on your team turns on you', when: { stat: { betrayals: [null, 0] } } },
    ],
  },
  {
    id: 'sponsor', title: 'The Silent Sponsor', brief: 'Find out which senior leader quietly backs you.',
    themes: ['secrets', 'opportunity'],
    steps: [{ label: 'Find the Silent Sponsor', when: { secret: ['veiled_hand_identity'] } }],
  },
  {
    id: 'options', title: 'Know Your Market', brief: 'Keep a real outside option and still stay in control of your seat.',
    themes: ['opportunity', 'timing'], final: true,
    steps: [
      { label: 'Take the outside call', when: { flags: ['external_offer'] } },
      { label: 'Keep Authority above 45', when: { meter: { auth: [45, null] } } },
    ],
  },
];
