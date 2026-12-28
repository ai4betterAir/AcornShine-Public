'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'), icon=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>';
const names=['Challenger','Expert','Elite'],times=[10,15,18],letters='ABCDE',code=x=>'AR '+String(x.id).padStart(3,'0'), main=$('main'), dialog=$('dialog');
let lib={},view='home',mode='Practice',level=0,search='',filter='All statuses',page=0,active=null,idx=0,review=false,zoom=0,confirmFn,detail=false;
const rowCount=8, byId=id=>R[id-1], record=(x,m=mode)=>lib[x.id+'-'+m], entries=()=>Object.values(lib),items=x=>x.gaps.concat(x.qs),total=x=>x.size, count=a=>a.answers.filter(i=>Number.isInteger(i)).length;
const button=(go,label,cl='',disabled=false)=>'<button data-go="'+go+'" class="'+cl+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const clock=n=>[Math.floor(n/60),n%60].map(y=>String(y).padStart(2,'0')).join(':');
const test=a=>a.mode==='Test', elapsed=a=>a.ms+(a.start!=null?Math.max(now()-a.start,0):0);
const remaining=a=>Math.max(0,Math.ceil((a.deadline-now())/1000));
// A room ticket is required even for a signed-in student. The shared password
// is checked on the server and never stored in the browser.
let R=[],owner,offset=0,working=false,blocked=false,lastSync=0,paused=false;
let ticket='',expiry=0,student=false,client,persistent=true;
const now=()=>Date.now()+offset;
const savedLabel=()=>student?'Saved to account':persistent?'Saved for this browser':'Saved for this tab';
const saveInfo=()=>student?'Your work syncs to your student account.':persistent?
  'Guest progress is linked to this browser. On a shared device, choose New guest before you start.':
  'Browser storage is off. Guest progress is only available in this tab.';
const access=window.AdvancedAccess, browserKey=access.browserKey;
function device(msg){if($('answerStatus'))$('answerStatus').textContent=msg;$('device').innerHTML=icon('save')+esc(msg)}
function gate(){
  if(dialog.open)dialog.close();
  active=null;R=[];lib={};view='gate';owner=null;student=false;ticket='';expiry=0;
  main.replaceChildren();main.hidden=true;
  access.lock('reading','expired');
}
function loadError(){
  $('loading').textContent='Could not load your reading list. Check your connection and try again.';
  $('retryLoad').hidden=false;
}
async function request(payload){
  if(client){
    const {data,error}=await client.rpc('advanced_reading',{p:payload});
    if(error)throw error;
    return data;
  }
  const config=window.SKILLUP_SUPABASE;
  const res=await fetch(config.url+'/rest/v1/rpc/advanced_reading',{
    method:'POST',credentials:'omit',cache:'no-store',
    headers:{'Content-Type':'application/json',apikey:config.anonKey},
    body:JSON.stringify({p:payload}),signal:AbortSignal.timeout(16000)
  });
  const data=await res.json();
  if(!res.ok&&(res.status===401||res.status===403||data.error==='locked'))throw Object.assign(Error('Locked'),{code:'42501'});
  if(!res.ok)throw Error(data.message||'Service unavailable');
  return data;
}
async function unlock(session){
  ticket=session.ticket;student=session.student;expiry=session.expiry;
  owner=student?'student':'guest';
  await showPage('home');
  $('entrance').hidden=true;main.hidden=false;
  $('roomNav').hidden=false;$('lockRoom').hidden=false;
}
function lock(){access.lock()}
$('lockRoom').onclick=()=>{if(blocked)lock();else enqueue(lock)};
$('retryLoad').onclick=()=>location.reload();
async function rpc(p){
  const current=ticket;
  const data=await request({...p,ticket:current});
  if(!current||current!==ticket||data.error==='locked')throw Object.assign(Error('Locked'),{code:'42501'});
  if(data.error)throw Error(data.error);
  offset=data.time-Date.now();
  lastSync=Date.now();
  return data;
}
async function catalogue(){
  const data=await rpc({op:'list'});
  lib=data.records;
  R=data.catalog;
  if(!R||R.length!==361)throw Error('Catalogue unavailable');
}
async function run(fn){
  if(working||blocked)return;
  working=true;
  main.setAttribute('aria-busy','true');
  device('Syncing…');
  try{
    await fn();
    if(owner)device(savedLabel());
  }catch(e){
    if(e.code==='42501'||e.code==='PGRST301'){
      gate();
      return;
    }
    if(!main.hidden&&dialog.open)dialog.close();
    if(main.hidden){loadError();return}
    blocked=true;
    const conflict=e.message?.includes('Progress changed');
    const running=e.message?.includes('running test');
    let msg=running?'Finish the timed test for this passage before practising.':
       conflict?'This attempt changed on another device. Reload the latest answers.':
       'Could not confirm the last change. Check your connection and reload your saved answers.';
    $('syncBanner').hidden=false;
    $('syncBanner').innerHTML=msg+button('refresh','Reload','alt');
    device('Check progress');
  }finally{
    working=false;
    main.removeAttribute('aria-busy');
    if(!blocked&&document.hidden&&view==='reader'&&active&&!active.done&&!test(active)&&!paused&&!dialog.open)run(pause);
  }
}
function install(data){
  const a=data.record;
  if(data.content){
    // Never carry restored text or previous feedback into the next attempt.
    const x=byId(a.id);
    R[a.id-1]={id:x.id,title:x.title,size:x.size,level:x.level,v:x.v,time:x.time,words:x.words,...data.content};
  }
  let x=byId(a.id);
  if(a.done){
    for(const [pos,feedback] of Object.entries(data.feedback||{}))Object.assign(items(x)[Number(pos)],feedback);
    if(data.restored)x.text=data.restored;
  }
  lib[a.id+'-'+a.mode]=a;
  active=a;
  idx=a.index;
  mode=a.mode;
  level=x.v;
}
async function change(op,value){
  const a=active;
  const data=await rpc({op,id:a.id,mode:a.mode,value,rev:a.rev});
  install(data);
  if(active.done){
    if(dialog.open)dialog.close();
    result();
    return false;
  }
  return true;
}
async function openSet(id,m,retry=false){
  const x=byId(id),a=record(x,m);
  async function begin(){
    install(await rpc({op:retry?'retry':'open',mode:m,id,rev:a?.rev}));
    review=false;paused=false;
    if(active.done)result();else reader();
  }
  if(m==='Practice'&&record(x,'Test')?.deadline>now()&&!record(x,'Test').done){
    ask('Test in progress','Finish the timed test for this passage before opening Practice.','Resume test',()=>openSet(id,'Test'));
  }else if(m==='Test'&&(!a||retry)){
    ask('Start timed test?',esc(x.title)+' has '+total(x)+' questions. You have '+x.time+' minutes. The clock keeps running if you leave or switch devices. At zero, the test is submitted automatically.','Start test',begin);
  }else await begin();
}
async function showPage(where){
  paused=false;
  await catalogue();
  if(where==='progress')progress();else home();
  scrollTopNow();
}
async function leave(where){
  if(active&&!active.done){
    if(test(active)){
      ask('Leave this test?','Your answers are saved. The timer keeps running until the deadline.','Leave test',()=>showPage(where));
      return;
    }
    if(!paused)await change('pause');
  }
  await showPage(where);
}
async function pause(){
  if(paused||!active||active.done||test(active))return;
  paused=true;
  if(!await change('pause'))return;
  timer();
  ask('Practice paused','Your answers have been saved.','Resume',async()=>{
    await change('resume');paused=false;timer();
  },'Save & exit');
}
function ask(title,msg,yes,fn,no='Cancel'){
 confirmFn=fn;$('modal').innerHTML='<h2 id="msgtitle">'+title+'</h2><p>'+msg+'</p><div class="actions">'+(no?button('cancel',no,'alt'):'')+button('confirm',yes,'primary')+'</div>';if(!dialog.open)dialog.showModal()
}
function stamp(x){let a=record(x);return !a?'Not started':a.done?'Completed':'In progress'}
function complete(a){return a&&a.history.length>0}
function levelCards(isProgress=false){
 return '<section class="levels">'+names.map((name,v)=>{
 let xs=R.filter(x=>x.v===v),n=xs.filter(x=>isProgress?['Practice','Test'].some(m=>complete(record(x,m))):complete(record(x))).length;
 return '<button data-go="level:'+v+'" class="level l'+v+(!isProgress&&v===level?' selected':'')+'" '+(!isProgress?'aria-pressed="'+(v===level)+'"':'')+'><svg class="art" aria-hidden="true"><use href="#level'+v+'"/></svg><strong>'+name+(!isProgress&&v===level?'<span class="round">'+icon('check')+'</span>':'')+'</strong><span class="spec">'+(8+v*2)+' questions<span class="spacer"> · </span><span class="duration">'+times[v]+' min</span></span><span class="track"><i style="width:'+100*n/xs.length+'%"></i></span><small>'+n+' of '+xs.length+' complete</small></button>'}).join('')+'</section>'
}
function nav(){ $('home').className=view==='progress'?'':'on';$('progress').className=view==='progress'?'on':'' }
function scrollTopNow(){window.scrollTo(0,0)}
function home(){
 view='home';active=null;nav();
 let recent=entries().filter(a=>!a.done).sort((a,b)=>b.updated-a.updated)[0];
 main.innerHTML='<p style="margin-top:16px"><a href="../advanced_learning/">← Advanced Learning</a></p><section class="hero"><img src="/assets/exam-oak/selective-hero.webp" alt=""><div class="copy"><div class="kicker">Selective English</div><h1>Advanced <span>Reading</span></h1><p>361 exercises &nbsp;·&nbsp; 3 levels &nbsp;·&nbsp; Practice and timed tests</p></div></section>'+
 (recent?'<div class="flex note"><div><b>'+esc(byId(recent.id).title)+'</b> &nbsp; · &nbsp; '+recent.mode+' &nbsp; · &nbsp; '+count(recent)+' of '+total(byId(recent.id))+' answered</div>'+button('open:'+recent.id+':'+recent.mode,'Resume '+icon('arrow'),'primary')+'</div>':'')+
 '<div class="flex stage"><h2>Choose your level</h2><span class="small">'+R.filter(x=>complete(record(x))).length+' of 361 completed</span></div>'+levelCards()+
 '<section class="panel catalog" id="list"><div class="tools"><div class="tabs">'+['Practice','Test'].map(m=>button('mode:'+m,icon(m==='Practice'?'pen':'timer')+m,m===mode?'primary':'off')).join('')+'</div><div class="actions"><label class="search">'+icon('searchIcon')+'<input aria-label="Search all levels" type="search" id="search" placeholder="Search all levels" value="'+esc(search)+'"></label><select id="status" aria-label="Exercise status">'+['All statuses','Not started','In progress','Completed'].map(t=>'<option '+(filter===t?'selected':'')+'>'+t+'</option>').join('')+'</select></div></div>'+
 '<div class="modehint small">'+(mode==='Practice'?'Work at your own pace. Answer every question, then submit to see your score and explanations.':'Answer every question before submitting. When time runs out, the test submits automatically.')+'</div><div id="results"></div></section>'+
 '<div class="small" id="guestInfo">'+saveInfo()+(student?'':button('newGuest','New guest','alt'))+'</div>';
 $('search').oninput=e=>{search=e.target.value;page=0;listing()};$('status').onchange=e=>{filter=e.target.value;page=0;listing()};listing()
}
function listing(){
 let q=search.trim().toLowerCase(),arr=R.filter(x=>(q?(code(x)+' '+x.title+' '+x.level).toLowerCase().includes(q):x.v===level)&&(filter==='All statuses'||stamp(x)===filter));
 page=Math.max(0,Math.min(page, Math.ceil(arr.length/rowCount)-1));let from=page*rowCount;
 $('results').innerHTML='<div class="tablehead"><span>'+(q?'All levels':names[level])+' · '+arr.length+' exercises</span><span>'+(mode==='Practice'?'Suggested':'Time limit')+'</span><span>Status</span><span></span></div>'+
 (arr.length?arr.slice(from,from+rowCount).map(x=>exerciseRow(x,mode,!!q)).join(''):'<div class="empty"><p>No exercises match this selection.</p>'+button('clear','Clear filters','soft')+'</div>')+
 (arr.length?'<div class="flex pages"><span class="small">'+(from+1)+'–'+Math.min(from+rowCount,arr.length)+' of '+arr.length+'</span><div class="actions">'+button('page:-1','Previous','alt',!page)+button('page:1','Next '+icon('arrow'),'alt',from+rowCount>=arr.length)+'</div></div>':'')
}
function exerciseRow(x,m,full){
 let a=record(x,m);
 return '<div class="row l'+x.v+'"><div class="name"><span class="tile">'+icon('book')+'</span><div><b>'+esc(x.title)+'</b><small>'+code(x)+' · '+(full?x.level+' · ':'')+total(x)+' questions · '+x.words+' words<span class="mobile"> · '+x.time+' min</span></small></div></div><span class="time">'+x.time+' min</span><span class="state '+(!a?'':a.done?'ok':'pending')+'">'+(!a?'Not started':a.done?a.score+' / '+total(x)+' correct':count(a)+' / '+total(x)+' done')+'</span>'+button('open:'+x.id+':'+m,(!a?'Start':a.done?'Review':'Resume')+icon('arrow'),a&&!a.done?'primary':'alt')+'</div>'
}
function progress(){
 view='progress';active=null;nav();let es=entries().sort((a,b)=>b.updated-a.updated),finished=es.flatMap(a=>a.history),n=R.filter(x=>['Practice','Test'].some(m=>complete(record(x,m)))).length;
 main.innerHTML='<div class="stage"><div class="kicker">Advanced Reading</div><h1>My progress</h1><p class="sub">'+saveInfo()+' Each exercise counts once when you complete either mode.</p></div>'+
 '<div class="panel review flex"><div><div class="big">'+n+' / 361</div>Exercises completed</div><div><div class="big">'+finished.length+'</div>Finished attempts</div><div><div class="big">'+es.filter(a=>!a.done).length+'</div>In progress</div>'+button('home','Browse exercises '+icon('arrow'),'primary')+'</div>'+levelCards(true)+
 '<h2 class="stage">Recent activity</h2>'+(es.length?es.map(a=>{let x=byId(a.id);return '<div class="panel review"><div class="flex"><div><span class="kicker">'+code(x)+' · '+a.mode+' · '+x.level+'</span><h3>'+esc(x.title)+'</h3><div class="sub">'+(a.done?'Latest score '+a.score+' / '+total(x)+' · '+clock(Math.floor(a.ms/1000)):count(a)+' of '+total(x)+' answered'+(test(a)?' · Timer running':' · Paused'))+'</div></div>'+button('open:'+a.id+':'+a.mode,a.done?'Review':'Resume','alt')+'</div>'+(a.history.length?'<details><summary>Attempt history ('+a.history.length+')</summary>'+a.history.slice().reverse().map(h=>'<div class="sub">'+new Date(h.date).toLocaleString('en-AU')+' &nbsp; · &nbsp; '+h.score+' / '+total(x)+' &nbsp; · &nbsp; '+clock(Math.floor(h.ms/1000))+(h.timeout?' · Time expired':'')+'</div>').join('')+'</details>':'')+'</div>'}).join(''):'<div class="panel empty">Start a reading to see your answers, scores and time here.</div>');scrollTopNow()
}
function timer(){
 let a=active;if(!a||view!=='reader'||review||!$('clockValue'))return;
 $('clockValue').textContent=clock(test(a)?remaining(a):Math.floor(elapsed(a)/1000))
}
function reader(){
 let a=active,x=byId(a.id);view='reader';nav();
 main.innerHTML='<div class="l'+x.v+'"><div class="topline">'+button('exit','← Exercises','alt')+'<span class="badge">'+x.level+' · '+a.mode+'</span><div class="actions">'+(review?button('result','Back to score','primary'):'<small class="small">'+(test(a)?'Time left':'Time spent')+'</small><span class="clock">'+icon('timer')+'<span id="clockValue"></span></span>'+(test(a)?'':button('pause','Pause','alt')))+'</div></div>'+
 '<div class="flex readhead"><h2>'+esc(x.title)+'</h2><span class="small">'+code(x)+' · '+x.words+' words · '+total(x)+' questions</span></div><div class="reader"><article class="text panel" id="text"></article><article class="task panel" id="question"></article></div></div>';
 update();timer();scrollTopNow()
}
// Students can revisit and change any choice until the whole exercise is submitted.
function advanceButton(a,N){
  if(review)return idx<N-1?button('next','Next question '+icon('arrow'),'primary'):button('result','Score','primary');
  if(count(a)===N)return button('finish',test(a)?'Submit test':'Submit answers','primary');
  if(idx<N-1)return button('next','Next question '+icon('arrow'),'primary');
  const skipped=a.answers.findIndex((answer,i)=>i!==idx&&!Number.isInteger(answer));
  return skipped>=0?button('jump:'+skipped,'Go to question '+(skipped+1),'primary'):
    button('finish',test(a)?'Submit test':'Submit answers','primary',true);
}
function update(){
 let a=active,x=byId(a.id),n=x.gaps.length,q=items(x)[idx],v=a.answers[idx],select=Number.isInteger(v),locked=review&&a.done,flag=a.flags.includes(idx),g=idx<n,N=total(x);
 let ps=review?x.text:x.activity;
 let left=$('text'),last=left.scrollTop;
 left.innerHTML='<div class="flex"><h3>'+(review?'Restored reading':n?'Reading passage':'Poem')+'</h3><div class="actions">'+button('smaller','A−','alt',zoom<=-1)+button('larger','A+','alt',zoom>=3)+'</div></div><div class="read" style="font-size:'+(18+zoom*2)+'px">'+ps.map((p,k)=>'<p id="p'+(k+1)+'"><small>'+(k+1)+'</small>'+esc(p).replace(/\[(\d+)\]/g,(_,h)=>'<button data-go="jump:'+(h-1)+'" class="gap '+(h-1===idx?'current':'')+'">['+h+'] '+esc(x.bank[a.answers[h-1]]||'…')+'</button>')+'</p>').join('')+'</div><p class="small">'+esc(x.source)+'</p>';
 left.scrollTop=last;
 const options=g?x.bank:q.opts;
 $('question').innerHTML='<div class="flex"><strong>Question '+(idx+1)+' of '+N+'</strong><span class="small">'+count(a)+' answered</span></div><div class="qnums">'+items(x).map((z,j)=>button('jump:'+j,j+1,(a.flags.includes(j)?'marked ':'')+(idx===j?'cur ':'')+(locked?(a.answers[j]===z.ans?'ok':'wrong'):a.answers[j]!=null?'primary':''))).join('')+'</div>'+
 '<div class="flex"><small class="badge">'+(g?'Restore the phrase':review?q.skill:'Multiple choice')+'</small>'+(review?'':button('flag',icon('flag')+(flag?'Flagged':'Flag'),flag?'marked':''))+'</div>'+
 '<div class="stem">'+(g?'Which phrase best fits gap ['+(idx+1)+'] in paragraph '+q.par+'?':esc(q.stem))+'</div>'+
 (g?'<p class="sub">Use each phrase once. Select a gap in the passage to jump to it.</p>':'')+
 options.map((o,j)=>{let used=g?a.answers.slice(0,n).findIndex((z,h)=>z===j&&h!==idx):-1;return '<button data-go="pick:'+j+'" aria-pressed="'+(v===j)+'" class="option '+(v===j?'chosen ':'')+(locked?(j===q.ans?'good':v===j?'wrong':''):'')+'" '+(locked?'disabled':'')+'><span>'+letters[j]+'</span><div>'+esc(o)+(used>=0&&!locked?' <small>· Used in ['+(used+1)+']</small>':'')+'</div></button>'}).join('')+
 (locked?'<div class="feedback '+(v!==q.ans?'wrong':'')+'"><b>'+(v===q.ans?'Correct':!select?'Unanswered':'Incorrect')+' · '+letters[q.ans]+' · '+(n?'Paragraph ':'Stanza ')+q.par+'</b><br>'+(g?'… '+esc(q.why)+' …':esc(q.why))+'</div>':'')+
 '<div class="flex barend">'+button('back','Previous','alt',idx===0)+advanceButton(a,N)+'</div>'+
 (review?'':'<div class="small" style="margin-top:12px" role="status">'+
   (count(a)===N?'All '+N+' answered. You can change your choices before submitting.':
    'Answer all '+N+' questions and submit to see the correct answers.')+
   '</div><small class="small" id="answerStatus">'+savedLabel()+'</small>');
 helper();
}
function helper(){let left=$('text'),target=left.querySelector('.current')||(review?$('p'+items(byId(active.id))[idx].par):null);
 if(target){let diff=target.getBoundingClientRect().top-left.getBoundingClientRect().top;
 if(diff<0||diff>left.clientHeight-58)left.scrollTop+=diff-70}}
function result(){
 if(!active?.done)return;
 let a=active,x=byId(a.id);view='result';review=false;nav();
 main.innerHTML='<div class="topline">'+button('exit','← Exercises','alt')+'<span class="badge">'+a.mode+' · '+x.level+'</span></div><h2>'+esc(x.title)+'</h2>'+
 '<div class="panel review"><div class="kicker">'+(a.timeout?'Time expired · auto-submitted':'Marked')+'</div><div class="flex"><div><div class="big">'+a.score+' / '+total(x)+'</div>Correct answers</div><div><div class="big">'+Math.round(100*a.score/total(x))+'%</div>Score</div><div><div class="big">'+clock(Math.floor(a.ms/1000))+'</div>Time spent</div></div><div class="note">'+(total(x)-count(a))+' unanswered · '+a.flags.length+' flagged · '+a.history.length+' finished attempt'+(a.history.length===1?'':'s')+'</div><div class="actions">'+button('review:0','Review answers','primary')+button('retry','Try again','alt')+button('progress','My progress','alt')+'</div></div>'+
 '<div class="panel review"><h3>Review by question</h3>'+items(x).map((q,j)=>{
   const chosen=a.answers[j],correct=chosen===q.ans;
   const label=correct?'Correct':chosen==null?'Unanswered':'Incorrect';
   return '<div class="flex barend"><div><b>'+(j+1)+'. '+esc(q.skill||'Missing phrase')+(a.flags.includes(j)?' ⚑':'')+'</b>'+
     '<div class="small">Your answer &nbsp;'+(letters[chosen]||'—')+' &nbsp; · &nbsp; Correct answer &nbsp;<b>'+letters[q.ans]+'</b></div></div>'+
     button('review:'+j,label+' →',correct?'ok':'wrong')+'</div>';
 }).join('')+'</div>';scrollTopNow()
}
function finishDialog(){
  const a=active,N=total(byId(a.id));
  if(count(a)!==N)return jump(a.answers.findIndex(answer=>!Number.isInteger(answer)));
  ask(test(a)?'Submit test?':'Submit practice?', 'All '+N+' questions answered. '+
    (a.flags.length?a.flags.length+' flagged for review. ':'')+
    'Submit to see your score, correct answers and explanations.','Submit answers',()=>change('finish'),'Keep working');
}
async function jump(j){
  if(review)idx=j;
  else if(!await change('move',j))return;
  update();
  if(window.innerWidth<=780){
    $('question').scrollIntoView({block:'start'});
    if(idx<byId(active.id).gaps.length&&!review)window.scrollBy(0,-Math.min(180,innerHeight*.23));
  }else if($('question').getBoundingClientRect().top<0)$('question').scrollIntoView({block:'start'});
}
async function handle(action){
  const [k,h,z]=action.split(':'),j=Number(h);
  if(k==='cancel'){
    dialog.close();
    if(paused)await showPage('home');
    return;
  }
  if(k==='confirm'){let f=confirmFn;dialog.close();return f()}
  if(!owner)return;
  if(k==='newGuest'&&!student){
    ask('Start a new guest profile?','This browser will lose access to the previous guest’s progress. The next guest will need the room password.','New guest',async()=>{
      try{localStorage.removeItem(browserKey)}catch{}
      lock();
    });return;
  }
  if(k==='home'||k==='exit'||k==='progress')return leave(k);
  if(k==='level'){level=j;page=0;filter='All statuses';search='';home();return}
  if(k==='mode'){mode=h;page=0;home();return}
  if(k==='page'){page+=j;listing();$('list').scrollIntoView();return}
  if(k==='clear'){search='';filter='All statuses';page=0;home();return}
  if(k==='open')return openSet(j,z);
  const a=active;
  if(!a)return;
  if(k==='result'&&a.done)return result();
  if(k==='review'&&a.done){idx=j;review=true;return reader()}
  if(k==='retry')return openSet(a.id,a.mode,true);
  if(k==='smaller'||k==='larger'){zoom+=k==='larger'?1:-1;return update()}
  if(k==='jump'||k==='back'||k==='next'){
    const dest=k==='jump'?j:idx+(k==='next'?1:-1);
    if(dest>=0&&dest<total(byId(a.id)))return jump(dest);
    return;
  }
  if(review||a.done||paused)return;
  if(k==='finish')return finishDialog();
  if(k==='pause')return pause();
  if(k==='flag'||k==='pick'){
    if(await change(k,k==='pick'?j:undefined))update();
  }
}
// Serialise rapid answers and navigation. Discard clicks on replaced controls,
// except navigation immediately following an answer to the same question.
let queue=Promise.resolve();
function enqueue(fn){queue=queue.then(()=>run(fn))}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-go]');
  if(!b||b.disabled)return;
  const k=b.dataset.go,orig=idx,book=active?.id;
  if(k==='refresh'){location.reload();return}
  enqueue(()=>{
    if(!b.isConnected&&!(view==='reader'&&active?.id===book&&idx===orig&&!dialog.open&&/^(next|back|jump:|flag|pause|finish|exit|pick:)/.test(k)))return;
    return handle(k);
  });
});
dialog.addEventListener('cancel',e=>{e.preventDefault();enqueue(()=>handle('cancel'))});
function tick(){
  if(owner&&expiry<=now()&&!working){gate();return}
  timer();
  if(!owner||blocked||working)return;
  if(active&&!active.done&&view==='reader'){
    if(test(active)&&remaining(active)===0)enqueue(()=>active&&!active.done&&change('sync'));
    else if(!test(active)&&!paused&&!document.hidden&&Date.now()-lastSync>15000)
      enqueue(()=>active&&!active.done&&!paused&&change('sync'));
  }else if(['home','progress'].includes(view)&&entries().some(a=>test(a)&&!a.done&&remaining(a)===0)){
    enqueue(()=>showPage(view));
  }
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    if(view==='reader'&&active&&!active.done&&!test(active)&&!paused&&!dialog.open)enqueue(pause);
  }else if(!dialog.open&&owner){
    if(['home','progress'].includes(view))enqueue(()=>showPage(view));
    else if(view==='reader'&&active&&!active.done&&test(active))enqueue(()=>change('sync'));
  }
});
async function startRoom(){
  const saved=access.resume('reading');
  if(!saved)return;
  persistent=saved.persistent;
  $('lockRoom').hidden=false;
  if(saved.student){
    try{client=(await import('./supabase-client.js?v=profile-setup-fix')).supabase}
    catch{loadError();return}
    client.auth.onAuthStateChange((event,session)=>{
      if(owner&&student&&!session?.user?.id)gate();
    });
  }
  await run(()=>unlock(saved));
}
startRoom();
setInterval(tick,500);
