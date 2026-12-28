import {independent,lessonCard} from './grammar-application.js?v=ga3';
import {selectivePractice,selectiveTest} from './selective-grammar.js?v=sg1';

// One visual model per course topic, in the same order as DATA.grammar.
// The marked phrase is highlighted during instruction. Tests use plain text.
const examples = {
  1: [
    'pup|[The] puppy runs.',
    'hat|I have a straw hat[.]',
    'kite|The [kite] flies high.',
    'jump|Mia [jumps] over the puddle.',
    'cats|Two [cats] sit together.',
    'bounce|The ball [bounces].',
    'teacher|The [teacher] points.',
    'coat|I have a coat [and] a hat.'
  ],
  2: [
    'bag|Where is my bag[?]',
    'apples|The basket holds [shiny] apples.',
    'books|Mia has a book. [She] reads it.',
    'jump|Yesterday I [jumped] over a puddle.',
    'coat|I wore a coat [because] it was cold.',
    'walk|Yesterday we [walked] to school.',
    'pup|Today the puppy [runs].',
    'picnic|We packed hats[,] towels and water.',
    'hill|[We] ran up the hill.',
    'sock|My [red] sock fell.',
    'win|Hooray[!] We won the match.',
    'shoes|[The] shoes are wet.',
    'bedroom|My [bedroom] is tidy.',
    'heavy|The bag is [too] heavy.',
    'cyclist|Tomorrow I [will ride] to school.',
    'swing|The swing is [still].'
  ],
  3: [
    'fox|[The little fox] ran away.',
    'bus|We [will travel] by bus tomorrow.',
    'turtle|The turtle moved [slowly].',
    'boat|The boat is [under] the bridge.',
    'clock|We [don’t] have time.',
    'rain|We stayed inside [because] it was raining.',
    'lunch|Where is my lunchbox[?]',
    'key|Maya found the key. [She] opened the door.',
    'hat|This is [Sam’s] hat.',
    'kite|The [yellow] kite flies high.',
  ],
  4: [
    'rainbow|[After the storm passed], {a rainbow appeared}.',
    'umbrella|[When the rain started], {we took shelter under the umbrella}.',
    'bikes|[The two shiny red bikes] stood by the wall.',
    'ready|Mia said, [“I am ready.”]',
    'walk|We [walked] to school and [talked] about the play.',
    'flood|The bus stopped [because] the road was flooded.',
    'dawn|[Before sunrise], we left the beach.',
    'key|“I found the key,” [said Lee].',
    'boat|[Although the boat was small], {it carried us safely}.',
    'sing|The singer bowed [slowly].',
    'rock|Watch out[!] A rock is falling.',
    'hall|The visitors [gathered] in the hall.',
    'market|The twins usually [eat] a carrot each.',
    'books|We will [preview] the book before class.',
    'gate|[They’re] waiting near the gate.',
    'gate|[“The gate is open,”] said Mai.',
    'hill|The path is steep. [However], the view is worth it.'
  ],
  5: [
    'train|The train, [which was running late], crossed the bridge.',
    'helmet|Cyclists [must] wear helmets.',
    'chef|[The chef] prepared the meal.',
    'hike|The track was steep. [However], we continued.',
    'picnic|We packed hats[,] towels and water.',
    'flood|The road was flooded. [Therefore], the bus took another route.',
    'bag|The [girl’s] bag was heavy.',
    'shelter|[If it rains], {we will wait under the shelter}.',
    'bus|The bus, [delayed by rain], arrived at noon.'
  ],
  6: [
    'flood|[Although the road was flooded], {the bridge stayed open}.',
    'rescue|The hikers [were rescued] by the crew.',
    'apples|The basket of apples [is] on the table.',
    'trophy|I had one goal[:] win the cup.',
    'hike|The path was narrow. [In contrast], the summit was wide and flat.',
    'lab|The results [suggest] that heat may affect growth.',
    'council|The council announced its [decision].',
    'work|We planned [to draft, to edit and to publish].',
    'gate|[Although the gate was old], {it still closed}.',
    'platform|The empty platform [held its breath].',
    'hall|The counter [recorded 42 entries].',
    'lab|[Measure] the volume of each sample.',
    'books|[According to Ellis], the library opened in May.',
    'council|The speaker called the proposal [visionary].',
    'puppets|“Put [it] on,” said the puppeteer.',
    'map|The map marks the site as [unvisited].',
    'medals|The box of medals from three tournaments [belongs] to our club.',
    'tiles|The tiles [that had cracks] were replaced.',
    'platform|When we reached the platform, the train [had departed].',
    'bend|[Rounding the bend], the cyclists saw a steep hill.',
    'trophy|Mei told Tess, [“You have won.”]',
    'birdnest|We will [count birds, record calls and map nests].',
    'gate|[“Wait here,”] said Max.',
    'tide|The tide turned[;] we headed home.',
    'sail|[If the wind drops this afternoon], we will attempt the crossing.',
    'helmet|Riders [must] wear helmets.',
    'sail|The sail [had been secured] by the crew.',
    'council|The council’s [approval] allowed work to begin.',
    'work|[Only Mina] solved the puzzle.',
    'hall|The hall was full. [Consequently], several people watched outside.',
    'whistle|The [coach’s] whistles lay on the bench.',
    'books|[Return] all books by Friday.'
  ]
};
const starts={1:2,2:1,3:0,4:0,5:0,6:1};
const starters={
  1:['Naming words','Nouns'],2:['Describing words','Adjectives'],3:['Sentence structure','Subjects and Predicates'],
  4:['Sentence structure','Independent and Dependent Clauses'],5:['Sentence structure','Relative clauses'],6:['Voice','Passive voice']
};
const kinder=[
  ['Doing words',[
    'pup|The puppy [runs].',
    'bounce|The ball [bounces].',
    'jump|I [jump] over a puddle.',
    'sleep|The dog [sleeps].',
    'walk|We [walk] to school.'
  ]],
  ['Naming words',[
    'kite|The [kite] flies.',
    'cats|The [cats] sit.',
    'hat|This is my [hat].',
    'teacher|The [teacher] points.',
    'bag|Here is my [bag].'
  ]],
  ['Describing words',[
    'blue|The ball is [blue].',
    'apples|The apples are [red].',
    'sock|A [red] sock fell.',
    'coat|The coat is [yellow].',
    'gate|The gate is [open].'
  ]],
  ['Sentences',[
    'pup|[The] puppy runs.',
    'kitefield|The kites [fly].',
    'cats|[Two] cats sit.',
    'books|[I] read a book.',
    'boat|The boat is [under] the bridge.'
  ]],
  ['Capital letters and full stops',[
    'hat|[M]y hat has a ribbon.',
    'apples|I see apples[.]',
    'books|[I] can read.',
    'sleep|The dog sleeps[.]',
    'jump|[S]am jumps.'
  ]]
];
function unpack(line,kind,title){
  const [id,model]=line.split('|');
  return {id,art:'grammar/'+id,kind,title,model,text:model.replace(/[\[\]{}]/g,'')};
}
function baseModel(y,i,topic){
  const [kind,title]=starts[y]===i?starters[y]:['Grammar in context',topic||titles[y][i]];
  return {...unpack(examples[y][i],kind,title),note:y+'-'+i};
}
export function modelFor(y,i,topic){
  return lessonCard(baseModel(y,i,topic),y,i);
}
export const firstModel=y=>starts[y];
export const kindergarten=kinder.map(([title,list],g)=>list.map((line,i)=>{
  const item=unpack(line,g===0?'Action words':'First sentences',title);
  item.note='K-'+g;
  return independent(item,'K',g*5+i);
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
  lunch:unpack('lunch|Where is my lunchbox □','Punctuation','Questions'),
  cycles:unpack('cycles|Two students each own a bike.','Punctuation','Apostrophes'),
  cricket:unpack('cricket|____ it was raining, the match continued.','Linking ideas','Conjunctions'),
  light:unpack('lighthouse|The lighthouse stands on a rocky headland. Its beam sweeps across the bay every night.\n\nNeither the keeper nor the sailors ____ the storm to arrive so soon.','Editing in context','The lighthouse')
};
features.light.questionKind='Subject–verb agreement';
export function examModels(id){
  const items=examItems[id].split(' ').map(k=>features[k]?{...features[k],note:k}:baseModel(k[0],+k.slice(1),titles[k[0]][+k.slice(1)]));
  return id==='selective'?items.map(selectivePractice):items.map((q,i)=>independent(q,id,i));
}
export function testModel(q){
  if(q.assessment)return {...q.assessment};
  return selectiveTest(q.note);
}
