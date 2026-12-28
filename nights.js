// What there is to do at night, who speaks, and what each action looks like in your hands.
// vis: the object in your hands for each search   s = things inside, h = things you search, r = the last-night rite
const VIS = {
  maple:{s:['peel','pages','cloth','tin'],h:['door','reach'],r:'cup'}, quarry:{s:['plank','cross','reach','cloth'],h:['ash','chair'],r:'plank'},
  lakeshore:{s:['cloth','lock','cloth','chair'],h:['reach','push'],r:'lock'}, bakery:{s:['cloth','peel','screw','torch'],h:['tin','push'],r:'face'},
  birch:{s:['dial','cloth','peel','cloth'],h:['reach','pages'],r:'knock'}, aurora:{s:['knock','torch','pages','reach'],h:['reach','drawer'],r:'flowers'} };
// Evening jobs. Three a night, never the same one twice in one stay.   [id, place, label, action, words, object, haunted lines, harmless line]
const CHORES = [
  ['lock','door','Lock the front door','turn','Turn the key','lock',['The lock turns. You leave your hand on it for a while.','It was locked already.'],'The lock turns. You check it twice.'],
  ['curtain','curtain','Draw the curtains','rub','Pull the curtains across','cloth',['For a moment there were two reflections.','There is a handprint on the glass. On this side.'],'Your reflection in the glass, then cloth.'],
  ['tea','table','Drink your tea','hold','Lift the cup and drink','cup',['It has gone cold. You only just made it.','You poured one cup. There are two rings on the table.'],'Orange pekoe. The quiet is quite nice, really.'],
  ['dishes','tap','Wash the dishes','rub','Scrub a plate','cloth',['You wash one plate. Two are drying.','The water runs grey for a moment, then clear.'],'One plate, one fork. That was dinner.'],
  ['soup','stove','Heat up some soup','turn','Stir the pot','pot',['You look away. When you look back the spoon is still going round.','It tastes like somebody else salted it.'],'Tomato, from a can, ninety-nine cents.'],
  ['fridge','fridge','Clean out the fridge','hold','Pull the fridge open','door',['Somebody has labelled the shelves. One of the labels is your name.','There is a plate inside, covered, still warm.'],'Mustard, and a lemon that has given up.'],
  ['teeth','basin','Brush your teeth','rub','Brush','brush',['Your reflection stops brushing a moment after you do.','You bend to rinse. The mirror does not bend.'],'You are almost out of toothpaste as well.'],
  ['unpack','boxes','Unpack a box','hold','Fold the box open','box',['Your things have been taken out, wiped clean, and put back.','At the bottom is a sweater. It is not yours, and it has been worn.'],'Socks, a lamp, and a mug from your last job.'],
  ['bulb','lamp','Change the light bulb','turn','Screw in the bulb','bulb',['The old one was not burnt out. It was unscrewed.','The bulb is hot before you turn it on.'],'Sixty watts. It makes the place look worse.'],
  ['stain','uv','Scrub the mark','rub','Scrub','cloth',['It comes off. It comes back while you are wringing out the cloth.','You scrub until you notice that something is humming along.'],'It is only shinier now.'],
  ['diary','table','Write down what happened today','rub','Write','pen',['The page before is already filled in. It describes tonight.','You write one line. Underneath, the pen has pressed another.'],'"Nothing happened," you write, and underline it.'],
  ['mother','table','Phone your mother','turn','Dial the number','dial',['"Who\'s that with you?" she says.','She says you phoned an hour ago. She says you sounded so happy.'],'She asks if you are eating. You say yes.'],
  ['blanket','curtain','Nail a blanket over the window','tap','Hammer the nail in','hammer',['Between your blows, something is hammering back.','The blanket breathes in, once, and holds it.'],'It keeps out half the draft and all of the view.'],
  ['trap','closet','Set a mouse trap','hold','Bend down and set it','reach',['It snaps before you have baited it.','Every trap from last night is lined up, neatly, by the bed.'],'Peanut butter. You eat some of it yourself.'],
  ['mail','door','Go through the mail','rub','Sort the envelopes','pages',['One is addressed to you. The postmark is four years old.','A get-well card, signed by everyone in the building.'],'Three bills and a flyer for snow tires.'],
  ['socks','bath','Wash your socks in the tub','rub','Wring them out','cloth',['There is hair in the drain. You pull, and it goes on for a long time.','The water has fingerprints on it.'],'You cannot afford the laundromat either.'],
  ['visitor','door','Answer the door','hold','Open it a crack','door',['A casserole on the mat, and a note: "For whoever lasts."','Nobody. Then you see the wet footprints. They go past you, into the room.'],'A neighbour with half a casserole. "You looked hungry."']
];
// Things that wake you.   [id, place, label, task, action, words, object, every, haunted, harmless]
const NOISES = [
  ['mirror','basin','Cover the mirror','Something is breathing on the mirror','rub','Hang a towel over it','cloth',3.4,'Before the towel falls you see the room behind you. It is fuller than it should be.','Steam from the pipes. You cover it anyway.'],
  ['fridge','fridge','Shut the fridge','The fridge is wide open','hold','Push it closed','push',2.6,'Somebody has cleared the shelves. There is just enough room to sit.','The seal is worn out. So are you.'],
  ['under','bed','Look under the bed','Something is scratching under the bed','hold','Get down and look','torch',2.4,'Your own shoes, side by side, with the toes pointing at you.','A crisp packet, in a draft.'],
  ['window','curtain','Check the window','Something is tapping on the glass','hold','Wipe the glass and look out','cloth',2.8,'The taps come from this side of the glass.','A branch. You tell it to stop.'],
  ['ceiling','lamp','Bang on the ceiling','Someone is dancing upstairs','tap3','Bang with your fist','knock',3,'It stops. Then it knocks back, from inside your own floor.','"Sorry!" somebody shouts. It is their anniversary.'],
  ['box','boxes','Open the box','Something is ticking in your boxes','hold','Fold the box open','box',1.1,'A clock you have never owned. It is set to the minute you moved in.','Your own alarm clock, twelve hours wrong.'],
  ['burner','stove','Turn off the burner','A burner is on','turn','Turn the knob','screw',2.2,'The pan on it is clean, and there are two eggs in it, broken, waiting.','You left it on. You owe the fire hall an apology.'],
  ['tub','bath','Pull back the shower curtain','Somebody is humming in the bath','rub','Pull it aside, quickly','cloth',3.2,'The tub is dry. The humming moves behind you.','The pipes, singing. Rather well, in fact.']
];
// Belongings to gather on a night when the dead put them out for you. Each says a little about how it ended.
const KEEP = {
  maple:['Two concert tickets, unused, for the tenth of August.','A tie, already knotted.','Rose\'s reading glasses, polished every day.'],
  quarry:['A coat button with the thread still in it.','A bus ticket to Sudbury, one way, never punched.','A wedding ring, bent nearly flat.'],
  lakeshore:['A key that is not one of yours, cut last spring.','A block of rosin, cracked across.','A list of eleven dates.'],
  bakery:['A blue crayon, not melted at all.','One mitten.','A paper crown that says 7.'],
  birch:['A cribbage peg.','A thank-you card with no name filled in.','A telephone cord, cut to nothing by worry.'],
  aurora:['A pencil, chewed at one end.','A lunch tin with a note in it: "Home by six? x".','A level. The bubble moves when you hold still.'] };
// The dead, speaking. Played low and slow.
const GHOST = {
  maple:['Is somebody there?','I put the kettle on.','You\'re very kind to visit.','I didn\'t want to be a bother.','Rose? Is that you?'],
  quarry:['Can you hear me?','I\'m under you.','He said nobody would ask.','Don\'t let him nail it shut.','It\'s so heavy.'],
  lakeshore:['Did you lock it?','Did you lock it? Check again.','He has a key.','Stay on the phone with me.','He\'s in the hall.'],
  bakery:['Not yet.','Ready or not.','You\'re cold. You\'re getting warmer.','Count slower.','I\'m very good at hiding.'],
  birch:['Would you like a game of cards?','I can hear you through the wall.','Next week, she said. Next week.','Is it morning?','I knocked. Did you hear me knock?'],
  aurora:['It isn\'t level.','Who built this?','I can feel you leaning.','Tell her I\'m late.','It\'s getting smaller.'] };
const MURMUR = ['Did you hear that? No, turn it down.','I told you, somebody has moved in.','Leave it. It\'s only the pipes.'];
const PEOPLE = { 'Mrs. Kowalchuk, 202':['bf_emma',.9], 'Pizza cook downstairs':['am_fenrir',1], 'Kid with a hockey stick':['af_jessica',1.24], 'Mr. Fraser, next door':['am_santa',.95], 'Parish priest':['bm_george',.93], 'Letter carrier':['af_kore',1], 'Woman in 1303':['af_nicole',1], 'Superintendent':['am_adam',.9], 'Doughnut shop clerk':['am_puck',1.05], 'Crossing guard':['am_echo',.9], 'Woman at the diner':['af_bella',.97], 'Girl at the school bus stop':['af_sky',1.24], 'Mr. Singh, 303':['bm_lewis',.92], 'Man shovelling the walk':['am_liam',1], 'Woman with a white dog':['af_nova',1.05], 'Tenant in 102':['am_eric',1], 'Retired drywaller':['bm_dell',.88], 'Woman laying flowers':['af_sarah',.95], 'Mr. Whitlock':['am_michael',.97], 'Tip line':['af_alloy',1] };
const GVOICE = { maple:['am_onyx',.78], quarry:['af_nicole',.8], lakeshore:['af_nicole',.86], bakery:['af_sky',1.1], birch:['bf_emma',.74], aurora:['am_echo',.72] };
const quotes = l => [...l.replace(/<[^>]+>/g, '').matchAll(/"([^"]+)"/g)].map(m => m[1]).join(' ').trim();
const vkey = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36) + s.length; };
// What kind of night it is. Every stay deals these out in a different order.   j = haunted line, c = harmless line
const NIGHTS = {
  noises: { say: ['Something woke you. The light switch does nothing.', 'A noise. The power is out again.'] },
  fuse: { mood: 'The power is out', say: ['The power is out. Somebody has taken the fuses.', 'The power is out. You dropped the spare fuses when you unpacked.'],
    steps: [{ g: 'f', n: 2, task: 'Find the fuses', l: 'Pick up the fuse', type: 'hold', verb: 'Reach down for it', prop: 'reach', lay: 'fuse', j: ['It is standing on its end. Fuses do not land like that.', 'It is warm, as if somebody had been holding it.'], c: ['One, with a dust bunny attached.', 'There it is, under everything.'] },
      { need: 'f', p: 'door', task: 'Fit them in the box by the door', l: 'Open the fuse box', type: 'tap', n: 6, verb: 'Throw the switches', prop: 'breaker', lights: 1, j: ['The lights come on. You were not alone in the dark.'], c: ['The lights come on. So does the kitchen radio, somehow.'] }] },
  follow: { mood: 'It is moving', say: ['Somebody is moving under the floor. ', 'Something is alive under the floor.'],
    steps: [0, 1, 2].map(i => ({ g: 'w' + i, need: i ? 'w' + (i - 1) : 0, n: 1, task: ['Find where it is coming from', 'It has moved. Follow it', 'It has moved again'][i], l: 'Put your ear to the floor', type: 'hold', verb: 'Kneel down and listen', prop: 'face', every: 1.6, snd: 'under', j: [['Fingernails. They stop when you stop breathing.'], ['It is counting your steps, out loud, under its breath.'], ['It is not under the floor. It was never under the floor.']][i], c: [['Scratching, and something small being pleased with itself.'], ['A squeak, and the sound of a cracker wrapper.'], ['One mouse, one cracker. You let it have both.']][i] })) },
  vigil: { mood: 'It is too dark', say: ['Every bulb has gone, one after another, toward your bed. You kept some candle ends, somewhere.', 'Every bulb has gone at once. You kept some candle ends, somewhere.'],
    steps: [{ g: 'c', n: 3, task: 'Light the candle ends', l: 'Light the candle', type: 'hold', secs: 1.3, verb: 'Strike a match', prop: 'candle', flame: 1, j: ['The flame leans away from the corner behind you.', 'Your shadow is a moment late.', 'In the match light there are more shadows than people.'], c: ['It smells of birthday cake.', 'You nearly set fire to your sleeve.', 'It is almost cosy.'] }] },
  keep: { mood: 'Those are not yours', say: ['Things have been put out on the floor for you. They are not yours.', ''],
    steps: [{ g: 'k', n: 3, task: 'Gather what it left for you', l: 'Pick it up', type: 'hold', verb: 'Hold it up to the light', prop: 'reach', lay: 'keep', j: [], c: [] }] } };
// What the photograph in the library shows. The same person is in the window, and in the dark.
const LOOKS = { maple: 'an old man in a black suit, his tie done up to the collar', quarry: 'a young woman in a long green dress, with brown hair past her shoulders', lakeshore: 'a young woman in a pale dress, with long black hair and a cello case', bakery: 'a small boy in striped pyjamas and a paper crown', birch: 'an old woman in a dressing gown and pink slippers, with her white hair pinned up', aurora: 'a big man in an orange work jacket and a yellow hard hat, holding a red level' };
