// VP Edition, file v2: working with Product, the business and your own leads (laws 13 to 24).
export default [
  {
    id: 'v_c_roadmap_planning', title: 'ROADMAP PLANNING WITH PRODUCT', theme: 'negotiation',
    char: 'quill', via: 'calendar', cooldown: 20, when: { turn: [4, 30] },
    text: 'Tara has booked the quarterly roadmap session. Product wants fourteen items. Design can do about nine well. Rohan will listen, but only to the people who bring a reason. You get ten minutes, and the list is long.',
    left: {
      label: 'Show what Product gains', style: 'pragmatism',
      fx: { m: { rep: 2 }, stat: { impact: 1 }, chars: { vask: { trust: 2 } } },
      branches: [
        { when: { stat: { impact: [3, null] } }, fx: { m: { auth: 3, res: 2 }, stat: { impact: 1 } }, result: 'You show last quarter\'s numbers. Fewer rework tickets, a better sign-up rate. Rohan cuts three items and adds two designers to the plan.' },
        { when: { meter: { loy: [null, 40] } }, fx: { m: { res: 1 } }, result: 'Your case is clear, but your leads look tired in the room. Product trims two items and no more.' },
        { result: 'You show Product what each cut item would cost them in rework. Rohan trims four items and writes down your reasons.' },
      ],
    },
    right: {
      label: 'Ask for patience and trust', style: 'candour',
      fx: { m: { loy: 2, res: -2 }, stat: { poise: 1 } },
      branches: [
        { when: { char: { vask: { trust: [65, null] } } }, fx: { m: { res: 2 } }, result: 'Rohan likes you and gives you two weeks of slack. It is a favour, not a plan, and he will remember it.' },
        { result: 'You say the team is stretched. Everyone nods and nothing changes. The list stays at fourteen and your people work late.' },
      ],
    },
    lesson: { law: 13, left: 'Showing Product its own gain gets a real yes. The risk is that every ask then becomes a trade, with nothing given freely.', right: 'Asking for kindness feels honest and warms the team. But goodwill is thin, and it rarely cuts a list or adds a person.' },
  },
  {
    id: 'v_c_headcount_ask', title: 'MEERA ASKS FOR ONE MORE DESIGNER', theme: 'scarcity',
    char: 'kovane', via: 'oneonone', once: true, when: { turn: [5, 16], rank: [0, 2] },
    text: 'Meera asks quietly after the sync. Trading has three live projects and two designers. She does not complain, but she says she cannot hold the quality bar like this. She would like one more person by next quarter.',
    left: {
      label: 'Take it to Rohan with numbers', style: 'pragmatism',
      fx: { m: { loy: 3, rep: 1 }, stat: { impact: 1 }, chars: { kovane: { trust: 4 } }, flags: ['headcount_pushed'], queue: [{ id: 'v_c_headcount_answer', delay: 3 }] },
      result: 'You build one page. Order ticket errors, release delays, Meera\'s three projects. You send it to Rohan, and tell Meera you did.',
    },
    right: {
      label: 'Ask her to wait a quarter', style: 'restraint',
      fx: { m: { res: 1, loy: -2 }, chars: { kovane: { trust: -3, resent: 3 } }, flags: ['headcount_held'], queue: [{ id: 'v_c_headcount_answer', delay: 3 }] },
      result: 'You say the budget is not open yet. Meera nods. She does not argue, and that is worse.',
    },
    lesson: { law: 13, left: 'You show the business what it gains from one more designer, and your lead sees you fight for her. The risk is a no that you now own.', right: 'You protect your budget and your standing with Rohan for now. But a loyal lead learns that her need is not your first need.' },
  },
  {
    id: 'v_c_headcount_answer', title: 'ROHAN ANSWERS ON HEADCOUNT', theme: 'negotiation',
    char: 'vask', via: 'slack', once: true, when: { flags: ['headcount_pushed'] },
    text: 'Rohan replies in Slack late at night. He likes the numbers. He says he may find one role, but it may be shared with the new Trading leader. He does not say when he will decide. He ends with "let us align soon".',
    left: {
      label: 'Ask for a date in writing', style: 'candour',
      fx: { m: { auth: 2 }, stat: { poise: 1 }, chars: { vask: { suspicion: 3 } } },
      branches: [
        { when: { char: { vask: { variant: 'above' } } }, fx: { m: { auth: 1 } }, result: 'He gives you a date, two weeks out. The reply is a little too quick and a little too smooth. You note it.' },
        { result: 'He names the planning day. You write it in your notes and reply with a thank you and the date.' },
      ],
    },
    right: {
      label: 'Say thanks and wait', style: 'charm',
      fx: { m: { loy: -1 }, stat: { poise: -1 }, flags: ['headcount_no_date'] },
      result: 'You thank him. Weeks pass with no date. When Meera asks, you have nothing to tell her.',
    },
    lesson: { law: 13, left: 'A clear request for a date turns goodwill into something you can hold. It can feel pushy to a boss who likes things soft.', right: 'Saying thanks keeps the mood light. But a kind reply without a date is not an answer, and your lead will notice.' },
  },
  {
    id: 'v_c_vikram_welcome', title: 'VIKRAM\'S FIRST WEEK', theme: 'rivalry',
    char: 'varen', via: 'oneonone', once: true, when: { seen: ['v_meet_vikram'], turn: [8, 24] },
    text: 'Vikram has been here three days. Nobody has shown him the Figma files or the team wiki. He sits near Trading, quiet and watchful. Dhruv offers to find out what Rohan has promised him. Or you can ask Vikram yourself.',
    left: {
      label: 'Take him to coffee and ask', style: 'candour',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { varen: { trust: 8, suspicion: -3 } }, flags: ['vikram_welcomed'], queue: [{ id: 'v_c_vikram_first_win', delay: 4 }] },
      branches: [
        { when: { char: { varen: { variant: 'partner' } } }, fx: { chars: { varen: { trust: 6 } } }, result: 'He opens up. He wants to build, he says, not fight. He asks how your domain plan works, and writes it down.' },
        { result: 'He is polite and says little. But he comes to the next sync, and he asks one good question about order tickets.' },
      ],
    },
    right: {
      label: 'Let Dhruv dig and keep distance', style: 'guile',
      fx: { m: { loy: -1, rep: -1 }, stat: { poise: -1 }, chars: { varen: { trust: -6, suspicion: 8 }, ysolde: { obligation: 4 } }, flags: ['vikram_frozen'], queue: [{ id: 'v_c_vikram_first_win', delay: 4 }] },
      result: 'Dhruv brings back a few facts. Vikram hears you asked around, and he starts to copy Rohan on every note.',
    },
    lesson: { law: 14, left: 'Asking him straight builds trust and shows you what he wants. The cost is an hour, and an answer you may not like.', right: 'Quiet digging gives you facts fast. But he will learn you did it, and it makes the cold start a war. Watch for those who ask you prying questions too.' },
  },
  {
    id: 'v_c_vikram_first_win', title: 'VIKRAM\'S FIRST WIN IN TRADING', theme: 'reputation',
    char: 'varen', via: 'review', once: true, when: { turn: [11, 26] },
    text: 'The new order ticket test is in. Trade errors fell by a fifth. Vikram led the idea, but Meera\'s team built most of it. Rohan has asked who should present. The business will remember the face on that slide.',
    left: {
      label: 'Share the stage with both', style: 'charm',
      fx: { m: { auth: 2, loy: 2 }, stat: { impact: 1, poise: 1 }, chars: { varen: { trust: 8 }, kovane: { trust: 3 } } },
      branches: [
        { when: { flags: ['vikram_frozen'] }, fx: { m: { auth: -1 } }, result: 'Vikram looks surprised, then careful. He thanks Meera by name, but the earlier chill is still there.' },
        { result: 'You put Vikram, Meera and the numbers on one slide. Rohan notices that Design spoke as one team.' },
      ],
    },
    right: {
      label: 'Present it yourself', style: 'force',
      fx: { m: { auth: 2, loy: -3 }, stat: { poise: -1 }, chars: { varen: { resent: 8, trust: -5 }, kovane: { resent: 3 } } },
      result: 'The room sees you in front of a good result. Vikram says nothing. Meera\'s team notes who was left off the slide.',
    },
    lesson: { law: 24, left: 'Sharing credit shows Rohan a Design team that works as one, and it makes Vikram a partner. You give up the single spotlight.', right: 'Taking the stage keeps your face in front of the business. But a newcomer you cut out will remember it, and so will your own team.' },
  },
  {
    id: 'v_c_vikram_flow_clash', title: 'TWO WAYS TO BUILD THE ORDER FLOW', theme: 'rivalry',
    char: 'varen', via: 'crit', once: true, when: { turn: [14, 29], seen: ['v_c_vikram_first_win'] },
    others: ['kovane'],
    text: 'Vikram wants a one-tap order flow with the risk banner after the tap. Meera wants the banner first. Compliance sides with Meera. Vikram says in the crit that her flow is slow, and the room goes very quiet.',
    left: {
      label: 'Test both and write it down', style: 'candour',
      fx: { m: { rep: 2, loy: 1 }, stat: { craft: 1, impact: 1, poise: 1 }, chars: { varen: { trust: 4 }, kovane: { trust: 2 } } },
      branches: [
        { when: { char: { varen: { variant: 'climber' } } }, fx: { chars: { varen: { suspicion: 5 } } }, result: 'The test favours the banner first, by a little. Vikram accepts it in the room, but his notes to Rohan are sharper that night.' },
        { result: 'You run both for a week. The data picks a mix, and both leads sign the one-page note. The fight is over for good.' },
      ],
    },
    right: {
      label: 'Back Meera and close the debate', style: 'force',
      fx: { m: { loy: 2, rep: -2 }, stat: { poise: -1 }, chars: { kovane: { trust: 4 }, varen: { resent: 10, trust: -8 } } },
      result: 'Meera\'s flow wins by order of the VP. Vikram agrees without a word. He goes to Rohan the same afternoon.',
    },
    lesson: { law: 15, left: 'A test and a written end to the matter fixes the real cause, so the fight cannot come back. It takes a week and may not suit both leads.', right: 'Crushing the other side ends the debate today. But a strong newcomer who loses in public will look for another way to win.' },
  },
  {
    id: 'v_c_stay_away_review', title: 'YOU SKIP THE TRADING REVIEW', theme: 'timing',
    char: 'kovane', via: 'review', once: true, when: { turn: [6, 22] },
    text: 'You have spoken first at every review for months. Designers wait for your note before they speak. Meera says the team could run Thursday\'s review without you. You can stay or step out.',
    left: {
      label: 'Skip it and read the notes', style: 'restraint',
      fx: { m: { loy: 2 }, stat: { craft: 1 }, chars: { kovane: { trust: 3 } }, flags: ['review_delegated'] },
      branches: [
        { when: { meter: { rep: [55, null] } }, fx: { m: { rep: 2, auth: 1 } }, result: 'The review is sharper without you. Junior designers speak up, and your next comment lands harder.' },
        { when: { meter: { loy: [null, 45] } }, fx: { m: { loy: -2 } }, result: 'Some designers read your absence as distance. Two ask Meera if the review still matters.' },
        { result: 'The review runs well. Meera sends a clean summary, and you reply with three questions.' },
      ],
    },
    right: {
      label: 'Attend and speak last', style: 'charm',
      fx: { m: { res: -1, loy: 1 }, stat: { craft: 1, poise: 1 } },
      result: 'You listen for an hour and speak last. The team gets braver, but your Thursday is gone again.',
    },
    lesson: { law: 16, left: 'Stepping back lets your leads grow and makes your words count more. It only works if people already value what you give, and you keep reading the notes.', right: 'Speaking last is a gentler way to be present. It costs time, and it still teaches the team to wait for you.' },
  },
  {
    id: 'v_c_surprise_review', title: 'YOU CHANGE THE FORMAT OF THE REVIEW', theme: 'opportunity',
    char: 'crowd', who: { name: 'Ayesha Khan', role: 'Business Head, Retail', look: { hue: 330 } }, via: 'meeting',
    once: true, when: { turn: [7, 26], rank: [0, 3] },
    text: 'Ayesha expects the usual quarterly Design slides. You could do something else. A friend in support sent you five recorded calls from angry users. Playing them would shock the room. It might also annoy her.',
    left: {
      label: 'Play two of the calls', style: 'guile',
      fx: { m: { rep: 2 }, stat: { impact: 1, craft: 1 }, chars: { crowd: { trust: 2 } } },
      branches: [
        { when: { stat: { poise: [2, null] } }, fx: { m: { auth: 2, rep: 1 } }, result: 'You stay calm and tie each call to a screen. Ayesha asks for a fix plan before she leaves the room.' },
        { result: 'The room goes silent. Ayesha is annoyed at first, then asks who owns the fix. You say Design and Product together.' },
      ],
    },
    right: {
      label: 'Keep to the usual slides', style: 'restraint',
      fx: { m: { auth: 1 }, stat: { poise: 1 } },
      result: 'The slides are clear and a little dull. Ayesha nods, asks for the numbers later, and forgets the meeting by lunch.',
    },
    lesson: { law: 17, left: 'A small surprise breaks routine and makes the business listen. It must serve a point, or it looks like a stunt and costs trust.', right: 'The usual format is safe and steady. But nobody remembers it, and the same questions come back next quarter.' },
  },
  {
    id: 'v_c_leads_sync', title: 'WEEKLY LEADS SYNC', theme: 'loyalty',
    char: 'dorne', via: 'meeting', cooldown: 20, when: { turn: [3, 30] },
    others: ['kovane', 'rask'],
    text: 'Meera, Karan and Arjun are on the call. Karan does the talking, as usual. Meera has said two words. Arjun agrees with whoever spoke last. You could close with actions, or ask each lead for one problem they are hiding.',
    left: {
      label: 'Ask each lead for one problem', style: 'candour',
      fx: { m: { loy: 2 }, stat: { poise: 1 } },
      branches: [
        { when: { meter: { loy: [60, null] } }, fx: { m: { rep: 1, loy: 2 }, stat: { craft: 1 }, chars: { kovane: { trust: 3 } } }, result: 'Meera finally speaks. She says a trading screen has broken on small phones. You hear it a week early.' },
        { when: { meter: { loy: [null, 40] } }, fx: { m: { loy: -1 } }, result: 'Karan makes a joke. Arjun says all is well. Nobody tells you anything real, and you know why.' },
        { result: 'Each lead names a small problem. Two are real. You give each one an owner before the call ends.' },
      ],
    },
    right: {
      label: 'Close with a short list', style: 'pragmatism',
      fx: { m: { res: 1 }, stat: { debt: 1 }, chars: { dorne: { trust: 1 } } },
      result: 'The call ends five minutes early. A week later, Meera tells you about a problem you would have caught.',
    },
    lesson: { law: 18, left: 'Asking leads for their problems keeps news coming in. It only works if the team feels safe to say hard things.', right: 'A tidy meeting saves time and feels in control. But a leader who hears only good news soon hears nothing at all.' },
  },
  {
    id: 'v_c_bypass_head', title: 'A BUSINESS HEAD SKIPS DESIGN', theme: 'fear',
    char: 'crowd', who: { name: 'Ayesha Khan', role: 'Business Head, Retail', look: { hue: 330 } }, via: 'slack',
    once: true, when: { turn: [4, 20] },
    text: 'Ayesha has asked Kabir, a Growth designer, to build a new offer banner directly. No ticket, no brief. She told him to keep it quiet. Kabir sends you the message. He is nervous, and she is a powerful voice in the firm.',
    left: {
      label: 'Call Ayesha and offer a fast lane', style: 'charm',
      fx: { m: { auth: 2, rep: 1 }, stat: { impact: 1, poise: 1 }, chars: { crowd: { trust: 4 } }, flags: ['ayesha_fast_lane'], queue: [{ id: 'v_c_ayesha_return', delay: 5 }] },
      result: 'She likes the idea of a two-day lane. You ask for one number she cares about. She names it: sign-ups from the banner.',
    },
    right: {
      label: 'Tell Kabir to stop and use the ticket', style: 'force',
      fx: { m: { auth: 1, rep: -2 }, chars: { crowd: { resent: 6 } }, flags: ['ayesha_blocked'] },
      result: 'Kabir stops. Ayesha hears about it within the hour. The ticket queue is correct, and she is not happy.',
    },
    lesson: { law: 19, left: 'You see what a powerful person wants, speed and a number. You give her a path that keeps Design in the loop. It costs a promise.', right: 'Holding the rule protects your process. But the wrong person at the wrong time can turn a small rule into a long grudge.' },
  },
  {
    id: 'v_c_ayesha_return', title: 'AYESHA COMES BACK', theme: 'opportunity',
    char: 'crowd', who: { name: 'Ayesha Khan', role: 'Business Head, Retail', look: { hue: 330 } }, via: 'meeting',
    once: true, when: { flags: ['ayesha_fast_lane'] },
    text: 'The banner brought in more sign-ups than the last two campaigns. Ayesha mentions it at a leadership meeting. She says Design moved fast. Then she asks if Design can own a bigger piece of the offer flow, with a seat in her monthly review.',
    left: {
      label: 'Say yes and ask for the seat', style: 'pragmatism',
      fx: { m: { auth: 3, rep: 2 }, stat: { impact: 1 }, chars: { crowd: { trust: 4 } } },
      result: 'You get the monthly seat. Your first slide has the sign-up number on it. Rohan sees it and is very interested.',
    },
    right: {
      label: 'Thank her and ask to share it with Product', style: 'restraint',
      fx: { m: { rep: 1, loy: 1 }, stat: { poise: 1 }, chars: { vask: { trust: 3 } } },
      result: 'Rohan is glad you looped him in. Ayesha is a little slower to follow up. The seat stays on the table.',
    },
    lesson: { law: 19, left: 'You turn a good result into a seat in the business review. The risk is taking more than the team can carry.', right: 'You protect your link with Rohan and keep things fair. But you also let a strong business friend cool while you check with others.' },
  },
  {
    id: 'v_c_arjun_domain', title: 'ARJUN WANTS A BIGGER DOMAIN', theme: 'ambition',
    char: 'rask', via: 'slack', once: true, when: { turn: [6, 22] },
    text: 'Arjun messages you late. Wealth has more work than Funds and Statements, and he can handle both. He says it is "just to save you time". He has also been seen having coffee with Rohan\'s team more than usual.',
    left: {
      label: 'Ask what he needs, in detail', style: 'candour',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { rask: { trust: 2, ambition: -3 } }, flags: ['arjun_aligned'] },
      result: 'Arjun gives a clear answer. He wants a bigger title, not more work. You offer a pilot, with a review in six weeks.',
    },
    right: {
      label: 'Give it now to keep him close', style: 'charm',
      fx: { m: { loy: 1, auth: -2 }, chars: { rask: { trust: 4, ambition: 6 }, kovane: { resent: 3 } } },
      result: 'Arjun is delighted. Meera hears of it from a third person and says it is fine, in a voice that says it is not.',
    },
    lesson: { law: 19, left: 'Asking for the real need helps you see whether he wants work or rank. It takes patience and may cool a friendly peer.', right: 'A quick yes buys goodwill from a man who follows winners. But your other leads see how easily he can ask and get.' },
  },
  {
    id: 'v_c_karan_promise', title: 'KARAN WANTS A PROMISE', theme: 'ambition',
    char: 'dorne', via: 'oneonone', once: true, when: { turn: [9, 24] },
    text: 'Karan comes with a plan to merge Growth and Global Investing into one big domain with his name on it. He wants your word that you will back him in front of Rohan. He says everyone else is already waiting for yours.',
    left: {
      label: 'Say you will see his numbers first', style: 'restraint',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { dorne: { trust: -1, ambition: 3 } }, flags: ['karan_aligned'], queue: [{ id: 'v_c_karan_cash', delay: 4 }] },
      result: 'He frowns, then smiles. He promises a number by Monday. You say you will decide when you see it, and you mean it.',
    },
    right: {
      label: 'Give him your word today', style: 'charm',
      fx: { m: { loy: 2, auth: -2 }, chars: { dorne: { trust: 6, obligation: 4 } }, queue: [{ id: 'v_c_karan_cash', delay: 4 }] },
      result: 'Karan thanks you warmly. He is quick to share the news in the sync, before you can add any terms.',
    },
    lesson: { law: 20, left: 'Holding back until you see the numbers keeps your choices open. The risk is that a lead who wanted a quick yes feels doubted.', right: 'A fast promise wins a loyal friend today. But a word given before you know the terms can be used against you in front of Rohan.' },
  },
  {
    id: 'v_c_karan_cash', title: 'KARAN SHOWS HIS NUMBERS', theme: 'negotiation',
    char: 'dorne', via: 'meeting', once: true, when: { seen: ['v_c_karan_promise'] },
    text: 'Karan\'s numbers are good. Growth lifted sign-ups by a tenth, and he sold the story well. But his plan would leave two designers with no clear owner. He asks again, this time with Rohan in the room.',
    left: {
      label: 'Back him, with two named terms', style: 'pragmatism',
      fx: { m: { auth: 2, loy: 1 }, stat: { impact: 1, poise: 1 }, chars: { dorne: { trust: 5 }, vask: { trust: 2 } } },
      result: 'You back the plan if the two designers get an owner and a review date. Rohan writes both down, and Karan agrees with a grin.',
    },
    right: {
      label: 'Stay neutral and say the data is not final', style: 'restraint',
      fx: { m: { rep: 1 }, chars: { dorne: { trust: -3, resent: 3 }, vask: { suspicion: 2 } } },
      result: 'Rohan nods. Karan is polite but cool. After the meeting, he goes to find Rohan alone.',
    },
    lesson: { law: 20, left: 'You commit, but you set the terms in front of the boss. That keeps your word and your freedom to act later.', right: 'Staying out of it keeps you free. But a lead who needs a partner may find one in Rohan instead.' },
  },
  {
    id: 'v_c_spec_wait', title: 'DESIGN IS WAITING FOR SPECS', theme: 'timing',
    char: 'crowd', who: { name: 'Rahul Desai', role: 'Product Manager, Trading', look: { hue: 110 } }, via: 'standup',
    once: true, when: { turn: [2, 16] },
    text: 'Aanya has been waiting nine days for the product spec on the new watchlist. Rahul says it is almost done. In standup, he talks fast and gives no date. The release is in three weeks, and Aanya looks worried.',
    left: {
      label: 'Ask him to teach you the gap', style: 'candour',
      fx: { m: { rep: 1 }, stat: { poise: 1 }, chars: { crowd: { trust: 3 } } },
      branches: [
        { when: { stat: { craft: [2, null] } }, fx: { m: { auth: 1 }, stat: { craft: 1 } }, result: 'You ask what he is stuck on. It is a missing rule from Compliance. You help write the one-page spec, and Aanya starts work.' },
        { result: 'You say you are not sure where the spec stands, and ask him to walk you through it. He finds the gap himself within ten minutes.' },
      ],
    },
    right: {
      label: 'Tell Aanya to start without it', style: 'force',
      fx: { m: { res: 1, loy: 1 }, stat: { debt: 1 }, chars: { crowd: { resent: 3 } } },
      result: 'Aanya starts on guesses. Rahul finds out and is irritated. The first draft needs a lot of rework later.',
    },
    lesson: { law: 21, left: 'Asking questions as if you do not know lets the other person explain the real gap. It only works if the question is honest.', right: 'Working around the spec saves days, but it adds debt. A hard push can look like a power move to a PM who feels cornered.' },
  },
  {
    id: 'v_c_friday_feature', title: 'A FEATURE DUE ON FRIDAY', theme: 'timing',
    char: 'crowd', who: { name: 'Rahul Desai', role: 'Product Manager, Trading', look: { hue: 110 } }, via: 'slack',
    once: true, when: { turn: [3, 22] },
    others: [],
    text: 'Rahul wants the new price alert feature live on Friday at 5 pm. A big client asked for it. Design has no time to test it. Compliance has not seen the copy. He says Rohan already agreed, and sends a thumbs-up emoji.',
    left: {
      label: 'Agree to a small version', style: 'pragmatism',
      fx: { m: { rep: 1, res: -1 }, stat: { debt: 1, impact: 1 }, chars: { crowd: { trust: 3 } }, flags: ['friday_small'] },
      result: 'You ship the alert with a plain screen and a short risk line. You write the missing tests in the ticket for next sprint.',
    },
    right: {
      label: 'Hold the line and ask for a date', style: 'restraint',
      fx: { m: { auth: 1, rep: -1 }, stat: { poise: 1, debt: -1 }, chars: { crowd: { resent: 4 }, vask: { suspicion: 2 } } },
      result: 'You ask for Monday and send Compliance the draft. Rahul is not pleased. Rohan asks you for a short note on why.',
    },
    lesson: { law: 22, left: 'A smaller yes gives Product a win and buys time to do the rest well. The risk is that the "later" fix never gets done.', right: 'Holding firm protects quality and rules. But a clear no with no plan can look like you are in the way.' },
  },
  {
    id: 'v_c_handoff_slip', title: 'THE HANDOFF TO ENGINEERING SLIPS', theme: 'scarcity',
    char: 'crowd', who: { name: 'Nikhil Rao', role: 'Engineering Manager, Trading', look: { hue: 250 } }, via: 'handoff',
    once: true, when: { turn: [5, 24], rank: [0, 3] },
    text: 'Nikhil has twelve Figma screens to build and a release in ten days. Six of them are still changing. He asks which screens matter most. You have four designers and little time to polish all twelve.',
    left: {
      label: 'Pick the two key flows and polish them', style: 'pragmatism',
      fx: { m: { rep: 2, res: 1 }, stat: { impact: 1, craft: 1, debt: 1 }, chars: { crowd: { trust: 3 } } },
      branches: [
        { when: { meter: { loy: [60, null] } }, fx: { m: { loy: 1 } }, result: 'Your team agrees on the two flows. Release goes smoothly, and the order ticket is the best it has been.' },
        { result: 'The two flows are great. The other screens ship rough, and your team feels uneasy about it.' },
      ],
    },
    right: {
      label: 'Spread the work across all twelve', style: 'charm',
      fx: { m: { loy: 1, res: -3 }, stat: { debt: 1 } },
      result: 'Everyone works late. The release slips two days. All twelve screens are fine, none is great, and the team is tired.',
    },
    lesson: { law: 23, left: 'Focusing on two flows puts craft where users and the business feel it. The risk is the rough screens left behind and the debt that grows.', right: 'Spreading effort feels fair to everyone. But a thin effort on all twelve gives a thin result and a tired team.' },
  },
  {
    id: 'v_c_pm_dictates', title: 'A PM DRAWS THE SCREEN HIMSELF', theme: 'reputation',
    char: 'crowd', who: { name: 'Rahul Desai', role: 'Product Manager, Trading', look: { hue: 110 } }, via: 'review',
    once: true, when: { turn: [2, 20] },
    text: 'Rahul comes to the review with his own screen mock-up, drawn in slides. He says it is just "a quick idea". It has seven buttons on one page. Aanya looks at you. The room will follow your tone.',
    left: {
      label: 'Thank him and ask what it needs to do', style: 'charm',
      fx: { m: { rep: 1 }, stat: { poise: 1, craft: 1 }, chars: { crowd: { trust: 4 } }, flags: ['pm_listened'], queue: [{ id: 'v_c_pm_followup', delay: 3 }] },
      result: 'Rahul explains the need, which is a quick re-buy. You sketch a one-tap version in front of him, and he is pleased.',
    },
    right: {
      label: 'Say the design must come from Design', style: 'force',
      fx: { m: { auth: 2, loy: 1 }, chars: { crowd: { resent: 5 } }, flags: ['pm_pushed_back'], queue: [{ id: 'v_c_pm_followup', delay: 3 }] },
      result: 'The room goes still. Aanya looks relieved. Rahul says "fine" and leaves a little early.',
    },
    lesson: { law: 24, left: 'Good manners turn a clash into a better design. The risk is that a polite room starts to think Design always gives in.', right: 'A firm line guards the craft and cheers your team. But a hurt PM can be slow to share the next spec.' },
  },
  {
    id: 'v_c_pm_followup', title: 'RAHUL REMEMBERS', theme: 'reputation',
    char: 'crowd', who: { name: 'Rahul Desai', role: 'Product Manager, Trading', look: { hue: 110 } }, via: 'slack',
    once: true, when: { seen: ['v_c_pm_dictates'] },
    text: 'Rahul sends a message the next week. He has a new idea for the portfolio page, and Rohan likes it. He asks if you will come to the planning call, and if you could help him sell it.',
    left: {
      label: 'Join and help shape it', style: 'pragmatism',
      fx: { m: { rep: 2, auth: 1 }, stat: { impact: 1 }, chars: { crowd: { trust: 3 } } },
      branches: [
        { when: { flags: ['pm_listened'] }, fx: { m: { rep: 1 } }, result: 'Rahul is easy to work with now. The call goes well, and he says Design helped him think.' },
        { result: 'Rahul is still a little stiff. But the call goes fine, and Rohan notes that Design came in with a clear view.' },
      ],
    },
    right: {
      label: 'Send a note and skip the call', style: 'restraint',
      fx: { m: { res: 1 }, stat: { poise: 1 } },
      branches: [
        { when: { flags: ['pm_pushed_back'] }, fx: { m: { rep: -1 } }, result: 'You send a short note. Rahul takes it as a cold reply, and the idea goes ahead without you.' },
        { result: 'You send a fair note and save an hour. Rahul uses most of it, and thanks you in the thread.' },
      ],
    },
    lesson: { law: 24, left: 'Joining the call keeps you inside the room where choices are made. The cost is another hour in a week that is already full.', right: 'A written note saves time. But the idea moves forward without your hands on it, and a PM who felt pushed may stay cold.' },
  },
];
