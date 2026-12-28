import {spellingModels} from './spelling-transfer.js?v=wa1';
import {noteFor,examClues} from './spelling-notes-data.js?v=sn1';
import {words} from './spelling-words.js?v=phase2c';

export function spellingNotes(ui,{id,unit,pos=0,topics=[],active=0,key,art,practice,choose}){
  const {block,button,panel,listen,bookmark,sizeButton,photo}=ui;
  const w=unit.words[pos],lesson=noteFor(id,unit,pos);
  lesson.examples=spellingModels(id,lesson.examples);
  const clue=['n3','n5','oc','selective'].includes(id)?examClues[w]:'';
  const page=block('div','gn-page sn-page');
  page.dataset.fractionDisplay='off';
  panel.prepend(page);
  if(topics.length>1){
    const nav=block('nav','gn-nav');
    nav.setAttribute('aria-label','Spelling topics');
    topics.forEach(({title,open},i)=>{
      const tab=button(title,open);
      if(i===active)tab.setAttribute('aria-current','page');
      nav.append(tab);
    });
    page.append(nav);
    requestAnimationFrame(()=>{nav.scrollLeft=nav.children[active].offsetLeft-20});
  }
  function marked(text){
    const line=block('div','sentence');
    let n=0;
    for(const part of text.split(/(\[[^\]]+\])/)){
      line.append(part.startsWith('[')?block('span','piece '+['a','b','c'][n++%3],part.slice(1,-1)):part);
    }
    return line;
  }
  const root=block('div','gn-content'),grid=block('div','gn-grid');
  const left=block('section','gn-card left'),right=block('section','gn-card');
  const notes=block('div','notes'),tools=block('div','tools');
  const img=photo(art,w);
  img.className='gn-photo';
  left.append(img,notes);
  notes.append(tools,block('h2','',unit.t),block('p','intro',lesson.intro));
  const rule=block('div','note');
  rule.append(block('h3','','How to spell it'),block('p','',lesson.method));
  notes.append(rule);
  const speech=block('div');
  if(words[w]&&choose){
    const focus=block('div','note');
    const name=marked(words[w][0]);
    name.classList.add('sn-focus');
    name.append(listen(block('span','',w),'Listen to '+w));
    focus.append(name);
    if(clue)focus.append(block('p','',clue));
    notes.append(focus);
  }
  right.append(block('div','label','Worked examples'));
  for(const [text,why] of lesson.examples){
    const example=block('div','example');
    example.append(marked(text),block('small','',why));
    right.append(example);
  }
  const tip=block('div','tip');
  tip.append(block('b','','Try it yourself'),block('br'),lesson.tip);
  right.append(tip);
  speech.textContent=[unit.t,lesson.intro,lesson.method,choose&&w,clue,
    ...lesson.examples.flat(),lesson.tip].filter(Boolean).join(' ').replace(/[\[\]]/g,'');
  tools.append(block('span','label','Lesson notes'),listen(speech),sizeButton());
  if(key)tools.append(bookmark(key));
  if(choose){
    const bank=block('div','examples'),list=block('div','words');
    unit.words.forEach((word,i)=>{
      const b=button(word,()=>choose(i));
      b.setAttribute('aria-pressed',String(i===pos));
      list.append(b);
    });
    bank.append(block('h3','','Explore the words'),list);
    right.append(bank);
  }
  grid.append(left,right);root.append(grid);
  const actions=block('div','gn-actions');
  actions.append(button(choose?'All words':'All topics',()=>ui.$('.rs-open').click()),
    button('Start practice →',practice,'rs-primary gn-start'));
  page.append(root,actions);
}

export function shortSpellingNotes(ui,y,i,model,practice){
  const titles={1:{2:'Spelling short words',4:'First sounds'},2:{2:'Spelling patterns',6:'Phonics',7:'Compound words',8:'Sound-alike words'},
    3:{2:'Adding -ing'},4:{2:'Suffixes and silent e',7:'Word building',8:'Homophones'},5:{2:'From verbs to nouns'},6:{2:'Spelling and morphology'}};
  const ids=Object.keys(titles[y]);
  const topics=ids.map(j=>({title:titles[y][j],open:()=>location.assign('early-topic.html?year='+y+'&subject=english&lesson='+j+'&mode=explore')}));
  spellingNotes(ui,{id:'s'+y+'-'+i,unit:{t:titles[y][i],words:[model.title]},topics,active:ids.indexOf(String(i)),art:model.explore,practice});
}
