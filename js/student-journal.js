import {operations,levels,subjects,areas,modes,topicRows,suggestion,writingPage} from './journal-topics.js?v=practice-abe42e3b2f';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const headings=['Practice','Tests','Full tests'];
const samples=[
  ['arithmetic-0','practice',3],['arithmetic-0','test',1],
  ['arithmetic-2','practice',5],['year.20.mixed','full',1]
].map(([topic,mode,finished])=>({course:'4',subject:'maths',topic,mode,finished}));

function tally(n) {
  const groups=Math.floor(n/5), rest=n%5;
  const five='<i class="five"></i>';
  const marks=groups>2?five+' × '+groups:five.repeat(groups);
  return '<span class="jj-marks" aria-hidden="true">'+marks+
    (rest?'<i style="width:'+rest*5+'px"></i>':'')+'</span>';
}
function topic(row) {
  const link=row.href
    ? `<a href="${esc(row.href)}" aria-label="${row.action} · ${esc(row.label)}">${row.action} →</a>` : '';
  return `<li class="jj-row"><strong class="jj-name">${esc(row.label)}</strong>
    ${modes.map((m,i)=>`<div class="jj-cell"><span class="jj-small">${headings[i]}</span>
      <div class="jj-result"><b>${row[m].finished}</b>${tally(row[m].finished)}</div></div>`).join('')}
    <div class="jj-link">${link}</div></li>`;
}

const date=new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'short',year:'numeric',timeZone:'Australia/Sydney'});
function submittedWork(items) {
  if(!items.length)return '';
  return `<details class="jj-submissions" open>
    <summary>Submitted work · ${items.length} ${tally(items.length)}</summary>
    <ul>${items.map(item=>{
      const kind=item.source==='homework'?'Homework':'Assignment';
      const area=[levels[item.level],item.subject].filter(Boolean).join(' · ');
      const names=(item.topics||[]).map(t=>{
        if(item.subject==='Maths'&&/^arithmetic-[0-3]$/.test(t))return operations[Number(t.at(-1))];
        return t.replace(/[-_:]/g,' ').replace(/^./,c=>c.toUpperCase());
      });
      const link=item.source==='homework'
        ? `<a href="family-homework.html?id=${encodeURIComponent(item.id)}" aria-label="Review ${esc(area)} homework">Review →</a>`
        : '<button type="button" data-work>My work →</button>';
      return `<li><div><strong>${esc(area)} · ${kind}</strong>
        <small>${esc([date.format(new Date(item.sent)),names.join(', ')].filter(Boolean).join(' · '))}</small></div>${link}</li>`;
    }).join('')}</ul></details>`;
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
      <b>${row.finished}</b> ${tally(row.finished)} · Year and topic unavailable</p>`
  ).join('');
  return (buttons.length?`<div class="jj-jumps"><strong>Completed work</strong>${buttons.join('')}</div>`:'')
    +submittedWork(data.submitted||[])+earlier;
}

export function mountJournal(host, client, owner, year, demo) {
  let level=Object.hasOwn(levels,year)?String(year):'3', area='maths';
  let rows=[], records=[], pieces=[], active=true, pending=null, snapshot=null, change=0;
  host.innerHTML=`<div class="jj-tools">
    <label>Year or program <select id="jj-level">${['K','1','2','3','4','5','6','n3','n5','oc','selective']
      .map(k=>`<option value="${k}">${levels[k]}</option>`).join('')}</select></label>
    <button type="button" id="jj-refresh">Refresh</button></div>
    <p id="jj-note"></p><div id="jj-summary"></div><div class="jj-tabs" role="group" aria-label="Subjects"></div>
    <div id="jj-status" role="status"></div>
    <div id="jj-view" hidden>
      <div id="jj-totals"></div><p id="jj-write" hidden></p><div id="jj-next"></div>
      <div class="jj-tools"><label class="jj-search">Find a topic <input type="search" id="jj-find" placeholder="Search topics"></label>
        <label>Show <select id="jj-sort"><option value="all">All topics</option><option value="least">Fewest finished first</option><option value="new">None finished</option><option value="used">Finished</option></select></label></div>
      <p class="jj-key">Finished work only · ${tally(5)} = 5</p>
      <div class="jj-header" aria-hidden="true"><span>Topic</span>${headings.map(x=>'<span>'+x+'</span>').join('')}<span>Activity</span></div>
      <ul id="jj-list"></ul>
      <p class="jj-help">Each finished set counts once. Submitted homework is shown separately. A mixed set counts once under mixed topics. Older repeats may be missing where only the latest result was saved. Casual writing stays a draft.</p>
    </div>`;
  const get=key=>host.querySelector('#jj-'+key);
  const tabs=host.querySelector('.jj-tabs');
  get('level').value=level;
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
    if(!available.includes(area))area='maths';
    if(available.join('|')===Array.from(tabs.children,b=>b.dataset.area).join('|'))return;
    tabs.innerHTML=available.map(k=>`<button type="button" data-area="${esc(k)}">${esc(subjects[k]||k)}</button>`).join('');
  }
  get('summary').onclick=e=>{
    if(e.target.hasAttribute('data-work'))document.querySelector('[data-section="work"]')?.click();
    const target=e.target.dataset.jumpTo;
    if(!target)return;
    [level,area]=target.split('|');
    get('level').value=level;
    drawTabs();
    choose().then(()=>{if(active)tabs.scrollIntoView({block:'center'});});
  };
  tabs.onclick=e=>{if(e.target.dataset.area){area=e.target.dataset.area;choose();}};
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
    rows=records=pieces=[];
    snapshot=null;
    host.replaceChildren();
  },{once:true});

  function clearReport(message){
    ++change;
    snapshot=null;
    rows=records=pieces=[];
    tabs.replaceChildren();
    get('list').replaceChildren();
    get('level').disabled=true;
    get('note').textContent='';
    get('summary').replaceChildren();
    loading(message);
  }
  async function sync(background){
    if(!snapshot)clearReport('Checking finished work…');
    try {
      const request=demo?null:client.rpc('student_journal');
      const {data,error}=demo?{data:{owner,rows:samples,cloud:true}}:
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
      records=data.rows;
      pieces=savedPieces;
      snapshot=retryTitles?null:next;
      get('note').textContent=demo?'Preview · Sample tallies':data.cloud?'':data.counts_only
        ?'Practice and test tallies sync here. Answers stay on the device you used.'
        :'Only work saved to your account appears here.';
      const collapsed=get('summary').querySelector('details')?.open===false;
      get('summary').innerHTML=summary(data);
      const details=get('summary').querySelector('details');
      if(details&&collapsed)details.open=false;
      get('level').disabled=false;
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
