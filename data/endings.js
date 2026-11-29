// Endings. `trigger`: 'crisis' (checked after every turn), 'final' (checked once the 30 weeks run out),
// 'forced' (only reachable through an event's `end` effect). The first matching ending by priority wins.
// `text` may be a string or a list of { when, t } variants (the last entry without `when` is the default).
// The structure decision sets flags (charter_*, stay, leave_*); the final endings read them.

export const ENDINGS = [
  // ---- the structure decision: triumphs ----
  {
    id: 'enterprise_head', title: 'You Own the Design Charter', kind: 'triumph', priority: 100, trigger: 'final',
    when: { flags: ['charter_overall', 'stay'], meter: { auth: [50, null], rep: [45, null] } },
    epitaph: 'One Design vision. One owner. Your name on it.',
    text: 'The new org chart has one box above all the Design teams, and your name is in it. Vikram leads Trading under your charter. Standards, research and systems are yours. Rohan nods at you in the all-hands. Nandini asks for your numbers every quarter. You asked for a seat at the table, and you earned it.',
  },
  {
    id: 'strategic_seat', title: 'A Seat at the Business Table', kind: 'triumph', priority: 96, trigger: 'final',
    when: { flags: ['stay', 'sponsor_backing'], notFlags: ['accepted_vague', 'charter_above', 'charter_fragmented'], meter: { rep: [50, null] } },
    epitaph: 'The title is shared. The influence is not.',
    text: 'You share the Design structure with another leader, and you do not mind. Your numbers got you into the business plan meetings. Customers, conversion and retention now have a voice in the room, and it is yours. Titles change. A seat like this is rare.',
  },
  {
    id: 'bigger_role', title: 'You Left for a Bigger Role', kind: 'triumph', priority: 94, trigger: 'final',
    when: { flags: ['leave_offer'], meter: { rep: [40, null] } },
    epitaph: 'You walked out with a plan, a reference and a better title.',
    text: 'You told Rohan you were moving on, and you said it kindly. The outside role is bigger, with a real Design charter and a seat on the leadership team. Sameer gives you a warm reference. You did not wait for someone to define your career. You defined it, and then you moved.',
  },
  // ---- the structure decision: other outcomes ----
  {
    id: 'vague_promise', title: 'A Warm Yes and a Cold Chart', kind: 'fall', priority: 92, trigger: 'final',
    when: { flags: ['accepted_vague', 'stay'] },
    epitaph: 'Scope you do not name belongs to someone else.',
    text: 'You said yes in the room, and the scope never came back. Within two months the chart no longer has standards, research or systems in your box. Rohan is friendly, and every plan says "to be aligned". You are still the VP of Design. Fewer and fewer people know what that means.',
  },
  {
    id: 'under_new_head', title: 'Reporting to Someone New', kind: 'neutral', priority: 90, trigger: 'final',
    when: { flags: ['charter_above', 'stay'] },
    epitaph: 'A new boss, a real path, and a long road to the top.',
    text: [
      { when: { flags: ['asked_key_question'] }, t: 'The Head of Design role is posted, and you apply, with your numbers and a calm face. The new Head is a fair, experienced leader. You report to her, and you keep standards and research. You asked the right questions early, so you know exactly where you stand. The road is longer than you planned.' },
      { t: 'The Head of Design role is posted. A new leader arrives with a bigger title and a clear mandate. You report to her. You are asked to carry on, and you do. You wonder if a few clear questions, earlier, would have changed anything.' },
    ],
  },
  {
    id: 'owned_by_product', title: 'Design Inside Product', kind: 'fall', priority: 88, trigger: 'final',
    when: { flags: ['charter_fragmented', 'stay'] },
    epitaph: 'Designers report to PMs, and nobody owns the whole.',
    text: 'Design now works inside Product. Domain leads report straight to Rohan, and the shared standards drift. Each domain makes good screens, and the app slowly stops looking like one product. You still lead a guild. People are polite. Few people are listening.',
  },
  {
    id: 'two_leaders', title: 'Two Leaders, One Wall', kind: 'neutral', priority: 86, trigger: 'final',
    when: { flags: ['stay'], anyFlags: ['charter_parallel', 'charter_shared'] },
    epitaph: 'It works, as long as both of you want it to.',
    text: [
      { when: { flags: ['candidate_partner'] }, t: 'You and Vikram split the work and share the standards. He is a good partner, and the Trading flows are the best in the app. Neither of you has the whole charter. It is a fair deal and a good team. It is not the job you came to build.' },
      { t: 'You and Vikram each lead your domains. The standards are written down, and nobody checks them. The two teams are polite and slightly distant. It works on most days. It is not the job you came to build.' },
    ],
  },
  {
    id: 'left_for_less', title: 'You Left Without a Plan', kind: 'fall', priority: 84, trigger: 'final',
    when: { flags: ['leave_blank'] },
    epitaph: 'Leaving is easy. Landing is the hard part.',
    text: 'You told Rohan you were done, with no offer in hand. The next three months are quiet. A few old friends call, and the calls are kind. You learn that your name is worth less outside than it felt inside. You will land. It will take longer than you thought.',
  },
  // ---- crisis endings (meter extremes) ----
  {
    id: 'sidelined', title: 'Quietly Sidelined', kind: 'fall', priority: 90, trigger: 'crisis',
    when: { meter: { auth: [null, 0] } },
    epitaph: 'Nobody had to be your enemy.',
    text: 'Your asks went unanswered and your invites were declined. Rohan stopped copying you on roadmap notes, then on hiring notes, then on everything. Your leads looked at their screens. One morning the new org chart arrived, and your box was not on it.',
  },
  {
    id: 'team_left', title: 'Your Team Walked Away', kind: 'fall', priority: 88, trigger: 'crisis',
    when: { meter: { loy: [null, 0] } },
    epitaph: 'The crit room emptied slowly, then all at once.',
    text: 'Nobody shouted. They just stopped coming. Meera moved to a Product squad, Karan to Growth, and one by one the juniors took calls from recruiters. Northbridge did not turn on you. It forgot you.',
  },
  {
    id: 'out_of_capacity', title: 'No Time, No Headcount', kind: 'fall', priority: 86, trigger: 'crisis',
    when: { meter: { res: [null, 0] } },
    epitaph: 'Influence runs on time, budget and energy.',
    text: 'With no time, no budget and no spare designers, your asks stopped working. Every release went out with something missing, and your name was on every gap. Rohan was kind enough to call it a restructure.',
  },
  {
    id: 'debt_collapse', title: 'The Shortcuts Caught Up With You', kind: 'fall', priority: 88, trigger: 'crisis',
    when: { stat: { debt: [10, null] } },
    epitaph: 'Every "we will fix it later" was a loan.',
    text: 'The release goes out with the confusing order screen and a missing risk banner. Support tickets triple by Tuesday. A customer posts a screen recording that spreads fast. Product rolls it back. Everyone looks at the design file history, and your name is on every shortcut.',
  },
  {
    id: 'credibility_gone', title: 'Reputation Gone', kind: 'fall', priority: 82, trigger: 'crisis',
    when: { meter: { rep: [null, 0] } },
    epitaph: 'The chat went quiet when you joined. Then you stopped joining.',
    text: 'Nobody could say exactly what you had done. In the end it did not matter. Leaders do not put an unsure name on a plan, and the plan needed one.',
  },
  {
    id: 'feared_alone', title: 'Feared and Alone', kind: 'neutral', priority: 80, trigger: 'crisis',
    when: { meter: { auth: [100, null], loy: [null, 50] } },
    epitaph: 'Everyone agreed in crit. No one stayed.',
    text: 'Your word is final and nobody argues, even when you are wrong. The team nods on camera so hard that you cannot see their faces. Somewhere in the chat, a few of them have started a private channel.',
  },
  {
    id: 'too_big', title: 'Too Big for Rohan to Keep', kind: 'neutral', priority: 78, trigger: 'crisis',
    when: { meter: { auth: [100, null] } },
    epitaph: 'A leader who casts a bigger shadow than the boss does not last long.',
    text: 'Your grip on Design grew until Rohan felt it on his own neck. He did not fight you. He thanked you in front of everyone. He announced a "bigger role" in a new area. By quarter end Design had a fresh head.',
  },
  {
    id: 'golden_title', title: 'The Big Title, the Small Team', kind: 'neutral', priority: 76, trigger: 'crisis',
    when: { meter: { rep: [100, null], loy: [null, 40] } },
    epitaph: 'Everyone knows your name. Few know your work.',
    text: 'Your name is in every leadership deck and every town hall. Your team has not seen you in a crit for months. They are polite about it. The slides are lovely, and the screens are slipping.',
  },
  {
    id: 'yes_people', title: 'Smothered by Yes-People', kind: 'neutral', priority: 74, trigger: 'crisis',
    when: { meter: { loy: [100, null] } },
    epitaph: 'Everyone loves you. Nobody tells you the truth.',
    text: 'Your team protects you from every bad piece of news. They love you, so they say nothing. Rohan finally shows you the numbers. It is a quarter too late. Everyone saw it coming but you.',
  },
  // ---- final (legacy) endings ----
  {
    id: 'legacy_builder', title: 'Your Legacy: The Quiet Builder', kind: 'triumph', priority: 60, trigger: 'final',
    when: { meter: { res: [60, null], rep: [55, null] } },
    epitaph: 'You built what outlasts you.',
    text: 'You leave a healthy team and a system that others keep alive. Your name opens doors when you are not in the room. The wiki gives you a small note. That is how this kind of work is remembered.',
  },
  {
    id: 'legacy_beloved', title: 'Your Legacy: The Loved Leader', kind: 'triumph', priority: 59, trigger: 'final',
    when: { meter: { loy: [65, null], rep: [50, null] } },
    epitaph: 'They would have followed you anywhere.',
    text: 'People remember how it felt to work for you. Those you lifted up keep your name alive. Not every career needs a bigger title. Some are measured in the teams that stayed together.',
  },
  {
    id: 'legacy_iron', title: 'Your Legacy: The Iron Hand', kind: 'neutral', priority: 58, trigger: 'final',
    when: { meter: { auth: [65, null] } },
    epitaph: 'Your calls were followed. Not everyone has forgiven them.',
    text: 'You ran Design like a machine you were afraid to stop. It worked. Releases were on time and the rebels left. People still lower their voices when your name is said. The numbers call it a success.',
  },
  {
    id: 'legacy_survivor', title: 'Your Legacy: The Survivor', kind: 'neutral', priority: 1, trigger: 'final',
    epitaph: 'You are still here. That counts for something.',
    text: 'Thirty weeks passed and you are still standing, with a smaller or bigger mandate than you hoped for. The structure is done. The real work is the next thirty weeks, and you now know a lot more about who is on your side.',
  },
];
