// Four more homes. In three of them the man who did it has not been caught, and the home was let days after the police left.
// Same rules as cases.js, homes.js, leads.js and story.js: j = somebody died there, c = the inconvenience really is small.
CASES.push(
{ id:'cedar', name:'Cedar Street, Lower', type:'split', wall:'#8a6248', trim:'#e6dcc4', doorc:'#4f5b3e', room:'#cdbf9c', size:'Half-basement suite, 540 sq ft', built:1962, walk:'3 min walk to the night bus',
  rent:520, avg:1500, blurb:'Private entrance. Freshly painted. Available at once.',
  photo:'The paint tray is still in the corner of the picture. "Available at once" is underlined twice. Most places at least wait for the paint to dry.',
  props:[
   {p:'sump', l:'Lid in the floor', t:'A steel lid in the concrete, with a pump under it.', j:'The pump is dry, and it works perfectly. Whatever was rinsed down here, it was not groundwater.', c:'The pump is burnt out. There is a tide line on the wall behind it, a hand high.'},
   {p:'fresh', l:'Fresh paint', t:'One wall was painted this week. It is still tacky.', j:'Only one wall, and only as high as an arm can reach. The roller marks are in a hurry.', c:'They painted over a water stain. It is already coming back through.'},
   {p:'latch', l:'Window latch', t:'The little window has a new latch.', j:'The old one is on the sill. It was cut through from outside, quite neatly.', c:'The old one is on the sill, rusted to a stub.'},
   {p:'tapeline', l:'Sticky patches on the door frame', t:'There is a sticky patch on each side of the door frame.', j:'A shred of yellow plastic is still stuck to one of them. It says "OLICE LI".', c:'A shred of silver tape is stuck to one of them. Somebody was keeping out a draft.'}],
  people:[
   {who:'Upstairs tenant', f:{hair:'#54331f',cut:'bob',top:'#8a4a3a'}, t:'"She worked nights. I work days. We left each other notes."', j:'"The last one says, did you knock on my door last night? I didn\'t. I wrote back no. She never took it down."', c:'"The last one says, the water is coming up, call the landlord! She\'s in Thunder Bay now. Dry as a bone."'},
   {who:'Night bus driver', f:{hair:'#1d1a1a',cut:'cap',top:'#2f4a5c',skin:'#a9785a'}, t:'"Joanne? Every night, the ten-forty, back row."', j:'"The last time, she asked me to wait until she got her door open. I had a schedule to keep. I drove off."', c:'"She got a better job, up north. She brought me a muffin on her last night."'},
   {who:'Man with a recycling cart', f:{hair:'#8b8880',cut:'towel',top:'#5d6a4a',old:1,beard:'#8b8880'}, t:'"I see every door on this street, me."', j:'"Thursday, two men carried out a mattress in plastic. They wouldn\'t let me near it. They had gloves on up to here."', c:'"Thursday they threw out a carpet that weighed as much as a cow. Soaked right through."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Eight days ago: "Nurse, 34, killed in Cedar Street suite. Police link her death to the man known as the Caller. He knocks, and he\'s let in. No arrest has been made."', c:'Eight days ago: "Storm drains overwhelmed. Forty basements flooded on Cedar Street alone. Pumps are sold out across the county."'},
   {src:'City property records', j:'Police release form: the suite was handed back to the owner on Thursday morning. It was listed for rent on Thursday afternoon.', c:'Flood claim, partly paid. The rent has to stay low until the street drain is replaced in spring.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The city closed the apartment for a few days. It\'s open again now."',c:'"There was water on the floor. The carpet may still be wet."'},{q:'Why is it available so soon?',j:'"The last tenant is not here any more, and I want to rent it quickly." He looks at the door behind you, and then at you.',c:'"The last tenant found a better job, and she left quickly." He looks at the door behind you, and then at you.'}],
  truth:{j:'Joanne Pike, 34, opened the door to a man with a parcel. That was eight days ago. He has not been caught, and he goes back to the homes he has been in.',c:'The drain backed up and the pump burnt out. Joanne Pike took a nursing job in Thunder Bay and left the wet carpet behind.'},
  sig:{task:'The pump is running', l:'Switch the pump off', j:'It is not plugged in.', c:'It has decided to work, at three in the morning.'},
  ghost:{pace:.8, drain:.7, offer:'Put the chain on the door, and check it twice', wake:['In the morning the chain is on. You did not put it on.','There is a note under your cup, in small neat handwriting. "Count them," it says.','Somebody has turned every lamp to face the door.','The suite smells of soap and coffee.'],
   peace:'She only wanted somebody to check the door.'}},

{ id:'ferry', name:'Ferry Motel, Unit 9', type:'motel', wall:'#7f9a94', trim:'#e8e2d0', doorc:'#a24a34', room:'#d2c39a', size:'Motel room with kitchenette, 390 sq ft', built:1971, walk:'Across the road from the ferry dock',
  rent:560, avg:1400, blurb:'By the month. Television included. Two keys.',
  photo:'The flyer says "two keys". In the picture there are two hooks by the door, and one key.',
  props:[
   {p:'keyhook', l:'Key hooks', t:'Two hooks by the door, marked 1 and 2.', j:'The second key is gone. The hook is grey with powder, the kind that finds fingerprints.', c:'The second key is there, on a plastic fish. The fish says "Ask about our weekly rate!"'},
   {p:'conndoor', l:'Connecting door', t:'A door to Unit 8, painted shut.', j:'The paint has been cut all the way round with a blade. The hinges are wet with oil.', c:'The paint is thirty years thick. You could not open it with a truck.'},
   {p:'mirrormark', l:'Pale square over the basin', t:'A mirror has been taken down.', j:'Behind it somebody pencilled a row of dates. The last one is nine days ago.', c:'Behind it somebody pencilled "Kayla and Dev, honeymoon, 1994".'},
   {p:'newmat', l:'Missing strip of carpet', t:'A strip of carpet by the bed has been cut out and replaced.', j:'The edges are knife-straight, and numbered in marker. Evidence is cut like that. Repairs are not.', c:'A tag is stapled to the edge: "Bedbug treatment, room 9 of 24".'}],
  people:[
   {who:'Motel night clerk', f:{hair:'#23201f',cut:'short',top:'#6a5a7a',skin:'#c99a78'}, t:'"Nine? It was booked until spring, and then it wasn\'t."', j:'"He rang down at two. He said, did you send somebody? I said no. He said, then who\'s at my door?"', c:'"He checked out because of the ferry horn. Everybody does. It goes at five, and at six, and at seven."'},
   {who:'Truck driver', f:{hair:'#5a4632',cut:'cap',top:'#7a3b30',beard:'#5a4632'}, t:'"I sleep in the lot. It\'s cheaper."', j:'"Nine nights back a fellow walked the whole row, trying handles. Like a janitor. This place has no janitor."', c:'"That horn went off under my cab once. I was awake until Tuesday."'},
   {who:'Woman in Unit 8', f:{hair:'#2b2230',cut:'long',top:'#4d6b58'}, t:'"These walls are made of cereal boxes."', j:'"I heard him say, come in, then. And I turned my music up. I think about that."', c:'"He practised piano on the table, with his fingers. I miss it, actually."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Nine days ago: "Piano tuner, 45, killed in room at Ferry Motel. Police believe it was the Caller, who talks his way in. He\'s still at large."', c:'Nine days ago: "New ferry timetable. Horn will sound at 5, 6 and 7 a.m. Motel guests are advised."'},
   {src:'City property records', j:'Police release form, signed on Friday. In the margin: "Second key never recovered. Owner advised to change the lock. Owner says next month."', c:'Rezoned from motel to monthly rentals. Rents are capped until every room has a proper kitchen.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The last guest\'s stay ended early. I can\'t talk about the reason."',c:'"There is a loud horn across the road. It will wake you up early."'},{q:'Has the lock been changed?',j:'"Not yet. There is a second key, and I don\'t have it."',c:'"Not yet. It\'s a motel, so there are two keys for the room."'}],
  truth:{j:'Colin Reeve, 45, let in a man who said there was a leak below. That was nine days ago. The man kept the second key, and he has not been caught.',c:'The ferry horn sounds at five, six and seven every morning, right across the road. Colin Reeve tunes pianos in Kingston now, and sleeps.'},
  sig:{task:'The television is on', l:'Turn the television off', j:'It shows this room, from outside the window. You are not in it.', c:'A programme about ice fishing. You watch ten minutes of it.'},
  ghost:{pace:.8, drain:.7, offer:'Hum him one clear note, so he can tune to it', wake:['In the morning all the glasses are lined up, small to large, and each one rings a different note.','The television has been turned to face the wall.','Somebody has pushed a chair against the connecting door.','One clear note, and then quiet.'],
   peace:'He only wanted to hear something in tune.'}},

{ id:'chapel', name:'Chapel Road Schoolhouse', type:'school', wall:'#dcd8c8', trim:'#f1eee2', doorc:'#7c2a26', room:'#d8cda8', size:'Converted one-room school, 880 sq ft', built:1908, walk:'Nearest neighbour 6 min on foot',
  rent:870, avg:2300, blurb:'Heritage character. Very private. Bell included.',
  photo:'It is a lovely picture of a quiet place. "Very private" means there is not one neighbour in it.',
  props:[
   {p:'board', l:'Blackboard', t:'The old blackboard is still on the wall. It has been wiped, but not well.', j:'Under the smears there are chalk marks in groups of five, night after night. Beside them: "always five".', c:'Under the smears it says: "Welcome to your new home. Mind the bell."'},
   {p:'bellrope', l:'Bell rope', t:'A rope comes down through the ceiling, from the school bell.', j:'It has been cut, as high up as a tall man can reach. Nobody could have rung for help.', c:'There is a brass plate beside it: "To be rung by the tenant at 6 a.m. daily".'},
   {p:'boots', l:'Boot tray', t:'There is a tray for boots by the door.', j:'Two large boots have stood here and dripped. Hers were a size six. Somebody took his boots off before he came in.', c:'It holds a pair of tiny rubber boots, forgotten since the last class, in 1974.'},
   {p:'pane', l:'New window pane', t:'One window pane is newer than the others.', j:'There is a screwdriver mark at the latch, on the outside.', c:'A sticker on it says "Baseball. Sorry."'}],
  people:[
   {who:'Farmer across the road', f:{hair:'#9a958a',cut:'cap',top:'#5b6f8a',old:1}, t:'"That school taught me to read."', j:'"Her door stood open all night, in January, with the lights on. I should have gone over sooner than I did."', c:'"That bell gets me up at six. The last tenant lasted four months. She said she was tired in her bones."'},
   {who:'Snowplow driver', f:{hair:'#3b2a1e',cut:'towel',top:'#b0662c'}, t:'"I do this road at four in the morning."', j:'"There was a car on the shoulder with nobody in it, ten nights ago. I called it in. When they got here it was gone."', c:'"You\'ll hear that bell before you see me."'},
   {who:'Heritage officer', f:{hair:'#1f1a18',cut:'bun',top:'#6d2f48',skin:'#b98a68'}, t:'"It\'s a protected building. Everything in it\'s protected."', j:'"I asked them to leave it closed for a month, out of respect. They told me it had already been listed."', c:'"The bell must be rung by hand, each day, at six. It\'s in the deed. I didn\'t write the deed."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Ten days ago: "Illustrator, 29, killed at Chapel Road. Police suspect the Caller, who has since been seen at the homes of two earlier victims. He hasn\'t been found."', c:'Ten days ago: "Schoolhouse tenant quits over bell. \'I haven\'t slept since October,\' says illustrator, 29."'},
   {src:'City property records', j:'Police release form, dated Wednesday. The cleaning was done on Wednesday. The photographs for the flyer were taken on Wednesday.', c:'Heritage deed, 1908: the tenant shall ring the bell at six each morning, and shall not complain of it. Rent reduced accordingly.'}],
  agent:[{q:'What is the small inconvenience?',j:'"The last tenant\'s lease ended suddenly. I have had the house cleaned since then."',c:'"The tenant has to do a small job here every day. It\'s very early in the morning."'},{q:'Who lived there last?',j:'"A young woman who liked to draw. Some of her pictures are still here." He does not tell you her name.',c:'"A young woman who liked to draw. She lives in Halifax now." He does not tell you her name.'}],
  truth:{j:'Hannah Voss, 29, let a stranger in to use the telephone. That was ten days ago. He has not been caught, and he has already gone back to two of the others.',c:'The tenant has to ring the school bell by hand at six every morning. Hannah Voss lasted four months. She is asleep in Halifax.'},
  sig:{task:'The school bell is ringing', l:'Hold the rope still', j:'There is no rope to hold, only the end of it, far above you, swinging.', c:'Six o\'clock already. You ring it, and go back to bed.'},
  ghost:{pace:.8, drain:.7, offer:'Leave a light on in the porch', wake:['In the morning there is a drawing on the board. It is you, asleep, from above.','There is a new drawing on the board. It is a man, and he has no shoes on.','The board says: "Tonight." It has been underlined.','The bell rings once, by itself, quite gently.'],
   peace:'She only wanted somebody to have heard the bell.'}},

{ id:'beacon', name:'Lighthouse Point Cottage', type:'beacon', wall:'#e9e6da', trim:'#a8382c', doorc:'#2f4a5c', room:'#c9ccb4', size:'Keeper\'s cottage, 610 sq ft', built:1891, walk:'25 min along the shore road',
  rent:720, avg:2100, blurb:'Lake views on three sides. Light no longer staffed. Recently dried.',
  photo:'The bedroom has a darker band around it, at the height of a person\'s chin. The flyer says "recently dried", and not what from.',
  props:[
   {p:'tide', l:'Line on the bedroom wall', t:'There is a line around the bedroom, at the height of your chin.', j:'It is weed, dried on, and one small snail. This room has been full of water. The lake is forty feet below.', c:'It is an old wallpaper border, pulled off badly.'},
   {p:'logbook', l:'Keeper\'s log', t:'The keeper\'s log is still on the table.', j:'The last entry is in a wet hand. "It came up the stairs again. I have bolted the door from this side."', c:'The last entry says: "Horn stuck again. Hit it with a shovel. Horn fixed. Shovel broken."'},
   {p:'oilskin', l:'Yellow oilskin', t:'A yellow oilskin hangs by the door.', j:'It is wet. It has been on that hook for two winters, and there is a puddle under it.', c:'It is stiff as a board, and the pocket is full of dog biscuits.'},
   {p:'locks', l:'Bolts on the front door', t:'There are three bolts on the front door.', j:'Two are new. The third is the old one, bent, as if something very heavy had leaned on it from inside.', c:'A note beside them says: "Use all three, or the wind takes the door."'}],
  people:[
   {who:'Ice fisher', f:{hair:'#6a5238',cut:'towel',top:'#3f5f6b',beard:'#6a5238'}, t:'"Walter kept that light for thirty years."', j:'"It was minus thirty that night. The lake was solid. And I lay in my hut and heard waves."', c:'"He retired to Goderich. He has a little boat now, with a little horn."'},
   {who:'Volunteer firefighter', f:{hair:'#3a2418',cut:'bob',top:'#8c3a28'}, t:'"I\'ve been up there once."', j:'"We broke the door, and a whole lake came out past our knees. Then it was dry. The bed was dry. He wasn\'t."', c:'"There was a cat in the lantern room. It took five of us. The cat was fine."'},
   {who:'Lighthouse tour guide', f:{hair:'#c9b58a',cut:'long',top:'#54708a'}, t:'"We don\'t do the tour in winter."', j:'"We don\'t do it in summer either, now. People kept asking who the wet man was."', c:'"It\'s the fog horn, you see. It breaks windows. Only little ones."'}],
  files:[
   {src:'Marrow Bay Examiner archive', j:'Two winters ago: "Lighthouse keeper, 61, drowned in his bed. The door was bolted from inside. The lake was frozen. The coroner asked to be excused."', c:'Two winters ago: "Fog horn will stay, says coast guard. Anybody within a mile may apply for free earplugs."'},
   {src:'City property records', j:'Insurance claim for water damage, refused: "No source of water was found above the level of the lake."', c:'Coast guard lease: the tenant accepts the horn at any hour, whenever there is fog. There is fog on 140 nights a year.'}],
  agent:[{q:'What is the small inconvenience?',j:'"One room was found wet, on one night. Nobody knows where the water came from."',c:'"There is a fog horn close to the house. It\'s very loud, and it sounds at night."'},{q:'What happened to the keeper?',j:'"He looked after the light for thirty years. The light works without him now."',c:'"He retired. After thirty years of that horn, he could not hear very well."'}],
  truth:{j:'Walter Innes, 61, drowned in a dry bed, behind a bolted door, with the lake frozen solid below. Something had been climbing the stairs all winter.',c:'The fog horn is forty feet from the pillow, and it sounds on 140 nights a year. Walter Innes retired to Goderich with a small boat.'},
  sig:{task:'Something is lapping at the wall', l:'Put your hand on the wall', j:'It is wet up to your elbow, and the tide is going out.', c:'The wind has got in behind the wallpaper.'},
  ghost:{pace:.75, drain:1, offer:'Open the door, and let the water out', wake:['In the morning your pillow is soaked, and it smells of the lake.','There is sand on the stairs, in the shape of ten toes.','Your cup is full to the brim. You did not fill it.','The lamp in the tower turns once, all the way round, and stops.'],
   peace:'He had been holding that door shut for two years. You open it together, and the water goes down the stairs, one at a time, and out over the ice.'}}
);

Object.assign(HOMES, {
cedar: { note:'Low rooms, half underground, with windows up by the ceiling', H:2.15, trim:'#7a6a4e', leaf:'#b9a883', lamp:'#ffcf86', sky:'#dfe6e6', cab:'#7d8a6a', curtain:'#7a4a3c',
  rooms:[['Main room',0,0,5.2,3.4,'slab'],['Kitchen',5.2,0,7.6,3.4,'lino'],['Bedroom',0,-3.4,3.2,0,'carpet'],['Bath',3.2,-2.2,5.2,0,'tile'],['',-.9,-2.6,0,-1,'slab']],
  walls:[['x',3.4,0,7.6,[[.4,1.25,0,2],[2.6,3.8,1.3,1.85,1],[5.8,7,1.3,1.85,1]]],['z',0,-3.4,3.4,[[-2.6,-1,0,1.95]]],['z',5.2,0,3.4,[[1.6,2.6,0,1.9]]],['z',7.6,0,3.4],['x',0,0,7.6,[[1,1.9,0,1.9],[3.8,4.6,0,1.9]]],['z',3.2,-3.4,0],['x',-3.4,0,3.2,[[.9,2.1,1.2,1.85,-1]]],['x',-2.2,3.2,5.2,[],'tile'],['z',5.2,-2.2,0,[],'tile'],['z',-.9,-2.6,-1],['x',-2.6,-.9,0],['x',-1,-.9,0]],
  door:[.825,3.4,2], closet:[0,-1.8,1,1.6],
  items:[['furnace',2.85,0,0],['counter',7.6,1.6,3,{l:1.7}],['stove',5.75,0,0],['fridge',6.5,0,0],['dtable',3.4,2.35,0],['tub',4.2,-2.2,0,{l:1.8}],['toilet',5.2,-.6,3],['basin',3.2,-.7,1,{m:1}],['curtains',1.5,-3.4,0,{w:1.2}],['hooks',0,2.2,1],['mat',.82,2.8,0]],
  home:[['bed',2.6,-3.4,0],['table',2.6,-.65,0],['boxes',.4,-3.05,0]], empty:[['box1',.4,-3.05,0]],
  lamps:[[1.4,1.7],[3.8,1.7],[6.4,1.7],[1.6,-1.8],[4.2,-1]], spawn:[.85,2.3,0], wake:[1.3,-1.5,2.8], final:[1.4,-2.3], sig:'prop:sump',
  props:{sump:[4.5,2.8,0],fresh:[3.2,-1.8,3],latch:[1.5,-3.4,0],tapeline:'door'},
  cams:[[[.5,1.5,3],[4.8,.8,.3],80],[[1.3,1.5,-.3],[2.4,.7,-3.2],76]] },
ferry: { note:'One motel room, and a door to the next one', H:2.35, trim:'#6b4a32', leaf:'#c2a982', lamp:'#ffc97c', sky:'#e2ebee', cab:'#a5845a', curtain:'#a0573c',
  rooms:[['Room',0,0,4.8,4.6,'carpet'],['Kitchenette',0,-2.2,2.6,0,'lino'],['Bath',2.6,-2.2,4.8,0,'tile'],['',-.9,1.2,0,2.8,'carpet']],
  walls:[['x',4.6,0,4.8,[[.4,1.25,0,2],[2,4,.6,1.95,1]]],['z',0,-2.2,4.6,[[1.2,2.8,0,1.95]]],['z',4.8,-2.2,4.6],['x',0,0,4.8,[[.3,1.9,0,2.05],[3.2,4,0,1.95]]],['z',2.6,-2.2,0,[],'tile'],['x',-2.2,0,4.8],['z',-.9,1.2,2.8],['x',1.2,-.9,0],['x',2.8,-.9,0]],
  door:[.825,4.6,2], closet:[0,2,1,1.6],
  items:[['counter',.95,-2.2,0,{l:1.7}],['fridge',2.24,-2.2,0],['tub',3.7,-2.2,0,{l:1.9}],['toilet',4.8,-.5,3],['basin',2.6,-.6,1],['tv',4.8,2.65,3],['dtable',3.5,3.75,0],['curtains',3,4.6,2,{w:1.9,in:.24}],['mat',.82,4,0]],
  home:[['bed',2.55,0,0],['table',1.5,1,0],['boxes',4.45,.3,0]], empty:[['box1',4.45,.3,0]],
  lamps:[[1.6,2.7],[3.8,1.7],[1.3,-1.1],[3.7,-1]], spawn:[.85,3.6,-.2], wake:[2.4,2.5,2.9], final:[1.5,2.6], sig:'tv',
  props:{keyhook:[1.61,4.6,2],conndoor:[4.8,1.3,3],mirrormark:[2.6,-.6,1],newmat:[1.5,1.7,0]},
  cams:[[[.5,1.55,4.2],[3.4,.8,.2],78],[[4.3,1.5,4.2],[.3,.8,.3],76]] },
chapel: { note:'One schoolroom with tall windows, and small rooms added later', H:3.1, trim:'#5c4028', leaf:'#8f9a80', lamp:'#ffd592', sky:'#eef2ee', cab:'#6d7f78', curtain:'#5b6a58',
  rooms:[['Schoolroom',0,0,6.4,5.2,'dark'],['Cloakroom',0,5.2,2.6,7,'dark'],['Bath',2.6,5.2,4.8,7,'tile'],['Kitchen',6.4,2.6,8.6,5.2,'lino'],['',-.9,5.4,0,6.8,'dark']],
  walls:[['x',7,0,4.8,[[1,1.85,0,2]]],['z',0,0,7,[[1.4,2.6,.9,2.6,-1],[5.4,6.8,0,1.95]]],['z',2.6,5.2,7],['z',4.8,5.2,7,[],'tile'],['x',5.2,0,8.6,[[.9,1.8,0,2.1],[3.4,4.2,0,1.95]]],['z',6.4,0,5.2,[[3.4,4.4,0,2.1]]],['x',2.6,6.4,8.6],['z',8.6,2.6,5.2,[[3.4,4.6,1.05,2.1,1]]],['x',0,0,6.4,[[.9,2.1,.9,2.6,-1],[4.3,5.5,.9,2.6,-1]]],['z',-.9,5.4,6.8],['x',5.4,-.9,0],['x',6.8,-.9,0]],
  door:[1.425,7,2], closet:[0,6.1,1,1.4],
  items:[['counter',7.1,2.6,0,{l:1.2}],['stove',8.1,2.6,0],['fridge',8.2,5.2,2],['sofa',6.4,1.6,3],['shelf',0,3.6,1],['dtable',4.7,3.3,0],['tub',3.7,7,2,{l:1.9}],['toilet',4.8,5.8,3],['basin',2.6,5.75,1,{m:1}],['curtains',1.5,0,0,{w:1.2,y:1.75}],['rad',4.9,0,0],['mat',1.42,6.35,0]],
  home:[['bed',2.9,5.2,2],['table',2,3.7,0],['boxes',5.9,4.85,0]], empty:[['box1',5.9,4.85,0]],
  lamps:[[1.8,2.4],[4.6,2.4],[1.3,6.1],[3.7,6],[7.5,3.9]], spawn:[1.4,6.15,0], wake:[3.7,3,.4], final:[3,1.5], sig:'prop:bellrope',
  props:{board:[3.2,0,0],bellrope:[3.3,2.5,0],boots:[2.24,7,2],pane:[0,2,1]},
  cams:[[[1.4,1.6,4.9],[4.4,1.1,0],80],[[6,1.6,4.8],[.6,.9,.6],76]] },
beacon: { note:'A small square cottage, with the tower stair behind it', H:2.3, trim:'#7c2f26', leaf:'#c7c9b6', lamp:'#ffdfa8', sky:'#dcebf4', cab:'#5f7f8a', curtain:'#3f5a6b', view:'lake',
  rooms:[['Kitchen',0,0,3.6,3.6,'dark'],['Bedroom',3.6,0,6.8,3.6,'dark'],['Bath',0,-2.2,2.2,0,'tile'],['Stair',2.2,-2.2,3.6,0,'slab'],['',6.8,1,7.7,2.6,'dark']],
  walls:[['x',3.6,0,6.8,[[.5,1.35,0,2],[2.2,3.2,.9,1.85,1],[4.4,5.8,.8,1.85,1]]],['z',0,-2.2,3.6,[[1.2,2.4,.95,1.85,-1]]],['z',3.6,-2.2,3.6,[[1.2,2.1,0,1.95]]],['z',6.8,0,3.6,[[1,2.6,0,1.95]]],['x',0,0,6.8,[[.75,1.55,0,1.95],[2.5,3.3,0,1.95]]],['z',2.2,-2.2,0,[],'tile'],['x',-2.2,0,3.6],['z',7.7,1,2.6],['x',1,6.8,7.7],['x',2.6,6.8,7.7]],
  door:[.925,3.6,2], closet:[6.8,1.8,3,1.6],
  items:[['counter',0,1.95,1,{l:1.7}],['stove',0,.55,1],['fridge',2.02,0,0],['dtable',2.65,2.6,0],['shelf',2.9,-2.2,0],['tub',1.1,-2.2,0,{l:2}],['toilet',2.2,-.6,3],['basin',0,-.6,1,{m:1}],['rad',5.1,3.6,2],['curtains',5.1,3.6,2,{w:1.4}],['mat',.92,3,0]],
  home:[['bed',5.35,0,0],['table',4.2,.55,0],['boxes',6.4,3.25,0]], empty:[['box1',6.4,3.25,0]],
  lamps:[[1.6,1.8],[5.2,1.8],[1.1,-1.1],[2.9,-1.1]], spawn:[.95,2.75,-.3], wake:[4.6,2.5,.4], final:[4.5,2.7], sig:'prop:tide',
  props:{tide:[5.2,0,0],logbook:[2.65,2.6,0],oilskin:[1.78,3.6,2],locks:'door'},
  cams:[[[.5,1.5,3.2],[3,.9,.2],80],[[3.95,1.5,3.2],[6,.8,.2],78]] }
});

Object.assign(LEADS, {
cedar: {
  hide:[['fridge','Open the fridge','Somebody left in the middle of a week.','Her lunch, packed and dated eight days ago. Under a magnet, in small neat handwriting: "Four knocks. Not the landlord. Do NOT open."','Her lunch box, empty, with a note: "All yours. I\'m off to Thunder Bay!"'],
        ['furnace','Look behind the furnace','There is a gap behind the furnace, wide enough for a person.','Somebody has stood in it. He left a delivery slip, filled in by hand, for a parcel company that does not exist.','Three wet boxes of Christmas lights, and a very surprised spider.']],
  uv:{at:[1.9,1.4,0],floor:1,l:'Prints on the concrete',t:'Under the blacklight, prints glow on the concrete floor.',j:'Boot prints. One sole is clear. The other is only a long smear, every time. He drags that foot.',c:'A tide mark, and the paw prints of a cat walking carefully around it.'},
  watch:{t:'At eleven, a light comes on in the empty suite.',j:'A man in a dark parka is standing at the window. Nobody lives there now. He looks straight at you, and he waves.',c:'It is the upstairs tenant, with a mop. She waves.'},
  back:[[0,'s3','the sticky patches on the door','"Police tape. They took it down on Thursday, and the ad went up the same day. Listen to me. If you hear four knocks, slow and even, that isn\'t me. I knock three."','"Duct tape. That door leaks air like a sieve."'],
        [1,'u','the prints on the floor','"A man got on behind her, twice. He dragged one foot. I thought, poor fellow. I gave him a hand up the step."','"That cat rides my bus. He gets off at the fish shop."'],
        [2,'h1','what was behind the furnace','"A fellow went up and down here all week with a parcel. It was always the same parcel. The police told me she hid in the closet. He looks in the closet first."','"Christmas lights? I\'ll take those."']],
  link:{j:[['h0','f0','Four knocks on her note, and a man the paper calls the Caller. She knew his knock. He changed what he said.'],['s3','f1','Police tape on the frame, and a form that says the suite was handed back on Thursday. It was let before the glue had dried.']],
        c:[['s0','f0','A burnt-out pump, and forty basements flooded on the same night. The water did all of this.'],['s1','f1','A stain that keeps coming back, and a claim that says the drain is not fixed yet. That is why it is cheap.']]}},
ferry: {
  hide:[['tv','Look behind the television','Something has slipped down behind the television.','A work order, filled in by hand: "Leak below Unit 9. Enter if no answer." There is nothing below Unit 9. This is the ground floor.','A ferry timetable. Three times are circled, and beside them is the word "WHY".'],
        ['fridge','Open the little fridge','A motel fridge, humming to itself.','A note is taped inside, where only he would see it: "Listen for keys. He has so many keys."','Half a butter tart, and a note: "Take it. I\'m leaving."']],
  uv:{at:[4.8,3.75,3],y:1.15,l:'Marks beside the window',t:'Marks glow on the wall beside the window.',j:'Ten gloved fingertips, and between them the print of an ear. Somebody stood here in the dark and listened.',c:'A row of small hands, and a drawing of a boat.'},
  watch:{t:'At eleven, the lamp comes on in Unit 9.',j:'A man in a dark parka is standing close to the glass, with his back to you. He does not move at all. Then he turns only his head.',c:'It is the night clerk, changing the bulb and dancing a little.'},
  back:[[0,'h0','what was behind the television','"We have no basement. There\'s nothing under Nine but gravel. He tells all of them that. A leak, from below. All of them."','"That\'s my handwriting. I\'m tired as well."'],
        [1,'h1','the note in the fridge','"Keys, yes. You hear him before you see him. Then the keys go quiet, and that\'s worse."','"He gave me the other half."'],
        [2,'s1','the connecting door','"Two knocks, slow. That\'s all. And afterwards I heard the rings on the shower curtain. He looks in the tub first."','"It doesn\'t open. I have tried. I wanted to borrow sugar."']],
  link:{j:[['h0','f0','A leak below a ground-floor room, and a killer who talks his way in. That is what he says at the door.'],['s0','f1','A missing key, and a form that says it was never found. He can still let himself in.']],
        c:[['s3','f1','Twenty-four rooms treated, one at a time, and turned into rentals. This is only a cheap motel being tidied up.'],['h0','f0','Three circled times, and a horn at five, six and seven. He moved out so that he could sleep.']]}},
chapel: {
  hide:[['shelf','Look through her sketchbooks','Her sketchbooks, dated on the spines.','The last one is all one man. He is at the window. He is in the garden. In the last drawing he is at the door, holding an imaginary telephone to his ear.','The last one is all bells. They have teeth.'],
        ['sofa','Search the couch','There is something under the cushions.','Her telephone, switched off. The last call was to the police. It lasted four seconds.','Four alarm clocks, all set for 5:55.']],
  uv:{at:[3.3,1.6,0],floor:1,l:'Prints on the schoolroom floor',t:'A line of prints glows on the schoolroom floor.',j:'Socks, very large. They keep close to the wall, where the boards do not creak.',c:'Chalk dust, and the ghost of a hopscotch grid.'},
  watch:{t:'A little after eleven, a face comes up to the tall window.',j:'It is a man in a dark parka, and he is on the inside, with his forehead against the glass. He is finding out how much can be seen from in there.',c:'It is the heritage officer, counting the original panes.'},
  back:[[0,'u','the prints on the floor','"He takes his boots off. She told me so. You won\'t hear him walk, she said. You\'ll only hear the knock."','"We played that at recess. I was undefeated."'],
        [1,'h0','her drawings','"That\'s him. He\'s always sorry to bother you. His car is in the ditch, and could he use the telephone. He asked me, too."','"Bells with teeth. That\'s about right."'],
        [2,'s0','the blackboard','"Five knocks, the police told us. And then he\'s very polite. He checks behind the curtains before anything else. They always hide behind the curtains."','"She wrote that for you. That\'s kind of her."']],
  link:{j:[['s0','f0','She counted his knocks on the board, five, night after night. The paper says he goes back to homes he has already been in.'],['s2','u','Boots left by the door, and big sock prints along the walls. He does not want to be heard.']],
        c:[['s1','f1','The brass plate and the deed say the same thing. Ring the bell at six, every day, for ever.'],['h1','f0','Four alarm clocks, and a tenant who had not slept since October. The bell did this.']]}},
beacon: {
  hide:[['shelf','Look along the shelf','Thirty years of tide tables.','He had begun a new set, by hand, for the stairs. "Third step. Fifth step. Ninth step." There are eleven steps.','Every one of them is stamped "Free with bait".'],
        ['basin','Look under the sink','There is a bucket under the sink.','It is full to the brim with lake water. There is a small fish in it, alive.','It is full of earplugs.']],
  uv:{at:[5.3,2.1,0],floor:1,l:'Glow on the bedroom floor',t:'The bedroom floor glows from wall to wall.',j:'Wave lines, one over another, as on a beach. In the middle are two bare footprints, side by side, facing the bed.',c:'Soap, and paw prints. Somebody washed a dog in here, and the dog objected.'},
  watch:{t:'At eleven, somebody comes to the bedroom window.',j:'An old man in a yellow oilskin. On his side of the glass, the water is up to his chest. He lifts one hand, slowly, the way you do under water.',c:'It is the ice fisher, borrowing the kettle.'},
  back:[[0,'s0','the line on the wall','"He showed me that line in the fall. It was only up to his knee then."','"That was wallpaper with anchors on it. Hideous."'],
        [1,'h1','the bucket under the sink','"There was a fish in the bed as well. I left that out of my report. I put it back in the lake."','"Take the earplugs. Trust me."'],
        [2,'s2','the yellow oilskin','"I have thrown that coat out three times. It\'s always back on the hook."','"His dog still comes looking for those biscuits."']],
  link:{j:[['s0','f0','A water line at chin height, in a bedroom forty feet above a frozen lake. He drowned in there.'],['h0','f1','He counted it up the stairs, step by step. The insurance people could not find where it came from.']],
        c:[['s3','f1','Three bolts against the wind, and a lease that is mostly about fog. It is loud here, and that is all.'],['h1','f0','A bucket of earplugs, and a notice that offers you more. The horn is the whole story.']]}}
});

Object.assign(STORY, {
cedar: { kind:'homi', who:'Joanne Pike', first:'Joanne', flip:{j:0,c:2}, how:[['hall','knock','Upper'],['street','call','Night bus stop'],['street','call','Back lane, Cedar Street']],
  hand:{s:[['hold','Lift the steel lid'],['rub','Run your palm over the paint'],['turn','Work the latch'],['rub','Pick at the glue']],h:[['hold','Pull the fridge open'],['hold','Reach into the gap']]},
  web:{records:'Last tenant on file: J. Pike.', o:['Ward 4 night staff: for Joanne Pike','"She was never late, not once in nine years. When she was late, we rang the police ourselves. Please look after each other going home."','"First shift in Thunder Bay! Joanne Pike says hello, and that her feet are dry."'], x:['Cedar Street parking ban','No parking on the even side while it is snowing. It is always snowing.'], y:['Pike Family Bait and Tackle','They have heard the joke.']},
  rite:['turn','Put the chain on'] },
ferry: { kind:'homi', who:'Colin Reeve', first:'Colin', flip:{j:2,c:0}, how:[['counter','bell','Ferry Motel office'],['street','call','Motel parking lot'],['hall','knock','8']],
  hand:{s:[['rub','Touch the empty hook'],['rub','Run a nail along the paint'],['rub','Feel along the wall'],['rub','Peel up the edge']],h:[['hold','Pull the television forward'],['hold','Pull the fridge open']]},
  web:{records:'Last guest on file: C. Reeve, piano tuner.', o:['Guild of Piano Tuners: Colin Reeve','"Colin did the school pianos for nothing. If he left a tuning fork at your house, please keep it, and strike it sometimes."','"Colin Reeve now covers Kingston and the islands. He asks for no bookings before noon."'], x:['Ferry crossing times','Every hour, weather permitting. The weather does not permit.'], y:['Reeve and Daughters, Roofing','No pianos.']},
  rite:['hold','Hold the note'] },
chapel: { kind:'homi', who:'Hannah Voss', first:'Hannah', flip:{j:3,c:3}, how:[['hall','knock','Farm'],['street','call','Chapel Road'],['counter','bell','Heritage Office']],
  hand:{s:[['rub','Rub the slate with your sleeve'],['hold','Reach up for the rope'],['hold','Lift the tray to the light'],['rub','Feel around the frame']],h:[['rub','Turn the pages'],['hold','Reach under the cushions']]},
  web:{records:'Last tenant on file: H. Voss.', o:['The drawings of Hannah Voss','"The new book was going to be about a bell that keeps children safe. We\'re printing it as she left it. The last page is blank."','"New from Hannah Voss: The Bell That Would Not Shut Up. For ages 4 to 8, and for her old landlord."'], x:['Chapel Road snow clearing','One pass, at 4 a.m. Do not leave your car on the shoulder.'], y:['Voss Antiques, Hamilton','Clocks, mostly.']},
  rite:['hold','Light the porch lamp'] },
beacon: { kind:'super', who:'Walter Innes', first:'Walter', flip:{j:3,c:2}, how:[['street','call','On the ice, Lighthouse Point'],['hall','knock','Fire Hall'],['counter','bell','Lighthouse tours']],
  hand:{s:[['rub','Scratch at the line'],['rub','Turn the pages'],['rub','Feel the sleeve'],['turn','Turn the bolts']],h:[['rub','Leaf through the tables'],['hold','Drag the bucket out']]},
  web:{records:'Last keeper on file: W. Innes.', o:['Friends of the Light: Walter Innes','"He rang me that week and asked how deep the lake was. I said forty feet. He said, no, Margaret. How deep is it now."','"Walter is loving Goderich. He has asked us to stop sending him foghorn recordings."'], x:['Lake ice report','Forty inches and holding. Please do not drive a truck on it. You know who you are.'], y:['Innes Swimming School','Ages 3 and up. No relation.']},
  rite:['turn','Draw the bolts back'] }
});
for (const c of CASES) c.kind = STORY[c.id].kind;

/* ---------- the nights ---------- */
Object.assign(VIS, { cedar:{s:['tin','cloth','screw','peel'],h:['door','reach'],r:'lock'}, ferry:{s:['cloth','peel','cloth','peel'],h:['push','door'],r:'face'}, chapel:{s:['cloth','reach','tin','cloth'],h:['pages','reach'],r:'candle'}, beacon:{s:['peel','pages','cloth','lock'],h:['pages','reach'],r:'lock'} });
Object.assign(KEEP, { cedar:['A hospital badge.','A bus transfer.','One earring.'], ferry:['A tuning fork.','A felt hammer.','A motel pen.'], chapel:['A stub of chalk.','A red pencil.','An ink-stained glove.'], beacon:['A brass button, green with age.','A tide table with one night circled.','A pipe, full of water.'] });
Object.assign(GHOST, {
  cedar:['Count them.','It is not a parcel.','Put the chain on.','He looks in the closet.','Do not let him hear you.'],
  ferry:['Two knocks. Only two.','There is no leak.','Hush. The keys have stopped.','He still has mine.','He is very patient.'],
  chapel:['Five. Always five.','He is not wearing any shoes.','He only wants to use the telephone.','Ring the bell. Ring the bell.','Not the curtains.'],
  beacon:['It is on the ninth step.','Are your feet wet?','I bolted it. I bolted it.','Hold your breath.','It is so quiet down here.'] });
Object.assign(PEOPLE, { 'Upstairs tenant':['af_heart',1], 'Night bus driver':['am_onyx',1], 'Man with a recycling cart':['bm_fable',.92], 'Motel night clerk':['am_puck',.95], 'Truck driver':['am_fenrir',.93], 'Woman in Unit 8':['af_aoede',1], 'Farmer across the road':['am_santa',.88], 'Snowplow driver':['am_liam',.93], 'Heritage officer':['bf_isabella',.97], 'Ice fisher':['am_adam',.95], 'Volunteer firefighter':['af_river',.97], 'Lighthouse tour guide':['bf_lily',1] });
Object.assign(GVOICE, { cedar:['af_heart',.8], ferry:['bm_dell',.78], chapel:['af_aoede',.82], beacon:['bm_lewis',.7] });
Object.assign(LOOKS, { cedar:'a woman in teal scrubs, with her brown hair pinned up', ferry:'a thin man in a brown cardigan, holding up a tuning fork', chapel:'a red-haired woman in a mustard sweater, with ink on her hands', beacon:'an old man with a white beard, in a yellow oilskin and hat' });

/* ---------- the man who comes back ---------- */
// What he does at each home. He may change one of the three signs on any night, never two. The clues in the home give all of them away.
// look: where he searches first.   third: the third way in, after the front door and the window
const HUNT = {
  cedar:  { knocks:4, walk:'drag', line:'Parcel for you. It needs a signature.', look:'closet', third:'closet', way:'the coal hatch in the closet' },
  ferry:  { knocks:2, walk:'keys', line:'Maintenance. There\'s a leak below your room.', look:'bath', third:'prop:conndoor', way:'the connecting door' },
  chapel: { knocks:5, walk:'none', line:'So sorry to bother you. Could I use your telephone?', look:'curtain', third:'closet', way:'the hatch in the cloakroom' } };
const CALLER = { voice:['bm_fable',.84], other:'Hello? I saw your light on.', knows:'I know that you\'re in there. I can see you looking.', inside:'It\'s only me.', found:'There you are.' };
const COUNT = { 2:'Two knocks, slow.', 3:'Three quick knocks.', 4:'Four knocks, slow and even.', 5:'Five knocks.' };
const GAIT = { drag:'One foot steps. The other one drags.', keys:'Keys, a great many of them, jingling.', none:'Nothing. You did not hear anybody walk up at all.', boots:'Heavy boots, stamping off the snow.', soft:'Slippers, shuffling on the mat.' };
// Everybody else who knocks after dark. Some of them sound a little like him.
const GUESTS = [
  { id:'police', who:'Constable Roy', v:['af_kore',.97], f:{hair:'#1a2338',cut:'cap',top:'#1f2b44',wear:'uniform'}, line:'Marrow Bay police. We\'re checking on everybody on this street.', open:'You did right to be careful. He talks first, and he\'s always polite. If you look out at him, he sees the glass go dark, and then he knows.', nerve:15, gain:'She writes down your name. It helps to have your name written down.' },
  { id:'soup', who:'Neighbour with a pot of soup', v:['bf_emma',.95], f:{hair:'#b8b2a6',cut:'bun',top:'#8a4f62',old:1}, line:'It\'s only me, from next door. I made far too much soup.', open:'You\'re too thin. Bring the pot back whenever you like.', nerve:28, gain:'It is hot. You had forgotten about hot.' },
  { id:'parcel', who:'Courier', v:['am_puck',1.05], f:{hair:'#2b2320',cut:'cap',top:'#7a4b22',skin:'#b98a66'}, line:'Delivery! Sorry it\'s so late. The roads are terrible.', open:'Sign here. It\'s for the last tenant, but somebody may as well have it.', nerve:8, item:'wedge', gain:'Inside is a rubber door wedge, and no letter. She had ordered it herself.', gain2:'Inside is a rubber door wedge, and a coupon for another one.' },
  { id:'pipes', who:'Plumber', v:['am_eric',.98], f:{hair:'#6a5a48',cut:'towel',top:'#4a5a6a',beard:'#6a5a48'}, line:'Plumber. Somebody rang about the pipes.', open:'Wrong door. Sorry to wake you.', nerve:10, hint:1 },
  { id:'car', who:'Stranded driver', v:['af_bella',1], f:{hair:'#7a4a2a',cut:'bob',top:'#5f7f8a'}, line:'Hello? My car won\'t start. Could you call somebody for me?', open:'Thank you. It\'s minus thirty out here. You have probably saved my life.', nerve:20, gain:'You wait together until the tow truck comes. It is nice not to be the only one awake.' },
  { id:'gary', who:'Man at the wrong door', v:['am_echo',.95], f:{hair:'#4a3a2a',cut:'short',top:'#8a6a3a'}, line:'Gary? Gary, it\'s freezing. Let me in.', open:'You aren\'t Gary. Have you seen Gary?', nerve:14, gain:'He leaves you half a bag of chips, for Gary.' }];
// What you find when you check the ways in before bed. fresh = tonight, old = some other night
const TRACES = {
  door:{ l:'Check the front door', type:'turn', verb:'Try the lock', prop:'lock', fresh:'Bright scratches around the keyhole, and metal dust on the mat. Nobody has stepped in the dust yet.', old:'Scratches around the keyhole. They have gone dull, and there is paint in them.', none:'The lock is stiff, and clean, and old.' },
  window:{ l:'Check the window', type:'rub', verb:'Wipe the glass and look down', prop:'cloth', fresh:'Footprints under the window, with sharp edges. It only stopped snowing an hour ago.', old:'Footprints under the window, half full of snow. They were there before it snowed.', none:'Smooth snow, all the way to the road.' },
  third:{ l:'Check ', type:'hold', verb:'Hold the light up to it', prop:'torch', fresh:'The dust around it has been wiped away, and a drop of oil is still running down.', old:'Somebody oiled it once. The dust has had time to settle on the oil.', none:'Dust, and a cobweb with nobody at home.' } };
const TIPS = ['Marrow Bay tip line. You\'ve heard him? Tell me everything you can.', 'That\'s him. Stay away from the windows. We\'re sending two people to sit with you tonight.', 'That could be anybody, I\'m afraid. But thank you for calling.'];

/* ---------- people you meet on foot ---------- */
const HELLO = { first:'Come in, come in. Close the door, you\'re letting the heat out.', again:'Back again. You\'re my most careful customer.', late:'It\'s Friday. I close when it gets dark.', behind:'That one is still available.', coat:'It\'s a very common coat.' };
const KEEPER = { hair:'#3a3530', cut:'cap', top:'#4a5a4c', old:1 }, CLERK = { hair:'#8b8880', cut:'bun', top:'#4a4a6a', old:1 };
const HUSH = ['We close at nine. Only computer two still works.', 'The last person at that computer left in a hurry. They didn\'t log off.'];
const FOLK = [
  { who:'Woman with groceries', v:['bf_emma',.95], f:{hair:'#7a4a2a',cut:'bob',top:'#8a4a3a'}, t:'He rented my sister a place once. She said it was very clean. She said it three times.' },
  { who:'Man waiting for the bus', v:['am_liam',.95], f:{hair:'#1d1a1a',cut:'towel',top:'#2f4a5c',skin:'#a9785a'}, t:'If a home is that cheap, don\'t ask who lived there. Ask who cleaned it.' },
  { who:'Man shovelling the same spot', v:['bm_fable',.95], f:{hair:'#9a958a',cut:'cap',top:'#5b6f4a',old:1}, t:'They still haven\'t caught him, you know. I walk home in the middle of the road.' },
  { who:'Student', v:['af_river',1.05], f:{hair:'#23201f',cut:'long',top:'#6a4a7a'}, t:'My landlord said the bathroom was brand new. I didn\'t ask why. I ask now.' }];
