import {applyVocabulary,workedUses} from './vocabulary-transfer.js?v=wa3';
import {inContext} from './vocabulary-context.js?v=vn1';
import {methodFor} from './vocabulary-methods.js?v=vn1';
import {vocabularyNotes} from './vocabulary-notes.js?v=vn1';
import {trackVocabulary} from './vocabulary-progress.js?v=vn1';

// Illustrated word cards share the reading workspace's navigation, audio, and timed review.
// The numbered banks follow the original lesson order. Bank 7 is Year 4 reading vocabulary.
export async function mount(ui){
  const {$,all,params,file,block,link,button,photo,yearName,libraryUrl,listen,progress,passage,split,choices,hint,footer,tabs,
    shuffle,moveTo,setQuery,test,remember,recall,reset,index,setup}=ui;
  const exam=params.get('exam');
  const writing=file==='selective-practice.html';
  const y=file.match(/year([1-6])/i)?.[1]||params.get('year');
  const naplan=exam==='naplan'&&['3','5'].includes(y);
  const id=writing?'writing':file.includes('4-reading')?'7':naplan?'n'+y:['oc','selective'].includes(exam)?exam:/^[K1-6]$/.test(y)?y:null;
  const main=$('main');
  const original=block('details','vs-original');
  const label=writing?'Writing activities':y==='1'?'Stories and activities':file.includes('revision')?'Revision activities':'Course activities';
  original.append(block('summary','',label));
  const young=['K','1','2'].includes(id);
  const name=writing?'Selective writing':id==='oc'?'OC':id==='selective'?'Selective':id?(naplan?'NAPLAN ':'')+yearName(y):'English';
  const home=writing?'selective-writing.html':id==='oc'||id==='selective'?id+'.html':naplan?'naplan.html?year='+y:id?'learn.html?year='+y:'english.html';
  const {reader,panel,extra,modeBar}=setup(name,home,young);
  const links=[['All levels','vocabulary.html']];
  if(!id){
    main.classList.add('rs-alone');modeBar.remove();
    const grid=block('div','rs-catalogue');
    const sections=[...[...'K123456'].map((g,i)=>[yearName(g),libraryUrl(g),['0-0','1-0','0-8','0-7','0-4','0-6','19-19'][i]]),
      ['NAPLAN Year 3','vocabulary.html?year=3&exam=naplan','19-1'],['NAPLAN Year 5','vocabulary.html?year=5&exam=naplan','19-20'],
      ['OC','vocabulary.html?exam=oc','19-3'],['Selective','vocabulary.html?exam=selective','0-5'],['Selective writing','selective-practice.html?stream=writing&vocab=1','9-4']];
    index(sections.map(([title,href,img])=>{
      const a=link('',href,'maths-topic');
      a.append(photo('vocabulary/'+img,title),block('h3','',title),block('span','','→'));grid.append(a);
      return {title,href};
    }),[]);
    panel.append(grid);return;
  }
  if(writing)links.push(['Selective vocabulary','vocabulary.html?exam=selective']);
  else if(id==='oc'||id==='selective'){
    links.push(['Reading skills',(id==='oc'?'selective-practice.html?exam=oc&stream=reading&':'selective-reading-practice.html?')+'topic=vocab']);
    if(id==='selective')links.push(['Writing vocabulary','selective-practice.html?stream=writing&vocab=1']);
  }else{
    links.push(['Vocabulary skills','subject.html?year='+y+'&subject=vocabulary'+(naplan?'&exam=naplan':'')]);
    if(!naplan&&+y>=3){
      if(file===libraryUrl(y))links.push([+y<=4?'Complete course':'Revision','vocabulary-year'+y+(+y<=4?'-complete':'-revision')+'.html']);
      else links.push(['Year '+y+' practice',libraryUrl(y)]);
      if(y==='4'&&id!=='7')links.push(['Reading vocabulary','vocabulary-year4-reading.html']);
    }
  }
  const response=await fetch('assets/vocabulary/'+id+'.json?v=words1').catch(()=>null);
  if(!response?.ok){
    panel.append(block('p','','The word list could not be loaded.'),button('Try again',()=>location.reload()));
    return;
  }
  const groups=await response.json();
  const nav=block('div','rs-links');
  for(const [text,href] of links)nav.append(link(text,href));
  const launch=$('.vocabulary-test-launch'),yearTest=$('#vocabularyYearTest');
  if(launch)nav.append(launch);
  if(file==='vocabulary.html')main.classList.add('rs-alone');
  else{
    for(const child of [...main.children])if(child!==reader&&child!==yearTest)original.append(child);
    // These two courses have a lesson selector and exercise tabs that can
    // be used independently of the illustrated deck. Keep them in view.
    if(id==='2'||id==='7'){
      const hero=$(':scope > .hero,:scope > .reading-hero',original);
      if(hero)hero.hidden=true;
    }
    main.append(original);
    const syncAnchor=()=>{
      const target=location.hash&&document.getElementById(location.hash.slice(1));
      if(target&&original.contains(target)){original.open=true;target.scrollIntoView()}
    };
    window.addEventListener('hashchange',syncAnchor);syncAnchor();

    nav.prepend(button(label+' ↓',()=>{if(mode!=='practice')go('practice');if(mode==='practice'){original.open=true;moveTo(original)}},'vs-course'));
  }
  extra.append(nav);
  const key='acorn:vocabulary:'+id;
  const cards=groups.flatMap(([kind,rows],g)=>rows.map((r,i)=>({...inContext(id,g,kind,r,i),g,i,kind,key:key+':'+g+':'+i})));
  const first=writing?['time','result','contrast','add','example','comment'].indexOf(params.get('topic')):-1;
  const defaultCard=cards.find(c=>c.g===Math.max(0,first));
  let at=cards[Number(params.get('card')??-1)]||defaultCard;
  const request=params.get('mode')||(writing&&params.get('view'));
  let mode=request==='learn'?'practice':['practice','test'].includes(request)?request:'explore';
  if(request==='learn')setQuery({mode,...(writing?{view:mode}:{})});
  const answers=new Map();
  let sequence=cards;
  const rows=g=>cards.filter(c=>c.g===g);
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const getCards=batch=>acornDraw({kind:'vocab',course:id,test:mode==='test',positions:batch.map(c=>cards.indexOf(c))});let viewId=0;function select(c){
    at=c;setQuery({card:cards.indexOf(c),mode});render();moveTo(reader);
  }
  function go(next){
    if($('.rs-time')&&!confirm('Leave this test and discard your answers?'))return;
    if(mode==='explore'&&next==='practice'){
      const group=rows(at.g);
      // Keep the same card IDs for marking and progress. Put the study word
      // last so every word is still practised before moving to the next topic.
      const ordered=group.filter(c=>c.focus!==at.focus).concat(group.filter(c=>c.focus===at.focus));
      sequence=cards.slice();
      sequence.splice(cards.indexOf(group[0]),group.length,...ordered);
      at=ordered[0];
    }
    mode=next;setQuery({mode,card:cards.indexOf(at)});answers.clear();render();
  }
  async function render(){const request=++viewId;
    reset();tabs(mode,go);
    if(original.isConnected){
      const anchored=location.hash&&original.contains(document.getElementById(location.hash.slice(1)));
      original.open=!!anchored&&mode==='practice';
    }
    const n=cards.indexOf(at),group=rows(at.g);
    const save=trackVocabulary(ui,id,at.g,{count:group.length,resume:i=>{
      if($('.rs-time')&&!confirm('Leave this test and discard your answers?'))return;
      mode='practice';select(group[i]);
    }});
    if(launch)window.saveVocabularyYearTest=(score,total)=>save?.('year',score,total);
    index(cards.map((c,n)=>({title:c.word+' · '+(c.g+1)+'. '+c.kind,key:c.key,current:c===at,open:()=>{if($('.rs-time')&&!confirm('Leave this test and discard your answers?'))return;if(mode==='test')mode='explore';select(cards[n])}})),links);
    if(mode==='test'){
      const batch=id==='selective'||id==='oc'?cards:id==='K'?rows(at.g):shuffle(cards).slice(0,20);
      // Keep the same question and option order throughout a test, including review.
      const questions=await getCards(batch);if(request!==viewId)return;test(questions,id==='selective'?2100:60*batch.length,()=>go('test'),(score,total)=>{
        save?.('test',score,total);
        remember(key+':test',{score,total,date:new Date().toISOString()});
      });return;
    }
    if(mode==='explore'){
      panel.replaceChildren();
      const examples=workedUses(id,at,group);
      vocabularyNotes({...ui,panel},{
        title:at.word,intro:cap(at.meaning),art:at.art,key:at.key,
        method:at.method||methodFor(id,at.g),examples,
        tip:young?'Say “'+at.focus+'” aloud. Can you use it to tell a new story about the picture?':
          'Write a new sentence with “'+at.focus+'”. Add a clue so a reader can work out its meaning without a dictionary.',
        words:group.map(c=>({title:c.word,current:c===at,open:()=>select(c)})),
        topics:groups.map(([title],i)=>({title:(i+1)+'. '+title,open:()=>select(rows(i)[0])})),
        active:at.g,practice:()=>{go('practice');moveTo(reader)}
      });
      return;
    }
    const step=sequence.indexOf(at);
    const next=()=>select(sequence[(step+1)%sequence.length]);
    if(!answers.has(n)){const [q]=await getCards([at]);if(request!==viewId)return;answers.set(n,{q})}
    const state=answers.get(n),q=state.q;
    if(!state.prepared){applyVocabulary(id,at,q,false);state.prepared=true}
    const left=passage({...q,word:at.focus,title:q.title||q.word,next});
    left.classList.add('vs-word');


    const speech=block("div","",[q.text].filter(Boolean).map(s=>s.replace(/[.]$/,"")).join(". "));
    $('.rs-listen',left).replaceWith(listen(speech));
    $('.rs-size',left).remove();
    const right=block('section','rs-paper rs-question');
    const [head,track]=progress(step-cards.indexOf(group[0]),group.length,q.key);
    right.append(head,track);
    if(!young)right.append(block('span','vs-badge','Apply the meaning'));
    const title=block('h3','',q.prompt);
    if(young)title.prepend(listen(title.cloneNode(true),'Listen to question'));
    const feedback=block('div','rs-feedback');feedback.setAttribute('role','status');
    const check=button('Check answer →',async()=>{
      if(state.pick==null||!await acornMark(q,q.options[state.pick]))return;state.checked=true;
      save?.('word',Number(q.options[state.pick]===q.answer),1,at.i);
      reveal();
    },'rs-primary');
    const opts=choices(q,state.pick,i=>{state.pick=i;check.disabled=false;});
    check.disabled=state.pick==null;
    const back=step&&!young&&button('← Previous',()=>select(sequence[step-1]));
    const actions=footer(back,check);
    right.append(title,opts);
    if(!young)right.append(hint(q.hint||'Read the whole sentence again. Which meaning fits the clues around “'+q.focus+'”?'));
    right.append(feedback,actions);
    function reveal(){
      const correct=q.options[state.pick]===q.answer;
      feedback.textContent=(correct?'Correct! ':'Try this again. ')+(q.explain||(correct?cap(q.meaning||q.answer):q.answer+(q.answer===cap(q.meaning)?'':' — '+cap(q.meaning))));
      for(const [i,b] of [...opts.children].entries()){
        b.disabled=true;b.classList.toggle('correct',q.options[i]===q.answer);b.classList.toggle('wrong',!correct&&state.pick===i);
      }
      check.replaceWith(button('Next question →',next,'rs-primary'));
      if(!correct)feedback.append(button('Try again',()=>{answers.delete(n);render()}));
    }
    if(!q.markId&&at.i%2===1)window.ResponseLab?.attach(opts,check,q.answer,q.prompt,'vocabulary',{
      values:q.options,done:state.checked,value:state.entry,change:v=>state.entry=v
    });
    if(state.checked)reveal();
    panel.replaceChildren(split(left,right));
  }
  render();
}

