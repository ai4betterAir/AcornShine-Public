(() => {
'use strict';
const endpoint='https://ozulajyjcttnpesvrbbm.supabase.co/functions/v1/selective-room';
const $=id=>document.getElementById(id), app=$('app'), gate=$('gate'), modal=$('modal');
const subjects={R:'Reading',M:'Mathematical Reasoning',T:'Thinking Skills',W:'Writing'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const caption=k=>'Test 0'+k[0]+' · '+subjects[k[1]];
let token='',room=null,work=null,offset=0,noticeTimer,loading=false,dashboardTimer;
try{token=sessionStorage.getItem('as-room-session')||'';}catch{}
function showMessage(msg){
 $('toast').textContent=msg;$('toast').hidden=false;clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>$('toast').hidden=true,5000);
}
function closeModal(){if(modal.open)modal.close();modal.replaceChildren();}
function popup(title,html,confirm,action){
 closeModal();
 modal.innerHTML='<h2>'+esc(title)+'</h2>'+html+'<div class="row"><button id="cancel">'+(confirm?'Cancel':'Close')+'</button>'+(confirm?'<button class="primary" id="confirm">'+esc(confirm)+'</button>':'')+'</div>';
 $('cancel').onclick=closeModal;
 if(confirm)$('confirm').onclick=()=>{closeModal();action();};
 modal.showModal();
}
function dispose(){
 clearInterval(dashboardTimer);closeModal();
 if(work){clearInterval(work.clock);clearTimeout(work.saveTimer);clearTimeout(work.retry);if(work.url)URL.revokeObjectURL(work.url);}
 work=null;
}
function lock(message=''){
 dispose();room=null;token='';document.body.className='';
 try{sessionStorage.removeItem('as-room-session');}catch{}
 app.replaceChildren();app.hidden=true;gate.hidden=false;$('private').hidden=false;$('lock').hidden=true;
 $('pass').value='';$('pass').type='password';$('reveal').textContent='Show';$('loginError').textContent=message;
}
async function call(op,args={}){
 const ticket=token;
 const response=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,token,...args}),signal:AbortSignal.timeout(16000)});
 if(ticket!==token)throw Error('closed');
 if(op==='page' && response.ok && response.headers.get('content-type')?.startsWith('image/webp'))return response.blob();
 const data=await response.json();
 if(data.error==='locked')lock('Please sign in again. Your saved work is still here.');
 if(!response.ok||data.error)throw Object.assign(Error(data.error||'service'),data);
 if(data.now)offset=Date.parse(data.now)-Date.now();
 return data;
}
$('reveal').onclick=()=>{const hidden=$('pass').type==='password';$('pass').type=hidden?'text':'password';$('reveal').textContent=hidden?'Hide':'Show';};
$('entry').onsubmit=async ev=>{
 ev.preventDefault();const button=$('entry').querySelector('[type=submit]');
 button.disabled=true;$('loginError').textContent='Checking…';
 try{
  const data=await call('login',{pass:$('pass').value});$('pass').value='';token=data.token;
  try{sessionStorage.setItem('as-room-session',token);}catch{}
  await home();
 }catch(e){
  $('loginError').textContent=e.message==='password'?'That password didn’t match. Try again.':e.message==='wait'?'Too many attempts. Try again in '+Math.ceil(e.seconds/60)+' min.':'Could not connect. Please try again.';
 }finally{button.disabled=false;}
};
$('lock').onclick=async()=>{const out=call('logout').catch(()=>{});lock();await out;};
function left(r){return Math.max(0,Math.ceil((Date.parse(r.deadline)-Date.now()-offset)/1000));}
function format(seconds){return [Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':');}
function notes(p){return Object.keys(p.notes).length?'<details><summary>Paper notes and corrections</summary>'+Object.entries(p.notes).map(([q,s])=>'<p><b>Q'+esc(q)+'</b> &nbsp;'+esc(s)+'</p>').join('')+'</details>':'';}
function score(r){return r.score===null?'Writing submitted':r.score+' / '+room.papers[r.code].count+' correct';}
function runs(k){return room.runs.filter(r=>r.code===k);}
function choose(k){
 const p=room.papers[k],all=runs(k),r=all[0],active=r&&!r.finished;
 const earlier=all.filter(x=>x.finished);
 const hist=earlier.length?'<div class="history"><h3>Review submitted work</h3>'+earlier.map((x,i)=>'<button class="wide" data-review="'+esc(x.id)+'">Attempt '+(earlier.length-i)+' · '+score(x)+'<br><small>'+new Date(x.finished).toLocaleString('en-AU')+'</small></button>').join('')+'</div>':'';
 const warn=Object.keys(p.notes).length?'<p>Read the paper notes below before starting. They clarify the original wording and choices.</p>':'';
 popup(caption(k),'<p><b>'+p.minutes+' minutes · '+(p.count?p.count+' questions':'One writing task')+'</b></p><p>'+(active?'Your clock is running. Reopen this section to continue.':'Only this section will start. Its clock cannot be paused. When time runs out, the last answers saved on the server are submitted automatically.')+'</p><p>'+(p.count?'Select an answer in the HTML paper or on the answer sheet. You can change it until you submit. No calculators or dictionaries.':'Your work is saved for a parent to review. There is no automatic writing grade.')+'</p>'+warn+notes(p)+hist,active?'Resume section':r?'Start new attempt':'Start section',()=>openPaper(active?'open':'start',active?{id:r.id}:{code:k,previous:r?.id||''}));
 modal.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{closeModal();openPaper('open',{id:b.dataset.review});});
}
function tile(k){
 const p=room.papers[k],r=runs(k)[0];
 return '<button data-code="'+k+'" class="'+(!r?'':r.finished?'done':'active')+'">'+subjects[k[1]]+'<span>'+p.minutes+' min · '+(p.count?p.count+' questions':'1 task')+'</span><b>'+(!r?'Start →':r.finished?'✓ '+score(r):'Resume · '+format(left(r)))+'</b></button>';
}
async function home(){
 const d=await call('list');if(!token)return;
 dispose();room=d;document.body.className='';gate.hidden=true;app.hidden=false;$('lock').hidden=false;$('private').hidden=true;
 const done=new Set(room.runs.filter(r=>r.finished).map(r=>r.code));
 const cards=Array.from({length:8},(_,i)=>{
  const keys=Object.keys(subjects).map(s=>String(i+1)+s);
  return '<section class="test"><div class="row"><h2>Test 0'+(i+1)+'</h2><small>'+keys.filter(k=>done.has(k)).length+' of 4 complete</small></div><div class="sections">'+keys.map(tile).join('')+'</div></section>';
 }).join('');
 app.innerHTML='<div class="home"><div class="top"><div><small>PRIVATE PRACTICE</small><h1>Selective tests</h1><p>Choose any section. Each has its own timer and saved answers.</p></div><div class="total"><strong>'+done.size+' / 32</strong><span>Sections completed</span></div></div><div class="grid">'+cards+'</div></div>';
 app.querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>choose(b.dataset.code));
 dashboardTimer=setInterval(()=>{
  if(loading||modal.open)return;
  for(const r of room.runs.filter(r=>!r.finished)){
   const b=app.querySelector('[data-code="'+r.code+'"] b');
   if(b)b.textContent=left(r)?'Resume · '+format(left(r)):'Time up · Review';
  }
 },1000);
 window.scrollTo(0,0);
}
async function openPaper(op,args){
 if(loading)return;loading=true;
 try{const data=await call(op,args);if(token)render(data);}
 catch{if(token)showMessage('Could not load this section. Reopen the room to check its timer.');}
 finally{loading=false;}
}
function render(data){
 dispose();document.body.className='play';
 const r=data.run,w=work={...data,r,serial:0,dirty:false,edit:0,zoom:0,blocked:false};
 const writing=r.code[1]==='W',review=!!r.finished;
 app.innerHTML='<div class="bar"><div><button id="back">← Tests</button><h2>'+caption(r.code)+'</h2></div><div>'+
  (review?'<strong>'+score(r)+'</strong>':'<span id="clock" role="timer" aria-label="Time remaining"></span>')+
  '<button id="paperNotes">Notes</button>'+(review?'<button class="primary" id="finish">Done</button>':'<button class="primary" id="finish">Submit</button>')+'</div></div>'+
  '<div class="desk '+(writing?'writing':'')+'"><section class="reader" aria-label="Paper"><div class="tools"><div class="switch"><button id="prev" aria-label="Previous page">←</button><select id="page" aria-label="Paper page">'+Array.from({length:w.pages},(_,j)=>'<option value="'+(j+1)+'">Page '+(j+1)+' / '+w.pages+'</option>').join('')+'</select><button id="next" aria-label="Next page">→</button></div><div class="switch"><button id="minus" aria-label="Zoom out">−</button><button id="fit">Fit</button><button id="plus" aria-label="Zoom in">+</button></div></div><div class="scan" id="scan"></div></section>'+
  '<section class="response"><div class="row"><strong id="progress"></strong><button class="only-narrow" id="expand">Expand</button></div>'+
  (writing?'<textarea aria-label="Writing response" class="essay" id="essay" placeholder="Write your response here…" maxlength="18000" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off"></textarea>':'<div class="answers" id="answers"></div>')+
  '<div class="foot"><span id="saved" role="status"></span>'+(!writing&&!review?'<span id="flagCount">⚑ Flag to revisit</span>':'')+'</div></section></div>';
 $('back').onclick=()=>{if(review)leave(w);else popup('Return to tests?','<p>Your answers will save. This section’s timer will keep running while you are away.</p>','Save and leave',()=>leave(w));};
 $('finish').onclick=()=>{if(review)return leave(w);
  const missing=w.choices.length-Object.keys(r.responses).length;
  popup('Submit this section?','<p>'+(writing?'Your writing will be saved for review.':missing+' unanswered · '+r.flags.length+' flagged. Your score will appear after submission.')+'</p><p>You cannot edit this attempt after you submit.</p>','Submit now',()=>finish(w));};
 $('paperNotes').onclick=()=>{popup('Paper notes','<p>Choose an answer in the paper or on the answer sheet. Select a question number to jump to it. Use + to enlarge text and diagrams. Original shows the printed page. Some scanned passages, equations and diagrams stay in their printed format. Page numbers may differ and some printed instructions refer to paper answer sheets.</p>'+notes(w)+(!review?'<p>The timer continues while you read.</p>':''));if(modal.querySelector('details'))modal.querySelector('details').open=true;};
 $('expand').onclick=()=>{$('expand').textContent=app.querySelector('.desk').classList.toggle('expanded')?'Show paper':'Expand';};
 $('next').onclick=()=>go(w,r.page+1);$('prev').onclick=()=>go(w,r.page-1);$('page').onchange=e=>go(w,Number(e.target.value));
 $('plus').onclick=()=>zoom(w,w.zoom+1);$('minus').onclick=()=>zoom(w,w.zoom-1);$('fit').onclick=()=>zoom(w,0);
 if(writing){
  $('essay').value=r.draft;$('essay').readOnly=review;
  $('essay').oninput=e=>{r.draft=e.target.value;progress(w);dirty(w,450);};
 }else{
  $('answers').innerHTML=w.choices.map((v,i)=>'<div class="ans" id="q'+(i+1)+'"></div>').join('');
  w.choices.forEach((_,i)=>drawRow(w,i+1));
 }
 w.reader=true;
 if(w.reader)readerControl(w);
 progress(w);go(w,r.page,true);zoom(w,0);
 setStatus(review?(writing?'For parent review':'✓ Correct · × Incorrect · Green shows the key'):'Saved');
 if(!review){w.clock=setInterval(()=>tick(w),350);tick(w);}
 window.scrollTo(0,0);
}
function zoom(w,value){
 w.zoom=Math.max(0,Math.min(2,value));$('scan').className='scan '+['','big','bigger'][w.zoom];
 $('plus').disabled=w.zoom===2;$('minus').disabled=!w.zoom;
}
// Rebuild the page with selectable type. The artwork and text both use PDF coordinates.
function typeset(page,url){
 const element=(tag,attrs)=>{
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
  return el;
 };
 const svg=element('svg',{viewBox:page.box.join(' '),class:'typeset',lang:'en-AU'});
 if(url)svg.append(element('image',{href:url,x:0,y:0,width:page.w,height:page.h,preserveAspectRatio:'none','aria-hidden':'true'}));
 for(const [x,y,width,size,style,colour,value] of page.lines){
  const font=style&4?'"Times New Roman",serif':style&16?'Calibri,Carlito,Arial,sans-serif':'Arial,sans-serif';
  const line=element('text',{
   x,y,textLength:width,lengthAdjust:'spacingAndGlyphs',
   'font-size':size,'font-family':font,'font-weight':style&1?700:400,
   'font-style':style&2?'italic':'normal',
   fill:colour===16777215?'#fff':style&1?'#103e3c':'#16212c'
  });
  if(style&8)line.setAttribute('transform','rotate(-90 '+x+' '+y+')');
  line.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');
  line.textContent=value;
  svg.append(line);
 }
 return svg;
}
function tag(name,cls='',value=''){
 const node=document.createElement(name);
 if(cls)node.className=cls;
 if(value)node.textContent=value;
 return node;
}
function readerControl(w){
 const k=w.r.code;
 const source=['','NSW · Practice 1','NSW · Practice 2','NSW · Practice 3','NSW · 2023','Trinity Tuition College · Test 01','Trinity Tuition College · Test 17','Trinity Tuition College · Test 18','Scholarly · Handbook'][Number(k[0])];
 const added=(k[1]==='W'&&Number(k[0])>=5);
 const row=tag('div','edition');
 const credit=tag('span','',added?'Acorn & Shine · Practice task':source);
 const views=tag('div','switch');
 views.setAttribute('role','group');
 views.setAttribute('aria-label','Paper view');
 for(const label of ['HTML','Original']){
  const button=tag('button','',label);
  button.setAttribute('aria-pressed',String(label==='HTML'));
  button.onclick=()=>{
   if(button.getAttribute('aria-pressed')==='true')return;
   for(const sibling of views.children)sibling.setAttribute('aria-pressed',String(sibling===button));
   w.reader=label==='HTML';
   go(w,w.r.page,true);
  };
  views.append(button);
 }
 row.append(credit,views);
 $('scan').before(row);
}
function paintInline(w,n){
 const r=w.r,answer=r.responses[n],review=!!r.finished,correct=w.key?.[n-1];
 for(const b of $('scan').querySelectorAll('[data-answer="'+n+'"]')){
  const letter=b.dataset.pick;
  b.setAttribute('aria-pressed',String(letter===answer));
  b.classList.toggle('selected',!review&&letter===answer);
  b.classList.toggle('right',review&&letter===correct);
  b.classList.toggle('wrong',review&&letter===answer&&letter!==correct);
  b.disabled=review;
 }
 const flag=$('revisit'+n);
 if(flag){
  const marked=r.flags.includes(n);
  flag.setAttribute('aria-pressed',String(marked));
  flag.textContent=marked?'⚑ Flagged':'⚐ Flag';
 }
 const label=$('feedback'+n);
 if(label)label.textContent=review?(answer===correct?'✓ Correct':(answer?'You chose '+answer:'Unanswered')+' · Correct answer '+correct):(answer?'Selected '+answer:'');
}
function pick(w,n,letter){
 const r=w.r;
 if(work!==w||r.finished||w.blocked||w.submitting||!left(r))return;
 if(letter){
  if(!w.choices[n-1].includes(letter))return;
  if(r.responses[n]===letter)delete r.responses[n];else r.responses[n]=letter;
 }else r.flags=r.flags.includes(n)?r.flags.filter(v=>v!==n):[...r.flags,n];
 drawRow(w,n);paintInline(w,n);progress(w);dirty(w,0);
}
function answerButton(w,n,letter,body){
 const button=tag('button',body?'option':'letter');
 button.dataset.answer=n;button.dataset.pick=letter;
 button.setAttribute('aria-label','Question '+n+', '+letter+(body?' · '+body:''));
 button.append(tag('b','',letter));
 if(body)button.append(tag('span','',body));
 button.onclick=()=>pick(w,n,letter);
 return button;
}
function questionCard(w,n){
 const section=tag('section','question');
 section.id='webq'+n;
 const bar=tag('div','question-head');
 bar.append(tag('h3','','Question '+n));
 if(!w.r.finished){
  const flag=tag('button','revisit','⚐ Flag');
  flag.id='revisit'+n;flag.onclick=()=>pick(w,n);
  flag.setAttribute('aria-label','Flag question '+n);
  bar.append(flag);
 }
 section.append(bar);
 if(w.notes?.[n])section.append(tag('aside','clarify',w.notes[n]));
 return section;
}
function completeCard(w,node,n,hasOptions){
 if(!hasOptions){
  const choices=tag('div','picks');
  for(const letter of w.choices[n-1])choices.append(answerButton(w,n,letter));
  node.append(choices);
 }
 const status=tag('div','choice-status');
 status.id='feedback'+n;node.append(status);
}
function diagram(layout,url,box,n){
 const [x,y,width,height]=box.map((v,i)=>v*(i%2?layout.h:layout.w)/10000);
 const lines=layout.lines.filter(([a,b,span,size,style])=>
  b>=y-size&&b<=y+height+(style&8?span:size)&&a<=x+width+size&&a+span>=x-size);
 const figure=tag('figure','illustration');
 const svg=typeset({...layout,box:[x,y,width,height],lines},url);
 svg.setAttribute('class','source-detail');
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label',n?'Source material for question '+n:'Source material from the paper');
 svg.setAttribute('width',String(Math.round(width/layout.w*1060)));
 figure.append(svg);
 return figure;
}
function webPage(w,data,layout){
 const article=tag('article','sheet');
 const k=w.r.code,pg=w.r.page;
 const poem=k[1]==='R'&&((Number(k[0])<=3&&pg===6)||(k==='4R'&&pg===5)||(k==='8R'&&pg===4)||(k==='5R'&&pg===4));
 if(poem)article.classList.add('verse');
 if(k==='4R'&&[1,2,3,4,7,8].includes(pg))article.append(tag('small','source-note','Acorn & Shine · Additional practice material'));
 let target=article,current=null,hasOptions=false;
 const seen=new Set();
 function end(){
  if(current)completeCard(w,target,current,hasOptions);
  current=null;hasOptions=false;target=article;
 }
 for(const [kind,a,b,c,d] of data.blocks){
  if(kind==='q'){
   end();current=a;seen.add(a);target=questionCard(w,a);article.append(target);
  }else if(kind==='choice'){
   if(a!==current)throw Error('question');
   hasOptions=true;target.append(answerButton(w,a,b,c));
  }else if(kind==='f'){
   target.append(diagram(layout,w.url,[a,b,c,d],current));
  }else if(kind==='o'){
   const item=tag('div','quoted-option');
   item.append(tag('b','',a),tag('span','',b));target.append(item);
  }else{
   if(current&&kind==='h'&&/^(Extract [A-D]\b|Read the (article|poem|text|extracts?) below)/.test(a))end();
   if(kind==='h'&&a==='NO. QUESTION')continue;
   const line=tag('p',kind==='h'?'prompt':'');
   line.textContent=a;
   target.append(line);
  }
 }
 end();
 const rest=data.q.filter(n=>!seen.has(n));
 if(rest.length){
  const group=tag('div','answer-group');
  for(const n of rest){
   const block=questionCard(w,n);completeCard(w,block,n,false);
   group.append(block);
  }
  article.append(group);
 }
 if(w.pages>1){
  const nav=tag('nav','turn-page');
  for(const [dest,text] of [[pg-1,'← Previous page'],[pg+1,'Next page →']]){
   if(dest<1||dest>w.pages)continue;
   const button=tag('button',dest>pg?'primary':'',text);
   button.onclick=()=>go(w,dest);nav.append(button);
  }
  article.append(nav);
 }
 return article;
}
function jump(w,i){
 if(!w.index||!w.index[i-1])return;
 if(app.querySelector('.desk').classList.contains('expanded'))$('expand').click();
 if(w.r.page!==w.index[i-1])return go(w,w.index[i-1],false,i);
 const target=$('webq'+i);
 if(target)target.scrollIntoView({block:'start'});else $('scan').scrollTo(0,0);
}
async function go(w,n,initial=false,focus=0){
 if(n<1||n>w.pages||w!==work)return;
 w.r.page=n;$('page').value=String(n);$('prev').disabled=n===1;$('next').disabled=n===w.pages;
 if(!initial&&!w.r.finished)dirty(w,200);
 const serial=++w.serial,scan=$('scan');
 app.querySelector('.desk').classList.toggle('reading-html',w.reader);
 scan.replaceChildren(tag('p','','Loading page…'));
 try{
  const result=await call('page',{id:w.r.id,page:n,view:w.reader?'html':'original'});
  if(w!==work||serial!==w.serial)return;
  if(w.url)URL.revokeObjectURL(w.url);
  w.url=null;
  const data=result.web,base64=result.reader?.art||result.sheet;
  const blob=data?(base64?new Blob([Uint8Array.from(atob(base64),c=>c.charCodeAt(0))],{type:'image/webp'}):null):result;
  const img=new Image();
  if(blob){
   w.url=URL.createObjectURL(blob);
   img.alt=caption(w.r.code)+' · Paper page '+n;img.src=w.url;
   await img.decode();if(w!==work||serial!==w.serial)return;
  }
  if(data){
   w.index=data.index;
   const layout=result.reader||{w:img.naturalWidth,h:img.naturalHeight,lines:[]};
   scan.replaceChildren(webPage(w,data,layout));
   for(const i of data.q)paintInline(w,i);
   if(data.q.length)$('answers').scrollTop=$('q'+data.q[0]).offsetTop;
  }else{
   app.querySelector('.desk').classList.remove('reading-html');
   scan.replaceChildren(img);
  }
  w.choices.forEach((_,j)=>$('q'+(j+1)).classList.toggle('onPage',w.index?.[j]===n));
  scan.scrollTo(0,0);
  if(focus)$('webq'+focus)?.scrollIntoView({block:'start'});
 }catch{
  if(w===work&&serial===w.serial){
   scan.innerHTML='<p>Page unavailable. <button id="retryPage">Try again</button></p>';
   $('retryPage').onclick=()=>go(w,n,true,focus);
  }
 }
}
function progress(w){
 const r=w.r;$('progress').textContent=w.choices.length?Object.keys(r.responses).length+' of '+w.choices.length+' answered':(r.draft.trim().match(/\S+/g)||[]).length+' words';
 if($('flagCount'))$('flagCount').textContent=r.flags.length?'⚑ '+r.flags.length+' flagged':'⚑ Flag to revisit';
}
function drawRow(w,i){
 const r=w.r,val=r.responses[i],flag=r.flags.includes(i),review=!!r.finished,key=w.key?.[i-1],row=$('q'+i);
 row.innerHTML='<button class="jump" aria-label="Go to question '+i+'">'+i+'</button>'+[...w.choices[i-1]].map(l=>{
  const cls=review?(key===l?'right':val===l?'wrong':''):val===l?'selected':'';
  return '<button class="'+cls+'" aria-label="Question '+i+', '+l+'" aria-pressed="'+(l===val)+'" data-letter="'+l+'" '+(review?'disabled':'')+'>'+l+'</button>';
 }).join('')+(review?'<span class="judgement">'+(val===key?'✓':val?'×':'–')+'</span>':'<button class="flag '+(flag?'marked':'')+'" aria-label="Flag question '+i+'" aria-pressed="'+flag+'">⚑</button>');
 row.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('jump'))return jump(w,i);
  if(review||w.blocked||w.submitting||!left(r))return;
  const l=b.dataset.letter;
  pick(w,i,l);
  const selector=l?'[data-letter="'+l+'"]':'.flag';
  row.querySelector(selector)?.focus({preventScroll:true});
 };
}
function setStatus(s,bad=false){if($('saved')){$('saved').textContent=s;$('saved').className=bad?'bad':'';}}
function dirty(w,delay){
 if(work!==w||w.r.finished||w.blocked)return;
 w.edit++;w.dirty=true;setStatus('Saving…');
 clearTimeout(w.saveTimer);w.saveTimer=setTimeout(()=>save(w),delay);
}
function packet(w){
 const r=w.r;return {id:r.id,revision:r.revision,answers:r.responses,flags:r.flags,page:r.page,draft:r.draft};
}
function conflict(w){
 w.blocked=true;app.querySelector('.response').inert=true;
 popup('Another save was found','<p>This copy cannot replace newer answers. Reload the latest saved copy to continue. If you typed here, copy your writing first.</p>','Reload saved work',()=>openPaper('open',{id:w.r.id}));
 if($('essay')){app.querySelector('.response').inert=false;$('essay').readOnly=true;}
 $('finish').textContent='Reload';$('finish').onclick=()=>openPaper('open',{id:w.r.id});
}
async function save(w){
 if(w!==work||w.blocked||!w.dirty||w.r.finished)return;
 if(w.pending)return w.pending;
 clearTimeout(w.retry);const edit=w.edit;
 w.pending=call('save',packet(w)).then(d=>{
  if(w!==work)return;
  if(d.run.finished){w.dirty=false;render(d);return;}
  w.r.revision=d.run.revision;w.dirty=edit!==w.edit;
  if(!w.dirty)setStatus('Saved');
 }).catch(e=>{
  if(w!==work)return;
  if(e.message==='conflict')conflict(w);
  else{setStatus('Not saved · Retrying…',true);w.retry=setTimeout(()=>{w.retry=null;save(w);},2400);}
 }).finally(()=>{w.pending=null;if(w===work&&w.dirty&&!w.blocked&&!w.retry)save(w);});
 return w.pending;
}
async function flush(w){
 clearTimeout(w.saveTimer);
 if(w.dirty&&!w.pending)save(w);
 while(w.pending&&work===w)await w.pending;
 return work===w&&!w.dirty&&!w.blocked;
}
async function leave(w){
 if(w.leaving)return;w.leaving=true;
 try{if(w.blocked||await flush(w)){if(w===work)await home();}
 else if(w===work)showMessage('Wait for your changes to save before leaving.');}
 catch{showMessage('Could not open the test list. Please retry.');}finally{w.leaving=false;}
}
async function finish(w,expired=false){
 if(work!==w||w.submitting)return;
 w.submitting=true;closeModal();$('finish').disabled=true;app.querySelector('.response').inert=true;
 try{
  if(!expired && !(await flush(w)))return;
  if(w!==work)return;
  const d=await call(expired?'open':'submit',expired?{id:w.r.id}:packet(w));
  if(w!==work)return;
  if(!d.run.finished)return;
  const msg=expired||!d.changed?'Time is up. The latest saved answers were submitted.':'Your section was submitted.';
  render(d);showMessage(msg);
 }catch(e){
  if(w===work&&e.message==='conflict')conflict(w);
  else if(w===work){setStatus(expired?'Time up · Checking result…':'Could not submit. Try again.',true);w.checkAfter=Date.now()+3000;}
 }finally{
  w.submitting=false;
  if(w===work){$('finish').disabled=false;if(!w.blocked&&left(w.r)>0)app.querySelector('.response').inert=false;}
 }
}
function tick(w){
 if(w!==work||w.r.finished)return;
 const s=left(w.r);$('clock').textContent=format(s);$('clock').classList.toggle('urgent',s<=60);
 if(!s&&(!w.checkAfter||Date.now()>=w.checkAfter))finish(w,true);
}
window.addEventListener('beforeunload',e=>{if(work?.dirty){e.preventDefault();e.returnValue='';}});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
document.addEventListener('visibilitychange',()=>{if(work){if(document.hidden)save(work);else tick(work);}});
if(token)home().catch(()=>lock('Please sign in to reconnect.'));
})();
