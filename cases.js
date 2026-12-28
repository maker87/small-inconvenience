// Every home has one surface (price, pictures, props) and two possible truths.
// j = stigmatized property: someone died badly there. c = the inconvenience really is small. One is picked per run.
// Rules for writers:
//  - in a "c" home every odd thing has a findable ordinary reason; in a "j" home the reasons fall apart when compared.
//  - the agent never tells a flat lie. He says "small inconvenience", and everything he adds is technically true.
const CASES = [
{ id:'maple', name:'Maple Court 203', type:'walkup', wall:'#8c4a38', trim:'#e3dccb', room:'#d3c8ae', size:'1 bedroom, 480 sq ft', built:1957, walk:'6 min walk to the Queen Street bus',
  rent:640, avg:1650, blurb:'Bright second-floor corner. Heat included. Carpet refreshed.',
  photo:'One square of the bedroom carpet is a different colour from the rest. The flyer says "carpet refreshed", but nobody refreshes a single square for looks.',
  props:[
   {p:'newmat', l:'Patch of new carpet', t:'One square of carpet still smells of the store. The rest is the colour of old tea.', j:'You lift the corner. The floorboards under it have been sanded and varnished. Only there.', c:'You lift the corner. There is a bleach burn underneath, the exact shape of a tipped bucket.'},
   {p:'calendar', l:'Wall calendar', t:'A hardware store calendar, still on August, three years ago.', j:'Garbage days are ticked off up to the 9th. After that, nothing.', c:'The 31st is circled: "Movers 10 a.m. Moncton!!"'},
   {p:'flies', l:'Window track', t:'Dead flies in the window track.', j:'Hundreds of them, packed under a strip of new caulking.', c:'A dozen or so, and a cleaning invoice stuffed in the gap: "windows not done, ran out of time".'},
   {p:'cans', l:'Closet floor', t:'Someone left tins in the closet.', j:'Eleven tins of industrial odour neutralizer. The newest was opened this month.', c:'Eleven half-used tins of floor wax, three sponges and a mop with no handle.'}],
  people:[
   {who:'Mrs. Kowalchuk, 202', f:{hair:'#777',cut:'bun',top:'#7a4b6a',old:1}, t:'"Mr. Arsenault? Very quiet. He always held the door."', j:'"That summer I figured he was at his sister\'s. I did wonder about the drains." She looks at her slippers.', c:'"He went to live with his sister in Moncton. He mails me fudge. Do you want some? There\'s a lot of fudge."'},
   {who:'Pizza cook downstairs', f:{hair:'#1c1a1a',cut:'cap',top:'#d9d4c8',skin:'#cf9d75',beard:'#1c1a1a'}, t:'"203? They had a crew in there for a week."', j:'"White suits, masks, no name on the van. They paid me for the lost business. Who does that?"', c:'"One guy with a bucket. He put it through my ceiling, eh, right onto a large Hawaiian."'},
   {who:'Kid with a hockey stick', f:{hair:'#2a2019',cut:'towel',top:'#c8322b',kid:1}, t:'"That\'s the ghost apartment."', j:'"The cops put a sheet over the stairs. My mom said don\'t count how many went up."', c:'"I made it up so Tyler would be scared. Now he won\'t come up to get his puck!"'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'28 September, three years ago: "Man in his 70s found in Queen Street apartment. Police believe he had died about seven weeks earlier. No foul play."', c:'September, three years ago: nothing for Queen Street except a burst water main and a peewee hockey score.'},
   {src:'City property records', j:'No damage claim, no flooring permit. One invoice from a "trauma and biohazard" cleaning company, unit number blacked out.', c:'Maple Court has a demolition permit for 26 months from now. New tenants only get a short lease, so rents are cut by more than half.'}],
  agent:[{q:'What is the small inconvenience?',j:'"It needed some cleaning. It\'s been cleaned. Very, very thoroughly."',c:'"The cleaning. I\'ll be honest with you, it isn\'t our best work."'},{q:'Who lived there before?',j:'"An older gentleman. He\'s no longer with the building."',c:'"An older gentleman. He\'s out east now, I believe."'}],
  truth:{j:'Mr. Arsenault, 74, died alone in August. Nobody knocked for seven weeks.',c:'The cleaner was terrible, burned the carpet and quit halfway. The building comes down in 26 months. Mr. Arsenault is in Moncton, mailing fudge.'},
  sig:{task:"The kettle is whistling", l:"Take the kettle off", j:"You never filled it. There are two cups set out.", c:"You fell asleep with it on. You really should get a timer."},
  ghost:{pace:0.7, drain:0.8, look:'oldman', offer:'Pour two cups of tea and say good evening', wake:['In the morning there is a dent in the cushion across the table from you.','The garbage has been put out. It was not you, and it is the wrong day.','Your boots have been knocked clean of snow and set side by side.','Both cups are empty. The apartment smells of toast and sunshine.'],
   peace:'He only wanted somebody to notice he was there. You say good evening every night, and some nights the door is held open for you.'}},

{ id:'quarry', name:'House on Quarry Hill', type:'house', wall:'#c9d0cc', trim:'#3c4a52', room:'#d8ceb4', size:'2-bedroom house, 910 sq ft', built:1949, walk:'Bus 14 min, then uphill 6 min',
  rent:980, avg:2600, blurb:'A whole house with a yard. Bedroom closet not in use. Pets welcome.',
  photo:'The closet is boarded over with fresh planks. The flyer calls it "not in use", which is an odd thing to say about the only closet in the house.',
  props:[
   {p:'nailed', l:'Boarded closet', t:'New planks, old closet.', j:'Forty nails, some bent by a hand in a hurry. Something was being closed in, not closed off.', c:'A contractor\'s tag hangs from a neat screw: "Floor rotten, don\'t step. Quote sent."'},
   {p:'ofuda', l:'Palm cross', t:'A cross woven from dry palm is pinned above the closet.', j:'There are three older ones behind the trim. Each has been snapped down the middle.', c:'It is from Palm Sunday at the church down the road. The house next door has the same one.'},
   {p:'altarmark', l:'Pale patch on the wall', t:'A rectangle the sun never reached. A big framed picture hung here.', j:'It was torn down. There is glass behind the baseboard, and half of a wedding photograph. The other half has been cut away.', c:'The hook was taken out and the hole filled. Whoever moved it took care.'},
   {p:'salt', l:'Salt by the door', t:'White salt on the floor by the front door.', j:'It is table salt, in one careful, unbroken line. It is fresh, though no one has lived here for a year. It is on the inside.', c:'It is road salt. The rest of the bag is on the porch: "Works to minus 25".'}],
  people:[
   {who:'Mr. Fraser, next door', f:{hair:'#ccc',cut:'bald',top:'#44607a',old:1}, t:'"The Moreau place. Young couple, once."', j:'"She went back to her parents in Sudbury, he told us. Then her parents came here from Sudbury, looking for her."', c:'"Both teachers. They got posted up to Iqaluit. I\'ve still got their snowblower."'},
   {who:'Parish priest', f:{hair:'#222',cut:'short',top:'#23252b',skin:'#dcb091'}, t:'"I know that house, yes."', j:'"I was called out four times. The fifth time I didn\'t go. I\'m not proud of that." He will not say more.', c:'"I bless every house on the hill at Easter. It has a lovely crabapple tree."'},
   {who:'Letter carrier', f:{hair:'#5a3524',cut:'bob',top:'#2c4a78'}, t:'"I don\'t love that path."', j:'"Letters still come for Sarah Moreau. From the police. I put them in the box, and the box is always empty."', c:'"It moves! Half the slope let go in the spring thaw. I leave the mail at the bottom now, sorry."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Two years ago: "Remains found beneath floor of Quarry Hill home. Husband, 41, in custody. Wife had been reported missing three years earlier."', c:'Two years ago: "Quarry Hill slips after spring thaw. No injuries. Eleven homes sit on unstable clay, engineers say."'},
   {src:'City property records', j:'Slope map: this lot is on solid rock, outside the slide zone. Nothing on file explains the price.', c:'Slope map: red zone, sensitive clay. No bank will lend here and no insurer will cover it. Every house on the hill rents for a third of normal.'}],
  agent:[{q:'What is the small inconvenience?',j:'"There\'s a storage issue. With the closet." He straightens a pen that was already straight.',c:'"There is, ah, some movement. In the ground. Slight movement."'},{q:'What is in the closet?',j:'"Nothing now." He hears himself say "now".',c:'"A bad floor. Please don\'t stand on it, I\'m not insured."'}],
  truth:{j:'Sarah Moreau lay under the closet floor for three years while her husband told everyone she had left.',c:'The hill is slipping clay, the closet floor is rotten, and the last tenants are teaching in Iqaluit.'},
  sig:{task:"Something is scraping", l:"Listen at the boards", j:"The scraping is on the other side, down low. It stops when you lay your palm flat.", c:"A raccoon, under the floor, extremely annoyed with you."},
  ghost:{pace:1, drain:1, look:'woman', offer:'Pull the boards off the closet and call her by name', wake:['There is wet clay on the front mat. Your boots are clean.','One of the forty nails is on your pillow, straightened.','Long hair in the drain. Yours is not long.','The closet stands open and empty. The crabapple has flowered, in January.'],
   peace:'"Sarah," you said, and the boards came away as if someone pushed from the other side. The house is only a house now, and hers.'}},

{ id:'lakeshore', name:'Lakeshore Tower 1302', type:'block', floors:13, wall:'#a9aeb0', trim:'#3f5a72', room:'#dddcd6', size:'1 bedroom, 510 sq ft', built:1974, walk:'4 min walk to the GO station',
  rent:1050, avg:2150, blurb:'Brand-new bathroom! Extra security. Lake view if you lean.',
  photo:'The bathroom is forty years newer than everything around it. The next picture still has its 1974 kitchen.',
  props:[
   {p:'newbath', l:'New bathtub', t:'A spotless tub in a tired apartment.', j:'The tiles are new up to shoulder height and stop. The old grout above has been bleached white.', c:'An installer\'s card is tucked behind the tap: "Riser 2 pipe replacement, units 102 to 1302".'},
   {p:'locks', l:'Three locks', t:'Two extra deadbolts on the front door.', j:'The oldest lock was changed three times. The frame is split at the height of a shoulder, and filled.', c:'The bolts match a square dent in the floor and a sticker: "Protected: instruments inside".'},
   {p:'mirrormark', l:'Missing mirror', t:'Four screw holes where a mirror was.', j:'It was not unscrewed. There are still slivers in the wall.', c:'The mirror leans behind the door, wrapped, with a note: "loose, refit".'},
   {p:'chair', l:'Chair by the door', t:'A kitchen chair, on its own in the entry.', j:'Its back is worn exactly at knob height. Someone wedged it there every night for a long time.', c:'There is a boot print on the seat and a new bulb overhead.'}],
  people:[
   {who:'Woman in 1303', f:{hair:'#1b1720',cut:'long',top:'#3f6b63',skin:'#b8845e'}, t:'"I moved in after. So I only know what I was told."', j:'"I was told to say that." She closes the door, then opens it a hand\'s width. "Ask who else has a key."', c:'"A cellist! Everyone says she was wonderful. I moved in just in time for the karaoke guy."'},
   {who:'Superintendent', f:{hair:'#999',cut:'cap',top:'#54633f',old:1,skin:'#d0a283',beard:'#8f8b84'}, t:'"Thirteenth floor. Some buildings skip it. That\'s all it is."', j:'"The police have the lobby tapes from that night. The other tapes I erased, because I couldn\'t watch them."', c:'"Elevator skips it too, since spring. Part\'s on back order from Winnipeg. Try carrying a cello up."'},
   {who:'Doughnut shop clerk', f:{hair:'#c48a3a',cut:'short',top:'#8c4a2c',skin:'#e3b497'}, t:'"Claire? Late shift, steeped tea, two milk?"', j:'"She used to ask me to stay on the phone until she got inside. One night there was a lineup."', c:'"She\'s on tour in Vienna! There\'s a poster by the washroom."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Last spring: "Woman, 26, killed at home in lakeshore high-rise. Former partner arrested; he had kept a copy of the key."', c:'Last spring: "Highway ramp opens beside lakeshore towers. Residents measure 71 decibels at 3 a.m."'},
   {src:'City property records', j:'Permits: one bathroom, for one unit, 13th floor. Marked urgent.', c:'Permits: bathroom and pipe replacement for thirteen units, one above another.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The bathroom had to be redone. You get a new tub out of it, so, silver lining."',c:'"You may hear a little traffic. And the elevator. And the lack of elevator."'},{q:'Why three locks?',j:'"The last tenant was security-minded." He is already looking at his watch.',c:'"The last tenant had valuables. Keep them, no charge."'}],
  truth:{j:'Claire Hoskins, 26, was killed here by a man who had kept a key.',c:'Every bathroom in the stack was replaced, a cellist wanted good locks, and the new highway ramp roars all night.'},
  sig:{task:"Someone is trying the door", l:"Hold the doorknob", j:"It turns in your hand, slowly. There is a key in it.", c:"A delivery guy on the wrong floor. The elevator again. \"Sorry!\""},
  ghost:{pace:1.15, drain:1.1, look:'wet', offer:'Turn all three locks, and wedge the chair for her', wake:['All three bolts are drawn. You are sure you locked them.','Wet footprints go from the bath to the front door, and stop, and wait there.','The phone log shows a four-hour call to no number.','Nobody tried the knob last night. For the first time you hear someone else sleep.'],
   peace:'You turned the locks one, two, three, and something in the hall breathed out. The bolts have never opened by themselves again.'}},

{ id:'bakery', name:'Former Novak Bakery', type:'shop', wall:'#74493a', trim:'#2f4a40', room:'#c7b592', size:'1 bedroom over a shop, 560 sq ft', built:1928, walk:'2 min walk to the level crossing',
  rent:790, avg:1800, blurb:'Full of character. Steps from the tracks. One wall newly papered.',
  photo:'The kitchen ceiling is black. The agent has turned the brightness up to hide it, which has only bleached the walls.',
  props:[
   {p:'soot', l:'Black ceiling', t:'The kitchen ceiling is black and slightly shiny.', j:'It is blistered. The black runs along the ceiling toward the bedroom, like something crawling.', c:'Sixty years of oven smoke and butter. You rub it and it comes off. Nobody even tried to clean this.'},
   {p:'paper', l:'New wallpaper', t:'One wall has new paper.', j:'It is bubbled. Behind the loose corner the wood is charcoal.', c:'Behind the loose corner is a page of 1928 newspaper, dry and whole.'},
   {p:'bolt', l:'Sealed window', t:'The window has been screwed shut.', j:'The screws are old and scorched. They were there before the paint. Nobody could have opened this window.', c:'It is a storm window with a rubber seal, put in against the train noise. It nearly works.'},
   {p:'crayon', l:'Drawing in the closet', t:'Low on the closet wall there is a crayon drawing of a house.', j:'A small figure in a box, coloured in hard with black. Under it: "I\'m good at hiding".', c:'"SECRET FORT. NO SISTERS." And below, in pen, an adult hand: "Still true. Toby, 24".'}],
  people:[
   {who:'Crossing guard', f:{hair:'#888',cut:'cap',top:'#e08a1f',old:1}, t:'"I\'ve watched that shop for thirty years."', j:'"The whole family got out, we thought. The father counted heads in the snow. Then he counted again."', c:'"Best butter tarts in Marrow Bay. They retired. First freight\'s at 4:50, last one\'s 1:10. Good luck to you."'},
   {who:'Woman at the diner', f:{hair:'#332319',cut:'bob',top:'#4f7f7a'}, t:'"Funny smell when it\'s damp out, isn\'t there?"', j:'"Burning. Seventeen years and it still smells of burning. I leave a cookie on the step. They go."', c:'"Rye bread! It\'s in the bricks. My cat sits there all day."'},
   {who:'Girl at the school bus stop', f:{hair:'#15151b',cut:'towel',top:'#273a63',kid:1,skin:'#e0b48e'}, t:'"Everyone at school dares each other to knock."', j:'"You say \'Ready or not?\' and a little voice says \'Not yet\'. I heard it. I\'m not joking."', c:'"Nothing happens. A train goes by and everybody screams."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Seventeen years ago: "Night fire at Novak Bakery. Family escapes into snow. Boy, 6, found in closet."', c:'Last year: "Novak Bakery closes after 60 years. Son Toby, 24, to open cafe in Halifax."'},
   {src:'Fire hall log', j:'Level crossing, one call. The page has been copied so often that the address is a grey smear. "All out. Correction: one short."', c:'Level crossing: annual oven inspection, passed, every year since the sixties. No fires.'}],
  agent:[{q:'What is the small inconvenience?',j:'"There\'s an old smell. Some people notice it. Some people don\'t stay long enough to."',c:'"The ceiling could use a wipe. And the trains. I\'ll be honest, the trains are very bad."'},{q:'What happened to the ceiling?',j:'"Heat." He reaches over and closes the folder.',c:'"Butter. You wouldn\'t believe the butter."'}],
  truth:{j:'Toby Novak, 6, thought the fire was part of hide-and-seek.',c:'Sixty years of butter nobody cleaned off, a loud railway, and a boy called Toby who grew up and moved to Halifax.'},
  sig:{task:"Something moved in the oven", l:"Open the oven door", j:"Cold ash, and one small mitten. The mitten is warm.", c:"A mouse, and most of a crust. It looks as surprised as you do."},
  ghost:{pace:1.8, drain:0.7, look:'child', offer:'Count to ten out loud, open the closet and say "Found you"', wake:['Small sooty fingerprints on the inside of the closet door.','The cookies from your bag are gone. The bag is folded into a paper hat.','You wake up in the closet. You do not remember hiding.','On the closet wall, a new drawing. Two figures, holding mittens. One is you.'],
   peace:'"Found you," you said, and heard him laugh all the way down the stairs and out into the snow. The burning smell left with him.'}},

{ id:'birch', name:'Birch Place 302', type:'block', wall:'#a8795a', trim:'#e0d8c6', room:'#d2cbb4', size:'1-bedroom co-op unit, 530 sq ft', built:1966, walk:'Bus 11 min to downtown',
  rent:420, avg:1100, blurb:'Peaceful floor, no noisy neighbours. Phone jack included.',
  photo:'The last tenant\'s telephone is still in the picture. So are the marks along the bottom of the bedroom wall.',
  props:[
   {p:'phone', l:'Black telephone', t:'A black rotary telephone, still here.', j:'The dial is polished by use at 9 and 1. A final notice for an unpaid bill is folded beneath it.', c:'There is an antique store tag on the cord: "Sold, pick up Friday".'},
   {p:'scratch', l:'Scratched door', t:'Scratches low on the front door.', j:'They are in sets of four, a hand apart. The lowest is at floor height.', c:'They come with short white hairs, and a tag engraved "Biscuit".'},
   {p:'tape', l:'Taped mail slot', t:'The mail slot has been taped shut.', j:'It was taped from the hallway side too. By more than one person: there are three kinds of tape.', c:'Co-op tape, dated and signed, against the draft. Every empty unit on the stair has it.'},
   {p:'dents', l:'Dented wall', t:'A row of dents in the drywall at knee height.', j:'They come in threes. Three, a gap, three, a gap. They go all the way along the wall you share with 303.', c:'They match the frame of a pullout couch, and there are caster tracks in the carpet.'}],
  people:[
   {who:'Mr. Singh, 303', f:{hair:'#bbb',cut:'towel',top:'#6b6257',old:1,skin:'#9a6b48',beard:'#c9c4ba'}, t:'"I\'ve lived beside that wall for forty years."', j:'"I thought she was hanging pictures." His hands are shaking. "For four days, I thought she was hanging pictures."', c:'"Mrs. Doyle moved to a care home. She beats me at cribbage over the phone every Sunday."'},
   {who:'Man shovelling the walk', f:{hair:'#423021',cut:'cap',top:'#5d6a42'}, t:'"That stair emptied out fast."', j:'"All in the same month. Nobody had a reason. Nobody would look at each other at the bus stop."', c:'"No elevator. When your knees go, you go. Average age up there was eighty-one."'},
   {who:'Woman with a white dog', f:{hair:'#6b3a2a',cut:'bob',top:'#b8547a'}, t:'"Oh, 302. Yeah."', j:'"My dog won\'t climb past the second floor. He sits down and knocks his tail on the step. Three times. Always three."', c:'"This is Biscuit! He was Mrs. Doyle\'s. He did awful things to that door. Sorry."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Letters page, two winters ago: "We all heard the knocking. Each of us believed another had gone to see. Signed, a resident of Birch Place."', c:'Two winters ago: "Birch Place half empty as residents age. Co-op cuts rents by 60 percent to attract the young."'},
   {src:'City property records', j:'Rent roll for Birch Place: every empty unit is listed at $1,080. Except 302.', c:'Rent roll for Birch Place: all fourteen empty units are listed at $420.'}],
  agent:[{q:'What is the small inconvenience?',j:'"You may find the neighbours a little... quiet with you."',c:'"There may be dog hair. The cleaner says she got it all. The cleaner is an optimist."'},{q:'Why is the floor so empty?',j:'"People moved." A pause. "All at once, yes."',c:'"Stairs and old knees don\'t mix."'}],
  truth:{j:'Mrs. Doyle fell, her line had been cut off, and she knocked on the wall for four days. Everybody heard.',c:'An aging co-op with no elevator, a naughty dog called Biscuit and a lot of his hair. Mrs. Doyle is winning at cribbage.'},
  sig:{task:"Knocking in the wall", l:"Put your ear to the wall", j:"Three knocks. A gap. Three knocks. Each one is slower than the last.", c:"Mr. Singh is hanging a picture. At this hour. He says sorry through the wall."},
  ghost:{pace:0.8, drain:1.35, look:'crawl', offer:'Kneel at the wall and knock back, three times', wake:['Your knuckles are bruised.','The telephone is off the hook. It has not been connected for two years.','Three new dents, on your side, at the height of your pillow.','You hear Mr. Singh crying through the wall, and then, for the first time in two years, sleeping.'],
   peace:'You knocked three times. After a long while came one, very soft. It is the sound of somebody putting down a weight.'}},

{ id:'aurora', name:'Aurora Heights 101', type:'town', wall:'#dfe1df', trim:'#2b2e33', room:'#ecebe6', size:'1 bedroom, 460 sq ft', built:2021, walk:'7 min walk to the college',
  rent:890, avg:1950, blurb:'Nearly new! Motion lighting. No deposit for quick decisions.',
  photo:'The bedroom looks narrower than it does on the floor plan. You measure it against the kitchen behind it: sixteen inches are missing on the right.',
  props:[
   {p:'falsewall', l:'Right-hand wall', t:'The wall sounds hollow.', j:'You knock low, then high. At head height it does not sound hollow any more.', c:'Behind the outlet cover there is grey foam and a label: "Acoustic partition, 16 in".'},
   {p:'sensor', l:'Motion light', t:'The entry light comes on by itself.', j:'You stand still in the other room. It comes on, goes off, and comes on, about as often as a man would pace.', c:'It comes on whenever a car turns into the parking lot.'},
   {p:'mail', l:'Pile of mail', t:'Mail for four tenants in five years.', j:'Four names, none of whom stayed longer than ninety days. One envelope is addressed to "whoever is in the wall".', c:'Four names, one company: "Northline Trucking, staff housing". All six-month placements.'},
   {p:'cold', l:'Cold closet', t:'The closet is much colder than the room.', j:'The cold comes from the wall side, not the outside. A work glove is stuck in the baseboard, fingers outward.', c:'There is a vent with no cover, and a little drift of snow under it.'}],
  people:[
   {who:'Tenant in 102', f:{hair:'#2b2430',cut:'short',top:'#8d8f94',skin:'#7d553a'}, t:'"People come and go in 101."', j:'"They all ask me the same thing. If I\'m the one whistling. It\'s a Stompin\' sort of song. I play my TV loud."', c:'"Trainee drivers. They get posted, they leave. One gave me a slow cooker."'},
   {who:'Retired drywaller', f:{hair:'#d5d5d5',cut:'cap',top:'#3d5b78',old:1}, t:'"I worked on that site."', j:'"We were one short on the last day. The foreman said Dan had quit. His lunch was still there. The concrete had come early."', c:'"Dull job. They built it too low, though. Every thaw the water comes up to the outlets."'},
   {who:'Woman laying flowers', f:{hair:'#3a2a26',cut:'bun',top:'#2c2c36'}, t:'She is setting white carnations in the snow by the parking lot.', j:'"My husband didn\'t quit," she says. She looks at the wall of 101, and not at you.', c:'"For the old maple they cut down. I liked that tree. Silly, isn\'t it?"'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Five years ago: "Family appeals for news of Dan Tremblay, 38, last seen at Aurora Heights building site."', c:'Five years ago: "Aurora Heights lot floods for third time. City to revise its map."'},
   {src:'Building inspector', j:'Approved plan: no partition. The wall in 101 does not exist on paper. The inspector who signed has since retired, at 44.', c:'Approved plan: "Acoustic partition, 101 east wall". Ground floor, flood zone. Rent advisory: reduce by half.'}],
  agent:[{q:'What is the small inconvenience?',j:'"You lose a few inches in the bedroom. It\'s a... construction matter."',c:'"In April, you may want to own rubber boots."'},{q:'Why did four tenants leave?',j:'"They each said it wasn\'t for them. I didn\'t ask a second question."',c:'"One company, short contracts. All very normal."'}],
  truth:{j:'Dan Tremblay never left the building site. The wall was built around the mistake.',c:'Soundproofing, trainee truckers and a flood map. Nobody is in the wall.'},
  sig:{task:"Somebody is whistling", l:"Find the whistling", j:"It is coming from inside the wall, at the height of your own mouth.", c:"Wind in the open vent. You stuff a sock in it."},
  ghost:{pace:1, drain:1, look:'worker', offer:'Lay white carnations at the wall and telephone his wife', wake:['Fine grey dust on your blanket, in the shape of a hand.','Someone has corrected your shelf. It is perfectly level now.','You catch yourself whistling a song you do not know.','The police have taken down the wall. His wife stands in the doorway a long time, then takes your hand.'],
   peace:'They brought him out at noon. That night the motion light came on once, by the door, and politely went off.'}}
];
