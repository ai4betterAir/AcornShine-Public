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
  const application=wordTask||window.grammarLesson&&({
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
      copy.textContent=wordTask?(n===1?'Use the clues in the new question.':'Try this one on your own.'):n===1?model:'Read the question and choose the best answer.';
    }else if(n===2&&!ok){
      copy.textContent=blank;
    }else{
      copy.append(model.slice(0,start));
      make(copy,'mark',clue?'marked':'',term);
      copy.append(model.slice(start+term.length));
    }
    playlist=n===2&&!ok?[]:[[0,copy]];
    const scaffold=()=>{
      const tip=make(board,'div','guide-tip',hint);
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
        if(subject==='reading')window.ResponseLab?.reading(result,{text:model,prompt:question,answer,tip:explanation});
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

