import './device-progress.js?v=1';
import {trackReading} from './reading-progress.js?v=practice-16434bfe19';
import {shortReadingNotes,passageNotes,examReadingNotes,jettyNotes} from './reading-notes.js?v=practice-16434bfe19';
import {trackVocabulary} from './vocabulary-progress.js?v=vn1';
import {vocabularyNotes,shortVocabularyNotes} from './vocabulary-notes.js?v=rc1';
// Shared reading workspace. The adapters keep the question banks and their original identifiers.
import {questionSets} from './grammar-application.js?v=ga3';
import {trackGrammar,shortNotes,standalone,courseGrammar,firstModel,modeFor,grammarLink,earlyExample} from './grammar-studio.js?v=ga3';
import {trackSpelling} from './spelling-progress.js?v=ep1';
import {shortSpellingNotes} from './spelling-notes.js?v=wa1';
import {spellingStudio,spellingInput,sameWord,startLesson,spellingLink,earlySpelling,spellingPicture} from './spelling-studio.js?v=wa1';
import { artwork, artFor, concept, animal, examArt, examTitle } from './reading-art.js?v=r1';

const $ = (q, at=document) => at.querySelector(q);
const all = (q, at=document) => [...at.querySelectorAll(q)];
const params = window.readingRequest || new URLSearchParams(location.search);
const file = location.pathname.split('/').pop();
const isCourse = file==='english-practice.html';
const isEarly = file==='early-topic.html';
const isOne = file==='english-year1-reading.html';
const isTwo = file==='english-year2-reading.html';
const isOC = params.get('exam')==='oc' || file==='oc-reading.html';
const isExam = isOC || file==='selective-reading-practice.html';
const naplan = params.get('exam')==='naplan' && ['3','5'].includes(params.get('year')||params.get('grade'));
const writingWords=file==='selective-practice.html'&&params.get('stream')==='writing'&&!isOC;
const vocabulary = writingWords || file.startsWith('vocabulary') || params.get('subject')==='vocabulary' || (isExam && params.get('topic')==='vocab');
let spelling,grammar,bookmarkStore,libraryName,subjectName;
function setSubject(on,spell=false){
  spelling=spell;
  grammar=on;
  bookmarkStore=spelling?'acorn:spelling:bookmarks':grammar?'acorn:grammar:bookmarks':vocabulary?'acorn:vocabulary:bookmarks':'acorn:reading:bookmarks';
  libraryName=spelling?'Saved words':grammar?'Saved topics':vocabulary?'My words':'My library';
  subjectName=spelling?'Spelling':grammar?'Grammar':vocabulary?'Vocabulary':'Reading';
}
setSubject(file==='grammar.html',file==='spelling.html');
const yearName = y => y==='K'?'Kindergarten':'Year '+y;
const block = (tag,cls='',text='') => {
  const el=document.createElement(tag);
  el.className=cls; el.textContent=text; return el;
};
function button(text,action,cls=''){
  const b=block('button',cls,text);
  b.type='button'; b.onclick=action; return b;
}
function link(text,href,cls=''){
  const a=block('a',cls,text); a.href=href;return a;
}
function shuffle(items){
  const result=items.slice();
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
const lines={
  sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  bookmark:'M5 3h14v18l-7-5-7 5z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
  flag:'M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
  hint:'M9 18h6M10 21h4M9 15a6 6 0 1 1 6 0 M3 3l1 1M21 3l-1 1M2 10H1M22 10h1',
  menu:'M3 5h18M3 12h18M3 19h18'
};
function icon(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',lines[key]);svg.append(path);return svg;
}
function withIcon(key,b){ b.prepend(icon(key));return b; }
let speaking, cleanAudio, reader, panel, library, menu, modeBar, extra, intro;
let scale=0;
function stop(){
  if(speaking){speechSynthesis.cancel();speaking=null;}
  cleanAudio?.();cleanAudio=null;
}
// Prefer the device's Australian voice. The bundled speech clips also work without a system voice.
let dictationContext, dictationBuffer, dictationFile;
function audioFallback(b,track) {
  if(!track || !window.AudioContext){b.textContent='Audio unavailable';return}
  const [pack,from,to]=track.split(',').map(Number);
  const url='assets/dictation/speech-'+pack+'.mp3';
  const ctx=dictationContext ||= new AudioContext();
  const source=ctx.createBufferSource();
  const clear=()=>{
    try{source.stop()}catch{}
    source.disconnect();
    b.setAttribute('aria-pressed','false');
  };
  cleanAudio=clear;
  b.setAttribute('aria-pressed','true');
  const ready=ctx.resume();
  if(dictationFile!==url){
    dictationFile=url;
    dictationBuffer=fetch(url).then(response=>{
      if(!response.ok)throw Error('Audio unavailable');
      return response.arrayBuffer();
    }).then(data=>ctx.decodeAudioData(data));
  }
  Promise.all([ready,dictationBuffer]).then(([,buffer])=>{
    if(cleanAudio!==clear||!b.isConnected)return;
    source.buffer=buffer;
    source.connect(ctx.destination);
    source.onended=()=>{if(cleanAudio===clear)stop()};
    source.start(0,from/1000,(to-from)/1000);
    b.dataset.playback='clip';
  }).catch(()=>{
    if(cleanAudio!==clear)return;
    dictationFile=null;stop();b.textContent='Audio unavailable';
  });
}
window.addEventListener('pagehide',stop);

function listen(target,label='Listen'){
  const b=withIcon('sound',button(label,()=>{
    if(target.matches('.rs-lengthy:not(.rs-expanded)'))target.nextElementSibling.click();
    const was=b.getAttribute('aria-pressed')==='true';stop();
    if(was)return;
    const track=target.dataset.track;
    if(!window.speechSynthesis || (track&&!speechSynthesis.getVoices().length)){audioFallback(b,track);return}
    const walk=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
    const parts=[];
    while(walk.nextNode()){
      const node=walk.currentNode;
      for(const m of node.data.matchAll(/[^.!?\n]+[.!?]*[”’]?/g)){
        if(m[0].trim())parts.push([node,m.index,m[0]]);
      }
    }
    let i=0;
    b.setAttribute('aria-pressed','true');
    cleanAudio=()=>{window.CSS?.highlights?.delete('rs-sentence');b.setAttribute('aria-pressed','false');};
    function next(){
      if(i>=parts.length||!b.isConnected){stop();return;}
      const [node,start,words]=parts[i++];
      if(target.isConnected&&window.Highlight&&CSS.highlights){
        const range=new Range();range.setStart(node,start);range.setEnd(node,start+words.length);
        CSS.highlights.set('rs-sentence',new Highlight(range));
      }
      const utterance=new SpeechSynthesisUtterance(words);
      utterance.lang='en-AU';utterance.rate=reader.classList.contains('rs-little')?.8:.94;
      utterance.onend=()=>{if(speaking===utterance)next()};
      utterance.onerror=()=>{if(speaking===utterance){stop();audioFallback(b,track)}};
      speaking=utterance;speechSynthesis.speak(utterance);
    }
    next();
  },'rs-listen'));
  b.setAttribute('aria-label',label);b.setAttribute('aria-pressed','false');return b;
}
window.addEventListener('pagehide',stop);
function sizeButton(){
  const b=button('Aa',()=>{scale=(scale+1)%3;reader.style.setProperty('--read-size',1+scale*.15+'em');},'rs-size');
  b.setAttribute('aria-label','Change text size');return b;
}
function photo(id,title=''){
  const el=block('img','rs-photo');
  const item=artwork(id);el.src=item.src;el.alt=item.alt||title;
  el.decoding='async';el.onerror=()=>{el.hidden=true};
  return el;
}
function remember(key,data){try{localStorage.setItem(window.AcornDeviceProgress.key(key),JSON.stringify(data))}catch{}}
function recall(key,fallback){try{return JSON.parse(localStorage.getItem(window.AcornDeviceProgress.key(key)))??fallback}catch{return fallback}}
// Store individual vocabulary choices independently so two open lessons cannot
// overwrite one another's saves. Keep reading and previously saved lists intact.
function bookmarks(){
  const saved=new Set(recall(bookmarkStore,[]));
  if(!vocabulary&&!spelling&&!grammar)return saved;
  const has=key=>recall(bookmarkStore+':'+key,saved.has(key));
  return {has};
}
function markButton(b,active){
  b.setAttribute('aria-pressed',String(active));
  b.title=active?'Remove bookmark':grammar?'Save topic':vocabulary||spelling?'Save word':'Bookmark passage';
  b.setAttribute('aria-label',b.title);
}
function bookmark(key){
  const b=withIcon('bookmark',button('',()=>{
    const on=b.getAttribute('aria-pressed')!=='true';
    if(vocabulary||spelling||grammar)remember(bookmarkStore+':'+key,on);
    else{
      const saved=bookmarks();
      if(on)saved.add(key);else saved.delete(key);
      remember(bookmarkStore,[...saved]);
    }
    update();
  },'rs-bookmark'));
  function update(){markButton(b,bookmarks().has(key))}
  if(vocabulary||spelling||grammar)b.dataset.wordKey=key;
  update();return b;
}
window.addEventListener('storage',event=>{
  if(!vocabulary&&!spelling&&!grammar)return;
  if(event.key&&!event.key.startsWith(window.AcornDeviceProgress.key(bookmarkStore)))return;
  const saved=bookmarks();
  for(const b of all('.rs-bookmark[data-word-key]')){
    markButton(b,saved.has(b.dataset.wordKey));
  }
});
// The reading toolbar keeps its menu button on desktop as well as mobile.
function showMenu(on,restoreFocus=false){
  if(!menu?.isConnected)return;
  const toggle=menu.parentElement.querySelector('.rs-menu-toggle');
  menu.hidden=!on;
  toggle.setAttribute('aria-expanded',String(on));
  toggle.setAttribute('aria-label',on?'Close menu':'Open menu');
  if(restoreFocus)toggle.focus();
}
function closeOutside(event){
  if(menu?.isConnected&&!menu.hidden&&!menu.contains(event.target)&&!event.target.closest('.rs-menu-toggle'))showMenu(false);
}
document.addEventListener('touchstart',closeOutside,{passive:true,capture:true});
document.addEventListener('click',closeOutside);
document.addEventListener('focusin',closeOutside);
matchMedia('(max-width: 860px)').addEventListener('change',()=>showMenu(false));
function shell(name,home,young=false){
  stop();
  if(reader)reader.remove();
  document.body.classList.add('rs-active');
  reader=block('div','rs-app'+(young?' rs-little':''));
  reader.style.setProperty('--read-size',1+scale*.15+'em');
  const top=block('header','rs-top as-mobile-ready');
  const brand=link('','index.html','rs-brand');
  const logo=block('img');logo.alt='Acorn & Shine';logo.src='assets/acorn-and-shine-logo-display.webp?v=e78ce868';brand.append(logo);
  const crumbs=block('div','rs-crumbs');crumbs.append(link(name,home),block('span','','›'),subjectName);
  library=block('dialog','rs-dialog');library.setAttribute('aria-label',libraryName);
  const open=withIcon('bookmark',button(libraryName,()=>{if(!menu.hidden)showMenu(false);refreshLibrary();library.showModal()},'rs-open'));
  const toggle=withIcon('menu',button('',()=>showMenu(menu.hidden),'rs-menu-toggle site-menu-button as-mobile-trigger'));
  toggle.setAttribute('aria-label','Open menu');toggle.setAttribute('aria-controls','rs-menu');toggle.setAttribute('aria-expanded','false');
  menu=block('nav','rs-menu');menu.hidden=true;menu.id='rs-menu';
  menu.append(link('Home','index.html'),link(name,home),link('Resources','resources.html'),link('My dashboard','dashboard.html'),link('Sign in','sign-in.html'));
  menu.setAttribute('aria-label',subjectName+' navigation');
  menu.addEventListener('click',event=>{if(event.target.closest('a[href]'))showMenu(false)});
  top.append(brand,crumbs,open,toggle,menu);
  const head=block('div','rs-title');
  modeBar=block('div','rs-tabs as-view-switch');
  modeBar.setAttribute('aria-label',subjectName+' activities');
  head.append(block('h1','',grammar||vocabulary||spelling?subjectName:'Reading comprehension'),modeBar);
  intro=block('div','rs-intro');panel=block('section','rs-panel');extra=block('div','rs-extra');
  $('.rs-top')?.remove(); document.body.prepend(top);
  reader.append(head,intro,panel,extra,library);
  const main=$('main');
  main.prepend(reader);main.classList.add('rs-main');
  document.title=name+' '+subjectName+' | Acorn & Shine';
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu?.isConnected&&!menu.hidden) showMenu(false,true);
});
let entries=[],groupKey='',extraLinks=[];
function refreshLibrary(){
  const saved=bookmarks();
  const heading=block('div','rs-row');heading.append(block('h2','',libraryName),button('Close',()=>library.close()));
  const input=block('input');input.placeholder=grammar?'Search topics':vocabulary||spelling?'Search words':'Search passages';input.type='search';input.setAttribute('aria-label',grammar?'Search topics':vocabulary||spelling?'Search words':'Search passages');
  const list=block('div','rs-index');
  let onlySaved=false;
  const toggle=button('Saved only',()=>{
    onlySaved=!onlySaved;toggle.setAttribute('aria-pressed',String(onlySaved));
    toggle.textContent=onlySaved?(grammar?'All topics':'All words'):'Saved only';fill();
  });
  toggle.setAttribute('aria-pressed','false');
  function fill(){
    list.replaceChildren();
    const term=input.value.trim().toLowerCase();
    for(const [i,row] of entries.entries()){
      if(onlySaved&&!saved.has(row.key||groupKey+i))continue;
      if(!row.title.toLowerCase().includes(term))continue;
      let target=row.href?link(row.title,row.href):button(row.title,()=>{library.close();row.open()});
      if(saved.has(row.key||groupKey+i))withIcon('bookmark',target);
      if(row.current)target.setAttribute('aria-current','page');list.append(target);
    }
    if(!list.childElementCount)list.append(block('p','',grammar?'No topics found.':vocabulary||spelling?'No words found.':'No passages found.'));
  }
  input.oninput=fill;fill();
  const end=block('div','rs-links');for(const [text,href] of extraLinks)end.append(link(text,href));
  library.replaceChildren(heading,input,list,end);
  if((vocabulary||spelling||grammar)&&entries.some(e=>e.key))heading.lastChild.before(toggle);
}
const modes=['Explore','Practice','Test'];
function tabs(active,go){
  modeBar.replaceChildren();
  modes.forEach((name,i)=>{
    const key=name.toLowerCase();
    const b=button(name,()=>go(key),i?'':'ex-mode');
    b.setAttribute('aria-pressed',String(active===key));modeBar.append(b);
  });
}
function setQuery(values){
  const u=new URL(location.href);
  for(let [k,v] of Object.entries(values))if(v==null)u.searchParams.delete(k);else u.searchParams.set(k,v);
  history.replaceState(history.state,'',u);
}
function progress(index,total,key){
  const row=block('div','rs-row');
  row.append(block('h2','','Question '+(index+1)+' of '+total));
  if(key)row.append(bookmark(key));
  const track=block('progress','rs-progress');track.max=total;track.value=index+1;track.setAttribute('aria-label','Question progress');
  return [row,track];
}
function moveTo(el){
  if(!el)return;
  el.tabIndex=-1;el.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<0||el.getBoundingClientRect().top>innerHeight*.65)el.scrollIntoView({block:'start'});
}
function passage(row,testing=false){
  const pane=block('article','rs-story rs-paper');
  const copy=block('div','rs-copy');
  const tag=block('div','rs-tag',row.kind||'Reading');
  const head=block('div','rs-row');
  head.append(block('h2','',row.title));
  const body=block('div','rs-text');
  if(spelling&&row.error){
    const at=row.text.indexOf(row.error);body.append(row.text.slice(0,at),block('mark','',row.error),row.text.slice(at+row.error.length));
  }else if(row.rich)window.renderYear6Text(body,row.text);
  else if(row.word && row.text && row.text.toLowerCase().includes(row.word.toLowerCase())){
    const pos=row.text.toLowerCase().indexOf(row.word.toLowerCase());
    body.append(row.text.slice(0,pos),block('mark','',row.text.slice(pos,pos+row.word.length)),row.text.slice(pos+row.word.length));
  }else body.textContent=row.text||'';
  if(!testing)head.append(listen(body));
  head.append(sizeButton());
  copy.append(tag,head,body);
  if(row.text?.length>340){
    const expand=button('Read full passage ›',()=>{
      const open=body.classList.toggle('rs-expanded');
      expand.setAttribute('aria-expanded',String(open));
      expand.textContent=open?'Show less ↑':'Read full passage ›';
      if(!open)moveTo(head);
    },'rs-expand');
    expand.setAttribute('aria-expanded','false');
    body.classList.add('rs-lengthy');copy.append(expand);
  }
  if(!row.fullTest)pane.append(photo(row.art,row.title));
  pane.append(copy);
  if(row.fullTest && testing){body.classList.add('rs-expanded');copy.querySelector('.rs-expand')?.remove();}
  if(!testing){
    const foot=block('div','rs-foot');
    foot.append(withIcon('book',button(spelling?'All words':grammar?'All topics':vocabulary?'Word list':'Passages',()=>$('.rs-open').click())));
    if(row.next)foot.append(button(grammar?'Next example →':vocabulary||spelling?'Next word →':'Next passage →',row.next));
    pane.append(foot);
  }
  return pane;
}
function choices(row,selected,select){
  const wrap=block('div','rs-choices');
  row.options.forEach((value,i)=>{
    const b=button(value,()=>{for(const btn of wrap.children)btn.setAttribute('aria-pressed',String(btn===b));select(i)});
    b.setAttribute('aria-pressed',String(i===selected));wrap.append(b);
  });
  if(row.images){
    wrap.classList.add('vs-pictures');
    [...wrap.children].forEach((b,i)=>{
      const img=photo(row.images[i]);img.className='vs-thumb';b.prepend(img);
    });
  }
  return wrap;
}

function readingStyle(){
  document.body.classList.add('rc-active');
  if($('link[href*="grammar-studio.css?v=rc1"]'))return;
  const sheet=block('link');sheet.rel='stylesheet';sheet.href='css/grammar-studio.css?v=rc1';
  document.head.append(sheet);
}
function style(){
  if($('#rs-style'))return;
  const sheet=block('link');sheet.rel='stylesheet';sheet.href='css/reading-studio.css?v=r2';sheet.id='rs-style';
  document.head.append(sheet);
  if(vocabulary){
    for(const name of ['grammar','vocabulary']){
      const v=block('link');v.rel='stylesheet';v.href='css/'+name+'-studio.css?v=vn1';document.head.append(v);
    }
    document.body.classList.add('vs-active');
  }
}
function yearShell(y){
  shell((naplan?'NAPLAN ':'')+yearName(y),naplan?'naplan.html?year='+y:'learn.html?year='+y,y==='K'||+y<=2);
  groupKey='year:'+y+':';
  if(spelling){
    document.body.classList.add('ss-active');
    extraLinks=[['Full spelling course',spellingLink(y)],['All levels','spelling.html']];return;
  }
  if(grammar){
    document.body.classList.add('gs-active');
    extraLinks=[['Full grammar course',grammarLink(y)],['All levels','grammar.html']];return;
  }
  if(vocabulary){
    extraLinks=[['Vocabulary topics','subject.html?year='+y+'&subject=vocabulary'+examSuffix()],['Word cards',libraryUrl(y)],['All levels','vocabulary.html']];
    return;
  }
  readingStyle();
  extraLinks=[['Reading topics','subject.html?year='+y+'&subject=reading'+examSuffix()]];
  if(y!=='K')extraLinks.push(['Reading library',libraryUrl(y)]);
}
function examSuffix(){return naplan?'&exam=naplan':''}
function libraryUrl(y){
  if(vocabulary)return naplan||y==='K'?'vocabulary.html?year='+y+examSuffix():'vocabulary-year'+y+(y==='1'?'-stories':'')+'.html';
  return y==='1'||y==='2'?'english-year'+y+'-reading.html':'english-practice.html?grade='+y+'&skill=reading'+examSuffix();
}
function split(left,right){
  const grid=block('div','rs-grid');grid.append(left,right);return grid;
}
function footer(...actions){
  const bar=block('div','rs-actions');bar.append(...actions.filter(Boolean));return bar;
}
function hint(message,young=false){
  const box=block('details','rs-hint');
  box.append(withIcon('hint',block('summary','',young?'Find a clue':'Show a hint')),block('p','',message));return box;
}
function annotate(body,question){
  if(!body||body.children.length)return;
  const phrase=question.match(/[“"](.+?)[”"]/)?.[1]||question.match(/square of gold/i)?.[0];
  const words=body.textContent;
  const start=phrase?words.toLowerCase().indexOf(phrase.toLowerCase()):-1;
  if(start>=0)body.replaceChildren(words.slice(0,start),block('mark','',words.slice(start,start+phrase.length)),words.slice(start+phrase.length));
}
function normalise(row,items){
  return items.filter(x=>Array.isArray(x?.[1])).map(([prompt,options,index,tip,markId])=>({markId,
    ...row,prompt,options:shuffle(options),answer:options[index],tip:tip||row.tip
  }));
}
function quiz(rows,examPage=false,save,start=0){
  let at=0;const responses=[],entries=[],marked=new Set();
  function renderQuestion(i){
    stop();at=i;
    const q=rows[i],story=passage(q),card=block('section','rs-paper rs-question');
    const title=block('h3','',q.prompt);
    const next=button('Next question →',()=>renderQuestion(i+1),'rs-primary');
    const back=button('← Previous',()=>renderQuestion(i-1));
    const feedback=block('div','rs-feedback');feedback.setAttribute('role','status');
    const opts=choices(q,responses[i],n=>{responses[i]=n;check.disabled=false;});
    if(examPage)opts.id='answers';
    const check=button('Check answer →',async()=>{
      if(!marked.has(at)){
        if(responses[i]==null||!await acornMark(q,q.options[responses[i]]))return;
        marked.add(at);
        if(vocabulary&&examPage)save?.('word',Number(q.options[responses[i]]===q.answer),1,i);
        else if(vocabulary)save?.('practice',[...marked].filter(j=>rows[j].options[responses[j]]===rows[j].answer).length,marked.size);
        else save?.('question',Number(q.options[responses[i]]===q.answer),1,i);
        if(marked.size===rows.length){window.dispatchEvent(new CustomEvent("acorn-complete",{detail:{kind:'practice',subject:"english"}}));}
      }
      show();
    },'rs-primary');
    const actions=footer(i&&back,check);
    check.disabled=responses[i]==null;
    card.append(...progress(i,rows.length,q.key));
    if(reader.classList.contains('rs-little'))title.prepend(listen(title.cloneNode(true),'Listen to question'));
    card.append(title,opts);
    const clue=hint(q.tip||'Read the question again. Find the sentence that mentions the same idea.',reader.classList.contains('rs-little'));
    card.append(clue,feedback,actions);
    if(!q.markId&&i%2)window.ResponseLab?.attach(opts,check,q.answer,q.prompt,vocabulary?'vocabulary':'reading',{
      values:q.options,value:entries[i],done:marked.has(i),change:v=>entries[i]=v
    });
    if(marked.has(i))show();
    function show(){
      const ok=q.options[responses[i]]===q.answer;
      if(!vocabulary&&!story.querySelector('.rl-why'))window.ResponseLab?.reading(story,q);
      [...opts.children].forEach((b,n)=>{b.disabled=true;if(q.options[n]===q.answer)b.classList.add('correct');else if(n===responses[i])b.classList.add('wrong')});
      feedback.textContent=(ok?'Correct! ':'The answer is “'+q.answer+'”. ')+(q.tip||'');
      feedback.classList.toggle('rs-wrong',!ok);
      check.replaceWith(i+1<rows.length?next:button(examPage?'Practise again':'Next passage →',examPage?()=>location.reload():q.next,'rs-primary'));
    }
    annotate($('.rs-text',story),q.prompt);
    panel.replaceChildren(split(story,card));
    if(i)moveTo(rows[i-1].text===q.text?card:story);
  }
  renderQuestion(start);
}
let clock;
function test(rows,seconds,again,save,mock=null){
  clearInterval(clock);stop();intro.replaceChildren();
  const landing=block('section','rs-paper rs-question');
  const full=Boolean(mock?.full);
  // The last three questions each span eight separately marked parts.
  // Keep the saved response index independent of the displayed question.
  // Saved answers, flags and receipts use service indices. Only the part
  // labels and the order of navigation, review and results change.
  let order=rows.map((_,n)=>n);
  function questionLabel(row,totals=false){
    return 'Question '+row.question+(totals?' of 17':'')+
      (row.part?' · Part '+row.part+(totals?' of 8':''):'');
  }
  const start=button('Start test →',begin,'rs-primary');start.id=writingWords?'wordTestStart':'startMock';
  landing.append(block('h2','',spelling?'Timed spelling test':grammar?'Timed grammar test':vocabulary?'Timed vocabulary test':'Timed reading test'),block('h3','',rows.length+' questions · '+Math.floor(seconds/60)+' min'+(seconds%60?' '+seconds%60+' sec':'')),
    block('p','',(spelling?'Read each sentence and answer the spelling question.':(grammar?'Read each sentence':vocabulary?'Study the word':'Read the passage')+' and choose one answer for each question.')+' You can flag questions and return to them before you finish.'),start);
  if(full){
    landing.firstChild.textContent=mock.title;
    landing.querySelector('h3').textContent='17 questions · 38 answers · 45 minutes';
    landing.querySelector('p').textContent='Read the passages and choose the best answer for each part. You can flag a question or part and return to it before submitting. No hints or marking until the test ends. Each answer is worth one mark.';
  }
  const preview=passage(rows[0],true);
  $('.rs-expand',preview)?.remove();$('.rs-text',preview).remove();$('.rs-size',preview).remove();
  if(full){
    preview.querySelector('.rs-tag').textContent='SELECTIVE READING';
    preview.querySelector('h2').textContent='Full reading paper';
    preview.querySelector('.rs-copy').append(block('p','','Fiction, non-fiction, poetry, paired texts, sentence placement and multiple extracts.'));
  }
  panel.replaceChildren(split(preview,landing));
  const answers=[],flags=new Set();let i=0,deadline,done=false,sync,reviewing=false,submitting=false;
  function checkpoint(){
    if(!done)sync?.save({answers,position:i,deadline,flags,phase:reviewing?'review':'active'});
  }
  const strip=block('div','rs-time');
  const time=withIcon('clock',block('strong'));
  const track=block('progress');track.max=seconds;track.setAttribute('aria-label','Time remaining');
  const count=block('b');
  let reviewList,reviewSummary;
  const flag=withIcon('flag',button('Flag for review',()=>{
    if(flags.has(i))flags.delete(i);else flags.add(i);
    update();checkpoint();
    if(reviewing){
      reviewList.children[order.indexOf(i)].textContent=reviewLabel(rows[i],i);
      reviewSummary.textContent=reviewCounts();
    }
  }));
  strip.append(time,track,count,flag);
  function update(){
    const r=rows[i];
    count.textContent=full?questionLabel(r,true):'Question '+(i+1)+' of '+rows.length;
    flag.setAttribute('aria-pressed',String(flags.has(i)));flag.lastChild.textContent=flags.has(i)?'Flagged':'Flag for review';
  }
  function tick(){
    const t=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    track.value=t;time.replaceChildren(icon('clock'),'Time left  '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'));
    if(!t)finish(false,true);
  }
  function begin(){
    answers.length=0;flags.clear();done=false;reviewing=false;i=0;
    deadline=Date.now()+seconds*1000;
    run();
  }
  function run(saved){
    clearInterval(clock);
    if(saved?.phase==='complete'){finish(true,saved.expired);return}
    if(!saved&&sync){answers.length=rows.length;answers.fill(null);checkpoint()}
    intro.replaceChildren(strip);
    clock=setInterval(tick,500);tick();
    if(done||submitting)return;
    if(reviewing){update();review()}else display(i);
  }
  let preparing=false;
  async function launch(connection,saved,seed){
    if(preparing)return;
    sync=connection;
    // A random sample on the server must be reproduced before shuffling
    // its positions on the client. Never apply old answers to another set.
    if(mock.prepare){
      preparing=true;start.disabled=true;
      try{
        await mock.prepare(seed);
      }catch{
        start.textContent='Retry loading this test';
        return;
      }finally{preparing=false;start.disabled=false}
    }
    const set=sync.draw(mock.generate);
    if(!set){
      if(mock.prepare&&saved&&!landing.querySelector('.rs-new-paper')){
        const fresh=button('Start a new test',()=>{
          if(!window.confirm('A new test will replace the saved attempt. Continue?'))return;
          fresh.remove();
          sync.restart();
        },'rs-new-paper');
        landing.append(block('p','','This older paper cannot be reconstructed. Your score or progress is unchanged.'),fresh);
      }
      return;
    }
    rows=set;
    if(full){
      order=mock.order(seed);
      order.slice(30).forEach((n,k)=>{rows[n].part=k+1});
    }else order=rows.map((_,n)=>n);
    if(!saved){begin();return}
    answers.splice(0,answers.length,...saved.answers);
    flags.clear();saved.flags.forEach(n=>flags.add(n));
    i=saved.position;deadline=saved.deadline_ms;done=false;
    reviewing=saved.phase==='review';
    run(saved);
  }
  if(full&&!window.AcornDeviceProgress?.key('mock')?.startsWith('acorn:local:')){
    // Guests can resume on this browser only. No anonymous work goes to the
    // account service. Separate key per immutable paper and bank version.
    const key='acorn:guest:selective-reading-full:v1:'+mock.topic;
    const status=block('p','mock-sync','Guest · saved on this device only');
    status.setAttribute('role','status');panel.before(status);
    let saved=null;
    try{
      const value=JSON.parse(localStorage.getItem(key));
      if(value&&Array.isArray(value.answers)&&value.answers.length===rows.length&&
         value.answers.every((answer,n)=>answer===null||Number.isInteger(answer)&&answer>=0&&answer<rows[n].options.length)&&
         Number.isInteger(value.position)&&value.position>=0&&value.position<rows.length&&
         Array.isArray(value.flags)&&value.flags.every(n=>Number.isInteger(n)&&n>=0&&n<rows.length)&&
         Number.isFinite(value.deadline_ms)&&['active','review','complete'].includes(value.phase))saved=value;
    }catch{}
    const freshSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
    // Old guest checkpoints have no seed and default to layout zero.
    let seed=saved?(saved.seed>>>0):freshSeed();
    const conn={
      draw:generate=>generate(),
      save(state){
        try{localStorage.setItem(key,JSON.stringify({...state,seed,deadline_ms:state.deadline,flags:[...state.flags]}));
          status.textContent='Guest · saved on this device only';}
        catch{status.textContent='Guest · could not save. Keep this tab open.';}
      },
      restart(){seed=freshSeed();launch(conn,null,seed)}
    };
    start.textContent=saved?(saved.phase==='complete'?'View results':'Resume test'):'Start test →';
    start.onclick=()=>launch(conn,saved,seed);
    if(mock.auto)start.click();
  }else if(mock&&window.MockProgress){
    window.MockProgress.bind({course:mock.course,paper:'reading',topic:mock.topic,
      host:panel,button:start,launch,auto:mock.auto,assessmentV2:mock.course==='selective'&&!mock.full,
      positionLabel:full?(n,seed)=>{
        if(!rows[n])return;
        const part=n<30?rows[n].part:mock.order(seed).indexOf(n)-29;
        return questionLabel({...rows[n],part});
      }:undefined});
  }else if(mock?.auto)start.click();
  function display(n){
    if(i!==n||reviewing){
      reviewing=false;i=n;checkpoint();
    }
    stop();i=n;update();const row=rows[n],card=block('section','rs-paper rs-question');
    const options=row.typed?spellingInput(block,row.prompt,answers[n],value=>answers[n]=value):choices(row,answers[n],k=>{
      answers[n]=k;checkpoint();
    });
    const at=order.indexOf(n),nextIndex=order[at+1],last=at===order.length-1;
    const next=button(last?'Review answers →':full?questionLabel(rows[nextIndex])+' →':'Next question →',()=>last?review():display(nextIndex),'rs-primary');
    card.append(block('div','rs-tag',row.testTitle?'Word meaning':row.questionKind||row.kind),block('h3','',row.prompt));
    if(spelling&&row.typed&&!row.error){
      const audio=block('span','',row.markId?'':row.answer);
      if(row.recording)audio.dataset.track=row.recording;
      const play=listen(audio,'Hear the word');
      play.classList.add('ss-repeat');card.append(play);
    }
    card.append(options,
      footer(at&&button('← Previous',()=>display(order[at-1])),full&&button('Question navigator',review),next));
    panel.replaceChildren(split(passage(row,true),card));moveTo(strip);
  }
  function response(q,n){return q.typed?answers[n]:q.options[answers[n]]}
  function reviewLabel(q,n){
    const label=full?questionLabel(q)+' · ':(n+1)+'. ';
    return label+(flags.has(n)?'⚑ ':'')+(response(q,n)??'Unanswered');
  }
  function reviewCounts(){
    const answered=answers.filter(x=>x!=null).length;
    const remaining=full?' · '+(rows.length-answered)+' unanswered':'';
    return answered+' answered'+remaining+' · '+flags.size+' flagged';
  }
  function review(){
    if(!reviewing){reviewing=true;checkpoint()}
    stop();
    const card=block('section','rs-paper rs-question');
    reviewList=block('div','rs-index');
    order.forEach(n=>reviewList.append(button(reviewLabel(rows[n],n),()=>display(n))));
    reviewSummary=block('p','',reviewCounts());
    reviewSummary.setAttribute('aria-live','polite');
    const submit=button('Finish test',()=>{
      const missing=rows.length-answers.filter(x=>x!=null).length;
      if(full&&missing&&!window.confirm(missing+(missing===1?' part is':' parts are')+' unanswered. Finish the test anyway?'))return;
      finish();
    },'rs-primary');
    card.append(block('h2','','Review answers'),reviewSummary,reviewList,
      footer(button('← Back',()=>display(i)),submit));
    panel.replaceChildren(card);moveTo(strip);
  }
  async function finish(restoring=false,expired=false){
    if(done||submitting)return;
    submitting=true;
    clearInterval(clock);
    if(full){
      const waiting=block('section','rs-paper rs-question');
      waiting.append(block('h2','','Checking your reading test…'),block('p','','Your submitted answers are locked while results are checked.'));
      panel.replaceChildren(waiting);
      intro.replaceChildren();
    }
    try{
      if(rows.some(q=>q.markId)&&(!window.acornSubmit||!await window.acornSubmit(rows,rows.map((q,n)=>response(q,n)??null))))throw Error('Could not confirm result');
      if(full&&rows.some(q=>typeof q.answer!=='string'||!q.options.includes(q.answer)))throw Error('Incomplete marking response');
    }catch(error){
      submitting=false;
      if(full){
        const waiting=block('section','rs-paper rs-question');
        waiting.append(block('h2','','Could not check your answers'),block('p','','Your answers are unchanged. Retry the same submission when connected.'),button('Retry submission',()=>finish(restoring,expired),'rs-primary'));
        panel.replaceChildren(waiting);
      }else console.error(error);
      return;
    }
    done=true;submitting=false;stop();intro.replaceChildren();
    if(!restoring&&answers.some(v=>v!=null&&v!=='')){window.dispatchEvent(new CustomEvent("acorn-complete",{detail:{kind:'test',subject:"english"}}));}
    const box=block('section','rs-paper rs-question');let score=0;
    order.forEach(n=>{
      const q=rows[n],pick=response(q,n),ok=q.typed?sameWord(pick,q.answer):pick===q.answer;if(ok)score++;
      const detail=block('details','rs-hint');
      detail.append(block('summary',ok?'':'rs-wrong',(full?questionLabel(q)+' · ':(n+1)+'. ')+(ok?'Correct':full&&pick==null?'Unanswered':'Review')+' · '+q.prompt),
        block('p','rs-text',q.text),block('p','','Your answer — '+(pick??'Unanswered')),block('strong','','Answer — '+q.answer),block('p','',q.tip||''));
      box.append(detail);
    });
    if(!restoring){
      sync?.save({answers,position:i,deadline,flags,phase:'complete',scores:[score],expired});
      save?.(score,rows.length);
    }
    box.prepend(block('h2','','Test complete · '+score+' / '+rows.length));
    if(full){
      const summary=block('section','rs-summary');
      summary.append(block('h3','','Reading performance'));
      for(const kind of new Set(rows.map(q=>q.kind))){
        const indices=rows.map((q,i)=>q.kind===kind?i:-1).filter(i=>i>=0);
        summary.append(block('p','',kind+' · '+indices.filter(i=>response(rows[i],i)===rows[i].answer).length+' / '+indices.length));
      }
      box.firstChild.after(summary);
    }
    const retry=button('New test',async()=>{
      if(!full){if(sync&&mock?.refresh){retry.disabled=true;try{await mock.refresh();sync.restart()}catch{retry.disabled=false;retry.textContent='Retry loading a new test'}return;}sync?sync.restart():again();return;}
      retry.disabled=true;
      try{
        await mock.refresh();
        if(sync)sync.restart();else again();
      }catch{retry.disabled=false;retry.textContent='Retry loading a new test';}
    },'rs-primary');
    box.append(retry);panel.replaceChildren(box);moveTo(box);
  }
}


const examLink=(id,view)=>(isOC?'selective-practice.html?exam=oc&stream=reading&':'selective-reading-practice.html?')+'topic='+id+'&view='+view;
const names={
  oc:['Bats at Dusk','After the Storm','Counting Lids','On the Path','Two Views','On Stage','At the Museum','A Rainy Afternoon','The Empty Platform','The Folded Note','The Clock','The Kite','A Full Hall','By the River','Through the Gate','The Narrow Track','Sports Day','A Letter','A Note','The Invitation','Morning Mist','A Breeze','The Curtain','After Dark','First Steps','The Ice Cube','The Map','The Experiment','A Paragraph','The Night Market','The Bus','The Creek','Different Accounts','Steep Hills','Reading a Map','Two Sources'],
  sel:['The Advert','The Last Ferry','After the Flood','The Headline','A Busy Market','The Path Survey','Two Accounts','The River Trail','The Prize','A Choice','The Experiment','Earlier That Day','The Old Route','The Proposal','The Letter','The Commission','An Audience','The Invitation','Borrowing Books','The Student Editor','The City','The Ridge','The Poet','The Audience','The Wind','After the Storm','The Draft','The Rescue','The Class Test','The Bus','The Night Market','An Argument','The Editor','Blue Panels','Two Methods','Two Classes']
};
function examTabs(id,view){
  modeBar.classList.add('mr-tabs','sl-activities');
  modes.forEach((label,i)=>{
    const v=i===2?'mock':label.toLowerCase();
    const a=link(label,examLink(id,v));
    if(v===view)a.setAttribute('aria-current','page');modeBar.append(a);
  });
  if(!isOC&&!vocabulary){
    const a=link('Full Test',examLink(id,'full'));
    if(view==='full')a.setAttribute('aria-current','page');
    modeBar.append(a);
  }
}
async function fullReading(){
  const {FULL_READING_PAPERS,fullReadingPaper,loadFullReadingRows,readingOrder}=await import('./selective-reading-full.js?v=2');
  const selected=fullReadingPaper(params.get('paper'));
  const href=id=>examLink('mixed','full')+(id?'&paper='+id:'');
  const home=link('← All full tests',href(),'rs-primary');
  entries=FULL_READING_PAPERS.map(p=>({title:'Full test '+p.id.slice(2)+' · '+p.title,href:href(p.id),current:p===selected}));
  extraLinks=[['All full tests',href()],['Mixed practice',examLink('mixed','practice')]];
  if(!selected){
    const list=block('section','rs-paper rs-question');
    list.append(block('h2','','Full Selective Reading tests'),block('p','','Choose a complete original exam-style paper. 17 questions, 38 answers, 45 minutes. Free for guests and students.'));
    const links=block('div','rs-index');
    for(const [i,p] of FULL_READING_PAPERS.entries()){
      const card=link('Full Test '+(i+1)+' · '+p.title,href(p.id));
      links.append(card);
    }
    list.append(links,block('p','','Official NSW practice materials are available separately.'));
    list.append(link('NSW practice tests','https://education.nsw.gov.au/schooling/parents-and-carers/choosing-a-school-setting/selective-high-schools/placement-test/selective-high-school-practice-tests'));
    panel.replaceChildren(list);
    return;
  }
  extra.append(home);
  const title='Full Test '+selected.id.slice(2)+' · '+selected.title;
  // The account mock table already accepts 38 answers and gives each paper a
  // separate record on all linked dashboards. Do not double-count using
  // student_reading_progress.
  let deck=await loadFullReadingRows(selected.id);
  const generate=()=>deck.map(row=>({...row,options:[...row.options],fullTest:true}));
  const refresh=async()=>{deck=await loadFullReadingRows(selected.id);};
  test(generate(),2700,()=>location.reload(),null,{
    course:'selective',paper:'reading',topic:'full-reading.'+selected.id,generate,refresh,full:true,title,order:seed=>readingOrder(selected.id,seed),
    auto:params.has('start')
  });
}
export async function exam(){
  style();
  const oc=isOC,bank=window.SKILLUP_READING;
  const id=params.get('topic'),requested=params.get('start')==='mock'?'mock':params.get('view')||(params.has('start')?'practice':'explore');
  const view=requested==='learn'?'practice':requested;
  if(view!==requested)setQuery({view});
  const topics=bank.topics;
  const chosen=topics.find(t=>t[0]===id);
  const topic=chosen?.[0]||(id==='mixed'||['mock','practice'].includes(view)?'mixed':'quick');
  const label=topics.find(t=>t[0]===topic)?.[2]||'Mixed reading';
  $('body > header')?.remove();$('main').replaceChildren();
  shell(oc?'OC':'Selective',oc?'oc.html':'selective.html');
  if(!vocabulary)readingStyle();
  examTabs(topic,view);
  if(view==='full'&&!oc&&!vocabulary){
    groupKey='selective:full-reading:';
    try{await fullReading()}catch(e){
      console.error(e);
      panel.replaceChildren(block('p','','Full tests could not load. Please check your connection.'),button('Retry loading',()=>location.reload(),'rs-primary'));
    }
    return;
  }
  groupKey=(oc?'oc':'selective')+':';
  const aside=block('aside'),nav=block('nav','rs-links');
  entries=topics.map(([key,,text])=>{
    const href=examLink(key,view);
    const a=link(text,href);if(topic===key)a.setAttribute('aria-current','page');
    nav.append(a);return {key:groupKey+key,title:text,href,current:key===topic};
  });
  aside.append(block('h2','','Reading skills'),nav);extra.append(aside);
  extraLinks=[['Mixed test',examLink('mixed','mock')],['Mixed practice',examLink('mixed','practice')]];
  if(!oc&&!vocabulary)extraLinks.unshift(['Full reading tests',examLink('mixed','full')]);
  if(vocabulary)extraLinks.unshift(['Word cards','vocabulary.html?exam='+(oc?'oc':'selective')]);
  const mixed=block('div','rs-links');
  for(const [text,href] of extraLinks)mixed.append(link(text,href));extra.append(mixed);
  const independentTest=!oc&&view==='mock'&&!params.has('legacy-test');
  const pool=await acornDraw(independentTest?{kind:'read-assessment',course:'selective',topic,test:true,assessment:'v2'}:{kind:'read',topic});const mapAssessmentRows=pool=>pool.map(q=>({
    title:examTitle(q.passage)||q.name,kind:topics.find(t=>t[0]===q.topic)[2],topic:q.topic,
    markId:q.markId,text:q.passage,prompt:q.text,answer:q.answer,options:q.choices,tip:q.tip,
    art:examArt(q.passage),key:groupKey+q.topic,next:()=>location.reload()
  }));
  const rows=mapAssessmentRows(pool);
  const skill=chosen?.[0]||'quick';
  const models=await acornDraw({kind:'read-models',course:oc?'oc':'sel',topic:skill});
  const save=vocabulary?trackVocabulary(grammarUI(),oc?'reading-oc':'reading-selective',0,{
      count:rows.length+4,resume:i=>location.assign(examLink(topic,'practice')+'&question='+(i+1))
    }):
    trackReading(grammarUI(),oc?'oc':'selective',topic==='mixed'?9:topics.findIndex(t=>t[0]===topic),{
      count:rows.length,resume:i=>location.assign(examLink(topic,'practice')+'&question='+(i+1))
    });
  if(view==='explore'&&vocabulary){
    vocabularyNotes(grammarUI(),{
      title:oc?'Finding meaning from clues':'Meaning, tone and implication',
      intro:oc?'Context is the information around a word. A cause, a contrast or a result can tell you which meaning the writer intended.':'A familiar word can carry an unexpected meaning. Read for the writer’s attitude as well as the literal sense. A phrase may carry one idea as an idiom.',
      method:oc?'Cover the unfamiliar word. Read on and point to the strongest clue. Predict a meaning and put it back into the sentence. Check that it explains every detail.':'Restate the claim in plain language. Check what the highlighted detail implies about certainty, purpose or feeling. Reject choices that exaggerate the evidence.',
      art:oc?'vocabulary/0-7':examArt(models[0].passage),key:groupKey+topic,
      examples:models.map(m=>[m.passage,m.choices[0]+' — '+m.steps[2],m.clue]),
      tip:'Replace one of the words with a close alternative. Which detail in the passage would have to change for it to fit?',
      practice:()=>location.assign(examLink(topic,'practice'))
    });
    return;
  }
  if(view==='explore'){
    examReadingNotes(grammarUI(),skill,oc,models,examArt(models[0].passage),groupKey+topic,
      ()=>location.assign(examLink(topic,'practice')));
    return;
  }
  if(view==='practice'&&!vocabulary&&topic!=='mixed'){
    const guide=block('details','rc-guide');
    guide.append(block('summary','','Four guided examples with Masrur'));
    extra.prepend(guide);
    const resources=await Promise.all([
      import('./reading-explore.js?v=practice-16434bfe19'),import('./thinking-player.js?v=reading1')
    ]).catch(()=>null);
    if(!resources){
      guide.replaceChildren(block('summary','','Guided examples unavailable'),
        block('p','','You can still practise below. Reload this page to try loading the examples again.'));
    }else{
      const [{example},{card}]=resources;
      for(let i=0;i<4;i++){
        const q=example(skill,!oc,i,{[oc?'oc':'sel']:{[skill]:models}});
        const wrap=card(q,'Think first','think'),figure=$('.tk-figure',wrap);
        const title=names[oc?'oc':'sel'][topics.findIndex(t=>t[0]===skill)*4+i];
        const story=passage({title,kind:label,art:examArt(figure.textContent)},true);
        const audio=$('.tk-audio',wrap);audio.setAttribute('aria-label','Listen to Masrur');
        $('.rs-size',story).before(audio);$('.rs-text',story).replaceWith(figure);figure.classList.add('rs-text');
        const work=block('section','rs-paper rs-question');
        work.append(...wrap.children);wrap.append(story,work);wrap.classList.add('rs-grid');
        $('.tk-line',work).append(bookmark(groupKey+skill));
        $('.tk-options',work).classList.add('rs-choices');
        for(const b of all('.tk-options button',work))b.setAttribute('aria-label',b.textContent);
        $('summary',work).textContent='See the 3 steps';
        guide.append(wrap);
      }
    }
  }
  if(view==='mock'){
    const mixed=topic==='mixed',set=independentTest?shuffle(rows):shuffle(rows).slice(0,mixed?30:20);
    // The bank already randomises choices at page load. Start from the same
    // option order before applying the saved seed on a different device.
    const generate=()=>shuffle(rows).slice(0,set.length).map(q=>({
      ...q,options:shuffle([...q.options].sort())
    }));
    test(set,mixed?2100:topic==='quick'?1200:set.length*75,()=>location.reload(),(score,total)=>{
      save?.('test',score,total);
      remember('skillup-'+(oc?'oc':'selective')+'-reading-last',{score,total,pct:Math.round(score*100/total),date:new Date().toISOString()});
    },{course:oc?'oc':'selective',topic,generate,auto:params.has('start'),prepare:oc&&mixed?async seed=>{
      const samePool=await acornDraw({kind:'read',topic,seed});
      if(!Array.isArray(samePool)||samePool.length<set.length)throw Error('Incomplete reading set');
      rows.splice(0,rows.length,...mapAssessmentRows(samePool));
    }:null,refresh:independentTest?async()=>{const next=await acornDraw({kind:'read-assessment',course:'selective',topic,test:true,assessment:'v2'});rows.splice(0,rows.length,...mapAssessmentRows(next));}:null});
  }else if(vocabulary){
    // Replace the old worked-example slots with short unseen passages.
    // Leave subsequent indices intact for students returning to their set.
    const starts=oc?[
      ['The tracks grew faint. Soon we could see only one paw print in the sand.','What does “faint” mean here?','Hard to see','Too loud','Deeply pressed','Only one mark could still be seen.'],
      ['We had to ration the water. Each walker received just half a cup.','Why was the water rationed?','To limit how much each person used','To make it warmer','To check its colour','Half a cup is a fixed allowance.'],
      ['Ned was reluctant to dive. He stood at the edge while three others took their turns.','Which word could replace “reluctant”?','Hesitant','Eager','Unable','Waiting while others dive suggests hesitation.'],
      ['The kite hovered above the dunes, barely changing position.','What did the kite do?','Stayed nearly still in the air','Fell to the ground','Spun in circles','The phrase about position rules out a fall or a spin.']
    ]:[
      ['The engineer described the design as promising, subject to further trials.','What does “subject to” imply?','The judgement depends on more testing','The design has passed every test','No test is planned','The trials are the only promising part','The judgement is conditional.'],
      ['Calling the delay a minor inconvenience, the mayor stepped past a queue that stretched for three blocks.','What does the contrast suggest about “minor”?','It understates the disruption','It measures the queue precisely','It expresses gratitude','It promises an immediate solution','The size of the queue challenges the restrained description.'],
      ['The biographer pieced together a portrait of the explorer from fragments of letters and receipts.','What is meant by “a portrait” here?','An account of a person’s character and life','An oil painting','A catalogue of expenses alone','A single letter','The writer uses several sources to reconstruct a life.'],
      ['The museum welcomed the offer in principle but requested a complete inventory before signing.','How firm is the museum’s commitment?','It agrees broadly but has yet to finalise the deal','It has signed a contract','It rejects the proposal entirely','It refuses to inspect the items','The request before signing qualifies the welcome.']
    ];
    const warmups=starts.map(([text,prompt,...items])=>{
      const tip=items.pop();
      return {title:label,kind:label,topic,text,prompt,answer:items[0],options:shuffle(items),tip,
        art:examArt(text),key:groupKey+topic};
    });
    const deck=[...warmups,...rows],start=Number(params.get('question'))-1;
    quiz(deck,true,save,deck[start]?start:0);
  }else{
    const start=Number(params.get('question'))-1;
    quiz(rows,true,save,rows[start]?start:0);
  }
}
function ocSample(){
  const activity=$('#activity'),form=$('form',activity);
  shell('OC','oc.html');readingStyle();examTabs('inference','explore');
  jettyNotes(grammarUI(),()=>location.assign(examLink('inference','practice')));
  const story=passage({title:$('article h3',activity).textContent,text:$('article p',activity).textContent,kind:'Inference',art:95});
  const links=$('.skill-links',activity);
  const right=block('section','rs-paper rs-question');
  right.append($('h2',activity),form);activity.replaceChildren(split(story,right));
  window.ResponseLab?.reading(story,{text:$('article p',activity)?.textContent||$('.rs-text',story).textContent,
    prompt:$('legend',form).textContent,answer:'Mia held her hat.',tip:form.dataset.explanation});
  panel.append(activity);extra.append(link('Explore all reading skills →',examLink('quick','explore'),'rs-primary'),links);
  $('main').classList.add('rs-alone');
  entries=all('a',links).map(a=>({title:a.textContent,href:a.href}));
}
function useModes(bar){
  if(!bar)return;
  modeBar.replaceWith(bar);modeBar=bar;bar.classList.add('rs-tabs');
}
// Images follow the six ordered skills in each level. Explore uses the model's own photo.
const wordScenes={
  K:['0-8','0-9','0-10','0-0','0-12','0-15'],
  1:['english-gallery/dog','2-13','1-4','0-15','english-gallery/fish','0-15'],
  2:['19-0','1-4','15-12','19-1','19-2','2-0'],
  3:['0-7','3-19','3-6','19-11','19-12','4-18'],
  4:['19-3','19-10','19-4','0-4','19-5','16-1'],
  5:['19-6','19-7','0-6','science-k6/butterfly','19-8','19-14'],
  6:['19-9','13-21','9-4','15-1','16-23','19-13']
};
function wordScene(y,i){
  const src=wordScenes[y]?.[i]||'0-0';
  return src.includes('/')?src:'vocabulary/'+src;
}
function homePage(y){
  const cards=all('a.maths-topic');
  if(!cards.length)return;
  yearShell(y);
  useModes($('.e4-choose'));
  if(vocabulary||params.get('subject')==='reading'){
    const mode=params.get('mode')==='learn'?'practice':params.get('mode');
    const buttons=all('button',modeBar);
    if(params.get('mode')==='learn')setQuery({mode});
    buttons.find(b=>b.textContent.toLowerCase()===mode)?.click();
  }
  const grid=$('.maths-topics');grid.classList.add('rs-catalogue');
  entries=cards.map((a,i)=>{
    const h=$('h3',a),title=h.textContent;
    if(naplan)a.href+=examSuffix();
    a.replaceChildren(photo(vocabulary?wordScene(y,i):concept(y,i),title),h,block('span','','→'));
    return {title,get href(){return a.href}};
  });
  panel.append(grid);$('main').classList.add('rs-alone');
  const plan=$('#year6-course');
  if(plan){extra.append(plan);extraLinks.push(['Weekly syllabus','#year6-course']);if(location.hash==='#year6-course')requestAnimationFrame(()=>plan.scrollIntoView())}
  if(vocabulary||y!=='K'){
    const go=link(vocabulary?'Open word cards →':'Passage library →',libraryUrl(y),'rs-primary');
    const update=()=>{go.href=libraryUrl(y)+(libraryUrl(y).includes('?')?'&':'?')+'mode='+($('[aria-pressed=true]',modeBar)?.textContent.toLowerCase()||'explore')};
    modeBar.addEventListener('click',update);update()
    intro.append(footer(block('h2','',vocabulary?'Vocabulary skills':'Reading skills'),go));
  }
}


let activeMode;
function requestedMode(fallback){
  const chosen=(window.readingRequest||params).get('mode');
  return chosen==='learn'?'practice':modes.some(s=>s.toLowerCase()===chosen)?chosen:fallback;
}
function companion(box,row){
  // The teaching prompt is refreshed by the library after a lesson changes.
  queueMicrotask(()=>{
    const image=$('img',box);
    if(!image||!reader?.isConnected)return;
    const item=artwork(row.art);
    image.src=item.src;image.alt=item.alt||row.title;
  });
}
function libraries(){
  const y=isOne?'1':'2',bank=isOne?lessons:Y2_READINGS;
  yearShell(y);groupKey+='library:';
  const main=$('main');main.classList.add('rs-alone');
  const original=isOne?render:y2Render;
  const box=$('.ex-library'),supplement=block('details','rs-more');
  supplement.append(block('summary','','Word work and all questions'),$(isOne?'#readingWorkspace':'.layout'));
  if(isOne&&bank[Number(params.get('story'))-1])current=Number(params.get('story'))-1;
  activeMode=requestedMode('explore');
  function select(i){
    if(isOne)current=i;else y2Current=i;
    update();moveTo(reader);
  }
  async function update(start=0){const n=isOne?current:y2Current;await ensureStory(n);if(n!==(isOne?current:y2Current))return;
    clearInterval(clock);stop();extra.append(supplement);original();
    const i=isOne?current:y2Current,x=bank[i];
    setQuery({story:i+1,mode:activeMode});
    entries=bank.map((r,n)=>({title:r.t,open:()=>select(n),current:n===i}));
    const row={title:x.t,text:x.s,kind:x.source||'Story',key:groupKey+i,next:()=>select((i+1)%bank.length),
      art:isOne?(i<30?artFor('first',i):artFor('voc',i-30)):artFor('second',i)};
    const detail=x.q||x.detail;
    const items=[
      [x.mainPrompt||'What is the main idea?',x.main.slice(0,4),x.main[4],x.mainWhy||'Choose the idea that explains what happens throughout the story.'],
      [...detail.slice(0,3),detail[3]||'Scan for the person, place or action named in the question. Read the whole sentence.']
    ];
    if(isOne){
      const [gap,answer]=x.fill;
      const words=x.gapOptions;
      items.push([gap,words,0,'Find the same sentence in the story and read it with the missing word.']);
    }else items.push(x.vocab,x.seq);
    if(x.infer)items.push([...x.infer.slice(0,3),x.infer[3]||'Connect what the character did with the result. Check that both details fit.']);
    if(x.extra)items.push(x.extra);
    const names=isOne?['main','q','fill',...(x.infer?['infer']:[])]:['main','detail','vocab','seq',...(x.infer?['infer']:[]),...(x.extra?['extra']:[])];
    const questions=normalise(row,items).map((q,j)=>({...q,answer:undefined,markId:x.tickets[names[j]].markId}));
    const save=trackReading(grammarUI(),'library-'+y,i,{count:questions.length,resume:n=>{activeMode='practice';update(n)}});

    tabs(activeMode,v=>{activeMode=v;update()});
    intro.replaceChildren();extra.replaceChildren(supplement);supplement.open=false;supplement.hidden=activeMode==='test';
    box.open=false;
    if(activeMode==='test'){
      test(questions,questions.length*90,()=>update(),(score,total)=>save?.('test',score,total));return;
    }
    if(activeMode==='explore'){
      panel.replaceChildren();
      passageNotes(grammarUI(),{row,questions,topics:entries,active:i,year:y,library:true,
        practice:()=>{activeMode='practice';update();moveTo(reader)}});
    }else quiz(questions,false,save,Number.isInteger(start)&&questions[start]?start:0);
    extra.append(supplement);
  }
  if(isOne)render=update;else y2Render=update;
  update();
}
function grammarUI(){
  return {$,all,params,block,button,link,photo,listen,bookmark,sizeButton,withIcon,passage,progress,choices,hint,footer,tabs,
    test,remember,recall,moveTo,stop,split,shuffle,setQuery,companion,panel,extra,
    setup(name,home,young){
      shell(name,home,young);document.body.classList.add(spelling?'ss-active':'gs-active');
      return {panel,reader,extra,modeBar};
    },
    index(rows,links){entries=rows;extraLinks=links},
    reset(){clearInterval(clock);stop();intro.replaceChildren()}
  };
}
function course(){
  const quizHost=$('#quizActivity');
  let spellMode=params.get('mode'),spellWord=params.get('word'),spellUnit='',targetWord;
  function displaySpelling(){
    style();document.body.classList.add('rs-course');
    const key=grade+'-'+lesson;
    const step=!spellUnit?params.get('step'):null;
    if(spellUnit&&key!==spellUnit)spellWord=targetWord;
    spellUnit=key;targetWord=null;
    spellingStudio(grammarUI(),{y:grade,i:lesson,bank:currentLessons(),word:spellWord,mode:spellMode,step,host:quizHost,box,
      choose(j,w,m){spellMode=m;targetWord=w;go(j)},
      sync(w,m){spellWord=w;spellMode=m},
      done(){setDone(lesson);renderLessons()}
    });
  }
  let gMode=modeFor(grade,params.get('mode'));
  const request=window.readingRequest||params;
  const original=renderActivity,saveURL=setURL,host=$('#readingActivity'),container=$('#activityPanel'),box=$('.ex-library');
  const oldTitle=document.title;
  activeMode=requestedMode('explore');
  let resumeIndex=0,resumeRows;
  function go(i){lesson=i;qIndex=0;renderAll();moveTo(reader)}
  function reset(){
    stop();clearInterval(clock);
    if(!reader?.isConnected)return;
    container.prepend(box,host,quizHost);quizHost.inert=false;quizHost.classList.remove("gs-waiting");box.open=false;reader.remove();$('.rs-top')?.remove();
    document.body.classList.remove('rs-active','rs-course','gs-active','ss-active','rc-active');$('main').classList.remove('rs-main');document.title=oldTitle;
  }
  setURL=function(){
    saveURL();
    if(skill==='spelling')setQuery({activity:lesson+1,word:spellWord,mode:spellMode});
    if(skill==='grammar')setQuery({activity:lesson+1,mode:gMode});
    if(skill==='reading')setQuery({activity:lesson+1,mode:activeMode,exam:naplan&&['3','5'].includes(grade)?'naplan':null});
  };
  renderActivity=function(){
    reset();
    // The native renderer captures the rows at render time. Leave the source bank intact
    // for the English courses and the independent assessment on the next render.
    const unit=skill==='grammar'?currentLessons()[lesson]:null;
    const source=unit?.qs;
    const sets=source?questionSets(grade,lesson,unit):null;
    if(sets)unit.qs=sets.practice;
    try{original()}finally{if(sets)unit.qs=source}
    setSubject(skill==='grammar',skill==='spelling');
    if(spelling){box.hidden=false;displaySpelling();return}
    if(grammar){
      style();shell(yearName(grade),'subject.html?year='+grade+'&subject=english',+grade<=2);
      document.body.classList.add('rs-course','gs-active');box.hidden=false;
      courseGrammar(grammarUI(),{sets,y:grade,bank:currentLessons(),i:lesson,mode:gMode,go,
        switchMode:m=>{gMode=m;renderAll();moveTo(reader)},host:quizHost,box});
      return;
    }
    box.hidden=false;if(skill!=='reading')return;
    style();yearShell(grade);document.body.classList.add('rs-course');
    groupKey+='course:';
    const bank=currentLessons(),x=bank[lesson];
    const row={title:x.t,text:x.p,kind:x.genre||(+grade<3?'Story':x.p.includes('\n')&&x.p.split('\n').length>=6?'Poetry':'Passage'),
      key:groupKey+lesson,art:x.art??artFor(grade,lesson),rich:grade==='6'&&(x.group==='Close reading'||x.genre),
      next:()=>go((lesson+1)%bank.length),tip:x.learn};
    entries=bank.map((r,i)=>({title:r.t,open:()=>go(i),current:i===lesson}));
    tabs(activeMode,v=>{activeMode=v;renderAll()});
    box.hidden=true;
    const naplanCourse=naplan&&['3','5'].includes(grade);
    const save=trackReading(grammarUI(),(naplanCourse?'n':'')+grade,lesson,{bank,count:x.qs.length,resume:(i,rows)=>{
      resumeIndex=i;resumeRows=rows;activeMode='practice';renderAll();moveTo(reader);
    }});
    if(activeMode==='test'){
      host.hidden=true;
      test(normalise(row,x.qs),x.qs.length*75,()=>renderAll(),(score,total)=>save?.('test',score,total));return;
    }
    if(activeMode==='explore'){
      host.hidden=true;
      passageNotes(grammarUI(),{row,questions:normalise(row,x.qs),topics:entries,active:lesson,year:grade,naplan:naplanCourse,
        practice:()=>{activeMode='practice';renderAll();moveTo(reader)}});
      return;
    }
    panel.append(host);
    const story=passage(row),list=$('.batch-question-list',host),cards=all('.question-card',list);
    $('.passage-card',host).replaceWith(story);
    const restored=resumeRows;resumeRows=null;
    function addEvidence(i){
      if(story.querySelector('.rl-why'))return;
      const j=x.qs.findIndex(q=>/why|suggest|infer|evidence|how do|most likely|main idea/i.test(q[0]));
      const target=j>=0?j:x.qs.length-1;
      if(i!==target)return;
      const [prompt,options,a,tip]=x.qs[target];
      window.ResponseLab?.reading(story,{...row,prompt,answer:options[a],tip});
    }
    function showResumedResult(){
      const answered=restored.filter(Boolean);
      const summary=$('.batch-summary',host);
      if(answered.length<cards.length){
        summary.textContent=answered.length+' of '+cards.length+' questions answered.';
        return;
      }
      summary.textContent='Practice complete · '+answered.reduce((n,r)=>n+r.score,0)+' / '+cards.length+' correct.';
      if(lesson+1<bank.length&&!$('.batch-next',host)){
        summary.after(button('Next lesson →',()=>go(lesson+1),'batch-next'));
      }
    }
    if(restored)showResumedResult();
    function reveal(index,focus=true){
      stop();
      cards.forEach((el,i)=>{el.classList.toggle('rs-current',index===i);el.inert=index!==i});
      const copy=$('.rs-text',story);
      if(!row.rich){copy.textContent=row.text;annotate(copy,x.qs[index][0])}
      if(focus)moveTo(cards[index]);
    }
    cards.forEach((card,i)=>{
      card.classList.add('rs-paper','rs-question');
      $('.question-meta',card).replaceWith(...progress(i,cards.length,row.key));
      const heading=$('h3',card),options=$('.answers',card),check=$(':scope > button',card);
      if(+grade<=2)heading.prepend(listen(heading.cloneNode(true),'Listen to question'));
      options.classList.add('rs-choices');
      const clue=block('p','rs-guidance',x.qs[i][3]||x.learn);
      const hintButton=withIcon('hint',button(+grade<3?'Find a clue':'Show a hint',()=>{
        clue.hidden=!clue.hidden;hintButton.setAttribute('aria-expanded',String(!clue.hidden));
      },'rs-hint-btn'));
      clue.hidden=true;
      const tools=block('div','rs-tools');tools.append(hintButton,clue);
      const back=button('← Previous',()=>reveal(i-1));
      const next=button('Next question →',()=>reveal(i+1),'rs-primary');
      next.hidden=true;
      const controls=footer(i&&back,next);
      check.className='rs-primary';check.addEventListener('acorn-checked',()=>{
        if(!card.dataset.answered)return;
        const score=Number(card.dataset.result!=='incorrect');
        save?.('question',score,1,i);
        addEvidence(i);
        check.hidden=true;
        if(restored){
          restored[i]={score};showResumedResult();
          const remaining=restored.findIndex(r=>!r);
          next.hidden=remaining<0;
          next.onclick=()=>reveal(remaining);
          return;
        }
        next.hidden=i===cards.length-1;
        if(i===cards.length-1&&cards.some(c=>!c.dataset.answered)){
          next.hidden=false;next.textContent='Unanswered →';next.onclick=()=>reveal(cards.findIndex(c=>!c.dataset.answered));
        }
      });
      if(restored?.[i]){
        addEvidence(i);
        $('.rl-short',card)?.remove();
        options.style.removeProperty('display');options.classList.remove('rl-conceal');
        check.hidden=true;
        for(const option of options.children)option.disabled=true;
        const result=restored[i].score?'Correct':'Review';
        const answer=x.qs[i][1][x.qs[i][2]]||'available in your completed review';
        tools.append(block('p','rs-guidance',result+' · Saved answer. The correct choice is “'+answer+'”.'));
        next.hidden=false;
        next.onclick=()=>reveal(restored.findIndex(r=>!r)>=0?restored.findIndex(r=>!r):Math.min(cards.length-1,i+1));
      }
      card.append(tools,controls,check);
    });
    reveal(resumeIndex,false);resumeIndex=0;
  };
  if(skill==='spelling'){
    const i=Number(request.get('activity'))-1;
    lesson=currentLessons()[i]?i:startLesson(grade,currentLessons());
    if(request.has('activity')&&!spellWord)spellWord=1;
    renderAll();
    if(grade==='6'&&!request.has('activity'))document.addEventListener('DOMContentLoaded',()=>{
      if(skill==='spelling'){lesson=startLesson(grade,currentLessons());renderAll()}
    },{once:true});
  }
  if(skill==='grammar'){
    const i=Number(request.get('activity'))-1;
    lesson=currentLessons()[i]?i:firstModel(grade);
    renderAll();
    if(grade==='6'&&!request.has('activity'))document.addEventListener('DOMContentLoaded',()=>{
      if(skill==='grammar'){lesson=firstModel(grade);renderAll()}
    },{once:true});
  }
  if(skill==='reading'){
    const i=Number(request.get('activity'))-1;
    if(currentLessons()[i])lesson=i;
    else if(!request.has('activity') && +grade>=4 && +grade<=5)lesson=Math.max(0,currentLessons().findIndex(row=>row.longRead));
    renderAll();
  }
}


function guided(y){
  const scope=$('.guide,.yp-lesson')||((grammar||spelling)&&$('main')),activity=$('#activity'),bar=$('.as-view-switch');
  if(!scope||!activity||!bar)return;
  const i=Number(params.get('lesson')||0);
  const model=spelling?earlySpelling(y,i):grammar?earlyExample(y,i):vocabulary?{art:wordScene(y,i),text:scope.dataset.model}:{art:concept(y,i),text:scope.dataset.model};
  const title=$('h1',scope)?.textContent||model?.title||'Reading';
  const topicLinks=all('.as-topic-strip a');
  yearShell(y);scope.prepend(reader);useModes(bar);panel.append(activity);
  for(const a of all('#lesson a[href*="subject="]'))if(naplan&&!a.href.includes('exam='))a.href+=examSuffix();
  entries=topicLinks.map(a=>({title:a.textContent.trim(),get href(){return a.href}}));
  const browse=block('div','rs-links');
  for(const [title,url] of extraLinks)browse.append(link(title,url));
  if(grammar||spelling||!$('.yp-lesson'))extra.append(browse);
  if((grammar||spelling)&&!$('.guide,.yp-lesson')){
    const side=block('div','gs-lesson rs-paper rs-question');
    // Short units have their own question sets. Avoid displaying an item from those sets as the model.
    const shortModels={
      K:{2:'A drum rolls. Find who or what and the action.',3:'Kim can wave. A name begins with a capital.',4:'Rain taps on the roof. The dot ends the thought.'},
      2:{0:'The rooster crows. We know who does what.',1:'A striped zebra trots. One word names it, one describes it and one tells what it does.',
        3:'Did the ice melt? A direct question needs a question mark.',5:'A lamp glows. Check the first letter and the end mark.',9:'Last night the cabin shook. Today it stands still. Check the time clue.'},
      4:{0:'As the ferry docked, the gulls scattered. The opening clause tells when.',
        1:'A nimble gecko darted away. Ask what job each word does.',3:'Did you hear that? A direct question needs a question mark.',
        5:'We combined the two teams. Keep the idea without saying it twice.',6:'The row of tents looks colourful. Match the verb with the head noun.',
        9:'“Lunch is ready,” called Nan. Keep the spoken punctuation inside the closing quotation mark.',
        10:'The net tore. As a result, we had to stop fishing. The link introduces a consequence.'}
    };
    const sample=passage({...model,...(spelling?{title:'Sound it out'}:{}),kind:spelling?'Strategy':'Example',text:spelling?'Say the word in parts. Check the beginning, middle and ending.':grammar?shortModels[y]?.[i]||model.rule:model.text},true);
    side.append(activity);panel.append(split(sample,side));
    const refresh=()=>{
      const discovery=$('.ex-card',activity);
      const testMode=$('[aria-pressed=true],[aria-current=page]',bar)?.textContent.trim()==='Test';
      if(spelling){
        const stimulus=$('.e4-stimulus',activity)?.textContent;
        const unit=window['English'+y+'Bank']?.[i];
        // Some protected practice responses expose learn/practice sections
        // instead of groups. The illustration can use the stimulus directly.
        const row=unit?.groups?.flat()?.find(q=>q.text===stimulus&&q.ask===$('h2',activity)?.textContent);
        const art=spellingPicture(row?.answer)??spellingPicture(stimulus);
        const clue=art!=null;
        const image=photo(art??model.art,'Spelling illustration');
        if(image.src!==$('img',sample).src)$('img',sample).replaceWith(image);
        $('.rs-copy',sample).hidden=clue||testMode;
      }
      $('.rs-text',sample).hidden=testMode;
      side.parentElement.classList.toggle('gs-discovery',!!discovery);
    };
    new MutationObserver(refresh).observe(activity,{childList:true});refresh();
  }
  const board=$('.guide-content',activity)||activity;
  if(grammar||spelling||vocabulary||window.readingLesson){
    const intro=!window.readingLesson&&!vocabulary&&(y==='2'||y==='4')&&i<6&&params.get('intro')==='1';
    window.saveLanguageResult=window.readingLesson?trackReading(grammarUI(),'short-'+(naplan?'n':'')+y,i):(vocabulary?trackVocabulary:spelling?trackSpelling:trackGrammar)(grammarUI(),(intro?'intro-':'short-')+y,i);
    const refreshNotes=()=>{
      const active=bar.querySelector('[aria-pressed=true],[aria-current=page]')?.textContent.trim();
      if(active==='Explore'){
        if(!panel.querySelector('.gn-page')){
          (window.readingLesson?shortReadingNotes:vocabulary?shortVocabularyNotes:spelling?shortSpellingNotes:shortNotes)(grammarUI(),y,i,model,()=>{
            all('button,a',bar).find(b=>b.textContent.trim()==='Practice').click();
            moveTo(reader);
          });
        }
      }else panel.querySelector('.gn-page')?.remove();
    };
    new MutationObserver(refreshNotes).observe(bar,{attributes:true,subtree:true,attributeFilter:['aria-pressed','aria-current']});
    refreshNotes();
  }
  const label=()=> $('[aria-pressed=true]',bar)?.textContent||'Reading';
  function decorate(){
    const ex=$('.ex-card',board);
    if(ex){
      if(grammar||spelling||vocabulary||window.readingLesson)return;
      if(ex.classList.contains('rs-grid'))return;
      ex.classList.add('rs-grid');
      const image=spelling?photo(model.explore,title):vocabulary||grammar?$('.ex-photo',ex):photo(concept(y,i),title);image.classList.add('rs-photo');
      image.classList.add('ex-photo');$('.ex-photo',ex).replaceWith(image);
      const left=$('.ex-intro',ex),right=$('.ex-task',ex);
      left.classList.add('rs-paper','rs-story');right.classList.add('rs-paper','rs-question');
      const h=block('div','rs-row');h.append(block('h2','',title),listen($('.ex-model',ex)),sizeButton());
      $('.ex-text',ex).prepend(h);$('.ex-options',ex).classList.add('rs-choices');
      right.append($('.ex-actions',ex));return;
    }
    if($('.yp-lesson')){
      const picture=$('.yp-picture',activity),stage=$('.yp-stage',activity).textContent;
      const n=Number(stage.match(/Learn · (\d+)/)?.[1])-1;
      const pages=[[194,194,5],[16,16,16],[188,184,199],[184,184,184],[193,193,193],[200,200,200]];
      if(spelling){
        // Read the scene selected by the quiz before replacing its picture.
        // The displayed choices may contain several different animals.
        const board=$('.yp-board',picture);
        if(!board&&$('img',picture))return;
        const pet=board?.getAttribute('aria-label')?.replace(/^A /,'');
        const art=spellingPicture(pet)??animal(pet)??model.art;
        picture.replaceChildren(photo(art,'Spelling picture'));return;
      }
      const match=$('.yp-content',activity).textContent.toLowerCase().match(/\b(cat|dog|frog|rabbit|bird|pig|duck|hen|fox|bee|fish|goat|mouse|tiger|bear|sheep|lion|cow|snake|turtle|ant)s?\b/);
      const art=grammar?(animal(match?.[1])??animal({0:'rabbit',1:'frog',5:'bird'}[i])):pages[i]?.[n]??animal(match?.[1])??artFor('l1',i);
      picture.replaceChildren(photo(art,title));return;
    }
    const scene=$('.guide-scene',board);
    if(!scene||$('.rs-grid',board))return;
    const story=passage({title,kind:label(),art:spelling||grammar?model.art:vocabulary?wordScene(y,i):artFor('l'+y,i)},true);
    $('.rs-text',story).replaceWith(scene);scene.classList.add('rs-text');
    const task=block('div','rs-paper rs-question');
    $('.guide-pair',board)?.replaceWith($('.guide-tip',board));
    if(!$('.ask',board))task.append(block('h2','',grammar||spelling?'Think first':'Read together'),block('p','',spelling?'Say the word slowly. Which letters spell the sound you hear?':grammar?'What do you notice about the words and punctuation? Read the sentence again to check.':vocabulary?'Say the word aloud. How does the picture help you understand it?':'Read the passage aloud. Which words help you picture what is happening?'));
    $('.guide-options',board)?.classList.add('rs-choices');
    task.append(...board.childNodes);board.append(split(story,task));
  }
  if($('.yp-lesson')){
    $('.yp-bar',board).append(sizeButton());
    new MutationObserver(decorate).observe($('.yp-content',board),{childList:true});
  }
  new MutationObserver(decorate).observe(board,{childList:true});
  bar.addEventListener('click',stop);decorate();
}
async function init(){
  if(file==='spelling.html'){style();spellingStudio(grammarUI());return}
  if(file==='grammar.html'){style();standalone(grammarUI());return}
  if(isCourse){
    course();
    const context=$('#englishTestContext');
    if(context)new MutationObserver(()=>{
      if(context.hidden||!context.activeReading||$('.rs-exam-image',context))return;
      const i=DATA.reading[grade].findIndex(r=>r.p===context.activeReading);
      if(i<0)return;
      const image=photo(DATA.reading[grade][i].art??artFor(grade,i),DATA.reading[grade][i].t);
      image.className='rs-exam-image';context.prepend(image);
    }).observe(context,{childList:true});
    return;
  }
  if(isOne||isTwo){style();libraries();return}
  if(file==='oc-reading.html'){style();ocSample();return}
  if(writingWords||file.startsWith('vocabulary')){
    const {mount}=await import('./vocabulary-studio.js?v=wa1');
    style();
    await mount({$,all,params,file,block,link,button,photo,yearName,libraryUrl,sizeButton,bookmark,listen,progress,passage,split,choices,hint,footer,tabs,shuffle,moveTo,setQuery,test,remember,recall,
      setup(name,home,young){
        shell(name,home,young);
        return {reader,panel,intro,extra,library,modeBar};
      },
      reset(){clearInterval(clock);stop();intro.replaceChildren()},
      index(items,links){entries=items;extraLinks=links}
    });
    return;
  }
  if(isEarly&&(window.grammarLesson||window.spellingLesson)){
    setSubject(!!window.grammarLesson,!!window.spellingLesson);
    for(const name of spelling?['grammar','spelling']:['grammar']){
      const sheet=block('link');sheet.rel='stylesheet';sheet.href='css/'+name+'-studio.css?v=sn1';document.head.append(sheet);
    }
  }
  if(!grammar&&!spelling&&!vocabulary&&params.get('subject')!=='reading')return;
  const y=params.get('year')||'K';
  await window.topicLayoutReady;
  if((grammar||spelling)&&!$('main'))return;
  style();
  const ready=()=>isEarly?$('.as-view-switch')&&$('#activity'):$('a.maths-topic');
  if(!ready())await new Promise(resolve=>{
    const watch=new MutationObserver(()=>{if(ready()){watch.disconnect();resolve()}});
    watch.observe(document.body,{childList:true,subtree:true});
  });
  if(isEarly)guided(y);else homePage(y);
}
if(writingWords||!['selective-practice.html','selective-reading-practice.html'].includes(file))window.readingStudioReady=init();






