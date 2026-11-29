// VP Edition, file v3: business impact, research, AI and the trading app itself. Laws 25 to 36.
// Scene ids start with v_i_. Northbridge Securities and every person here are invented.

export default [
  // ---------------------------------------------------------------- Law 26
  {
    id: 'v_i_kyc_drop', title: 'THIRTY-ONE PERCENT LEAVE AT KYC STEP 3', theme: 'reputation',
    char: 'crowd', who: { name: 'Varun Gill', role: 'Data Analyst', look: { hue: 150 } }, via: 'slack',
    once: true, when: { turn: [1, 12], rank: [0, 2] },
    text: 'Varun Gill posts a chart in the Product channel. Thirty-one percent of new users quit at KYC step 3, the document upload. Nobody replies for an hour. Rohan adds an eyes emoji. Everyone is waiting to see whose problem it is.',
    left: {
      label: 'Own the fix', style: 'candour',
      fx: { m: { rep: 3, auth: 1, res: -2 }, stat: { impact: 1, poise: 1 }, chars: { vask: { trust: 3 } }, flags: ['kyc_owned'], queue: [{ id: 'v_i_kyc_followup', delay: 3 }] },
      result: 'You write: Design will fix this with Product and Engineering. You ask for the starting number and a date. Rohan sends a thumbs up.',
    },
    right: {
      label: 'Ask who owns KYC', style: 'pragmatism',
      fx: { m: { rep: -2, res: 1 } },
      result: 'You ask for one clear owner before anyone starts. The thread goes quiet, and the drop stays on the chart for another week.',
      branches: [
        { when: { char: { vask: { variant: 'owns' } } }, fx: { m: { auth: -2 } }, result: 'Rohan says Product will own it and Design will help. He sounds pleased that you asked, and you hold less than before.' },
        { result: 'You ask for one clear owner before anyone starts. The thread goes quiet, and the drop stays on the chart for another week.' },
      ],
    },
    lesson: { law: 26, left: 'You take the problem and the number, so people trust you with bigger ones. The cost is time and a share of the blame if it fails.', right: 'Asking for one owner is fair and keeps roles clear. But when nobody moves, it can look like you are pushing the problem away.' },
  },
  {
    id: 'v_i_kyc_followup', title: 'THE FIX WORKS, BUT FRAUD WORRIES', theme: 'timing',
    char: 'crowd', who: { name: 'Priyanka Sen', role: 'Compliance Officer', look: { hue: 25 } }, via: 'meeting',
    once: true, when: { flags: ['kyc_owned'], turn: [2, 28] },
    text: 'Your new KYC flow is in test, and the drop falls from 31 to 22 percent. Then Priyanka Sen asks what happens when fewer people are checked by hand. The fraud team has not seen the new steps.',
    left: {
      label: 'Map the full path first', style: 'candour',
      fx: { m: { rep: 2, res: -2 }, stat: { impact: 1, debt: -1 }, chars: { vask: { trust: 2 } } },
      result: 'You map the next three steps with Compliance and Support. The launch slips a week, and nobody is surprised later.',
    },
    right: {
      label: 'Ship it and watch', style: 'force',
      fx: { m: { rep: 1, auth: 1 }, stat: { impact: 1, debt: 2 } },
      result: 'You ship on time and the number looks great. Two weeks later, Support sees more rejected accounts.',
      branches: [
        { when: { stat: { debt: [3, null] } }, fx: { m: { rep: -3 } }, result: 'Old shortcuts pile up with this one. Support gets a flood of rejected accounts, and your name is on the launch.' },
        { result: 'You ship on time and the number looks great. Two weeks later, Support sees more rejected accounts.' },
      ],
    },
    lesson: { law: 29, left: 'You think past the launch and ask who pays later. It costs a week, and it saves a bigger mess.', right: 'Speed wins the quarter and the chart. The hidden costs come due later, and you pay them with trust.' },
  },

  // ---------------------------------------------------------------- Law 31
  {
    id: 'v_i_design_numbers', title: 'FIVE NUMBERS FOR ONE ROADMAP', theme: 'negotiation',
    char: 'vask', via: 'meeting',
    once: true, when: { turn: [3, 16] },
    text: 'Rohan asks what Design needs next quarter. You can bring three options with costs and numbers: acquisition, conversion, retention. Or you can bring one plan that looks like the only sensible choice. Rohan likes short meetings.',
    left: {
      label: 'Offer three honest options', style: 'candour',
      fx: { m: { rep: 2, auth: 1, res: -1 }, stat: { impact: 1 }, chars: { vask: { trust: 2 } } },
      result: 'Rohan reads each cost and each number. He picks the middle option and says he likes seeing the trade-offs.',
    },
    right: {
      label: 'Bring one clear plan', style: 'guile',
      fx: { m: { auth: 2 }, stat: { impact: 1 } },
      result: 'Rohan nods and funds the plan. Later he asks why you did not show other paths, and you have no easy answer.',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { auth: 2, rep: 1 } }, result: 'Your earlier numbers back the plan up. Rohan funds it in one meeting and does not ask for other paths.' },
        { result: 'Rohan nods and funds the plan. Later he asks why you did not show other paths, and you have no easy answer.' },
      ],
    },
    lesson: { law: 31, left: 'Showing real options with costs builds trust and shared choice. It takes more time and gives Rohan room to pick against you.', right: 'One strong plan is quick and keeps control. If people see that the other paths were left out, they will check your next plan twice.' },
  },

  // ---------------------------------------------------------------- Law 32
  {
    id: 'v_i_risk_banner', title: 'A WARNING THAT GROWTH WANTS SMALLER', theme: 'opportunity',
    char: 'dorne', via: 'review',
    once: true, when: { turn: [6, 22] },
    text: 'Karan\'s growth team wants the F&O risk banner shrunk on the order screen. Their test shows more people place a first trade. Priyanka Sen from Compliance says the warning must stay clear. Karan looks at you and asks for a design that does both.',
    left: {
      label: 'Keep the warning clear', style: 'candour',
      fx: { m: { rep: 2, loy: 1, res: -1 }, stat: { craft: 1, impact: 1 }, chars: { dorne: { resent: 3 } }, flags: ['risk_honest'], queue: [{ id: 'v_i_complaint_trend', delay: 4 }] },
      result: 'You write one plain line that says what could be lost. First trades dip a little, and Compliance signs off at once.',
      branches: [
        { when: { char: { dorne: { variant: 'loyalist' } } }, fx: { chars: { dorne: { trust: 4 } } }, result: 'Karan helps you test a plainer line. First trades dip only a little, and he tells his team the clear banner was his idea too.' },
        { result: 'You write one plain line that says what could be lost. First trades dip a little, and Compliance signs off at once.' },
      ],
    },
    right: {
      label: 'Make the banner softer', style: 'pragmatism',
      fx: { m: { auth: 1, res: 1 }, stat: { impact: 1, debt: 2 }, chars: { dorne: { trust: 3 } }, flags: ['risk_softened'], queue: [{ id: 'v_i_complaint_trend', delay: 4 }] },
      result: 'The banner shrinks and the first-trade number climbs. Priyanka says it is within the rule, and her voice is flat.',
    },
    lesson: { law: 32, left: 'You sell the dream of trading and keep the proof of its risk next to it. The first number is lower, and the trust is real.', right: 'A softer warning feeds the hopeful story and lifts this month. It borrows against later trust, and Compliance will remember it.' },
  },
  {
    id: 'v_i_complaint_trend', title: 'ORDER COMPLAINTS ARE RISING', theme: 'reputation',
    char: 'crowd', who: { name: 'Ayesha Khan', role: 'Business Head, Retail', look: { hue: 335 } }, via: 'email',
    once: true, when: { anyFlags: ['risk_honest', 'risk_softened'], turn: [8, 30] },
    text: 'Ayesha Khan forwards a complaint trend. Calls about the order screen are up 40 percent in a month. In the leaders chat, someone jokes that Design makes pretty screens nobody can read. Some of it is true. Some of it is bait.',
    left: {
      label: 'Skip the joke, fix the trend', style: 'restraint',
      fx: { m: { rep: 2, auth: 1 }, stat: { impact: 1, poise: 1 } },
      result: 'You say nothing in the chat. By Friday you send Ayesha a short plan with the top three causes and a date.',
      branches: [
        { when: { flags: ['risk_softened'] }, fx: { m: { rep: 1 }, stat: { debt: -1 } }, result: 'The trend leads back to the softer banner. You fix it first and tell Rohan the cause before he asks.' },
        { result: 'You say nothing in the chat. By Friday you send Ayesha a short plan with the top three causes and a date.' },
      ],
    },
    right: {
      label: 'Answer the joke in chat', style: 'force',
      fx: { m: { auth: 1, rep: -1 }, stat: { poise: -1 } },
      result: 'Your reply is sharp, and it is fair. It starts a long thread, and the trend sits untouched for a week.',
    },
    lesson: { law: 36, left: 'Ignoring bait saves your energy for the real problem. Just do not ignore the real part of the complaint.', right: 'A sharp answer shows you will not be pushed around. It also feeds the fight and takes time from the number that matters.' },
  },

  // ---------------------------------------------------------------- Law 28
  {
    id: 'v_i_zoya_finding', title: 'ZOYA\'S FINDING NOBODY WANTS', theme: 'fear',
    char: 'aubry', via: 'session',
    once: true, when: { turn: [4, 18] },
    text: 'Zoya Ali tested the margin screen with ten customers. Seven could not say what happens when the price falls. She says Product will not like it, and Growth will like it less. She asks if you will take it to the product review.',
    left: {
      label: 'Present it to the room', style: 'candour',
      fx: { m: { rep: 2, auth: 1, res: -1 }, stat: { craft: 1, impact: 1 }, chars: { aubry: { trust: 4 } }, flags: ['zoya_helped'] },
      result: 'You show the finding with her clips. The room is tense, but Rohan puts the fix on the roadmap.',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { auth: 2 } }, result: 'Your earlier numbers help. Rohan listens, nods, and moves the fix to the top of the roadmap.' },
        { result: 'You show the finding with her clips. The room is tense, but Rohan puts the fix on the roadmap.' },
      ],
    },
    right: {
      label: 'Tell Rohan alone first', style: 'charm',
      fx: { m: { auth: 1 }, stat: { poise: 1, debt: 1 }, chars: { vask: { trust: 2 }, aubry: { trust: -2 } } },
      result: 'Rohan hears it in private and asks for a softer chart. The finding lives, but its edges are smoother.',
    },
    lesson: { law: 28, left: 'A bold move in front of everyone gets action fast. Be sure your facts are strong, because there is no way to take it back.', right: 'A quiet word keeps people calm and protects your link with Rohan. The finding gets watered down, and Zoya may feel you did not back her.' },
  },

  // ---------------------------------------------------------------- Law 25 and 30
  {
    id: 'v_i_ai_tool', title: 'AN AI TOOL DRAFTS SCREENS IN MINUTES', theme: 'opportunity',
    char: 'kovane', via: 'slack',
    once: true, when: { turn: [5, 18] },
    text: 'A new AI tool turns a prompt into a full order flow in minutes. Meera Iyer tried it and is quiet. She asks if this is the plan to shrink the team. Rohan has already asked you for a pilot.',
    left: {
      label: 'Lead an AI pilot', style: 'pragmatism',
      fx: { m: { rep: 2, loy: -1 }, stat: { impact: 1 }, chars: { kovane: { fear: 3 } }, flags: ['ai_pilot'], queue: [{ id: 'v_i_ai_followup', delay: 4 }] },
      result: 'You tell the team: the AI makes first drafts, and designers decide what is right. Meera agrees to run the first test.',
      branches: [
        { when: { meter: { loy: [60, null] } }, fx: { m: { loy: 2 }, chars: { kovane: { trust: 3 } } }, result: 'You tell the team: the AI makes first drafts, and designers decide what is right. Meera runs the first test with pride.' },
        { result: 'You tell the team: the AI makes first drafts, and designers decide what is right. Meera agrees to run the first test.' },
      ],
    },
    right: {
      label: 'Hold the tool for now', style: 'restraint',
      fx: { m: { loy: 2, auth: -1 }, chars: { kovane: { trust: 3 } }, flags: ['meera_reassured'] },
      result: 'The team relaxes. Rohan notes that other teams are moving faster, and he asks again next month.',
    },
    lesson: { law: 25, left: 'You remake the team as people who direct the work and judge it, not only draw it. It is a risk if the new story has no proof yet.', right: 'Holding back calms your people today. You may look like a leader who is stuck in the old role.' },
  },
  {
    id: 'v_i_ai_followup', title: 'THE DEMO MAKES DESIGN LOOK EASY', theme: 'reputation',
    char: 'vask', via: 'meeting',
    once: true, when: { flags: ['ai_pilot'], turn: [6, 28] },
    text: 'Your pilot built a new watchlist screen in twenty minutes. Rohan shows it to Sameer and says, nice, we may need fewer hands. You know it took three days of checks, edge cases and a risk review.',
    left: {
      label: 'Show the real work', style: 'candour',
      fx: { m: { rep: 2, loy: 1 }, stat: { craft: 1, impact: 1 }, flags: ['quality_bar_set'] },
      result: 'You list the checks behind the screen and the time each one took. Sameer asks smart questions. Rohan stops talking about fewer hands.',
    },
    right: {
      label: 'Let it look easy', style: 'charm',
      fx: { m: { auth: 2 }, stat: { debt: 2 }, chars: { kovane: { resent: 3 } } },
      result: 'The room is impressed, and Rohan asks for ten more screens by month end. Your team hears that it was easy.',
      branches: [
        { when: { meter: { loy: [null, 40] } }, fx: { m: { loy: -3 } }, result: 'The room is impressed. Your team hears that it was easy, and two designers quietly ask Dhruv about open roles.' },
        { result: 'The room is impressed, and Rohan asks for ten more screens by month end. Your team hears that it was easy.' },
      ],
    },
    lesson: { law: 30, left: 'You give people the full picture so they set fair goals. It is less shiny, but your team feels seen.', right: 'A smooth demo wins the room fast. It sets a goal that no one can meet and hides your team\'s work.' },
  },

  // ---------------------------------------------------------------- Law 35
  {
    id: 'v_i_outage', title: 'THE APP FROZE AT 10:15 DURING MARKET HOURS', theme: 'timing',
    char: 'crowd', who: { name: 'Nikhil Rao', role: 'Engineering Manager, Trading', look: { hue: 205 } }, via: 'slack',
    once: true, when: { turn: [12, 28] },
    text: 'Orders hang for six minutes. The error screen says Something went wrong, with no next step. Nikhil Rao asks for new text right now. Support wants to wait for the full review after the market closes at 3:30.',
    left: {
      label: 'Ship plain text now', style: 'pragmatism',
      fx: { m: { rep: 1, res: -1 }, stat: { impact: 1, debt: 1 } },
      result: 'You write two lines in ten minutes: what happened, and what to do. Calls drop at once, and the quick text needs polish later.',
    },
    right: {
      label: 'Wait for the full review', style: 'restraint',
      fx: { m: { rep: -1 }, stat: { debt: -1, craft: 1 } },
      result: 'Traders stare at the old screen for another hour. At 4 pm you ship a full fix with the right states and tests.',
      branches: [
        { when: { flags: ['quality_bar_set'] }, fx: { m: { rep: 3, loy: 1 } }, result: 'Your quality bar holds. The 4 pm fix is calm and complete, and Support thanks you in writing.' },
        { result: 'Traders stare at the old screen for another hour. At 4 pm you ship a full fix with the right states and tests.' },
      ],
    },
    lesson: { law: 35, left: 'Acting while people are hurting shows care and speed. A rushed fix is a small debt you must pay back.', right: 'Waiting for the right moment makes a cleaner fix. Be careful that waiting does not become a way to avoid the heat.' },
  },

  // ---------------------------------------------------------------- Law 34 and 35
  {
    id: 'v_i_dashboard_slide', title: 'SAMEER ASKS FOR ONE SLIDE', theme: 'ambition',
    char: 'aldric', via: 'email',
    once: true, when: { turn: [8, 24], rank: [0, 3] },
    text: 'Sameer Kulkarni is building the business review for Nandini Rao. He has a slot for Design, but only one slide. He asks what Design gives the business, in numbers, not in praise.',
    left: {
      label: 'Offer to present it', style: 'candour',
      fx: { m: { auth: 2, rep: 1 }, stat: { impact: 1, poise: 1 }, chars: { aldric: { trust: 3 } }, flags: ['dash_presenting'], queue: [{ id: 'v_i_sponsor_page', delay: 4 }] },
      result: 'You send one slide with three numbers, and you ask for five minutes in the room. Sameer replies: good, be ready.',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { rep: 2 } }, result: 'Your slide has three numbers, each with a name beside it. Nandini asks one question and writes the answer down.' },
        { result: 'You send one slide with three numbers, and you ask for five minutes in the room. Sameer replies: good, be ready.' },
      ],
    },
    right: {
      label: 'Let Rohan carry it', style: 'pragmatism',
      fx: { m: { rep: 1, auth: -1 }, stat: { impact: 1 }, chars: { vask: { trust: 3 } } },
      result: 'Rohan presents the slide and thanks you by name. The numbers land, and the room hears them in his voice.',
    },
    lesson: { law: 34, left: 'Asking for the seat with calm and numbers shows you belong at the table. It can look like reaching if the numbers are thin.', right: 'Letting your boss present keeps him easy and safe. You may stay the person behind the slide.' },
  },
  {
    id: 'v_i_sponsor_page', title: 'NANDINI WANTS A PAGE BY FRIDAY', theme: 'timing',
    char: 'isaura', via: 'email',
    once: true, when: { flags: ['dash_presenting'], turn: [10, 30] },
    text: 'Nandini Rao\'s office asks for a one-page note on Design and customers. The quarter closes in two weeks, and the numbers are only half ready. Sending now shows speed. Sending after close shows a full result.',
    left: {
      label: 'Send the page by Friday', style: 'pragmatism',
      fx: { m: { auth: 2, rep: 1 }, stat: { impact: 1, debt: 1 }, chars: { isaura: { trust: 4 } } },
      result: 'The page is short and honest about what is not final. Nandini replies with one line: thank you, send the rest when ready.',
    },
    right: {
      label: 'Wait for the quarter close', style: 'restraint',
      fx: { m: { rep: 1, auth: -1 }, stat: { impact: 1, poise: 1 } },
      result: 'You tell her office the full page comes on the 14th. It is bigger and sharper, and she has waited two weeks.',
      branches: [
        { when: { stat: { impact: [3, null] } }, fx: { m: { auth: 3, rep: 2 }, chars: { isaura: { trust: 4 } } }, result: 'You tell her office the full page comes on the 14th. Your record is strong, so she waits and reads every line.' },
        { result: 'You tell her office the full page comes on the 14th. It is bigger and sharper, and she has waited two weeks.' },
      ],
    },
    lesson: { law: 35, left: 'Acting fast on a senior ask builds trust. A page with soft numbers can be quoted back to you.', right: 'Waiting gives a better page. A senior person may not wait, and a strong record is what makes it safe.' },
  },

  // ---------------------------------------------------------------- Law 33
  {
    id: 'v_i_component_break', title: 'A SHARED BUTTON BROKE THE ORDER TICKET', theme: 'rivalry',
    char: 'crowd', who: { name: 'Ishaan Verma', role: 'Design Systems Designer', look: { hue: 265 } }, via: 'slack',
    once: true, when: { turn: [9, 22] },
    text: 'Ishaan Verma updated the shared button. On small phones it now hides the Confirm label on the order ticket. Meera\'s team found it in test and wants a roll back today. Ishaan looks worried about his review.',
    left: {
      label: 'Ask Ishaan what he needs', style: 'charm',
      fx: { m: { loy: 2, res: -1 }, stat: { craft: 1, debt: -1 }, chars: { kovane: { trust: 2 } }, flags: ['quality_bar_set'] },
      result: 'He needs a safe way to test changes before they reach every screen. You agree on a test step, and Meera accepts the roll back.',
    },
    right: {
      label: 'Use his fear of review', style: 'force',
      fx: { m: { auth: 2, loy: -3 }, stat: { poise: -1 } },
      result: 'Ishaan agrees to every new rule. He stops speaking in crits, and others notice why.',
    },
    lesson: { law: 33, left: 'Learning what a person needs lets you fix the cause and keep their trust. It takes a slower, kinder talk.', right: 'Using a private fear gets fast yes answers. People fear you more, and they stop telling you the truth.' },
  },

  // ---------------------------------------------------------------- Law 27
  {
    id: 'v_i_loom_viral', title: 'YOUR LOOM GOES ACROSS THE COMPANY', theme: 'reputation',
    char: 'crowd', who: { name: 'Sana Qureshi', role: 'Content Designer', look: { hue: 310 } }, via: 'slack',
    once: true, when: { turn: [8, 24] },
    text: 'Your six-minute Loom on fixing the order screen gets forwarded across Northbridge. Sana Qureshi says people are posting one Design, one bar in chat. It feels good. Some now want a rule that every deck goes through you.',
    left: {
      label: 'Invite people to challenge it', style: 'candour',
      fx: { m: { rep: 2, loy: 2 }, stat: { craft: 1 }, flags: ['loom_open'] },
      result: 'You post a note asking for what is wrong with the bar. Eleven replies come in, and four of them are good.',
    },
    right: {
      label: 'Make it a rule', style: 'force',
      fx: { m: { auth: 3, loy: -2 }, stat: { poise: -1, debt: 1 }, flags: ['loom_rule'] },
      result: 'Every deck now needs your sign-off. Reviews pile up, and some leads start sending work late on purpose.',
      branches: [
        { when: { char: { vask: { variant: 'above' } } }, fx: { chars: { vask: { suspicion: 5 } } }, result: 'Rohan smiles in public and asks Tara to look at the review rules. You feel a door close a little.' },
        { when: { char: { vask: { variant: 'owns' } } }, fx: { chars: { vask: { suspicion: 5 } } }, result: 'Rohan smiles in public and asks Tara to look at the review rules. You feel a door close a little.' },
        { result: 'Every deck now needs your sign-off. Reviews pile up, and some leads start sending work late on purpose.' },
      ],
    },
    lesson: { law: 27, left: 'A shared mission with room for doubt keeps people with you for the right reason. It will not feel as grand.', right: 'A rule that all roads go through you feels strong. It turns belief into a gate, and people begin to work around you.' },
  },

  // ---------------------------------------------------------------- Law 28 (second)
  {
    id: 'v_i_vikram_funnel', title: 'VIKRAM OFFERS TO SHARE THE FUNNEL', theme: 'opportunity',
    char: 'varen', via: 'slack',
    once: true, when: { seen: ['v_meet_vikram'], turn: [12, 26], rank: [1, 3] },
    text: 'Vikram Sethi messages you. The order-ticket funnel loses people at the last step. He proposes a joint fix with one shared goal, signed by both of you in front of Rohan. It would give him a visible win too.',
    left: {
      label: 'Co-sign the joint goal', style: 'charm',
      fx: { m: { rep: 2, auth: 1 }, stat: { impact: 1, poise: 1 }, chars: { varen: { trust: 5 } }, flags: ['joint_funnel'] },
      result: 'You both sign the same one-page goal. Rohan reads it twice and says it is the first thing he has seen with both names.',
      branches: [
        { when: { char: { varen: { variant: 'climber' } } }, fx: { m: { auth: -1 } }, result: 'Vikram sends the plan to Rohan before you see it. Your name is on it, and it is a good plan.' },
        { result: 'You both sign the same one-page goal. Rohan reads it twice and says it is the first thing he has seen with both names.' },
      ],
    },
    right: {
      label: 'Take the funnel alone first', style: 'force',
      fx: { m: { auth: 2 }, stat: { impact: 1, poise: -1 }, chars: { varen: { resent: 5, suspicion: 4 } } },
      result: 'You lead the fix with Meera\'s team. It works, and Vikram says politely that he would have liked to help.',
    },
    lesson: { law: 28, left: 'You act first on a bold shared idea and turn a rival into a partner. It means sharing the credit with a person who may still climb.', right: 'Going alone keeps the credit and control. It treats the newcomer as an enemy, and it will cost you later.' },
  },

  // ---------------------------------------------------------------- Rituals
  {
    id: 'v_i_metrics_ritual', title: 'THE MONTHLY NUMBERS REVIEW', theme: 'reputation',
    char: 'vask', via: 'meeting',
    cooldown: 20, when: { turn: [3, 30] },
    text: 'It is the first Thursday, and Rohan opens the monthly review. Each team shows what moved and what did not. You have one slide for Design. Rohan asks the same question each time: so what changed for the customer?',
    left: {
      label: 'Name the miss and the fix', style: 'candour',
      fx: { m: { rep: 1 }, stat: { impact: 1, poise: 1 } },
      result: 'You show one miss, the cause and the next step. Rohan writes it down and moves on.',
      branches: [
        { when: { stat: { impact: [4, null] } }, fx: { m: { auth: 3, rep: 2 } }, result: 'Your numbers have been steady for months. Rohan asks what Design wants to own next, and the room listens.' },
        { when: { stat: { impact: [2, null] } }, fx: { m: { auth: 1, rep: 1 } }, result: 'Your slide fits the pattern from last month. Rohan nods, and Sameer adds that Design is giving real numbers now.' },
        { result: 'You show one miss, the cause and the next step. Rohan writes it down and moves on.' },
      ],
    },
    right: {
      label: 'Show only the wins', style: 'charm',
      fx: { m: { auth: 1 }, stat: { impact: 1, debt: 1 } },
      result: 'Your slide is bright and short. People smile, and nobody asks what is missing.',
      branches: [
        { when: { meter: { rep: [null, 40] } }, fx: { m: { rep: -2 } }, result: 'Rohan asks about the order complaints you left out. The room goes quiet, and you answer slowly.' },
        { result: 'Your slide is bright and short. People smile, and nobody asks what is missing.' },
      ],
    },
    lesson: { law: 26, left: 'Naming a miss shows you own the outcome. It feels risky, and it builds the habit of trust.', right: 'A slide of wins is easy and pleasant. Leaders learn to look for the missing line, and then they trust all your slides less.' },
  },
  {
    id: 'v_i_research_readout', title: 'THE MONTHLY RESEARCH READOUT', theme: 'negotiation',
    char: 'aubry', via: 'session',
    cooldown: 20, when: { turn: [5, 30] },
    text: 'Zoya Ali shares this month\'s findings: two tests, one survey and a stack of call clips. Each person in the room cares about something different. Sameer wants revenue, Rohan wants dates, and Meera wants safe trading flows.',
    left: {
      label: 'Match it to each person', style: 'charm',
      fx: { m: { rep: 1, loy: 1 }, stat: { impact: 1 }, chars: { aubry: { trust: 2 } } },
      result: 'You turn one finding into three short lines, one for each person in the room. Everyone leaves with the part they need.',
      branches: [
        { when: { stat: { impact: [2, null] } }, fx: { m: { auth: 2 } }, result: 'Sameer asks for a follow-up test on conversion, and Rohan puts a date on it. Design now sets part of the plan.' },
        { when: { meter: { loy: [null, 40] } }, fx: { m: { loy: 2 } }, result: 'Meera hears her flow named first. She looks relieved, and she thanks you after the call.' },
        { result: 'You turn one finding into three short lines, one for each person in the room. Everyone leaves with the part they need.' },
      ],
    },
    right: {
      label: 'Share one plain summary', style: 'candour',
      fx: { m: { rep: 1 }, stat: { craft: 1 }, chars: { aubry: { trust: 3 } } },
      result: 'You give everyone the same one-page summary. Zoya likes that nothing was bent. A few people say it was not clear what to do.',
    },
    lesson: { law: 33, left: 'Knowing what each person cares about helps your finding land. Use it to be clear, never to press on someone\'s weak spot.', right: 'One honest summary treats everyone the same and keeps the data clean. It may miss the one thing a person needs to act.' },
  },
];
