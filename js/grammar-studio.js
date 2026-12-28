import {workshopCard} from './grammar-application.js?v=ga3';
import {modelFor, firstModel, kindergarten, examModels, testModel} from './grammar-examples.js?v=ga3';
import {trackGrammar} from './grammar-progress.js?v=ep1';
export {firstModel,trackGrammar};
const levels=['K','1','2','3','4','5','6','n3','n5','oc','selective'];
const label=y=>({K:'Kindergarten',n3:'NAPLAN Year 3',n5:'NAPLAN Year 5',oc:'OC',selective:'Selective'}[y]||'Year '+y);
export const grammarLink=y=>/^[1-6]$/.test(y)?'english-practice.html?grade='+y+'&skill=grammar':
  'grammar.html?'+(y==='K'?'year=K':y.startsWith('n')?'exam=naplan&year='+y[1]:'exam='+y);
export function modeFor(y,mode){
  return mode==='learn'?'practice':['practice','test'].includes(mode)?mode:'explore';
}
function showNotes(ui,model,key,practice,topics=[],active=0){
  const {block,button,panel}=ui;
  const page=block('div','gn-page');
  page.dataset.fractionDisplay='off';
  panel.prepend(page);
  if(topics.length){
    const nav=block('nav','gn-nav');
    nav.setAttribute('aria-label','Grammar topics');
    for(const [i,row] of topics.entries()){
      const tab=button(row.title,row.open);
      if(i===active)tab.setAttribute('aria-current','page');
      nav.append(tab);
    }
    page.append(nav);
    requestAnimationFrame(()=>{
      const current=nav.children[active];
      nav.scrollLeft=current.offsetLeft-(nav.clientWidth-current.offsetWidth)/2;
    });
  }
  const content=block('div','gn-content','Opening notes…');
  page.append(content);
  const actions=block('div','gn-actions');
  actions.append(button('All topics',()=>ui.$('.rs-open').click()),button('Start practice →',practice,'rs-primary gn-start'));
  page.append(actions);
  if(model.examples){
    content.replaceChildren();
    const notes=block('article','gn-notes rs-paper');
    notes.style.padding='clamp(16px,3vw,28px)';
    notes.append(block('h2','',model.title),block('p','intro',model.rule||model.model));
    for(const [i,[question,answers,index,reason]] of model.examples.entries()){
      const box=block('section','note');
      box.style.cssText='padding:14px 16px;margin-block:14px;background:#edf7f3;border-radius:14px';
      box.append(block('h3','','Example '+(i+1)),block('p','',question),
        block('strong','',answers[index]),block('p','',reason));
      notes.append(box);
    }
    notes.append(ui.listen(notes,'Listen to these notes'));
    content.append(notes);
    return;
  }
  import('./grammar-notes.js?v=gn2').then(({renderNotes})=>{
    if(page.isConnected)renderNotes(ui,content,model,key);
  }).catch(error=>{
    console.error(error);
    content.replaceChildren(block('p','',model.tip),button('Reload notes',()=>location.reload()));
  });
}
export function shortNotes(ui,y,i,model,practice){
  const mapping={
    K:{2:'K-3',3:'1-0',4:'1-1'},1:{0:'K-3',1:'1-6',5:'ends'},
    2:{0:'2-8',1:'2-9',3:'2-10',5:'2-11',9:'2-14'},
    3:{0:'3-1',1:'4-3',5:'agree'},4:{0:'4-1',1:'4-9',3:'4-10',5:'4-11',6:'4-12',9:'4-15',10:'4-16'},
    5:{0:'5-3',1:'5-4',5:'4-11'},6:{0:'6-0',1:'6-2',3:'6-3',5:'6-31'}
  };
  const note=mapping[y][i];
  const [grade,index]=note.split('-');
  const art=grade==='K'?kindergarten[index][0].art:index?modelFor(grade,Number(index)).art:model.art;
  const topics=Object.keys(mapping[y]).map(id=>{
    const a=ui.all('.as-topic-strip a').find(a=>new URL(a.href).searchParams.get('lesson')===id);
    const title=y==='K'?['Sentences','Capital letters','Full stops'][id-2]:
      mapping[y][id]==='4-9'?'Parts of speech':a?.textContent||model.title;
    return {title,open:()=>location.assign('early-topic.html?year='+y+'&subject=english&lesson='+id+'&mode=explore')};
  });
  showNotes(ui,{...model,note,art},null,practice,topics,Object.keys(mapping[y]).indexOf(String(i)));
}
function scene(ui,q,next){
  const {$,passage,block}=ui;
  const story=passage({...q,next});
  const body=$('.rs-text',story);
  body.replaceChildren();
  for(const part of q.model.split(/(\[[^\]]+\]|\{[^}]+\})/)){
    body.append(part.startsWith('[')?block('mark','',part.slice(1,-1)):
      part.startsWith('{')?block('u','',part.slice(1,-1)):part);
  }
  if(q.transfer){
    const rule=block('p','gs-application-rule',q.rule);
    rule.prepend(block('strong','','Rule · '));
    body.append(rule);
  }
  if(q.model.includes('{')){
    const key=block('div','gs-legend');
    key.append(block('span','','Dependent clause'),block('span','','Main clause'));
    body.after(key);
  }
  return story;
}
function question(ui,q,i,count,key,next,native,save){
  const {block,button,choices,progress,listen,moveTo,remember,hint}=ui;
  const card=block('section','rs-paper rs-question gs-example');
  const [head,track]=progress(i,count,key);
  if(native)head.firstChild.textContent='Warm-up';
  card.append(head);
  if(!native)card.append(track);
  const title=block('h3','',q.prompt);
  if(q.young)title.prepend(listen(title.cloneNode(true),'Listen to question'));
  let choice;
  const action=button('Check answer →',check,'rs-primary');
  const options=choices(q,-1,k=>{choice=k;feedback.hidden=true});
  const feedback=block('div','gs-feedback');feedback.setAttribute('role','status');feedback.hidden=true;
  if(q.transfer)card.append(block('div','rs-tag','Apply the rule'));
  card.append(title,options);
  if(!q.young)card.append(hint(q.clue||'Read the sentence aloud. Try each option and check its meaning in the sentence.'));
  card.append(feedback,action);
  // The generic short-response variant prints a fragment of the correct option.
  if (!native && !q.transfer && i%2) window.ResponseLab?.attach(options,action,q.answer,q.prompt,'grammar',{values:q.options});
  function check(){
    if(choice==null){feedback.textContent='Choose an answer first.';feedback.hidden=false;return}
    const ok=q.options[choice]===q.answer;
    [...options.children].forEach((b,n)=>{
      b.disabled=true;
      if(q.options[n]===q.answer)b.classList.add('gs-correct');
      else if(n===choice)b.classList.add('gs-wrong');
    });
    feedback.hidden=false;
    feedback.replaceChildren(block('strong','',ok?'Correct! ':'Answer — '+q.answer+'. '));
    feedback.append(q.tip);
    remember('acorn:grammar:example:'+key,{correct:ok,at:Date.now()});
    save?.(native?'example':'practice',Number(ok),1);
    action.textContent=native?'Start questions →':'Next question →';action.onclick=next;
    moveTo(feedback);
  }
  return card;
}

// Keep the original course's question handlers and completion records intact.
export function courseGrammar(ui,{sets,y,bank,i,mode,go,switchMode,host,box}){
  const {$,all,block,button,panel,split,tabs,progress,footer,moveTo,test,remember,recall}=ui;
  const topic={...bank[i],qs:sets.practice},key='year:'+y+':'+i;
  const model=topic.models ? workshopCard(topic,y,i) : modelFor(y,i,topic.t);
  model.young=+y<3;model.options=ui.shuffle(model.options);
  const topics=bank.map((x,j)=>({key:'year:'+y+':'+j,title:x.t,open:()=>go(j),current:i===j}));
  ui.index(topics,[['All levels','grammar.html']]);
  tabs(mode,switchMode);
  let restoring=false;
  const cards=all('.question-card',host);
  // Do not replay answer positions from a draft saved before the new paper.
  function resume(row,apply){
    if(mode!=='practice'||row.saved_ms<Date.parse('2026-12-28T00:45:00Z')||row.total!==cards.length||cards.some(c=>c.dataset.answered))return false;
    const buttons=[...row.choices].map((digit,j)=>{
      const answer=topic.qs[j][1][Number(digit)];
      return all('.answers button',cards[j]).find(b=>b.textContent===answer);
    });
    if(buttons.some(b=>!b))return false;
    if(!apply)return true;
    // Replay only the checked prefix, never the final completion event.
    restoring=true;
    try{
      buttons.forEach((b,j)=>{
        $('.rl-short > .rl-action',cards[j])?.click();
        b.click();$(':scope>button',cards[j]).click()});
      reveal(buttons.length);
      $('.gs-resume')?.remove();
    }finally{restoring=false}
  }
  const save=trackGrammar(ui,y,i,{resume});
  box.hidden=true;
  if(mode==='explore'){
    host.hidden=true;
    // Put word classes beside sentence structure without changing saved activity numbers.
    const nav=topics.slice();
    if(y==='3'||y==='4'){
      nav.unshift({...nav.splice(9,1)[0],title:'Parts of speech'});
    }
    showNotes(ui,model,key,()=>switchMode('practice'),nav,nav.findIndex(t=>t.current));
    return;
  }
  if(mode==='test'){
    host.hidden=true;
    const scoreKey='acorn:grammar:test:'+key;
    // Never pass a completed example, rule, hint or practice selection into Test.
    function openPaper(unitItems=[]){
      const sceneInfo={title:topic.t,art:model.art,kind:'Grammar in context'};
      const items=sets.test.map(([prompt,options,a,tip,markId])=>({...sceneInfo,markId,text:'',prompt,options:ui.shuffle(options),answer:options[a],tip}));
      for(const q of unitItems)items.push({...sceneInfo,text:q.text,prompt:q.ask,options:ui.shuffle(q.options),answer:q.answer,tip:q.why,markId:q.markId});
      test(items,items.length*60,()=>switchMode('test'),(score,total)=>{
        remember(scoreKey,{score,total});
        save?.('test',score,total);
      });
      if(!save)lastScore({block,panel},recall(scoreKey));
    }
    if(sets.unit===undefined)openPaper();
    else{
      const loading=block('p','gs-score','Opening grammar test…');
      panel.append(loading);
      async function loadUnit(){
        try{
          const unit=window.acornDraw?await window.acornDraw({kind:'unit',year:String(y),unit:sets.unit}):window['English'+y+'Bank'][sets.unit];
          if(!loading.isConnected)return;
          if(!unit.test?.length)throw Error('Missing test items');
          openPaper(unit.test);
        }catch(error){
          loading.replaceChildren('Could not load this paper. ',button('Try again',()=>switchMode('test')));
        }
      }
      loadUnit();
    }
    return;
  }

  const story=scene(ui,model,()=>go((i+1)%bank.length));
  const strategy=block('p','gs-application-rule',model.clue);
  story.querySelector('.rs-text').after(strategy);
  const example=question(ui,model,i,bank.length,key,()=>reveal(0),true,save);
  const side=block('div','gs-side');
  side.append(example,host);
  panel.append(split(story,side));
  const skip=button('Go to questions →',()=>reveal(0),'gs-skip');
  side.append(skip);
  function reveal(n,focus=true){
    ui.stop();host.classList.toggle('gs-waiting',n<0);host.inert=n<0;
    example.hidden=skip.hidden=n>=0;
    // A worked sentence is useful during the warm-up. Then leave only a strategy,
    // so even short answers such as a joining word cannot be copied.
    story.querySelector('.rs-text').hidden=n>=0;
    story.querySelector('.rs-listen')?.toggleAttribute('hidden',n>=0);
    story.querySelector('.gs-legend')?.toggleAttribute('hidden',n>=0);
    story.querySelector('.rs-tag').textContent=n<0?'Worked example':'Strategy';
    strategy.hidden=n<0;
    cards.forEach((el,j)=>{el.inert=j!==n;el.classList.toggle('rs-current',j===n)});
    if(focus)moveTo(cards[n]||example);
  }
  cards.forEach((card,j)=>{
    card.classList.add('rs-paper','rs-question');
    $('.question-meta',card).replaceWith(...progress(j,cards.length,key));
    $('.answers',card).classList.add('rs-choices');
    const check=$(':scope>button',card);
    check.className='rs-primary';
    const next=button('Next question →',()=>reveal(j+1),'rs-primary');next.hidden=true;
    const back=button(j?'← Previous':'← Example',()=>reveal(j-1));
    check.addEventListener('acorn-checked',()=>{
      if(!card.dataset.answered)return;
      if(save&&!restoring){
        const checked=cards.filter(c=>c.dataset.answered);
        const score=checked.filter(c=>c.dataset.result!=='incorrect').length;
        if(checked.length===cards.length)save('practice',score,cards.length);
        else{
          const choices=checked.map((c,k)=>topic.qs[k][1].indexOf($('.answers [aria-pressed=true]',c).textContent));
          if(choices.every(n=>n>=0&&n<=9))save('draft',score,cards.length,choices.join(''));
        }
      }
      check.hidden=true;next.hidden=j===cards.length-1;
      if(next.hidden&&cards.some(c=>!c.dataset.answered)){
        next.textContent='Unanswered →';next.hidden=false;
        next.onclick=()=>reveal(cards.findIndex(c=>!c.dataset.answered));
      }
    });
    card.append(footer(back,next),check);
  });
  reveal(-1,false);
}
function lastScore({block,panel},last){
  if(last)panel.append(block('p','gs-score','Last test on this device · '+last.score+' out of '+last.total));
}
export function standalone(ui){
  const {params,setup,block,link,photo,button,moveTo,tabs,setQuery,test,remember,recall,split}=ui;
  const exam=params.get('exam'),year=params.get('year')||params.get('grade');
  const y=exam==='naplan'?'n'+year:exam||year;
  if(!levels.includes(y)){
    const {panel,modeBar}=setup('English','english.html',false);
    ui.$('.rs-open').remove();
    modeBar.remove();
    const list=block('div','rs-catalogue');
    const rows=levels.map(id=>{
      const q=id==='K'?kindergarten[0][1]:/^\d$/.test(id)?modelFor(id,firstModel(id)):examModels(id)[{n3:2,n5:5}[id]||0];
      const a=link('',grammarLink(id),'maths-topic');
      a.append(photo(q.art,q.title),block('h3','',label(id)),block('span','','→'));list.append(a);
      return {title:label(id),href:a.href};
    });
    panel.append(list);ui.index(rows,[]);return;
  }
  if(/^\d$/.test(y)){location.replace(grammarLink(y)+'&mode='+modeFor(y,params.get('mode')));return}
  const young=y==='K';
  const {panel,reader,extra}=setup(label(y),young?'learn.html?year=K':exam+'.html'+(exam==='naplan'?'?year='+year:''),young);
  const all=young?kindergarten.flat():examModels(y);
  let mode=modeFor(y,params.get('mode'));
  let index=Number(params.get('card'))-1;
  if(!all[index])index=0;
  function show(n,focus=true){
    ui.reset();extra.replaceChildren();index=n;
    setQuery({card:n+1,mode});
    const group=young?Math.floor(n/5):0;
    const rows=young?kindergarten[group]:all;
    const save=trackGrammar(ui,y,group,{start:young?group*5:0,count:rows.length,topicIndex:n,
      resume:young?null:i=>{mode='practice';show(i)}});
    const key=j=>y+':'+j;
    ui.index(all.map((r,j)=>({key:key(j),title:r.title+' · '+r.text,open:()=>{if(mode==='test')mode='explore';show(j)},current:j===n})),[['All levels','grammar.html']]);
    tabs(mode,m=>{mode=m;show(n)});
    panel.replaceChildren();
    if(mode==='explore'){
      const topics=young?kindergarten.map((set,j)=>({title:set[0].title,open:()=>show(j*5)})):
        all.map((q,j)=>({title:q.note==='4-9'?'Parts of speech':q.questionKind||q.title,open:()=>show(j)}));
      showNotes({...ui,panel},all[n],key(n),()=>{mode='practice';show(n)},topics,young?group:n);
      if(focus)moveTo(reader);
      return;
    }
    if(mode==='test'){
      const scoreKey='acorn:grammar:test:'+key(group);
      const ordered=young?rows:[...rows.slice(n),...rows.slice(0,n)];
      const paper=ordered.map(item=>{
        const q=testModel(item);
        return item.transfer?{...q,options:ui.shuffle(q.options)}:q;
      });
      test(paper,rows.length*(young?90:60),()=>show(n),(score,total)=>{
        remember(scoreKey,{score,total});
        save?.('test',score,total);
      });
      if(!save)lastScore({block,panel},recall(scoreKey));
    }else{
      const q={...all[n],young};
      if(q.transfer)q.options=ui.shuffle(q.options);
      const next=()=>show((n+1)%all.length);
      panel.replaceChildren(split(scene(ui,q,next),
        question(ui,q,young?n%5:n,rows.length,key(n),next,false,save)));
      if(n)extra.append(button('← Previous example',()=>show(n-1)));
    }
    if(focus)moveTo(reader);
  }
  show(index,false);
}

export function earlyExample(y,i){
  if(y==='K')return i===2?kindergarten[3][0]:kindergarten[4][i-3];
  const links={1:{0:0,1:2,5:1},2:{0:8,1:1,3:7,5:11,9:14},3:{0:3,1:6,5:4},
    4:{0:1,1:2,3:10,5:11,6:12,9:15,10:16},5:{0:3,1:4,5:6},6:{0:0,1:1,3:3,5:31}};
  const index=links[y][i];
  const q=modelFor(y,index);
  // Short English lessons use different scenarios from the full grammar chapters.
  const illustrations={3:{0:'grammar/shoes',1:'english-gallery/garden',5:'grammar/pup'},
    5:{0:'english-gallery/bridge',1:'grammar/whistle',5:53},
    6:{0:'grammar/sail',1:'grammar/lab',3:'grammar/tide',5:'grammar/cricket'}};
  q.art=illustrations[y]?.[i]??q.art;
  return q;
}
