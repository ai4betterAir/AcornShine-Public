import {levels,subjects,areas,modes,topicRows,suggestion,writingPage} from './journal-topics.js?v=practice-d1e6b38cc5';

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
      const names=(item.topics||[]).map(t=>t.replace(/[-_:]/g,' ').replace(/^./,c=>c.toUpperCase()));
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
  let rows=[], records=[], pieces=[], active=true, load=0, change=0;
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
  async function choose(reset=true) {
    const ticket=++change;
    loading('Loading topics…');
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
  document.addEventListener('dashboard-access-invalidated',()=>{
    active=false;
    rows=records=pieces=[];
    host.replaceChildren();
  },{once:true});
  async function refresh(){
    if(!active)return;
    const ticket=++load;
    ++change;
    tabs.replaceChildren();
    get('list').replaceChildren();
    get('level').disabled=true;
    get('note').textContent='';
    get('summary').replaceChildren();
    loading('Checking finished work…');
    try {
      const {data,error}=demo?{data:{owner,rows:samples,cloud:true}}:await client.rpc('student_journal');
      if(!active||ticket!==load)return;
      if(error||data?.owner!==owner||!Array.isArray(data.rows))throw Error('Account unavailable');
      records=data.rows;
      pieces=[];
      if(!demo&&records.some(r=>r.subject==='writing')){
        const saved=await client.from('english_writing_work')
          .select('grade,activity,topic,deadline_ms,work_key').eq('student_id',owner)
          .order('updated_at',{ascending:false}).limit(500).then(result=>result,()=>({data:[]}));
        if(!active||ticket!==load)return;
        pieces=saved.data||[];
      }
      get('note').textContent=demo?'Preview · Sample tallies':data.cloud?'':data.counts_only
        ?'Practice and test tallies sync here. Answers stay on the device you used.'
        :'Only work saved to your account appears here.';
      get('summary').innerHTML=summary(data);
      get('level').disabled=false;
      drawTabs();
      await choose(false);
    } catch {
      if(active&&ticket===load)loading('Could not check your finished work. Make sure you’re signed in and select Refresh.');
    }
  }
  get('refresh').onclick=refresh;
  const onReturn=()=>{
    if(active&&!document.hidden&&host.closest('.dashboard-section')?.classList.contains('active'))refresh();
  };
  document.addEventListener('visibilitychange',onReturn);
  document.addEventListener('dashboard-access-invalidated',()=>document.removeEventListener('visibilitychange',onReturn),{once:true});
  return refresh;
}
