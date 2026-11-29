// Achievements are checked when a career ends. `check` receives { meta, state, ending }.
export const TRACKED_FLAGS = ['asked_key_question', 'charter_overall'];

export const ACHIEVEMENTS = [
  { id: 'first_reign', title: 'First Structure Survived', desc: 'Finish your first career.', check: () => true },
  { id: 'asked_plainly', title: 'The Plain Question', desc: 'Ask Rohan the key question about your role.', check: ({ meta }) => !!meta.flagsEver.asked_key_question },
  { id: 'whole_charter', title: 'One Design, One Owner', desc: 'Win the overall Design charter.', check: ({ meta }) => !!meta.flagsEver.charter_overall },
  { id: 'clean_debt', title: 'No Loans Taken', desc: 'Finish a full career with no design debt.', check: ({ state }) => state.turn > 30 && (state.stats.debt || 0) <= 0 },
  { id: 'craft_first', title: 'Craft Over Clout', desc: 'Earn six craft points in one career.', check: ({ state }) => (state.stats.craft || 0) >= 6 },
  { id: 'numbers_first', title: 'The Numbers Person', desc: 'Earn five impact points in one career.', check: ({ state }) => (state.stats.impact || 0) >= 5 },
  { id: 'cool_head', title: 'Cool Head', desc: 'Finish with five calm points.', check: ({ state }) => (state.stats.poise || 0) >= 5 },
  { id: 'debt_bill', title: 'The Bill Came Due', desc: 'Let design debt reach ten.', check: ({ state }) => (state.stats.debt || 0) >= 10 },
  { id: 'five_agendas', title: 'Layers Behind Layers', desc: 'Learn five hidden goals.', check: ({ meta }) => Object.keys(meta.agendas).length >= 5 },
  { id: 'three_objectives', title: 'Slow Burn Plan', desc: 'Finish three different hidden goals.', check: ({ meta }) => Object.keys(meta.objectivesDone).length >= 3 },
  { id: 'endings3', title: 'Many Futures', desc: 'Reach three different endings.', check: ({ meta }) => Object.keys(meta.endings).length >= 3 },
  { id: 'unmasked', title: 'The Silent Sponsor Found', desc: 'Find the Silent Sponsor in any career.', check: ({ meta }) => !!meta.secrets.veiled_hand_identity },
];
