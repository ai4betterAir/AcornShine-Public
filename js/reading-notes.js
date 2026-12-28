import {lessonNotes} from './lesson-notes.js?v=rc1';

// The six skills follow the topic menu for each year. Two further demonstrations
// accompany the original illustrated model and its explanation.
const skills={
  K:[
    ['Sounds help us read a word. Point to the letters, make each sound and slide the sounds together. Sometimes two letters make one sound.',
      's · u · n','Say the three sounds slowly. Slide them together to read sun.',
      'sh · i · p','Sh makes one sound. Put it with i and p to read ship.'],
    ['A picture is a clue. Look at who is there and what they are doing. Read the words to check your idea.',
      'A boot splashes in a puddle.','The water jumps up. That helps us picture the word splashes.',
      'An empty nest sits on a branch.','We can see the nest. Empty tells us no birds are in it.'],
    ['A story has an order. Tell what happened first, what came next and how it ended.',
      'I put on my socks. Then I put on my shoes.','Socks came first. Then tells us the next step.',
      'The egg cracked. A chick came out.','The shell had to open before the chick could come out.'],
    ['A character is someone in a story. It might be a person or an animal. Look for who does something.',
      'A rabbit hid in the grass.','The rabbit is the character. The grass is the place.',
      'Max shared his lunch with Jo.','Max and Jo are both characters. Max did the sharing.'],
    ['A detail is a little piece of information. Listen for who, what, where or how many. Point to the word that tells you.',
      'Two frogs sit on a log.','Two tells how many frogs. On a log tells where they sit.',
      'A red kite flies high.','Red tells the colour. High tells us where the kite flies.'],
    ['Reading aloud helps a story sound like talking. Follow the words with your finger. Pause at a full stop and listen for a question.',
      'The bus is here. We can go.','Stop for a tiny breath after here. Start again at We.',
      'Is that my hat?','The question mark tells us to use an asking voice.']
  ],
  1:[
    ['Read a sentence at a time. Picture who is there, where they are and what changes when you read on.',
      'A cat sat on the mat. It jumped up.','It means the cat. First the cat sat, then it jumped.',
      'A bell rang. We lined up.','The sound came first. The children lined up when they heard it.'],
    ['The main idea is what most of a story is about. Notice what keeps coming up. Give the story a short title that fits the whole thing.',
      'Nia dug a hole. She put in a seed and watered it.','Planting a seed fits all three actions. Watering is one part.',
      'Ted put out a bowl. He fed the puppy and brushed its fur.','Caring for a puppy fits both jobs.'],
    ['Characters are the people or animals in a story. Their actions and words can tell us how they feel.',
      'Sal hid behind Dad when the dog barked.','Hiding gives us a clue that Sal might be afraid.',
      'The pup wagged its tail and raced to the gate.','Wagging and running suggest the pup is happy to see someone.'],
    ['Sequence means the order things happen. Look for words such as first, next and finally. Think about which action has to happen before another.',
      'We mixed the cake batter. Then we baked it.','Mixing comes before baking. Then marks the next step.',
      'I picked up the letter and opened it.','There is no first or next, but I had to pick up the letter to open it.'],
    ['Find information by looking for the kind of answer you need. Who asks for a person. Where asks for a place. How many asks for a number.',
      'Zara found three shells at the beach.','Zara tells who, three tells how many and the beach tells where.',
      'After lunch, Ben went to the library.','After lunch tells when. Library tells where.'],
    ['Read past a new word. Look for the part that shows what it means. Try an easier word and read the sentence again.',
      'My boots are snug. There is no room for thick socks.','There is no extra room, so snug means a close fit.',
      'The rain stopped. We stepped outside at last.','At last tells us the children had been waiting.']
  ],
  2:[
    ['Fluency is reading smoothly so the meaning is easy to hear. Group words that belong together. Pause at punctuation and change your voice for speech.',
      'At the gate, a little dog waited.','Read At the gate in one group. Pause briefly at the comma.',
      '“Wait!” shouted Mia.','The exclamation mark and shouted suggest a strong, urgent voice.'],
    ['The topic names the subject. The main idea tells what the writer wants you to understand about it. Test your idea against more than one detail.',
      'Bats sleep by day. Many hunt after dark.','Bats is the topic. Many bats are active at night is the main idea.',
      'We swept the floor and put the chairs away.','Getting the room tidy explains both actions.'],
    ['Sequence is the order of events. Find time words and retell the steps in order. A sentence may tell you about an earlier event.',
      'Before we left, Dad locked the door.','Locking happened first, even though left appears earlier in the sentence.',
      'We planted bulbs in May. Months later, flowers appeared.','Months later shows that a long time passed between events.'],
    ['Characters take part in events. The setting tells where and when those events happen. Look for details that explain how a place affects a character.',
      'As the sun set, Jo hurried along the bush track.','Jo is the character. The fading light helps explain the hurry.',
      'In the quiet library, Kai whispered.','The library is the setting. A whisper fits a place where people read.'],
    ['Literal meaning is information the text gives you directly. Read the question, find the matching sentence and check names, times and numbers.',
      'The pool opens at nine on Sunday.','The opening time is nine. Sunday tells us which day that time applies to.',
      'Twelve children came. Five brought hats.','Five brought hats. Twelve counts everyone, so it answers a different question.'],
    ['An inference is an idea you work out from clues. Join what you read to something you already know. Check that both clues fit.',
      'The path was wet and umbrellas dripped by the door.','Rain is likely because the path and the umbrellas are both wet.',
      'Luca peered into the empty tin and sighed.','He may be disappointed. The empty tin and the sigh support that idea.']
  ],
  3:[
    ['A main idea connects several details. Name the subject, then say what the writer shows about it. Leave out details that matter in just one sentence.',
      'The creek had fewer bottles, clearer water and more tadpoles.','The creek was recovering. Each detail supports that larger idea.',
      'Jo checked the tyres, filled a bottle and packed a map.','Preparing for a ride explains all three actions. Packing a map explains only one.'],
    ['An inference uses evidence to explain something the writer leaves unsaid. Point to two clues and finish “I think … because …”.',
      'Ravi checked the clock twice and kept his running shoes on.','He may need to leave soon. The clock and shoes both suggest he is ready to go.',
      'Mia folded her drawing and slipped it under a book as we came near.','She may want to keep it private. We cannot tell whether she dislikes it.'],
    ['Context is the information surrounding a word. Find an example, contrast or result nearby. Put a possible meaning back into the sentence.',
      'The lane was narrow. Two bikes could barely pass.','The space for the bikes shows that narrow means not wide.',
      'Unlike her noisy brothers, Liv was reserved and spoke only once.','The contrast and her silence suggest she was quiet around others.'],
    ['Text structure is the way ideas are arranged. Decide whether the writer orders events, compares things or explains a cause and its result.',
      'The pipe burst, so the garden flooded.','So connects the cause to the result. The broken pipe explains the flood.',
      'Both birds build nests, but one uses mud and the other uses sticks.','Both introduces a similarity. But signals a difference.'],
    ['Viewpoint is how someone sees an event. Ask who is describing it and which words reveal their feelings. Someone else might see it differently.',
      '“Only five minutes left!” groaned the swimmer.','Only and groaned suggest the swimmer wants more time.',
      '“Just five minutes to go,” the tired coach sighed with relief.','The same time feels short in a welcome way to the coach.'],
    ['A summary restates the most important ideas briefly in your own words. For a story keep the problem, the main action and the outcome.',
      'A kite caught in a tree. Sam fetched a long pole and freed it.','Sam rescued a stuck kite with a pole. The problem and solution both remain.',
      'Rain filled the tanks, soaked the lawns and watered the orchard.','Rain supplied water across the farm. One idea covers the list.']
  ],
  4:[
    ['Evidence is a detail that supports an answer. Find a short quotation or fact, then explain exactly how it supports your claim.',
      '“Her fingers shook as she unfolded the results.”','Shaking suggests nervousness. The timing connects the feeling to the results.',
      'The library stayed open later. Evening visits rose from 12 to 35.','The figures support increased evening use. They do not tell us which books were borrowed.'],
    ['Inference means joining details to reach a conclusion that is not stated directly. Weigh alternatives and choose the explanation with the strongest support.',
      'Rin checked the empty platform, then studied yesterday’s timetable.','She may have missed a changed service. The old timetable makes this more plausible.',
      'The gate was locked from inside and fresh footprints crossed the garden.','Someone has probably been there recently. The prints cannot tell us who.'],
    ['A word’s meaning depends on its job in the sentence. Check nearby actions and contrasts, then substitute a familiar word with the same effect.',
      'The audience was still as the curtain rose.','Still describes an audience that is motionless. The setting suggests attention.',
      'The audience was still clapping when the lights came on.','Here still means continuing. The action has lasted until the lights came on.'],
    ['Purpose is what a writer hopes readers will think, feel or do. Look for instructions, evidence, requests or storytelling techniques.',
      'Bring a bottle tomorrow and help us cut plastic waste.','The direct request invites readers to act. The reason makes it persuasive.',
      'A refill station filters water before it reaches the tap.','The sentence explains a process. Its main purpose is to inform.'],
    ['Text features guide the reader. Use headings to predict the subject, captions to interpret pictures and labels to check exactly what a diagram shows.',
      'Heading — Keeping cool in summer','The heading points us to advice about heat. It helps us find a relevant section quickly.',
      'Caption — The same creek six months after planting','The caption supplies a timescale. Without it, the reader could mistake the photographs for different places.'],
    ['A summary combines the central point and essential evidence. Read each paragraph for its job and remove repeated details or minor examples.',
      'Families donated tools, seeds and pots. A class garden opened in spring.','Community donations helped the class start a garden. The list becomes one supporting idea.',
      'The bridge closed after a storm. Repairs took a week and the bus returned on Monday.','The storm interrupted the bus route until the bridge was repaired. This preserves cause and outcome.']
  ],
  5:[
    ['Critical reading means examining what a writer claims and how well the evidence supports it. Identify who supplied the evidence, who was included and what remains uncertain.',
      'All ten garden club members wanted more garden beds.','The result supports a claim about the club. The rest of the school may have different priorities.',
      'Sales rose after the posters appeared. Prices also fell that week.','Either change could explain the rise. Timing alone cannot establish the cause.'],
    ['An inference should account for several details. Look for a gap between words and behaviour. Check whether a competing explanation fits the whole scene.',
      '“Perfect,” said Lee, staring at the snapped tent pole.','The mismatch suggests sarcasm. The broken equipment makes sincere delight unlikely.',
      'She kept the envelope but threw away the letter.','The envelope may matter for its address or stamp. There is too little evidence to choose between them.'],
    ['Figurative language asks us to read beyond the literal meaning. Identify what is being compared, then explain the quality or feeling the image adds.',
      'The crowd was a tide pressing towards the gate.','A tide suggests many people moving together with force. It makes the entrance feel crowded.',
      'The plan unravelled when the driver cancelled.','The image of loose threads suggests connected parts of the plan falling apart.'],
    ['An author’s technique is a deliberate choice that shapes a reader’s response. Name the choice, locate it and connect it to pace, mood or emphasis.',
      'No map. No signal. No daylight.','Repeated No and short fragments pile up dangers quickly, creating urgency.',
      'The branch tapped, scratched, then hammered against the roof.','The verbs build in intensity. The storm seems to grow more threatening.'],
    ['To compare texts, identify the common issue and use the same question for both. Contrast the evidence, audience and purpose before judging which is more useful.',
      'A council notice lists opening times. A visitor describes the long queues.','Both concern access. The notice helps plan arrival, while the account warns about waiting.',
      'A coach praises extra training. A player describes missed homework.','One emphasises performance and the other a cost. Both accounts can be accurate.'],
    ['A summary condenses one source. Synthesis brings information together to form a conclusion that uses more than one source.',
      'The survey favours shade. A map shows the lunch area has no trees.','The lunch area is a sensible place to investigate shade. The preference and the map support that conclusion together.',
      'The bus arrived earlier. Riders reported shorter waits but longer walks.','The change saved waiting time while shifting some effort to walking. A balanced account keeps both findings.']
  ],
  6:[
    ['Critical reading separates a claim from its evidence and assumptions. Check the sample, measures and missing viewpoints. Match the strength of your conclusion to the evidence.',
      'The trial class read more books after borrowing limits doubled.','The result supports a change in book numbers for one class. It does not measure understanding.',
      'A supplier calls the new surface “the safest choice” without naming a comparison.','The superlative demands comparative evidence. Ask what was measured and against which alternatives.'],
    ['Complex inference draws on several clues, sometimes across different paragraphs. Revisit early details after a later revelation and distinguish likely motives from proven facts.',
      'A judge praised every entry but quietly asked one entrant to stay behind.','The private request singles someone out. Praise alone does not establish whether a prize or a problem is coming.',
      'The narrator says the visit meant little, yet remembers the exact date and every word.','The detailed memory challenges the claim of indifference and suggests a more personal significance.'],
    ['Language analysis explains how particular words shape interpretation. Compare a phrase with a neutral alternative, then connect the difference to tone, viewpoint or purpose.',
      'The committee conceded that the plan was costly.','Conceded suggests reluctant acceptance. Said would report the same fact with less judgement.',
      'A thin ribbon of green survived between the towers.','Ribbon stresses how narrow the space is. Survived makes development sound like a threat.'],
    ['Text comparison requires a shared point of reference. Compare how sources frame the same issue through selection, omission, tone and intended audience.',
      'The report records ten jobs created. A diary describes the loss of a fishing spot.','The report measures economic benefit. The diary records personal loss. Each selects a different consequence.',
      'One headline says “fees frozen”. Another says “relief delayed”.','The first emphasises stability. The second assumes readers expected a reduction.'],
    ['Strong evidence is relevant, specific and sufficient for the claim. Explain the connection and acknowledge any limit on what the evidence can establish.',
      'Over three mornings the shaded seats were cooler by four degrees.','The measurements support a local morning difference. They cannot establish the difference in every season.',
      'A resident recalls heavy traffic. A counter records 800 vehicles a day.','The account describes experience. The count measures volume, but a comparison is needed to show a rise.'],
    ['Synthesis connects information across a text or several sources. Reconcile apparent disagreements by checking who, when and what each source measures.',
      'Annual rainfall rose, yet farmers recorded a drier planting season.','The statements cover different periods. Higher rainfall outside planting season could explain both.',
      'The timetable offers more services, but the access audit finds fewer accessible stops.','Availability and accessibility differ. The expanded service may still leave some travellers with fewer usable options.']
  ]
};

export function shortReadingNotes(ui,y,i,model,practice){
  const [,scene,,focus,,hint,why,tip]=window.EnglishDiscoveries[y].reading[i];
  const {title,links}=window.earlyTopicPage(y,'reading',i);
  const [intro,a,b,c,d]=skills[y][i];
  const topics=links.map(({title,href})=>({title,open:()=>{
    const url=new URL(href,location.href);
    url.searchParams.set('mode','explore');
    if(ui.params.get('exam')==='naplan')url.searchParams.set('exam','naplan');
    location.assign(url);
  }}));
  const examples=[[scene,why,focus],[a,b],[c,d]];
  if(y==='1'&&window.readingModels){
    const pages=window.readingModels;
    examples.push([pages.map(p=>p[0]).join(' '),pages.at(-1)[1].replace('Tap it to hear it.','')]);
  }
  const method=ui.params.get('exam')==='naplan'?hint+' Before choosing, find the exact words that support your answer. Check the other choices for a detail that contradicts the text.':hint;
  lessonNotes(ui,{subject:'Reading',title,intro,method,methodTitle:'What to look for',art:model.art,topics,active:i,practice,tip,examples});
}

const readingSkills={
  quick:['Finding the main point','A main idea covers the whole passage. A detail may be true but explain only one sentence.',
    'Name the subject. Ask what changes or what the writer wants you to notice about it. Check your answer against the beginning and the ending.',
    'Invent a heading that fits all the details. Explain why a narrower heading leaves something out.'],
  paired:['Comparing two texts','Two writers may describe the same subject for different audiences. Their facts can agree even if their conclusions differ.',
    'Read each text separately. Write one claim and one supporting detail for each. Compare the claims on the same issue, then check which author would agree with each choice.',
    'Write one sentence starting with “Both writers” and another starting with “Only the second writer”.'],
  inference:['Reading between the lines','An inference is a conclusion that follows from clues. A possible story is convincing only when the passage gives you reasons to believe it.',
    'Identify a behaviour, contrast or change in tone. Link it to a second detail. Test the strongest alternative explanation against both clues.',
    'Change one clue in a passage and explain how the most likely conclusion changes.'],
  purpose:['Purpose and audience','A writer may be explaining, persuading, entertaining or challenging a reader. The audience is the person or group the writer expects to reach.',
    'Notice who is addressed. Find invitations, requests, evidence or opinions. Ask what the writer wants that audience to do or think after reading.',
    'Rewrite a persuasive sentence as a neutral notice. Which words did you remove?'],
  poetry:['Interpreting poetry','Poetry uses images, sounds and line breaks to suggest ideas and feelings. The speaker is the voice you hear in the poem.',
    'Read aloud once for the sound. Then picture the literal scene. Find a repeated sound or image and explain the feeling it adds to that scene.',
    'Replace an image with a literal description. Read both versions aloud and compare the mood.'],
  sequence:['Following the order of events','Story order and time order can differ. A writer may tell you a result before explaining its cause.',
    'Mark time words and changes of tense. Work out what must already have happened for each action to make sense. Check the sequence against the last sentence.',
    'Retell one passage in time order. Explain why the writer might have revealed an event later.'],
  sentence:['Restoring a missing sentence','A missing sentence must connect what comes before it to what follows. A matching topic alone is insufficient.',
    'Read across the gap. Identify what pronouns refer to and whether the next idea adds a detail, gives a result or changes direction. Insert your choice and reread both joins.',
    'Explain why the next best sentence fails at one of the two joins.'],
  matching:['Matching claims to extracts','A match depends on the meaning of the whole claim. Extracts may share a keyword but disagree about its significance.',
    'Underline the action and any limit such as only, before or most. Restate each extract briefly. Check that every part of the claim is supported by the same extract.',
    'Choose two extracts that share a subject and explain the detail that separates their claims.']
};
export function examReadingNotes(ui,skill,oc,models,art,key,practice){
  const [title,intro,steps,tip]=readingSkills[skill];
  const method=steps+(oc?' Explain the clue in your own words.':' Check whether a competing choice changes the writer’s degree of certainty or quietly adds an assumption.');
  lessonNotes(ui,{subject:oc?'OC reading':'Selective reading',title,intro,method,methodTitle:'How to reason through the text',tip,art,key,practice,
    examples:models.map(({passage,question,steps,clue,choices})=>[passage+' '+question,choices[0]+' — '+steps[2],clue])});
}

// Guided texts are intentionally independent of the source, choices and marking
// receipts for the selected passage. Rotate these demonstrations within a level.
const demonstrations={
    "1":[
      [97,"The last hill","My cart is full. I push it up the hill. It rolls back. Nan puts her hands next to mine. Up we go!","Why is the hill hard for me?","The full cart rolls back when I push alone.","What helps the cart reach the top?","Nan adds her push. The word “we” shows that two people do it together."],
      [26,"One warm hand","I have one glove. My other hand is cold. I put it in Dad’s big pocket. Now we share a pocket.","What goes into the pocket?","My cold hand. The glove is already on the other hand.","How can Dad help without a spare glove?","His pocket has room for my hand too. “Share” tells us this."],
      [100,"The shy sock","One sock is on my foot. The other is on my hand. It has a mouth made of wool. It asks for a biscuit.","Which sock can “talk”?","The one on my hand has a wool mouth.","Is the sock really hungry?","I am playing with a puppet. My hand makes the sock move."],
      [103,"Two clean shoes","I wash one shoe. I wash its pair. I set them on the step. A splash! My little brother jumps in the mud.","How many shoes are on the step?","Two. A pair is two things that go together.","Why might I have to wash them again?","The splash comes from the mud. Some might land on the clean shoes."],
      [105,"Where is my bed?","My sheet is on the line. My quilt is on the line. My cat sits in the empty basket and purrs.","What is hanging up to dry?","The sheet and the quilt. Both lines end with “on the line”.","Who has found a new bed?","The cat. It settles in the basket and purrs."],
      [109,"One key","Mum plays a tune. I tap one key at the end. We bow. “Again!” calls Pop.","How much of the tune do I play?","One note. I tap just one key at the end.","Did Pop like our tune?","He wants to hear it again. That is a clue that he liked it."],
      [137,"Jam for two","I squash some berries. My sister stirs. We put a bit on each bun. One bun for her and one for me.","What do the children spread on their buns?","The berries they have squashed and stirred.","How do they share the food?","Each child gets a bun. “One” is said twice, once for each child."],
      [198,"A trip in the tub","My ship has a sail. I blow. It goes all the way to the soap. A wave from my hand brings it home.","What makes the ship move away?","My breath pushes the sail when I blow.","Is this a trip across the sea?","The tub and soap tell us this is a toy trip at bath time."]
    ],
    "2":[
      [108,"The moving spot","I drew a leaf with a red dot. When I looked back, the dot was at the top of the leaf. Then it spread two wings and flew off. I rubbed the dot out of my drawing.","What surprised the artist about the dot?","It changed places on the leaf. A mark on a leaf would stay still.","Why change the drawing at the end?","The wings show the dot was a visiting insect. The artist wants to draw just the leaf."],
      [113,"The quiet balloon","We tied a balloon to each chair for the party. One balloon went flat. A faint hiss came from a hole near its knot. Lou stuck a little patch there and blew it up again. This time it stayed round.","What was making the hiss?","Air was slipping through the hole near the knot.","How can we tell the patch worked?","The balloon kept its round shape after Lou filled it again."],
      [99,"A leaf for winter","Place a leaf under thin paper. Hold the paper still. With the side of a crayon, rub gently across the top. The lines of the leaf will appear. Write the date below the print.","Which part of the crayon touches the page?","Its side. The words before “rub” tell us how to hold it.","Why keep the paper still?","If the page slides, the lines underneath move out of place and the print may blur."],
      [125,"A little jingle","I heard a jingle behind the gate. “Bess!” I called. No bark came back. The wind blew and the jingle came again. There on the hook hung Bess’s old collar, its little bell swinging.","What did the narrator expect to find?","A dog. Calling Bess and waiting for a bark are the clues.","Which two things made the mystery sound?","Wind moved the collar and the bell rang. That explains the jingle without a bark."],
      [120,"Lights on the path","At the first lantern, turn left. At the second, cross the little bridge. The third hangs above our gate. If you reach the pond, you have gone too far. See you at supper!","Which lantern marks the house?","The third hangs above the gate. The first two show the way.","Why does the note mention the pond?","It warns visitors when to turn back. The pond is past the house."],
      [106,"A bouncing beat","One bounce, two bounces, three on the floor. One clap, two claps, then bounce some more. The ball has no drum and I have no band. We still make music with rubber and hand.","What stands in for a drum?","The ball hits the floor and makes a beat.","How do the words help you hear that beat?","The counting starts twice. Read it aloud and clap on the numbers."],
      [13,"A pocket full of peas","I tucked a paper bag of peas in my pocket. On the walk home, a pea bounced off my shoe. I looked back at a dotted green line all the way to the corner.","What made the line along the path?","The green dots are peas. One has just landed on a shoe.","What should the walker check first?","Look for a hole in the bag or pocket. The trail suggests the peas keep falling out."],
      [40,"Which lid fits?","We put three jar lids in a row. The widest slipped right over the jar. The smallest sat on top and would not turn. The last one twisted into place. We marked it with a star.","Which lid was too large?","The widest one slipped over the jar instead of gripping it.","What is the star for?","It marks the one that fits so the children can pick it quickly next time."]
    ],
    "3":[
      [116,"The whistle code","At the model railway, one whistle meant stop and two meant go. Just before the tunnel the driver gave one blast. The little train came to rest. A boy reached down, lifted a toy cow from the track and grinned. Two short notes followed.","What stopped the journey near the tunnel?","A toy cow blocked the track. The driver used the stop signal before the boy removed it.","What will happen after the last two notes?","The train will set off. The opening gives us the code for reading the ending."],
      [127,"Behind the glass","At first, the aquarium tank seemed empty. The guide asked us to count the leaves. As I counted, one leaf turned to face me. It had fins. Soon I saw six more “leaves” swimming slowly against the current.","Why did the guide suggest counting leaves?","It made visitors look closely enough to spot fish that blended into their surroundings.","What do the marks around “leaves” tell us?","The narrator now knows the shapes are fish. Fins and swimming support this change."],
      [92,"The patchwork map","Each family sent a square of cloth from a place they had lived. We stitched the squares together. Nobody had planned the colours, yet a river of blue ran from corner to corner. Mum called it a map you could sleep under.","What was accidental about the river?","No one planned the colours. The blue squares happened to form a line.","Why does Mum use the word map?","The quilt joins pieces from different places. It tells a story about where people lived."],
      [221,"Return to sender","Write your own address on the back of the envelope. On the front, write the address of the person receiving your letter. Keep both addresses clear. If the letter cannot be delivered, the address on the back gives it a way home.","Whose address goes on the front?","The person receiving the letter. The second instruction gives that position.","What does “a way home” mean for a letter?","It can be returned to the sender using the address on the back."],
      [74,"Lights at noon","Every afternoon the bike shed was dark, even at noon on cloudy days. We tried painting the walls white. It helped a little. Then we cleaned the dusty roof panels. By lunchtime we could read the tiny numbers on every bike lock.","Which change made the bigger difference?","Cleaning the roof panels. Painting helped only a little, but after cleaning even small numbers were clear.","Why mention the bike locks?","The numbers show how much easier it became to see. They give a practical example of the improvement."],
      [153,"A letter in folds","My letter curls into a hill. I press the crease and hold it still. A flap, a wing, a pointed nose. Out of my hand my message goes.","What has the speaker made from the letter?","A paper plane. The folds create a wing and a nose before the message flies.","Which words make the last line sound like an ending?","“Nose” and “goes” rhyme. The last sound answers the line before it as the plane leaves."]
    ],
    "4":[
      [82,"The missing voice","During rehearsal, the announcer spoke clearly through the studio window. On the recording, we heard only the rustle of paper and a very loud sneeze. Arun looked down. A microphone lay on the desk beside his script. The one in the booth was unplugged.","Why could the group hear paper but no announcement on the recording?","The live microphone was by the script, away from the announcer. The booth microphone was unplugged.","What makes the sneeze a useful clue?","Its volume shows that some sound was being recorded. The problem was where the sound came from."],
      [121,"Open in fifty years","Most children chose shiny things for the time capsule. I chose the canteen menu, complete with a greasy thumbprint. “They’ll want to know what won the cup,” said Jack. “Maybe,” I said. “But who will remember the price of a cheese roll?”","What kind of information does the narrator want to save?","Ordinary details that people might forget. A food price is one such detail.","How does Jack’s suggestion help explain the narrator’s choice?","A cup winner is the kind of event people record. Comparing it with lunch prices makes the unusual choice clearer."],
      [126,"A fair race for ice?","We tested two containers. A small ice cube melted in a metal cup before a large cube melted in a plastic cup. Our headline read “Plastic wins!” Underneath, our teacher wrote just four words. “Try matching the cubes.”","Why might the headline be premature?","Both the material and the amount of ice changed. Either could affect the result.","What does the teacher want the group to do?","Repeat the comparison using equal cubes. That removes one competing explanation."],
      [117,"A missing corner","On the map a dotted path ran straight to a torn edge. A key in the opposite corner showed that dots meant walking tracks and a triangle meant a lookout. Beyond the tear, on a loose scrap, we found a triangle and the end of a dotted line.","Which feature lets us interpret the triangle?","The map key explains that it stands for a lookout.","How could we check whether the scrap belongs there?","Match the torn edges and the line of dots. Both features should fit if the pieces belong together."],
      [115,"Let the night stay dark","We have floodlights at the entrance to the rescue centre. Must the whole yard shine too? New arrivals need a quiet, dim place to rest. A light beside each latch would help carers find the gates without lighting up every enclosure.","What change is the writer asking for?","Place lights at the latches so carers can see the gates while the yard stays dim.","Why mention the carers’ needs?","It addresses a possible objection about finding the gates and shows how the proposal could work."],
      [123,"Through the blind","A ladder of light lies on the floor. Each silver rung reaches the door. I pull one cord. The ladder flies, and one white square takes up its size.","What probably forms the rungs?","Light passing through strips of the blind makes parallel lines on the floor.","Why does the ladder disappear when the cord moves?","Raising the blind removes the gaps that divided the light. The square is the whole patch of light."]
    ],
    "5":[
      [157,"Six words from home","The museum label describes a telegram as “an economical means of communication”. Below it, a slip reads, “Arrived safely. Garden survived. Miss you.” The guide counted the words, explained that the sender paid by the word and then fell silent. Nobody asked the price of the last two.","Why might the writer draw attention to “Miss you”?","The sender spent money on a feeling as well as practical news. Those two words reveal what mattered.","How do the label and the slip work together?","The label explains the system. The personal message shows how someone used a small word budget."],
      [79,"After the mill closed","The mill’s final whistle sounded on a Friday. By Monday the paper had printed the number of jobs lost, the date of the auction and a photograph of the locked gate. My grandfather cut out the photograph. In the margin he wrote the names of everyone who had walked through that gate with him.","What does the handwritten list add to the newspaper’s report?","The report counts jobs. The names turn that number into people who worked together.","Why might the gate matter more to Grandfather than the auction date?","He connects it with a daily routine shared with friends. His choice to label the photograph supports that reading."],
      [213,"The hottest seat","A class measured the temperature of one metal seat at midday and one timber seat at four o’clock. The metal surface was eleven degrees warmer. “Timber keeps you cool,” announced the poster, in letters large enough to read from the other end of the oval.","What important comparison is missing?","The seats were tested at different times. Readings taken together under similar conditions would be more useful.","How does the final detail affect the tone?","The huge letters suggest great confidence. That confidence seems excessive once we notice the weakness in the test."],
      [118,"The second log","The ship’s log records a calm crossing, with every instrument working and no delay. My notebook for the same afternoon contains a single crooked line. I had meant to draw the horizon. Each time the deck shifted, my pencil climbed another hill.","Why can the two accounts disagree in feeling while both remain accurate?","An uneventful trip for a ship can still feel unsteady to a person drawing on deck.","What is the effect of “climbed another hill”?","The pencil’s rising line makes the movement visible. The supposed horizon should have been level."],
      [72,"Paper wings","We pinned our paper moths to the black curtain. In daylight the cuts looked clumsy. When the stage lamps came on, the curtain vanished into darkness and a hundred pale wings hovered over the orchestra. I stopped looking for the pair I had made.","Why does the narrator stop searching for one particular moth?","The display becomes a single impressive sight. The change from individual cuts to a hundred wings signals the shift.","What does “hovered” suggest about the display?","The moths seem to float even though the first sentence says they are pinned in place."],
      [76,"A crossing in numbers","In its first month the footbridge recorded 900 crossings. A campaign flyer claimed that 900 residents had chosen to walk to work. The counter, fixed to the rail, clicks whenever anyone passes in either direction. I know because I cross twice each day to feed my aunt’s cat.","Which parts of the flyer’s claim go beyond the count?","The counter cannot identify different people, where they live or why they cross.","What role does the last sentence play?","One person makes repeated crossings for an errand. That single case challenges both the total of residents and the assumed purpose."]
    ],
    "6":[
      [214,"The correction","On Tuesday the front page announced that the town orchestra had doubled its audience. On Wednesday a correction appeared below the chess results. The number of tickets issued had doubled. Half had gone free to local schools and the hall had no way of counting unused tickets. The conductor pinned both articles to the noticeboard at exactly the same height.","What claim survives the correction?","Twice as many tickets were issued. Attendance is uncertain because unused tickets were never counted.","How can the conductor’s display be read as a comment on the newspaper?","Equal placement gives the correction as much prominence as the headline. The paper had given it much less."],
      [138,"The estate agent’s photograph","In the photograph, the cottage stood alone among the gums. To achieve this remarkable solitude, the photographer had balanced on a bin beside the service station, angled the lens between two power poles and waited for the afternoon freight train to pass. My aunt bought the cottage anyway. She had always wanted to live near a station.","What creates the irony in “remarkable solitude”?","The effort needed to exclude signs of activity reveals how busy the surroundings actually are.","Why is “anyway” worth noticing on a second reading?","It sets up the noise as a disadvantage. The last sentence suggests that nearby transport might appeal to this buyer."],
      [85,"Whose bowl?","The display card read “Domestic vessel, maker unknown”. A visitor recognised the small blue cross beneath the rim. In her family, she explained, no two children had the same mark on their porridge bowls. The curator added a recording of her account beside the case. The card remained unchanged.","What might the visitor’s account establish about the bowl?","The cross may have identified its user. A family memory offers a possible explanation, though it cannot identify the maker.","Why might a careful curator keep both versions?","The recording preserves a personal interpretation while the label reports what is established about manufacture."],
      [122,"The keeper’s refrain","Each evening in the first three stanzas, the keeper climbs the spiral stair and says, “Someone must watch the water.” In the final stanza an automatic lamp turns above an empty chair. The line returns, this time with a question mark. “Someone must watch the water?”","How does a single mark change the repeated line?","What sounded like a duty that needed no defence becomes a question about the need for a human watcher.","Why put an empty chair beside the working lamp?","The lamp shows a task continuing. The chair draws attention to the person who has disappeared from the routine."],
      [130,"Two reports on waste","The principal praised a reduction in landfill collections from four a month to two. The caretaker reported that the replacement bins held twice as much and were generally collected full. Both reports appeared beneath the headline “School halves its waste”. The previous bins were usually full too.","What calculation challenges the headline?","Four old bins and two double-sized bins hold the same volume. Collection frequency alone is misleading.","What extra evidence would strengthen a claim about waste reduction?","Weights over equivalent periods would allow a more direct comparison. Similar volumes can contain different masses."],
      [89,"An unexpected review","“At last,” wrote the critic, “a production in which every line could be heard.” The director framed the sentence. The actor who played the lead kept the rest of the review folded in his pocket. It continued, “This left the dialogue with nowhere to hide.”","How does the second sentence of the review change the first?","Clarity is praised, but it exposes flaws in the dialogue. The apparent compliment becomes a criticism of the writing.","What do the two ways of keeping the review suggest?","The director displays the flattering fragment. The actor privately preserves its uncomfortable context. Their reasons remain open."]
    ],
    "n3":[
      [119,"The slow clock","On Monday the tower clock was five minutes slow. On Tuesday it was ten minutes slow. “We have plenty of time,” said Jay on Wednesday as we passed it. I checked my watch and began to run.","Why is the narrator unwilling to trust the tower clock?","It has fallen further behind each day. The watch offers another way to check.","Can we be certain how slow the tower clock was on Wednesday?","No. A pattern gives us a prediction, but Wednesday’s reading is missing."],
      [87,"A second chance for fruit","At our stall, apples with marks go in the blue crate. We cut out the bruises and use the rest in pies. Last week the crate was empty before the first pie came out of the oven.","What makes an apple suitable for the blue crate?","Marks or bruises put it in that group. The rest can still be used.","Why call this a second chance?","Fruit that might have been thrown away becomes part of a pie instead."],
      [90,"The chalk line","Mina came last in the race. As soon as she crossed the line, she searched for her coach. He held up a card. She read it twice, then punched the air. She had beaten her old time by six seconds.","What explains Mina’s delight at finishing last?","She was comparing her time with her own earlier result. Six seconds faster was a success for her.","Why save the time difference for the end?","It explains a surprising reaction and asks us to rethink what winning can mean."],
      [44,"A notice in the hall","Costume collection moves to the music room this Friday only. Collect your bag before rehearsal. Helpers will take any bags left over to the office at four. Next week the usual hall desk will reopen.","Where should a late visitor look after four on Friday?","The office. Helpers will have moved the remaining bags there.","Which word prevents a mistake next week?","“Only” limits the change to one Friday. The last sentence confirms the return to the hall."]
    ],
    "n5":[
      [158,"A welcome delay?","The headline announced that a new shelter had made waiting for the bus more pleasant. The article quoted three passengers interviewed under the shelter on a rainy Tuesday. Across the road, passengers bound for the city stood under a shop awning. Their stop was due for an upgrade next year.","Whose experience is missing from the headline’s evidence?","Passengers travelling towards the city still wait without a shelter at their stop. Nobody quotes them.","Why does the writer move the scene across the road?","It reveals a different experience nearby and limits how broadly the headline can be applied."],
      [142,"The final tray","Every evening the baker counted the loaves that remained. On the first evening of the new recipe there were none. “A triumph,” said my uncle. The baker turned to the apprentice. “How many did we put out?”","What assumption lies behind the uncle’s verdict?","He treats selling out as evidence that customers liked the recipe, without checking the quantity offered.","Why end with the baker’s question?","It invites readers to consider a smaller batch as another explanation. We still lack a comparison with usual sales."],
      [55,"Two paths","The sign calls the ridge walk “a brief climb followed by rewarding views”. My diary describes “a mountain of steps followed by a merciful bench”. The guidebook gives the distance as nine hundred metres. On the way down, I counted every step.","Which words best reveal the diarist’s attitude to the climb?","“Mountain” exaggerates the number of steps and “merciful” suggests relief at being able to rest.","Does the distance settle which description is fairer?","Distance alone leaves out steepness and the walker’s experience. A short walk can still feel demanding."],
      [202,"The old curtain","When the theatre reopened, the seats were new, the paint was fresh and the lights were silent. Then the curtain rose with its familiar cough. All around me people smiled. For the first time that evening the building sounded like home.","Why might the audience welcome a fault in the curtain?","The old noise is familiar in a changed building. The smiles suggest recognition and affection.","How does the word “cough” shape the description?","It gives the theatre a human sound, like a familiar person clearing their throat before speaking."]
    ]
  };
export function passageNotes(ui,{key,practice,topics,active,year,naplan,library}){
  const {block,listen}=ui;
  const group=demonstrations[(naplan?'n':'')+year];
  const [art,title,text,q1,a1,q2,a2]=group[(active+(library?3:0))%group.length];
  const passage=block('section','rc-passage'),copy=block('div','rs-text',text),head=block('div','rs-row');
  copy.tabIndex=0;
  head.append(block('h3','','Worked passage'),listen(copy,'Listen to passage'));
  passage.append(head,copy);
  const young=+year<=2;
  const intro=young?'Read this story with me. Find the words that help us answer each question.':
    'Read the example, predict an answer and compare your evidence with the explanation.';
  const method=naplan?'Before looking at the choices, explain the answer in your own words. Watch for a choice that copies a word from the passage but changes its meaning.':
    young?'Tell the story in order. Point to one clue. Say what it tells you.':
    +year<5?'Find the line that best answers the question. Read the lines around it to see how the details fit together.':
    'Separate what the writer states from what the details suggest. Test your interpretation against another line and consider what remains uncertain.';
  const tip='Next, read “'+topics[active].title+'” in Practice. '+(young?'Find a clue in the new story.':'Use the new passage to support each answer.');
  lessonNotes(ui,{subject:naplan?'NAPLAN reading':'Reading',title,art,key,
    methodTitle:'Reading strategy',intro,method,tip,topics,active,practice,examples:[[q1,a1],[q2,a2]],passage});
}

export function jettyNotes(ui,practice){
  lessonNotes(ui,{subject:'OC reading',title:'Inferring from a scene',art:95,practice,
    intro:'A writer can show the weather without naming it. An inference links what people or objects do to a likely explanation.',
    methodTitle:'Weigh the clues',method:'Look for movement and reactions. Ask what could cause them and decide which detail has the fewest other explanations.',
    examples:[
      ['A scarf streamed behind a walker.','The moving fabric suggests a breeze. The walker’s speed could also contribute.','streamed'],
      ['The flags snapped and dry leaves raced across the road.','Two independent details support the same conclusion about strong wind.','snapped'],
      ['A walker stepped onto a pier.','This gives the location. The same action could occur in any weather.','pier']
    ],tip:'Read the jetty scene below. Separate clues about the location from clues about the conditions.'});
}
