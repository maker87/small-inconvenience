// What really happened, and how you find out. Loaded after cases.js and leads.js; changes some of their lines.
// kind: how the death happened in a haunted home.   super = unnatural, nothing human did it   self = suicide   homi = homicide
// Suicide is never shown and the method is never given.
const KIND = {
  small: { t: 'Nobody died here', d: 'It really is a small inconvenience.' },
  super: { t: 'Unnatural', d: 'Somebody died, and no person or accident explains it.' },
  self:  { t: 'Suicide', d: 'Somebody died here by their own choice.' },
  homi:  { t: 'Homicide', d: 'Somebody was killed here by another person.' }
};
// how: how you get each neighbour to talk   [set, action, label on the door or place]
// hand: what you physically do to each thing   s = things inside, h = things you search   [action, words]
// web: who lived there, what the address search and the name search return
// rite: the hands-on part of the last night
// flip: which thing inside points the wrong way when the truth is j or c
const STORY = {
maple: { kind:'self', who:'Emile Arsenault', first:'Emile', flip:{j:2,c:2},
  how:[['hall','knock','202'],['counter','bell','Queen Street Pizza'],['street','call','Behind Maple Court']],
  hand:{s:[['rub','Peel back the carpet'],['rub','Leaf through the calendar'],['rub','Scrape out the window track'],['tap','Lift out the tins']],h:[['hold','Pull the fridge open'],['hold','Reach under the sink']]},
  web:{records:'Last tenant on file: E. Arsenault.', o:['MarrowTalk: does anyone remember Emile Arsenault?','"He put a card through every door that August. It said thank you for being good neighbours. I thought he was moving."','"Yes! He lives with his sister in Moncton. He mailed me fudge. I\'m allergic to fudge."'], x:['Queen Street sewer work, schedule','Queen Street will be down to one lane until March. Please mind the cones.'], y:['Emile Arsenault Memorial Arena, ice times','Named after a goalie, 1931 to 1988. Not the same man.']},
  rite:['hold','Pour the tea slowly'],
  set:c => { c.props[1].j = 'Garbage days are ticked off up to the 9th. The 9th is circled twice: "Rose, 50 years". After that, nothing.';
    c.people[0].j = '"He gave me his plants that July. All of them. I figured he was going to his sister\'s." She looks at her slippers.';
    c.files[0].j = '28 September, three years ago: "Man, 74, found in Queen Street apartment about seven weeks after his death. Police say it isn\'t suspicious and nobody else is being sought."';
    c.truth.j = 'Emile Arsenault, 74, took his own life in August, on the day of his fiftieth anniversary. His wife Rose had died that spring. Nobody knocked for seven weeks.'; }},
quarry: { kind:'homi', who:'Sarah Moreau', first:'Sarah', flip:{j:2,c:2},
  how:[['hall','knock','Fraser'],['hall','knock','Rectory'],['street','call','Foot of Quarry Hill']],
  hand:{s:[['tap','Work a plank loose'],['hold','Lift the cross off its pin'],['rub','Feel along the baseboard'],['rub','Rub the salt between your fingers']],h:[['rub','Rake through the ash'],['hold','Tip the chair over']]},
  web:{records:'Last tenants on file: S. Moreau and husband.', o:['Missing persons board: Sarah Moreau','"Her sister here. He says she left him. Sarah wouldn\'t leave without her coat. Her coat is still on the hook."','"Not missing! She teaches grade four in Iqaluit. Please take this page down, her mother keeps finding it."'], x:['Quarry Hill toboggan rules','No metal sleds. No night runs. The hill closes when the ambulance is busy.'], y:['Sarah Moreau, realtor, Trois-Rivieres','A different Sarah Moreau. She sells cottages and has very good teeth.']},
  rite:['tap','Tear the boards away'], set:c => { c.props[2].j = 'It was torn down. There is glass behind the baseboard, and half of a wedding photograph. The rest is missing.'; }},
lakeshore: { kind:'homi', who:'Claire Hoskins', first:'Claire', flip:{j:2,c:2},
  how:[['hall','knock','1303'],['hall','knock','Superintendent'],['counter','bell','Doughnuts, open late']],
  hand:{s:[['rub','Wipe down the tiles'],['turn','Turn each lock'],['rub','Feel the wall for screws'],['hold','Lift the chair']],h:[['hold','Push your hand down the side'],['hold','Drag the TV forward']]},
  web:{records:'Last tenant on file: C. Hoskins.', o:['Claire Hoskins, cellist, guest book','The last eleven messages are all from one address. "You changed the lock." "You changed it again."','"Vienna was sold out! Come home soon and play for us at the library."'], x:['Lakeshore Tower elevator petition','412 signatures. The elevator is still broken.'], y:['Hoskins Marine Supply','Rope, bait and outboard motors since 1951. No relation.']},
  rite:['turn','Turn the locks, one, two, three'], set:() => {}},
bakery: { kind:'super', who:'Toby Novak', first:'Toby', flip:{j:1,c:1},
  how:[['street','call','Level crossing'],['counter','bell','Crossing Diner'],['street','call','School bus stop']],
  hand:{s:[['rub','Rub the ceiling with your sleeve'],['rub','Peel the loose corner'],['turn','Try to turn the screws'],['hold','Crouch and hold the light close']],h:[['hold','Pull the tins away'],['hold','Drag the stove forward']]},
  web:{records:'Last tenants on file: Novak family. Children: Toby and two sisters.', o:['Things that should not have burned: Toby Novak','"I was on that crew. The ovens were cold. The closet wasn\'t even warm. And we could all hear a child counting."','"Opening day at my cafe in Halifax. Yes, those are my dad\'s butter tarts. Yes, I\'m the fort kid."'], x:['Level crossing noise complaints','Page 1 of 212.'], y:['Novak and Sons Plumbing','A different family. They would like people to stop asking for rye bread.']},
  rite:['count','Count to ten out loud'],
  set:c => { c.files[0].j = 'Seventeen years ago: "Night fire at Novak Bakery. Family escapes into snow. Boy, 6, found in closet. The closet hadn\'t burned. The coroner gave no cause."';
    c.files[1].j = 'Level crossing, one call. "All out. Ovens cold. No source found. Correction: one short."';
    c.truth.j = 'A fire with no source ran along the ceiling of the Novak Bakery and stopped at a closet. Toby Novak, 6, was hiding inside. He was not burned. Something had been playing hide-and-seek with him for weeks.'; }},
birch: { kind:'self', who:'Peg Doyle', first:'Peg', flip:{j:1,c:0},
  how:[['hall','knock','303'],['street','call','Front walk, Birch Place'],['hall','knock','204']],
  hand:{s:[['turn','Dial a number'],['rub','Run your fingers down the marks'],['rub','Peel the tape'],['rub','Feel along the dents']],h:[['hold','Reach under the cushions'],['rub','Leaf through the books']]},
  web:{records:'Last tenant on file: Mrs. P. Doyle.', o:['Birch Place residents board: Peg Doyle','"She asked me up for cribbage every week that winter. I kept saying next week. Please, if somebody asks you up, go."','"Peg is champion of the care home AGAIN. She says to tell Mr. Singh he still owes her."'], x:['Birch Place boiler notice','The boiler will be off on Tuesday. Wear a sweater.'], y:['Doyle family reunion, Cape Breton','Three hundred Doyles. None of them has heard of her.']},
  rite:['tap3','Knock back, three times'],
  set:c => { const L = LEADS.birch; c.people[0].j = '"I thought she was hanging pictures." His hands are shaking. "Four nights she knocked. I thought she was hanging pictures."';
    c.files[0].j = 'Letters page, two winters ago: "We all heard her knock. Each of us believed another had gone up to sit with her. Police say it wasn\'t suspicious. I say we should have gone. A resident of Birch Place."';
    c.truth.j = 'Peg Doyle, 81, knocked on the wall for four nights, asking for company. Nobody went. On the fifth she took her own life, and the whole stair had heard her ask.';
    L.hide[0][3] = 'A shoebox: her rings, her papers, and a list of who should have what. It is dated two winters ago and written very neatly.';
    L.uv.j = 'Slipper prints. From the chair to the telephone, to the wall, and back to the chair. The same walk, hundreds of times.';
    L.back[2][3] = '"She gave me her good scarf that week. I said, Peg, it isn\'t even my birthday."';
    L.link.j[0][2] = 'A final notice under the phone, and a letter saying the line was dead. She had nobody left to call, and no way to call them.';
    L.link.j[1][2] = 'Knocks in threes along a shared wall, and a letter that says everybody heard. She was not hanging pictures. She was asking.'; }},
aurora: { kind:'super', who:'Dan Tremblay', first:'Dan', flip:{j:3,c:3},
  how:[['hall','knock','102'],['hall','knock','Unit 6'],['street','call','Aurora Heights parking lot']],
  hand:{s:[['tapw','Knock along the wall'],['hold','Stand perfectly still'],['rub','Sort through the envelopes'],['hold','Put your arm into the cold']],h:[['hold','Reach into the drum'],['tap','Force the drawer']]},
  web:{records:'On site at handover: D. Tremblay, drywall crew.', o:['Aurora Heights crew group: Dan Tremblay','"Nobody framed that wall. I asked every man on the site. It was sixteen inches out when we came in on Monday, and Dan wasn\'t there."','"Dan here. I\'m fine, I moved to Sudbury for work. Whoever has my level, please mail it back."'], x:['Aurora Heights sales brochure','"Nearly new living." The photograph is of a different building.'], y:['Tremblay Drywall and Taping, Gatineau','A cousin, maybe. The number is out of service.']},
  rite:['hold','Lay the carnations down'],
  set:c => { const L = LEADS.aurora; c.people[1].j = '"We were one short on the last day. The foreman said Dan had quit. His lunch was still there. So was a wall, and not one of us had built it."';
    c.files[1].j = 'Approved plan: no partition. Measured at handover: 12 inches. A year later: 14. Last spring: 16. Under it the inspector wrote "I\'m retiring", at 44.';
    c.truth.j = 'Dan Tremblay, 38, leaned on a wall at Aurora Heights that nobody had built, and it closed. It has grown a little with every tenant since.';
    L.link.j[0][2] = 'Hollow until head height, not on the plan, and thicker every year. Nobody built that wall.'; }}
};
for (const c of CASES) { const s = STORY[c.id]; c.kind = s.kind; s.set(c); }

/* ---------- what you can buy, and what it does to each kind of dead ---------- */
const KIT = {
  salt:   { t:'Coarse salt', m:'salt', n:2, cost:30, d:'Pour a ring and stand in it. Strong against the unnatural.' },
  candle: { t:'Church candles', m:'candle', n:2, cost:35, d:'Steadies your nerve. The grieving stop and watch the light.' },
  bell:   { t:'Hand bell', m:'handbell', n:3, cost:50, d:'Three good rings before it cracks. A murdered one comes back angry.' },
  camera: { t:'Flash camera', m:'camera', n:2, cost:75, d:'Two flashes left. The murdered want to be seen.' },
  radio:  { t:'Pocket radio', m:'radio', n:0, cost:20, d:'Hisses when something is close. Always on.' },
  wedge:  { t:'Door wedge', m:'wedge', n:1, cost:25, d:'Holds one way in, once. Only the living bother with doors.' },
  horn:   { t:'Boat horn', m:'horn', n:1, cost:40, d:'One blast wakes the whole street. Anybody alive will run. The dead do not mind it.' },
  shoe:   { t:'Iron horseshoe', m:'shoe', n:0, cost:45, d:'Takes the first grab for you, every night.' }
};
