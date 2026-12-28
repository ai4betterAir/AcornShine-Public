// Keys match the existing Explore notes and saved topic positions.
// Each item has its own context. The worked example is never the question stem.
// Practice: prompt | four choices | explanation. Test adds a scene and a heading.
const lessons = {
  light: [
    'With neither … nor, check the subject closest to the verb. Try reading that subject and verb together.',
    'Which noun comes straight after “nor”?',
    'Complete the sentence in the present tense. “Neither the guides nor the curator ____ a key to this cabinet.”|have|*has|having|have had|The nearer subject is the singular “curator”. Read it as “the curator has a key”.',
    'lighthouse|Night watch|Neither the harbour master nor the two pilots ____ the beacon every evening.|Which verb completes the present-tense statement?|inspects|is inspecting|has inspected|*inspect|The plural “two pilots” is closest to the verb, so use “inspect”.'
  ],
  '6-16': [
    'Find the main noun in the subject. A phrase beginning with “of” can put a different noun beside the verb.',
    'Set aside the words between the subject and the gap.',
    'Which verb fits? “The instructions on the back of each ticket ____ where to queue.”|explains|is explaining|*explain|has explained|The instructions explain. “On the back of each ticket” tells us where the instructions appear.',
    'medals|Presentation day|A collection of medals from three different clubs ____ on display every winter.|Which verb agrees with the complete subject?|*goes|go|have gone|are going|The subject is one collection. “Medals” and “clubs” are inside phrases describing it.'
  ],
  '6-17': [
    'A relative clause without commas can narrow a group. A clause set off by commas adds information about an already identified group.',
    'Decide whether the description applies to the whole group or selects part of it.',
    '“The musicians, who had rehearsed outdoors, moved inside.” What do the commas tell us about the musicians being discussed?|Only some had rehearsed outdoors.|They rehearsed after moving inside.|They were still rehearsing outside.|*All of them had rehearsed outdoors.|The commas make the rehearsal detail extra information about the entire group of musicians.',
    'tiles|A repair order|Some tiles are loose and the rest are firmly attached. The builder should lift the loose ones and leave the others alone.|Which instruction identifies exactly the tiles to lift?|Lift the tiles, which are loose.|*Lift the tiles that are loose.|Lift the tiles before they come loose.|Lift the tiles whether or not they are loose.|“That are loose” restricts the instruction to the loose tiles. Commas would suggest that all the tiles are loose.'
  ],
  '6-18': [
    'Use the past perfect to show that one event was already complete at another point in the past.',
    'Put the two events on a timeline. Which one was over first?',
    'Which sentence makes it clear that the film was already under way when we sat down?|*The film had begun when we sat down.|The film began as we sat down.|The film would begin after we sat down.|We sat down just before the film began.|“Had begun” places the start of the film before the moment we took our seats.',
    'platform|Lost property|By the time the guard found the scarf, its owner ____ the station and was halfway home.|Which option makes the earlier departure clear?|is leaving|will leave|*had left|has left|The owner left before the guard found the scarf. Both events are in the past.'
  ],
  '6-19': [
    'The subject immediately after an opening action phrase should be the person or thing doing that action.',
    'Ask who is doing the action before the comma.',
    'Which ending makes sense? “Peering through the microscope, ____”|a row of cells came into view.|*Anika noticed a row of cells.|the slide revealed a row of cells.|a row of cells could be seen.|Anika is the one peering. The other endings incorrectly give that action to the slide or the cells.',
    'bend|Along the trail|“Walking along the ridge, the valley came into view.”|Which revision clearly identifies the walkers and keeps the valley as the sight they saw?|Walking along the ridge, the valley appeared below us.|The valley, walking along the ridge, came into view.|Walking along the ridge, the view of the valley surprised us.|*Walking along the ridge, we saw the valley below.|Putting “we” after the opening phrase gives the action to the walkers.'
  ],
  '6-20': [
    'Check what each pronoun refers to. In a pair of names, try the sentence with the other name removed.',
    'Read the words after the preposition with just the pronoun.',
    'Which pair fits? “The director offered the two roles to Priya and ____, but only ____ could attend rehearsals.”|I … me|me … me|*me … I|I … I|Use “to me” after the preposition and “I could attend” for the subject of the second clause.',
    'trophy|After the final|Nora spoke to Grace after Grace won the cup. “You deserved it,” Nora said.|Which report clearly identifies both the speaker and the winner?|Grace told Nora that Nora deserved the cup.|Nora told Grace that Nora deserved the cup.|*Nora told Grace that Grace deserved the cup.|Grace told Nora that Grace deserved the cup.|Nora is speaking to Grace. “You” refers to Grace, so naming Grace prevents ambiguity.'
  ],
  '6-21': [
    'Parallel lists use matching grammatical forms. Here, “will” applies to three base verbs. In a different sentence, follow the pattern set by its first two items.',
    'Read just the first word of each activity. What form do the first two share?',
    'Complete the list. “The stage crew spent the morning testing microphones, moving props and ____.”|adjust the lights|the lights were adjusted|to adjust the lights|*adjusting the lights|“Testing”, “moving” and “adjusting” are all -ing forms. The lead-in “spent the morning” works with each activity.',
    'books|Library volunteers|The volunteers will either photograph the manuscripts or ____ before lunch.|Which phrase gives the two alternatives matching grammatical forms?|*index the letters|indexing the letters|the letters are indexed|to index the letters|“Will” applies to both alternatives. The base verbs “photograph” and “index” form a parallel pair.'
  ],
  '6-22': [
    'Direct speech records the exact words. A reported question uses statement word order inside a larger sentence.',
    'Try the order used in a statement after “asked where”.',
    'Choose the correct report of “Where did you put the compass?” addressed to Jai.|Lina asked Jai where had he put the compass.|*Lina asked Jai where he had put the compass.|Lina asked Jai where did he put the compass.|Lina asked Jai where he had put the compass?|The embedded question uses “he had put”. The whole sentence reports what Lina asked, so it ends with a full stop.',
    'gate|At the entrance|A visitor asks a direct question. The writer adds the reporting words “asked the visitor”.|Which version is punctuated correctly?|“Is this the entrance”, asked the visitor?|“Is this the entrance?” Asked the visitor.|“Is this the entrance,” asked the visitor?|*“Is this the entrance?” asked the visitor.|The question mark belongs inside the quotation marks. The reporting clause continues with lower-case “asked”.'
  ],
  '6-23': [
    'Two complete statements need a suitable boundary. A comma can join them when a coordinating conjunction follows it.',
    'See whether each side of the join could stand alone.',
    'Which sentence joins two complete statements correctly?|*The oven was hot, but the bread was still pale.|The oven was hot, the bread was still pale.|The oven was hot the bread was still pale.|Although the oven was hot. The bread was still pale.|“But” joins the two statements and signals a contrast. A comma by itself cannot do that job.',
    'tide|On the shore|The rock pool was shallow ____ the channel beside it was surprisingly deep.|Which single mark joins these related independent clauses in one sentence without adding a word?|A comma|*A semicolon|An apostrophe|A full stop|Both parts are complete clauses. A semicolon keeps them together in one sentence.'
  ],
  '6-24': [
    'Choose a conditional form that matches the time and whether the event is still possible or already missed.',
    'Decide whether yesterday’s opportunity is still open.',
    'We missed yesterday’s bus. Which sentence imagines a different past outcome?|If we hurry, we will catch it.|If we hurried, we would catch it tomorrow.|*If we had hurried, we would have caught it.|If we had hurried, we will catch it.|“Had hurried” imagines an earlier change. “Would have caught” gives its unrealised past result.',
    'sail|Tomorrow’s race|The weather is uncertain. If the sea ____ calm tomorrow, the race will go ahead.|Which form expresses a real future possibility?|will remain|*remains|had remained|would remain|Use the present tense in this if-clause. The main clause already places the result in the future.'
  ],
  '6-25': [
    'A modal verb can express a rule, permission or a degree of certainty. Check how much the speaker actually knows.',
    'The evidence leaves more than one explanation open.',
    'A wet footprint is the only clue. Which sentence allows for other explanations?|A visitor must have entered.|A visitor certainly entered.|A visitor cannot have entered.|*A visitor might have entered.|“Might have” presents one possible explanation without ruling out the others.',
    'helmet|Track briefing|The organiser allows riders to borrow a spare helmet, but riders can also bring their own. “You ____ borrow a helmet at the desk.”|Which word most clearly gives permission without imposing a duty?|*may|must|should|will|“May” grants permission. “Must” imposes a duty, “should” recommends an action and “will” predicts or directs it.'
  ],
  '6-26': [
    'When you change voice, keep the same person doing the action and preserve its time and stage of completion.',
    'Was the work still in progress at that moment?',
    '“The engineers were inspecting the tunnel.” Which rewrite preserves the meaning and tense?|The tunnel had been inspected by the engineers.|*The tunnel was being inspected by the engineers.|The tunnel is being inspected by the engineers.|The engineers were being inspected in the tunnel.|“Was being inspected” keeps the action in progress in the past. The engineers remain the people doing it.',
    'sail|Repairs at sea|The torn sail will have been repaired by the sailors before noon.|Which active version keeps the same deadline and tense?|The sailors repaired the torn sail before noon.|The sailors will be repairing the torn sail at noon.|*The sailors will have repaired the torn sail before noon.|The sailors had repaired the torn sail before noon.|The future perfect “will have repaired” preserves completion by a future deadline.'
  ],
  '6-27': [
    'An action can be expressed as a noun and then described, counted or used as the subject of a sentence.',
    'Look at the position after the possessive noun and before the main verb.',
    'Which form fits? “The referee’s ____ of the footage settled the dispute.”|examined|examine|*examination|carefully|“Examination” names the action. The whole noun group is the subject of “settled”.',
    'council|A public meeting|The committee rejected the plan. Its ____ surprised the residents.|Which noun refers directly to what the committee did?|objection|delay|permission|*rejection|The residents were surprised by the act of rejecting the plan. An objection alone would not necessarily mean the plan was rejected.'
  ],
  '6-28': [
    'Where you place “only” changes what it limits. Place it immediately before the words you want to single out.',
    'Is the restriction about the person, the object or the day?',
    'The shop lends tools on Saturdays and on no other day. Which wording makes the time restriction most explicit?|*The shop lends tools only on Saturdays.|Only the shop lends tools on Saturdays.|The shop lends only tools on Saturdays.|The shop lends tools on most Saturdays.|Placing “only” directly before “on Saturdays” limits the lending days.',
    'work|An editing task|Asha checked the captions. She left the headings and paragraphs unchecked.|Which sentence places the limiting word directly before the material she checked?|Only Asha checked the captions.|*Asha checked only the captions.|Asha only checked the captions.|Asha checked the captions only yesterday.|The restriction concerns the captions. Placing “only” immediately before that noun group makes the intended meaning explicit.'
  ],
  '6-29': [
    'A transition shows how a new idea relates to the last one. Look for a result, contrast, example or addition.',
    'Does the second statement follow the expectation created by the first?',
    '“The forecast promised clear skies. ____, rain began before we reached the car.” Which link highlights the unexpected turn?|For instance|Similarly|As a result|*Nevertheless|The rain goes against the expectation of clear skies. “Nevertheless” marks that contrast.',
    'hall|A change of venue|The organisers received twice as many bookings as expected. ____ they moved the concert to a larger hall.|Which opening presents the move as a direct result?|For example,|In contrast,|*As a result,|Meanwhile,|The extra bookings caused the change of venue. “Meanwhile” would only tell us about timing.'
  ],
  '6-30': [
    'For one shared possession, put the possessive ending on the last name. For separate possessions, mark each owner.',
    'How many owners are there, and how many things do they share?',
    'Ravi and Jo jointly own one canoe. Which phrase clearly expresses that shared ownership?|Ravi’s and Jo’s canoes|*Ravi and Jo’s canoe|Ravis and Jos canoe|Ravi’s and Jo canoe|A single possessive ending on the last name groups the owners together. The singular “canoe” confirms that they share one.',
    'whistle|Sports equipment|Three referees each left a whistle on the desk. The caretaker gathered all three.|Which phrase shows that the whistles belong to several referees?|*the referees’ whistles|the referee’s whistles|the referees whistle’s|the referee’s whistle|“Referees” is plural and ends in s. Its possessive apostrophe goes after that s.'
  ],
  '6-31': [
    'Remove repetition while keeping every fact, including quantities, conditions and uncertainty.',
    'Look for a word that repeats a meaning already present in the verb.',
    '“The two clubs may possibly merge together in June.” Which edit is concise and keeps the uncertainty and date?|The clubs will merge in June.|The two clubs may merge.|*The two clubs may merge in June.|The two clubs merged in June.|“May” already expresses possibility and “merge” means to join together. The edit keeps the number of clubs and the month.',
    'books|A borrowing notice|“At this point in time, each child is permitted to borrow a maximum of four books.”|Which shorter notice keeps the permission and the limit?|Each child must borrow four books now.|Each child may borrow at least four books now.|Each child may reserve four books now.|*Each child may now borrow up to four books.|“May” preserves permission. “Up to four” sets a ceiling without requiring anyone to borrow exactly four.'
  ],
  '6-0': [
    'A dependent clause can set up a reason, time or contrast. Check that a main clause completes the thought.',
    'Look for a subject and a complete verb outside the opening clause.',
    'Which option is a complete sentence?|While the audience waited for the curtain to rise.|Because the pianist had missed the last bus.|After the conductor raised her baton and smiled.|*When the lights dimmed, the audience fell silent.|“The audience fell silent” can stand alone. The opening clause tells us when that happened.',
    'flood|A change of route|Because water covered the causeway, ____.|Which addition completes the sentence after the opening clause?|while the driver waited|*the driver took a detour|despite the warning signs|before the river rose|“The driver took a detour” can stand alone. The opening clause now explains why the driver took that route.'
  ],
  '6-1': [
    'In a passive sentence the subject receives the action. A phrase beginning with “by” may identify the person who performed it.',
    'Find what was affected, then look for whoever carried out the action.',
    '“The mural was designed by Year 6 and painted by volunteers.” Who applied the paint?|*The volunteers|Year 6 alone|The mural|The sentence does not say.|Each passive verb has its own agent. The volunteers are named after “painted by”.',
    'rescue|A coastal search|A fishing boat spotted the stranded kayakers just after dawn.|Which passive version keeps the observer, the people seen and the time unchanged?|The fishing boat was spotted by the kayakers just after dawn.|The kayakers spotted a fishing boat just after dawn.|*The stranded kayakers were spotted by a fishing boat just after dawn.|The stranded kayakers had spotted a fishing boat before dawn.|The kayakers receive the action. The boat remains the observer and the time stays just after dawn.'
  ],
  '6-2': [
    'The verb agrees with the whole subject. Two separate subjects joined by “and” normally take a plural verb.',
    'Count the people doing the action. Ignore descriptions attached to their names.',
    'Choose the verb. “The leader of the expedition and her assistant ____ the route each morning.”|checks|*check|has checked|is checking|The leader and her assistant are two people. Together they take the plural form “check”.',
    'apples|Orchard records|Each of the crates beside the packing sheds ____ a different label.|Which verb completes this present-tense description?|carry|are carrying|have carried|*carries|“Each” considers one crate at a time. The plural words “crates” and “sheds” do not control the verb.'
  ],
  '6-3': [
    'Punctuation can introduce an explanation, connect statements or set off a detail that interrupts a sentence.',
    'Remove the inserted detail and read the words that remain.',
    'Which sentence correctly uses a pair of dashes to set off extra information?|My cousin — a keen rower trains — before school.|My cousin a keen — rower — trains before school.|*My cousin — a keen rower — trains before school.|My — cousin a keen rower — trains before school.|Removing the words between the dashes leaves “My cousin trains before school.” The whole description belongs inside the pair.',
    'trophy|Prize night|The judges considered three qualities ____ originality, accuracy and clarity.|Which mark conventionally introduces this list after a complete clause?|*A colon|An apostrophe|A question mark|A semicolon|The words before the gap are a complete statement. The list names the three qualities it announces.'
  ],
  '6-4': [
    'Keep a paragraph focused on one idea. Use repeated ideas or clear references to guide the reader from sentence to sentence.',
    'Find the sentence that leaves the paragraph’s main topic.',
    'A paragraph explains how penguins conserve heat. Which sentence belongs in a different paragraph?|Dense feathers trap a layer of air.|A layer of fat slows heat loss.|Huddling reduces exposure to cold winds.|*Some penguins travel hundreds of kilometres to find food.|The first three details explain how penguins stay warm. The last introduces a new topic, their search for food.',
    'hike|Trail maintenance|“Loose stones kept rolling onto the track. ____ stopped most of them from reaching the path.”|Which sentence should come between these two ideas if the blank is filled with “This barrier”?|The walkers arrived at dawn.|The track opened last summer.|*Rangers built a low retaining wall.|The stones were a pale grey.|“This barrier” needs a structure to refer back to. The retaining wall supplies that link.'
  ],
  '6-5': [
    'Match the scope of a claim to the evidence. A small sample supports a limited claim about what was observed.',
    'Check the size of the group and whether the writer can establish a cause.',
    'Nine of twelve students at one school preferred the later lunch break. Which statement can the survey support?|*Most of the students surveyed preferred the later break.|Every student at the school wanted a later break.|Later breaks improve learning in every class.|All Australian students prefer later breaks.|Nine is a majority of twelve. The survey tells us about those respondents and gives no evidence about learning outcomes.',
    'lab|Seed trial|In one trial, seven of ten soaked seeds sprouted. Five of ten dry seeds sprouted.|Which conclusion is justified by these results?|Soaking always makes seeds sprout.|*More soaked seeds sprouted in this trial.|Dry seeds cannot sprout.|Every future trial will produce the same difference.|Seven exceeds five. Limiting the statement to this trial avoids a prediction the data cannot establish.'
  ],
  '6-6': [
    'A nominalisation lets a writer refer back to an action as a thing. Check that the noun preserves the original event.',
    'Choose the noun that names what happened, rather than the person involved.',
    '“The ferry departed late. The delayed ____ disrupted the timetable.” Which noun carries the action into the next sentence?|destination|passenger|*departure|arrival|“Departure” names the act of leaving. An arrival would be a different event.',
    'council|Planning the crossing|“Residents objected to the route.” The next sentence must refer to their action using a noun.|Which sentence does that without changing their position?|The residents approved the route.|The objectors waited outside.|The route was objectionable.|*Their objection led to a review.|“Objection” names the action of objecting. “Objectors” names people, while “objectionable” describes the route.'
  ],
  '6-7': [
    'List items should perform the same grammatical job. Read the shared opening with each item separately to check the fit.',
    'Keep the same structure on both sides of “and”.',
    'Which revision balances the two parts after “both” and “and”?|The course involves both sketching and to paint.|*The course involves both sketching and painting.|The course involves both to sketch and painting.|The course involves both sketching and we paint.|“Sketching” and “painting” are matching activity names. Both fit directly after “involves”.',
    'work|An editor’s checklist|The editor asked us to shorten the title, to check the dates and ____.|Which ending repeats the grammatical pattern of the first two items exactly?|*to verify the sources|verifying the sources|the sources should be verified|verification of the sources|The first two items each begin with “to” and a base verb. “To verify” repeats that form.'
  ],
  '6-8': [
    'When two ideas are joined, the main clause typically carries the central assertion. A concession acknowledges a competing point.',
    'Put the difficulty in the background and the achievement in the main clause.',
    'A writer wants to emphasise that the team finished despite a setback. Which sentence gives the achievement the main clause?|Although the team finished, it lost a wheel.|The team lost a wheel before the finish.|The team finished because it lost a wheel.|*Although it lost a wheel, the team finished.|The loss is acknowledged in the dependent clause. “The team finished” makes the achievement the central statement.',
    'gate|An old entrance|Even though the hinges squeaked, the gate swung open easily.|Which idea does the writer put in the foreground?|The hinges had recently been replaced.|The gate was difficult to open.|*The gate opened easily.|The noise caused the gate to open.|The main clause states that the gate opened easily. The noise is a contrasting detail.'
  ],
  '6-9': [
    'Personification gives a non-human thing a human action or feeling. Consider what that choice suggests about the scene.',
    'Look for an action that would normally require a human mind or voice.',
    'Which sentence uses personification to make the storm sound threatening?|*Thunder growled a warning over the rooftops.|Thunder sounded above the houses.|The thunder was as loud as a drum.|A loud crash came from the sky.|Giving thunder the intention of issuing a warning makes it seem like a threatening presence. The drum comparison is a simile.',
    'platform|A station notice|A passenger notice must tell travellers about a delay clearly and formally.|Which sentence best suits the notice?|The train is taking its sweet time today.|*The 8.15 am service is delayed by ten minutes.|Our sleepy train has forgotten to wake up.|Guess what, the train is late again!|The service time and length of the delay are stated directly in a neutral register.'
  ],
  '6-10': [
    'An observation reports what someone recorded. An explanation or judgement goes beyond the observation and needs support.',
    'Could someone verify the statement by checking the instrument log alone?',
    'Which statement is a recorded observation about a greenhouse?|It was too hot for healthy plants.|The gardener forgot to open a window.|*The thermometer read 31°C at noon.|The seedlings would grow faster outside.|The temperature and time can be checked directly. The other statements involve a judgement, an assumed cause or a prediction.',
    'hall|The school exhibition|The organisers claim that more people visited on Saturday than on Friday.|Which evidence directly tests this claim?|A visitor called the exhibition fascinating.|The organisers printed 200 tickets.|Saturday’s display had more photographs.|*The entry log lists 86 visitors on Friday and 109 on Saturday.|The two counts measure the same thing on the two relevant days. Tickets printed do not show how many visitors entered.'
  ],
  '6-11': [
    'A precise instruction lets another person repeat an action. Include the relevant quantity, method or endpoint.',
    'Which instruction would give two people the same stopping point?',
    'Which instruction tells a baker exactly how long to mix the batter?|Mix until it seems right.|*Whisk the batter for 45 seconds.|Work the batter for a while.|Stir the batter quite quickly.|“Whisk” identifies the action, and the duration gives every reader the same stopping point.',
    'lab|A laboratory procedure|A student must transfer exactly 20 mL of water from a beaker to a flask.|Which instruction is precise enough to repeat the procedure?|*Use a pipette to transfer 20 mL of water from the beaker to the flask.|Use a pipette to move some water from the beaker to the flask.|Use a pipette to transfer 20 mL of water from the flask to the beaker.|Use a pipette to add 20 mL of water to each container.|The pipette instruction that starts at the beaker specifies the quantity, liquid and direction of transfer. Moving water from the flask to the beaker reverses the direction.'
  ],
  '6-12': [
    'Name the source of a claim and preserve its meaning. Quotation marks promise the exact words, while a paraphrase uses new wording.',
    'Check both who made the claim and how certain the source was.',
    'Dr Chen wrote, “The lake may recover within a decade.” Which report keeps both the source and the uncertainty?|The lake will recover within ten years.|Dr Chen proved the lake has recovered.|Dr Chen ruled out recovery within a decade.|*Dr Chen suggested that the lake could recover within ten years.|“Suggested” and “could” retain the uncertainty. A decade is ten years, and the report still names the source.',
    'books|A local history project|The archivist wrote, “Fewer than 300 books survived the flood.”|Which paraphrase accurately reports the source and the number?|The librarian reported that under 300 books survived.|*According to the archivist, under 300 books survived.|The archivist confirmed that exactly 300 books survived.|According to the archivist, over 300 books survived.|“Under 300” preserves the upper limit. A paraphrase may change the wording but must keep the source and the meaning.'
  ]
};

function exercise(line, testing){
  const parts=line.split('|');
  const [art,title,text]=testing?parts.splice(0,3):[];
  const [prompt,...fields]=parts;
  const tip=fields.pop();
  const options=fields.map(value=>value.replace(/^\*/,''));
  const answer=options[fields.findIndex(value=>value.startsWith('*'))];
  if(options.length!==4 || fields.filter(v=>v.startsWith('*')).length!==1 || new Set(options).size!==4 || !tip)
    throw Error('Invalid Selective grammar exercise');
  const task={prompt,options,answer,tip};
  return testing?{...task,art:'grammar/'+art,id:art,kind:'Grammar in context',title,text}:task;
}

export function selectivePractice(example){
  const [rule,clue,practice]=lessons[example.note];
  const model=example.note==='light'?'Neither the keeper nor [the sailors expect] a storm.':example.model;
  return {...example,...exercise(practice,false),rule,clue,model,text:model.replace(/[\[\]{}]/g,''),
    transfer:true,kind:'Worked example',title:example.note==='light'?'Agreement with neither … nor':example.title};
}

export function selectiveTest(note){
  return {...exercise(lessons[note][3],true),note};
}
