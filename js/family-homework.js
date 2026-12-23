import {homeworkTiming,watchDeadlines} from './homework-deadlines.js?v=1';
import {draftKey,completeAnswers,savedResult,validReview} from './homework-session-model.js';
import {renderHomeworkReview, sampleHomeworkReview} from './homework-review.js?v=nav2';
import {supabase, requireUser, getProfile, friendlyError} from './supabase-client.js?v=profile-setup-fix';
const host=document.getElementById('homeworkApp');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
import {openChoices} from './homework-choices.js?v=1';
let writingStore,choiceStore,draftNotice;
function showDraft(text,retry,blocked=false){
  draftNotice={text,retry,blocked};
  const out=document.getElementById('homeworkDraft');
  if(!out||locked)return;
  out.textContent=text;
  if(blocked)host.querySelectorAll('button,input').forEach(node=>node.disabled=true);
  if(retry){
    const button=document.createElement('button');
    button.type='button';
    button.className='secondary-button';
    button.textContent=blocked?'Reload':'Retry';
    button.onclick=retry;
    out.append(' ',button);
  }
}
let stopDeadline;
function syncDeadline(){
  if(locked || !work)return;
  const timing=homeworkTiming(work);
  const heading=host.querySelector('h1');
  if(!heading)return;
  let note=host.querySelector('.homework-timing');
  if(!note){
    note=document.createElement('p');
    note.className='homework-timing';
    heading.after(note);
  }
  note.textContent=timing.text;
  if(work.submitted_at)stopDeadline?.();
  if(!timing.closed || busy)return;
  host.querySelectorAll('button,input').forEach(el=>el.disabled=true);
  const field=host.querySelector('textarea');
  if(field)field.readOnly=true;
  status('The deadline has passed. This assignment is closed.');
}
let classLabel='';
async function loadClassLabel(item){
  if(!item.parent_id && !item.teacher_id)return;
  // Read only the authorised assignment and class. Labels never control access.
  const [group,activity]=await Promise.all([
    item.class_id && item.teacher_id
      ? supabase.from('classes').select('name').eq('id',item.class_id).eq('teacher_id',item.teacher_id).maybeSingle()
      : null,
    supabase.rpc('get_homework_activity').select('sender_name').eq('id',item.id).maybeSingle()
  ]);
  if(locked)return;
  const sender=activity.data?.sender_name;
  classLabel=item.parent_id
    ? (sender ? 'From '+sender : 'Family homework')
    : [sender,group?.data?.name].filter(Boolean).join(' · ');
}
function showClassLabel(){
  syncDeadline();
  const heading=host.querySelector('h1');
  if(!heading||!classLabel||locked)return;
  const label=document.createElement('p');
  label.className='homework-class';
  label.textContent=classLabel;
  heading.after(label);
}
let work, answers=[],index=0,busy=false,ownerId=null,locked=false;
function lockHomework(){
 stopDeadline?.();
 locked=true;choiceStore?.close();answers=[];if(work&&ownerId){try{sessionStorage.removeItem(draftKey(ownerId,work.id));}catch{}}
 work=null;host.textContent='Your homework access could not be confirmed. Return to the dashboard and sign in again.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Back to dashboard';host.append(link);
}
async function verifyOwner(){
 const {data,error}=await supabase.auth.getUser();
 if(locked||error||data?.user?.id!==ownerId){lockHomework();throw new Error('Homework session changed.');}
 const role=await supabase.rpc('current_role');
 if(locked||role.error||role.data!=='student'){lockHomework();throw new Error('Student access unavailable.');}
}
async function readWork(id){
 await verifyOwner();
 const {data,error}=await supabase.from('family_homework').select('*').eq('id',id).eq('student_id',ownerId).maybeSingle();
 if(error)throw error;if(!data){lockHomework();throw new Error('Homework no longer available.');}
 if(locked)throw new Error('Homework session changed.');
 return data;
}
const status=text=>{const out=document.getElementById('homeworkStatus');if(out)out.textContent=text;};
function saveDraft(){choiceStore?.queue(answers,index)}
function submissionSaved(item){
  if(item?.subject!=='Writing')return savedResult(item);
  return !!item.submitted_at && item.score==null && typeof item.answers?.[0]==='string' && !!item.answers[0].trim();
}
const writingKey = 'draft-0';
function saveWritingDraft(urgent) {
  if (!writingStore || locked || work.submitted_at) return;
  writingStore.queue(writingKey, {activity:0,topic:work.title,body:answers[0],
    elapsed_ms:0,deadline_ms:null,finished_ms:null},urgent);
}
function displayWritingStatus() {
  const out = document.getElementById('writingDraft');
  if (!out || locked || !writingStore) return;
  out.textContent = writingStore.status(writingKey) || 'Your draft saves privately. Submit when you are ready to share it.';
  if (writingStore.confirmed(writingKey) && !writingStore.conflicts.has('tab')) {
    try {sessionStorage.removeItem(draftKey(ownerId,work.id));} catch {}
  }
}
async function openHomeworkDraft() {
  const {openWritingStore} = await import('./english-writing-store.js?v=sync1');
  writingStore = await openWritingStore('homework-'+work.id);
  if (!writingStore) return;
  if (writingStore.owner !== ownerId || !writingStore.guard()) throw Error('Sign in again to open your homework.');
  const saved = writingStore.work.get(writingKey);
  if (saved) {
    if (answers[0] && answers[0] !== saved.body) writingStore.conflicts.set('tab',{body:answers[0]});
    answers = [saved.body];
  } else if (answers[0]?.trim()) saveWritingDraft(true);
  window.addEventListener('writing-sync',displayWritingStatus);
}
function renderWriting(){
  const done=!!work.submitted_at;
  const reader=work.teacher_id?'Your teacher and your linked parent or guardian':'The parent or guardian who assigned this task';
  const kind={narrative:'Narrative',persuasive:'Persuasive',informative:'Informative'}[work.topic_ids[0]];
  host.innerHTML=`<span class="homework-section-tag">${done?'Writing submitted':esc(kind||(work.teacher_id?'Class':'Family'))+' writing'}</span>
    <h1>${esc(work.title)}</h1>

    <div class="homework-passage">${esc(work.questions[0].text)}</div>
    ${work.instructions?`<p class="homework-notice writing-copy">${esc(work.instructions)}</p>`:''}
    ${done?`<h2>Your writing</h2><div class="writing-copy" id="submittedWriting">${esc(work.answers[0])}</div>
      <p>${reader} can now read your writing.</p>
      <a class="primary-button" href="dashboard.html">Back to dashboard</a>`:`
      <label for="writingResponse"><strong>Your writing</strong></label>
      <p id="writingHelp">${reader} will see what you submit. Leave out private details.</p>
      <textarea id="writingResponse" aria-describedby="writingHelp" maxlength="20000" rows="12" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="Start writing here…"></textarea>
      <p id="writingCount"></p>
      <p class="panel-subtitle" id="writingDraft" role="status">Account saving unavailable. This draft stays in this tab.</p>
      ${writingStore?'<button type="button" id="saveHomeworkDraft" class="secondary-button">Save draft</button>':''}
      <button id="homeworkSubmit" type="button" class="primary-button">Submit writing</button>
      <p id="homeworkStatus" role="status"></p>`}`;
  showClassLabel();
  if(done){
    writingStore?.discard(writingKey);
    try{sessionStorage.removeItem(draftKey(ownerId,work.id));}catch{}
    return;
  }
  const field=document.getElementById('writingResponse');
  field.value=answers[0]||'';
  const count=()=>{
    const words=(field.value.match(/\S+/g)||[]).length;
    document.getElementById('writingCount').textContent=words+' word'+(words===1?'':'s')+' · '+field.value.length+' / 20,000 characters';
  };
  count();
  if (writingStore) {
    displayWritingStatus();
    document.getElementById('saveHomeworkDraft').onclick=()=>saveWritingDraft(true);
    for (const row of writingStore.conflicts.values()) {
      const details=document.createElement('details');
      const summary=document.createElement('summary');
      summary.textContent='Compare an unsaved copy from this device';
      const text=document.createElement('textarea');
      text.readOnly=true;
      text.value=row.body;
      details.append(summary,text);
      field.before(details);
    }
  }
  field.oninput=()=>{
    answers=[field.value];
    count();
    if (writingStore) return saveWritingDraft(false);
    try{sessionStorage.setItem(draftKey(ownerId,work.id),JSON.stringify(answers));}
    catch{document.getElementById('writingDraft').textContent='Draft storage unavailable. Keep this page open until you submit.';}
  };
  document.getElementById('homeworkSubmit').onclick=()=>{
    if(!field.value.trim()){status('Write your response before submitting.');field.focus();return;}
    if(window.confirm('Submit your writing? You cannot edit it after submitting.'))submit();
  };
}
async function result() {
  if(locked||!submissionSaved(work))return;
  if(work.subject==='Writing')return renderWriting();
  choiceStore?.close();
  const submitted=work;
  host.innerHTML=`<p>HOMEWORK COMPLETE</p><h1>${esc(work.title)}</h1><p class="homework-score">${work.score} / ${work.questions.length}</p><p>Your result is saved. Loading your question review…</p><p id="homeworkReviewStatus" role="status"></p><button type="button" id="retryHomeworkReview" class="secondary-button" hidden>Load question review</button><a class="primary-button" href="dashboard.html">Back to dashboard</a>`;
  syncDeadline();
  try {
    await verifyOwner();
    const {data,error}=await supabase.rpc('review_family_homework',{homework_input:submitted.id});
    await verifyOwner();
    if(error)throw error;
    if(!validReview(submitted,data))throw new Error('Question review could not load.');
    if(!locked){renderHomeworkReview(host,submitted,data);showClassLabel();}
  } catch(error) {
    if(locked)return;
    const missing=error.code==='PGRST202'||/review_family_homework.*(not|find|exist)/i.test(error.message||'');
    document.getElementById('homeworkReviewStatus').textContent=missing?'Your score is saved. Question review needs the homework-question-review SQL setup from the site owner.':'Your score is saved, but the question review could not load. Please try again.';
    const retry=document.getElementById('retryHomeworkReview');retry.hidden=false;retry.onclick=result;
  }
}
function render(focus=false) {
  if(work.submitted_at)return result();
  if(work.subject==='Writing')return renderWriting();
  const q=work.questions[index],answered=answers.filter(Number.isInteger).length;
  host.innerHTML=`<p>${work.teacher_id?'TEACHER HOMEWORK':'FAMILY HOMEWORK'} · ${esc(work.subject)} · ${work.year_level==='K'?'Kindergarten':'Year '+esc(work.year_level)} · ${['OC','Selective'].includes(work.subject)?'Original exam-style practice':(work.topic_ids.length>1?'Mixed topics':'Topic homework')}</p><h1>${esc(work.title)}</h1>${work.instructions?`<p class="homework-notice">${esc(work.instructions)}</p>`:''}<div class="homework-progress"><span>Question ${index+1} of ${work.questions.length} · ${answered} answered</span></div>${q.passage?`<p class="homework-passage">${esc(q.passage)}</p>`:''}${['OC','Selective'].includes(work.subject)?`<p class="homework-section-tag">${esc(({reading:'Reading',maths:'Mathematical reasoning',thinking:'Thinking skills'})[q.topic]||q.topic)}</p>`:''}<h2 class="homework-question" tabindex="-1">${esc(q.text)}</h2><fieldset style="border:0;padding:0;margin:0"><legend class="panel-subtitle">Choose one answer</legend><div class="homework-answers">${q.choices.map((choice,i)=>`<label class="homework-answer"><input type="radio" name="answer" value="${i}" ${answers[index]===i?'checked':''}><span>${esc(choice)}</span></label>`).join('')}</div></fieldset><div class="homework-actions">${q.hint?'<button type="button" class="secondary-button" id="homeworkHint">Show hint</button>':''}<button class="secondary-button" id="homeworkPrevious" type="button" ${index===0?'disabled':''}>Previous</button><button class="primary-button" id="homeworkNext" type="button" ${index===work.questions.length-1?'disabled':''}>Next question</button></div><p id="homeworkHintText" class="homework-hint" hidden>${esc(q.hint)}</p><nav class="homework-nav" aria-label="Homework questions">${work.questions.map((_,i)=>`<button type="button" data-question="${i}" class="${Number.isInteger(answers[i])?'answered':''}" aria-current="${index===i}" aria-label="Question ${i+1}${Number.isInteger(answers[i])?', answered':''}">${i+1}</button>`).join('')}</nav><button type="button" class="primary-button" id="homeworkSubmit">Submit homework</button><p id="homeworkStatus" role="status"></p><p class="panel-subtitle" role="status" id="homeworkDraft"></p>`;
  showClassLabel();
  host.querySelectorAll('[name="answer"]').forEach(input=>input.onchange=()=>{
    answers[index]=Number(input.value);saveDraft();
    const nav=host.querySelector(`[data-question="${index}"]`);nav.classList.add('answered');nav.setAttribute('aria-label','Question '+(index+1)+', answered');
    host.querySelector('.homework-progress span').textContent=`Question ${index+1} of ${work.questions.length} · ${answers.filter(Number.isInteger).length} answered`;
  });
  host.querySelectorAll('[data-question]').forEach(button=>button.onclick=()=>{index=Number(button.dataset.question);render(true);});
  document.getElementById('homeworkPrevious').onclick=()=>{index--;render(true);};
  document.getElementById('homeworkNext').onclick=()=>{index++;render(true);};
  const hint=document.getElementById('homeworkHint');if(hint)hint.onclick=()=>{const text=document.getElementById('homeworkHintText');text.hidden=!text.hidden;hint.textContent=text.hidden?'Show hint':'Hide hint';};
  document.getElementById('homeworkSubmit').onclick=submit;
  if(focus)saveDraft();
  if(draftNotice)showDraft(draftNotice.text,draftNotice.retry,draftNotice.blocked);
  if(focus)host.querySelector('.homework-question').focus();
}
async function submit() {
  if(busy||locked)return;
  if(homeworkTiming(work).closed){syncDeadline();return;}
  if(work.subject==='Writing' ? !answers[0]?.trim() : !completeAnswers(work.questions,answers))return status('Answer all questions before submitting. Use the numbered buttons to find unanswered questions.');
  busy=true;host.querySelectorAll('button,input,textarea').forEach(n=>n.disabled=true);status('Saving your result…');
  const id=work.id;
  try{
    await verifyOwner();
    if(work.subject==='Writing'){
      const {error}=await supabase.rpc('submit_family_homework',{homework_input:id,answers_input:[...answers]});
      if(error)throw error;
    }else await choiceStore.submit(answers.slice());
    work=await readWork(id);
    if(!submissionSaved(work))throw new Error('Saved result could not be confirmed.');
    try{localStorage.setItem('acorn-assignment-updated',String(Date.now()));sessionStorage.removeItem(draftKey(ownerId,id));}catch{}
    await result();
  }catch(error){
    if(locked)return;
    // Recover from a lost response without submitting a second time automatically.
    try{
      const saved=await readWork(id);
      if(submissionSaved(saved)){work=saved;try{sessionStorage.removeItem(draftKey(ownerId,id));localStorage.setItem('acorn-assignment-updated',String(Date.now()));}catch{}await result();return;}
    }catch{if(locked)return;}
    render();status('Submission could not be confirmed. Refresh or check your dashboard before retrying. '+friendlyError(error));
  }
  finally{busy=false;syncDeadline();}
}
async function init(){
  if(new URLSearchParams(location.search).get('preview')==='review'){renderHomeworkReview(host,{title:'Addition & subtraction · Assignment review'},sampleHomeworkReview(),{preview:true});return;}
  if(!supabase)throw new Error('The account service is not configured.');
  const user=await requireUser();if(!user)return;
  ownerId=user.id;
  const profile=await getProfile(user.id);
  if(profile.role!=='student'||profile.status!=='active')throw new Error('Sign in with the student account assigned this homework.');
  const id=new URLSearchParams(location.search).get('id');
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id||''))throw new Error('Open your homework from the dashboard.');
  work=await readWork(id);
  await loadClassLabel(work);
  if(locked)return;
  const writing=work.subject==='Writing';
  if(writing){
    if(work.questions?.length!==1||work.questions[0]?.type!=='writing'||!work.questions[0].text)throw new Error('Writing prompt unavailable.');
  }else if(!Array.isArray(work.questions)||!work.questions.length||work.questions.some(q=>!Array.isArray(q.choices)||!q.choices.length))throw new Error('Homework questions could not load.');
  if(work.submitted_at&&!submissionSaved(work))throw new Error('Saved result could not be verified.');
  if(homeworkTiming(work).closed){
    host.innerHTML='<h1>'+esc(work.title)+'</h1><p>The due date has passed and this homework is closed.</p><a href="dashboard.html">Back to dashboard</a>';
    showClassLabel();
    return;
  }
  answers=Array(work.questions.length).fill(null);
  try{
    const draft=JSON.parse(sessionStorage.getItem(draftKey(ownerId,work.id)));
    if(writing)answers=[typeof draft?.[0]==='string'?draft[0]:''];

  }catch{}
  if (writing && !work.submitted_at) await openHomeworkDraft();
  if (!writing && !work.submitted_at) {
    choiceStore=await openChoices(supabase,ownerId,work,showDraft);
    if(choiceStore){
      answers=choiceStore.choices;
      index=choiceStore.position;
    }else{
      work=await readWork(id);
      if(!submissionSaved(work))throw Error('Reload to check this homework.');
    }
  }
  supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==ownerId))lockHomework();});
  window.addEventListener('focus',async()=>{if(locked||busy)return;try{const latest=await readWork(id);if(locked)return;if(latest.submitted_at){work=latest;await result();}}catch{lockHomework();}});
  stopDeadline=watchDeadlines([work],syncDeadline);
  render();
}
init().catch(error=>{host.replaceChildren();const title=document.createElement('h1');title.textContent='Homework unavailable';const text=document.createElement('p');text.textContent=friendlyError(error);host.append(title,text);});
