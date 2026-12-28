// Each course draws different situations for the demonstration, guided work and assessment.
// A question uses [prompt, options, key, feedback, optional service ticket] throughout.
const rows=s=>s.trim().split('\n').map(x=>x.split('|'));
const cap=s=>s[0].toUpperCase()+s.slice(1);
const ask=(prompt,answer,b,c,tip,d)=>[prompt,d?[answer,b,c,d]:[answer,b,c],0,tip];
const gap=(line,a,b,c,tip,d)=>ask('Complete the sentence. '+line,a,b,c,tip,d);
const scenes=rows(`
sleepy|koala|rests|rested|quietly|in a gum tree
spotted|seal|dives|dived|quickly|beside the pier
hungry|duck|feeds|fed|eagerly|near the reeds
little|crab|hides|hid|safely|under a shell
playful|otter|slides|slid|smoothly|down the bank
grey|wolf|howls|howled|loudly|on a hill
tiny|ant|crawls|crawled|slowly|across a leaf
striped|tiger|pads|padded|softly|through the grass
young|emu|steps|stepped|carefully|over the log
tall|giraffe|stands|stood|quietly|by a tree
wild|pony|gallops|galloped|freely|along the shore
woolly|lamb|skips|skipped|happily|around the paddock
brave|diver|waves|waved|cheerfully|from the boat
tired|sailor|waits|waited|patiently|at the dock
skilled|drummer|plays|played|softly|behind the curtain
nervous|actor|bows|bowed|politely|on stage
local|baker|works|worked|carefully|in the kitchen
curious|pupil|looks|looked|closely|inside the jar
happy|toddler|laughs|laughed|loudly|in the bath
quiet|reader|sits|sat|comfortably|by the window
fast|runner|sprints|sprinted|easily|up the slope
proud|winner|smiles|smiled|broadly|on the podium
new|singer|performs|performed|beautifully|in the hall
busy|farmer|walks|walked|briskly|towards the barn
`);
const tasks=rows(`
Ivy|baker|iced|ice|round|cake|at dawn|the oven cooled
Hugo|tailor|mended|mend|torn|jacket|on Friday|the shop opened
Mila|pilot|landed|land|blue|plane|at noon|the fog lifted
Callum|builder|painted|paint|wooden|fence|last week|the rain stopped
Zara|painter|sketched|sketch|old|tower|after lunch|the sun rose
Otto|gardener|planted|plant|young|tree|in April|the frost ended
Hana|potter|shaped|shape|clay|bowl|at sunrise|the class arrived
Arlo|doctor|checked|check|new|chart|on Monday|the match ended
Priya|singer|recorded|record|new|song|last night|the studio opened
Jude|florist|wrapped|wrap|pink|rose|at midday|the order arrived
Layla|weaver|finished|finish|striped|rug|at sunset|the bell rang
Toby|sailor|raised|raise|white|flag|on Tuesday|the race began
Ines|printer|copied|copy|rare|map|in May|the ink dried
Kian|porter|lifted|lift|heavy|case|after school|the bus arrived
Alma|judge|awarded|award|gold|medal|on Saturday|the scores came in
Rory|driver|parked|park|red|van|before dinner|the gate opened
Anya|photographer|filmed|film|tiny|insect|last summer|the light changed
Eli|volunteer|cleaned|clean|empty|pool|at dusk|the swimmers left
Lara|musician|tuned|tune|old|violin|on Sunday|the guests arrived
Rafi|designer|folded|fold|paper|fan|after recess|the lesson began
Mina|carpenter|sanded|sand|rough|bench|last winter|the timber dried
Niko|diver|recovered|recover|lost|ring|in June|the tide turned
Ada|author|signed|sign|new|novel|on Wednesday|the doors opened
Remy|chef|chopped|chop|green|pepper|before lunch|the soup boiled
`);
const forms=rows(`
break|broke|broken|a stick
choose|chose|chosen|a winner
draw|drew|drawn|a dragon
eat|ate|eaten|the toast
find|found|found|a button
grow|grew|grown|peas
hide|hid|hidden|a coin
make|made|made|a mess
ride|rode|ridden|a scooter
see|saw|seen|a dolphin
take|took|taken|a photo
wear|wore|worn|a badge
write|wrote|written|a poem
throw|threw|thrown|a ball
give|gave|given|a talk
speak|spoke|spoken|to the class
`);
// Rotate the word sets independently of option order. The first sentence determines the form.
function make(skill,j){
  const [a,n,v,p,h,place]=scenes[j%scenes.length], base=v.slice(0,-1);
  const [name,job,did,doIt,adj,obj,when,event]=tasks[j%tasks.length];
  const who='The '+a+' '+n, group='the '+adj+' '+obj, line=who+' '+v+' '+place+'.';
  const pluralObj=obj+'s';
  const actor='the '+job, object='the '+obj, act=actor+' '+did+' '+object;
  const past=name+' '+did+' '+group+' '+when+'.';
  const [inf,was,part,rest]=forms[j%forms.length];
  const odd=j%2, type=j%3;
  switch(skill){
    case 'caps': return odd?
      ask('Which sentence about the '+n+' begins correctly?',line,line.toLowerCase(),line.replace('The','tHe'),'Begin a sentence with a capital letter.'):
      ask('Write the name correctly. I sat with '+name.toLowerCase()+'.',name,name.toLowerCase(),name[0].toLowerCase()+name.slice(1).toUpperCase(),'A person’s name begins with a capital letter.');
    case 'name': return ask('Which sentence uses a capital for the name '+name.toLowerCase()+'?', 'I see '+name+'.','I see '+name.toLowerCase()+'.','I see '+name[0].toLowerCase()+name.slice(1).toUpperCase()+'.','The first letter of '+name+' is a capital.');
    case 'stop':case 'end': {
      const question=skill==='end'&&odd, s=question?'Can the '+n+' '+base:who+' '+v;
      return ask(question?'Which question about the '+n+' is written correctly?':'Which telling sentence about the '+n+' ends correctly?',s+(question?'?':'.'),s+(question?'.':'?'),s+',',question?'A question asks for an answer. Use a question mark.':'A telling sentence ends with a full stop.');
    }
    case 'noun':return odd?ask('At work with a '+job+'. Which word names something you can touch?',obj,did,adj,'You can point to the '+obj+'.'):
      ask(who+' '+v+'. Which word names who or what does the action?',n,a,v,'The '+n+' does the action.');
    case 'verb':if(j%48>=24)return ask('Which action could you show? '+name+' will '+doIt+' '+object+'.',doIt,obj,name,'The verb follows will and tells what '+name+' plans to do.');
      return odd?ask('What does the '+n+' do? '+who+' '+v+'.',v,n,a,'You can show the action “'+base+'”.'):
      ask('Choose a doing word. The '+n+' ____ '+place+'.',v,a,n,'The word “'+v+'” tells what happens.');
    case 'pair':return ask('Choose a naming word followed by a doing word. '+line,n+' '+v,v+' '+n,a+' '+n,'“'+cap(n)+'” names something. “'+cap(v)+'” tells what it does.');
    case 'plural':return odd?gap('One '+obj+', three ____.',pluralObj,obj+'’s',obj,'This word names more than one.'):
      ask('Which group names just one thing in '+name+'’s picture?',(/^[aeiou]/.test(obj)?'an ':'a ')+obj,'two '+pluralObj,'many '+pluralObj,'A or an goes with one item.');
    case 'join':return odd?ask('You can take just one. Would you like the '+obj+' ____ the drum?','or','and','so','Use “or” for a choice.'):
      ask('Which sentence says '+name+' and Jo both took part?',name+' and Jo sang.',name+' sang without Jo.', 'Jo watched '+name+' sing.','“And” links the two singers.');
    case 'adj':return type===0?ask('Choose a describing word. I saw one ____ '+n+'.',a,v,n+'s','“'+cap(a)+'” tells us what the '+n+' is like.'):
      ask((odd?past:line)+' Which word describes the '+(odd?obj:n)+'?',odd?adj:a,odd?did:v,odd?obj:n,'A describing word tells us more about a noun.');
    case 'subject':return odd?ask(line+' Which whole group tells who or what does the action?',who,place,v+' '+place,'Include the little words and describing words before “'+n+'”.'):
      ask('Which group finishes this sentence? ____ '+v+' '+place+'.',who,cap(place),'Very '+h,'The action needs someone or something to do it.');
    case 'sentence':return odd?ask('Which is a whole sentence about the '+n+'?',line,who,cap(place),'The '+n+' does something. That makes a whole idea.'):
      ask('Put the words in order. '+v+' / '+n+' / The','The '+n+' '+v+'.','The '+v+' '+n+'.',cap(n)+' the '+v+'.','Tell who or what first, then say what happens.');
    case 'kind':return ask(odd?'Which sentence gives an instruction about the '+obj+'?':'Which sentence asks for an answer about the '+obj+'?',odd?cap(doIt)+' '+object+'.':'Can you '+doIt+' '+object+'?',odd?'Did you '+doIt+' '+object+'?':cap(doIt)+' '+object+'.',cap(act)+'.',odd?'A command tells someone what to do.':'A direct question asks for a reply.');
    case 'agree':if(j%4===1)return ask('Choose the present-tense sentence about one '+n+'.',who+' '+v+'.',who+' '+base+'.',who+' '+p+'.','The subject is one '+n+'. Use a singular present-tense verb.');
      return gap('Every day the '+n+(odd?' and a friend':'')+' ____ '+place+'.',odd?base:v,odd?v:base,'will '+base,odd?'Two joined subjects take the base verb.':'A single third-person subject takes the verb ending in s.');
    case 'past':return odd?gap('Yesterday we ____ '+rest+'.',was,inf,'will '+inf,'“Yesterday” calls for the past form of “'+inf+'”.'):
      ask('Which tells what '+name+' already did?',name+' '+did+' '+object+'.',name+' will '+doIt+' '+object+'.',name+' may '+doIt+' '+object+'.','“'+cap(did)+'” tells us the action happened in the past.');
    case 'future':return ask('Change the sentence to a future plan. '+cap(act)+'. Tomorrow '+actor+' ____ '+object+'.','will '+doIt,'will '+did,did,'Use will with the base form “'+doIt+'”.');
    case 'where':return ask((odd?cap(place)+', '+who.toLowerCase()+' '+p+'.':line)+' Which group tells where?',odd?cap(place):place,odd?who.toLowerCase():who,odd?p:v,'This group answers the question “Where?”');
    case 'time':return ask(past+' Which words tell when?',when,group,did,'“'+cap(when)+'” tells when the action happened.');
    case 'how':return ask(who+' '+p+' '+h+' '+place+'. Which word tells how?',h,a,p,'“'+cap(h)+'” describes the action. “'+cap(a)+'” describes the '+n+'.');
    case 'article': {
      if(j%4===1||j%4===2){
        const noun=adj+' '+obj, vowel=/^[aeiou]/.test(noun);
        return ask('Which group is written correctly for '+name+'?',(vowel?'an ':'a ')+noun,(vowel?'a ':'an ')+noun,'an a '+noun,'Listen to the first sound of the describing word.');
      }
      const noun=(odd?adj+' ':'')+obj, vowel=/^[aeiou]/.test(noun);
      return ask('Choose a or an. I chose ____ '+noun+'.',vowel?'an':'a',vowel?'a':'an','two','Listen to the first sound of “'+noun+'”. It starts with a '+(vowel?'vowel':'consonant')+' sound.');
    }
    case 'pronoun':if(j%4===1)return ask('Which sentence replaces “the '+obj+'” with a pronoun?', 'It was lost.', 'They were lost.', 'We were lost.', 'One object needs a singular pronoun.');
      return gap('Look at '+(odd?'the two '+pluralObj:'the '+obj)+'. ____ '+(odd?'are':'is')+' on the list.',odd?'They':'It',odd?'It':'They','We',odd?'Use “they” for more than one thing.':'“It” takes the place of one thing.');
    case 'pairs':if(j%4===1)return ask(name+' and Jo won. I waved to ____.','them','they','we','The pair comes after a preposition. Use the object form.');
      return ask('Replace the pair with one word. '+name+' and '+(odd?'I':'Kai')+' waved. ____ smiled too.',odd?'We':'They',odd?'They':'We','It',odd?'The speaker is part of the pair.':'Use a plural pronoun for the two other people.');
    case 'owner':return gap('The '+obj+' belongs to '+name+'. It is ____ '+obj+'.',name+'’s',name+'s',name+'s’','Add an apostrophe and s for one owner.');
    case 'many': {
      const plural=job+'s', owner=odd?plural+'’':job+'’s';
      return ask((odd?'Two '+plural+' share':'One '+job+' owns')+' a locker. Which label shows this?',owner+' locker',(odd?job+'’s':plural+'’')+' locker',plural+' locker',odd?'The plural already ends in s. Add an apostrophe after it.':'For one owner, put the apostrophe before the s.');
    }
    case 'ask':return ask('Choose the missing question word. ____ '+(type===0?did+' '+object+'? '+name+'.':'did '+name+' '+doIt+' '+object+'? '+(type===1?cap(when):'At the fair')+'.'),['Who','When','Where'][type],['When','Where','Who'][type],['Where','Who','When'][type],'Match the question to a '+['person','time','place'][type]+'.');
    case 'object':if(j%4===0)return ask('Which sentence uses the correct object pronoun for the speaker and '+name+'?', 'The coach chose us.', 'The coach chose we.', 'The coach chose me.', 'Include the speaker and the other person in the object form.');
      return gap(name+' and '+(odd?'I':'Jo')+' won. The judge handed ____ a prize. Use a pronoun for the winners.',odd?'us':'them',odd?'we':'they',odd?'our':'their','After “handed”, the winners are the object of the verb.');
    case 'group':return ask(past+' Which complete noun group names what '+name+' '+did+'?',group,adj+' '+obj,group+' '+when,'Include the determiner and adjective. Leave out the time phrase.',did+' '+group);
    case 'order':if(j%4===1)return ask(cap(event)+'. Later, '+act+'. Which happened last?',cap(act)+'.',cap(event)+'.','They happened at the same time.','Later marks the second event.');
      return ask((odd?cap(event)+' first. Then '+act+'.':cap(act)+' first. Then '+event+'.')+' Show the order. '+cap(act)+' ____ '+event+'.',odd?'after':'before',odd?'before':'after','because','Locate the earlier event. A time link keeps the order without inventing a cause.','although');
    case 'speech': {
      const tag=name+' said', quote='I can '+doIt+' '+object;
      return odd?ask('Which line correctly quotes '+name+'?',tag+', “'+quote+'.”',tag+' “'+quote+'.”',tag+', “'+quote+'”.','Use a comma after the reporting clause. The full stop belongs to the spoken sentence.',tag+', '+quote+'.'):
        ask('Put the reporting clause last. Which line correctly quotes '+name+'?', '“'+quote+',” said '+name+'.','“'+quote+'”, said '+name+'.','“'+quote+'” said '+name+'.','The comma belongs inside the closing quotation mark before the reporting clause.','“'+quote+'.” said '+name+'.');
    }
    case 'clause':case 'opening':{
      if(j%4===0)return ask('Which ending provides a main clause? Although '+event+', ____.',act,'during the break','after lunch','A main clause has a subject and a finite verb.', 'while everyone waited');
      const intro=(odd?'Once ':'After ')+event, main=cap(act)+'.';
      return (skill==='opening'||type===1)?
        ask(intro+', '+act+'. Which whole clause tells when?',intro,event,actor,'Include the linking word, subject and verb in the time clause.',did+' '+object):
        ask(intro+', '+act+'. Which part could stand alone as written?',main,intro,cap(object), 'The main clause states a complete event. The opening time clause depends on it.','When '+name+' arrived');
    }
    case 'cause':if(odd)return ask('Show a result. '+name+' worked carefully, ____ the '+obj+' was ready on time.', 'so','because','but','A result follows from the action that came first.','unless');
      return ask('The '+obj+' needed attention. '+name+' was asked to '+doIt+' it. Which link explains the request? '+name+' was asked to help ____ '+object+' needed attention.','because','before','although','The reason follows the action. Use a link that answers “why?”','unless');
    case 'link':{
      if(j%48>=24&&odd)return ask('“'+cap(act)+'. This took an hour.” What does “This” refer to?', 'The work of the '+job,'Just '+object,'A new hour','A pronoun can point back to a whole action or idea.','Another worker');
      if(j%4===1)return ask('Which sentence adds an example to “There was plenty to do at the fair”?','For example, '+name+' helped '+actor+'.','Instead, '+name+' went home.','However, '+name+' was bored.','A specific activity illustrates the general claim.','As a result, '+name+' was tired.');
      if(j%4===2)return ask('The first paragraph describes how '+name+' made a plan. Which opening takes us to the next stage?', 'With the plan ready, '+name+' began work.', 'Earlier, '+name+' had no plan.', 'Before planning, '+name+' asked for help.', 'The completed plan links back to the first paragraph and moves the story forward.', 'For years, '+name+' had dreamed of a plan.');
      const lead=['We expected a long delay. ____ '+name+' finished early.','The '+obj+' was ready ahead of time. ____ we could begin early.','Our first helper finished on time. ____ '+name+' met the deadline.'][type];
      const links=['Yet','As a result,','Similarly,'];
      return ask('Show '+['an unexpected outcome','a consequence','a parallel'][type]+'. '+lead,links[type],links[(type+1)%3],links[(type+2)%3],'The link must signal '+['a contrast with the prediction','what followed from the early finish','a matching outcome'][type]+'.','For instance,');
    }
    case 'relative':return odd?
      ask('Complete the relative clause. '+name+', ____ '+did+' '+object+', was interviewed.','who','which','whose','The missing word is the subject of a clause describing a person.','where'):
      ask('Which noun is described by “that '+name+' '+did+'”? The '+obj+' that '+name+' '+did+' appears in our exhibition.',obj,'exhibition',name,'The defining clause singles out one '+obj+'.','our');
    case 'modal':return ask(['Use the modal that grants permission.','The safety rule is compulsory.','The evidence is uncertain. Express a possibility.'][type]+' '+cap(actor)+' ____ '+doIt+' '+object+'.',['may','must','might'][type],['must','might','will'][type],['shall','could','must'][type],['“May” grants permission.','“Must” makes the action compulsory.','“Might” leaves the outcome open.'][type],['will','may','shall'][type]);
    case 'voice':case 'agent': {
      const passive=cap(object)+' was '+did+' by '+actor+'.', active=cap(act)+'.';
      if(skill==='agent'&&odd)return ask(passive+' Who or what performed the action?',cap(actor),cap(object),'The reader','The phrase beginning with “by” identifies the agent.','No agent is given.');
      return odd?ask('Change to active voice without changing the facts. '+passive,active,cap(actor)+' will '+doIt+' '+object+'.',cap(actor)+' had '+did+' '+object+'.','Keep the simple past and place the agent first.',cap(object)+' '+did+' '+actor+'.'):
      ask('Change to passive voice and keep the tense. '+active,passive,cap(actor)+' was '+did+' by '+object+'.',cap(object)+' will be '+did+' by '+actor+'.','Keep the receiver first and use the simple past of be with a past participle.',cap(object)+' had been '+did+' by '+actor+'.');
    }
    case 'extra':{
      const s=cap(actor), mid='who had just arrived', end=did+' '+object+'.';
      return ask('The reader already knows which '+job+' is meant. Set off the extra comment.',s+', '+mid+', '+end,s+' '+mid+', '+end,s+', '+mid+' '+end,'Both boundaries of an interruption need punctuation. Read the sentence without the extra words.',s+' who, had just arrived, '+end);
    }
    case 'perfect':if(j%4===1)return ask('Choose the simple past without a helping verb. Last week '+name+' ____ '+rest+'.',was,inf,'has '+part,'A finished event at a stated past time needs the simple past.','will '+inf);
      return odd?ask('Put the work earlier than another past event. By the time '+event+', '+actor+' ____ '+object+'.','had '+did,'has '+did,'will '+doIt,'The past perfect marks the action completed before the later past event.', 'is going to '+doIt):
      ask('Use the present perfect. '+name+' ____ '+rest+' already.','has '+part,'had '+part,'have '+part,'Use has with a singular name and the past participle “'+part+'”.',inf);
    case 'tense':return ask('Both actions are finished. '+name+' arrived and ____ '+object+'.',did,'will '+doIt,doIt,'“Arrived” sets the past time. The second verb must match.', 'has to '+doIt);
    case 'economy':if(odd)return ask('Remove a repeated idea. “'+name+' made a plan in advance for the '+obj+'.”', name+' planned for the '+obj+'.',name+' completed the '+obj+'.', name+' avoided planning for the '+obj+'.','Planning already involves thinking ahead.',name+' forgot the '+obj+'.');
      return ask('Edit for brevity. Keep the action, the person and the time. “'+cap(when)+', '+name+' '+did+' '+object+' in person personally.”',cap(when)+', '+name+' personally '+did+' '+object+'.',name+' personally '+did+' '+object+'.',cap(when)+', someone '+did+' '+object+'.','The shorter version keeps who, when and what. One expression of personal involvement is enough.',cap(when)+', '+name+' planned to '+doIt+' '+object+'.');
    case 'condition':if(j%4===1)return ask('The '+job+' cannot start without permission. Which sentence keeps this condition?',cap(actor)+' must wait unless permission is granted.',cap(actor)+' must wait if permission is granted.',cap(actor)+' needs no permission.','Permission is necessary before work can begin.');
      return odd?ask('Keep the meaning. “If '+name+' does not agree, we will postpone the show.” ____ '+name+' agrees, we will postpone the show.','Unless','If','Because','Unless means “if … not”. The negative is already built in.','Whenever'):
      ask('Use the usual form for a possible future event. If '+name+' ____ '+object+' tomorrow, we will celebrate.',doIt==='sketch'?'sketches':doIt==='finish'?'finishes':doIt+'s','will '+doIt,'would '+doIt,'The condition takes a simple present verb even though the outcome is in the future.',doIt);
    case 'whose':if(j%4===1)return ask('Which question asks about the owner of the '+obj+'?', 'Whose '+obj+' is this?', 'Who’s looking at the '+obj+'?', 'Who’s holding the '+obj+'?', 'The possessive form asks about ownership. Holding something does not establish ownership.');
      return odd?ask('Fill the gap with one word. ____ going to '+doIt+' '+object+' today?','Who’s','Whose','Whom','The missing expression means “Who is”.','Whos'):
      ask('One '+obj+' was left in the hall. ____ '+obj+' is this?','Whose','Who’s','Whom','The question asks about ownership.','Whos’');
    case 'modifier':if(odd)return ask('Repair the opening. “Looking through the window, the '+obj+' caught my attention.” Which ending makes the person looking the subject?', 'I noticed '+object+'.',cap(object)+' was there.', 'There was '+object+'.','The person looking must be the subject of the next clause.', 'My attention turned to '+object+'.');
      return ask('The '+job+' was working alone. Complete the sentence so the opening phrase describes the right person. While working late, ____.',act,object+' needed attention','the lights went out','The subject after the comma must be the person working late.','a delay was reported');
    case 'report':return ask(name+' wrote, “I saw '+actor+' '+doIt+' '+object+' after '+event+'.” Which report sticks to the observation?',cap(event)+'. Then '+act+'.',cap(act)+' because '+event+'.',cap(act)+' before '+event+'.','The witness gave an order of events. The cause and quality of the work are unknown.',cap(act)+' badly after '+event+'.');
    case 'head':if(j%4===1)return ask('Find the word that controls the verb in “Each of the '+pluralObj+' needs a label.”','Each',pluralObj,'label','The singular head controls the verb despite the plural noun in the of phrase.','of');
      return ask('Use the present tense. '+(odd?'The drawings of the '+obj:'A collection of '+pluralObj)+' ____ on display.',odd?'are':'is',odd?'is':'are','were','Ignore the phrase beginning with “of”. The head noun is '+(odd?'plural.':'singular.'),'was');
    case 'list':return ask('Which list includes the '+n+' and uses commas correctly?', 'We saw one '+n+', a robin and a mouse.','We saw one '+n+' a robin, and a mouse.','We saw, one '+n+' a robin and a mouse.','Separate the first two items with a comma.','We saw one, '+n+', a robin and a mouse.');
    case 'contract':return odd?ask('Write the short form in “'+name+' did not '+doIt+' '+object+'.”','didn’t','did’nt','didnt’','An apostrophe takes the place of the missing o.','doesn’t'):
      ask('Expand the contraction. “'+name+' won’t '+doIt+' '+object+'.”','will not','was not','would not','“Won’t” is the irregular short form of “will not”.','is not');
    case 'preposition':return ask(line+' Which word begins the group showing position?',place.split(' ')[0],v,n,'The preposition begins the place phrase “'+place+'”.',a);
    case 'precise':return ask('A record about the '+obj+' must say exactly who did what and when. Which entry contains all three details?',past,name+' '+did+' something '+when+'.','Someone '+did+' '+group+' '+when+'.','Keep the specific person, object, action and time.', name+' '+did+' '+group+'.');
    case 'parallel':if(j%4===1)return ask('Repair the uneven list in '+name+'’s notes. “Be calm, polite and show patience.”','Be calm, polite and patient.','Be calm, polite and with patience.','Be calm, politeness and patient.','Use three adjectives after be.','Be calm, politely and patient.');
      if(j%4===2)return ask(name+' wants a heading with three matching noun groups. Choose one.', 'The plan, the cost and the result', 'Planning, the cost and what happened','The plan, to pay and the result','Each item needs a noun as its head.','How to plan, the cost and results');
      return odd?ask('Complete the list for the '+job+'. Our jobs included sorting files, checking dates and ____.','helping '+name,'help '+name,'to help '+name,'The activities are listed in matching -ing forms.',name+' was helped'):
      ask('Balance both halves. '+name+' will either '+doIt+' '+object+' or ____ tomorrow.','train another '+job,'training another '+job,'to train another '+job,'The two verbs share “will”. Both take the base form.','another '+job+' is trained');
    case 'scope':if(odd)return ask('In “'+name+' nearly finished the job”, which meaning does “nearly” give?',name+' came close to finishing.',name+' finished late.',name+' finished without help.','The adverb places the action just short of completion.',name+' did the job twice.');
      return ask('The '+job+' was the sole person to act. Which sentence puts “only” immediately before the person?', 'Only '+act+'.',cap(actor)+' '+did+' only '+object+'.',cap(actor)+' '+did+' '+object+' only yesterday.','Place the focusing adverb directly before the group it limits.',cap(actor)+' '+did+' '+object+' only once.');
    case 'boundary':return odd?ask('Join two complete thoughts with a single mark that links them closely. '+cap(event)+' □ '+act+'.',';',',','’','Both sides are independent clauses. A semicolon can join them without a conjunction.','-'):
      ask('Which sentence introduces the details with a colon?',name+' needs two things: a pencil and a ruler.',name+' needs: a pencil and a ruler.',name+' needs a pencil: and a ruler.','The words before the colon should form a complete introduction.',name+': needs a pencil and a ruler.');
    case 'qualify':return ask('A survey reached only '+(j+4)+' visitors. All liked the '+obj+'. Which conclusion stays within the evidence?', 'All respondents liked the '+obj+'.','Every visitor liked the '+obj+'.','The '+obj+' was the most popular exhibit.','The results apply to the people who responded. They do not rank the exhibits or cover everyone.','No other visitor liked the '+obj+'.');
    case 'attribute':return ask(name+' reported that '+act+'. Which sentence names the source and keeps the claim unchanged?','According to '+name+', '+act+'.','According to the '+job+', '+name+' '+did+' '+object+'.',cap(act)+' brilliantly.','Keep the original source and report the same event without adding judgement.',name+' denied that '+act+'.');
    case 'tone':return ask('Which request to '+name+' is polite and specific?', 'Could you please '+doIt+' '+object+' by Friday?', 'Do something about it!', 'Why do you never '+doIt+' '+object+'?', 'A courteous request names the action, the object and the deadline.', 'Sort out that thing sometime.');
    case 'drama':if(odd)return ask('“Wait, '+name+'!” What job does the comma do?', 'It separates the person addressed.', 'It joins two sentences.', 'It separates items in a list.', 'The name identifies the listener directly.','It marks a missing letter.');
      return ask('In a play, '+name+' says, “I was about to '+doIt+' '+object+'—” and another character speaks. What does the dash suggest?', 'An interruption','A quiet setting','A complete explanation','The line breaks off as another voice cuts in.','A change to reported speech');
    case 'figurative':return ask('“The '+obj+' whispered a secret to '+name+'.” Which technique gives an object a human action?', 'Personification','A literal description','A comparison using like','A non-human thing is given the human ability to whisper.','A direct command');
    case 'nominal': {
      const [verb,noun,quality,wrong]=rows(`decide|decision|decisive|decisively
approve|approval|approved|approvingly
refuse|refusal|refused|firmly
expand|expansion|expanded|widely
arrive|arrival|arrived|early
inspect|inspection|inspected|closely
depart|departure|departed|quickly
explain|explanation|explained|clearly
protect|protection|protective|protectively
select|selection|selective|selectively
inform|information|informed|fully
react|reaction|reactive|strongly
investigate|investigation|investigated|carefully
agree|agreement|agreed|readily
respond|response|responsive|promptly
reduce|reduction|reduced|greatly
revise|revision|revised|carefully
discover|discovery|discovered|recently
create|creation|creative|creatively
admit|admission|admitted|freely
propose|proposal|proposed|formally
examine|examination|examined|closely
predict|prediction|predictive|accurately
conclude|conclusion|conclusive|conclusively`)[j%24];
      return ask('Turn “'+verb+'” into a noun. The report mentioned the ____.',noun,quality,verb,'The noun “'+noun+'” lets us refer to the action or its result as a thing.',wrong);
    }
    default: throw Error('Unknown grammar task '+skill);
  }
}

// Paired cards use unrelated settings and different ways to demonstrate each skill.
// Each row is a practice question followed by its timed counterpart.
const papers={
K:rows(`
Which word tells what a bell does?|rings|bell|big|Rings tells the action.|A hen pecks. What does it do?|pecks|hen|a|Pecks is what the hen does.
I can ____ my hands.|clap|red|two|Clap is something you can do.|Pick the doing word. Rain falls.|falls|rain|wet|Falls tells what happens.
What can you do with a pencil?|draw|long|desk|Draw is an action.|Which word is an action?|kick|boot|foot|You can kick a ball.
The baby smiles. Find the action.|smiles|baby|the|Smiles tells what the baby does.|A drum can ____.|boom|round|big|Boom is a sound a drum can make.
Which word tells what feet can do?|stamp|shoes|socks|You can stamp your feet.|We ____ a song.|sing|blue|loud|Sing tells what we do.
Which is the name of a toy?|doll|soft|small|A doll is a toy.|Which word names a thing?|cup|hot|full|You can hold a cup.
Find the animal name. A pig rolls.|pig|rolls|a|Pig is the name of an animal.|Which name belongs to an animal?|goat|eats|brown|A goat is an animal.
Which word names a place?|park|green|tall|A park is somewhere you can go.|Which word names a person?|nurse|helps|kind|Nurse is the name of a job.
Who can fix a tooth?|dentist|chair|tooth|A dentist is a person.|Who can drive a bus?|driver|wheel|seat|A driver is a person.
Which word names something you can eat?|plum|sweet|round|Plum names a fruit.|Pick the name of a thing you can wear.|scarf|warm|long|Scarf names a piece of clothing.
Which word tells a colour?|pink|sock|rolls|Pink tells us how something looks.|Which word describes a leaf?|green|tree|falls|Green tells us its colour.
Choose a word that tells size. A ____ fish.|tiny|swims|fin|Tiny means very small.|How can a pillow feel?|soft|bed|sleep|Soft describes how it feels.
A tall tree grows. Which word tells its size?|tall|tree|grows|Tall tells its height.|A wet towel drips. What is the towel like?|wet|towel|drips|Wet describes the towel.
Find a describing word for snow.|cold|land|melts|Cold tells how snow feels.|Pick the word that tells a shape.|round|plate|spins|Round tells the shape.
A noisy truck stops. Which word tells how it sounds?|noisy|truck|stops|Noisy describes the sound.|Choose a word that describes soup.|hot|spoon|eat|Hot tells how the soup feels.
Which tells a whole idea?|A bee hums.|A bee|In the sun|We know who and what happens.|Which is a whole sentence?|Birds fly.|The birds|In a nest|The birds do something.
Finish the thought. My bell ____|rings.|the|a|Rings finishes the thought.|The moon ____|shines.|a|my|Shines tells what the moon does.
Which group tells us how many?|five ducks|wet ducks|little ducks|Five gives a number.|Which words tell us about a number?|three boats|fast boats|big boats|Three tells how many.
Who sings in “Dad sings”?|Dad|sings|song|Dad is the person doing it.|Who eats in “The pig eats”?|the pig|eats|food|The pig does the eating.
The cup is on a mat. Which words tell where?|on a mat|the cup|is|The mat tells us where to look.|Which part tells where? A bee rests in a flower.|in a flower|a bee|rests|The flower is the place.
Pick the right start. ____ can hop.|We|we|wE|Start with a capital W.|Which starts correctly?|Birds sing.|birds sing.|bIrds sing.|Start with a capital B.
Which telling sentence about the '+n+' ends correctly?|A leaf fell.|A leaf fell,|A leaf fell|A dot ends the thought.|Choose the finished sentence.|It is hot.|It is hot|It is hot,|A full stop ends this statement.
Which is written correctly?|Ben and I play.|Ben and i play.|Ben and l play.|Use a capital when you mean yourself.|Pick the correct sentence.|I like milk.|i like milk.|l like milk.|The word for yourself is always a capital I.
Which line has a full stop in the right place?|We eat rice.|We. eat rice|We eat. rice|End the whole idea with a dot.|Where does the dot belong?|Fish swim.|Fish. swim|.Fish swim|The telling sentence ends after the action.
Which name is written correctly?|Kim|kim|kIm|A name begins with a capital K.|Choose the right way to write a name.|Ari|ari|aRi|Ari starts with a capital A.
`),
n3:rows(`
Which whole group does the digging? Three muddy puppies dug a hole.|Three muddy puppies|muddy puppies dug|dug a hole|Include the number and description with the noun.|Which is the complete predicate? The old clock chimed at noon.|chimed at noon|the old clock|at noon|The predicate includes the verb and its time phrase.
Finish with a word that tells how. The nurse spoke ____.|gently|gentle|gentleness|The adverb describes the way she spoke.|The train arrived late. Which word tells when?|late|train|arrived|Late adds timing to arrived.
Which line asks a question correctly?|Can fish hear?|Can fish hear.|can fish hear?|Start with a capital and end a direct question with a question mark.|What should replace the square? Will our team play today □|a question mark|a comma|a full stop|The speaker is asking for an answer.
Write “cannot” in its short form. We ____ come today.|can’t|cant’|ca’nt|The missing letters are replaced by an apostrophe.|Which two words make “we’ve”?|we have|we are|we were|The apostrophe stands in for ha.
The river rose, so we moved our tent. What caused the move?|The water level increased.|The tent was old.|We moved the tent.|The idea before “so” gives the reason.|Show a result. The path was blocked, ____ we turned back.|so|yet|or|Turning back follows from the blockage.
Kai gave the balloons to Nan. She thanked him. Who does “him” stand for?|Kai|Nan|the balloons|Kai is the person Nan thanked.|The drums were loud. ____ woke the baby.|They|It|He|Drums is plural, so use a plural pronoun.
One rabbit owns a hutch. Choose the correct label.|the rabbit’s hutch|the rabbits’ hutch|the rabbits hutch|Use ’s for one owner.|The scarf belongs to Lin. Which phrase is right?|Lin’s scarf|Lins’ scarf|Lins scarf|Add an apostrophe and s to the name.
Choose a correctly punctuated list.|We need clay, glue and paint.|We need, clay glue and paint.|We need clay glue and paint.|Separate the first two items with a comma.|Where should the missing comma go in “We grew beans peas and corn”?|after beans|after grew|after and|The comma marks the boundary between the first two vegetables.
Which line gives an instruction?|Turn the handle.|Is it safe?|The handle turns.|An instruction tells someone what to do.|Which sentence shows strong surprise?|What a huge wave!|The tide is low.|Is the sea calm?|The exclamation shows strong feeling.
Change to the past. Each day we see a lizard. Yesterday we ____ one too.|saw|seen|will see|See has an irregular past form.|Choose the future action. Next month we ____ our play.|will perform|performed|have performed|The performance is still to come.
`),
n5:rows(`
The musician whose flute broke borrowed mine. Which noun does the relative clause describe?|musician|flute|mine|The clause identifies the musician by the broken instrument.|Choose the missing word. The reef, ____ shelters many fish, is protected.|which|who|whose|The extra clause describes a thing.
The forecast is uncertain. A storm ____ reach the coast.|might|will definitely|cannot possibly|Might leaves both outcomes open.|Which sentence offers advice?|You should rest.|You must leave.|You may enter.|Should recommends an action.
Which sentence puts the receiver first?|The mural was painted by Zoe.|Zoe painted the mural.|Zoe began painting.|In the passive form the mural receives the action.|The bell was rung by the captain. Keep the same tense in active voice.|The captain rang the bell.|The bell rang the captain.|The captain rings the bell.|Use the simple past and make the captain the subject.
Both events happened in order. First we measured the cloth. ____, we cut it.|Next|Nevertheless|Instead|Next signals a later step.|Link a cause to its result. The ramp was icy. ____, it was closed.|Consequently|Similarly|In contrast|Closing the ramp followed from the ice.
Which sentence correctly separates the opening time clause?|When the fog lifted, we left.|When, the fog lifted we left.|When the fog, lifted we left.|The comma follows the complete time clause.|Choose the correctly punctuated list.|Pack soap, socks and sandals.|Pack, soap socks and sandals.|Pack soap socks and sandals.|A comma separates the first two items.
Three musicians share a room. Which label shows this?|the musicians’ room|the musician’s room|the musicians room|A regular plural owner takes an apostrophe after the s.|One fox has several cubs. Choose the right phrase.|the fox’s cubs|the foxes’ cubs|the foxes cubs|Count the owners, then place the apostrophe.
Pick the link that introduces an example. Many seeds float. ____, coconuts travel by sea.|For instance|On the contrary|As a result|A coconut illustrates the general statement.|The ticket was cheap. ____, it included lunch. Add a second benefit.|In addition|Instead|Nevertheless|Both details support the same point.
Complete a possible future condition. If the creek ____ tonight, we will move camp.|rises|will rise|would rise|Use a simple present verb in the condition.|Keep the meaning of “If you do not register, you cannot vote.” ____ you register, you cannot vote.|Unless|While|Because|Unless includes the negative condition.
Choose the sentence that marks extra information on both sides.|Omar, our guide, waved.|Omar our guide, waved.|Omar, our guide waved.|A pair of commas encloses the extra description.|Remove the extra detail. The violin (a family heirloom) survived the fire.|The violin survived the fire.|A family heirloom the fire.|The violin a family survived.|Keep the main subject and its action.
Which clause can stand alone?|The audience cheered.|Whenever the audience cheered|Because the audience cheered|A main clause expresses a complete idea.|Choose the dependent clause in “The ducks scattered when the whistle blew.”|when the whistle blew|the ducks scattered|the whistle|When introduces the time clause.
Choose the head noun in “those four ancient stone pillars”.|pillars|stone|ancient|All the other words add detail about the pillars.|Which whole noun group is the object? We photographed two rare orchids.|two rare orchids|rare orchids|photographed two|Include the number with the description and noun.
Which question is punctuated correctly?|“Are we late?” asked Ed.|“Are we late”? asked Ed.|“Are we late,” asked Ed.|The question mark belongs to the words spoken.|Which line quotes the speaker correctly?|Nia said, “Go now.”|Nia said “Go now”.|Nia said, Go now.|A comma introduces the direct speech. Include its punctuation inside the quotation marks.
Keep the account in the past. I opened the lid and ____ inside.|looked|look|will look|The two actions took place together in the past.|Which line keeps a consistent future tense?|We will pack and leave.|We will pack and left.|We packed and will leave yesterday.|Both verbs share the future marker.
Which ending explains the delay? The concert started late ____.|because a string broke|although we were ready|when the clock struck eight|The broken string explains why the concert was delayed.|Which sentence clearly names the result of the leak?|The pipe burst, so the floor flooded.|The pipe burst before noon.|The pipe burst while I slept.|The link so introduces the consequence.
Which phrase tells how? With great patience, the vet untied the knot.|With great patience|the vet|the knot|The phrase describes the manner of the action.|Choose a phrase telling where. We practised ____.|behind the gym|after lunch|with care|The gym gives a location.
Report the statement using a past-tense verb. “I am hungry,” said Ana.|Ana said she was hungry.|Ana said I was hungry.|Ana asked if she was hungry.|The speaker’s I becomes she in the report.|Which tells the reader Ben’s exact words?|Ben said, “I agree.”|Ben agreed with us.|Ben said that he agreed.|Quotation marks identify speech word for word.
Which word is a verb in “We water the seedlings daily”?|water|seedlings|daily|Water names the action in this sentence.|In “The band played brilliantly”, which word modifies the verb?|brilliantly|band|played|It describes how the band played.
Which line warns someone urgently?|Stand back!|Is it safe?|The gate is shut.|The exclamation gives force to the warning.|Which sentence marks ownership correctly?|The owl’s wing healed.|The owls wing healed.|The owl wing’s healed.|The wing belongs to one owl.
Choose the correct ending for a spoken statement followed by a speaker tag.|“It fits,” said Jo.|“It fits” said Jo.|“It fits”, said Jo.|The comma goes inside the quotation marks.|Choose a correct reply to “Who won?”|“We did!” shouted Ali.|“We did”! shouted Ali.|“We did!,” shouted Ali.|An exclamation mark inside the quotation ends the spoken words.
A paragraph lists problems. Which opening signals a shift to solutions?|Despite these difficulties, we have a plan.|Another difficulty is cost.|For example, the roof leaks.|Despite marks a change of direction.|Which opening links a second paragraph giving a similar result?|Likewise, the second pond dried up.|By contrast, the other pond was full.|Instead, the team went home.|Likewise signals a matching outcome.
`),
oc:rows(`
Choose the word that makes the outcome surprising. ____ the lock was rusty, the key turned easily.|Although|Because|Unless|The smooth turn goes against expectations.|Preserve the contrast. The bus arrived early. ____, we missed the start.|Even so|For this reason|Similarly|The second fact is unexpected.
Which group needs another clause to finish its meaning?|Unless the gate is locked|The guard has arrived.|The key has vanished.|Unless sets a condition and leaves its outcome open.|Complete the sentence. While the kettle boiled, ____.|we set the table|before breakfast|a pile of cups|The sentence needs a main clause containing a verb.
Choose the full subject. All six silver spoons in the drawer were missing.|All six silver spoons in the drawer|silver spoons|in the drawer|Keep all the words that identify the missing items.|Which word controls the verb in “The lid of the jar of seeds is loose”?|lid|seeds|loose|The head noun comes before the of phrase.
Retain the question inside the quotation. Which line works?|“Is it deep?” asked Rui.|“Is it deep,” asked Rui?|“Is it deep”? asked Rui.|The spoken words form the question.|Choose the correctly punctuated command.|“Stop!” cried Pat.|“Stop”! cried Pat.|“Stop!,” cried Pat.|An exclamation mark needs no second comma.
At yesterday’s rehearsal, Jo tuned the flute and ____ a scale.|played|plays|will play|Match the finished action in the first part.|Keep both events in the past while showing the earlier one. By the time I rang, they ____ home.|had gone|have gone|will go|The past perfect shows an earlier past event.
Which sentence gives a cause for the delay?|We waited because a cart blocked the road.|We waited until noon.|We waited beside the gate.|Because introduces an explanation.|The battery failed. ____ the clock stopped. Show a consequence.|As a result,|In comparison,|For example,|The second event follows from the failure.
Which phrase expresses manner? After dinner, Kai packed the lens with great care.|with great care|after dinner|the lens|Manner tells how an action happens.|Choose the phrase that answers “how often”.|twice a fortnight|behind the shed|in silence|Frequency describes how regularly something happens.
Show a condition for entry. You may enter ____ you show your pass.|provided that|even though|as if|The pass is a requirement.|Which sentence expresses a contrast rather than a cause?|Though the room was tiny, it felt spacious.|The room felt cool because it was shaded.|The room grew quiet when we arrived.|Though introduces an unexpected outcome.
In “Those swimmers train hard”, what job does “hard” do?|It modifies train.|It names a thing.|It describes swimmers directly.|It tells how the swimmers train.|Which sentence uses “light” as a verb?|Please light the candle.|This parcel is light.|The light faded.|In the command it is an action.
Which sentence uses an apostrophe for missing letters?|The boat isn’t ready.|The boat’s sail tore.|The boats’ ropes tangled.|The short form expands to is not.|Which line separates a name used in direct address?|Come here, Dee.|Come, here Dee.|Come here Dee,|Separate the person addressed from the command.
Tighten “The two paths joined together at the creek” without losing meaning.|The two paths joined at the creek.|The two paths ran near water.|One path ended at the creek.|Joined already expresses coming together.|Which revision removes repetition from “We returned back at dawn”?|We returned at dawn.|We travelled at dawn.|We returned later.|The verb already conveys coming back.
Choose the present tense. A box of spare keys ____ in the office.|remains|remain|were kept|Box is the singular subject.|Which verb agrees? The two lamps beside the sofa ____ new bulbs.|need|needs|has needed|The plural subject is lamps.
If an author rewrites a chapter, what happens?|The author writes it again.|The author writes it early.|The author refuses to write it.|The prefix re- marks repetition.|Which word means “judge before knowing the facts”?|prejudge|misjudge|readjust|Pre- means in advance.
Choose the correct pair. ____ leaving ____ shoes outside.|They’re / their|Their / there|There / they’re|The first gap means they are. The second shows ownership.|Which word fits? The school changed ____ timetable.|its|it’s|its’|The possessive determiner has no apostrophe.
Which line punctuates a statement before its speaker tag?|“All clear,” said Noor.|“All clear”, said Noor.|“All clear.” said Noor.|Keep the separating comma inside the closing quotation mark.|Which line correctly places the reporting clause first?|The pilot said, “Take your seats.”|The pilot said “Take your seats”.|The pilot said, Take your seats.|A comma introduces the quoted sentence.
The first paragraph describes noisy traffic. Which opening contrasts the next location?|Across the park, however, it was silent.|Another engine roared.|The trucks were noisy too.|The change to silence sets up a contrast.|Choose a link that introduces evidence for a claim.|For instance, our tally rose from six to nine.|In contrast, nobody replied.|Meanwhile, lunch began.|The tally is a specific supporting example.
Which hikers stopped? “The hikers who had blisters stopped.”|Those with blisters|All hikers regardless of injury|Only those without blisters|The defining clause selects a particular group.|The tutor ____ notes we borrowed called today.|whose|who|which|The missing word marks ownership inside the relative clause.
The trip is optional. Which notice makes that clear?|Students may join the trip.|Students must join the trip.|Students are required to join.|May allows a choice.|Which claim is the most cautious?|The new route might save time.|The new route will save time.|The new route always saves time.|The modal leaves room for uncertainty.
The last paragraph described the benefits. Add a further benefit.|Moreover, the repairs cost less.|Nevertheless, the work was slow.|In contrast, demand fell.|Moreover adds supporting information.|Which link draws a conclusion from several findings?|Taken together, these results support the plan.|For example, one child walked.|Meanwhile, the gates opened.|The opening combines several pieces of evidence.
Which has the same meaning as “Unless the weather clears, we will cancel”?|If the weather does not clear, we will cancel.|If the weather clears, we will cancel.|We will cancel whatever happens.|The condition includes a negative.|Choose the usual verb form for an imagined situation. If I ____ a bird, I would fly above the cliffs.|were|will be|am|Were marks an imagined condition in formal English.
`)
};
const kinderRules=[
  'A doing word tells what happens. Try acting it out.',
  'A naming word tells us who or what something is.',
  'A describing word tells what something is like.',
  'A whole sentence tells us who or what and gives a complete idea.',
  'Start a sentence and a name with a capital. End a telling sentence with a full stop.'
];
const examRules={
  lunch:['Where is the canteen[?]','A direct question asks for an answer.'],
  cricket:['[Even though] the pitch was damp, play began.','A contrast links two ideas that pull in opposite directions.'],
  cycles:['The [riders’] helmets hung on hooks.','Count the owners before placing the apostrophe.']
};
const toCard=([prompt,options,k,tip])=>({prompt,options,answer:options[k],tip});
export function independent(q,course,index){
  const [p,a,b,c,why,t,x,y,z,reason]=papers[course][index];
  const [model,rule]=examRules[q.note]||[q.model,course==='K'?kinderRules[Math.floor(index/5)]:guide(q.note)];
  return {...q,transfer:true,kind:'Worked example',model,text:plain(model),rule,clue:hint(q.note),
    prompt:p,options:[a,b,c],answer:a,tip:why,
    assessment:{art:q.art,title:q.title,note:q.note,kind:'Grammar in context',text:'',prompt:t,options:[x,y,z],answer:x,tip:reason}};
}
const plain=s=>s.replace(/[\[\]{}]/g,'');

// One line per year, indexed by the existing lesson number. A slash alternates related skills.
const skills={
  1:'caps stop noun verb plural verb pair join adj subject end agree past where sentence pairs adj/verb/noun/sentence/end/agree/time/past/where name article plural pronoun owner time join ask verb',
  2:'kind adj pronoun past join/cause past/tense past/future list subject/sentence adj/pair end/list caps/end plural pronoun future/past adj',
  3:'subject future/past/tense how preposition contract/owner cause/link end/list/caps pairs/pronoun owner/many adj/how/verb/preposition/noun adj subject end agree past where sentence pairs how many subject/how/agree/order/owner/where/group/kind/past group object order future speech kind',
  4:'clause opening/clause/order group speech tense cause/link/order where/how/time speech clause/link/condition adj/how/verb speech/list/end precise/tense agree/tense nominal contract speech link',
  5:'relative modal agent/voice link list/extra/boundary link many/speech/list/boundary condition extra opening order/cause head speech voice modal extra perfect economy modal/relative/condition/head/perfect/order/voice/speech/extra condition link whose relative many perfect modifier report/order',
  6:'clause/opening/link voice head boundary/drama link/pairs qualify/modal nominal parallel clause/link/relative figurative/tone/precise qualify/link/attribute precise/voice/nominal attribute/report tone/link/qualify drama/speech/modifier qualify/parallel/report head relative/extra perfect/tense modifier object/pairs/whose parallel speech/report boundary/extra condition modal/qualify voice nominal scope/how link/order many/whose/contract economy/precise/head/modifier'
};
const skillAt=(y,i)=>skills[y].split(' ')[i].split('/');
const rules={
  caps:'Start sentences and names with capital letters.',name:'Begin a person’s name with a capital letter.',
  stop:'A telling sentence ends with a full stop.',end:'Read for meaning. A question asks for an answer. A statement tells you something.',
  noun:'A noun names a person, place, animal or thing.',verb:'A verb can tell us what someone or something does.',
  pair:'A noun names something. A verb can show what it does.',plural:'For many naming words, add s to name more than one.',
  join:'A joining word can include both things or offer a choice.',adj:'An adjective describes a noun. Ask what the person or thing is like.',
  subject:'Find the action, then ask who or what does it. Include all the words that belong with that noun.',
  sentence:'A sentence expresses a complete thought.',kind:'A question asks for a reply. A command tells someone what to do.',
  agree:'A present-tense verb must match its subject. Check whether one or more are acting.',
  past:'Choose a verb that matches the time. Some verbs change their spelling in the past.',
  future:'For a future plan, follow will with a base verb.',where:'A place phrase answers the question “Where?”',
  time:'A time phrase tells when an event happens.',how:'An adverb can describe how an action happens. Look at the verb it modifies.',
  article:'Listen to the first sound of the next word before choosing the article.',pronoun:'A pronoun replaces a noun or a noun group. Check how many the pronoun represents.',
  pairs:'A pronoun can stand for two people. Check whether the speaker is included.',owner:'A name with an apostrophe and s can show ownership.',
  many:'Count the owners first. For a plural already ending in s, the apostrophe follows that s.',
  ask:'Match the question word to the kind of answer needed.',object:'A pronoun after a verb can name the receiver of an action.',
  group:'A noun group includes the head noun and the words that identify or describe it.',
  order:'A time link must keep events in their original order.',speech:'Enclose the exact words spoken in quotation marks. Keep their punctuation inside.',
  clause:'A main clause can stand alone. A dependent clause needs a main clause to complete its meaning.',
  opening:'An opening time clause contains a subject and a verb. It sets the scene for the main event.',
  cause:'A reason tells why something happened. A result tells what happened because of it.',
  link:'Choose a link that expresses the relationship between ideas. Look for contrast, addition or a result.',
  relative:'A relative clause identifies a noun or adds information about it. Trace the clause back to that noun.',
  modal:'Modal verbs express different degrees of certainty, permission and obligation. Match the strength to the situation.',
  agent:'Find the action and who carries it out. The doer can come after the verb in a passive sentence.',
  voice:'When changing voice, keep the agent, the receiver and the tense unchanged.',
  extra:'Set off optional information on both sides. The main sentence should still work when you remove it.',
  perfect:'Use a past participle after have, has or had. Check which action came first.',
  tense:'Keep the tense consistent for actions in the same time frame.',economy:'Remove repeated ideas while preserving facts and timing.',
  condition:'A condition tells us what must happen for a result to follow. Check whether the condition includes a negative.',
  whose:'Distinguish a question about ownership from a shortened verb phrase.',modifier:'An opening action must describe the subject that follows it.',
  report:'Keep the original sequence and meaning. Avoid adding a cause or judgement to an observation.',
  head:'Find the head noun before choosing a verb. Ignore a nearby noun inside a describing phrase.',
  list:'Use commas to separate items in a list. Read each item as a group.',contract:'In a contraction an apostrophe marks missing letters.',
  preposition:'A preposition can introduce a phrase that tells where something happens.',
  precise:'Keep the important facts. Replace vague expressions with specific words.',
  parallel:'Match the grammatical form of items in a list or paired construction.',
  scope:'Place a focusing word immediately before the information you want to limit.',
  boundary:'Check for a complete clause before choosing a mark to introduce details or link ideas.',
  qualify:'Keep a claim within the limits of the evidence.',attribute:'Identify the source and preserve its meaning.',
  tone:'Choose language that suits the reader and purpose.',drama:'In dialogue, punctuation can suggest how a line sounds.',
  figurative:'A writer can describe a non-human thing as if it could think, feel or speak.',
  nominal:'Turning a verb into a noun lets a writer name a process or result.'
};
const specific={
  '2-4':'Joining words show how ideas fit together. Look for a choice, a result or a reason.',
  '2-12':'Join two small words in order to make a compound word.',
  '2-13':'Words can sound alike but mean different things. Read the whole sentence for clues.',
  '2-15':'Use the sentence to work out the meaning. Try a word with a similar meaning.',
  '3-1':'A time clue tells you whether to use a past, present or future verb form.',
  '3-4':'An apostrophe can show missing letters in a contraction or mark an owner.',
  '3-7':'Trace the pronoun back to the person, people or thing it replaces.',
  '3-9':'Identify the job the word is doing in this sentence.',
  '4-6':'Adverbial phrases tell when, where, how or how often an action happens.',
  '4-7':'Direct speech quotes the speaker. A report may need a change of pronoun, tense or word order.',
  '4-8':'A linking word can introduce a condition, a contrast, a reason or a time.',
  '4-9':'A word can change its job in different sentences. Look at how it is used here.',
  '4-10':'Choose punctuation for the meaning. Check for strong feelings, questions and ownership.',
  '4-13':'A prefix changes the meaning of the base word that follows it.',
  '4-14':'Try expanding a contraction or naming an owner to decide between words that sound alike.',
  '5-4':'Use commas to separate list items or mark the boundary after an opening clause.',
  '6-20':'Identify the person or group the pronoun replaces. Check its job in the sentence.',
  '6-30':'Check how many owners there are and whether any letters are missing.'
};
function guide(note){
  const [y,i]=note.split('-');
  return specific[note]||rules[skillAt(y,i)[0]];
}
function hint(note){
  if(examRules[note])return examRules[note][1];
  if(note.startsWith('K-'))return kinderRules[+note.slice(2)];
  const [y,i]=note.split('-'),key=skillAt(y,i)[0];
  if(['verb','noun','subject','how','adj','preposition','group','where'].includes(key))return 'Find the action first. Which words name, describe or add detail?';
  if(['head','agree','pronoun','many','owner','pairs'].includes(key))return 'Find the main noun. Does the sentence refer to one or more than one?';
  if(['clause','opening','link','order','cause','condition'].includes(key))return 'Read the two ideas separately. How does one depend on the other?';
  if(['speech','boundary','extra','list','end','contract'].includes(key))return 'Read aloud. Where does each group of words begin and end?';
  return 'Try each choice in context. Check both the grammar and the meaning.';
}
// These extensions already have independent 20-question papers in the English units.
const unitIndex={2:[0,1,3,5,7,8,9,10],4:[0,1,3,5,6,7,8,9,10]};
export const unitFor=(year,i)=>unitIndex[year]?.[i-8];
const revisions={
  '1-3':[0],'1-4':[0],'1-6':[2],'1-7':[0],'2-0':[0],'2-2':[0],'2-3':[0],'2-4':[0],'2-5':[0],'2-7':[0],'2-13':[0],
  '2-9':[0],'2-10':[0],'2-12':[0],'4-11':[0],'4-13':[0],'4-14':[0],
  '3-0':[0],'3-2':[0],'3-4':[0],'3-5':[0],'3-7':[0],'3-8':[0],'3-9':[5],
  '4-2':[0],'4-3':[0],'4-6':[0,2],'4-7':[0],'4-9':[0],'4-10':[0],'4-12':[0],'4-15':[0],
  '5-1':[0],'5-2':[0],'5-3':[0],'5-5':[0],'5-6':[0],'5-7':[1],'5-8':[0],
  '6-0':[0],'6-2':[0],'6-3':[0,1],'6-4':[0],'6-6':[0],'6-7':[0],
  '6-8':[0],'6-9':[0],'6-10':[0],'6-12':[0],'6-14':[0],'6-15':[0],
  '6-16':[0],'6-17':[0],'6-18':[0],'6-19':[0],'6-20':[0],'6-21':[0,2],'6-22':[0,3],'6-23':[0],
  '6-24':[0],'6-25':[0,1],'6-26':[0],'6-27':[0],'6-28':[0],'6-29':[0],'6-30':[0],'6-31':[0]
};
// Every generated item gets a stable situation. Never use a worked example as the warm-up.
const custom={
  '6-7':[
    'Complete the comparison. Zoya prefers drawing portraits to ____.','painting landscapes','paint landscapes','to paint landscapes','Balance drawing with another -ing form.',
    'Complete both halves. He is interested in both photography and ____.','sculpture','to sculpt','he sculpts','Pair a noun with another noun.',
    'Choose the balanced version.','We measured, marked and cut.','We measured, marking and cut.','We measured, marks and cutting.','Keep all three actions in the past tense.',
    'Match the adverbs. The pilot spoke firmly, calmly and ____.','clearly','clear','with clarity','Each word describes how the pilot spoke.',
    'Which pair belongs after “We need to”?','plan and rehearse','planning and rehearse','plan and rehearsed','The infinitive marker applies to both verbs.'
  ],
  '6-22':[
    'Report the question “Why did the gate close?”','Mo asked why the gate had closed.','Mo asked why had the gate closed.','Mo asked that the gate had closed.','Put the subject before the verb in a reported question.',
    'Which punctuation belongs after the quoted question?','“Is that yours?” asked Bo.','“Is that yours?,” asked Bo.','“Is that yours”, asked Bo.','A question mark replaces the separating comma.',
    'Report “Can you swim?” without quoting it.','He asked whether I could swim.','He asked whether could I swim.','He said I could swim.','A yes-or-no question can be introduced by whether.',
    'Which reports a command?','Lin told me to wait.','Lin wondered if I would wait.','Lin said she was waiting.','A reported instruction uses a verb such as told followed by an infinitive.',
    'Turn “I am tired,” said Fay into a report in the past.','Fay said she was tired.','Fay asked if I was tired.','Fay said I was tired.','The original speaker becomes the person described in the report.'
  ],
  '6-24':[
    'Keep the meaning of “Without a pass, entry is forbidden.”','You cannot enter unless you have a pass.','A pass prevents entry.','Only visitors without passes can enter.','The pass is a necessary condition.',
    'Express a wish about the past. I wish I ____ my notes yesterday.','had brought','will bring','would bring','Use past perfect for regret about a completed event.',
    'Choose a hypothetical condition in formal English. If I ____ taller, I could reach it.','were','will be','am','Were signals an imagined situation.',
    'Which sentence promises an action only on one condition?','I will help only if invited.','I may help tomorrow.','I will help even if nobody asks.','Only if makes the invitation necessary.',
    'Had we caught the train, we ____ on time.','would have arrived','will arrive','arrive','The missed past opportunity calls for would have with a participle.'
  ],

 '1-15':['Zoe and I can swim. Which word stands for Zoe and me?','We','He','It','The speaker is part of the pair.'],
 '1-16':['Which is a complete sentence?','A snail crawls.','The long path','Near the pond','The snail does something.'],
 '1-18':['Which pair sounds right?','an acorn','an basket','a orange','An acorn begins with a vowel sound.'],
 '1-20':['I see a balloon. ____ is floating away.','It','They','We','One balloon takes a singular pronoun.'],
 '1-24':['The answer is “at night”. Which question word fits?','When','Where','Who','Ask when to find out the time.'],
 '2-2':['Max and I made a snowman. ____ gave it a nose.','We','They','He','The speaker is one of the builders.'],
 '3-17':['The twins were hiding. I found ____ behind a curtain.','them','they','their','The twins are the object of found.'],
 '3-23':['The curtain rose. Then the band played. Which happened first?','The curtain went up.','The music started.','They happened together.','Then introduces the later event.'],
 '5-10':['The glass cracked ____ hot water made it expand. Identify the cause.','because','although','unless','The following clause explains the break.'],
 '5-11':['The drawings on the wall ____ for sale. Choose the present tense.','are','is','was','Drawings is the plural head noun.'],
 '5-22':['The athlete ____ shoes were stolen borrowed a pair.','whose','which','whom','The clause identifies the person by something she or he owns.'],
 '6-2':['Two pages of the new atlas ____ missing. Choose the present tense.','are','is','has been','Pages controls the verb. The phrase about the atlas adds detail.'],
  '6-21':[
    'Which phrase fits? The trek involved crossing streams, scaling cliffs and ____.','carrying supplies','carry supplies','to carry supplies','Match the two -ing forms already used.',
    'Which direction keeps both actions in the same form?','Fold the paper and press the crease.','Fold the paper and pressing the crease.','Folding the paper and press the crease.','Both instructions start with a base verb.',
    'Complete the pair. The lecture was both informative and ____.','entertaining','a delight','it entertained us','An adjective balances informative.',
    'What breaks the pattern in “to climb, to paddle and hiking”?','hiking','to paddle','to climb','The final item switches from an infinitive to an -ing form.',
    'Choose the most balanced comparison.','Reading a script differs from acting it out.','Reading a script differs from to act it out.','To read a script differs from acting it out.','Both sides compare activities using the same form.',
    'Which heading lists three noun groups?','The storm, the rescue and the aftermath','The storm, rescuing and what happened later','It rained, the rescue and later events','Each part is built around a noun.',
    'Which ending balances “The tool is useful for cutting and ____”?','shaping wood','to shape wood','wood is shaped','The preposition for applies to both activities.',
    'Rewrite “She is kind, honest and has courage” with matching adjectives.','She is kind, honest and courageous.','She is kind, honest and courage.','She is kind, honestly and courageous.','Three adjectives describe the subject.',
    'Match both halves. The guide explained not only where to meet but also ____.','what to bring','bring a coat','a coat was needed','Both sides use a question word with an infinitive.',
    'Complete the comparison. This year’s rainfall was higher than ____.','last year’s rainfall','last year','it rained','Compare measurements with measurements.',
    'Choose the balanced pair. The committee agreed to ____.','review the budget and revise the plan','review the budget and revising the plan','reviewing the budget and revise the plan','Both verbs share the infinitive marker.'
  ],
 '6-28':['Choose the meaning of “Leah packed only the tent.”','Leah packed nothing else.','Nobody else packed.','Leah almost packed the tent.','Only limits the object of packed.'],
 '6-30':['The campsite belongs to several hikers. Which label is correct?','the hikers’ campsite','the hiker’s campsite','the hikers campsite','A plural ending in s takes the apostrophe after the s.'],
 '6-31':['Remove the unnecessary word. “We met together at noon.”','together','at','noon','Met already tells us the people came together.'],
 '2-12':['Join two words to name a place to play.','playground','groundplay','playing','Play and ground form a single word.','Which words make “toothbrush”?','tooth and brush','too and brush','tooth and bus','Each part is a word on its own.'],
 '2-13':['The baker used ____ to make bread.','flour','flower','floor','The recipe needs an ingredient.','We can ____ the waves from here.','see','sea','sew','The verb must mean look at something.'],
 '2-15':['The kitten was tiny. What does tiny mean?','very small','very fast','very loud','Tiny describes size.'],
 '4-13':['A driver misread the sign. What did the driver do?','read it wrongly','read it again','read it early','The prefix mis- suggests an error.','What does the prefix in “rebuild” mean?','again','wrongly','below','To rebuild is to build again.'],
 '4-14':['The children brought ____ lunches.','their','they’re','there','The lunches belong to the children.','We heard the bell over ____.','there','their','they’re','The word points to a place.'],
  '4-11':[
    'Tighten “He whispered in a very quiet voice.”','He whispered.','He shouted.','He spoke.','Whispered already tells us how quietly he spoke.',
    'Shorten “We all joined together as one group.”','We joined.','We split up.','We planned to join.','The verb conveys the idea of coming together.'
  ],
 '3-5':['Rain filled the tank, ____ we could water the garden. Show the result.','so','yet','unless','The full tank made watering possible.'],
 '4-5':['Which clause states a reason for a change of plan?','because the ferry broke down','after we booked','though the sky was clear','A breakdown explains the change.'],
 '6-23':['A complete sentence introduces details. Pick the mark. We need two tools □ a saw and a drill.',':',',','’','A colon introduces the two tools.'],
 '6-25':['The forecast is tentative. A shower ____ reach us.','might','will certainly','cannot possibly','The cautious modal leaves room for uncertainty.']
};
// Per-lesson offsets keep related topics from drawing the same item.
const offsets={"1-16":{"1":2,"3":2,"7":2,"9":2,"10":2,"11":2,"12":2,"13":2,"17":2,"18":6,"19":12,"20":8},
  "1-3":{"2":2,"3":2,"4":2,"5":2,"6":2},
  "1-19":{"3":2,"4":2,"5":2,"6":2,"7":2,"8":2,"9":2},
  "1-1":{"4":2},
  "1-25":{"8":2,"10":6},
  "2-1":{"1":2,"2":2,"3":2,"4":6,"5":2},
  "2-2":{"1":2,"2":2,"3":4,"4":2,"5":2,"6":2},
  "2-3":{"1":2,"2":1,"3":2,"4":3,"6":6},
  "2-14":{"1":8},
  "2-15":{"1":2},
  "2-4":{"2":4,"4":1,"6":3},
  "2-5":{"2":3},
  "2-6":{"2":6,"4":2},
  "2-10":{"2":6},
  "2-12":{"2":8},
  "2-13":{"2":2},
  "3-0":{"1":2,"2":2,"3":10,"4":10,"5":15,"6":8},
  "3-7":{"1":6,"4":2,"6":8},
  "3-8":{"1":2,"3":2,"5":2},
  "3-10":{"1":6,"2":16,"3":6,"7":2,"9":2,"10":2},
  "3-26":{"1":2},
  "3-14":{"2":2,"5":2,"10":20},
  "3-16":{"2":10,"4":6,"8":5,"9":10,"10":2},
  "3-1":{"3":4},
  "3-6":{"3":23,"4":8},
  "3-11":{"3":6,"4":10,"5":2,"6":2,"7":2,"9":2,"10":2},
  "3-12":{"3":1,"4":2,"6":2,"8":2},
  "3-24":{"3":2,"10":2},
  "3-20":{"4":6,"5":18,"10":20,"12":2,"13":10,"14":14,"15":22,"18":5,"19":18,"20":16},
  "3-4":{"5":8},
  "3-15":{"5":6,"6":10,"8":10,"10":17},
  "3-2":{"6":2},
  "3-9":{"6":2,"8":2},
  "3-13":{"7":8,"9":10},
  "3-17":{"8":3,"10":5},
  "3-18":{"8":6},
  "3-19":{"10":2},
  "4-3":{"1":2,"2":6,"3":6,"4":6,"5":12,"6":4},
  "4-5":{"1":2,"2":4,"5":2},
  "4-6":{"1":23},
  "4-7":{"1":2,"2":4,"3":8,"4":6,"5":3,"6":4},
  "4-10":{"1":4},
  "4-1":{"2":2,"5":2},
  "4-4":{"2":2},
  "4-2":{"4":10,"5":8,"6":8},
  "5-2":{"1":2,"3":2,"5":2},
  "5-4":{"1":2,"4":2},
  "5-9":{"1":2,"2":2,"4":6,"6":2,"10":2},
  "5-14":{"1":2,"2":2,"3":2,"4":2,"5":2,"6":2,"7":2},
  "5-3":{"2":2,"6":16},
  "5-5":{"2":2,"3":2,"4":8,"6":3},
  "5-6":{"2":2,"6":8},
  "5-10":{"2":10,"4":4,"5":2,"7":2,"9":2},
  "5-23":{"2":2,"4":10,"5":6,"6":10,"8":1,"9":2},
  "5-0":{"3":2,"4":2,"5":2},
  "5-7":{"3":4},
  "5-20":{"3":2,"5":6,"6":6,"7":3,"8":6,"9":7,"10":16},
  "5-26":{"3":2,"5":2,"7":1},
  "5-8":{"5":6,"6":2},
  "5-18":{"5":2,"7":12,"9":22,"11":4,"14":6,"15":4,"16":6,"17":8,"18":16,"19":14,"20":2},
  "5-22":{"5":2},
  "5-15":{"6":2,"10":10},
  "5-12":{"7":2},
  "5-11":{"8":2},
  "5-24":{"8":2,"9":2,"10":12},
  "5-13":{"10":2},
  "5-16":{"10":10},
  "6-0":{"1":8,"2":9,"4":22,"6":14},
  "6-1":{"1":4,"3":13,"4":2},
  "6-2":{"1":2,"2":2,"3":8,"4":8,"5":12},
  "6-3":{"1":2,"6":6,"7":2},
  "6-5":{"1":8,"3":8},
  "6-10":{"1":18},
  "6-11":{"1":12},
  "6-16":{"1":4,"2":4,"3":10,"4":10,"5":15,"6":2,"7":2,"8":2,"9":2,"10":10},
  "6-17":{"1":16,"2":8,"4":8,"6":7,"9":2},
  "6-18":{"1":2,"2":2,"3":4,"4":2,"5":2,"6":2},
  "6-23":{"1":3,"2":2,"8":2,"9":2},
  "6-26":{"1":2,"2":3,"3":10,"5":4,"7":8,"9":2,"10":2},
  "6-8":{"2":4,"4":2,"5":22,"6":7},
  "6-14":{"2":2},
  "6-15":{"2":2},
  "6-25":{"2":16,"10":2},
  "6-27":{"2":2,"9":2,"10":2},
  "6-6":{"3":2},
  "6-12":{"3":4,"4":2,"5":2,"7":2},
  "6-20":{"3":2,"5":8,"6":2,"8":12,"9":2},
  "6-31":{"3":8,"7":3,"8":2,"10":6},
  "6-4":{"4":2},
  "6-19":{"5":18,"7":10,"9":2,"10":2},
  "6-24":{"5":10,"6":10,"7":10,"8":2,"9":2},
  "6-30":{"5":2,"7":6},
  "6-22":{"7":1,"9":1,"11":1},
  "6-29":{"10":10}};
function fresh(y,i,n){
  const entry=custom[y+'-'+i]?.slice(n*5,n*5+5);
  if(entry?.length)return ask(...entry);
  const keys=skillAt(y,i);
  const seed=i*7+(+y)*11+5*n+(offsets[y+'-'+i]?.[n]||0);
  return make(keys[n%keys.length],seed);
}
export function lessonCard(q,y,i){
  const note=y+'-'+i, rule=guide(note);
  const warm=toCard(fresh(y,i,0));
  const assessment={...toCard(fresh(y,i,1)),title:q.title,kind:'Grammar in context',art:q.art,text:'',note};
  return {...q,...warm,kind:'Worked example',transfer:true,rule,clue:hint(note),note,assessment};
}
export function workshopCard(topic,y,i){
  const [prompt,opts,k]=topic.models[0];
  const example=prompt.replace(/^Choose (?:the present tense|who or which)\. /,'').replace(/Choose “[^”]+” or “[^”]+”\. /,'');
  const model=example.includes('___')?example.replace('___',opts[k]):example+' — '+opts[k];
  const card=lessonCard({title:topic.t,art:'exam-homepages/naplan3-1',model,text:model,examples:topic.models},y,i);
  return {...card,
    rule:topic.revision?'Identify the job of each word. Check the sentence for meaning, order and punctuation.':card.rule};
}
export function questionSets(y,i,topic){
  const note=y+'-'+i, excluded=revisions[note]||[], unit=unitFor(y,i);
  const practice=[], test=[];
  let cursor=1;
  const next=()=>fresh(y,i,cursor++);
  // Use stable source indices, independent of the shuffled answers and the visit order.
  for(const [j,q] of topic.qs.entries()){
    const keep=!topic.revision&&!excluded.includes(j)&&new Set(q[1]).size===q[1].length;
    if(unit!==undefined){
      practice.push(keep?q:next());
    }else if((j+Math.floor(j/2)+i)%2===0){
      practice.push(keep?q:next());
      test.push(next());
    }else{
      practice.push(next());
      test.push(keep?q:next());
    }
  }
  if(!topic.models)test.unshift(next());
  return {practice,test,unit};
}
