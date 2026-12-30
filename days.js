// Living there by day, the inspector's job, and three homes you only ever see as an inspector. Loaded after more.js.
// The same floor seen in a mirror: a new set of rooms that still fits together.
const mirror = (L, o) => { const X = n => +(-n).toFixed(3), R = r => r === 1 ? 3 : r === 3 ? 1 : r, P = a => [X(a[0]), a[1], ...a.slice(2)];
  return { ...L, rooms: L.rooms.map(([n, a, z, b, y, f]) => [n, X(b), z, X(a), y, f]),
    walls: L.walls.map(([ax, p, a, b, h = [], m]) => ax === 'x' ? [ax, p, X(b), X(a), h.map(([u, v, ...r]) => [X(v), X(u), ...r]).sort((p, q) => p[0] - q[0]), m] : [ax, X(p), a, b, h.map(([u, v, s, t, d]) => d ? [u, v, s, t, -d] : [u, v, s, t]), m]),
    door: [X(L.door[0]), L.door[1], R(L.door[2])], closet: [X(L.closet[0]), L.closet[1], R(L.closet[2]), L.closet[3]], items: L.items.map(([k, x, z, r, q]) => [k, X(x), z, R(r), q]), home: L.home.map(([k, x, z, r]) => [k, X(x), z, R(r)]), empty: L.empty.map(([k, x, z, r]) => [k, X(x), z, R(r)]),
    lamps: L.lamps.map(P), spawn: [X(L.spawn[0]), L.spawn[1], -L.spawn[2]], wake: [X(L.wake[0]), L.wake[1], -L.wake[2]], final: P(L.final), cams: L.cams.map(([a, b, f]) => [[X(a[0]), a[1], a[2]], [X(b[0]), b[1], b[2]], f]), ...o }; };
Object.assign(HOMES, {
  orchard: mirror(HOMES.birch, { note: 'A bungalow turned back to front', H: 2.4, trim: '#8a6a4a', leaf: '#a9b59a', lamp: '#ffd9a0', cab: '#b08a5a', curtain: '#b06a4a', sig: 'tap', props: { calendar: [1.7, 0, 0], keyhook: [4.4, -1.6, 3], mail: [-2.2, 1.9, 0], logbook: [-2.6, 3.3, 0] } }),
  cannery: mirror(HOMES.lakeshore, { note: 'A net loft over the old cannery', H: 2.7, trim: '#3f3a34', leaf: '#7f8f8a', lamp: '#ffcf90', cab: '#4f6a6e', curtain: '#8a5a3c', sig: 'door', props: { locks: 'door', newmat: [-2.6, .2, 0], mirrormark: [-1.95, 2.6, 0], boots: [0, 4.5, 3] } }),
  rink: mirror(HOMES.quarry, { note: 'Caretaker\'s rooms, over the ice', H: 2.3, trim: '#4a5a66', leaf: '#cfd8da', lamp: '#e6f0ff', cab: '#7f98a6', curtain: '#4a6a8a', sig: 'tap', props: { cold: [-1.4, 0, 0], crayon: [-4.1, -1.1, 0], scratch: 'door', newmat: [.2, -1.6, 0] } })
});
CASES.push(
{ id:'orchard', job:1, name:'Orchard Lane Bungalow', type:'house', wall:'#c2a878', trim:'#f0e8d4', doorc:'#8c5a2f', room:'#dccfa8', size:'2 rooms, 700 sq ft', built:1954, walk:'End of the lane', rent:690, avg:1850, blurb:'Mature garden. Quiet lane. Recently cleared.',
  photo:'The flyer promises a mature garden. In the picture there is one bare tree, and snow.',
  props:[
   {p:'calendar', l:'Wall calendar', t:'A calendar, with a small star on each Sunday.', j:'The stars are his daughter\'s visits. They stop in March, and he went on drawing empty circles.', c:'The last star says "Moving in with Beth. FINALLY."'},
   {p:'keyhook', l:'Key hooks', t:'Two key hooks, labelled in neat capitals.', j:'Every key has a fresh paper tag: who it is for, and what it opens. He did them all in one evening.', c:'A plastic fish, and a tag: "Shed. Mind the wasps."'},
   {p:'mail', l:'Mail on the floor', t:'Mail, still under the slot.', j:'Four thank-you cards came back unopened. He had posted them all on the same day.', c:'Seed catalogues, all forwarded to Beth\'s.'},
   {p:'logbook', l:'Garden diary', t:'A garden diary.', j:'"Apples given away. Tools given away. Nothing left to look after."', c:'"Wasps 4, me 0. Selling up."'}],
  people:[
   {who:'Woman with a wheelbarrow', f:{hair:'#7a5a3a',cut:'bun',top:'#6a7a4a'}, t:'"He gave me his good spade."', j:'"He said he wouldn\'t need it in the spring. I said, don\'t be silly. That\'s what I said."', c:'"He can\'t bend down any more. His daughter does the bending."'},
   {who:'School bus driver', f:{hair:'#2a2522',cut:'cap',top:'#c89a3a',skin:'#9a6a4a'}, t:'"He waved at my bus every morning."', j:'"One Monday he didn\'t. I finished my route first. I think about finishing my route."', c:'"He still does. He\'s just further along the route now."'},
   {who:'Minister', f:{hair:'#c4c0b6',cut:'short',top:'#26262c',old:1}, t:'"I knew Arthur well."', j:'"I thought I knew Arthur well."', c:'"He sings too loudly. I miss it."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Last April: "Retired teacher, 77, found at home on Orchard Lane. Not suspicious, police say. His pupils are asked not to blame themselves."', c:'Last April: "Wasps close Orchard Lane for third day."'},
   {src:'City property records', j:'House clearance, one day. "Contents already boxed and labelled by the owner."', c:'Pest control, eleven visits. Rent reduced until the nest under the porch is gone.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The last owner gave away most of his things. You will find labels on the rest."',c:'"Something is living under the porch. Please leave it alone."'}],
  truth:{j:'Arthur Bell, 77, gave everything away, labelled what was left, and took his own life in April. Everybody had noticed one small thing. Nobody had put them together.',c:'There is a wasp nest under the porch as big as a stove. Arthur Bell lives with his daughter.'}, ghost:{offer:''}},
{ id:'cannery', job:1, name:'Cannery Loft', type:'block', wall:'#6f5648', trim:'#cfc3a6', doorc:'#33454a', room:'#c6bea6', size:'Net loft, 620 sq ft', built:1926, walk:'On the old pier', rent:610, avg:1950, blurb:'Industrial character. New floor in part. Water views.',
  photo:'"New floor in part." The part is the size of a rug.',
  props:[
   {p:'locks', l:'Locks on the door', t:'Three locks on a loft over a fish cannery.', j:'They are on the wrong side. They lock from the hall.', c:'A note: "Raccoons can do two."'},
   {p:'newmat', l:'New square of floor', t:'One square of the floor is new.', j:'Underneath, the old boards have been planed down by hand. The shavings are dark.', c:'Underneath there is a hole, chewed, the size of a raccoon.'},
   {p:'mirrormark', l:'Pale square on the wall', t:'Something hung here.', j:'Four screws, and a scrap of a photograph: two brothers and one boat. One face is scratched out.', c:'Somebody pencilled: "Mirror moved. He kept fighting it."'},
   {p:'boots', l:'Boot tray', t:'A tray for sea boots.', j:'One pair, two sizes. Somebody left in the wrong boots.', c:'Small muddy hand prints. Not a child\'s.'}],
  people:[
   {who:'Net mender', f:{hair:'#8b8880',cut:'towel',top:'#3f5f6b',beard:'#8b8880',old:1}, t:'"Two brothers had it. One boat."', j:'"Only one of them sold it. I asked about the other. He said, he signed too. Dead men don\'t sign."', c:'"They sold it and bought a bigger one. It\'s named after the raccoon."'},
   {who:'Harbour master', f:{hair:'#1f1a18',cut:'bob',top:'#2f3f5a',skin:'#b98a68'}, t:'"I log everything that leaves this pier."', j:'"The boat went out at three in the morning, sitting low. It came back sitting high."', c:'"I\'ve logged that raccoon forty times."'},
   {who:'Fish and chip cook', f:{hair:'#a8482a',cut:'cap',top:'#d9d4c8'}, t:'"They ate here on Fridays."', j:'"The last Friday, one of them ate both plates. His knuckles were skinned."', c:'"The raccoon eats here on Fridays now."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Last autumn: "Man, 41, charged after brother\'s body found off old pier. Police say he was killed in the loft they shared."', c:'Last autumn: "Raccoon evades capture for ninth week."'},
   {src:'City property records', j:'Sale of a fishing boat. Two signatures, in one handwriting.', c:'Animal control: "Entry points sealed: 14. Entry points found since: 3."'}],
  agent:[{q:'What is the small inconvenience?',j:'"There was an argument in the family that owned it. The argument is over now."',c:'"Something gets in at night. It knows how to open the doors."'}],
  truth:{j:'Neil Garrity, 41, was killed in the loft by his brother, who wanted to sell the boat. The brother has been charged.',c:'It is a raccoon. He knows how to open doors.'}, ghost:{offer:''}},
{ id:'rink', job:1, name:'Rink Road, Upper', type:'split', wall:'#5f7480', trim:'#dfe6e8', doorc:'#2f4a6a', room:'#c9d3d2', size:'Caretaker\'s suite, 760 sq ft', built:1967, walk:'Over the skating rink', rent:480, avg:1600, blurb:'Skating included. Cool in summer.',
  photo:'There is frost on the inside of the lens. The picture is dated July.',
  props:[
   {p:'cold', l:'Cold patch on the wall', t:'One patch of the wall is cold.', j:'It is colder than the rink. Your breath freezes to it, and it has frozen other breath, lower down.', c:'An ice machine is on the other side. It says so on the pipe.'},
   {p:'crayon', l:'Child\'s drawing', t:'A drawing of people skating.', j:'There are eleven skaters on the ice, and one under it. He is waving.', c:'"Uncle Gus drives the ZAMBONI!!"'},
   {p:'scratch', l:'Marks on the door', t:'Scratches, low on the door.', j:'Skate blades. They come up the stairs, one mark for each step, and stop on this side.', c:'Hockey bags. Forty years of hockey bags.'},
   {p:'newmat', l:'New carpet', t:'A square of new carpet.', j:'It is wet. You press it, and ice creaks.', c:'A tag: "Replaced after nacho incident."'}],
  people:[
   {who:'Skating teacher', f:{hair:'#c9b58a',cut:'bun',top:'#7a4a6a'}, t:'"Gus kept the best ice in the county."', j:'"He told me that somebody was skating at night. He put flour down. It was bare feet, he said."', c:'"He\'s in Florida. He sends us pictures of a swimming pool."'},
   {who:'Goalie', f:{hair:'#2a2019',cut:'towel',top:'#c8322b'}, t:'"I\'m always the last one off."', j:'"I heard him say, you\'ll catch your death. There wasn\'t anybody else there."', c:'"The compressor bangs all night. I sleep through it. I\'m a goalie."'},
   {who:'Paramedic', f:{hair:'#1d1a1a',cut:'short',top:'#2f5a4c',skin:'#a9785a'}, t:'"I know that building."', j:'"July. Thirty degrees out. He was in his bed, under four blankets, frozen right through. I don\'t go in there."', c:'"Sprained ankles, mostly. And one tray of nachos."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Two summers ago: "Rink caretaker, 58, dead in heat wave. Coroner gives the cause as cold and declines to say more."', c:'Two summers ago: "Caretaker retires to Florida. \'I am never being cold again.\'"'},
   {src:'City property records', j:'Power was cut to the rink that week. The meter reads zero. The ice did not melt.', c:'Noise complaint, 1 of 58: compressor, all night, every night.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The bedroom gets very cold, even in summer. I can\'t tell you why."',c:'"There is a machine downstairs. It makes a loud noise all night."'}],
  truth:{j:'Gus Lindqvist, 58, froze to death in his bed, in July, with the power off. Something had been coming up the stairs from the ice.',c:'The compressor bangs all night, every night. Gus Lindqvist lives in Florida.'}, ghost:{offer:''}}
);
Object.assign(LEADS, {
orchard:{ hide:[['sofa','Search the couch','Something is under the cushion.','A list in capitals: "Milk stopped. Paper stopped. Cat to Joan."','Four empty cans of wasp spray, and a fly swatter in two pieces.'],['shelf','Search the bookshelf','Gaps between the books.','Each gap has a slip of paper with a name. He had given them away, one by one.','Large print books, all gone to Beth\'s.']],
  uv:{at:[1.7,1.35,3],floor:1,l:'Glow on the carpet',t:'The carpet glows.',j:'One chair stood here for years, turned to the lane. You can see where his feet were.',c:'Wasp spray. Someone emptied can after can, going backwards.'},
  watch:{t:'A shape sits in the window.',j:'It looks up at every car. Every car goes by.',c:'It is a coat, hung up to dry.'},
  back:[[0,'s3','the garden diary','"The tools? He gave them all away in one week. I got the spade. We each got something, and we never said so to each other."','"He never did beat those wasps."'],[1,'s0','the stars on the calendar','"She moved out west. He told me she still came on Sundays. She didn\'t."','"That\'s Beth. She drives like a maniac."'],[2,'s2','the cards that came back','"I had one too. I thought it was only good manners."','"Beth answers his mail. She answers mine as well."']],
  link:{j:[['s3','f1','Nothing left to look after, and a house already packed in boxes. He was getting ready.'],['s0','p1','The visits stopped, and then the waving stopped. Two people each saw half of it.']],c:[['s0','f0','He moved out in the week the lane was closed. The wasps won.'],['h0','f1','Four empty cans in the couch, and eleven visits from pest control.']]}},
cannery:{ hide:[['sofa','Search the couch','Something hard is under the cushion.','A bill of sale, practised over and over. The same signature, forty times.','A half-eaten fish, hidden with care.'],['tv','Look behind the TV','A gap behind the TV.','One boot, size eleven. The laces have been cut.','A nest: three socks, a spoon, a TV remote.']],
  uv:{at:[-2.95,5,2],y:1.75,l:'Marks on the bathroom wall',t:'The wall glows.',j:'It has been scrubbed in rows, the way you scrub a deck. He missed the ceiling.',c:'Little hands, all the way up to the soap.'},
  watch:{t:'Something moves behind the glass.',j:'A man is on his knees, scrubbing. He never gets to the end of the floor.',c:'It opens the window, looks at you, and closes it.'},
  back:[[0,'h0','the practised signature','"That\'s Neil\'s name. That isn\'t Neil\'s hand. He was left-handed."','"He took my sandwich once. From inside my coat."'],[1,'s3','the boots','"He told me Neil had gone up north. Without his boots?"','"Those prints are all over my log book."'],[2,'s1','the new floor','"He asked me what gets blood out. Fish blood, he said."','"I put that floor in. He watched me do it."']],
  link:{j:[['h0','f1','Forty practice signatures, and a sale signed twice in one hand.'],['s0','p1','Locks on the outside, and a boat that went out heavy at three in the morning.']],c:[['s0','f1','Three locks, fourteen holes, and something that can open both.'],['h1','f0','Socks, a spoon and a remote. He has been living well for nine weeks.']]}},
rink:{ hide:[['fire','Rake through the ash','The fireplace has been used hard.','Chairs, shelves, a drawer. He burned the furniture, in July.','Old hockey sticks, and marshmallow.'],['rocker','Rocking chair','A chair, with a blanket on it.','It is turned to the floor vent. He was watching the ice through it.','A pillow with earplugs pinned to it.']],
  uv:{at:[-.3,-2.3,0],floor:1,l:'Prints on the carpet',t:'Prints glow on the carpet.',j:'Small bare feet. They go to the bed. Between the steps there is a thin line, as if from a blade.',c:'Cheese sauce, and a paw print from the cat that found it.'},
  watch:{t:'The rink is dark. A light comes on upstairs.',j:'He is breathing on the glass, and drawing in it with one finger. It says "COLD".',c:'It is the goalie, looking for her other glove.'},
  back:[[0,'u','the bare footprints','"I found them on the ice too, in the morning. Going round and round. And then not."','"That\'s Nacho. She lives in the penalty box."'],[1,'s1','the drawing','"The one under the ice? My little brother says he knocks."','"That\'s Gus! He let me ride it once."'],[2,'h0','the burnt furniture','"His hands were burned and frozen. Both. You tell me."','"We do that after every final. It\'s tradition."']],
  link:{j:[['h0','f0','He burned his chairs in a heat wave, and the coroner wrote "cold".'],['s0','f1','A wall colder than ice, and a meter that reads zero.']],c:[['s0','f1','The ice machine and fifty-eight complaints are the same thing.'],['h1','f0','Earplugs, and a man who never wants to be cold again.']]}}
});
const J3 = (kind, who, how, hs, hh, web) => ({ kind, who, first: who.split(' ')[0], flip: null, how, hand: { s: hs, h: hh }, web, rite: ['hold', ''], set() { } });
Object.assign(STORY, {
orchard:{ ...J3('self','Arthur Bell',[['street','call','Orchard Lane'],['street','call','Bus turning circle'],['hall','knock','Manse']],[['rub','Leaf through it'],['hold','Read the tags'],['rub','Sort the mail'],['rub','Turn the pages']],[['hold','Reach under'],['rub','Feel along the shelf']],{records:'Owner on file: A. Bell.',o:['Class of 1981 reunion: Arthur Bell','"He wrote to every one of us in April. I meant to write back."','"Mr. Bell came! He danced! Beth had to drive him home!"'],x:['Orchard Lane potholes','There are nineteen.'],y:['Bell Funeral Home','No relation. They are asked that a lot.']}), flip:{j:1,c:2} },
cannery:{ ...J3('homi','Neil Garrity',[['street','call','The old pier'],['counter','bell','Harbour office'],['counter','bell','Fish and chips']],[['turn','Try the locks'],['rub','Lift the square'],['rub','Wipe the wall'],['hold','Lift the tray']],[['hold','Reach under'],['hold','Drag the TV out']],{records:'Tenants on file: N. and R. Garrity.',o:['Marrow Bay boats: Neil Garrity','"Neil would never sell her. Has anybody SEEN Neil?"','"Neil and Rob with the new boat. Her name is BANDIT."'],x:['Pier parking','There is none.'],y:['Garrity Flowers','They have not heard from their cousins.']}), flip:{j:2,c:3} },
rink:{ ...J3('super','Gus Lindqvist',[['counter','bell','Skate rental'],['street','call','Players\' entrance'],['street','call','Ambulance bay']],[['hold','Lay your hand on it'],['rub','Smooth it flat'],['rub','Feel the marks'],['hold','Press down on it']],[['rub','Rake through the ash'],['hold','Turn it round']],{records:'Caretaker on file: G. Lindqvist.',o:['Marrow Bay Skating Club: Gus Lindqvist','"He rang me in July and asked if I could hear skating. I could."','"Greetings from Tampa! It is 34 degrees! I hate it! Gus"'],x:['Public skating hours','Closed for bangs.'],y:['Lindqvist Refrigeration','Same trade, different family.']}), flip:{j:3,c:1} }
});
for (const id of ['orchard', 'cannery', 'rink']) CASES.find(c => c.id === id).kind = STORY[id].kind;
Object.assign(VIS, { orchard:{s:['pages','lock','pages','pages'],h:['reach','pages'],r:'cup'}, cannery:{s:['lock','peel','cloth','tin'],h:['reach','push'],r:'lock'}, rink:{s:['reach','pages','cloth','peel'],h:['ash','chair'],r:'cup'} });
Object.assign(LOOKS, { orchard:'a thin old man in a cardigan, waving', cannery:'a big man in a sea sweater, laughing, with his brother cut out of the picture', rink:'a man in a blue work coat, standing on the ice' });
Object.assign(PEOPLE, { 'Woman with a wheelbarrow':['af_bella',.95], 'School bus driver':['am_onyx',1], 'Minister':['bm_george',.9], 'Net mender':['bm_fable',.9], 'Harbour master':['af_kore',1], 'Fish and chip cook':['am_puck',1], 'Skating teacher':['af_nova',1], 'Goalie':['af_sky',1.05], 'Paramedic':['am_eric',.95] });

/* ---------- outside the door: one thing you pass on the way in ---------- */
const YARD = {
  maple:['Recycling bin','Seven weeks of newspapers, still rolled up.','Forty empty tins of fudge.'], quarry:['Coal shed','A woman\'s suitcase, burned at one end, pushed right to the back.','A toboggan with "GRADE 4" painted on it.'],
  lakeshore:['Delivery box','Eleven bunches of flowers, all dead. No card on any of them.','Cello strings, returned to sender: Vienna.'], bakery:['Bins','A small coat, untouched by fire. The buttons are done up.','A hundred butter tart boxes, licked clean.'],
  birch:['Buzzer panel','Somebody has worn the paint off 302, from the inside.','A sticker: "Biscuit is a GOOD DOG".'], aurora:['Skip','Sheets of new drywall. Each one is cracked in the shape of a back.','Foam offcuts, marked "SOUND PANEL".'],
  cedar:['Window well','A crushed coffee cup, and nine cigarette ends, all facing the window.','A dead pump, and a very wet teddy bear.'], ferry:['Ash can','A master key, snapped in half.','A pillow with a note: "I give up. The horn wins."'],
  chapel:['Ditch','Tire tracks go in. No tracks come out.','A dented alarm clock, thrown from a window.'], beacon:['Front step','Weed on every step, all the way up. It is still wet.','One shovel, broken in two.'],
  orchard:['Garden shed','Empty. Swept. A card on the nail says "For whoever is next".','Something in here is humming. You close the door.'], cannery:['Fish crates','An anchor chain has been cut short. The other end is missing.','A crate with a door gnawed in it, and curtains.'], rink:['Snow pile','It is July snow, says a dated stick. It never melted.','Nachos, frozen in ice, like a fossil.'] };

/* ---------- living there by day ---------- */
// tin = what is hidden under the floor.   own = something of each neighbour's that turns up in your home, in the order of the neighbours
const DAYS_IN = {
  maple:{ tin:['A tea caddy lid, engraved "Rose and Emile". He wrote: "Two cups, always. She says good evening first."','A letter to the next tenant: "Buy better carpet."'], own:['a knitting needle','a pizza cutter','a hockey puck'] },
  quarry:{ tin:['Nails, bent, pulled out by hand from the inside. Scratched on the lid: "Say my name. Take the boards down."','Forty gold stars, unused.'], own:['a pipe cleaner','a rosary','a rubber stamp marked EXPRESS'] },
  lakeshore:{ tin:['Three keys and a diagram of a chair under a door handle. "Every lock. Then the chair."','A ticket to Vienna, used.'], own:['a silk sleep mask','a breaker tag','a pair of icing tongs'] },
  bakery:{ tin:['A game written in crayon: "I hide. You count to ten. OUT LOUD. Then you say Found you."','The recipe for the butter tarts.'], own:['a whistle on a cord','an order pad','a unicorn pencil case'] },
  birch:{ tin:['A cribbage score, one player only. "Three knocks means: are you up? Nobody knocks back."','Fourteen dollars and a quarter, marked "Singh".'], own:['reading glasses and a crossword','a leather work glove','a dog whistle'] },
  aurora:{ tin:['A florist\'s card, never sent: "White carnations, for Ellen. Sorry I\'m late. Phone her."','A foreman\'s apology, and a voucher for earplugs.'], own:['a box of earplugs','a taping knife','a ribbon off a bouquet'] },
  cedar:{ tin:['Joanne\'s list. "Four knocks, slow. A foot that drags. He looks in the closet. It is always a parcel."','A certificate: "Best Bailer, Cedar Street".'], own:['a sticky note in green pen','a bus transfer punch','a bottle opener on a string'] },
  ferry:{ tin:['Colin\'s notes. "Two knocks. Keys, dozens. He looks in the tub. He says there is a leak."','A tuning fork, and a pair of earplugs.'], own:['a brass desk bell','a log book of road miles','a headphone cushion'] },
  chapel:{ tin:['Hannah\'s sketch of him, in socks. "Five knocks. No footsteps. Curtains first. He is always so sorry."','Forty-one resignation letters, all to the bell.'], own:['an ear tag for a cow','a windshield scraper','a magnifying glass'] },
  beacon:{ tin:['The last log page: "It does not want in. It wants OUT. I have been holding the wrong side of the door."','A clock, engraved "For your hearing. Sorry."'], own:['a fishing lure','a red helmet badge','a stack of tour tickets'] } };
// What they say now that you live there. The same words sound different through a chain.
const TALK = {
  shut: ['Go away. Please.'], chain: ['What do you want now?', 'We heard you last night.', 'Mr. Whitlock says you ask a lot of questions.'], mid: ['Oh. It\'s you.', 'You\'re still here, then.'], warm: ['Come in, come in. You look frozen.', 'I was hoping that you would come by today.'],
  back: ['That\'s mine! Where did you find it?'], notmine: ['That isn\'t mine.'], sorry: ['All right. But keep it down.'], pry: ['I don\'t talk about them. Not to you.'], hello: ['Well. Good morning to you too.'], gift: ['Please, take this home with you.'], nothing: ['I slept very well, thank you.'],
  see: { door: ['There was somebody at your front door. He was only listening.'], window: ['Somebody was standing under your window. He was there an hour.'], third: ['It wasn\'t the door he was looking at, or the window. He knows another way.'] },
  heard: { super: ['It wasn\'t a person I heard. People breathe.'], self: ['I heard crying. I don\'t think it was you.'], homi: ['I heard somebody ask for help. It wasn\'t your voice.'], small: ['I heard you snoring, mostly.'] },
  save: ['Are you all right in there? I\'m coming in!'] };

/* ---------- the job ---------- */
const PAY = { j: 60, c: 45, rent: 70, up: 30, bribe: 60, fine: 50 };
const BOSS = { hair: '#8b8880', cut: 'bun', top: '#3a4a5c', old: 1 };
const BOSSL = { offer: ['You\'ve lived in three of his homes, and you\'re still walking around. The city could use you.', 'Find out what happened, and write it down. We pay on Fridays. The landlords won\'t like you.'],
  good: 'That one was right.', kind: 'Somebody died there, but not like that. I can\'t pay for that.', none: 'You are probably right, but this is not enough proof.', missed: 'You wrote that nobody died. A family moved in on Wednesday.', false: 'Nobody died there. The owner has a lawyer.', evict: 'I\'m sorry. Your landlord is on that list too.', fired: 'That\'s three. I need the badge back.', done: 'That\'s all of them. He\'s taken his sign down.' };
// what each person nearby seems to care about, once you have met them. It must fit the clue in LEADS.back, and never say who is right.
const ASK = {
maple:["She counts everything in days and weeks. She would know a date.", "He keeps sniffing the air. Smells and cleaners bother him.", "The kid keeps looking up at your windows, and it is not dark yet."],
quarry:["He watches the chimney while you talk.", "Something he made by hand is in that house. He asks if it is still up.", "They look at your boots, and at where you have been standing."],
lakeshore:["She keeps turning her own key while she talks.", "He looks after the power, and what stays on after dark.", "The tenant used to tell this clerk things, and write things down."],
bakery:["They knew the family's little boy, and what he liked to do.", "She is wiping the counter. She says some marks never come off.", "She waits for the bus early, before it is light, and looks up."],
birch:["He shares a wall with that apartment.", "He says he once fixed something on every door in the building.", "She asks if anything was left behind, somewhere soft."],
aurora:["They are awake late, and the units share one long front.", "He knocks on things to hear if they are solid.", "She asks if any of the workers left clothes."],
cedar:["They keep touching the edge of their own door.", "He remembers people by how they walk.", "He knows what people hide in the warm part of a basement."],
ferry:["The night clerk hears every television in the building.", "He is eating something cold out of a paper bag.", "She is only one wall away from you. Not quite a wall."],
chapel:["The farmer looks at your feet, not your face.", "The driver asks if the teacher was any good at faces.", "The officer wants to know if anything is still written in there."],
beacon:["They hold one hand out flat, to show you how deep.", "They ask if you have looked at the pipes.", "The guide asks if his things are still by the door."],
orchard:["She says he wrote down everything he planted.", "The driver knows who came to visit, and on which day.", "The minister asks if anybody is picking up his letters."],
cannery:["They look at your hand while you sign for the coffee.", "The harbour master checks what people wear on their feet.", "The cook asks how the carpentry is holding up."],
rink:["She looks for tracks every morning, before anybody skates.", "The goalie has a little brother who is always colouring.", "The paramedic keeps rubbing their hands, as if near a fire."] };
