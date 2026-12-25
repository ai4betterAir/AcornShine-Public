import {levels,subjects,areas,modes,empty,topicRows,suggestion} from './journal-topics.js?v=practice-ab68fb5818';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const headings=['Practice','Tests','Full tests'];
const samples=[
  ['arithmetic-0','practice',3,3],['arithmetic-0','test',2,1],
  ['arithmetic-2','practice',5,4],['year.20.mixed','full',1,1]
].map(([topic,mode,attempted,finished])=>({course:'4',subject:'maths',topic,mode,attempted,finished}));

function tally(n) {
  const groups=Math.floor(n/5), rest=n%5;
  const five='<i class="five"></i>';
  const marks=groups>2?five+' × '+groups:five.repeat(groups);
  return '<span class="jj-marks" aria-hidden="true">'+marks+
    (rest?'<i style="width:'+rest*5+'px"></i>':'')+'</span>';
}
function pair({attempted,finished}) {
  return `<div class="jj-pair">${['Attempted','Finished'].map((word,i)=>{
    const n=i?finished:attempted;
    return `<div class="${i?'jj-done':'jj-tried'}"><span class="jj-sr">${word} </span><b>${n}</b>${tally(n)}</div>`;
  }).join('')}</div>`;
}
function topic(row) {
  return `<li class="jj-row"><div class="jj-name"><strong>${esc(row.label)}</strong>
    ${row.href?`<a href="${esc(row.href)}" aria-label="${row.action} · ${esc(row.label)}">${row.action} →</a>`:''}</div>
    ${modes.map((m,i)=>`<div class="jj-cell"><span class="jj-small">${headings[i]}</span>${pair(row[m])}</div>`).join('')}</li>`;
}

export function mountJournal(host, client, owner, year, demo) {
  let level=Object.hasOwn(levels,year)?String(year):'3', area='maths';
  let rows=[], records=[], pieces=[], active=true, load=0, change=0;
  host.innerHTML=`<div class="jj-tools">
    <label>Year or program <select id="jj-level">${['K','1','2','3','4','5','6','n3','n5','oc','selective']
      .map(k=>`<option value="${k}">${levels[k]}</option>`).join('')}</select></label>
    <button type="button" id="jj-refresh">Refresh</button></div>
    <p id="jj-note"></p><div class="jj-tabs" role="group" aria-label="Subjects"></div>
    <div id="jj-status" role="status"></div>
    <div id="jj-view" hidden>
      <div id="jj-totals"></div><p id="jj-write" hidden></p><div id="jj-next"></div>
      <div class="jj-tools"><label class="jj-search">Find a topic <input type="search" id="jj-find" placeholder="Search topics"></label>
        <label>Show <select id="jj-sort"><option value="all">All topics</option><option value="least">Least attempted first</option><option value="new">Not tried yet</option><option value="used">Attempted</option></select></label></div>
      <p class="jj-key"><span>Attempted</span> <span>Finished</span> ${tally(5)} = 5</p>
      <div class="jj-header" aria-hidden="true"><span>Topic</span>${headings.map(x=>'<span>'+x+'</span>').join('')}</div>
      <ul id="jj-list"></ul>
      <p class="jj-help">Each saved attempt counts once, including finished work. A mixed set counts once under mixed topics. Older repeats may be missing where only the latest result was saved. Some activities save only at the end. Casual writing stays a draft.</p>
    </div>`;
  const get=key=>host.querySelector('#jj-'+key);
  const tabs=host.querySelector('.jj-tabs');
  get('level').value=level;
  function filter(){
    const key=get('find').value.trim().toLowerCase(), order=get('sort').value;
    const count=row=>modes.reduce((n,m)=>n+row[m].attempted,0);
    const filtered=rows.filter(row=>row.label.toLowerCase().includes(key)
      && (order!=='new'||!count(row)) && (order!=='used'||count(row)));
    if(order==='least')filtered.sort((a,b)=>count(a)-count(b));
    get('list').innerHTML=filtered.map(topic).join('')||'<li class="jj-empty">No matching topics. Try another search or filter.</li>';
    get('status').textContent=filtered.length+' of '+rows.length+' topics';
    get('status').className='jj-sr';
  }
  function report(){
    get('totals').innerHTML=modes.map((m,i)=>{
      const sum=rows.reduce((s,r)=>({attempted:s.attempted+r[m].attempted,finished:s.finished+r[m].finished}),empty());
      return `<div><h3>${headings[i]}</h3><b>${sum.attempted}</b> attempted <span><b>${sum.finished}</b> finished</span></div>`;
    }).join('');
    get('write').hidden=area!=='writing';
    if(area==='writing'){
      const base=/^[K1-6]$/.test(level)?'english-writing.html?grade='+level:level[0]==='n'?'naplan-writing.html?year='+level[1]:level+'-writing.html';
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
    get('level').disabled=true;
    get('note').textContent='';
    loading('Checking saved attempts…');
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
      get('note').textContent=demo?'Preview · Sample tallies':data.cloud?'':'Only activities saved to your account appear here. Some practice may be saved on this device only.';
      get('level').disabled=false;
      drawTabs();
      await choose(false);
    } catch {
      if(active&&ticket===load)loading('Could not check your saved attempts. Make sure you’re signed in and select Refresh.');
    }
  }
  get('refresh').onclick=refresh;
  return refresh;
}
