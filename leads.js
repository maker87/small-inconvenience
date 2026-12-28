// Deeper leads for each home. Same rule as cases.js: j = somebody died there, c = the inconvenience is small.
// hide: things to open or search   [fixture, label, what you see, j, c]
// uv:   what the blacklight shows  { at:[x, z, rot], floor?, l, t, j, c }
// watch: standing across the road after dark
// back: return to a neighbour with a clue you hold   [person, clue needed, what you ask about, j, c]
// link: two notes that mean more together   j/c: [clue, clue, what you realize]
// clue keys: s0-3 things inside, h0-1 searched, u blacklight, w watch, p0-2 people, q0-2 follow-ups, f0-1 records
const LEADS = {
maple: {
  hide:[['fridge','Open the fridge','Empty and unplugged, with the door propped open by a spoon.','A sticker from the power company is inside: "Disconnected 2 October, non-payment". By then nobody was opening his mail.','A note from the cleaner is inside: "fridge: did my best".'],
        ['basin','Look under the sink','A pill organizer, one lid for each day of the week.','It is full from Friday on. The last lid opened is Thursday.','Empty, with a sticky note: "Packed the rest. Love, Denise".']],
  uv:{at:[.7,-1.9,0],floor:1,l:'Glow on the carpet',t:'Under the blacklight, part of the bedroom floor glows.',j:'It is about as long as a person. Wipe marks go out from it in every direction.',c:'Big careless loops of floor cleaner. He missed the corners. He missed most of it.'},
  watch:{t:'At eleven, a shape stands in a second-floor window.',j:'It lifts a hand to everyone who comes in the front door. Nobody looks up. They have all learned not to.',c:'It is Mrs. Kowalchuk, watering a plant that somebody left behind.'},
  back:[[0,'s1','the calendar','"I heard his radio until the ninth. Then I didn\'t." She starts to count the weeks on her fingers, and stops.','"That\'s right, the movers came on the 31st. He cried. I cried. The movers cried."'],
        [1,'s3','the tins in the closet','"That smell. It came down the vents in September. I thought it was my drains. I replaced my drains."','"Floor wax. For a carpet. That\'s the kind of cleaner we\'re talking about."'],
        [2,'w','the shape in the window','"He waves at me. I wave back. My mom says nobody\'s there, but she won\'t look."','"That\'s Mrs. Kowalchuk. She yells at me about the puck."']],
  link:{j:[['s1','f0','The ticks stop on 9 August. A man was found on 28 September. That is seven weeks and a day.'],['s0','f1','The floor was sanded under one square, and the only invoice is from a biohazard company. You do not call them for a spill.']],
        c:[['s0','p1','A bleach burn on this side, a bucket through the ceiling on the other. Same spot, same bucket.'],['s1','p0','Movers on 31 August, to Moncton. The fudge is mailed from Moncton.']]}},
quarry: {
  hide:[['fire','Rake through the ash','Someone burned a lot of something in the fireplace.','Under the ash are the metal corners of a suitcase, and a zipper. Who packs to leave, and then burns the bag?','Scraps of paper with red ticks. It is grade four homework, mostly spelling.'],
        ['rocker','Rocking chair','An old rocking chair, with a groove worn in the floor beneath it.','It was never turned to the window. It faces the room with the boarded closet. Somebody sat here and kept watch on it.','There is a tag on the arm: "For the Frasers. Thank you for minding the house."']],
  uv:{at:[.3,-2.3,0],floor:1,l:'Track on the carpet',t:'A pale track glows on the bedroom carpet.',j:'Drag marks. They start at the door and end at the boards.',c:'Boot prints, one size, walking up to the closet and straight back out. A contractor, measuring.'},
  watch:{t:'A little after eleven, somebody crosses the attic window.',j:'Long hair. She goes from left to right. A minute later she goes from left to right again. She never comes back the other way.',c:'It is Mr. Fraser with a flashlight, making sure the attic pipe has not frozen.'},
  back:[[0,'h0','the ash in the fireplace','"He had a fire going that July. Thirty degrees out." He takes off his hat.','"They burned a whole year of homework before they flew out. Best night of their lives."'],
        [1,'s1','the cross over the closet','"I gave him a new one each time. He told me they kept falling. They weren\'t falling."','"Everyone gets one on Palm Sunday. I make two hundred. My thumbs are ruined."'],
        [2,'s3','the salt by the door','"I wouldn\'t step over that, if I were you. And I don\'t mean the ice."','"That\'s mine. I salt the whole path. It gets tracked in everywhere, sorry."']],
  link:{j:[['p0','f0','He said she went to her parents. Her parents never saw her. The police found a wife under a floor on Quarry Hill.'],['s0','h1','Forty nails from this side, and a chair set to watch them. He was not worried about someone getting in.']],
        c:[['s0','f1','The ground moved, the floor cracked, the contractor boarded it up. The tag and the slope map tell the same story.'],['p0','h0','Two teachers posted north, and a fireplace full of grade four spelling. They had time to tidy up.']]}},
lakeshore: {
  hide:[['sofa','Search the couch','Something is stuck down the side of the couch.','A personal alarm, the kind you pull. The pin is out.','A block of rosin for a bow, and 85 cents.'],
        ['tv','Look behind the TV','There is a note taped to the back of the old TV.','A list of dates and times. "He was in the lobby again." Eleven entries. The last one has no time.','"Free to next tenant. Only gets curling."']],
  uv:{at:[2.95,5,2],y:1.75,l:'Marks on the bathroom wall',t:'Under the blacklight, the bathroom wall glows.',j:'Streaks, all wiped sideways, and one handprint that was missed. The fingers point down.',c:'Dried grout, and an installer\'s handwriting: "13th, nearly done, my back".'},
  watch:{t:'You count up to the thirteenth floor. There is a light in 1302.',j:'It goes on and off three times, the way you would check a lock. A shape waits by the glass, watching the lobby doors.',c:'It is on a timer. So are the lights in every other empty unit, and the shape is a floor lamp.'},
  back:[[0,'s1','the three locks','"The third one she put in herself, the week before. I held the flashlight for her." Then she remembers telling you that she moved in after.','"That cello cost more than my car. I\'d have had four locks."'],
        [1,'w','the light in 1302','"I cut the power to that unit in June." He shows you the breaker tag. His hand is not steady.','"Timers. The insurance makes me. I get calls about ghosts all winter."'],
        [2,'h1','the note on the TV','"Eleven times. She told me about every one. I said call the police. She had."','"She tried to give me that TV. It really does only get curling."']],
  link:{j:[['s1','f0','She changed the lock three times. The paper says he still had a key. She was right to put the chair there.'],['s0','f1','One bathroom replaced in the whole tower, marked urgent, and only up to shoulder height. That was not the pipes.']],
        c:[['s0','f1','Riser 2, thirteen units, one above another. Every bathroom on this line is new.'],['s1','p0','"Instruments inside", and a neighbour who remembers a cellist. The locks were for the cello.']]}},
bakery: {
  hide:[['racks','Look behind the baking tins','A piece of paper has slipped down behind the tins.','A birthday list in crayon. "Turning 7!!" with a drawing of a cake. The paper is brown at the edges.','The last page of the order book: "CLOSED. THANK YOU. GO HOME." with a heart.'],
        ['stove','Check behind the stove','The stove is much newer than the kitchen.','So is the wall behind it, and the floor, in one neat square. The rest of the room was left black.','There is a receipt in the drawer from last spring, and a roasting pan nobody washed.']],
  uv:{at:[3.4,-1.05,3],y:.75,l:'Small handprints',t:'Small handprints glow, low on the bedroom wall.',j:'They go along the wall, quickly, toward the closet. None of them come back.',c:'Butter and icing sugar. They get higher every year, and each one is dated.'},
  watch:{t:'A small shape is in the window over the shop.',j:'It puts its hands over its eyes. You can see its lips move. It gets to ten, and then it looks straight at you.',c:'It has a tail. It is the diner woman\'s cat, on the warm ledge above the oven flue.'},
  back:[[0,'s3','the crayon drawing','"Toby was the best hider on the street. That was the trouble."','"Toby? He was by at Christmas. He\'s got a beard now."'],
        [1,'u','the handprints','"Don\'t paint over those. They tried. They come back up through it."','"Every birthday his mother buttered his hands and did the wall. Sticky family."'],
        [2,'w','the shape in the window','"Don\'t count back. If you count back, it\'s your turn to hide."','"That\'s Pickles. He gets in through the vent."']],
  link:{j:[['s2','s3','Scorched screws in the window, and a boy who was good at hiding. He could not have got out that way even if he had tried.'],['p0','f1','The father counted heads twice. The fire hall wrote a correction. It is the same missing person.']],
        c:[['s3','f0','A small boy in crayon, and "Toby, 24" in pen. He grew up, and the paper says he moved to Halifax.'],['s0','f1','The ceiling is black, but the oven passed every inspection and there was never a fire. It is only smoke and butter.']]}},
birch: {
  hide:[['sofa','Search the couch','There is something under the cushions.','A handbag, packed for the hospital: a nightgown, reading glasses, a card of emergency numbers.','A cribbage board, a great deal of white hair, and one chewed slipper.'],
        ['shelf','Search the bookshelf','A notepad is tucked between the books.','A letter to the co-op: "My line has been dead since Monday. Please send someone." It was never mailed.','Cribbage scores, years of them. "Singh owes me $14.25."']],
  uv:{at:[-1.7,1.35,1],floor:1,l:'Trail on the carpet',t:'A trail glows across the living room carpet.',j:'Two hands and two knees, from the bedroom to the telephone. Then from the telephone to the wall.',c:'Paw prints. Hundreds of them, mostly in circles, and one long skid.'},
  watch:{t:'Someone is standing in the window of 302.',j:'All around it, the other windows go dark, one after another. They know what time it is.',c:'It is a co-op volunteer, setting mouse traps. She sees you and gives you a thumbs up.'},
  back:[[0,'s3','the dents in the wall','"I counted them, afterward. I was counting them then, too."','"The pullout couch! Every night at ten, bang. I set my watch by it."'],
        [1,'s2','the taped mail slot','"There was a smell, eh. So we taped it." Then he hears what he has said.','"That was me. I did all fourteen. The draft comes up that stair like a train."'],
        [2,'h0','what was in the couch','"She was packed? Oh, no. Oh, she was waiting for somebody to come."','"Is that the slipper? Biscuit has been looking everywhere!"']],
  link:{j:[['s0','h1','A final notice under the phone, and a letter saying the line was dead. She dialled 911 on a telephone that could not call anyone.'],['s3','f0','Knocks in threes along a shared wall, and a letter that says everybody heard.']],
        c:[['s1','p2','White hairs, a tag that says Biscuit, and a white dog who will not look at you.'],['s2','f1','Fourteen empty units, the same tape on every one, and the same price. There is nothing special about 302.']]}},
aurora: {
  hide:[['washer','Open the washer','Something was left in the washer.','Work pants, stiff with cement. The label says D.T. None of the four tenants had those initials.','One sock, and a Northline Trucking cap that is now very small.'],
        ['island','Force the drawer','A drawer in the kitchen island sticks.','It is full of earplugs. Four different brands, one for each tenant.','Takeout menus, and a card: "Welcome to staff housing! Boots off, please."']],
  uv:{at:[3.17,-.75,3],y:1.3,l:'Marks on the thick wall',t:'Builder\'s marks glow on the right-hand wall.',j:'Measurements, and then, in another hand, "still here". The letters are backwards, the way they would look from behind.',c:'"SOUND PANEL, THIS SIDE OUT", and an arrow. The arrow points in.'},
  watch:{t:'A light goes on in the middle unit. There is a shadow on the glass.',j:'It is a man, holding up a level. He checks it, shakes his head, and starts again. The unit is empty.',c:'A car has turned into the lot and set off the motion light. The shadow is a coat hook.'},
  back:[[0,'w','the shadow in 101','"Eleven-fifteen to midnight. Then I think he stops for lunch."','"The motion light? They all do that. I put tape on mine."'],
        [1,'s0','the thick wall','"There was no wall there when I went home on the Friday. On the Monday it was painted."','"That\'s the sound panel. I hung it. A bit crooked, if you look."'],
        [2,'h0','what was in the washer','"Thirty-four, thirty-two," she says, before you have told her the size.','"Not mine, dear. Those truckers leave all sorts."']],
  link:{j:[['s0','f1','The wall is hollow until head height, and it is not on the plan. Somebody built it and nobody wrote it down.'],['p1','f0','The foreman said Dan quit. His family was in the paper, asking where he was. Nobody had told them he quit.']],
        c:[['s0','f1','The label on the foam and the approved plan use the same words. It is exactly what it says it is.'],['s2','p0','Four names, one trucking company, and a neighbour who got a slow cooker out of it.']]}}
};
