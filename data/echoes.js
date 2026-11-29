// Consequence echoes: a one-line callback shown on a card when an earlier decision is still shaping the scene.
// Keyed by event id; the first entry whose `when` matches is shown. Keeps the memory of earlier choices visible.
export const ECHOES = {
  v_follow_up: [{ when: { chose: { v_phone_brief: 'right' } }, text: 'You shared only the one-page summary. He still asked for the full deck.' }],
  v_meet_vikram: [{ when: { flags: ['vague_assurance'] }, text: 'Rohan still has not said who Vikram reports to.' }],
  v_key_question: [{ when: { flags: ['hr_glimpse'] }, text: 'You noticed him with HR. You did not ask. Now you can.' }],
  v_charter_meeting: [{ when: { flags: ['case_built'] }, text: 'You have the numbers. They are in your folder.' }],
};
