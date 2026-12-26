import {homeworkTopics,levels,subjects,areas,modes,topicRows,suggestion,writingPage} from './journal-topics.js?v=practice-16434bfe19';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const headings=['Practice','Tests','Full tests'];
const samples=[
  ['arithmetic-0','practice',3],['arithmetic-0','test',1],
  ['arithmetic-2','practice',5],['year.20.mixed','full',1]
].map(([topic,mode,finished])=>({course:'4',subject:'maths',topic,mode,finished}));

function topic(row) {
  const link=row.href
    ? `<a href="${esc(row.href)}" aria-label="${row.action} · ${esc(row.label)}">${row.action} →</a>` : '';
  return `<li class="jj-row"><strong class="jj-name">${esc(row.label)}</strong>
    ${modes.map((m,i)=>`<div class="jj-cell"><span class="jj-small">${headings[i]}</span>
      <div class="jj-result"><b>${row[m].finished}</b></div></div>`).join('')}
    <div class="jj-link">${link}</div></li>`;
}

const date=new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'short',year:'numeric',timeZone:'Australia/Sydney'});
function submittedWork(items, titles) {
  if(!items.length)return `<p class="jj-empty">No submissions yet. Your finished assignments and homework will appear here.</p>
    <button type="button" data-work>My work →</button>`;
  const labels=[...new Set(items.flatMap(item=>item.labels))].sort((a,b)=>a.localeCompare(b,'en-AU'));
  const filter=labels.length>1?`<label class="jj-topic-filter">Homework topic
    <select id="jj-topic"><option value="">All topics</option>${labels.map(t=>`<option>${esc(t)}</option>`).join('')}</select></label>`:'';
  return filter+`<ol class="jj-submissions" role="list">${items.map((item,i)=>{
    const homework=item.source==='homework';
    const kind=homework?'Homework':'Assignment';
    const area=[levels[item.level],item.subject,kind].filter(Boolean).join(' · ');
    const names=item.labels;
    const detail=homework?names.join(', '):titles.get(item.id);
    const sent=date.format(new Date(item.sent));
    const link=homework
      ? `<a href="family-homework.html?id=${encodeURIComponent(item.id)}" aria-label="Review ${esc(area)} submitted ${sent}">Review →</a>`
      : '<button type="button" data-work>My work →</button>';
    return `<li><span class="jj-number" aria-hidden="true">${i+1}</span>
      <div><strong>${esc(area)}</strong>
      <small>${esc([sent,detail].filter(Boolean).join(' · '))}</small></div>${link}</li>`;
  }).join('')}</ol>`;
}

// A single mixed assignment is one submission, never a full paper for
// every subject it covers. Keep subject-only history separate too.
function summary(data) {
  const totals=new Map();
  for(const row of data.rows){
    if(!row.finished||!Object.hasOwn(levels,row.course)||!Object.hasOwn(subjects,row.subject))continue;
    const key=row.course+'|'+row.subject;
    totals.set(key,(totals.get(key)||0)+row.finished);
  }
  const buttons=Array.from(totals,([key,n])=>{
    const [course,subject]=key.split('|');
    return `<button type="button" data-jump-to="${key}">${levels[course]} · ${subjects[subject]} (${n})</button>`;
  });
  const earlier=(data.earlier||[]).map(row=>
    `<p>${esc(subjects[row.subject])} · ${row.mode==='test'?'Tests':'Practice'} finished
      <b>${row.finished}</b> · Year and topic unavailable</p>`
  ).join('');
  return (buttons.length?`<div class="jj-jumps"><strong>Completed work</strong>${buttons.join('')}</div>`:'')
    +earlier;
}

export function mountJournal(host, client, owner, year, demo, work=()=>({})) {
  let level=Object.hasOwn(levels,year)?String(year):'3', area='maths';
  if(new URLSearchParams(location.search).get('tab')==='assignments')area='assignments';
  let submitted=[], titles=new Map(), lastWork='';
  let rows=[], records=[], pieces=[], active=true, pending=null, snapshot=null, change=0;
  host.innerHTML=`<div class="jj-tools">
    <label>Year or program <select id="jj-level"><option value="all" hidden disabled>All years and programs</option>${['K','1','2','3','4','5','6','n3','n5','oc','selective']
      .map(k=>`<option value="${k}">${levels[k]}</option>`).join('')}</select></label>
    <button type="button" id="jj-refresh">Refresh</button></div>
    <p id="jj-note"></p><div id="jj-summary"></div><div class="jj-tabs" role="group" aria-label="Journal tabs"></div>
    <div id="jj-status" role="status"></div>
    <div id="jj-view" hidden>
      <div id="jj-assignments" hidden></div>
      <div id="jj-subject">
      <div id="jj-related" hidden></div>
      <div id="jj-totals"></div><p id="jj-write" hidden></p><div id="jj-next"></div>
      <div class="jj-tools"><label class="jj-search">Find a topic <input type="search" id="jj-find" placeholder="Search topics"></label>
        <label>Show <select id="jj-sort"><option value="all">All topics</option><option value="least">Fewest finished first</option><option value="new">None finished</option><option value="used">Finished</option></select></label></div>
      <div class="jj-header" aria-hidden="true"><span>Topic</span>${headings.map(x=>'<span>'+x+'</span>').join('')}<span>Activity</span></div>
      <ul id="jj-list"></ul>
      <p class="jj-help">Each finished set counts once. Open Assignments to see submitted work. A mixed set counts once under mixed topics. Older repeats may be missing where only the latest result was saved. Casual writing stays a draft.</p>
      </div>
    </div>`;
  const get=key=>host.querySelector('#jj-'+key);
  const tabs=host.querySelector('.jj-tabs');
  get('level').value=level;
  function filterWork(){
    const selected=get('topic')?.value;
    let visible=0;
    for(const [i,row] of get('assignments').querySelectorAll('li').entries()){
      row.hidden=Boolean(selected&&!submitted[i].labels.includes(selected));
      if(!row.hidden)row.querySelector('.jj-number').textContent=String(++visible);
    }
    get('status').textContent=visible+' of '+submitted.length+' submitted';
    get('status').className='jj-sr';
  }
  get('assignments').onchange=filterWork;
  function filter(){
    const key=get('find').value.trim().toLowerCase(), order=get('sort').value;
    const count=row=>modes.reduce((n,m)=>n+row[m].finished,0);
    const filtered=rows.filter(row=>row.label.toLowerCase().includes(key)
      && (order!=='new'||!count(row)) && (order!=='used'||count(row)));
    if(order==='least')filtered.sort((a,b)=>count(a)-count(b));
    get('list').innerHTML=filtered.map(topic).join('')||'<li class="jj-empty">No matching topics. Try another search or filter.</li>';
    get('status').textContent=filtered.length+' of '+rows.length+' topics';
    get('status').className='jj-sr';
  }
  function report(){
    const related=get('related');
    related.hidden=area!=='thinking'||!/^([K1-6])$/.test(level);
    if(!related.hidden){
      const course=level==='4'?'oc':['5','6'].includes(level)?'selective':null;
      related.innerHTML='Reasoning activities shared with Maths show the same results here.'+
        (course?` <button type="button" data-jump-to="${course}|thinking">See ${levels[course]} Thinking Skills →</button>`:'');
    }
    get('totals').innerHTML=modes.map((m,i)=>{
      const sum=rows.reduce((n,row)=>n+row[m].finished,0);
      return `<div><h3>${headings[i]}</h3><b>${sum}</b> finished</div>`;
    }).join('');
    get('write').hidden=area!=='writing';
    if(area==='writing'){
      const base=writingPage(level);
      get('write').innerHTML='<a href="'+base+'">Choose a writing topic →</a>';
    }
    const tip=suggestion(rows);
    get('next').hidden=!tip;
    if(tip){
      const {next,previous,count}=tip;
      const hint=previous?`You’ve practised <strong>${esc(previous.label)}</strong> ${count} ${count===1?'time':'times'}. `:'';
      get('next').innerHTML=`<div>${hint}Try <strong>${esc(next.label)}</strong> next.</div>
        <a href="${esc(next.href)}">Practise now →</a>`;
    }
    filter();
    get('view').hidden=false;
  }
  function loading(message) {
    get('view').hidden=true;
    get('status').className='';
    get('status').textContent=message;
  }
  async function choose(reset=true,quiet=false) {
    const ticket=++change;
    if(!quiet)loading('Loading topics…');
    if(reset){get('find').value='';get('sort').value='all';}
    for(const button of tabs.children)button.setAttribute('aria-pressed',String(button.dataset.area===area));
    const assignments=area==='assignments';
    get('level').value=assignments?'all':level;
    get('level').disabled=assignments;
    get('assignments').hidden=!assignments;
    get('subject').hidden=assignments;
    if(assignments){
      const html=`<h3>Submitted work (${submitted.length})</h3>`+submittedWork(submitted,titles);
      if(html!==lastWork){
        const selected=get('topic')?.value;
        get('assignments').innerHTML=html;
        if(selected&&get('topic')&&submitted.some(item=>item.labels.includes(selected)))get('topic').value=selected;
        lastWork=html;
      }
      filterWork();
      get('view').hidden=false;
      return;
    }
    try {
      const result=await topicRows(level,area,records,pieces);
      if(ticket!==change||!active)return;
      rows=result;
      report();
    } catch {
      if(ticket===change&&active)loading('Topics could not load. Select Refresh to try again.');
    }
  }
  function drawTabs(){
    const available=areas(level,records);
    available.splice(available.indexOf('writing')+1,0,'assignments');
    if(!available.includes(area))area='maths';
    if(available.join('|')!==Array.from(tabs.children,b=>b.dataset.area).join('|')){
      tabs.innerHTML=available.map(k=>k==='assignments'
        ? '<button type="button" data-area="assignments">Assignments<span></span></button>'
        : `<button type="button" data-area="${esc(k)}">${esc(subjects[k]||k)}</button>`).join('');
    }
    tabs.querySelector('[data-area="assignments"] span').textContent='('+submitted.length+')';
  }
  get('assignments').onclick=e=>{
    if(e.target.closest('[data-work]'))document.querySelector('[data-section="work"]')?.click();
  };
  get('related').onclick=get('summary').onclick=e=>{
    const target=e.target.dataset.jumpTo;
    if(!target)return;
    [level,area]=target.split('|');
    get('level').value=level;
    drawTabs();
    choose().then(()=>{if(active)tabs.scrollIntoView({block:'center'});});
  };
  tabs.onclick=e=>{
    const button=e.target.closest('button[data-area]');
    if(button){area=button.dataset.area;choose();}
  };
  get('level').onchange=e=>{level=e.target.value;drawTabs();choose();};
  get('find').oninput=filter;
  get('sort').onchange=filter;
  const visible=()=>active && host.isConnected && !document.hidden &&
    host.closest('.dashboard-section')?.classList.contains('active');
  const onReturn=()=>{if(visible())return refresh(true);};
  const timer=demo?null:setInterval(onReturn,15000);
  if(!demo){
    document.addEventListener('visibilitychange',onReturn);
    window.addEventListener('focus',onReturn);
    window.addEventListener('online',onReturn);
  }
  document.addEventListener('dashboard-access-invalidated',()=>{
    active=false;
    clearInterval(timer);
    document.removeEventListener('visibilitychange',onReturn);
    window.removeEventListener('focus',onReturn);
    window.removeEventListener('online',onReturn);
    rows=records=pieces=submitted=[];
    titles.clear();
    lastWork='';
    snapshot=null;
    host.replaceChildren();
  },{once:true});

  function clearReport(message){
    ++change;
    snapshot=null;
    rows=records=pieces=submitted=[];
    titles.clear();
    lastWork='';
    tabs.replaceChildren();
    get('list').replaceChildren();
    get('assignments').replaceChildren();
    get('level').disabled=true;
    get('note').textContent='';
    get('summary').replaceChildren();
    loading(message);
  }
  async function sync(background){
    if(!snapshot)clearReport('Checking finished work…');
    try {
      const request=demo?null:client.rpc('student_journal');
      const {assignments=[],submissions=[]}=work();
      const {data,error}=demo?{data:{owner,rows:samples,cloud:true,
        submitted:submissions.filter(s=>s.submitted_at).map(s=>({
          source:'assignment',id:s.assignment_id,level:String(year),sent:s.submitted_at,
          subject:assignments.find(a=>a.id===s.assignment_id)?.subject
        })).sort((a,b)=>b.sent.localeCompare(a.sent))}}:
        await (request.abortSignal && globalThis.AbortSignal?.timeout
          ? request.abortSignal(AbortSignal.timeout(12000)) : request);
      if(!active)return;
      if(error||data?.owner!==owner||!Array.isArray(data.rows)){
        clearReport('Could not check your finished work. Check your sign-in. The journal will retry automatically.');
        return;
      }
      const next=JSON.stringify(data);
      if(background && next===snapshot && !get('view').hidden)return;
      let savedPieces=[],retryTitles=false;
      if(!demo&&data.rows.some(r=>r.subject==='writing')){
        const query=client.from('english_writing_work')
          .select('grade,activity,topic,deadline_ms,work_key').eq('student_id',owner)
          .order('updated_at',{ascending:false}).limit(500);
        const result=await (query.abortSignal && globalThis.AbortSignal?.timeout
          ? query.abortSignal(AbortSignal.timeout(10000)) : query).then(r=>r,()=>({error:true}));
        if(!active)return;
        savedPieces=result.data||[];
        retryTitles=Boolean(result.error);
      }
      const workItems=(data.submitted||[]).filter(item=>item.sent&&Number.isFinite(Date.parse(item.sent)))
        .sort((a,b)=>Date.parse(b.sent)-Date.parse(a.sent)||String(a.id).localeCompare(String(b.id)));
      const labels=await homeworkTopics(workItems);
      if(!active)return;
      records=data.rows;
      submitted=workItems.map((item,i)=>({...item,labels:labels[i]}));
      titles=new Map(assignments.map(a=>[a.id,a.title]));
      pieces=savedPieces;
      snapshot=retryTitles?null:next;
      get('note').textContent=demo?'Preview · Sample counts':data.cloud?'':data.counts_only
        ?'Practice and test counts sync here. Answers stay on the device you used.'
        :'Only work saved to your account appears here.';
      get('summary').innerHTML=summary(data);
      drawTabs();
      await choose(false,background&&!get('view').hidden);
    } catch {
      if(active)clearReport('Could not check your finished work. The journal will retry automatically.');
    }
  }
  function refresh(background=false){
    if(!active)return;
    // Focus, visibility and the dashboard can all request the same refresh.
    pending??=sync(background).finally(()=>{pending=null;});
    return pending;
  }
  get('refresh').onclick=()=>refresh();
  return refresh;
}
