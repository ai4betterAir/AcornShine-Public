import {selectivePractice,selectiveTest} from './selective-grammar.js?v=sg1';

// One visual model per course topic, in the same order as DATA.grammar.
// The marked phrase is highlighted during instruction. Tests use plain text.
const examples = {
  1: [
    'pup|[The] puppy runs.|Which word starts with a capital letter?|runs/*The/puppy|The first word of a sentence begins with a capital letter.',
    'hat|I have a straw hat[.]|Which mark ends this telling sentence?|?/*./!|A statement usually ends with a full stop.',
    'kite|The [kite] flies high.|Which word names a thing?|flies/*kite/high|A noun names a person, place or thing.',
    'jump|Mia [jumps] over the puddle.|Which word tells us what Mia does?|Mia/*jumps/puddle|A verb can tell us what someone does.',
    'cats|Two [cats] sit together.|Which word means more than one cat?|cat/cat’s/*cats|Add “s” to “cat” when there is more than one.',
    'bounce|The ball [bounces].|Which word shows an action?|ball/*bounces/The|A doing word tells us what happens.',
    'teacher|The [teacher] points.|Which word names a person?|points/The/*teacher|Teacher is the name of a person’s job.',
    'coat|I have a coat [and] a hat.|Which word joins the two things?|have/*and/coat|And joins coat and hat in a list.'
  ],
  2: [
    'bag|Where is my bag[?]|What kind of sentence is this?|A command/A statement/*A question|The speaker asks for information.',
    'apples|The basket holds [shiny] apples.|Which word describes the apples?|basket/holds/*shiny|Shiny tells us what the apples look like.',
    'books|Mia has a book. [She] reads it.|Who does “She” mean?|The book/*Mia/The page|She takes the place of the name Mia.',
    'jump|Yesterday I [jumped] over a puddle.|Which word tells us the action is over?|jump/*jumped/jumping|The ending “ed” shows this action happened in the past.',
    'coat|I wore a coat [because] it was cold.|Which word introduces the reason?|coat/cold/*because|Because tells us why the coat was needed.',
    'walk|Yesterday we [walked] to school.|Which verb fits yesterday?|walk/will walk/*walked|Yesterday tells us to use a past tense verb.',
    'pup|Today the puppy [runs].|Which verb fits “Yesterday the puppy ___”?|runs/*ran/will run|The past tense of runs is ran.',
    'picnic|We packed hats[,] towels and water.|Which mark separates hats from towels?|A full stop/*A comma/A question mark|A comma separates items in a list.',
    'hill|[We] ran up the hill.|Which word tells us who ran?|ran/*We/hill|We names the people doing the action.',
    'sock|My [red] sock fell.|Which word is an adjective?|My/*red/fell|Red describes the colour of the sock.',
    'win|Hooray[!] We won the match.|Which mark shows excitement after Hooray?|A comma/A question mark/*An exclamation mark|An exclamation mark can show strong feeling.',
    'shoes|[The] shoes are wet.|What needs fixing in “the shoes are wet.”?|The verb/*The first letter/The last word|A sentence begins with a capital letter.',
    'bedroom|My [bedroom] is tidy.|Which two words make bedroom?|bed and roof/*bed and room/red and room|A compound word is made from two words.',
    'heavy|The bag is [too] heavy.|Which word means more than needed?|to/two/*too|Too heavy means heavier than someone can manage.',
    'cyclist|Tomorrow I [will ride] to school.|When will the ride happen?|In the past/Right now/*In the future|Will ride points to a future action.',
    'swing|The swing is [still].|Which word means the same as still here?|high/*motionless/fast|Both still and motionless mean that something is not moving.'
  ],
  3: [
    'fox|[The little fox] ran away.|Which words form the subject?|ran away/*The little fox/little|The subject tells us who or what ran away.',
    'bus|We [will travel] by bus tomorrow.|Which words show future time?|by bus/*will travel/We|Will plus the base verb points to a future action.',
    'turtle|The turtle moved [slowly].|Which word tells us how it moved?|turtle/moved/*slowly|An adverb can tell us how an action happens.',
    'boat|The boat is [under] the bridge.|Which word tells us where the boat is?|boat/*under/bridge|Under shows the position of the boat in relation to the bridge.',
    'clock|We [don’t] have time.|Which two words make the contraction don’t?|does not/*do not/did not|An apostrophe takes the place of the missing o in not.',
    'rain|We stayed inside [because] it was raining.|Which word introduces the cause?|inside/*because/was|The rain explains why we stayed inside.',
    'lunch|Where is my lunchbox[?]|Which punctuation mark is needed at the end?|Full stop/*Question mark/Comma|A direct question ends with a question mark.',
    'key|Maya found the key. [She] opened the door.|Who is “She”?|The key/The door/*Maya|She refers back to Maya.',
    'hat|This is [Sam’s] hat.|Which word shows who owns the hat?|This/*Sam’s/hat|For one owner add an apostrophe and s to the name.',
    'kite|The [yellow] kite flies high.|Which word describes the kite?|flies/*yellow/high|Yellow is an adjective. It tells us the colour of the kite.',
  ],
  4: [
    'rainbow|[After the storm passed], {a rainbow appeared}.|Which part makes sense on its own?|After the storm passed/*A rainbow appeared./After the storm|The main clause has a subject and a verb and makes sense by itself.',
    'umbrella|[When the rain started], {we took shelter under the umbrella}.|Which part can stand alone as a sentence?|When the rain started/*We took shelter under the umbrella./Under the umbrella|When introduces a time clause. The main clause tells us what happened.',
    'bikes|[The two shiny red bikes] stood by the wall.|Which is the whole noun group?|red bikes/*The two shiny red bikes/stood by the wall|The words before bikes tell us how many and what they look like.',
    'ready|Mia said, [“I am ready.”]|Which words did Mia say?|Mia said/*I am ready./Mia|Quotation marks show a speaker’s exact words.',
    'walk|We [walked] to school and [talked] about the play.|Which pair keeps the tense consistent?|walked and talk/*walked and talked/walk and talked|Both verbs describe completed actions.',
    'flood|The bus stopped [because] the road was flooded.|What caused the bus to stop?|The late driver/*The flooded road/The passengers|The clause after because explains the cause.',
    'dawn|[Before sunrise], we left the beach.|What does the opening phrase tell us?|How we left/*When we left/Where we went|The phrase adds information about time.',
    'key|“I found the key,” [said Lee].|Who is speaking?|The narrator/*Lee/The reader|The reporting clause identifies the speaker.',
    'boat|[Although the boat was small], {it carried us safely}.|Which word signals a contrast?|safely/*Although/boat|Although sets up a contrast with the main clause.',
    'sing|The singer bowed [slowly].|Which word class is slowly?|Noun/Adjective/*Adverb|Slowly tells us how the singer bowed.',
    'rock|Watch out[!] A rock is falling.|Which mark makes the warning urgent?|Comma/*Exclamation mark/Apostrophe|An exclamation mark adds force to the warning.',
    'hall|The visitors [gathered] in the hall.|Which word replaces “came together in a group”?|left/argued/*gathered|Gathered expresses the idea in one precise verb.',
    'market|The twins usually [eat] a carrot each.|Which form agrees with the twins?|eats/*eat/eating|A plural subject takes eat in the simple present.',
    'books|We will [preview] the book before class.|What does pre- mean here?|again/after/*before|To preview something is to look at it in advance.',
    'gate|[They’re] waiting near the gate.|Which words could replace They’re?|Their/There/*They are|The apostrophe replaces the a in are.',
    'gate|[“The gate is open,”] said Mai.|Where does the comma go?|After Mai/*Inside the closing quotation mark/Before the word gate|A comma separates the spoken words from the following reporting clause.',
    'hill|The path is steep. [However], the view is worth it.|What link does however signal?|An example/A cause/*A contrast|The second sentence balances the difficulty with a benefit.'
  ],
  5: [
    'train|The train, [which was running late], crossed the bridge.|Which noun does the relative clause describe?|*train/bridge/clause|Which was running late adds information about the train.',
    'helmet|Cyclists [must] wear helmets.|Which word shows the strongest obligation?|may/could/*must|Must expresses a requirement.',
    'chef|[The chef] prepared the meal.|Who performs the action?|The meal/*The chef/The kitchen|In this active sentence, the subject performs the action.',
    'hike|The track was steep. [However], we continued.|Which link signals contrast?|Therefore/*However/Likewise|The second sentence goes against what we might expect.',
    'picnic|We packed hats[,] towels and water.|Why is there a comma after hats?|To end a question/*To separate items/To show ownership|A comma separates the first two items in this list.',
    'flood|The road was flooded. [Therefore], the bus took another route.|What does therefore introduce?|A comparison/A question/*A result|Changing route was the result of the flood.',
    'bag|The [girl’s] bag was heavy.|How many girls own this bag?|*One/Two/Three|The apostrophe comes before the s for one girl.',
    'shelter|[If it rains], {we will wait under the shelter}.|Which word introduces a condition?|rains/*If/will|If signals the condition that must be met.',
    'bus|The bus, [delayed by rain], arrived at noon.|Which words could be removed without changing the main event?|The bus/*delayed by rain/arrived at noon|The paired commas set off extra information.'
  ],
  6: [
    'flood|[Although the road was flooded], {the bridge stayed open}.|Which clause depends on the other for a complete idea?|*Although the road was flooded/The bridge stayed open./the road was flooded|Although makes the opening clause dependent.',
    'rescue|The hikers [were rescued] by the crew.|Who performed the action?|The hikers/*The crew/The pilot alone|The crew rescued the hikers.',
    'apples|The basket of apples [is] on the table.|Which word controls the verb is?|apples/table/*basket|The head noun basket is singular. The phrase of apples describes it.',
    'trophy|I had one goal[:] win the cup.|Which mark introduces the explanation of the goal?|A comma/*A colon/An apostrophe|A colon can introduce an explanation after a complete clause.',
    'hike|The path was narrow. [In contrast], the summit was wide and flat.|Which link compares opposing features?|For example/*In contrast/As a result|The summit is being contrasted with the path.',
    'lab|The results [suggest] that heat may affect growth.|Which reporting verb avoids claiming certainty?|prove/guarantee/*suggest|Suggest presents a possible explanation without overstating the evidence.',
    'council|The council announced its [decision].|Which noun is formed from decide?|decisive/*decision/deciding to|Decision names the act or result of deciding.',
    'work|We planned [to draft, to edit and to publish].|Which list uses a parallel structure?|to draft, editing, publish/*to draft, to edit and to publish/to draft, edited and publishing|Each item uses the same grammatical form.',
    'gate|[Although the gate was old], {it still closed}.|Which part expresses the main claim?|Although the gate was old/*It still closed./the gate|The concessive opening gives context for the main claim.',
    'platform|The empty platform [held its breath].|Which technique gives the platform a human action?|Simile/*Personification/Alliteration|A platform cannot literally hold its breath.',
    'hall|The counter [recorded 42 entries].|Which sentence reports an observation?|Everyone loved the show./The hall was perfect./*The counter recorded 42 entries.|A measured count is different from an opinion about the event.',
    'lab|[Measure] the volume of each sample.|Which verb gives the most precise instruction for finding the volume?|Check/*Measure/Consider|Measure asks for a specific quantity.',
    'books|[According to Ellis], the library opened in May.|Which words identify the source?|in May/the library/*According to Ellis|The opening phrase attributes the information to Ellis.',
    'council|The speaker called the proposal [visionary].|Which word most clearly expresses approval?|proposal/*visionary/speaker|Visionary conveys a favourable judgement.',
    'puppets|“Put [it] on,” said the puppeteer.|Why could this instruction confuse a listener?|The verb is missing./*It is unclear what “it” refers to./The tense is wrong.|A pronoun needs a clear reference.',
    'map|The map marks the site as [unvisited].|Which claim matches the label?|No wildlife lives there./*The site has not been visited./The site is unsafe.|The label only tells us whether someone visited.',
    'medals|The box of medals from three tournaments [belongs] to our club.|Which verb agrees with the subject?|belong/*belongs/belonging/have belonged|Box is the singular head noun even though medals and tournaments are plural.',
    'tiles|The tiles [that had cracks] were replaced.|Which tiles were replaced?|All the tiles/*Only the cracked tiles/The newest tiles/None of them|The relative clause identifies a particular subset.',
    'platform|When we reached the platform, the train [had departed].|Which event happened first?|We arrived./*The train left./They happened together./The train arrived.|The past perfect places the departure before our arrival.',
    'bend|[Rounding the bend], the cyclists saw a steep hill.|Who rounded the bend?|The hill/The road/*The cyclists/The trees|The opening phrase describes the subject of the main clause.',
    'trophy|Mei told Tess, [“You have won.”]|Who won according to Mei?|Mei/*Tess/Both of them/The judge|You addresses Tess directly.',
    'birdnest|We will [count birds, record calls and map nests].|Which phrase completes the parallel list “count birds, record calls and ___”?|mapping nests/*map nests/nests are mapped/to map nests|Each verb uses the base form after will.',
    'gate|[“Wait here,”] said Max.|Which punctuation separates the exact words from the reporting clause?|A comma after Max/*A comma before the closing quotation mark/A colon after said/No punctuation|Put the comma inside the closing quotation mark.',
    'tide|The tide turned[;] we headed home.|Which single mark can link these closely related independent clauses without a conjunction?|A comma/An apostrophe/*A semicolon/A hyphen|A semicolon links independent clauses.',
    'sail|[If the wind drops this afternoon], we will attempt the crossing.|Which verb form fits a possible future condition after if?|will drop/*drops/dropping/had dropped|The if clause uses the present tense for this possible future event.',
    'helmet|Riders [must] wear helmets.|Which modal verb makes the rule compulsory?|could/might/*must/may|Must expresses obligation.',
    'sail|The sail [had been secured] by the crew.|Which active sentence keeps the original tense?|The crew secures the sail./*The crew had secured the sail./The crew will secure the sail./The crew is securing the sail.|Keep the past perfect when changing the voice.',
    'council|The council’s [approval] allowed work to begin.|Which noun expresses the action of approving?|approved/approve/*approval/approvingly|Approval turns an action into a noun.',
    'work|[Only Mina] solved the puzzle.|Which sentence says nobody else solved it?|Mina only solved the puzzle./Mina solved only the puzzle./*Only Mina solved the puzzle./Mina solved the puzzle twice.|Only modifies Mina when it appears immediately before her name.',
    'hall|The hall was full. [Consequently], several people watched outside.|What does the second sentence present?|A contrast/A definition/A comparison/*A consequence|The lack of room caused people to watch outside.',
    'whistle|The [coach’s] whistles lay on the bench.|Which form indicates one coach owns several whistles?|the coaches’ whistles/*the coach’s whistles/the coaches whistles/the coach whistle’s|The apostrophe comes before the s for one owner.',
    'books|[Return] all books by Friday.|Which word is unnecessary in “Return all books back by Friday”?|all/books/*back/by|Return already means give back.'
  ]
};
const starts={1:2,2:1,3:0,4:0,5:0,6:1};
const starters={
  1:['Naming words','Nouns'],2:['Describing words','Adjectives'],3:['Sentence structure','Subjects and Predicates'],
  4:['Sentence structure','Independent and Dependent Clauses'],5:['Sentence structure','Relative clauses'],6:['Voice','Passive voice']
};
const kinder=[
  ['Doing words',[
    'pup|The puppy [runs].|What does the puppy do?|It sleeps./*It runs./It sits.|Runs tells us what the puppy does.',
    'bounce|The ball [bounces].|Which ball is bouncing?|The blue ball/*The red ball/The yellow ball|A doing word tells us what happens.',
    'jump|I [jump] over a puddle.|Which word tells us what I do?|puddle/I/*jump|Jump is an action you can do.',
    'sleep|The dog [sleeps].|What does the dog do?|*It sleeps./It runs./It jumps.|Sleeps tells us what the dog does.',
    'walk|We [walk] to school.|Which word is a doing word?|school/*walk/We|Walk tells us how we get to school.'
  ]],
  ['Naming words',[
    'kite|The [kite] flies.|What flies?|A hat/*A kite/A bag|Kite names a thing.',
    'cats|The [cats] sit.|Who sits?|*The cats/The dogs/The birds|Cats names the animals.',
    'hat|This is my [hat].|What can I wear?|A book/A ball/*A hat|Hat names something we can wear.',
    'teacher|The [teacher] points.|Who points?|A cat/*The teacher/A kite|Teacher names a person.',
    'bag|Here is my [bag].|Which word names a thing?|my/is/*bag|Bag names something you can carry.'
  ]],
  ['Describing words',[
    'blue|The ball is [blue].|What colour is the ball?|Red/*Blue/Yellow|Blue tells us the colour.',
    'apples|The apples are [red].|Which word tells us the colour?|are/apples/*red|Red describes the apples.',
    'sock|A [red] sock fell.|Which sock fell?|*A red sock/A green sock/A blue sock|Red tells us which sock.',
    'coat|The coat is [yellow].|What colour is the coat?|Red/Blue/*Yellow|Yellow describes the coat.',
    'gate|The gate is [open].|How is the gate?|Shut/*Open/Small|Open tells us about the gate.'
  ]],
  ['Sentences',[
    'pup|[The] puppy runs.|Which word comes first?|runs/*The/puppy|Start at the left.',
    'kitefield|The kites [fly].|Which word finishes the sentence “The kites ___”?|*fly./the/a|A sentence tells us a whole idea.',
    'cats|[Two] cats sit.|How many cats sit?|One/*Two/Three|Two tells us how many.',
    'books|[I] read a book.|Which word tells us who reads?|read/book/*I|I means the person speaking.',
    'boat|The boat is [under] the bridge.|Where is the boat?|On the bridge/*Under the bridge/Over the bridge|Under tells us where to look.'
  ]],
  ['Capital letters and full stops',[
    'hat|[M]y hat has a ribbon.|Which letter starts My?|*M/m/y|A sentence starts with a capital letter.',
    'apples|I see apples[.]|What ends this telling sentence?|A capital letter/*A full stop/A comma|A full stop is a small dot.',
    'books|[I] can read.|Which letter do we use for the word I?|i/l/*I|The word I is always a capital letter.',
    'sleep|The dog sleeps[.]|Which mark ends this sentence?|*./?/,|A telling sentence ends with a full stop.',
    'jump|[S]am jumps.|Which is the right way to write the name?|sam/*Sam/sAm|A name starts with a capital letter.'
  ]]
];
function unpack(line,kind,title){
  const [id,model,prompt,raw,tip]=line.split('|');
  const options=raw.split('/'),answer=options.find(x=>x.startsWith('*')).slice(1);
  return {id,art:'grammar/'+id,kind,title,model,text:model.replace(/[\[\]{}]/g,''),prompt,tip,
    options:options.map(x=>x.replace(/^\*/,'')),answer};
}
export function modelFor(y,i,topic){
  const [kind,title]=starts[y]===i?starters[y]:['Grammar in context',topic||titles[y][i]];
  return {...unpack(examples[y][i],kind,title),note:y+'-'+i};
}
export const firstModel=y=>starts[y];
export const kindergarten=kinder.map(([title,list],g)=>list.map((line,i)=>{
  const item=unpack(line,g===0?'Action words':'First sentences',title);
  if(g===0&&i===1)item.images=['blue','red','yellow'].map(a=>'grammar/'+a);
  item.note='K-'+g;
  return item;
}));

const titles = {
  "1": [
    "Capital Letters",
    "Full Stops",
    "Nouns",
    "Verbs",
    "Singular and Plural",
    "Action Words",
    "Naming and Doing Words",
    "Joining with and"
  ],
  "2": [
    "Sentence Types",
    "Adjectives",
    "Pronouns",
    "Past Tense",
    "Conjunctions",
    "Past and Present",
    "Past and Present Tense",
    "Commas in Lists",
    "Sentence structure in sentences",
    "Grammar in sentences",
    "Punctuation in sentences",
    "Editing in sentences",
    "Word building in sentences",
    "Sound-alike words in sentences",
    "Verbs and time in sentences",
    "Word meanings in sentences"
  ],
  "3": [
    "Subjects and Predicates",
    "Verb Tenses",
    "Adverbs",
    "Prepositions",
    "Apostrophes",
    "Joining ideas",
    "NAPLAN-style punctuation practice",
    "Pronouns and Clear Reference",
    "Apostrophes for Possession",
    "Parts of speech"
  ],
  "4": [
    "Independent and Dependent Clauses",
    "Complex Sentences",
    "Noun Groups",
    "Direct Speech",
    "Tense Consistency",
    "Cause and effect",
    "Adverbial Phrases",
    "Reported and Direct Speech",
    "Complex sentences in context",
    "Grammar in context",
    "Punctuation in context",
    "Editing in context",
    "Verbs and tense in context",
    "Word building in context",
    "Homophones in context",
    "Dialogue in context",
    "Paragraphs and links in context"
  ],
  "5": [
    "Relative Clauses",
    "Modality",
    "Active and Passive Voice",
    "Cohesion",
    "Commas and Punctuation",
    "Precise connecting words",
    "NAPLAN-style punctuation practice",
    "Conditional Sentences",
    "Parenthesis"
  ],
  "6": [
    "Clause Control",
    "Active and Passive Voice",
    "Subject–Verb Agreement",
    "Semicolons, Colons and Dashes",
    "Cohesion and Paragraphing",
    "Qualified claims",
    "Nominalisation",
    "Parallel Structure",
    "Clauses and viewpoint",
    "Sound, form and register",
    "Claims and cohesion",
    "Precision and voice",
    "Reporting and attribution",
    "Argument and audience",
    "Dramatic language",
    "Synthesis and qualification",
    "Agreement across long phrases",
    "Relative clauses that change meaning",
    "Time shifts and verb forms",
    "Opening phrases and misplaced modifiers",
    "Pronoun reference and case",
    "Parallel lists and paired conjunctions",
    "Direct speech and reported questions",
    "Commas, dashes and sentence boundaries",
    "Conditions, wishes and consequences",
    "Modality and strength of evidence",
    "Voice, emphasis and responsibility",
    "Turning actions into nouns",
    "Adverbs and the reach of only",
    "Connecting ideas across paragraphs",
    "Possession, contractions and shared ownership",
    "Editing for precision and meaning"
  ]
};

// The exam sets are independent practice, with no answer highlighting in Test.
const examItems={
  n3:'30 32 lunch 34 35 37 38 27 20 31',
  n5:'50 51 52 53 54 cycles 55 57 58 40 42 43 44 45 46 47 49 410 415 416',
  oc:'cricket 40 42 43 44 45 46 48 49 410 411 412 413 414 415 416 50 51 53 57',
  selective:'light 616 617 618 619 620 621 622 623 624 625 626 627 628 629 630 631 60 61 62 63 64 65 66 67 68 69 610 611 612'
};
const features={
  lunch:unpack('lunch|Where is my lunchbox □|Which punctuation mark is missing?|Full stop/*Question mark/Exclamation mark|The speaker is asking where the lunchbox is. A direct question ends with a question mark.','Punctuation','Questions'),
  cycles:unpack('cycles|Two students each own a bike.|Which phrase shows that the bikes belong to the two students?|the students bikes/the student’s bikes/*the students’ bikes/the students bike’s|Students is already plural. The apostrophe goes after its final s.','Punctuation','Apostrophes'),
  cricket:unpack('cricket|____ it was raining, the match continued.|Which word shows a contrast?|Because/*Although/Unless|Although introduces the unexpected contrast between rain and continued play.','Linking ideas','Conjunctions'),
  light:unpack('lighthouse|The lighthouse stands on a rocky headland. Its beam sweeps across the bay every night.\n\nNeither the keeper nor the sailors ____ the storm to arrive so soon.|Which word completes the sentence correctly?|expects/*expect/expecting/has expected|With neither … nor, the verb agrees with the nearer subject. Sailors is plural, so use expect.','Editing in context','The lighthouse')
};
features.light.questionKind='Subject–verb agreement';
export function examModels(id){
  const items=examItems[id].split(' ').map(k=>features[k]?{...features[k],note:k}:modelFor(k[0],+k.slice(1),titles[k[0]][+k.slice(1)]));
  return id==='selective'?items.map(selectivePractice):items;
}
export function testModel(q){
  if(q.transfer)return selectiveTest(q.note);
  let text=q.text;
  // Remove supplied answers from completion and punctuation questions.
  if(/which (verb (fits|agrees|gives)|form (agrees|indicates)|phrase completes)|verb form fits/i.test(q.prompt)){
    const start=text.toLowerCase().indexOf(q.answer.toLowerCase());
    if(start>=0)text=text.slice(0,start)+'____'+text.slice(start+q.answer.length);
  }
  if(/which (single )?(punctuation )?mark|what ends this telling sentence/i.test(q.prompt)){
    text=q.model.replace(/\[[.?!,:;]\]/,' □').replace(/[\[\]{}]/g,'');
  }
  if(/which pair keeps/.test(q.prompt))text=q.model.replace(/\[[^\]]+\]/g,'____');
  if(/which list uses|which sentence reports|which word is unnecessary|what needs fixing|which sentence says/.test(q.prompt))text='';
  return {...q,text};
}
