const methods={
  K:[
    'Describing words tell us what things are like. Feel a stone and a towel. Which feels smooth? Which feels rough?',
    'Say the name of something you see at school. Tell a friend what you do with it. A pencil helps you draw.',
    'A naming word tells us who or what we see. Point to a thing, say its name and put “I see” before it.',
    'An action word tells us what someone does. Say the word, act it out and tell someone what you did.',
    'Food names tell us what we eat. Picture the food. Say its name, then tell someone its colour or taste.',
    'Feeling words tell us how we feel inside. Think about what happened. Finish “I feel … because …” in your own way.'
  ],
  1:[
    'A story gives clues about a word. Imagine the scene, then tell it again using a word you already know. Does the same thing happen?',
    'Look for what the character does or feels. Say the new word. What happens just before or after it that helps you understand it?',
    'Picture the place in this story. Point out what you could see or hear. Try putting a new word into a sentence about that place.',
    'Read the sentence aloud. Hide the new word and say what might fit. Uncover it and check whether your idea fits the story.'
  ],
  2:[
    'School words help us explain our routines. Put the things you do before the bell in order. Use one new word for each step.',
    'A feeling can be mild or strong. Notice what has happened to the person and how they react. Choose the word that fits both clues.',
    'Movement words tell us how something travels. Act out the movement. Notice the speed, direction and effort.',
    'A describing word adds a detail to a noun. Find the thing being described and ask what you can see, hear or feel.',
    'Nature words name living things, places and changes. Use a detail from the picture to explain how one thing differs from another.',
    'Time words show when things happen. Find the events and put them in order. Check whether changing the time word changes that order.',
    'A place name gives clues about what happens there. Match each place to a person who works there and a reason to visit.',
    'Opposites describe different ends of the same idea. Change one word in a sentence and explain how the picture in your mind changes.',
    'A compound joins two words to make one new word. Find both smaller words and check how their meanings help explain the whole word.',
    'Homophones sound alike but mean different things. Read the sentence for meaning first. Then choose the spelling that matches it.',
    'Start with a word you know. Notice the part added at the beginning or end. Explain what changed in the meaning or the job of the word.',
    'A precise word gives a clearer picture. Replace a simple word like “went” with a word that tells the reader how someone moved.'
  ],
  n3:[
    'Read the sentence before and after the word. Look for an example or a result that shows what the word means. Read your choice back in the sentence.',
    'An action word tells what someone did. Watch the movement in your mind. Use clues about speed or effort to decide which action fits.',
    'Find the noun first. Which detail about its size, colour, sound or texture does the describing word add?',
    'Look for the effect of the weather. What happened to the trees, ground or people? Use that detail to check how strong the weather was.'
  ],
  n5:[
    'Work out how the ideas are connected. A seed becomes a seedling. Say the same relationship with a different pair and keep the order the same.',
    'Predict a meaning before looking at the choices. Check for a contrast, a cause or an example that rules out the closest alternative.',
    'Separate the word into meaningful parts. Use a familiar root to predict a meaning, then check the prediction against the whole sentence.',
    'Similar words can differ in force, purpose or feeling. Substitute each choice and reject any that adds a detail the author did not give.'
  ],
  oc:[
    'Read beyond the unfamiliar word. Look for a detail that would have to be true if your meaning were correct. Check for another possible meaning.',
    'Connect the action to its result. A small gap might explain why someone peered. Check whether a different verb would still explain that detail.',
    'Compare your two closest choices. Explain which detail about timing, intention or intensity makes one word more accurate.'
  ],
  selective:[
    'Predict the meaning from the whole passage. Identify a change of direction or a consequence, then check whether your replacement preserves the writer’s argument.',
    'Separate the basic meaning from the attitude a word suggests. Would a neutral replacement remove approval, doubt or criticism? Use the tone of the surrounding lines to decide.',
    'Identify the exact claim. Check whether a possible substitute changes the degree of certainty, the cause or the author’s judgement.'
  ],
  writing:[
    'Time linkers order events. Decide whether the second action happens later or at the same time. At the start of a sentence a linker can signal a shift in time.',
    'Result linkers show cause and effect. State the cause first. Check that the next idea follows because of it, rather than simply happening later.',
    'Contrast linkers introduce a difference or an unexpected turn. State the expectation, then introduce the detail that challenges it.',
    'Adding linkers introduce a related point. Check that your second sentence gives the reader a fresh reason or detail supporting the same idea.',
    'An example linker moves from a general point to a specific case. Check that the example actually illustrates the claim that came before it.',
    'A comment adverb tells the reader how the writer views the whole statement. Read it without the adverb, then explain the judgement the word adds.'
  ]
};

export function methodFor(id,group){
  if(id==='7'){
    const row=window.SKILLUP_Y4_READING_LESSONS[group];
    return row.o+' '+row.s;
  }
  const bank=methods[id];
  return bank[group%bank.length];
}
