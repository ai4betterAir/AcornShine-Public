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
      'The cup was tiny. It fit in my doll’s hand.','A doll’s hand is small, so tiny means very small.',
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
    examples:models.map(({passage,steps,clue,choices})=>[passage,choices[0]+' — '+steps[2],clue])});
}

export function passageNotes(ui,{row,questions,practice,topics,active,year,naplan,library}){
  const {block,listen}=ui;
  const passage=block('section','rc-passage'),copy=block('div','rs-text'),head=block('div','rs-row');
  if(row.rich)window.renderYear6Text(copy,row.text);
  else copy.textContent=row.text;
  copy.tabIndex=0;
  head.append(block('h3','','Read the passage'),listen(copy,'Listen to passage'));
  passage.append(head,copy);
  const young=+year<=2;
  const intro=row.tip||(young?'Read about the main character and the events in the story. Notice which details belong together.':'Find the main idea and check how the details support it.');
  const method=naplan?'Read the question before looking at the options. Locate the relevant line, predict an answer and check which choice keeps the same meaning. Watch for an option that repeats a word but changes the claim.':
    young?'Read one part at a time. Ask who is there, what they do and what happens next. Point to a word or action that helps you explain your answer.':
    +year<5?'Look for the subject, a change and its result. Find the line that answers the question and explain how it connects to what happens next.':
    'Identify the main claim or turning point. Compare the writer’s opening with the ending. For each interpretation, locate supporting words and check whether another detail limits it.';
  const chosen=library?[0,1,questions.length-1]:[0,Math.floor(questions.length/2),questions.length-1];
  const examples=chosen.map(index=>{
    const q=questions[index];
    const explanation=!library&&index===questions.length-1?reasoning[year]?.[active]:null;
    if(q.markId)return [q.prompt,'Locate the relevant sentence and explain your choice using words from the text.'];return [q.prompt,q.answer+' — '+(explanation||q.tip)];

  });
  if(library&&!questions[0].markId){
    const lines=row.text.split(/(?<=[.!?])\s+/);
    examples[0][1]=questions[0].answer+' — '+(questions[0].tip)+' Read the opening again. “'+lines[0]+'” Now compare what changes by the end.';
    const detail=questions[1];
    const evidence=lines.find(line=>line.toLowerCase().includes(detail.answer.toLowerCase().replace(/[.!?]$/,'')));
    if(evidence)examples[1][1]=detail.answer+' — The matching sentence is “'+evidence+'”';
  }
  const tip=young?'Tell the story in three sentences. Say what happened first, next and last.':
    'Cover the examples. Explain the main point in one sentence and find two details in the passage that support it.';
  lessonNotes(ui,{subject:naplan?'NAPLAN reading':'Reading',title:row.title,art:row.art,key:row.key,
    methodTitle:'Reading strategy',intro,method,tip,topics,active,practice,examples,passage});
}

// These passages originally ended with a short prompt to reread. Show how
// the reader can connect the evidence to the conclusion.
const reasoning={
  1:[
    'Drinking nectar and carrying pollen are both jobs the bee does as it visits flowers.',
    'The first sentence puts Mia at school. The lunchbox tells us what she has, while “at school” tells us where.',
    'Leo laughs when the wind pushes him. His reaction suggests he enjoys the windy day.',
    'Noor says the cake tastes delicious. The sweet smell comes earlier and describes a different sense.',
    'First the snail sits on a leaf. Follow the word crawl to find where it goes next.',
    'Ali sees a puddle near the gate. In the next sentence “it” stands for the puddle he walks around.',
    'The umbrella, the walk to the shop and the rainbow all belong to the same outing.',
    'Sam claps just after his tower stands straight. His reaction tells us how he feels about fixing it.',
    'The seed needs to be in the cup before Lina can water it or see the shoot.'
  ],
  2:[
    'Follow the action words at the end. Ethan smiles, packs the book and leaves. The last action happens after the book is safe.',
    'Pots, shoots and the move to a sunny window are all stages in growing the same plants.',
    'Mrs Chen smiles and Aria feels proud. These two reactions show how much a small act can mean.',
    'Look at the name just before whispered. That is the person telling us what she enjoyed.',
    'Ella handed in the glove. That made it possible for the teacher to return it to Max.',
    'The same starting line makes the distance comparison fairer. The final measurement tells us what is being compared.',
    'Priya warns her brother to walk carefully. This protects the visitor even though she could easily have ignored it.',
    'The actions must be done in order. The word Finally introduces the last step, a feature of instructions.'
  ],
  3:[
    'Separating recyclables shows care during the cleanup. Promising to return shows that care will continue.',
    'The writer explains how pollination helps plants make seeds and fruit. The link to food production explains why this matters.',
    'The passes created the chance to score. A single player took the shot, but several players helped make it possible.',
    'Sienna compares a map from the past with one from today. Differences between the two maps reveal changes over time.',
    'Plant height was measured after three weeks. That supports a comparison of these beds, without proving what every plant needs.',
    'One person leaves seeds and another chooses some to grow. Both actions are part of sharing a community resource.'
  ],
  4:[
    'Contrast the dry, vacant block at the start with the cooler site visited by birds at the end. The planting links those two scenes.',
    'The display was simple, yet the conclusion matched careful measurements. That contrast shows what made the investigation convincing.',
    'Follow the water level through the passage. The writer uses the changing seasons to organise the information.',
    'He recognises his improvement before he hears the result. His use of research gives evidence of progress independent of winning.',
    'Temperature readings give the proposal a factual basis. Acknowledging the time needed for trees to grow also makes the proposal realistic.'
  ],
  5:[
    'The group measured the problem before changing lunch habits. Comparing the waste afterwards gave them a way to judge the effect.',
    'Accepting a later arrival in exchange for a safer track shows that the leader put safety before speed.',
    'The ending connects benefits for people with benefits for ecosystems. A summary limited to one group would miss half the conclusion.',
    'The presentation improves after the work is divided more clearly. The group also sees why shared responsibilities matter for fairness.',
    'Water use fell, but attendance also changed. More observations are needed to separate the effects of the two changes.',
    'Separate activities allowed different needs to be met at once. This explains why a single rule would have suited fewer pupils.',
    'Small fish appeared at several sites, yet recovery depends on water conditions. The word yet limits what that encouraging observation proves.',
    'The measurements could reflect differences besides shade. More comparable sites would help the school test its explanation before planting.'
  ],
  6:[
    'The final qualification about species, soil, water and maintenance limits the earlier claims. A complete conclusion keeps the benefits and their conditions.',
    'Different watering schedules offer a second explanation for growth. Repeating the experiment with watering held constant tests the original claim more fairly.',
    'The conclusion weighs age, task value and workload. This conditional judgement makes sense because the writer has considered competing views.',
    'The margin was under a second. A practised changeover could matter as much as running speed when the finish is that close.',
    'The council distinguishes total savings from efficiency. To establish the stronger claim, the comparison must account for differences between installations.',
    'Busy centres and quieter neighbourhoods have different needs. The final call for consultation follows from that contrast.',
    'A diary preserves one person’s perspective. Checking independent accounts can show whether the experience was typical or exceptional.'
  ]
};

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
