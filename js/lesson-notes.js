// Use the same illustrated notebook and text controls as Grammar and Spelling.
export function lessonNotes(ui,{title,intro,method,tip,examples,topics=[],active=0,art,key,words,practice,subject='Vocabulary',passage,methodTitle='How to use it'}){
  const {block,button,panel,listen,bookmark,sizeButton,photo}=ui;
  const page=block('div','gn-page');
  page.dataset.fractionDisplay='off';
  panel.prepend(page);
  if(topics.length){
    const nav=block('nav','gn-nav');
    nav.setAttribute('aria-label',subject+' topics');
    topics.forEach(({title,open},i)=>{
      const tab=button(title,open);
      if(i===active)tab.setAttribute('aria-current','page');
      nav.append(tab);
    });
    page.append(nav);
    requestAnimationFrame(()=>{nav.scrollLeft=nav.children[active].offsetLeft-20});
  }
  const root=block('div','gn-content'),grid=block('div','gn-grid');
  const left=block('section','gn-card left'),right=block('section','gn-card');
  const notes=block('div','notes'),tools=block('div','tools');
  const img=photo(art,title);
  img.className='gn-photo';
  left.append(img,notes);
  const speech=block('div','',[title,intro,method,...examples.flatMap(([s,why])=>[s,why]),tip].join(' '));
  tools.append(block('span','label',subject+' notes'),listen(speech),sizeButton());
  if(key)tools.append(bookmark(key));
  notes.append(tools,block('h2','',title),block('p','intro',intro));
  const rule=block('div','note');
  rule.append(block('h3','',methodTitle),block('p','',method));
  notes.append(rule);
  if(passage)notes.append(passage);
  right.append(block('div','label','Worked examples'));
  for(const [i,[sentence,why,focus]] of examples.entries()){
    const example=block('div','example'),line=block('div','sentence');
    const pos=focus?sentence.toLowerCase().indexOf(focus.toLowerCase()):-1;
    if(pos<0)line.textContent=sentence;
    else line.append(sentence.slice(0,pos),block('span','piece '+['a','b','c'][i%3],sentence.slice(pos,pos+focus.length)),sentence.slice(pos+focus.length));
    example.append(line,block('small','',why));
    right.append(example);
  }
  const challenge=block('div','tip');
  challenge.append(block('b','','Try it yourself'),block('br'),tip);
  right.append(challenge);
  if(words){
    const bank=block('div','examples'),list=block('div','words');
    words.forEach(({title,open,current})=>{
      const b=button(title,open);
      b.setAttribute('aria-pressed',String(current));
      list.append(b);
    });
    bank.append(block('h3','','Explore the words'),list);
    right.append(bank);
  }
  grid.append(left,right);root.append(grid);
  const actions=block('div','gn-actions');
  actions.append(button(words?'All words':passage?'All passages':'All topics',()=>ui.$('.rs-open').click()),
    button('Start practice →',practice,'rs-primary gn-start'));
  page.append(root,actions);
}
