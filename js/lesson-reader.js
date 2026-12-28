// Guided reading of the local K–6 lesson bank. Keep each hint, sound and
// follow-up question attached to the same year, subject and lesson.
(async () => {
  const p=new URLSearchParams(location.search);
  const y=p.get('year'), subject=p.get('subject'), i=Number(p.get('lesson'));
  const key=[y,subject,i].join('-');
  const lesson=window.LessonClues?.[y]?.[subject]?.[i];
  const host=document.querySelector('.early-hero'), work=document.querySelector('.early-work');
  if(!lesson || !host || !work)return;
  // Each short lesson applies the same skill in two new situations.
  // The columns are practice, two choices, feedback, test, two choices and feedback.
  const transfer={
    "K-0":["What do you use to dry your hands?","a towel","a fork","A towel soaks up water.","What can you use to cut paper?","scissors","a pillow","Scissors have blades for cutting."],
    "K-1":["A lamb sleeps. Which word names the animal?","lamb","sleeps","A lamb is a young sheep.","The van stops. Which word names a thing?","van","stops","A van is something you can ride in."],
    "K-2":["We stomp our feet. What do we do?","stomp","feet","Stomp is the action.","Birds flap their wings. What do they do?","flap","wings","Flap tells us how the wings move."],
    "K-3":["A bumpy road. What is the road like?","bumpy","road","Bumpy describes the surface.","My boots are muddy. Which word tells what they look like?","muddy","boots","Muddy describes the boots."],
    "K-4":["Which belongs with a bus and a car?","a van","a pear","All three carry people.","Which belongs with a drum and a flute?","a piano","a shoe","All three make music."],
    "K-5":["Zac grins when his friend arrives. How does Zac feel?","happy","angry","A grin is a big smile.","Nell rubs her eyes and yawns. What does she need?","a rest","a race","Yawning suggests she is tired."],
    "1-0":["The puppy whimpers by its empty bowl. What might it want?","food","a hat","The empty bowl is the clue.","Pip scratches at the door to the garden. What does Pip want?","to go out","to cook","The door leads outside."],
    "1-1":["What does lend mean in “Can you lend me a pen?”","let me use it for a while","hide it from me","A loan is temporary.","Mum mends a sock. What does she do?","fixes it","buys it","Mend means repair."],
    "1-2":["Which means nearly the same as quick?","fast","late","Both describe speed.","A huge truck passed. Replace huge.","large","short","Huge means very big."],
    "1-3":["The box was heavy. Pick the opposite.","light","big","A light box is easy to lift.","The pond is deep. Choose the opposite.","shallow","wet","Shallow water has little depth."],
    "1-4":["Which word starts like cheese?","chop","kite","The letters ch make one sound.","Which word ends like song?","ring","rope","Both words end in the ng sound."],
    "1-5":["The path was slick. My feet slid. What does slick mean?","slippery","dusty","Sliding tells you about the surface.","I gulped the juice in one go. How did I drink?","quickly","slowly","In one go suggests speed."],
    "2-0":["The path branches at the tree. What does branches mean?","splits into paths","grows leaves","A path can divide.","The bell rang sharply. How did it sound?","sudden and clear","low and muffled","Sharply describes a distinct sound."],
    "2-1":["Which word could replace neat in “a neat desk”?","tidy","messy","Both suggest order.","Use the opposite of noisy to describe a room.","quiet","busy","Think about how much sound there is."],
    "2-2":["A baker bakes. Which word names someone who paints?","painter","painted","The ending er names the person.","Which belongs to the same word family as help?","helpful","helmet","Find the base word and its meaning."],
    "2-3":["The bush was dense. No light got through. What does dense mean?","thick","sparse","There were very few gaps.","The timid foal hid behind its mother. What does timid mean?","shy","bold","Hiding suggests fear."],
    "2-4":["Which word shares the vowel pattern in boat?","toast","boot","The letters oa make a long o.","Which word has the vowel team in green?","street","steam","Look for the same two letters."],
    "2-5":["Which verb suggests slow movement? The snail ____ across the path.","crept","raced","Crept suggests a slow pace.","Which verb suggests a soft sound? The leaves ____ in the breeze.","rustled","roared","Rustling is a light sound."],
    "3-0":["The seal on the jar broke. What does seal mean?","a tight closure","a sea animal","The jar provides the clue.","The bank crumbled into the stream. Which bank?","the edge of the stream","a place for money","Use the water clue."],
    "3-1":["Which verb is stronger than tapped?","pounded","touched","Pounding uses more force.","Which means even colder than chilly?","freezing","cool","Freezing suggests extreme cold."],
    "3-2":["What is the opposite of temporary?","permanent","brief","Consider how long it lasts.","A surface was rough. Choose its opposite.","smooth","steep","Compare texture."],
    "3-3":["What does preheat mean?","heat before use","heat twice","Pre- means before.","A colourless liquid has ____ colour.","no","extra","The suffix -less signals absence."],
    "3-4":["Which word belongs with create and creation?","creative","creature","A creative person makes things.","Which word is related to decide?","decision","decimal","A decision is the result of deciding."],
    "3-5":["The door shut with a bang. Which verb fits?","slammed","drifted","A bang suggests force.","The dancer moved smoothly across the floor. Choose the precise verb.","glided","stomped","Gliding is smooth."],
    "4-0":["Which verb suggests a quick look?","glanced","stared","A glance is brief.","Which word shows stronger anger?","furious","annoyed","Fury is intense anger."],
    "4-1":["What does the prefix in preview suggest?","before","below","A preview comes before a full showing.","Which word means to build again?","rebuild","builder","Re- signals repetition."],
    "4-2":["Which could replace scarce during a shortage?","rare","plentiful","Both suggest little is available.","What is the opposite of cautious?","reckless","wary","A reckless person takes risks."],
    "4-3":["The lawyer opened a case. What does case mean?","a legal matter","a suitcase","The profession supplies the clue.","A bat hung in the cave. Which bat?","a flying mammal","a cricket bat","A cave is a natural roost."],
    "4-4":["A task asks you to contrast two habitats. What should you find?","differences","spellings","Contrast focuses on differences.","Summarise a report. What belongs in your answer?","main ideas","every sentence","A summary is brief."],
    "4-5":["Which verb makes a gate sound old and stiff?","creaked","opened","Creaked adds a strained sound.","Which suggests a furious exit?","stormed out","walked out","Stormed adds emotion."],
    "5-0":["Mina hovered at the doorway, then backed away. What is implied?","hesitation","certainty","The pause and retreat suggest doubt.","The host kept glancing at the empty chairs. What is likely?","concern over attendance","delight at the crowd","Look at what attracts attention."],
    "5-1":["What does misinterpret mean?","understand incorrectly","understand early","Mis- signals error.","What does preview mean?","see beforehand","see twice","Pre- refers to an earlier time."],
    "5-2":["A painter uses a brush. Which pair matches?","chef and whisk","chef and soup","Match a worker to a tool.","Puppy is to dog as foal is to what?","horse","stable","Match each young animal to its adult."],
    "5-3":["The news spread like wildfire. What does this imply?","rapid spread","an actual fire","The comparison concerns speed.","The queue was a snake winding through the hall. What does this suggest?","a long twisting line","dangerous customers","Visualise the shape."],
    "5-4":["A question asks you to infer. What should you do?","draw a conclusion from clues","copy the heading","An inference goes beyond the stated words.","Which task asks you to sort by shared features?","classify","estimate","Classification forms groups."],
    "5-5":["A sensor changed from 20 to 21 degrees. Which verb is most precise?","rose","soared","A small rise does not justify soared.","An author offers an untested idea. Which verb fits?","suggests","proves","Untested ideas remain uncertain."],
    "6-0":["The reviewer called the meal edible and said nothing more. What is implied?","limited praise","great enthusiasm","Edible is a deliberately weak compliment.","“Another perfect day,” Jo said as hail dented the car. What is the tone?","ironic","admiring","The damage contradicts the words."],
    "6-1":["The root spect means look. Which word names an observer?","spectator","speaker","A spectator watches an event.","Which word contains a root linked to time?","chronology","geography","Chron- relates to time."],
    "6-2":["A sieve separates. Which pair has the same relationship?","a clamp holds","a clamp is metal","Match a tool to its function.","A map represents land. A portrait represents what?","a person","a canvas","Match the image to its subject."],
    "6-3":["They swept the issue under the carpet. What did they do?","avoided discussing it","cleaned a room","The expression means concealment.","Her words planted a seed of doubt. What began?","uncertainty","a garden","The image suggests an idea beginning to grow."],
    "6-4":["Which instruction calls for a judgement of merit?","evaluate","list","Evaluation weighs strengths and weaknesses.","Which instruction asks for a reasoned defence?","justify","identify","Justification requires reasons."],
    "6-5":["The report says the treatment may help. Which paraphrase is accurate?","A benefit is possible.","A benefit is certain.","May leaves room for doubt.","Which verb implies independent checking?","verified","claimed","Verification involves checking evidence."],
    "s2-2":["Which spelling fits? A boat has a ____.","sail","sial","The vowel team is ai.","Which spelling fits? The design was ____.","plain","plian","The long a sound is written ai here."],
    "s3-2":["Add -ing to skate.","skating","skateing","Drop the final e first.","Add -ing to wave.","waving","waveing","Remove e before adding -ing."],
    "s4-2":["Yesterday the baby ____.","cried","cryed","Change consonant plus y to i before -ed.","Yesterday I ____ the gate.","lifted","liftid","Keep the regular past ending -ed."],
    "s5-2":["Which noun comes from educate?","education","educasion","Educate gives education.","Choose the noun formed from decide.","decision","decition","The ending here is -sion."],
    "s6-2":["What does sub- mean in submerge?","under","again","The object goes under water.","Which prefix makes legal mean its opposite?","il-","pre-","Illegal means against the law."]
  };
  const wordTask=window.vocabularyLesson?transfer[y+'-'+i]:window.spellingLesson?transfer['s'+y+'-'+i]:null;
  // Each reading skill has two independent rows, in Practice then Test order.
  // Illustration, passage, question, key, distractor and evidence.
  const readingSets={
    "K":[
      [26,"I lost my glove.","Which sound starts glove?","g","v","Say glove slowly. Your voice starts with g."],
      [10,"The dog ran. d · o · g.","Which sound ends dog?","g","d","Slide the sounds together and listen after o."],
      [98,"Drops run down the glass.","What is falling outside?","rain","sand","Raindrops roll down a window."],
      [23,"A tall plant has big yellow petals.","What can you see?","a flower","a tree trunk","Petals are parts of a flower."],
      [18,"Ana mixed the cake. Dad put it in the oven.","What did Ana do before the cake went in?","mixed it","cut it","The mixture was ready before Dad put it in."],
      [20,"Bo made a tower. It fell. He built it again.","What did Bo do last?","built it again","watched it fall","Again tells us Bo had another go."],
      [19,"A snail hid as a bee flew past.","Who went into hiding?","the snail","the bee","The snail hid. The bee flew by."],
      [104,"Tess fed the cows. Tom shut the gate.","Who gave the cows food?","Tess","Tom","Fed means gave food."],
      [97,"Three bags ride in my cart.","How many bags did I pack?","three","one","The word before bags tells us the number."],
      [127,"A fish slips behind a rock.","Where did the fish go?","behind a rock","under a leaf","Behind tells us where to look."],
      [33,"Did we score? We did!","Which part asks something?","Did we score?","We did!","The question mark tells us to use an asking voice."],
      [9,"Stop! Wait for the bus.","Which word needs a strong voice?","Stop!","bus","The exclamation mark makes Stop sound urgent."]
    ],
    "2":[
      [100,"“You can talk?” I asked the sock. “Only on Fridays,” it said.","Where should your voice sound surprised and curious?","You can talk?","Only on Fridays.","The first speaker asks a question about a very strange event."],
      [109,"Softly, Mei tried one key. CRASH! Down went the music stand.","Which bit should sound sudden and loud?","CRASH!","Softly","Big letters and an exclamation mark bring the fall to life."],
      [105,"Dad hung the sheets. I pegged up socks. Nan folded the dry towels.","Which heading fits every job?","Laundry day","A trip to buy socks","All three people help with washing or drying clothes."],
      [25,"We rolled up our beds, took down the tent and packed the car.","What are the campers getting ready to do?","go home","settle in for the night","They take the camp apart and load the car."],
      [137,"Before I put the berries on my toast, I washed them and took off the tops.","What did I do just after washing the fruit?","took off the tops","put it on toast","Follow the two actions that come before the toast."],
      [45,"Kai drew a whale. After he painted it, he signed his name.","What came between drawing and signing?","painting","washing the brush","The word after puts the paint before the name."],
      [89,"Backstage, Zara helped Lee fasten his cape. The curtain began to rise.","Where are the two friends?","at a theatre","at the beach","Backstage and curtain belong to a place for shows."],
      [95,"At sunrise, Finn tied the boat to a post on the jetty.","When was Finn by the water?","early morning","late at night","Sunrise is the start of the day."],
      [44,"Art club meets in Room 8 on Friday. Bring a jar and a rag. Paint is provided.","Which item will the club supply?","paint","a jar","Provided means the club has it ready."],
      [87,"Rosa sent four pears to Jo and kept six for the stall.","How many pears stayed at the stall?","six","four","Kept tells us which pears stayed with Rosa."],
      [186,"The kitten opened one eye, gave a long yawn and tucked its nose under its paw.","What will the kitten probably do next?","go back to sleep","chase a toy","Yawning and curling up suggest it is still sleepy."],
      [142,"Only crumbs lay on the trays. The baker turned the sign to CLOSED an hour early.","Why might the shop have shut early?","The bread sold out.","The bread was still baking.","Crumbs on empty trays suggest the loaves have gone."]
    ],
    "3":[
      [74,"On Sundays, neighbours bring bikes to the shed. Lou pumps tyres, Kim fits bells and I mend seats.","What brings the neighbours together?","helping to fix bikes","racing on Sundays","Tyres, bells and seats are all parts they work on."],
      [120,"At dusk, lanterns marked the path, lit the ticket desk and showed us where to sit.","Which idea links all three uses of the lanterns?","helping visitors find their way","selling tickets more cheaply","Each light points out a place visitors need to find."],
      [154,"Although her name was last on the list, Ana kept getting up each time the judge unfolded a card.","How is Ana likely to be feeling?","eager for her turn","bored by the event","She reacts to every card even though she has a long wait."],
      [134,"Dad said the puppy had stayed outside. A trail of muddy little prints led from the mat to his chair.","What casts doubt on Dad’s claim?","The tracks continue indoors.","The mat is near the door.","The trail reaches the chair, so an animal seems to have come in."],
      [84,"The chart was so intricate that even the smallest lane had its own name and symbol.","What does intricate suggest about the chart?","full of fine detail","almost blank","Individual symbols for tiny lanes show how much detail is included."],
      [152,"We sprinted for the bus, but our dash was futile. Its tail lights disappeared round the bend.","What does futile tell you about the dash?","It did not work.","It was an easy run.","The bus left despite the effort."],
      [93,"Leaves blocked the drain, so the lane flooded. To prevent another flood, we fitted a mesh cover.","How is this report organised?","cause, effect and remedy","two different opinions","It explains the blockage, the flood and a way to prevent it."],
      [99,"Place a leaf under a page. Rub a crayon sideways over the page. Lift the page to see the pattern.","Why does the writer put the actions in this order?","Each step prepares for the next.","The steps go from longest to shortest.","The leaf must be in place before the rubbing can work."],
      [110,"“At last, a quiet park,” said Dad. I stared at the empty swing and wished my cousins were here.","How does the narrator feel about the quiet?","lonely","relieved","The wish for company belongs to the narrator. Dad likes the quiet."],
      [116,"My brother called the steam engine noisy. To me its whistle was the best music of the day.","Who enjoyed the sound of the train?","the narrator","the brother alone","The comparison with music shows delight."],
      [50,"Our paper boat sank. We folded the sides higher, tried again and sailed it across the tub.","Which retelling includes the problem and its solution?","A new fold kept the boat afloat.","We filled a tub with water.","The higher sides explain why the second trip succeeded."],
      [32,"A rope lay tangled along the creek. Volunteers cut it free and took it away so birds could land safely.","Which brief report keeps the main event and its purpose?","Volunteers removed a danger to birds.","Birds gathered at a busy creek.","Removal of the rope made the landing safer."]
    ],
    "4":[
      [115,"The keeper lined the crate with towels, checked its air holes twice and took the longer, smoother road.","Which detail best shows a wish to avoid jolting the animal?","choosing a smoother road","checking air holes","A smoother surface means fewer bumps on the journey."],
      [42,"At the microphone, Ari paused after each name until the clapping faded. Even the last row heard every name.","Which action helped the audience hear the announcements?","waiting for applause to die down","standing in the last row","The pauses prevent applause from covering the next name."],
      [51,"A stamp fell from the album. Gran reached for it before the coins that had spilled beside it.","What does Gran’s first action suggest?","The stamp matters to her.","She wants to post a parcel.","The order in which she rescues the objects hints at what she values."],
      [75,"The audience had left, but Teo stayed by the painted moon, tracing the initials on its back before the props were packed away.","Why might Teo linger?","The prop holds a memory.","He expects another crowd.","Touching the initials suggests a personal connection."],
      [117,"The map was incomplete. A jagged gap occupied the corner where the island should have been.","What does jagged describe here?","an uneven edge","a neat straight cut","A torn corner can leave a rough outline."],
      [29,"At first fruit was plentiful. By noon we had to ration the remaining slices to one per person.","What does ration mean in this account?","limit each share","offer unlimited helpings","One per person sets a clear limit."],
      [46,"Your finished book could be someone’s next adventure. Bring it to our swap on Monday and take home another.","What response does the writer want?","readers to join a book exchange","readers to review a novel","The commands bring and take invite participation."],
      [38,"To bring the distant bird into focus, turn the centre wheel slowly until the feathers look sharp.","Why has this sentence been written?","to guide someone using binoculars","to describe a bird’s diet","It gives a physical action and a way to check success."],
      [85,"Museum guide • Fossils 3 • Tools 9 • Textiles 14 • Maps 18","Where would you start looking for an old woven blanket?","page 14","page 9","Textiles include woven fabrics such as blankets."],
      [136,"Map key • solid line = outward flight • dotted line = return flight • circle = rest site","What would you follow to trace the birds home?","the dotted line","the circles alone","The key assigns the return route to dots. Circles only mark stops."],
      [57,"A leaking tap filled a bucket overnight. The caretaker replaced a worn washer. The next morning the bucket was dry.","Which sentence captures the cause and result of the repair?","A new washer stopped a leak.","A bucket stood under a tap.","The dry bucket shows what changed after the washer was replaced."],
      [78,"When the hall closed for repairs, our chess club moved to the park. Wind blew pieces away, so we used magnetic boards.","What is the most useful summary of the club’s response?","The club adapted its equipment to keep playing outside.","The hall needed repairs to its roof.","The magnetic boards solve the outdoor problem. No roof is mentioned."]
    ],
    "5":[
      [113,"“Our fair was the best ever,” said the organiser, citing a record number of balloons sold at the only stall that took cards.","What can the figure support most directly?","Balloon sales set a record.","Every visitor preferred this fair.","One stall measures sales. Its payment options may have helped."],
      [27,"A coach credited a faster track for the team’s improved times. This year the team also trained twice as often.","What makes the coach’s explanation uncertain?","Training changed too.","The times were faster.","Extra training is another plausible cause of the improvement."],
      [92,"On moving day, Sal let the removalists pack her medals. The worn quilt, however, travelled on her lap.","What does Sal seem most reluctant to part with?","the quilt","the medals","She trusts the movers with the medals yet keeps the quilt close."],
      [69,"The architect rubbed out the straight path. Her pencil now curved around the spot marked “old fig”, though the route took longer.","Which priority does the revision suggest?","preserving the tree","finding the shortest route","She accepts a longer route to avoid the fig."],
      [70,"At dawn the platform yawned, stretched its yellow lines and slowly filled its pockets with commuters.","What effect does the image of yawning create?","The station seems to wake like a person.","The travellers seem angry.","The actions of waking give the station a human routine."],
      [66,"From the ridge, the town was a handful of embers in a bowl of black hills.","What does the comparison with embers emphasise?","small points of light against darkness","the sound of busy streets","The glowing points stand out against the dark hills."],
      [82,"The presenter introduced the winner. A pause followed. In the transcript the pause fills a whole line on its own.","Why isolate the pause on the page?","to make the reader feel the wait","to name another presenter","Empty space delays the next words just as silence delays the broadcast."],
      [122,"Each stanza ends with “Still the lamp turns.” The sea grows rougher from verse to verse.","What does the repeated line highlight?","steadiness amid change","a light that is fading","The same movement continues while the sea changes."],
      [76,"Council notice — The footbridge shortens the walk by ten minutes. Diary — I miss the long way past the horses.","What do the two writers value differently?","saving time and enjoying the route","the cost and strength of the bridge","One measures minutes. The other remembers a pleasure lost."],
      [143,"Review A calls the bare stage “a welcome space for imagination”. Review B calls it “a room waiting for furniture”.","How do the critics differ about the set?","One welcomes its simplicity and one finds it lacking.","Both want more props.","Welcome signals praise. Waiting suggests something is missing."],
      [128,"The garden roster lists six volunteers. A log shows that two did all the watering during the holidays.","What can you conclude from both records?","Only part of the listed team watered during the break.","Four people left the team permanently.","The log records work during one period. It gives no reason for absence."],
      [130,"The bins held less paper in May. The office log shows twice as many documents were sent digitally that month.","Which explanation fits both records without claiming proof?","Digital delivery may have reduced paper waste.","No one used paper in May.","Increased digital delivery could explain the drop. Less paper still allows some."]
    ],
    "6":[
      [214,"Our newspaper declared the new timetable popular. Of 600 pupils, 45 clicked the voluntary poll and 36 voted in favour.","Which statement accurately reports the poll?","Four fifths of respondents supported the change.","Four fifths of all pupils supported it.","The denominator is 45. We do not know what the remaining pupils think."],
      [60,"A maker says its flask keeps drinks hot for longer. Its chart compares tea after four hours with water after six and omits both starting temperatures.","Which change would make the comparison more useful?","Use the same drink, starting temperature and duration.","Add more colours to the chart.","Several conditions vary at once, obscuring the effect of the flask."],
      [67,"In her diary, Lila called the audition “an amusing diversion”. Three pages later she had copied the cast list, pressing so hard that her name was legible on the following sheet.","How does the later detail affect the first remark?","It suggests she understated her interest.","It confirms she forgot the audition.","The effort of recording the list and emphasis on her name complicate her casual tone."],
      [121,"Before sealing the time capsule, Amir slipped in a timetable. Years later, standing beside the disused tracks, he asked the children to count the evening services on it.","Why might Amir have chosen that ordinary document?","It preserves evidence of a routine that has vanished.","It gives current travel advice.","The disused tracks make the old timetable a record of change."],
      [79,"The old mill squatted at the bend, its windows narrowed against the approaching town.","How does squatted colour the description?","It makes the building seem stubbornly planted.","It makes the mill seem light and graceful.","A low, heavy posture and narrowed windows suggest resistance."],
      [61,"The brochure says the avenue was “refreshed”. A resident writes that workers “stripped it bare” in a morning.","What does the resident’s verb add?","a sense of damage and loss","approval of routine maintenance","Stripped suggests forceful removal, unlike the positive suggestion of renewal."],
      [215,"Market report — The new gates admit twice as many shoppers per minute. Stallholder — Since the entrance moved, the first row of stalls faces a blank wall.","How can the accounts both be accurate?","Entry speed and visibility of particular stalls are different measures.","The stallholder disputes the measured entry rate.","Traffic can move faster while bypassing a particular row."],
      [73,"The archive labels a photograph “Opening of the new estate”. A handwritten note on its back reads “Our last afternoon in the orchard”.","What contrast emerges from the two captions?","Public beginnings coincide with a private ending.","The writers disagree about the date.","Opening and last frame a single event from different positions."],
      [94,"A proposal claims evening training damages the oval more than daytime training. The groundskeeper has a season of attendance totals and photographs taken after each session.","Which comparison would best test the claim?","Wear after similar sessions in comparable weather at both times","Total attendance for the entire season","Comparable conditions help isolate time of day. Totals hide when wear occurred."],
      [154,"A director argues that moving rehearsals improved attendance. The new hall is fuller, but it also has half the seats of the old one.","What evidence would best resolve the issue?","Headcounts for equivalent rehearsals in both halls","The fraction of seats filled in the new hall","A smaller room can look fuller with fewer people. Comparable counts measure attendance directly."],
      [158,"The bus operator reports fewer late departures. A passenger diary records longer waits since the route changed from three services an hour to two.","What reconciles these observations?","Buses can be more punctual yet less frequent.","The passengers must have misread the timetable.","Punctuality measures adherence to a schedule. Frequency affects the gap between buses."],
      [118,"A research vessel logged twice as many sightings on the second voyage. Its log also shows four times as many hours spent observing.","How did sightings per observation hour change?","The rate halved.","The rate doubled.","Dividing twice the sightings by four times the hours gives half the original rate."]
    ],
    "n3":[
      [103,"We scrubbed the mud from our shoes, brushed the sand from our bags and shook the grass from our socks.","Which heading covers all three actions?","Cleaning up after a walk","Shopping for shoes","Each action removes something picked up outdoors."],
      [36,"At the swap, seeds were sorted into packets, labelled with planting dates and placed in trays for visitors.","What is the paragraph mainly describing?","getting seeds ready to share","digging a garden bed","Packing, labelling and arranging all prepare the seeds for visitors."],
      [26,"Halfway home, Nell noticed one hand was much colder than the other. She hurried back to the ice rink and checked beneath the bench.","What is Nell probably looking for?","a missing glove","a hockey stick","Only one cold hand suggests one glove has been left behind."],
      [80,"As the captain raised the silver cup, Jo stood on tiptoe behind three tall adults and held her camera above her head.","Why did Jo raise her camera?","to see over the crowd","to show off the camera","Her tiptoes and the tall people suggest a blocked view."],
      [107,"The dinghy drifted. With no one rowing, the gentle current carried it past the rocks.","What does drifted mean here?","moved with the water","stayed tied to shore","The current carried the boat without help from oars."],
      [159,"The track narrowed until we could walk only in single file, one behind the other.","What does single file mean on this track?","in one line","in pairs","The final words explain how the walkers lined up."],
      [126,"In sunshine the ice melted in minutes. In the shade a piece of the same size lasted until lunch.","How does the writer organise the information?","by comparing two conditions","by listing ingredients","Sunshine and shade are compared using equal pieces."],
      [151,"Cut a strip of tape. Fold a small tab at one end. Use the tab to lift the tape later.","Why is cutting mentioned first?","The writer gives instructions in order.","The writer ranks the jobs by difficulty.","The strip must exist before its end can be folded."],
      [98,"“Wonderful!” cried our gardener as the rain began. I folded the picnic blanket and sighed.","How does the writer feel about the shower?","disappointed","delighted","The sigh follows the end of a picnic. The gardener is the delighted one."],
      [49,"“The bell is too loud,” said Sam. “I can finally hear it from the oval,” said Kim with a grin.","Who welcomes the louder bell?","Kim","Sam","Kim smiles and describes a benefit."],
      [24,"The box split at the corners. We added tape, packed it again and carried all the books safely.","Which summary explains the successful move?","Taping a weak box made it usable.","The books came in many colours.","The repair connects the split corners with the safe move."],
      [91,"A gust tore the tail from our kite. We tied on a scarf and the kite flew steadily once more.","What should a short recount include?","The scarf replaced a lost tail.","The wind blew all afternoon.","The scarf solved the problem. The length of the wind is unknown."]
    ],
    "n5":[
      [144,"An organiser claimed the whole school enjoyed the debate because the front row applauded. Several classes had been away on an excursion.","What limits the organiser’s conclusion?","The response comes from a small part of the school.","The debate took place indoors.","Even enthusiastic applause cannot represent absent classes."],
      [54,"A poster claims our lunch boxes are lighter this term. It shows a photograph of one empty box beside a full one.","What would best support this claim?","Typical packed weights from both terms","A close-up of the new lid","A fair comparison needs similar contents and information from both periods."],
      [208,"As the post arrived, Dev left his breakfast untouched. He sorted every envelope twice before asking when tomorrow’s delivery was due.","What is most likely troubling Dev?","An expected letter has not arrived.","He cannot remember his address.","Repeated checking and asking about the next delivery suggest an unmet expectation."],
      [64,"The coach offered Bea the final leg of the relay. Bea looked at her bandaged ankle, then handed the baton to Rani.","Why does Bea probably hand over the baton?","She doubts her ankle will hold up.","She has forgotten the race order.","The glance at the injury immediately precedes her choice."],
      [17,"The wind combed the grass into long silver stripes.","What does combed help the reader picture?","blades swept into orderly lines","grass pulled out by its roots","A comb arranges strands. The stripes show a similar pattern."],
      [119,"All night the clock tower dropped heavy coins of sound into the square.","Which feature of the chimes does the image suggest?","separate, weighty notes","one continuous whisper","Individual coins suggest distinct strikes, each with weight."],
      [89,"“Any moment now,” the narrator promises at the start of each paragraph, yet the curtain stays down until the last line.","What does the repeated promise do?","builds anticipation by delaying the event","reveals the ending immediately","The reader keeps expecting the curtain to rise."],
      [2,"The train left. The seats emptied. Only then does the writer describe, in a long winding sentence, the walk back home.","What effect does the longer sentence create?","It slows the pace after two abrupt events.","It makes the walk feel like a sudden interruption.","The change in sentence length stretches out the final action."],
      [141,"A travel guide praises the timber bridge for its gentle sway. A courier calls the same movement a nuisance when carrying glass.","Why are the descriptions different?","The writers cross for different purposes.","The writers use different bridges.","A visitor can enjoy a sensation that makes carrying fragile goods difficult."],
      [145,"A shop advertisement calls midnight trading “extra freedom”. A neighbour’s letter calls it “another hour of rattling trolleys”.","What separates the two viewpoints?","customer convenience and disturbance to residents","two estimates of the price of food","Each writer selects a different consequence of later opening."],
      [65,"The school generated more solar power in summer, yet its bill rose. A second report records a much larger increase in cooling demand.","Which explanation uses both reports?","Extra cooling may have exceeded the solar gain.","The solar panels stopped working.","Demand can rise faster than generation, leaving more energy to buy."],
      [101,"The class used fewer sheets of paper this week. The printer log shows the same number of pages, with more printed on both sides.","What explains the two figures?","A single sheet can carry two pages.","Fewer pages were printed.","Double-sided printing saves sheets even when page numbers stay steady."]
    ]
  };
  const readingYear=p.get('exam')==='naplan'&&['3','5'].includes(y)?'n'+y:y;
  const readingPair=subject==='reading'?readingSets[readingYear]?.slice(i*2,i*2+2):null;
  const readingTask=readingPair?.length===2?readingPair.flatMap(row=>row.slice(2)):null;
  const application=readingTask||wordTask||window.grammarLesson&&({
    '2-0':['I can sing ____ dance. Include both actions.','and','or','Join the two things you can do.','Which is a full sentence?','The bell rings.','A loud bell','A whole sentence tells us what happens.'],
    '2-1':['A blue boat rocks. Which word shows an action?','rocks','blue','Find what the boat does.','A bright star shines. Which word describes the star?','bright','shines','A describing word tells us what something is like.'],
    '2-3':['Is the shop open ____','?','.','A direct question asks for a reply.','The train has arrived ____','.','?','The speaker is telling us a fact.'],
    '2-5':['Which sentence starts correctly?','We went home.','we went home.','Give the first word a capital letter.','Which name is written correctly?','Sana','sana','A name needs a capital letter.'],
    '3-0':['Last night I ____ the moon.','saw','see','The event is over. Look for the past form.','Next week we ____ the aquarium.','will visit','visited','The time clue places the visit in the future.'],
    '3-1':['Which line gives the exact words?','Lou said, “I agree.”','Lou agreed.','Quotation marks enclose the words spoken.','Punctuate the spoken question.','“Is it far?” asked Max.','“Is it far”? asked Max.','The question mark belongs to the spoken words.'],
    '3-5':['Each day our neighbours ____ the roses.','water','waters','The neighbours are plural.','One of the dancers ____ late every day.','arrives','arrive','One is the singular subject.'],
    '4-0':['Finish the sentence. Once the gates opened, ____.','we went in','near the entrance','The main clause needs a subject and verb.','Which clause can stand alone?','The dog barked.','While the dog barked','While leaves us waiting for the main event.'],
    '4-1':['The basket of pears ____ heavy. Use the present tense.','feels','feel','The basket is the subject.','The lights on the bridge ____ each night.','shine','shines','Lights is plural.'],
    '4-3':['Which statement has the comma in the right place?','“I won,” said Nina.','“I won”, said Nina.','Put the comma inside the closing quotation mark.','The words spoken form a question.','“Can I go?” asked Jay.','“Can I go,” asked Jay.','The speaker is asking a question.'],
    '4-5':['Luca and Ben spoke. Ben wanted a turn. Which wording makes this clear?','Ben asked for a turn.','He asked for a turn.','Use the name if a pronoun could mean either person.','Two bags lay on the floor. Only the green one tore. Which is clear?','The green bag tore.','It tore.','Identify which bag you mean.'],
    '5-0':['The track was muddy. ____, the race went ahead. Show contrast.','Nevertheless','Therefore','The race went ahead despite the mud.','The dam emptied. ____, watering was restricted. Show a result.','Consequently','Similarly','The restriction followed from the empty dam.'],
    '5-1':['Choose the correctly placed comma.','At sunset, the bats emerged.','At, sunset the bats emerged.','The opening group gives the time.','Punctuate the opening clause.','When the alarm rang, we left.','When, the alarm rang we left.','Keep the time clause together.'],
    '5-5':['Replace “walked very quietly” with one precise word.','crept','stamped','The verb must suggest quiet movement.','Replace “looked quickly” without changing the meaning.','glanced','stared','A glance is a brief look.'],
    '6-0':['Which is the main clause in “Since the road closed, traffic has doubled”?','Traffic has doubled.','Since the road closed','The main clause stands alone.','Which is a dependent clause?','Unless the tide falls','The boats will return.','Unless creates a condition that needs an outcome.'],
    '6-1':['The team measured the beam and ____ the length. Keep past tense.','recorded','records','Both actions are finished.','Each of the parcels ____ a label. Use present tense.','needs','need','Each controls the verb.'],
    '6-3':['Choose a mark to link two complete clauses. The mist lifted ____ the port reopened.',';',',','A comma alone cannot link two independent clauses.','Introduce a list. Bring two items ____ gloves and boots.',':','’','A colon can introduce the details after a complete clause.'],
    '6-5':['Remove repetition. “My personal opinion” becomes ____.','my opinion','their opinion','Keep the same speaker.','Shorten “at this point in time” to one word.','now','later','Keep the original time reference.']
  })[y+'-'+i];
  const [target,originalOther,hint]=lesson;
  const other=application?application[6]:originalOther;
  const fish=key==='K-reading-0';
  const model=fish?'f · i · sh. Listen for the last sound.':
    work.querySelector('article p').textContent;
  const start=model.toLowerCase().indexOf(target.toLowerCase());
  if(start<0)return;
  const form=work.querySelector('form');
  const question=form.querySelector('legend').textContent;
  const choices=[...form.querySelectorAll('label span')].map(el=>el.textContent);
  const answer=choices[Number(form.dataset.key)];
  const readings=fish?window.EarlyVoice:window.ReadersVoice, hints=window.HintsVoice;
  const audio=fish&&readings?{clips:[0,1,2].map(i=>readings.ids['fish'+i]),reason:'The last two letters make one sound together.'}:readings?.ids[key];
  const explanation=audio?.reason||earlyTopicPage(y,subject,i).explanation;
  const nav=document.querySelector('.early-next');
  const page=document.createElement('section');
  page.className='guide';
  page.dataset.subject=subject;
  page.dataset.level=y==='K'||y==='1'||y==='2'?'early':'upper';
  page.innerHTML=`
    <div class="guide-top"><div></div><div class="guide-pages" role="group" aria-label="Lesson steps"></div></div>
    <article class="guide-frame" id="activity">
      <div class="guide-toolbar"><span></span><a href="index.html"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
      <button class="guide-play" aria-label="Listen to Masrur"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg> <span>Listen</span></button></div>
      <div class="guide-track"><span tabindex="-1"></span><progress max="3" value="1"></progress></div>
      <h1></h1>
      <div class="guide-content"></div>
      <div class="guide-status" role="status"></div>
    </article>`;
  const get=s=>page.querySelector(s);
  get('.guide-top>div').append(host.querySelector('.crumb'));
  get('h1').textContent=host.querySelector('h1').textContent;
  get('.guide-toolbar>span').textContent=get('.crumb a:last-child').textContent;
  const board=get('.guide-content'), play=get('.guide-play'), notice=get('.guide-status');
  const make=(parent,tag,cls,text)=>{
    const node=document.createElement(tag);node.className=cls;
    if(text!=null)node.textContent=text;parent.append(node);return node;
  };
  const button=(parent,label,fn,cls='')=>{
    const el=make(parent,'button',cls,label);el.type='button';el.onclick=fn;return el;
  };
  const memory=new Map();
  let ctx,source,revision=0,reading=false,autoplay=false,playlist=[];
  function stop(){
    ++revision;
    if(page.dataset.speaking){window.speechSynthesis?.cancel();delete page.dataset.speaking}reading=false;
    if(source){source.stop();source=null;}
    play.querySelector('span').textContent='Listen';
    play.setAttribute('aria-label','Listen to Masrur');
    get('.reading')?.classList.remove('reading');
  }
  async function say(list){
    stop();notice.textContent='';
    if(application&&currentStep>0){
      if(!window.speechSynthesis){notice.textContent='Reading aloud is unavailable on this device.';return}
      const msg=new SpeechSynthesisUtterance(board.innerText.replaceAll('____','blank'));
      const token=revision;msg.lang='en-AU';reading=true;page.dataset.speaking='1';
      play.querySelector('span').textContent='Stop';play.setAttribute('aria-label','Stop narration');
      msg.onend=msg.onerror=()=>{if(token===revision)stop()};
      window.speechSynthesis.speak(msg);return;
    }
    if(!audio||!hints){notice.textContent='Reload to hear the lesson.';return;}
    const token=revision;
    reading=true;
    play.querySelector('span').textContent='Stop';
    play.setAttribute('aria-label','Stop narration');
    try{
      ctx??=new (window.AudioContext||window.webkitAudioContext)();
      await ctx.resume();
      for(const [id,part] of list){
        if(token!==revision)return;
        const bank=typeof id==='number'||(fish&&id===key)?readings:hints;
        const [file,from,len]=bank.tracks[fish&&id===key?bank.ids.fishHint:bank===readings?audio.clips[id]:hints.ids[id]];
        const url='assets/guide-voice/'+bank.files[file];
        if(!memory.has(url))memory.set(url,fetch(url).then(r=>{
          if(!r.ok)throw Error('Audio');return r.arrayBuffer();
        }).then(bytes=>ctx.decodeAudioData(bytes)).catch(e=>{memory.delete(url);throw e;}));
        const buffer=await memory.get(url);
        if(token!==revision)return;
        part?.classList.add('reading');
        source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
        await new Promise(resolve=>{source.onended=resolve;source.start(ctx.currentTime+.05,from/1000,len/1000);});
        if(token!==revision)return;
        part?.classList.remove('reading');source=null;
      }
      if(token===revision)stop();
    }catch{
      if(token===revision){stop();notice.textContent='Audio could not load. Tap Listen to retry.';}
    }
  }
  let currentStep=0;
  play.onclick=()=>{
    autoplay=!reading;
    if(reading){stop();return;}
    // When listening from the beginning, teach the clue as well as reading the text.
    if(currentStep===0&&!states[0].clue){
      states[0].clue=true;
      show(0,'listen');
    }else say(playlist);
  };
  const exploring = window.EnglishExplore && window.EnglishDiscoveries?.[y]?.[subject]?.[i];
  const combined=window.grammarLesson||window.spellingLesson||window.vocabularyLesson||window.readingLesson;
  if(window.vocabularyLesson||window.readingLesson)page.dataset.model=model;
  const steps=['Explore','Practice','Test'];
  const states=[{}, {}, {}];
  const shuffle=items=>{
    const values=[...items];
    for(let j=values.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[values[j],values[k]]=[values[k],values[j]];}
    return values;
  };
  const term=application?application[5]:model.slice(start,start+target.length);
  const alternatives=[[],shuffle(application?application.slice(1,3):choices),shuffle([term,other])];
  let account;
  async function restore(restart=false){
    account=await YearTests.open(y,'english','check.'+i,board,restart);
    if(!account)return;
    alternatives[2]=account.draw(()=>shuffle([term,other]));
    account.attach([[model,term,alternatives[2]]]);
    const answer=account.saved?.answers[0];
    if(answer!=null){
      const picked=alternatives[2][answer];
      states[2]={picked,missed:account.saved.score!==1,done:picked===term};
    }
  }
  const blank=model.slice(0,start)+'____'+model.slice(start+term.length);
  async function show(n,action='move'){
    if(n===2&&subject==='english'&&!account)await restore();
    if(combined && n===0)n=exploring?-1:1;
    currentStep=n;
    stop();notice.textContent='';board.replaceChildren();
    const selected=n<=0?0:exploring||!combined?n:n-1;
    [...get('.guide-pages').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)));
    if(exploring){
      window.EnglishExplore.sync(n<=0?'explore':steps[n].toLowerCase(),action!=='first');
      if(n===-1){
        window.EnglishExplore.show(board,y,subject,i,()=>show(combined?1:0),action!=='first',combined?'Start practice →':'Read the worked example →');
        return;
      }
    }
    const s=states[n],ok=s.done;
    const clue=n===0?s.clue:s.missed||ok;

    const track=get('.guide-track span');
    track.textContent=combined?steps[n]:steps[n]+' · '+(n+1)+' of 3';
    get('progress').value=n+1;
    const scene=make(board,'div','guide-scene');
    const copy=make(scene,'p','passage');
    if(application&&n){
      if(readingTask){
        const [art,text]=readingPair[n-1];
        scene.dataset.readingArt=art;
        copy.textContent=text;
      }else copy.textContent=wordTask?(n===1?'Use the clues in the new question.':'Try this one on your own.'):n===1?model:'Read the question and choose the best answer.';
    }else if(n===2&&!ok){
      copy.textContent=blank;
    }else{
      copy.append(model.slice(0,start));
      make(copy,'mark',clue?'marked':'',term);
      copy.append(model.slice(start+term.length));
    }
    playlist=n===2&&!ok?[]:[[0,copy]];
    const scaffold=()=>{
      const tip=make(board,'div','guide-tip',readingTask?'Read the passage again. Find the words that support one choice and check the other choice against them.':hint);
      if(n===0){
        const pair=make(board,'div','guide-pair');
        pair.append(scene,tip);
      }
      playlist.push([key,tip]);
    };
    if(n===0){
      if(clue)scaffold();
      const controls=make(board,'div','guide-actions');
      button(controls,clue?'Read again':'Show the clue',()=>{s.clue=!clue;show(0,'clue');},'clue-button');
      if(exploring)button(controls,'← Topic notes',()=>show(-1));
      button(controls,'Practice →',()=>show(1),'forward');
    }else{
      const ask=make(board,'h2','ask',application?application[n===1?0:4]:n===1?question:'Which words belong in the gap?');
      if(!ok)playlist.push([n===1?1:'recall',ask]);
      const options=make(board,'div','guide-options');
      const solution=n===1?(application?application[1]:answer):term;
      for(const choice of alternatives[n]){
        const b=button(options,choice,()=>{
          if(combined&&s.picked==null)window.saveLanguageResult?.(n===1?'practice':'test',Number(choice===solution),1);
          s.picked=choice;s.done=choice===solution;
          if(n===2)account?.save([alternatives[2].indexOf(choice)],0,choice===solution?Number(!s.missed):null);
          if(!s.done)s.missed=true;
          show(n,'answer');
        });
        b.disabled=!!ok;
        if(s.picked===choice)b.className=ok?'correct':'retry';
      }
      if(!application && !ok && !s.missed && (n===2||n===1&&i%2===1)){
        window.ResponseLab?.attach(options,null,solution,ask.textContent,subject,{
          values:alternatives[n],
          // Keep an unsubmitted entry only in this question's in-memory state.
          value:s.entry,change:value=>{s.entry=value;}
        });
      }
      const result=make(board,'div','guide-response');
      result.setAttribute('role','status');
      if(ok){
        if(subject==='reading')window.ResponseLab?.reading(result,readingTask?
          {text:readingPair[n-1][1],prompt:ask.textContent,answer:solution,tip:application[n===1?3:7]}:
          {text:model,prompt:question,answer,tip:explanation});
        const note=make(result,'div','guide-why',application?application[n===1?3:7]:n===1?explanation:'Well done. Now explain it in your own words.');
        playlist=n===1?[[2,note]]:[[0,copy],['well',note]];
      }else if(n===2 && s.missed){
        make(result,'div','guide-again',application?'Read the question again.':'Look at the gap and try again.');
      }else if(s.missed){
        make(result,'div','guide-again',n===1?'Use the clue and try again.':'Use the clue to fill the gap.');
        playlist=n===1?[['again',copy]]:[];
        scaffold();
      }
      const controls=make(board,'div','guide-actions');
      button(controls,'← Back',()=>show(n-1));
      if(n===1&&!ok)button(controls,'Help me',()=>{s.missed=true;show(n,'help');},'clue-button');
      else if(n===1)button(controls,'Test →',()=>show(2),'forward');
      else if(ok){
        button(controls,'Try again',async ()=>{
          states[2]={};
          if(account)await restore(true);else alternatives[2]=shuffle([term,other]);
          show(2);
        });
        const next=nav.lastElementChild;
        const link=make(controls,'a','forward','Next topic →');link.href=next.href;
      }
    }
    if(action!=='first'){
      if(action==='listen')play.focus({preventScroll:true});
      else if(action==='move')track.focus({preventScroll:true});
      else (get('.forward')||get('.guide-options button'))?.focus({preventScroll:true});
      if(get('article').getBoundingClientRect().top<0)get('article').scrollIntoView({block:'start'});
      if(action==='help'||autoplay)say(action==='clue'&&clue?playlist.slice(-1):playlist);
    }
  }
  if(exploring)button(get('.guide-pages'),'Explore',()=>show(-1),'ex-mode');
  steps.forEach((step,n)=>{if(n||!exploring&&!combined)button(get('.guide-pages'),step,()=>show(n))});
  const header=document.querySelector('#lesson header');
  const home=header.querySelector('a[href="index.html"]');
  home.textContent='Home';get('.crumb').prepend(home,' / ');
  const signIn=header.querySelector('a[href="sign-in.html"]');
  if(signIn)nav.append(signIn);
  const next=nav.querySelector('a[href*="early-topic"]');
  if(next)nav.append(next);
  header.remove();host.replaceWith(page);work.remove();
  show(exploring && (p.get('mode')==='explore'||!p.has('mode')) ? -1 : Math.max(0,['learn','practice','test'].indexOf(p.get('mode'))),'first');
  window.addEventListener('pagehide',stop);
  if(location.hash==='#activity')get('article').scrollIntoView();
})();

