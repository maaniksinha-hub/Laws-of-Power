// VP Edition, file v4: organisation politics, information and timing (laws 37 to 48).
// Scene ids start with v_p_. Chains: leak, Dhruv favour, resignation, pilot.

export default [
  // ---------- Law 37: spectacle ----------
  {
    id: 'v_p_town_hall_stage', title: 'ONE LINE AT THE ALL-HANDS', theme: 'reputation',
    char: 'vask', via: 'townhall', once: true, when: { turn: [2, 10], rank: [0, 2] },
    text: 'At the all-hands, Rohan says one line about a "new leadership model". He gives no names and no dates. Then he asks if Design wants to add anything. Two hundred people turn to look at you. You have two minutes.',
    left: {
      label: 'Show one number on a slide', style: 'candour',
      fx: { m: { rep: 3, auth: 1 }, stat: { impact: 1, poise: 1 }, chars: { vask: { trust: 2 } }, flags: ['townhall_number'] },
      result: 'You show the 31 percent drop at KYC step 3 and say Design will cut it. The room goes quiet, then nods.',
    },
    right: {
      label: 'Play the vision video', style: 'charm',
      fx: { m: { auth: 2, rep: 1 }, chars: { vask: { suspicion: 2 } } },
      result: 'The video is sleek and people clap.',
      branches: [
        { when: { stat: { impact: [null, 0] } }, fx: { m: { rep: -3 }, stat: { debt: 1 } }, result: 'It looks lovely, but a PM asks what it will change. You have no number to give, and the clapping fades.' },
        { fx: { m: { rep: 2 } }, result: 'The video lands well, and your numbers from earlier back it up. People remember the picture and the proof.' },
      ],
    },
    lesson: { law: 37, left: 'A small, clear show with proof stays in memory. The number keeps the moment honest, and it ties Design to what the business cares about.', right: 'A polished show wins the room fast. Without proof it fades, and people may feel you are selling a picture instead of a plan.' },
  },

  // ---------- Law 38: fit in, think for yourself (ritual) ----------
  {
    id: 'v_p_hallway_chat', title: 'COFFEE MACHINE TALK', theme: 'secrets',
    char: 'crowd', who: { name: 'Rahul Desai', role: 'Product Manager, Trading', look: { hue: 35 } }, via: 'oneonone',
    cooldown: 20, when: { turn: [3, 30] },
    text: 'Rahul catches you by the coffee machine. He says people are guessing who will report to whom. He asks what you really think. Two PMs nearby are listening, and a story could be built from your answer.',
    left: {
      label: 'Share a light, safe view', style: 'charm',
      fx: { m: { loy: 1 }, stat: { poise: 1 } },
      result: 'You say you like clear lines and good partners. Everyone smiles and the chat moves on.',
      branches: [
        { when: { meter: { loy: [60, null] } }, fx: { m: { loy: 2, rep: 1 } }, result: 'You joke that nobody knows the plan yet, including you. The laugh carries, and your calm travels round the floor.' },
        { when: { flags: ['dhruv_asked'] }, fx: { chars: { ysolde: { suspicion: 3 } } }, result: 'You keep it light. By evening, a softer version of your words has reached Rohan\'s office.' },
        { fx: { m: { rep: 1 } }, result: 'Your words are too safe to be repeated, which is what you wanted.' },
      ],
    },
    right: {
      label: 'Listen and ask back', style: 'restraint',
      fx: { stat: { poise: 1 }, m: { rep: 1 } },
      result: 'You ask Rahul what he hears from the Trading side. He talks for ten minutes and you learn a lot.',
      branches: [
        { when: { stat: { poise: [3, null] } }, fx: { stat: { impact: 1 }, chars: { vask: { trust: 1 } } }, result: 'Rahul tells you Trading wants faster order flows, not new titles. You now have a business reason to use in your plan.' },
        { fx: { chars: { crowd: { trust: 1 } } }, result: 'You learn who is worried and who is hopeful. Nobody learns what you think.' },
      ],
    },
    lesson: { law: 38, left: 'Fitting in with easy talk keeps you liked and safe. The risk is that you say nothing real and people start to guess your view for you.', right: 'Listening while others talk shows you the mood and protects your own view. The risk is looking guarded if it is all you ever do.' },
  },

  // ---------- Law 39: do not react to bait (chain) ----------
  {
    id: 'v_p_chat_leak', title: 'A CHART IN THE TEAM CHAT', theme: 'fear',
    char: 'crowd', who: { name: 'Sana Qureshi', role: 'Content Designer', look: { hue: 300 } }, via: 'slack',
    once: true, when: { turn: [6, 20] },
    text: 'A screenshot spreads in the team chat. It shows a draft org chart with Vikram\'s name above yours. Nobody knows who made it. Three designers message you, asking if it is true.',
    left: {
      label: 'Stay calm and check facts', style: 'restraint',
      fx: { m: { rep: 1, loy: 1 }, stat: { poise: 1 }, flags: ['leak_checked'], queue: [{ id: 'v_p_leak_trace', delay: 2 }] },
      result: 'You tell the three designers you will find out and say nothing in the group chat. A few feel unsure, but nobody sees you flinch.',
    },
    right: {
      label: 'Post a firm note to everyone', style: 'force',
      fx: { m: { auth: 2, loy: -2 }, stat: { poise: -1 }, chars: { vask: { suspicion: 3 } } },
      result: 'You write that leaks hurt trust and ask who made the chart. The chat goes silent, and people wonder why it shook you.',
    },
    lesson: { law: 39, left: 'Staying calm when someone stirs the water keeps your head clear. You can check the source before you decide what to do.', right: 'A loud reply feels strong but it shows the bait worked. It also tells everyone how much you fear the answer.' },
  },
  {
    id: 'v_p_leak_trace', title: 'WHERE THE CHART CAME FROM', theme: 'secrets',
    char: 'ysolde', via: 'slack', once: true, when: { flags: ['leak_checked'] },
    text: 'Dhruv checked the file history. The chart began as a "what if" slide in a Product workshop, and a draft link got shared by mistake. It is not a plan. He says he can also tell you who opened it first.',
    left: {
      label: 'Tell the team what you found', style: 'candour',
      fx: { m: { loy: 3, rep: 2 }, stat: { poise: 1 }, chars: { ysolde: { trust: 2 } } },
      result: 'You post the plain facts: a workshop slide, no decision, and no date yet. Your leads relax. You also say you will press for a date.',
    },
    right: {
      label: 'Ask Dhruv for the names', style: 'guile',
      fx: { m: { auth: 1 }, stat: { poise: -1 }, chars: { ysolde: { obligation: 6 }, vask: { suspicion: 2 } } },
      result: 'Dhruv gives you three names. Now you know more, but you also owe him, and you may look at those people differently.',
    },
    lesson: { law: 39, left: 'Checking facts first turned a scare into a small story. Sharing it calms the team and builds your name as a steady leader.', right: 'Names can feel like power. They can also pull you into a hunt, and you owe the person who gave them to you.' },
  },

  // ---------- Law 40: nothing is free (chain) ----------
  {
    id: 'v_p_free_help', title: 'DHRUV OFFERS A FAVOUR', theme: 'secrets',
    char: 'ysolde', via: 'oneonone', once: true, when: { turn: [4, 16] },
    text: 'Dhruv stops at your desk. He can move your name up Rohan\'s planning list. He can also tell you what he hears in Tara\'s office. "No charge," he smiles. "Just friends helping friends."',
    left: {
      label: 'Say yes to the tip', style: 'pragmatism',
      fx: { m: { auth: 1 }, chars: { ysolde: { obligation: 8, trust: 2 } }, flags: ['dhruv_asked'], queue: [{ id: 'v_p_dhruv_price', delay: 4 }] },
      result: 'Dhruv gives you three useful lines about the planning cycle. You thank him, and he writes something in his notebook.',
    },
    right: {
      label: 'Thank him, ask Tara yourself', style: 'candour',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { quill: { trust: 2 }, ysolde: { suspicion: 2 } } },
      result: 'You message Tara for time, in plain words. It is slower, but nobody can say you got the slot through a back door.',
    },
    lesson: { law: 40, left: 'A free tip can save weeks. The cost comes later, as a favour you did not choose and a person who knows what you asked.', right: 'Asking directly costs time but leaves you owing no one. Turn down every favour, though, and people will stop offering real help.' },
  },
  {
    id: 'v_p_dhruv_price', title: 'DHRUV NAMES HIS PRICE', theme: 'negotiation',
    char: 'ysolde', via: 'slack', once: true, when: { flags: ['dhruv_asked'] },
    text: 'Dhruv writes in chat. His Design Ops tool budget is on Rohan\'s cut list. He asks you to say it is "vital" in the next planning meeting. He reminds you, kindly, of the tips he gave you.',
    left: {
      label: 'Back it only if numbers fit', style: 'candour',
      fx: { m: { rep: 1 }, stat: { poise: 1, impact: 1 }, chars: { ysolde: { obligation: -6, resent: 3 } } },
      result: 'You ask for the usage numbers first. They are good, so you back the tool with data. Dhruv is a little cool, but the debt is cleared.',
    },
    right: {
      label: 'Say it is vital, repay him', style: 'pragmatism',
      fx: { m: { res: 2, rep: -1 }, chars: { ysolde: { obligation: -8, trust: 3 } }, stat: { debt: 1 } },
      result: 'The budget survives. Dhruv is happy, and Rohan\'s office notes that you speak up without numbers.',
    },
    lesson: { law: 40, left: 'You paid the favour back on your own terms, with facts. It cost some warmth, and it kept your word worth something.', right: 'Repaying in kind keeps a useful friend. It also teaches the room that your word can be bought with a tip.' },
  },

  // ---------- Law 41: great man's shoes ----------
  {
    id: 'v_p_vikram_shoes', title: 'VIKRAM AND MEERA\'S CRIT', theme: 'rivalry',
    char: 'varen', via: 'meeting', once: true, when: { turn: [12, 26] },
    text: 'Vikram will run the Trading design crit that Meera built over two years. The team loves it. He asks for your advice. "I plan to reset the whole format in week one," he says. "A clean start."',
    left: {
      label: 'Keep her crit for a month', style: 'candour',
      fx: { m: { loy: 3, rep: 1 }, stat: { craft: 1 }, chars: { kovane: { trust: 3 }, varen: { trust: 2 } } },
      result: 'You suggest he learn the crit first and change it with the team. He agrees.',
      branches: [
        { when: { char: { varen: { variant: 'climber' } } }, fx: { chars: { varen: { suspicion: 3 } } }, result: 'He nods, but you can tell he is not pleased. He wanted a clean break, and now he has a gentle brake.' },
        { fx: { chars: { varen: { trust: 2 } } }, result: 'He smiles. "That is good advice. I will ask Meera to co-run the first one."' },
      ],
    },
    right: {
      label: 'Back his fresh start', style: 'charm',
      fx: { m: { auth: 1, loy: -4 }, chars: { varen: { trust: 4 }, kovane: { resent: 6, fear: 4 } } },
      result: 'Vikram resets the crit in week one. Meera hears it from a junior designer first, and stops speaking up in the room.',
    },
    lesson: { law: 41, left: 'Respecting what a loved leader built lets the newcomer win the team slowly. It costs him a little speed, but he keeps the room.', right: 'A clean start looks bold. It can also feel like an insult to the people who loved the old way, and they remember who allowed it.' },
  },

  // ---------- Law 42: the one leading the trouble ----------
  {
    id: 'v_p_shepherd_arjun', title: 'THE NOTE ABOUT REPORTING LINES', theme: 'rivalry',
    char: 'rask', via: 'slack', once: true, when: { turn: [8, 24] },
    text: 'A quiet note asks Rohan to publish the reporting lines for Design. Five designers and leads signed it. Everyone says Arjun wrote it. He just posted a thumbs-up under your last update, smiling.',
    left: {
      label: 'Ask Arjun what he hears', style: 'candour',
      fx: { m: { loy: 2 }, stat: { poise: 1 }, chars: { rask: { trust: 3 } } },
      result: 'Arjun admits he wrote it, and says people are scared. He asks if you will push for a date. You promise to try.',
      branches: [
        { when: { meter: { auth: [55, null] } }, fx: { m: { auth: 2 }, flags: ['arjun_aligned'] }, result: 'Arjun asks what he can do to help. You ask him to lead one domain talk with you. He says yes, and the note quietly stops.' },
        { fx: { chars: { rask: { ambition: 3 } } }, result: 'Arjun thanks you but keeps his options open. You have a friend today, and a weathervane tomorrow.' },
      ],
    },
    right: {
      label: 'Take him off the planning thread', style: 'force',
      fx: { m: { auth: 2, loy: -4 }, stat: { poise: -1 }, chars: { rask: { resent: 8, trust: -5 } } },
      result: 'The note stops. But the five who signed it now know what happens to a name, and they stop telling you things.',
    },
    lesson: { law: 42, left: 'Talking to the person at the heart of the trouble solves the cause. You can often turn a leader of worry into a helper.', right: 'Removing the lead can end the noise fast. Without proof it looks like punishment, and the group will work in secret.' },
  },

  // ---------- Law 43: hearts and minds (chain) ----------
  {
    id: 'v_p_resignation', title: 'AANYA WANTS TO LEAVE', theme: 'loyalty',
    char: 'crowd', who: { name: 'Aanya Reddy', role: 'Junior Designer, Trading', look: { hue: 330 } }, via: 'oneonone',
    once: true, when: { turn: [6, 22] },
    text: 'Aanya closes the door and says she got an offer from a fintech startup. She is not sure about her future under the new structure. She likes the team. She does not like not knowing.',
    left: {
      label: 'Listen, then plan her path', style: 'charm',
      fx: { m: { loy: 3, res: -1 }, stat: { craft: 1 }, flags: ['team_backing', 'aanya_stays'], queue: [{ id: 'v_p_aanya_after', delay: 4 }] },
      result: 'You listen for an hour. You write down two things you can promise: a mentor and a project of her own. She says she will stay and think.',
    },
    right: {
      label: 'Match the offer with a title', style: 'pragmatism',
      fx: { m: { res: -3, loy: 1 }, stat: { debt: 1 } },
      result: 'She accepts the new title. Two other juniors hear about it by lunch and ask for the same.',
    },
    lesson: { law: 43, left: 'Real time and a clear path reach a person\'s heart. The risk is that you promise what the structure may not let you give.', right: 'A fast counter-offer saves a seat today. It teaches others that threats get rewards, and it never answers her real worry.' },
  },
  {
    id: 'v_p_aanya_after', title: 'THE TEAM ASKS ABOUT THE PLAN', theme: 'loyalty',
    char: 'crowd', who: { name: 'Aanya Reddy', role: 'Junior Designer, Trading', look: { hue: 330 } }, via: 'slack',
    once: true, when: { flags: ['aanya_stays'] },
    text: 'Aanya stayed. She now says the whole team is asking about the structure. They want to hear it from you. "Even if you do not know everything," she adds. "Just do not tell us it is fine."',
    left: {
      label: 'Say what you know and do not', style: 'candour',
      fx: { m: { loy: 4, rep: 1 }, stat: { poise: 1 } },
      result: 'You tell the team the plan is not set. You have asked for a date, and you will share what you learn each Friday. People look relieved.',
    },
    right: {
      label: 'Promise nothing will change', style: 'charm',
      fx: { m: { loy: 2, rep: -1 }, chars: { vask: { suspicion: 2 } } },
      result: 'The room cheers. But you do not know that it is true, and one question from a sharp designer could make it fall apart.',
    },
    lesson: { law: 46, left: 'Admitting what you do not know makes you easier to trust. Your team can handle an open gap better than a bright promise.', right: 'A perfect promise soothes the room today. If the structure changes, the team will remember who said it would not.' },
  },

  // ---------- Law 43: recruited lead ----------
  {
    id: 'v_p_meera_recruited', title: 'ISHA CALLS ABOUT YOUR LEADS', theme: 'loyalty',
    char: 'sabel', via: 'call', once: true, when: { turn: [14, 28] },
    text: 'Isha calls. She says she is "speaking with a few design leads" about a head role at a bigger firm. She will not name them. Meera mentioned that Isha had messaged her, and then said nothing more.',
    left: {
      label: 'Talk to Meera first', style: 'candour',
      fx: { m: { loy: 3 }, stat: { poise: 1 }, chars: { kovane: { trust: 5, fear: -3 } }, flags: ['meera_reassured'] },
      result: 'You ask Meera what she wants from the next year. She says she wants Trading to stay hers. You promise to fight for a clear role, and mean it.',
    },
    right: {
      label: 'Ask Isha for the names', style: 'pragmatism',
      fx: { stat: { poise: -1 }, chars: { sabel: { suspicion: 3 } } },
      result: 'Isha laughs. "I never give names." You learn nothing, and she now knows you are worried.',
      branches: [
        { when: { char: { sabel: { variant: 'honest' } } }, fx: { chars: { sabel: { trust: 3 } } }, result: 'Isha says no names, but she is kind: "If I call your leads, I will tell you first." It is not much, but it is honest.' },
        { fx: { m: { rep: -1 } }, result: 'Isha laughs. "I never give names." You learn nothing, and she knows you are worried.' },
      ],
    },
    lesson: { law: 43, left: 'Winning a lead\'s heart with a clear promise is the best guard against a recruiter. Do not promise what you cannot deliver.', right: 'Asking an outsider for names only shows fear. A lead who feels watched is more likely to listen to the recruiter.' },
  },

  // ---------- Law 44: mirror ----------
  {
    id: 'v_p_mirror_tara', title: '"LET US FIND TIME SOON"', theme: 'negotiation',
    char: 'quill', via: 'calendar', once: true, when: { turn: [3, 22] },
    text: 'You asked Tara for thirty minutes with Rohan on the structure. She replies: "Rohan is swamped, but let us find time soon." Her tone is warm. Her calendar is full for three weeks.',
    left: {
      label: 'Repeat it, ask for a date', style: 'restraint',
      fx: { stat: { poise: 1 }, m: { rep: 1 } },
      result: 'You write: "Soon works. Which day should I hold?" You say it kindly, and the question is hard to dodge.',
      branches: [
        { when: { char: { quill: { variant: 'friendly' } } }, fx: { chars: { quill: { trust: 4 } } }, result: 'Tara sends a slot on Thursday at five, and adds: "Bring the one-page version." She is on your side.' },
        { fx: { m: { auth: 1 } }, result: 'Tara gives you a Friday slot, ten days away. It is still a date you can plan around.' },
      ],
    },
    right: {
      label: 'Accept and wait', style: 'charm',
      fx: { m: { auth: -2 }, stat: { poise: -1 }, flags: ['slot_delayed'] },
      result: 'You reply "No rush." Three weeks pass. The plan moves on in the meantime, and nobody asks for your input.',
    },
    lesson: { law: 44, left: 'Using her own words back, with a simple question, makes a vague answer into a real one. It stays calm and it cannot be called pushy.', right: 'Accepting "soon" keeps the peace for now. A vague time is how a no is given without anyone saying it.' },
  },

  // ---------- Law 45: change in steps (ritual and chain) ----------
  {
    id: 'v_p_weekly_sync', title: 'YOUR WEEKLY SYNC WITH ROHAN', theme: 'timing',
    char: 'vask', via: 'standup', cooldown: 20, when: { turn: [4, 30] },
    text: 'Weekly sync with Rohan\'s office. Tara reads five items. Rohan joins for ten minutes and asks what you need from him. You have one chance to ask for something. It is easy to ask for too much.',
    left: {
      label: 'Bring one small clear ask', style: 'restraint',
      fx: { m: { auth: 1 }, stat: { poise: 1 } },
      result: 'You ask for a decision date on one open role. Rohan says yes and Tara writes it down.',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { auth: 2, rep: 1 }, chars: { vask: { trust: 3 } } }, result: 'You back your ask with last month\'s numbers. Rohan says yes and sends the date in writing before you leave the room.' },
        { when: { char: { vask: { variant: 'above' } } }, fx: { chars: { vask: { suspicion: 2 } } }, result: 'Rohan agrees, but he smiles a little too quickly. You note that he says "for now" twice.' },
        { fx: { chars: { vask: { trust: 1 } } }, result: 'Rohan says yes. It is small, but a small yes in writing is better than a big maybe.' },
      ],
    },
    right: {
      label: 'Ask for the whole structure', style: 'force',
      fx: { stat: { poise: -1 }, chars: { vask: { suspicion: 2 } } },
      result: 'Rohan says it is on his list and he will "align soon". Tara moves to the next item.',
      branches: [
        { when: { stat: { poise: [3, null] } }, fx: { m: { auth: 2 }, stat: { poise: 1 } }, result: 'Your calm tone works. Rohan says he will share a first view in two weeks, and Tara adds it to the board.' },
        { fx: { m: { auth: -1 } }, result: 'It sounds like worry, not planning. The sync ends with no date.' },
      ],
    },
    lesson: { law: 45, left: 'A small ask is easy to say yes to, and each yes builds the next one. It may feel slow when the big question stays open.', right: 'Asking for everything shows how much you want it. A big ask is easy to put off, and a hard one to answer in ten minutes.' },
  },
  {
    id: 'v_p_step_pilot', title: 'SIX DOMAINS OR ONE', theme: 'timing',
    char: 'vask', via: 'meeting', once: true, when: { turn: [5, 14], rank: [0, 2] },
    text: 'Rohan reads your domain-led plan with six domains. He says it is clear but big. "What do you want me to approve this month?" he asks. You can ask for the whole plan, or one domain to start.',
    left: {
      label: 'Pilot Account Opening first', style: 'pragmatism',
      fx: { m: { auth: 1, rep: 1 }, stat: { impact: 1, poise: 1 }, flags: ['pilot_started'], queue: [{ id: 'v_p_pilot_win', delay: 5 }] },
      result: 'Rohan says yes, with a smile of relief. You have five weeks and a clean number to hit.',
    },
    right: {
      label: 'Ask for all six domains', style: 'force',
      fx: { m: { auth: 2, res: -2 }, stat: { poise: -1 }, chars: { vask: { suspicion: 4 } } },
      result: 'Rohan says he will think about it. Tara asks for a short note on who leads each one, and you see the problem.',
      branches: [
        { when: { char: { vask: { variant: 'owns' } } }, fx: { chars: { vask: { suspicion: 3 } } }, result: 'Rohan hears six leaders and goes quiet. He says it is a lot of structure for one team.' },
        { fx: { m: { rep: 1 } }, result: 'Rohan nods. He likes the clarity but not the speed, and says he will return to it later.' },
      ],
    },
    lesson: { law: 45, left: 'One pilot proves the idea with little risk. If it works, the next step is easier to ask for than the first.', right: 'The full plan shows your vision. It also looks like a land grab, and it gives people a reason to say not yet.' },
  },
  {
    id: 'v_p_pilot_win', title: 'THE PILOT WORKED', theme: 'opportunity',
    char: 'vask', via: 'meeting', once: true, when: { flags: ['pilot_started'] },
    text: 'The Account Opening pilot cut the KYC step 3 drop-off from 31 to 24 percent. Rohan is pleased. "Great," he says. "What else do you want?" The room is warm, and you could ask for almost anything.',
    left: {
      label: 'Thank him and stop there', style: 'restraint',
      fx: { m: { rep: 3, auth: 1 }, stat: { impact: 1, poise: 1 }, chars: { vask: { trust: 4 } } },
      result: 'You thank the team and ask for a review of the next domain in a month. Rohan says he likes a leader who does not push.',
    },
    right: {
      label: 'Ask for Trading as well', style: 'force',
      fx: { m: { auth: 2 }, stat: { poise: -1 }, chars: { vask: { suspicion: 5 }, varen: { fear: 5 } } },
      result: 'The warm mood cools. Rohan says Trading is "a bigger conversation" and the next sync is very short.',
    },
    lesson: { law: 47, left: 'Stopping at a clean win builds trust and keeps the win safe. The next ask can come when you are not still celebrating.', right: 'A win can make you bold. Asking for more at once turns a gift into a demand, and may cost the good will you just earned.' },
  },

  // ---------- Law 46: not too perfect ----------
  {
    id: 'v_p_not_perfect', title: 'THE REVIEW DECK HAS NO MISSES', theme: 'reputation',
    char: 'aldric', via: 'oneonone', once: true, when: { turn: [16, 30], rank: [1, 4] },
    text: 'Sameer reads your leadership review deck. Every slide is a win. "It is a good deck," he says. "But Nandini reads these. When there are no misses, people stop believing the wins. What went wrong this quarter?"',
    left: {
      label: 'Add one honest miss', style: 'candour',
      fx: { m: { rep: 3, auth: 1 }, stat: { impact: 1, poise: 1 }, chars: { aldric: { trust: 4 } } },
      result: 'You add one slide: the Wealth test that missed its goal, and what you learned. Sameer smiles. "Now I believe the rest."',
    },
    right: {
      label: 'Keep the deck as it is', style: 'charm',
      fx: { m: { rep: 1 }, stat: { poise: -1 }, chars: { aldric: { suspicion: 3 } } },
      result: 'The deck goes out clean. A few leaders ask quietly whether the numbers are rounded up.',
    },
    lesson: { law: 46, left: 'One honest miss makes your wins easier to believe. Use it to show learning, not to look humble for show.', right: 'A perfect deck feels safe to send. It invites doubt, and it gives rivals a reason to look for the missing part.' },
  },

  // ---------- Law 48: formlessness ----------
  {
    id: 'v_p_budget_freeze', title: 'THE BUDGET FREEZE', theme: 'scarcity',
    char: 'vask', via: 'email', once: true, when: { turn: [12, 26], rank: [0, 3] },
    text: 'An email from Rohan: all new headcount is frozen until next quarter. Your plan counted on three hires, and one of them was a domain lead. He adds only: "I know this is hard. Let us stay flexible."',
    left: {
      label: 'Recut the plan around the freeze', style: 'pragmatism',
      fx: { m: { res: 2, auth: 1, rep: 1 }, stat: { impact: 1, poise: 1 }, flags: ['plan_recut'] },
      result: 'By next day you send a new version. It uses current people, merges two domains for now, and keeps the charter. Rohan replies with one word: "Good."',
    },
    right: {
      label: 'Defend the original plan', style: 'force',
      fx: { m: { auth: -2, loy: 1 }, stat: { poise: -1 }, chars: { vask: { suspicion: 3 } } },
      result: 'You argue that the freeze should not touch Design. Rohan listens, but the freeze stays.',
    },
    lesson: { law: 48, left: 'Changing shape fast keeps the goal alive when the ground moves. The risk is giving up values, so keep the charter fixed and change the route.', right: 'Holding to the plan feels loyal to your team. It makes you look stuck when the rules change, and it shows that you bend only your way.' },
  },

  // ---------- Law 47: say less ----------
  {
    id: 'v_p_offsite_silence', title: 'NANDINI WATCHES AT THE OFFSITE', theme: 'timing',
    char: 'isaura', via: 'meeting', once: true, when: { turn: [18, 30], rank: [1, 4] },
    text: 'At the leadership offsite, Rohan asks Design how it helps the numbers. You have a strong answer. At the back of the room, Nandini says nothing and watches. Your ten minutes are open.',
    left: {
      label: 'Answer in two lines and stop', style: 'restraint',
      fx: { m: { rep: 3, auth: 2 }, stat: { impact: 1, poise: 1 }, chars: { isaura: { trust: 4 } } },
      result: 'You give the drop-off number and the next target, then stop. Nandini writes something down, and the room is still.',
    },
    right: {
      label: 'Use the whole ten minutes', style: 'charm',
      fx: { m: { rep: 1 }, stat: { poise: -1 } },
      result: 'You walk through every project. People check their phones.',
      branches: [
        { when: { stat: { impact: [3, null] } }, fx: { m: { rep: 2 }, chars: { isaura: { trust: 2 } } }, result: 'It is long, but your numbers hold the room. Nandini nods once, near the end.' },
        { fx: { m: { rep: -1 } }, result: 'By minute eight, the best points are lost, and Rohan cuts in to move on.' },
      ],
    },
    lesson: { law: 47, left: 'Saying just enough leaves people wanting more, and shows you know what matters. Stopping early can cost a point you meant to make.', right: 'Using all the time feels thorough. A long answer buries the one number the powerful person came to hear.' },
  },
];
