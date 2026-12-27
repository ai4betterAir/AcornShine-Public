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
 popup(caption(k),'<p><b>'+p.minutes+' minutes · '+(p.count?p.count+' questions':'One writing task')+'</b></p><p>'+(active?'Your clock is running. Reopen this section to continue.':'Only this section will start. Its clock cannot be paused. When time runs out, the last answers saved on the server are submitted automatically.')+'</p><p>'+(p.count?'Choose one answer per question. You can change your choices until you submit. No calculators or dictionaries.':'Your work is saved for a parent to review. There is no automatic writing grade.')+'</p>'+warn+notes(p)+hist,active?'Resume section':r?'Start new attempt':'Start section',()=>openPaper(active?'open':'start',active?{id:r.id}:{code:k,previous:r?.id||''}));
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
 $('paperNotes').onclick=()=>{popup('Paper notes','<p>The original page numbers may differ from the viewer. Use the arrows to turn pages and the plus button to enlarge diagrams. Cover sheets and notices follow the questions where included.</p>'+notes(w)+(!review?'<p>The timer continues while you read.</p>':''));if(modal.querySelector('details'))modal.querySelector('details').open=true;};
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
 w.reader=/^[58][RMT]$/.test(r.code);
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
function readerControl(w){
 const source=w.r.code[0]==='5'?'Trinity Tuition College · Test 01':'Scholarly · Handbook';
 const row=document.createElement('div');
 row.className='edition';
 const credit=document.createElement('span');
 credit.textContent=source;
 const views=document.createElement('div');
 views.className='switch';
 views.setAttribute('role','group');
 views.setAttribute('aria-label','Paper view');
 for(const label of ['Clean text','Original']){
  const button=document.createElement('button');
  button.textContent=label;
  button.setAttribute('aria-pressed',String(label==='Clean text'));
  button.onclick=()=>{
   if(button.getAttribute('aria-pressed')==='true')return;
   for(const sibling of views.children)sibling.setAttribute('aria-pressed',String(sibling===button));
   w.reader=label==='Clean text';
   go(w,w.r.page,true);
  };
  views.append(button);
 }
 row.append(credit,views);
 $('scan').before(row);
}
async function go(w,n,initial=false){
 if(n<1||n>w.pages||w!==work)return;
 w.r.page=n;$('page').value=String(n);$('prev').disabled=n===1;$('next').disabled=n===w.pages;
 if(!initial&&!w.r.finished)dirty(w,200);
 const serial=++w.serial;$('scan').innerHTML='<p>Loading page…</p>';
 try{
  const result=await call('page',{id:w.r.id,page:n,view:w.reader?'reader':'original'});
  if(w!==work||serial!==w.serial)return;
  if(w.url)URL.revokeObjectURL(w.url);
  w.url=null;
  const page=result.reader;
  const blob=page?(page.art?new Blob([Uint8Array.from(atob(page.art),c=>c.charCodeAt(0))],{type:'image/webp'}):null):result;
  const img=new Image();
  if(blob){
   w.url=URL.createObjectURL(blob);
   img.alt=caption(w.r.code)+' · Paper page '+n;img.src=w.url;
   await img.decode();if(w!==work||serial!==w.serial)return;
  }
  $('scan').replaceChildren(page?typeset(page,w.url):img);$('scan').scrollTo(0,0);
 }catch{if(w===work&&serial===w.serial){$('scan').innerHTML='<p>Page unavailable. <button id="retryPage">Try again</button></p>';$('retryPage').onclick=()=>go(w,n,true);}}
}
function progress(w){
 const r=w.r;$('progress').textContent=w.choices.length?Object.keys(r.responses).length+' of '+w.choices.length+' answered':(r.draft.trim().match(/\S+/g)||[]).length+' words';
 if($('flagCount'))$('flagCount').textContent=r.flags.length?'⚑ '+r.flags.length+' flagged':'⚑ Flag to revisit';
}
function drawRow(w,i){
 const r=w.r,val=r.responses[i],flag=r.flags.includes(i),review=!!r.finished,key=w.key?.[i-1],row=$('q'+i);
 row.innerHTML='<strong>'+i+'</strong>'+[...w.choices[i-1]].map(l=>{
  const cls=review?(key===l?'right':val===l?'wrong':''):val===l?'selected':'';
  return '<button class="'+cls+'" aria-label="Question '+i+', '+l+'" aria-pressed="'+(l===val)+'" data-letter="'+l+'" '+(review?'disabled':'')+'>'+l+'</button>';
 }).join('')+(review?'<span class="judgement">'+(val===key?'✓':val?'×':'–')+'</span>':'<button class="flag '+(flag?'marked':'')+'" aria-label="Flag question '+i+'" aria-pressed="'+flag+'">⚑</button>');
 if(!review)row.onclick=e=>{
  const b=e.target.closest('button');if(!b||w.blocked||!left(r))return;
  const l=b.dataset.letter;
  if(!l)r.flags=flag?r.flags.filter(x=>x!==i):[...r.flags,i];
  else if(val===l)delete r.responses[i];else r.responses[i]=l;
  const selector=l?'[data-letter="'+l+'"]':'.flag';
  drawRow(w,i);row.querySelector(selector).focus({preventScroll:true});progress(w);dirty(w,0);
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
