// Explore only. Never read a student's responses or the Practice and Test items.
import {models} from './maths-live-models.js?v=lab1';
import {extensions,mainSkills,examSkills,workshopSkills} from './maths-skill-map.js?v=lab1';
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const split=s=>s.split(' ');
const button=(s,cls='')=>`<button type="button" class="${cls}">${esc(s)}</button>`;
const options=names=>names.map((s,i)=>`<option value="${i}">${i+1}. ${esc(s)}</option>`).join('');
function stylesheet(){
 if(document.getElementById('maths-skills-sheet'))return;
 const link=document.createElement('link');
 link.id='maths-skills-sheet';
 link.rel='stylesheet';
 link.href='css/maths-skills.css?v=lab1';
 document.head.append(link);
}

function drawModel(host,id,start){
 const m=models[id];
 host.innerHTML=`<div class="ms-rule"><h3>${esc(m.title)}</h3><p>${esc(m.rule)}</p></div>
 <div class="ms-grid">
  <div class="ms-visual">
   <div class="ms-art"></div>
   <label><span>${esc(m.control)} <output></output></span>
   <input type="range" aria-label="${esc(m.control)}" min="${m.min}" max="${m.max}" value="${start??m.start}"></label>
   <div class="ms-controls">${button('−','ms-down')}${button('Reset','ms-reset')}${button('+','ms-up')}</div>
  </div>
  <div class="ms-solution" aria-live="polite">
   <strong>Worked example</strong><p></p><ol></ol>
   ${button('Try a different value','ms-check')}
  </div>
 </div>`;
 const get=q=>host.querySelector(q);
 const input=get('input'),less=get('.ms-down'),more=get('.ms-up');
 less.setAttribute('aria-label','Decrease '+m.control);
 more.setAttribute('aria-label','Increase '+m.control);
 let challenge=false;
 function refresh(){
  const n=Number(input.value),[prompt,art,first,last]=m.draw(n);
  less.disabled=n===m.min;more.disabled=n===m.max;
  get('output').textContent=n;
  get('.ms-art').innerHTML=`<svg role="img" aria-label="${esc(m.title+', '+m.control+' '+n)}" viewBox="0 0 360 190">${art}</svg>`;
  get('.ms-solution strong').textContent=challenge?'Try it yourself':'Worked example';
  get('.ms-solution p').textContent=prompt;
  get('ol').hidden=challenge;
  get('ol').innerHTML=challenge?'':`<li>${esc(first)}</li><li>${esc(last)}</li>`;
  get('.ms-check').textContent=challenge?'Show the working':'Try a different value';
 }
 input.oninput=refresh;
 less.onclick=()=>{input.stepDown();refresh()};
 more.onclick=()=>{input.stepUp();refresh()};
 get('.ms-reset').onclick=()=>{challenge=false;input.value=start??m.start;refresh()};
 get('.ms-check').onclick=()=>{
  challenge=!challenge;
  if(challenge){
   const size=m.max-m.min+1;
   input.value=m.min+(Number(input.value)-m.min+Math.max(1,Math.floor(size*.4)))%size;
  }
  refresh();
 };
 refresh();
}

// Only the first, explicitly worked item of each group is supplied by the lesson player.
// Use its authored diagrams and steps, including the separate Year 2 and 4 extensions.
function drawWorked(host,q){
 const frames=q.frames||[];
 host.innerHTML=`<div class="ms-rule"><h3>${esc(q.title)}</h3></div>
 <div class="ms-grid ms-original">
  <div class="ms-visual"><div class="ms-picture mm-figure"></div></div>
  <div class="ms-solution">
   <strong>Worked example</strong>
   <div class="ms-problem">${q.story||''} ${q.prompt}</div>
   <div class="ms-steps">${button('Start')}${q.steps.map((_,i)=>button('Step '+(i+1))).join('')}</div>
   <div class="ms-explain" aria-live="polite"></div>
  </div>
 </div>`;
 const buttons=[...host.querySelectorAll('.ms-steps button')];
 function show(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  const pic=host.querySelector('.ms-picture');
  pic.innerHTML=frames[i]||(i?q.solved:q.visual);
  const box=host.querySelector('.ms-explain');
  box.innerHTML=i?`<p>${q.steps[i-1].label}</p><b>${q.steps[i-1].sum??''}</b>`:'Look at the diagram. What do you know already?';
  if(i===q.steps.length){
   const result=document.createElement('p');
   result.textContent='Answer  '+q.answer;
   box.append(result);
  }
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));
 show(1);
}

function drawExtension(host,fields){
 const [title,rule,question,first,second,tryIt,why]=fields.map(esc);
 host.innerHTML=`<div class="ms-rule"><h3>${title}</h3><p>${rule}</p></div>
  <div class="ms-solution"><strong>Worked example</strong><p>${question}</p>
  <ol><li>${first}</li><li>${second}</li></ol>
  <strong>Try it yourself</strong><p>${tryIt}</p>
  <details><summary>Check your reasoning</summary><p>${why}</p></details></div>`;
}
function mount(slot,ids,examples=[],notes=[],start){
 if(!ids.length||slot.querySelector('.ms-lab'))return;
 stylesheet();
 const tabs=ids.map(id=>models[id].title);
 const groups=[['Interactive diagrams',tabs],['Worked examples',examples.map(q=>q.title)],['More methods',notes.map(q=>q[0])]].filter(g=>g[1].length);
 const section=document.createElement('section');
 section.className='ms-lab';
 section.dataset.fractionDisplay='off';
 section.setAttribute('aria-label','Skills for Practice and Test');
 section.innerHTML=`<div class="ms-top"><strong>Skills for Practice and Test</strong><span></span></div>
 <div class="ms-tabs">${groups.map(([name,names])=>button(name+' ('+names.length+')')).join('')}</div>
 <div class="ms-pick"><select aria-label="Choose a maths skill"></select></div>
 <div class="ms-buttons" role="group" aria-label="Interactive diagrams"></div>
 <div class="ms-current"></div>
 <div class="ms-footer">${button('← Previous')}${button('Next →')}</div>`;
 const [back,next]=section.querySelectorAll('.ms-footer button');
 const modes=[...section.querySelectorAll('.ms-tabs button')];
 const nav=section.querySelector('.ms-buttons'),pick=section.querySelector('select'),page=section.querySelector('.ms-current');
 const positions=groups.map(()=>0);
 let mode=0;
 function show(i){
  const [kind,names]=groups[mode];
  positions[mode]=i;
  section.querySelector('.ms-top span').textContent=(i+1)+' of '+names.length;
  [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  pick.selectedIndex=i;
  if(mode===0)drawModel(page,ids[i],i===0?start:undefined);
  else if(kind==='Worked examples')drawWorked(page,examples[i]);
  else drawExtension(page,notes[i]);
  back.disabled=i===0;next.disabled=i===names.length-1;
  back.onclick=()=>show(i-1);next.onclick=()=>show(i+1);
  section.querySelector('.ms-footer').hidden=names.length===1;
 }
 function switchGroup(j){
  mode=j;
  const names=groups[j][1];
  modes.forEach((b,k)=>b.setAttribute('aria-pressed',j===k));
  section.classList.toggle('ms-menu',j!==0||names.length>8);
  section.classList.toggle('ms-one',names.length===1);
  pick.innerHTML=options(names);
  nav.innerHTML=j===0?names.map(s=>button(s)).join(''):'';
  [...nav.children].forEach((b,i)=>b.onclick=()=>show(i));
  show(positions[j]);
 }
 section.querySelector('.ms-tabs').hidden=groups.length===1;
 pick.onchange=()=>show(pick.selectedIndex);
 modes.forEach((b,i)=>b.onclick=()=>switchGroup(i));
 switchGroup(0);
 slot.append(section);
}
export function mountYear(slot,year,row,picture,examples){
 const start=picture&&picture<=21?(picture===11?0:picture>11?picture-1:picture):undefined;
 mount(slot,mainSkills(year,row,picture),examples,[],start);
}
export function mountWorkshop(slot,year,skill){
 mount(slot,workshopSkills(year,skill));
}
export async function mountExam({course,topic,methods,panel,escapeText}){
 if(course==='oc'&&topic==='angles'){
  const {mountGuide}=await import('./selective-maths-guide.js?v=skills2');
  mountGuide({topic,panel,esc:escapeText});
  return;
 }
 let notes=[];
 if(course==='oc'&&extensions[topic]){
  const {lessons}=await import('./selective-maths-lessons.js?v=skills2');
  notes=[...new Set(split(extensions[topic]))].map(k=>lessons[k]);
 }
 const slot=document.createElement('div');
 mount(slot,examSkills(course,topic,methods),[],notes);
 const lead=panel.querySelector('.xp-lead');
 if(lead)lead.after(slot);else panel.prepend(slot);
}
