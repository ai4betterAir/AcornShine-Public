import {icon} from './admin-icons.js?v=1';
// Only public course links are available without verified Master Admin access.
export const exams=[
  ['selective','Selective','selective.html'],
  ['oc','OC','oc.html'],
  ['n3','NAPLAN Year 3','naplan.html?year=3'],
  ['n5','NAPLAN Year 5','naplan.html?year=5']
];
const courses=new Map([['all','All courses'],...exams,['K','Kindergarten'],
  ...Array.from({length:6},(_,i)=>[String(i+1),'Year '+(i+1)])]);
const stamp=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
function element(tag,text,cls){
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function go(course,label){
  const b=element('button',label,'outline');
  b.type='button';b.dataset.view='learning';b.dataset.course=course;
  return b;
}
export function examCards(host,summary,canReview){
  const box=element('section',null,'panel exam-cards');
  const top=element('div',null,'exam-top');
  top.append(element('h2','Exam preparation'));
  if(canReview)top.append(go('all','All learning records →'));
  box.append(top);
  if(canReview)box.append(element('p',Array.isArray(summary)?
    'All dates · Includes work in progress. Writing Coach checks count separately.':
    'Counts unavailable. Open a course to retry.'));
  const grid=element('div',null,'exam-grid');
  for(const [code,title,url] of exams){
    const card=element('div',null,'exam-card');
    if(canReview){
      const b=go(code,title+' →');
      const data=summary?.find(r=>r.course===code);
      b.setAttribute('aria-label','View '+title+' activity');
      card.append(b);
      if(Array.isArray(summary)){
        const n=data?.students??0,total=data?.records??0;
        card.append(element('small',n+' student'+(n===1?'':'s')+' · '+total+' record'+(total===1?'':'s')));
      }
    }
    const link=element('a',canReview?'Open course':title);
    link.insertAdjacentHTML('beforeend',icon('external'));
    link.href=url;link.target='_blank';link.rel='noopener';
    link.setAttribute('aria-label','Open '+title+' course');
    card.append(link);grid.append(card);
  }
  box.append(grid);host.replaceChildren(box);
}
export function activityLink(host){
  const line=element('div',null,'panel exam-top activity-link');
  line.append(element('strong','K–6, Selective, OC and NAPLAN'),go('all','View learning records →'));
  host.prepend(line);
}
export async function showLearning(host,context,initial){
  const {current,request}=context;
  host.innerHTML=`<section class="panel records learning-records">
    <form class="filters">
      <label>Student, subject or topic<input id="learningSearch" type="search" maxlength="100" autocomplete="off" placeholder="Search saved work"></label>
      <label>Course<select id="learningCourse"></select></label>
      <label>Activity<select id="learningMode"><option value="">All activities</option></select></label>
      <button class="primary">Search</button><button type="button" class="outline" id="learningReset">Reset</button>
    </form>
    <div class="learning-note"></div>
    <table class="record-table" aria-label="Saved learning records"><thead><tr></tr></thead><tbody></tbody></table>
    <footer class="pager"><span role="status"></span><div><button class="outline" id="learningPrev">Previous</button>
      <button class="outline" id="learningNext">Next</button></div></footer>
  </section>`;
  const find=s=>host.querySelector(s),course=find('#learningCourse'),mode=find('#learningMode');
  const search=find('input'),status=find('[role=status]'),body=find('tbody'),note=find('.learning-note');
  const prev=find('#learningPrev'),next=find('#learningNext');
  const headers=['Student','Course','Activity','Status','Answered','Score','Saved (Sydney)'];
  for(const title of headers){const th=element('th',title);th.scope='col';find('thead tr').append(th);}
  for(const [id,name] of courses)course.add(new Option(name,id));
  course.value=courses.has(initial)?initial:'all';
  function display(row){
    const tr=element('tr');
    const score=row.score==null?'—':row.score+(row.total!=null?'/'+row.total:'');
    const progress=row.answered==null?'—':row.answered+'/'+row.total;
    const state=row.finished?'Completed':row.mode.includes('writing')||row.mode==='Writing'?'Draft':'In progress';
    const values=[row.student,courses.get(row.course)||row.course,row.subject,state,progress,score,row.saved?stamp.format(new Date(row.saved)):'—'];
    values.forEach((value,i)=>{
      const td=element('td');td.dataset.label=headers[i];
      const group=element('div',value||'—',i===3?'badge'+(row.finished?' good':''):'');
      if(i===0&&row.school_year)group.append(element('small',courses.get(row.school_year)||row.school_year));
      if(i===2)group.append(element('small',[row.mode,row.detail].filter(v=>v!=null&&v!=='').join(' · ')));
      td.append(group);tr.append(td);
    });
    return tr;
  }
  let version=0,offset=0,timer;
  async function load(start=0){
    clearTimeout(timer);
    const v=++version;
    if(!current())return;
    prev.disabled=next.disabled=true;body.replaceChildren();
    status.textContent='Loading learning records…';note.textContent='';
    const params={p_course:course.value,p_search:search.value.trim(),p_mode:mode.value,p_offset:start};
    try{
      const data=await request(params);
      if(!current()||version!==v)return;
      if(!Array.isArray(data?.rows)||!Number.isInteger(data.count)||!Array.isArray(data.modes))throw Error();
      offset=start;
      mode.replaceChildren(new Option('All activities',''));
      for(const key of new Set(['Practice','Test','Mock test','Full test','Advanced Challenge','Writing','Guided writing','Full writing','Writing Coach','Homework',...data.modes]))mode.add(new Option(key,key));
      mode.value=params.p_mode;
      const exam=exams.find(([code])=>code===course.value);
      if(exam){
        const link=element('a','Open '+exam[1]);
        link.insertAdjacentHTML('beforeend',icon('external'));
        link.href=exam[2];link.target='_blank';link.rel='noopener';note.append(link);
      }
      note.append(element('span','Saved progress only. A dash means the score or date was not recorded.'));
      body.replaceChildren(...data.rows.map(display));
      status.textContent=data.count?(start+1)+'–'+(start+data.rows.length)+' of '+data.count+' records':
        (params.p_search||params.p_mode?'No matching records.':'No saved records for this course yet.');
      prev.disabled=!start;next.disabled=start+data.rows.length>=data.count;
    }catch{
      if(current()&&version===v)status.textContent='Could not load learning records. Select Search to retry.';
    }
  }
  find('form').onsubmit=e=>{e.preventDefault();load();};
  course.onchange=()=>load();mode.onchange=()=>load();
  search.oninput=()=>{clearTimeout(timer);++version;prev.disabled=next.disabled=true;timer=setTimeout(()=>load(),300);};
  find('#learningReset').onclick=()=>{course.value='all';mode.value='';search.value='';load();};
  prev.onclick=()=>load(Math.max(0,offset-20));next.onclick=()=>load(offset+20);
  await load();
}
