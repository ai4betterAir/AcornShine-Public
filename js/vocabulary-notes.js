import {lessonNotes as vocabularyNotes} from './lesson-notes.js?v=rc1';
export {vocabularyNotes};

// Each short lesson combines its two original models with a new transfer example.
const extra={
  K:[
    ['A cup holds my milk.','A cup is something we use every day. Say its name when you have a drink.','cup'],
    ['The duck sits on a rock.','Duck names an animal. Rock names the thing it sits on.','duck'],
    ['I clap my hands.','Clap tells what my hands do. Try the action.','clap'],
    ['The leaf is wet.','Wet tells how the leaf feels. It has water on it.','wet'],
    ['An apple and a pear are fruit.','The group name fruit fits both foods.','fruit'],
    ['Mia hid under the blanket when the thunder boomed.','Boomed tells us the thunder made a loud noise. That helps explain why Mia hid.','boomed']
  ],
  1:[
    ['Sam tiptoed past the sleeping cat.','Tiptoed tells how Sam moved. He took quiet steps so the cat could sleep.','tiptoed'],
    ['We sat in the shade under a tree.','The tree blocked the sunlight. Shade is a place out of the sun.','shade'],
    ['The tiny ant carried a small seed.','Tiny and small have similar meanings. Tiny suggests something very small.','tiny'],
    ['The box was empty. Now it is full.','Empty and full are opposites. One tells us there is nothing inside.','empty'],
    ['The fish has a fin.','Fish and fin begin with the same two letters. The sh at the end of fish makes one sound.','fish'],
    ['I zipped up my coat in the chilly wind.','The coat gives a clue. Chilly means a little cold.','chilly']
  ],
  2:[
    ['The basket can hold six apples.','Hold here means have room for. It does not mean grip with a hand.','hold'],
    ['The path was wide, then it became narrow.','Broad is another word for wide. Narrow means the opposite.','narrow'],
    ['The painter painted a boat.','Paint is the base. The ending -er names the person and -ed shows the action happened before now.','painted'],
    ['The soil was damp after a light shower.','Only a little rain fell, so damp means slightly wet.','damp'],
    ['The rain fell on the train.','Both words use ai for the long a sound. Look for the shared letter pattern.','train'],
    ['The kitten crept towards the toy.','Crept tells us the kitten moved slowly and quietly. It gives more detail than went.','crept']
  ],
  3:[
    ['The path was faint. We could barely see it in the grass.','Barely see tells us that faint means hard to see here.','faint'],
    ['We hurried to the gate, then raced to the bus.','Both verbs suggest speed. Raced makes the second part sound faster and more urgent.','raced'],
    ['The rough stone became smooth after polishing.','The opposite pair describes a change in texture.','smooth'],
    ['We had to replay the final point.','The prefix re- adds the meaning again to play. Compare player, where -er names a person.','replay'],
    ['The helper gave us helpful advice.','Help carries the shared idea. Helper names someone and helpful describes the advice.','helpful'],
    ['Water trickled through the crack.','Trickled suggests a thin, slow flow. Gushed would suggest much more water.','trickled']
  ],
  4:[
    ['The referee was firm but fair.','Firm means determined in this context. The contrast with fair suggests strict decisions without cruelty.','firm'],
    ['The instructions were unreadable.','Read is the base. The suffix -able means possible to do and un- reverses that meaning.','unreadable'],
    ['A timid bird soon grew bold.','Shy is close to timid. Bold shows how the bird changed in the opposite direction.','timid'],
    ['We watched the match, then tried to match the scores.','The first match names a game. The second is a verb meaning to equal.','match'],
    ['Compare the two maps of the coast.','Compare asks you to identify similarities and differences using details from both maps.','Compare'],
    ['The old gate groaned as it swung open.','Groaned adds a low, strained sound that opened alone would leave out.','groaned']
  ],
  5:[
    ['Even after the rain stopped, the crowd was reluctant to leave its shelter.','Even after sets up a surprise. Reluctant means unwilling or hesitant, despite an apparent reason to move.','reluctant'],
    ['The team reconsidered the design.','Separate re-, consider and -ed. The team thought about the design again in the past.','reconsidered'],
    ['A composer writes music as a playwright writes plays.','Each pair links a creator to the work they produce. Keep that direction when solving an analogy.','playwright'],
    ['By lunchtime the classroom was a furnace.','The metaphor transfers the intense heat of a furnace to the classroom.','furnace'],
    ['Justify your choice of building material.','Justify requires evidence. A good answer connects a property such as strength to the purpose of the building.','Justify'],
    ['The temperature fluctuated between 17 and 21 degrees.','Fluctuated records repeated rises and falls. Increased would give only one direction.','fluctuated']
  ],
  6:[
    ['The principal acknowledged the proposal but stopped short of endorsing it.','Acknowledged signals recognition. Endorsing would go further and indicate support.','endorsing'],
    ['The aquarium displayed several aquatic plants.','The Latin element aqua means water. Aquarium names a place and aquatic describes a connection to water.','aquatic'],
    ['A catalyst accelerates a reaction as a barrier impedes movement.','Both pairs link a thing to its effect. The verbs indicate opposite changes in speed or progress.','impedes'],
    ['A ripple of doubt spread through the committee.','The image of spreading waves suggests doubt passing gradually from person to person.','ripple'],
    ['Evaluate the reliability of the survey.','Evaluate asks for a judgement supported by reasons. A small or biased sample may limit how far the findings apply.','Evaluate'],
    ['The witness claimed the gate was locked.','Claimed can signal distance or doubt. Confirmed would imply stronger evidence that the statement was true.','claimed']
  ]
};

export function shortVocabularyNotes(ui,y,i,model,practice){
  const [,scene,,focus,,hint,why,tip]=window.EnglishDiscoveries[y].vocabulary[i];
  const [target]=window.LessonClues[y].vocabulary[i];
  const {title,links,explanation:reason}=window.earlyTopicPage(y,'vocabulary',i);
  const topics=links.map(({title,href})=>({title,open:()=>{
    const url=new URL(href,location.href);
    url.searchParams.set('mode','explore');
    if(ui.params.get('exam')==='naplan')url.searchParams.set('exam','naplan');
    location.assign(url);
  }}));
  const [line,explanation,word]=extra[y][i];
  vocabularyNotes(ui,{title,intro:definitions[y][i],method:hint,art:model.art,topics,active:i,practice,tip,
    examples:[[scene,why,focus],[model.text,reason,target],[line,explanation,word]]});
}

const definitions={
  K:[
    'Everyday words name things we use a lot. Look around and name something you use at home and at school.',
    'A naming word tells us who or what. It can name a person, a place, an animal or a thing.',
    'An action word tells what someone or something does. Say it and show the action with your hands.',
    'A describing word tells us what something is like. Look, listen or feel to find a detail.',
    'Words belong in a group when they share something. Name the group, then find one more thing that fits.',
    'Story words help us picture what happens. Listen for a word that tells you what a character does or feels.'
  ],
  1:[
    'A story uses words to show where someone is and what happens. Listen for the action and make a picture in your mind.',
    'A meaning tells what a word stands for. Say it in words you know, then check it against the picture.',
    'Synonyms are words with the same or a similar meaning. Swap one for another and see whether the idea stays the same.',
    'Antonyms have opposite meanings. Pick one thing, such as speed, and imagine its two ends.',
    'Spelling is how we put letters together to write a word. Stretch the word out and listen for each sound.',
    'Context means the words and ideas around a word. Read the whole sentence and look for something that explains the new word.'
  ],
  2:[
    'To explain a word, say what it names or what it does. Give an example from your day and check that the meaning fits.',
    'A synonym is close in meaning and an antonym is opposite. Decide whether you need to keep the picture the same or change it.',
    'A word family shares a base and part of its meaning. Find the base and explain the job of the ending.',
    'A context clue is a nearby detail that helps you understand a word. Look for an example, a contrast or what happened next.',
    'A spelling pattern is a group of letters that appears in many words. Look for the letters and say the sound they make together.',
    'Using a word means fitting it into your own sentence. Start with who or what, then add an action and a clue about how it happened.'
  ],
  3:[
    'A word can have several meanings. Look for a clue in the next sentence, then read your meaning in place of the word.',
    'Synonyms share an idea but can differ in strength. Arrange related words from gentle to intense to compare their shades of meaning.',
    'Antonyms are opposites. Make sure your words describe the same feature, such as height, rather than two unrelated features.',
    'A prefix goes before a base word and a suffix goes after it. Remove the extra part, explain the base and put the parts together again.',
    'A word family is a group linked by a shared base and meaning. Compare the endings to see which word names a person, action or quality.',
    'Precise words describe exactly what happened. Ask which verb shows the speed, sound or effort of the action.'
  ],
  4:[
    'Nuance is a small difference in meaning or feeling. Use the sentence to decide how strong a word is and what attitude it suggests.',
    'A root carries a central idea. Affixes are parts added before or after it. Build the meaning from the middle out.',
    'Synonyms are close in meaning and antonyms express a contrast. Check that each replacement has the right grammatical job.',
    'One spelling can have different meanings. Decide whether the word names a thing or describes an action, then test each meaning.',
    'Academic words are used to explain ideas and tasks across subjects. Find the instruction verb and decide what your answer must show.',
    'Word choice shapes what a reader imagines. Try two verbs for the same action and compare the sounds and feelings they suggest.'
  ],
  5:[
    'Writers can imply a meaning across several sentences. Trace the cause and effect, then check whether a contrast changes your first prediction.',
    'Morphology is the study of meaningful word parts. Identify the base, prefixes and suffixes. Explain how each changes meaning or grammatical function.',
    'An analogy compares two relationships. Turn the first pair into a short sentence and use exactly the same structure for the second pair.',
    'Figurative language carries meaning beyond the literal words. Identify the image and explain which quality transfers to the subject.',
    'Academic task words specify the thinking required. Identify the action, the subject and the evidence needed before drafting your answer.',
    'Precision means choosing a word that says exactly what the evidence supports. Compare similar terms for direction, size and frequency.'
  ],
  6:[
    'Nuance is a subtle difference in meaning, emphasis or attitude. Distinguish what a sentence states from what it merely suggests.',
    'A root is a meaningful element that can survive across languages and centuries. Compare related words and test the shared meaning against each context.',
    'Word relationships may link causes to effects, tools to purposes or parts to wholes. State the connection and check its direction.',
    'Figurative language invites the reader to transfer qualities from an image to an idea. Explain the comparison and the feeling it creates.',
    'Academic vocabulary helps distinguish description, analysis and judgement. Decide whether to report facts, explain connections or weigh evidence.',
    'Precision concerns the exact claim. Tone is the attitude behind it. Rewrite a sentence with a neutral verb and identify what changed.'
  ]
};
