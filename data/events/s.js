// The story spine of the VP Edition: the fixed moments of the 30 weeks in which the Design structure is decided.
// Rohan's hidden plan is his `variant` (parallel, shared, above, owns). The player learns it only by asking, watching, or being told.
// Flags set here are read by the endings and by the repeatable scenes in v1 to v4.

const adviser = { name: 'Zara Quinn', role: 'Your Strategic Advisor', look: { hue: 285, skin: 2, hair: '#1b1a1c', style: 'bob', outfit: '#2b2f3a' } };

export default [
  {
    id: 'v_candidate_news', title: 'HE MIGHT NOT REPORT TO YOU', theme: 'ambition',
    char: 'vask', via: 'oneonone', once: true, urgent: true, when: { turn: [1, 2] },
    text: 'Rohan catches you after standup. He has found a strong trading designer from his old firm. Six years in trading products. "He might report to you," he says. "He might not. Let us see." He smiles and is gone before you can ask what "might not" means.',
    left: {
      label: 'Ask who he would report to', style: 'candour',
      fx: { m: { auth: 1 }, stat: { poise: 1 }, chars: { vask: { trust: 2 } }, flags: ['vague_assurance', 'asked_reporting'], queue: [{ id: 'v_vision_call', delay: 1 }] },
      result: 'You ask it in one calm sentence. He says, "Early days. Let us keep it flexible." It sounds like an answer, but it is not one.',
    },
    right: {
      label: 'Welcome the hire and wait', style: 'restraint',
      fx: { m: { rep: 1 }, chars: { vask: { trust: 4 } }, flags: ['vague_assurance'], queue: [{ id: 'v_vision_call', delay: 1 }] },
      result: 'You say you are glad to hear it. He looks pleased. You leave with a warm feeling and nothing in writing.',
    },
    lesson: { law: 4, left: 'A clear, calm question shows you are not afraid. It also tells Rohan what you care about, and you still got no answer.', right: 'Saying little keeps your worries private and your boss happy. But you walk away with nothing you can hold him to.' },
  },
  {
    id: 'v_vision_call', title: 'DO NOT REACT. DRAW.', theme: 'timing',
    char: 'crowd', who: adviser, via: 'call', once: true, urgent: true, when: { turn: [2, 5], flags: ['vague_assurance'] },
    text: 'Zara hears you out on the phone. "Do not react," she says. "Author. If you wait, someone else draws the org chart, and you will live in it. Draw yours first, and make it good."',
    left: {
      label: 'Draw your own plan', style: 'force',
      fx: { m: { auth: 2, res: -4 }, stat: { craft: 1 }, flags: ['vision_drafted'], queue: [{ id: 'v_deck_review', delay: 2 }] },
      result: 'Three evenings and a Sunday. Six domains, three shared teams, five pillars. It looks like a real organisation.',
    },
    right: {
      label: 'Test the idea with your leads first', style: 'charm',
      fx: { m: { loy: 3, res: -2 }, chars: { kovane: { trust: 4 }, dorne: { suspicion: 4 } }, flags: ['vision_drafted', 'vision_socialised'], queue: [{ id: 'v_deck_review', delay: 2 }] },
      result: 'Meera and Karan add good ideas, and both ask where they fit. The plan is better. It is also no longer a secret.',
    },
    lesson: { law: 29, left: 'Drawing the whole plan yourself puts you first in the room. It costs sleep, and a plan alone can look like a power move.', right: 'Sharing the idea early gains allies and better ideas. It also lets a hopeful lead tell the wrong person too soon.' },
  },
  {
    id: 'v_deck_review', title: 'YOUR IMPACT SLIDE HAS NO NUMBERS', theme: 'reputation',
    char: 'aubry', via: 'review', once: true, urgent: true, when: { turn: [3, 8], flags: ['vision_drafted'] },
    text: 'Zoya reads your deck in silence. "The pillars are clear," she says. "But Rohan will ask how many points of conversion this moves, and your slide says "business impact" in a nice font. Give him a number or he will give you a note."',
    left: {
      label: 'Add real numbers first', style: 'candour',
      fx: { m: { res: -3, rep: 2 }, stat: { impact: 1, craft: 1 }, chars: { aubry: { trust: 6 } }, flags: ['zoya_helped'] },
      result: 'Zoya sends you three charts: KYC drop-off, funds search, and statement downloads. The deck is a week late and much stronger.',
    },
    right: {
      label: 'Send it as it is', style: 'force',
      fx: { m: { auth: 1, rep: -2 }, chars: { aubry: { trust: -3 } }, flags: ['raw_deck'] },
      result: 'The deck goes out on time. It reads like a good talk. Zoya does not say "I told you so", which is worse.',
    },
    lesson: { law: 9, left: 'Numbers win the argument before you speak. They cost time, and the deck is late.', right: 'Speed makes you look decisive. A strong plan with no proof is easy to praise and easy to ignore.' },
  },
  {
    id: 'v_invite_moved', title: 'HE ACCEPTED. THEN HE CALLED.', theme: 'timing',
    char: 'vask', via: 'call', once: true, urgent: true, when: { turn: [5, 10], seen: ['v_deck_review'] },
    text: 'Rohan accepted your meeting invite with the deck inside it. An hour before the meeting he rings. He is stuck in a budget review. "Could you just brief me on the phone? Ten minutes, and I will read it after."',
    left: {
      label: 'Insist on a proper meeting', style: 'force',
      fx: { m: { auth: 1 }, stat: { poise: -1 }, chars: { vask: { trust: -3 } }, flags: ['insisted_meeting'], queue: [{ id: 'v_phone_brief', delay: 2 }] },
      result: 'He says "of course" in a flat voice. The new slot is nine days away. Tara copies you on the invite with a smiley face.',
    },
    right: {
      label: 'Brief him on the phone', style: 'pragmatism',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { vask: { trust: 3 } }, flags: ['phone_brief'], queue: [{ id: 'v_phone_brief', delay: 1 }] },
      result: 'You say yes and pick up the pace. He sounds relieved. You will have to be very clear in ten minutes.',
    },
    lesson: { law: 19, left: 'Holding the meeting shows you take the plan seriously. Pushing your own boss can feel like a test he did not ask for.', right: 'Saying yes keeps him warm and the plan moving. A phone call has none of the weight of a room.' },
  },
  {
    id: 'v_phone_brief', title: 'CAN YOU SEND ME THE DOCUMENT?', theme: 'secrets',
    char: 'vask', via: 'call', once: true, urgent: true, when: { turn: [6, 13], seen: ['v_invite_moved'] },
    text: [
      { when: { flags: ['insisted_meeting'] }, t: 'The meeting finally happens, in a room with a glass wall. You walk Rohan through six domains and five pillars. He says "interesting" four times. Then: "Can you send me the whole document?" It has a name in every box.' },
      { t: 'You walk Rohan through six domains and five pillars on the phone. He says "interesting" four times and "makes sense" twice. Then: "Can you send me the whole document?" It has a name in every box.' },
    ],
    left: {
      label: 'Send the full deck and chart', style: 'candour',
      fx: { m: { auth: 1 }, chars: { vask: { trust: 3 } }, flags: ['proposal_shared', 'full_deck_shared'], queue: [{ id: 'v_hr_glimpse', delay: 2 }, { id: 'v_follow_up', delay: 5 }] },
      result: 'You send everything with a short, friendly note. He replies with a thumbs-up and nothing else.',
    },
    right: {
      label: 'Send a one-page summary first', style: 'guile',
      fx: { m: { auth: 1 }, stat: { poise: 1 }, chars: { vask: { suspicion: 3 } }, flags: ['proposal_shared', 'summary_only'], queue: [{ id: 'v_hr_glimpse', delay: 2 }, { id: 'v_follow_up', delay: 5 }] },
      result: 'He thanks you, and an hour later he asks for the full deck anyway. You sent it, with the names, a little later than you wanted.',
    },
    lesson: { law: 3, left: 'Full openness builds trust and gives him every box to rearrange. Names on a chart can become pieces on his board.', right: 'A short summary keeps your plan close for a day. He will ask for more, so it only buys you time.' },
  },
  {
    id: 'v_hr_glimpse', title: 'ROHAN AND HR, BEHIND GLASS', theme: 'secrets',
    char: 'anselm', others: ['vask'], via: 'meeting', once: true, when: { turn: [7, 14], seen: ['v_phone_brief'] },
    text: 'Walking past the glass room, you see Rohan and Neha with a laptop and a half-drawn chart. They stop talking when you wave. It might be about hiring. It might be about you. You do not know yet.',
    left: {
      label: 'Ask Rohan what it was about', style: 'candour',
      fx: { m: { auth: -2 }, stat: { poise: -1 }, chars: { vask: { suspicion: 4, trust: -2 } }, flags: ['hr_glimpse'] },
      result: 'He smiles. "Routine. Nothing to worry about." The words "to worry about" stay with you all afternoon.',
    },
    right: {
      label: 'Say nothing and wait for feedback', style: 'restraint',
      fx: { m: { auth: 1 }, stat: { poise: 1 }, flags: ['hr_glimpse', 'held_calm'] },
      result: 'You give him time to read the plan. It costs you nothing and it tells you nothing. At least you did not look worried.',
    },
    lesson: { law: 35, left: 'Asking at once ends the guessing. It also shows you were watching, and worried.', right: 'Waiting for the right moment keeps you calm and strong. It also leaves the story in other hands for a while.' },
  },
  {
    id: 'v_follow_up', title: 'LOOKS GREAT. LET US ALIGN SOON.', theme: 'negotiation',
    char: 'vask', via: 'email', once: true, urgent: true, when: { turn: [9, 16], flags: ['proposal_shared'] },
    text: 'Five days pass. You send a polite follow-up asking for his thoughts on the Design structure. His answer arrives in one line: "Looks great! Let us align after quarter-end." There is no date. There are no notes.',
    left: {
      label: 'Ask for a date in writing', style: 'candour',
      fx: { m: { auth: 2 }, stat: { poise: 1 }, flags: ['date_requested'], queue: [{ id: 'v_key_question', delay: 3 }] },
      result: 'Two lines later he offers Thursday week at four. It is a date. It is not an answer, but it is something you can hold.',
    },
    right: {
      label: 'Wait until quarter-end', style: 'restraint',
      fx: { m: { auth: -2 }, flags: ['slot_delayed'], queue: [{ id: 'v_key_question', delay: 5 }] },
      result: 'You wait. The quarter ends, a new one starts, and Tara\'s calendar is full for the next ten days.',
    },
    lesson: { law: 28, left: 'Bold, polite and specific. You get a slot, and you learn he can be asked.', right: 'Waiting is safe and looks relaxed. A vague promise left alone grows quieter every week.' },
  },
  {
    id: 'v_meet_vikram', title: 'THE NEW SENIOR LEAD STARTS TODAY', theme: 'rivalry',
    char: 'varen', via: 'meeting', once: true, urgent: true, when: { turn: [9, 16] },
    text: 'Vikram starts on Monday with Rohan next to him at the all-hands. He is confident and clearly well briefed. At the coffee machine he says, "I have heard a lot about your team. Let us find time to talk about Trading."',
    left: {
      label: 'Host a welcome lunch and share your plan', style: 'charm',
      fx: { m: { rep: 2, loy: -2 }, stat: { poise: 1 }, chars: { varen: { trust: 8 }, kovane: { trust: -3 } }, flags: ['candidate_partner'] },
      result: 'He listens, asks smart questions and pays for lunch.',
      branches: [
        { when: { char: { varen: { variant: 'partner' } } }, fx: { chars: { varen: { trust: 8 } } }, result: 'He says, "I would rather build on this than draw a second chart." It is the first real sentence anyone has said about the plan.' },
        { fx: { chars: { varen: { suspicion: 6 } } }, result: 'He nods a lot and says very little about his own plans. You walk back feeling both warmer and less sure.' },
      ],
    },
    right: {
      label: 'Stay formal until the reporting line is clear', style: 'restraint',
      fx: { m: { auth: 1 }, chars: { varen: { trust: -4, resent: 5 }, kovane: { trust: 4 } }, flags: ['candidate_cold'] },
      result: 'Correct, polite and cold. Vikram notices, and so does Rohan. Meera relaxes a little.',
    },
    lesson: { law: 12, left: 'Honest talk with a little generosity disarms a stranger. It also shows him what you hold, and Meera hears about the lunch.', right: 'Waiting for clear lines protects your seat. A cold welcome turns a possible partner into a rival, and gives Rohan a reason to say you are difficult.' },
  },
  {
    id: 'v_sameer_coffee', title: 'SAMEER ASKS: HOW ARE YOU, REALLY?', theme: 'loyalty',
    char: 'aldric', via: 'oneonone', once: true, story: true, when: { turn: [10, 18] },
    text: 'Sameer, your old manager, asks you to coffee. You planned to complain about Rohan. Instead he asks, "How are you really doing?" It is your chance to say what you want, and to ask what he sees in you.',
    left: {
      label: 'Ask if he sees you leading Design', style: 'candour',
      fx: { m: { auth: 2 }, stat: { poise: 1 }, chars: { aldric: { trust: 6 } }, flags: ['asked_sameer', 'sameer_counsel'] },
      result: 'He says, "Maybe. Show me numbers, not slides."',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { rep: 2 }, flags: ['sameer_yes'] }, result: 'He nods. "Yes, if you keep showing me business results. You are closer than you think."' },
        { result: 'He says, "Maybe. Show me numbers, not slides. I can speak for you only when I can quote them."' },
      ],
    },
    right: {
      label: 'Vent about Rohan\'s plans', style: 'force',
      fx: { m: { rep: -3 }, stat: { poise: -2 }, chars: { aldric: { trust: -3 } }, flags: ['complained'] },
      result: 'He listens kindly, then says, "Do not make this about him. Make it about the firm." You feel lighter and look smaller.',
    },
    lesson: { law: 2, left: 'A friend who tells the truth is worth more than a friend who agrees. Use the chance to ask, not to be comforted.', right: 'Venting to a friend feels safe. Good advice gets lost, and the story you told can travel.' },
  },
  {
    id: 'v_key_question', title: 'THE THREE QUESTIONS', theme: 'negotiation',
    char: 'vask', via: 'meeting', once: true, urgent: true, when: { turn: [13, 22], seen: ['v_follow_up'] },
    text: 'Thursday, four pm. Rohan has read your deck, he says. You have three questions. Who leads Design overall? What is Vikram\'s role? Where do you grow? You can ask them plainly, or stay inside the slides.',
    left: {
      label: 'Ask the key question plainly', style: 'candour',
      fx: { m: { auth: 2 }, stat: { poise: 1 }, flags: ['asked_key_question', 'rohan_plan_known'], reveal: ['agenda_vask'] },
      result: 'You ask: "How do you see my role in the structure?" He pauses before he answers.',
      branches: [
        { when: { char: { vask: { variant: 'parallel' } } }, fx: { flags: ['plan_parallel'] }, result: '"I see two strong leaders side by side," he says. "You keep the team. Vikram builds Trading. Both of you with me."' },
        { when: { char: { vask: { variant: 'shared' } } }, fx: { flags: ['plan_shared'] }, result: '"Two portfolios, run separately for now," he says. "Trading and Core Banking to Vikram. Let us see how it works."' },
        { when: { char: { vask: { variant: 'above' } } }, fx: { flags: ['plan_above'], m: { auth: -3 } }, result: '"As we grow we may need one senior head over all of Design," he says. "It is not decided. Just thinking aloud."' },
        { fx: { flags: ['plan_owns'], m: { auth: -2 } }, result: '"I want leads close to their PMs," he says. "Design as a function matters less to me than outcomes."' },
      ],
    },
    right: {
      label: 'Stay inside the document', style: 'restraint',
      fx: { m: { auth: -1 }, stat: { poise: 1 }, chars: { vask: { trust: 2 } }, flags: ['avoided_question'] },
      result: 'He gives notes on slide six and slide eleven. You leave knowing a lot about fonts and nothing about your future.',
    },
    lesson: { law: 25, left: 'Asking plainly is how you define the role you want, instead of being handed one. The answer may not be the one you hoped for.', right: 'Staying on the slides is safe and calm. Nobody can say you were anxious, and nobody has told you anything.' },
  },
  {
    id: 'v_search_call', title: 'A CALL ABOUT A CHIEF DESIGN ROLE', theme: 'opportunity',
    char: 'sabel', via: 'call', once: true, story: true, when: { turn: [15, 24] },
    text: 'Isha calls. A Chief Design Officer role at a bigger broker is open, and your name came up. "I would not call if it were not real," she says. She asks for thirty minutes and promises it will stay private.',
    left: {
      label: 'Take the call and listen', style: 'pragmatism',
      fx: { m: { rep: 2 }, stat: { poise: 1 }, chars: { sabel: { trust: 5 } }, flags: ['external_offer'] },
      result: 'You listen and ask good questions.',
      branches: [
        { when: { char: { sabel: { variant: 'collector' } } }, fx: { chars: { sabel: { suspicion: 10 } } }, result: 'She is warm, but asks more about your team than about the role. You make a note of that.' },
        { result: 'She is clear about the pay, and clear about the weak points. It is a real option, and it changes how you sit in your own chair.' },
      ],
    },
    right: {
      label: 'Decline and stay focused', style: 'restraint',
      fx: { m: { loy: 2 }, flags: ['declined_search'] },
      result: 'You say thank you and no. You feel steady. You also have no second plan if the structure goes badly.',
    },
    lesson: { law: 20, left: 'An outside option gives you calm and a floor under your feet. Do not wave it around. Use it to think clearly, not to threaten.', right: 'Staying focused shows you are committed. It leaves you with only one table to negotiate at.' },
  },
  {
    id: 'v_sponsor_coffee', title: 'THE MD ASKS FOR FIFTEEN MINUTES', theme: 'opportunity',
    char: 'isaura', via: 'call', once: true, story: true, when: { turn: [17, 26] },
    text: 'An invite with no subject arrives from the Managing Director\'s office. Nandini Rao asks three short things. What would Design own in the business plan? What number would it move? And by when? She says she has fifteen minutes.',
    left: {
      label: 'Answer with numbers', style: 'candour',
      fx: { chars: { isaura: { trust: 4 } } },
      result: 'You open the folder.',
      branches: [
        { when: { stat: { impact: [3, null] } }, fx: { m: { auth: 4, rep: 4 }, chars: { isaura: { trust: 10, obligation: 10 } }, flags: ['sponsor_backing', 'case_built'] }, result: 'KYC drop-off, funds search, statement downloads. She says, "Good. Bring that to Rohan." It sounds like an order, and a blessing.' },
        { when: { stat: { impact: [1, 2] } }, fx: { m: { rep: 2 }, flags: ['case_started'] }, result: 'She nods at two of your numbers. "Come back with more," she says. It is not a no.' },
        { fx: { m: { rep: -2 }, flags: ['sponsor_cold'] }, result: 'You have ideas, not numbers. She thanks you for your time. The fifteen minutes end in eight.' },
      ],
    },
    right: {
      label: 'Answer with the Design vision', style: 'charm',
      fx: { m: { auth: 1 }, chars: { isaura: { trust: 3 } }, flags: ['sponsor_unsure'] },
      result: 'She says it is a good picture. Then she asks, again, which number moves.',
    },
    lesson: { law: 5, left: 'A name backed by numbers is worth more than a good speech. If you do not have the numbers yet, a short meeting is hard.', right: 'A clear vision is warm and easy to remember. People who write budgets ask what it will change.' },
  },
  {
    id: 'v_charter_prep', title: 'ONE LINE: WHAT DO YOU WANT?', theme: 'ambition',
    char: 'crowd', who: adviser, via: 'call', once: true, story: true, when: { turn: [21, 27] },
    text: 'Two days before the structure meeting, Zara asks what you want out of it, in one line. "Not titles," she says. "The charter: strategy, standards, research, systems, and a seat in the business plan." You can open big, or open with a split.',
    left: {
      label: 'Ask for the overall Design charter', style: 'force',
      fx: { m: { auth: 2 }, stat: { poise: 1 }, flags: ['ask_overall'] },
      result: 'You write it on a card: "One Design charter. Domain leaders own execution." It reads like a decision, not a plea.',
    },
    right: {
      label: 'Offer to split by domain', style: 'pragmatism',
      fx: { m: { loy: 2 }, chars: { varen: { trust: 5 } }, flags: ['ask_split'] },
      result: 'You plan to give Vikram a clear Trading lane and keep standards, research and systems. It is generous. It is also a smaller ask.',
    },
    lesson: { law: 22, left: 'Asking for the whole charter first marks the top of the range. If you open low, you cannot go up.', right: 'Offering a split looks fair and makes a partner of Vikram. Giving ground first can become your best result.' },
  },
  {
    id: 'v_hr_draft', title: 'THE DRAFT CHART ARRIVES', theme: 'secrets',
    char: 'anselm', via: 'email', once: true, story: true, when: { turn: [22, 28] },
    text: [
      { when: { char: { vask: { variant: 'above' } } }, t: 'Neha emails a draft of the Design structure. A dotted box sits above two others. It says "Head of Design (open role)". One of the boxes below is yours. A comment reads "to be discussed".' },
      { when: { char: { vask: { variant: 'owns' } } }, t: 'Neha emails a draft of the Design structure. There is no box for a head of Design at all. Three domain leads report straight to Rohan, and yours is one of them. A comment reads "to be discussed".' },
      { t: 'Neha emails a draft of the Design structure. Two boxes sit under Rohan: one is yours, one is Vikram\'s. Under yours there is no line for research, systems or standards. A comment reads "to be discussed".' },
    ],
    left: {
      label: 'Reply with calm questions', style: 'candour',
      fx: { m: { auth: 1 }, stat: { poise: 1 }, chars: { anselm: { trust: 4 } }, flags: ['draft_questioned'], reveal: ['hr_role_band'] },
      result: 'Your questions are short: who owns standards, research and systems, and what is the growth path? Neha says, kindly, that she will pass them on.',
    },
    right: {
      label: 'Send it straight to Sameer', style: 'force',
      fx: { m: { auth: -2 }, stat: { poise: -1 }, chars: { vask: { resent: 10 }, aldric: { trust: -2 } }, flags: ['escalated_early'] },
      result: 'Sameer is surprised. "Talk to Rohan first," he says. By the afternoon, Rohan knows you went around him.',
    },
    lesson: { law: 39, left: 'Staying calm while you ask hard questions keeps your name clean and gets you real information.', right: 'Stirring the water can make a hidden plan come up. It also makes you the person who made noise.' },
  },
  {
    id: 'v_charter_meeting', title: 'THE STRUCTURE MEETING', theme: 'ambition',
    char: 'vask', others: ['anselm', 'quill'], via: 'meeting', once: true, urgent: true, when: { turn: [25, 29] },
    text: 'The structure meeting. Rohan, Neha, Tara and you in a small room. He puts the draft on the screen. "Let us close this," he says. You can propose one Design charter with strong domain leaders. Or you can accept the structure and negotiate the scope later.',
    left: {
      label: 'Propose one Design charter', style: 'candour',
      fx: { stat: { poise: 1 } },
      result: 'You stand up and say it plainly: one Design vision, one experience strategy, domain leaders who own execution.',
      branches: [
        { when: { stat: { impact: [5, null], poise: [3, null] }, meter: { auth: [55, null] }, flags: ['sponsor_backing'], char: { varen: { trust: [45, null] } }, any: [{ char: { vask: { variant: 'parallel' } } }, { char: { vask: { variant: 'shared' } } }] }, fx: { m: { auth: 10, rep: 5 }, flags: ['charter_overall', 'regent'] }, result: 'Rohan stops, nods slowly. "I did not expect numbers this clear. One Design charter. You own it, and the domain leads report to you."' },
        { when: { stat: { impact: [7, null], poise: [5, null] }, meter: { auth: [55, null] }, flags: ['sponsor_backing'], char: { varen: { trust: [45, null] } } }, fx: { m: { auth: 10, rep: 5 }, flags: ['charter_overall', 'regent'] }, result: 'Rohan is quiet for a long time. Then he says, "I had another plan. Your numbers, and the Managing Director\'s backing, say it is the wrong one. One Design charter. You own it."' },
        { when: { char: { vask: { variant: 'above' } } }, fx: { m: { auth: -4, rep: 2 }, flags: ['charter_above'] }, result: 'He says a Head of Design role will open above both leaders. You may apply. It is the first honest answer you have had in weeks.' },
        { when: { char: { vask: { variant: 'owns' } } }, fx: { m: { auth: -3 }, flags: ['charter_fragmented'] }, result: 'He says Design will work inside Product. Domain leaders will report to him, and you chair a standards guild.' },
        { when: { char: { vask: { variant: 'shared' } } }, fx: { m: { auth: 1 }, flags: ['charter_shared'] }, result: 'He agrees to two portfolios and a shared standards group that you chair. It is a half answer, but it is written down.' },
        { fx: { flags: ['charter_parallel'] }, result: 'Two leaders, both reporting to Rohan. You get standards, research and systems. Vikram gets Trading and Core Banking.' },
      ],
    },
    right: {
      label: 'Accept and negotiate scope later', style: 'pragmatism',
      fx: { m: { auth: -4, loy: -2 }, stat: { poise: -1 }, flags: ['accepted_vague'] },
      result: 'He thanks you for being easy to work with.',
      branches: [
        { when: { char: { vask: { variant: 'above' } } }, fx: { flags: ['charter_above'] }, result: 'He thanks you for being easy. The Head of Design role is posted on Monday. The scope never comes up again.' },
        { when: { char: { vask: { variant: 'owns' } } }, fx: { flags: ['charter_fragmented'] }, result: 'He thanks you for being easy. Domain leads report to him from next week. The scope never comes up again.' },
        { when: { char: { vask: { variant: 'shared' } } }, fx: { flags: ['charter_shared'] }, result: 'He thanks you for being easy. Two portfolios, no shared group. The scope never comes up again.' },
        { fx: { flags: ['charter_parallel'] }, result: 'He thanks you for being easy. Two leaders, no standards role. The scope never comes up again.' },
      ],
    },
    lesson: { law: 34, left: 'Acting like the leader you want to be asks others to treat you that way. It only works if you have proof behind the ask.', right: 'Being easy keeps the room warm. A soft yes now is a hard no later, because scope you do not name belongs to someone else.' },
  },
  {
    id: 'v_final_call', title: 'WHAT WILL YOU BUILD NEXT?', theme: 'timing',
    char: 'aldric', via: 'call', once: true, urgent: true, when: { turn: [29, 30], seen: ['v_charter_meeting'] },
    text: 'Thirty weeks. The structure is on paper. Sameer calls. "Whatever Rohan decided," he says, "the real question is what you want to build next. Stay and make it work, or leave while you still choose the terms?"',
    left: {
      label: 'Stay and build it', style: 'restraint',
      fx: { m: { loy: 2 }, stat: { poise: 1 }, flags: ['stay'] },
      result: 'You say you will stay. He says, "Then do it with numbers, and do it with Vikram."',
    },
    right: {
      label: 'Leave on your own terms', style: 'pragmatism',
      fx: { m: { auth: 1 }, flags: ['leave'] },
      result: 'You say you are ready to hear the outside offer in full.',
      branches: [
        { when: { flags: ['external_offer'] }, fx: { flags: ['leave_offer'] }, result: 'You say you are ready to take the outside role. Sameer is quiet, then says, "I will give you a good reference. I wish I had given you a better seat."' },
        { fx: { flags: ['leave_blank'] }, result: 'You say you are leaving. Sameer asks what the plan is. You do not have one yet, and he can hear it.' },
      ],
    },
    lesson: { law: 47, left: 'Staying is a choice, not a defeat, when the mandate is clear. Build while people are watching.', right: 'Leaving on your own terms works best when you have somewhere to go. Without an offer it can look like running.' },
  },

  // ---- quiet weeks: small repeatable scenes so the deck never runs dry ----
  {
    id: 'v_routine_review_queue', title: 'THREE LINKS WAIT FOR YOUR REVIEW', theme: 'reputation',
    char: 'crowd', who: { name: 'Pooja Menon', role: 'Visual Designer', look: { hue: 320 } }, via: 'figma', fallback: true, cooldown: 6, weight: 0.4,
    text: 'Pooja pings you in Figma. Three flows are waiting for your review before Friday. Two are small. One is the new order ticket, and it touches risk text. You have a leadership prep that evening.',
    left: {
      label: 'Review all three tonight', style: 'restraint',
      fx: { m: { rep: 2, res: -3 }, stat: { craft: 1 } },
      result: 'You finish at eleven. The order ticket had a missing warning. Pooja fixes it before Friday.',
    },
    right: {
      label: 'Review one and trust the others', style: 'pragmatism',
      fx: { m: { loy: 2, res: 1 }, stat: { debt: 1 } },
      result: 'You take the order ticket and hand the others to Meera. They ship on time. One of them has a small spacing bug.',
    },
    lesson: { law: 13, left: 'Doing the checking yourself keeps standards high. It costs your evening, and your people learn to wait for you.', right: 'Trusting your leads builds their strength. A small bug can slip, and you carry it if it grows.' },
  },
  {
    id: 'v_routine_inbox', title: 'A JUNIOR ASKS FOR TEN MINUTES', theme: 'loyalty',
    char: 'crowd', who: { name: 'Aanya Reddy', role: 'Junior Designer', look: { hue: 25 } }, via: 'slack', fallback: true, cooldown: 6, weight: 0.4,
    text: 'Aanya asks if she can have ten minutes about her first big Trading flow. She is unsure about the order of the steps. It is a busy week, and your calendar already has no gaps.',
    left: {
      label: 'Give her the ten minutes', style: 'charm',
      fx: { m: { loy: 3, res: -1 }, stat: { craft: 1 } },
      result: 'Ten minutes become twenty. She leaves with a clear plan and a straighter back.',
    },
    right: {
      label: 'Ask Meera to cover it', style: 'restraint',
      fx: { m: { loy: 1, res: 1 } },
      result: 'Meera is glad to help. Aanya says thank you, and she looks a little disappointed.',
    },
    lesson: { law: 18, left: 'Small attention builds deep loyalty. It costs time you do not have.', right: 'Passing it to a lead grows your team. A junior who wanted you may notice who was not there.' },
  },
  {
    id: 'v_routine_standup', title: 'THE WEEKLY STANDUP RUNS LONG', theme: 'timing',
    char: 'crowd', who: { name: 'Kabir Shah', role: 'Product Designer', look: { hue: 110 } }, via: 'standup', fallback: true, cooldown: 6, weight: 0.4,
    text: 'Kabir\'s update takes twelve minutes. Others check their phones. It is useful, but it is not for the whole room. It has pushed the release plan off the agenda again.',
    left: {
      label: 'Gently wrap it up', style: 'candour',
      fx: { m: { auth: 1 }, stat: { poise: 1 } },
      result: 'You thank him and offer to dig in after. The room breathes again. Kabir looks briefly hurt, then relieved.',
    },
    right: {
      label: 'Let him finish', style: 'charm',
      fx: { m: { loy: 2, res: -1 } },
      result: 'He finishes. The room is quiet, and the release plan moves to next week. Kabir thanks you for listening.',
    },
    lesson: { law: 16, left: 'A calm, short end to a long update keeps respect for your time. Do it with warmth.', right: 'Letting people finish builds trust. Your own agenda pays for it, and others may notice.' },
  },
];
