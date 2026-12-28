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
  const application=window.grammarLesson&&({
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
      copy.textContent=n===1?model:'Read the question and choose the best answer.';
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

