import {useSpelling,setSpellingTask} from './spelling-transfer.js?v=wa1';
// Illustrated spelling activities. Native English workshop IDs stay in the original lesson order.
import {clips} from './dictation-tracks.js?v=4';
function recorded(block,w,mode){
  const sentence=useSpelling(w,w)||words[w][1];
  const text=block('span','',mode==='word'?w:mode==='sentence'?sentence:w+'. '+sentence);
  const clip=clips[w];
  if(clip&&(!useSpelling(w,w)||mode!=='sentence'))text.dataset.track=[clip[0],clip[mode==='sentence'?2:1],clip[mode==='word'||useSpelling(w,w)?2:3]].join(',');
  return text;
}
import {examClues} from './spelling-notes-data.js?v=sn1';
import {words} from './spelling-words.js?v=phase2c';

import {spellingNotes} from './spelling-notes.js?v=wa1';
import {trackSpelling,wordComplete} from './spelling-progress.js?v=ep1';

const first={
 K:'hat',1:'ship',2:'train',3:'beach',
 4:'berries',5:'island',6:'microscope',
 n3:'ladder',n5:'library',oc:'stationery',selective:'accommodation'
};
export function startLesson(y,bank){
  return Math.max(0,bank.findIndex(l=>l.words.includes(first[y])));
}
const kinds={K:'Kindergarten',n3:'NAPLAN Year 3',n5:'NAPLAN Year 5',oc:'OC',selective:'Selective'};
const names=id=>kinds[id]||'Year '+id;
export const spellingLink=id=>/^\d$/.test(id)?'english-practice.html?grade='+id+'&skill=spelling':
  'spelling.html?'+(id==='K'?'year=K':id[0]==='n'?'exam=naplan&year='+id[1]:'exam='+id);
const shortVowels=['cat hat map bag mat','pen hen ten bed red','pig sit bib six fin','dog log pot box fox','sun bus cup jug bug'];
const exams={
 n3:'rain shop ladder train jumping beach teeth clock kitchen children',
 n5:'island beginning necessary weather berries library different February butterflies important thought families knowledge separate puppies experiment movement through comfortable temperature',
 oc:'whether principle principal stationary stationery separate geography environment temperature government knowledge measurement rhythm necessary responsibility restaurant agreement audience familiar opportunity',
 selective:'maintenance privilege occurred responsible committee recommend accommodation conscience controversial interpretation embarrass explanation chronological evaluation persistence existence comparison reliable rehearsal conclusion environmental noticeable sufficient mischievous necessary consultation significant opportunity confidence evidence'
};
const topics={n3:'Spelling correction',n5:'Spelling correction',oc:'Word choice',selective:'Proofreading'};
const artFor=w=>'spelling/'+words[w][2];
const more={
 hat:['Short a','c[a]t','m[a]p','b[a]g'],ship:['Same first sound','[sh]op','[sh]ell','[sh]oe'],train:['Same vowel team','r[ai]n','s[ai]l','p[ai]nt'],
 beach:['Same vowel team','cl[ea]n','t[ea]m','r[ea]ch'],berries:['More plurals','bab[ies]','cit[ies]','stor[ies]'],
 island:['More silent letters','[k]nee','[w]rite','dou[b]t'],microscope:['Same root','[micro]chip','[micro]be','[micro]film'],
 ladder:['Double letters','ra[bb]it','su[mm]er','le[tt]er'],stationery:['Remember','p[e]n','[e]nvelope','station[e]ry']
};
function blank(w){return words[w][1].replace(w,'_____')}
export function spellingInput(block,prompt,value,accept){
  const input=block('input','ss-input');
  input.type='text';input.autocomplete='off';input.spellcheck=false;input.autocapitalize='none';
  input.setAttribute('autocorrect','off');input.setAttribute('aria-label',prompt);
  input.placeholder='Type your answer';input.value=value||'';input.maxLength=80;
  input.oninput=()=>accept(input.value.trim()||undefined);
  return input;
}
export const sameWord=(a,b)=>String(a??'').trim().replaceAll('’',"'").toLowerCase()===b.toLowerCase();
function colour(element,marked,block){
  element.replaceChildren();
  marked.split(/(\[[^\]]+\])/).forEach(p=>element.append(p.startsWith('[')?block('mark','',p.slice(1,-1)):p));
}
function scene(ui,q,w,next){
  const {$,block,passage,listen}=ui;
  const story=passage({...q,next});
  const body=$('.rs-text',story);
  if(q.error)colour(body,q.text.replace(q.error,'['+q.error+']'),block);
  const head=$('.rs-row',story);
  $('.rs-listen',head).replaceWith(listen(recorded(block,w,'both')));
  $('.rs-size',head).remove();
  return story;
}
function exercise(ui,{id,w,q,unit,build,n,key,next,record,step}){
  const {block,button,listen,progress,choices,withIcon,hint,moveTo}=ui;
  const card=block('section','rs-paper rs-question ss-task');
  const [head,bar]=progress(2*n+(build?0:1),unit.words.length*2,key);
  const steps=block('div','ss-steps');
  ['Build the word',q.error||['n3','n5','selective'].includes(id)?'Spell in context':'Listen and spell'].forEach((text,i)=>{
    const b=button(text,()=>step(i===0));
    b.setAttribute('aria-pressed',String(build===(i===0)));
    steps.append(b);
  });
  card.append(head,bar,steps);
  const title=block('h3','',q.prompt);
  if(id==='K')title.prepend(listen(title.cloneNode(true),'Listen to question'));
  card.append(title);
  let pick,slot,control;
  const action=button('Check answer →',check,'rs-primary ss-check');
  const result=block('div','ss-result');result.hidden=true;result.setAttribute('role','status');
  function select(value){pick=value;result.hidden=true;if(slot)slot.textContent=value||'…'}
  if(q.tiles){
    const tiles=block('div','ss-tiles');
    q.tiles.forEach((t,j)=>{
      const part=block('span','',t);
      if(j===q.position){slot=part;slot.textContent='…';slot.className='ss-gap'}
      tiles.append(part);
    });
    card.append(tiles);
  }
  if(q.typed){
    const play=listen(recorded(block,w,'word'),'Hear the word');
    play.classList.add('ss-repeat');card.append(play);
    if(!q.error){
      const repeat=listen(recorded(block,w,'sentence'),'Hear the sentence');
      if(useSpelling(w,w)&&(!window.speechSynthesis||!speechSynthesis.getVoices().length))repeat.hidden=true;
      repeat.classList.add('ss-repeat');
      const helper=block('p','rl-hint','Listen to the word or use the sentence to work it out.');
      card.append(repeat,helper);
    }
    control=spellingInput(block,q.prompt,'',select);
    control.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)action.click()};
  }else control=choices(q,-1,j=>select(q.options[j]));
  card.append(control);
  if(q.tiles){
    control.classList.add('ss-pairs');
    const line=block('div','ss-sounds');
    line.append(listen(recorded(block,w,'word'),'Hear the word'),block('b','',q.tiles.map((t,j)=>j===q.position?'…':t).join(' · ')));
    card.append(line);
  }
  if(id!=='K'&&!q.typed){
    card.append(hint(build?'Say the word in parts. Look at the letters on either side of the gap.':'Which spelling suits the meaning of the whole sentence?'));
  }
  card.append(result,action);
  async function check(){
    if(pick==null){
      result.textContent=q.typed?'Type a word first.':'Choose an answer first.';result.hidden=false;return;
    }
    if(!String(pick).trim()||!await acornMark(q,pick))return;const ok=sameWord(pick,q.answer);
    if(q.typed){
      control.readOnly=true;control.classList.add(ok?'ss-good':'ss-miss');
    }else [...control.children].forEach((b,j)=>{
      b.disabled=true;
      if(q.options[j]===q.answer)b.classList.add('ss-good');
      else if(q.options[j]===pick)b.classList.add('ss-miss');
    });
    result.replaceChildren(block('strong','',ok?'Correct! ':'Answer — '+q.answer+'. '),q.tip);
    record(ok);
    result.hidden=false;
    action.textContent=build?'Spell in context →':'Next word →';action.onclick=next;
    if(action.getBoundingClientRect().bottom>innerHeight)action.scrollIntoView({block:'nearest'});
  }
  return card;
}

export function spellingStudio(ui,course){
  const {params,setup,block,link,photo,index,tabs,setQuery,moveTo,split,test,remember,recall,shuffle}=ui;
  const year=params.get('year')||params.get('grade'),exam=params.get('exam');
  const id=course?.y||(exam==='naplan'?'n'+year:exam||year);
  if(!Object.hasOwn(first,id)){
    const {panel,modeBar}=setup('English','english.html',false);
    modeBar.remove();ui.$('.rs-open').remove();
    const grid=block('div','rs-catalogue');
    for(const level of ['K','1','2','3','4','5','6','n3','n5','oc','selective']){
      const w=first[level],a=link('',spellingLink(level),'maths-topic');
      a.append(photo(artFor(w),w),block('h3','',names(level)),block('span','','→'));grid.append(a);
    }
    panel.append(grid);return;
  }
  if(!course&&/^[1-6]$/.test(id)){
    const dest=new URL(spellingLink(id),location.href);
    for(const k of ['activity','word','mode','step'])if(params.has(k))dest.searchParams.set(k,params.get(k));
    location.replace(dest);return;
  }
  const k=id==='K';
  const bank=course?.bank||(k?shortVowels.map((s,j)=>({t:'Short '+'aeiou'[j],words:s.split(' ')})):
    [{t:topics[id],words:exams[id].split(' ')}]);
  const home=course?'subject.html?year='+id+'&subject=english':k?'learn.html?year=K':id[0]==='n'?'naplan.html?year='+id[1]:id+'.html';
  const {panel,reader,extra}=setup(names(id),home,k||+id<=2);
  const initial=first[id];
  let mode=course?.mode||params.get('mode');
  let build=mode==='learn'||(course?course.step:params.get('step'))!=='spell';
  if(mode==='learn')mode='practice';
  if(!['practice','test'].includes(mode))mode='explore';
  let group=course?.i??Number(params.get('activity'))-1;
  if(!bank[group])group=0;
  let pos=Number(course?course.word:params.get('word'))-1;
  if(!bank[group].words[pos])pos=Math.max(0,bank[group].words.indexOf(initial));
  // Keep the service and journal tied to the original position. Count the
  // visible steps from the beginning of this practice rotation.
  let firstPos=mode==='practice'&&!params.has('word')?pos:0;
  const offset=()=> (pos-firstPos+bank[group].words.length)%bank[group].words.length;
  const topicKey=j=>'acorn:spelling:'+id+':'+j;
  const keyFor=(j,n)=>id+':'+j+':'+n;
  function go(j,n){
    build=true;
    if(course&&j!==group){course.choose(j,n+1,mode);return}
    if(group!==j)firstPos=0;
    group=j;pos=n;render(true);
  }
  function next(){
    const list=bank[group].words;
    // Finish the earlier words too when practice started from a selected word.
    for(let offset=1;offset<list.length;offset++){
      const i=(pos+offset)%list.length;
      if(wordComplete(id,group,i))continue;
      if(!recall('acorn:spelling:build:'+keyFor(group,i))||
         !recall('acorn:spelling:practice:'+keyFor(group,i))){go(group,i);return}
    }
    if(offset()+1<list.length)go(group,(pos+1)%list.length);
    else go((group+1)%bank.length,0);
  }
  let version=0;async function render(focus){const request=++version;
    ui.reset();extra.replaceChildren();
    if(course){
      course.box.hidden=true;
      course.host.hidden=mode!=='practice';
    }
    const unit=bank[group],w=unit.words[pos],key=keyFor(group,pos);
    if(course)course.sync(pos+1,mode);
    setQuery({activity:group+1,word:pos+1,mode,step:mode==='practice'&&!build?'spell':null});
    const save=trackSpelling(ui,id,group,{bank,resume:mode==='test'?null:(n,firstStep)=>{
      pos=n;mode='practice';build=firstStep;render(true);
    }});
    index(bank.flatMap((u,j)=>u.words.map((term,n)=>({key:keyFor(j,n),title:term+' · '+u.t,current:j===group&&n===pos,
      open:()=>{if(mode==='test')mode='explore';go(j,n)}}))),[['All levels','spelling.html']]);
    function change(m){
      // Start on a neighbouring word so the student applies the pattern.
      if(mode==='explore'&&m!=='explore'&&unit.words.length>1)pos=(pos+1)%unit.words.length;
      if(mode==='explore'&&m==='practice')firstPos=pos;
      mode=m;build=true;render(true);
    }
    tabs(mode,change);
    panel.replaceChildren();
    if(mode==='explore'){
      const topics=bank.map((u,j)=>({title:u.t,open:()=>go(j,0)}));
      spellingNotes({...ui,panel},{id:topics.length===1?id:id+'-'+group,unit,pos,topics,active:group,key,art:artFor(w),
        practice:()=>change('practice'),choose:n=>go(group,n)});
    }else if(mode==='test'){
      const rows=await acornDraw({kind:'spell',course:id,unit:group,pos,mode:'test'});if(request!==version)return;const scoreKey=topicKey(group)+':test';
      test(rows,rows.length*(k?90:60),()=>render(true),(score,total)=>{
        remember(scoreKey,{score,total});save?.('test',score,total);
      });
      const last=recall(scoreKey);
      if(last&&!save)extra.append(block('p','ss-score','Last test on this device · '+last.score+' out of '+last.total));
    }else{
      const kind=build?'build':'spell';
      const q=await acornDraw({kind:'spell',course:id,unit:group,pos,mode:kind});if(request!==version)return;
      // Build the word with tiles first. Dictation is the second half of each pair.
      if(!build && !q.error){
        q.typed=true;
        q.title='Dictation';
        q.prompt='Listen, then type the missing word.';
        q.text=blank(w);
      }
      setSpellingTask(q,w,build);
      function step(firstStep){build=firstStep;render(true)}
      const story=scene(ui,q,w,next);
      function record(ok){
        remember('acorn:spelling:'+(build?'build':'practice')+':'+key,{ok,at:Date.now()});
        if(course&&unit.words.every((_,n)=>['build','practice'].every(k=>recall('acorn:spelling:'+k+':'+keyFor(group,n)))))course.done();
        save?.(kind,Number(ok),1,pos);
      }
      const task=exercise(ui,{id,w,q,unit,build,n:offset(),key,next:build?()=>step(false):next,record,step});
      panel.replaceChildren(split(story,task));
      if(course){
        const details=block('details','ss-workshop');
        details.open=false;
        details.append(block('summary','','More practice · '+unit.t),course.host);
        extra.append(details);
        if(save)ui.all('.question-card',course.host).forEach((card,i)=>{
          if(card.dataset.spellingBound)return;
          card.dataset.spellingBound='true';
          ui.$(':scope>button',card).addEventListener('acorn-checked',()=>{
            if(card.dataset.answered)save('workshop',Number(card.dataset.result!=='incorrect'),1,i);
          });
        });
      }
    }
    if(focus)moveTo(reader);
  }
  render(false);
}
// Related English lessons use the same photos where a word is shared.
// Keep the illustrated example separate from the answer during a test.
const extraArt={
  snail:19,bat:14,sea:95,two:201,ten:192,chain:'english-gallery/chain',kite:'english-gallery/kite',
  rainbow:'grammar/rainbow',books:'grammar/books',bread:'maths-gallery/bread',
  lake:'gk-gallery/lake',farm:'gk-gallery/farm',giraffe:'gk-gallery/giraffe',
  goat:'english-gallery/goat',sock:'grammar/sock',win:'grammar/win'
};
const relatedPhotos={
  pear:'0-12',wait:'1-8',won:'1-14',collection:'1-20',darkness:'2-3',see:'2-7',direction:'2-13',
  mail:'2-16',football:'3-2',pair:'3-4',cave:'3-7',slow:'3-16',toothbrush:'3-22',sunflower:'3-23',
  bedroom:'3-24',sandpit:'4-13',rope:'8-14',truck:'13-11',deer:'14-12',celebration:'14-23',
  tree:'15-2',blew:'15-2',teacher:'15-7',water:'15-11',playground:'15-12',right:'15-13',
  one:'15-14',blue:'15-14',help:'15-17',coach:'15-21',judge:'16-23',reread:'19-11'
};
export function spellingPicture(w){
  if(Object.hasOwn(words,w))return artFor(w);
  if(Object.hasOwn(extraArt,w))return extraArt[w];
  if(Object.hasOwn(relatedPhotos,w))return 'vocabulary/'+relatedPhotos[w];
}
export function earlySpelling(y,i){
  const w=({1:{2:'cat',4:'dog'},2:{2:'train',6:'shop',7:'rainfall',8:'stationery'},3:{2:'hoping'},4:{2:'hoping',7:'replay',8:'weather'},5:{2:'prediction'},6:{2:'international'}})[y][i];
  const explore=({1:{2:'cat',4:'dog'},2:{2:'rain',6:'shop',7:'rainbow',8:'sun'},3:{2:'making'},4:{2:'hope',7:'replay',8:'sea'},5:{2:'prediction'}})[y]?.[i];
  return {title:w,art:spellingPicture(w)??'knowledge-home/globe',explore:spellingPicture(explore)??'knowledge-home/globe',
    text:words[w]?.[1]??'The international flight links two countries.'};
}

