// Independent sets are not assignments. Keep partial marks separate from submitted scores.
const names = new Map(Object.entries({
  n3:'NAPLAN Year 3', n5:'NAPLAN Year 5', oc:'OC', selective:'Selective',
  K:'Kindergarten', writing:'Writing', maths:'Maths', thinking:'Thinking Skills',
  'maths-challenge':'Maths challenge', 'thinking-challenge':'Thinking challenge',
  'writing-words':'Writing vocabulary', full:'Full mock', words:'Word skills',
  original:'Numeracy · original set', reading:'Reading'
}));
const gradeName = key => names.get(key) || (/^[1-7]$/.test(key) ? 'Year '+key : key);
const date = new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'short',year:'numeric'});
const words = str => str.replace(/[_.:-]+/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim();
const capitals = str => str.charAt(0).toUpperCase()+str.slice(1);
function details(row) {
  const [kind,id,option,set] = row.detail.split('.');
  if (row.mode==='Advanced Challenge') return 'Set '+set;
  if (row.mode==='Mock test' || names.has(row.subject)) {
    return row.detail==='mixed' ? 'Mixed topics' : capitals(words(row.detail.replace(/^ac1:/,'')));
  }
  if (row.mode==='Practice' && ['Maths','English','General Knowledge','Science'].includes(row.subject)) return row.detail;
  const topic = /^\d+$/.test(id) ? Number(id)+1 : capitals(id||'');
  switch (kind) {
    case 'year': return option && option!=='mixed' ? 'Topic test · '+option : 'Year test';
    case 'topic': return 'Topic '+topic;
    case 'unit': return 'Unit '+id;
    case 'check': return 'Quick check '+topic;
    case 'workshop': return 'Workshop '+(id||'');
    case 'timed': return 'Timed test · '+id;
    case 'example': return 'Warm-up '+topic;
    case 'draft': case 'practice': case 'test': return 'Topic '+topic;
    case 'build': case 'spell': case 'word': case 'question': return capitals(kind)+' checks · Group '+topic;
    default: return row.detail;
  }
}
export function present(row) {
  const parts = row.course.split('-');
  const level = gradeName(parts.pop());
  let subject = names.get(row.subject)||row.subject;
  if (row.mode==='Advanced Challenge') subject=row.subject==='thinking-challenge'?'Logic':'Maths';
  if (row.subject==='original' && level==='OC') subject='Mathematical reasoning · original set';
  const checked = row.finished ? row.total : row.answered;
  const result = Number.isInteger(row.score) && checked>0
    ? row.score+'/'+checked+' · '+Math.round(row.score*100/checked)+'%' : '';
  const note = [];
  if (parts.length) note.push(capitals(words(parts.join(' '))));
  if (row.best!=null && row.best!==row.score) note.push('Best '+row.best+'/'+row.total);
  if (row.subject==='full' && row.sections?.length) {
    note.push(row.sections.map((v,i)=>'Section '+(i+1)+' · '+v+'/'+[14,35,30][i]).join('  ·  '));
  }
  if (row.saved) note.push(date.format(new Date(row.saved)));
  const status = row.finished ? 'Completed' : 'In progress';
  return {level,subject,mode:row.mode,detail:details(row),status,note:note.join(' · '),
    progress:row.answered+'/'+row.total+' '+(['Practice','Advanced Challenge'].includes(row.mode)?'checked':'answered'),
    result,caption:row.finished?'Score':result?'So far':'Awaiting submission'};
}

const el = (tag,cls,text) => {
  const node=document.createElement(tag);
  node.className=cls;
  if(text!=null)node.textContent=text;
  return node;
};
const button = (label,fn) => {
  const b=el('button','lr-action',label);
  b.type='button'; b.onclick=fn;
  return b;
};
function entry(r) {
  const item=el('li','lr-row');
  const info=el('div','lr-info');
  info.append(el('small','lr-level',[r.name,r.level,r.mode].filter(Boolean).join(' · ')),
    el('strong','lr-title',[r.subject,r.detail].filter(Boolean).join(' · ')));
  if(r.note)info.append(el('small','lr-note',r.note));
  const count=el('div','lr-progress');
  count.append(el('span',r.status==='Completed'?'lr-done':'lr-open',r.status),el('small','',r.progress));
  const mark=el('div','lr-mark');
  mark.append(el('small','',r.caption),el('strong','',r.result||'—'));
  item.append(info,count,mark);
  return item;
}

export function mountLearning({client,scope,go,role,owner}) {
  const overview=document.getElementById('learningPreview');
  const panel=document.getElementById('learningResults');
  let items=[],page=0,revision=0,stopped=false,refreshing=false,last=0;
  const size=10;
  const intro=el('div','lr-heading');
  const heading=el('h2','','Practice & tests');
  heading.tabIndex=-1;
  intro.append(heading,button('Refresh',()=>load(true)));
  const filters=el('div','lr-filters');
  const options=new Map();
  for (const [key,title,all] of [['level','Course','All courses'],['subject','Subject','All subjects'],['mode','Activity','All activities'],['status','Status','All results']]) {
    const label=el('label','',title);
    const select=el('select','');
    select.name=key;
    select.add(new Option(all,''));
    select.onchange=()=>{page=0;draw()};
    options.set(key,select);
    label.append(select);filters.append(label);
  }
  const count=el('p','lr-count');
  count.setAttribute('role','status');
  const list=el('ul','lr-list');
  const pager=el('div','lr-pager');
  const note=el('p','panel-subtitle','Saved sets and latest test results. Practice keeps up to 50 sets per learner. Scores in progress use checked answers only.');
  panel.append(intro,note,filters,count,list,pager);
  const previewTop=el('div','lr-heading');
  previewTop.append(el('h2','','Practice & tests'),button('View all results',()=>{go();heading.focus()}));
  const summary=el('p','lr-count');
  const preview=el('ul','lr-list');
  overview.append(previewTop,summary,preview);
  overview.hidden=panel.hidden=false;
  function draw() {
    const rows=items.filter(r=>[...options].every(([k,s])=>!s.value||r[k]===s.value));
    page=Math.min(page,Math.max(0,Math.ceil(rows.length/size)-1));
    const start=page*size;
    count.textContent=rows.length ? (start+1)+'–'+Math.min(rows.length,start+size)+' of '+rows.length+' results' :
      items.length?'No matches. Change a filter to see more results.':'No saved practice or tests for this selection yet.';
    list.replaceChildren(...rows.slice(start,start+size).map(entry));
    pager.replaceChildren();
    if(rows.length>size){
      const turn=delta=>{page+=delta;draw();heading.focus();heading.scrollIntoView({block:'start'})};
      const back=button('Previous',()=>turn(-1)),next=button('Next',()=>turn(1));
      back.disabled=!page;next.disabled=start+size>=rows.length;
      pager.append(back,el('span','',(page+1)+' / '+Math.ceil(rows.length/size)),next);
    }
  }
  function clear(message) {
    items=[];page=0;
    list.replaceChildren();preview.replaceChildren();pager.replaceChildren();
    count.textContent=summary.textContent=message;
    filters.hidden=true;
    for(const s of options.values())s.options.length=1;
  }
  async function load(force=false,reset=false) {
    if(stopped||(!force&&(refreshing||Date.now()-last<2000)))return;
    const token=++revision;
    refreshing=true;
    if(reset)clear('Checking saved work…');
    try {
      const {student,group,people}=scope();
      const allowed=new Map(people.map(p=>[p.id,p.full_name||'Learner']));
      const {data,error}=await client.rpc('dashboard_learning',{p_student:student,p_group:group});
      if(stopped||token!==revision)return;
      if(error||!Array.isArray(data))throw Error('Unavailable');
      const session=await client.auth.getSession();
      if(stopped||token!==revision)return;
      if(session.data.session?.user?.id!==owner)throw Error('Session changed');
      items=data.filter(r=>allowed.has(r.learner) && (!student || student===r.learner))
        .map(r=>({...present(r),name:role==='student'?'':allowed.get(r.learner)}));
      const done=items.filter(r=>r.status==='Completed').length;
      summary.textContent=items.length ? done+' completed · '+(items.length-done)+' in progress' : 'No saved practice or tests for this selection yet.';
      preview.replaceChildren(...items.slice(0,3).map(entry));
      for(const [key,select] of options) {
        const old=select.value;select.options.length=1;
        const values=[...new Set(items.map(r=>r[key]))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
        for(const value of values)select.add(new Option(value,value));
        if(values.includes(old))select.value=old;
      }
      filters.hidden=!items.length;
      last=Date.now();draw();
    } catch {
      if(token!==revision||stopped)return;
      clear('Saved results could not load. Open Progress and select Refresh.');
    } finally { if(token===revision)refreshing=false; }
  }
  function stop(){
    stopped=true;revision++;
    clear('');overview.remove();panel.remove();
  }
  document.addEventListener('dashboard-access-invalidated',stop,{once:true});
  for(const event of ['teacher-scope-changed','parent-scope-changed'])
    document.addEventListener(event,()=>load(true,true));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)load(true)});
  window.addEventListener('pageshow',e=>{if(e.persisted)load(true,true)});
  window.addEventListener('online',()=>load(true));
  load(true,true);
  return load;
}
