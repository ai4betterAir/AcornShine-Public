import {deadlineTime,watchDeadlines} from './homework-deadlines.js?v=1';
import {assignmentGroup} from './teacher-dashboard-model.js?v=scope2';
import {sameChildScope} from './parent-dashboard-model.js';
import {loadAssignmentActivity, renderAssignmentBoard} from './assignment-board.js?v=practice-16434bfe19';
import {ensureTeacherGroups} from './teacher-groups-api.js';
import {supabase, getProfile, friendlyError} from './supabase-client.js?v=profile-setup-fix';
import {examProgrammes, getExamHomeworkBank, makeExamHomework} from './exam-homework-bank.js?v=practice-16434bfe19';
import {subjects, getHomeworkBank, makeHomework} from './homework-bank.js?v=practice-16434bfe19';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let profile, children = [], classList = [], classMembers = [], bank, bankVersion = 0, busy = false, publishUnconfirmed=false;
const assignmentPreview = new URLSearchParams(location.search).has('homework-preview');
const isExam = () => ['OC','Selective'].includes($('homeworkProgramme')?.value);
const isTeacher = () => profile?.role === 'teacher';
const target = () => isTeacher() ? classList.find(c => c.id === $('homeworkClass')?.value) : children.find(c => c.id === $('homeworkChild')?.value);
let homeworkOpener, focusedLearner='all';
function renderClassRecipients() {
  const ids = new Set(classMembers.filter(m => m.class_id === $('homeworkClass').value).map(m => m.student_id));
  const students = children.filter(c => ids.has(c.id));
  if(!$('homeworkClass').value){
    $('homeworkStudents').textContent='Choose a class to see its students.';
    return;
  }
  $('homeworkStudents').innerHTML = students.length ? students.map(c => `<label class="homework-topic"><input type="checkbox" name="homeworkStudent" value="${c.id}" ${focusedLearner==='all'||focusedLearner===c.id?'checked':''}><span>${esc(c.full_name)}</span></label>`).join('') : '<p>No active students enrolled in this class yet.</p>';
}
const $ = id => document.getElementById(id);
const yearLabel = year => year === 'K' ? 'Kindergarten' : 'Year ' + year;
function dueValue() { const date = new Date(Date.now() + 7*864e5); date.setMinutes(date.getMinutes()-date.getTimezoneOffset()); return date.toISOString().slice(0,16); }
function resetAfterSuccess() {
  const form=$('familyHomeworkForm');
  $('homeworkReceipt').hidden=true;
  $('familyHomeworkModal').querySelector('.homework-builder-intro').hidden=false;
  form.hidden=false;
  form.reset();
  delete $('writingFields').dataset.context;
  delete $('homeworkSubject').dataset.previous;
  delete $('homeworkTitle').dataset.suggestion;
  $('homeworkDue').value=dueValue();
  $('homeworkMessage').textContent='';
  $('homeworkMessage').classList.remove('success');
  bank=null;
  ++bankVersion;
}
function anotherAssignment() {
  if(boardLocked || busy || publishUnconfirmed || $('homeworkReceipt').hidden)return;
  // Keep the chosen recipient, including any teacher-selected subset.
  const recipient=target()?.id;
  const selected=new Set([...document.querySelectorAll('[name="homeworkStudent"]:checked')].map(n=>n.value));
  resetAfterSuccess();
  $(isTeacher()?'homeworkClass':'homeworkChild').value=recipient || '';
  if(isTeacher()){
    renderClassRecipients();
    document.querySelectorAll('[name="homeworkStudent"]').forEach(n=>n.checked=selected.has(n.value));
  }
  updateProgrammes();
  updateTopics();
  $('homeworkTitle').focus();
}
const uncertainMessage='Publication could not be confirmed. Check your assignment board and reload before creating another assignment.';
function openForm(opener) {
  if (boardLocked || busy) return;
  if(!$('homeworkReceipt').hidden)resetAfterSuccess();
  homeworkOpener=opener;
  $('familyHomeworkModal').hidden = false;
  $('closeFamilyHomework').focus();
  $('homeworkMessage').textContent = publishUnconfirmed ? uncertainMessage : '';
  if (isTeacher() ? !classList.length : !children.length) { $('homeworkMessage').textContent = isTeacher() ? 'Create a class and enrol students first.' : 'Link a child and have the connection approved first.'; return; }
  if (isTeacher()) {
    const group=$('teacherGroupScope')?.value || 'all';
    focusedLearner=$('teacherLearnerScope')?.value || 'all';
    const selected=assignmentGroup(group,focusedLearner,classMembers);
    $('homeworkClass').value=group==='all' && focusedLearner==='all' && classList.length===1 ? classList[0].id : selected;
    renderClassRecipients();
  } else {
    const child=$('parentChildScope')?.value || 'all';
    $('homeworkChild').value=child!=='all' ? child : (assignmentPreview || children.length===1 ? children[0].id : '');
  }
  updateProgrammes();
  updateTopics();
}
function updateProgrammes() {
  const select=$('homeworkProgramme'),previous=select.value;
  select.innerHTML='<option value="curriculum">School topics</option>'+examProgrammes(target()?.year_level).map(p=>`<option value="${p}">${p==='OC'?'OC preparation':'Selective preparation'}</option>`).join('');
  if([...select.options].some(o=>o.value===previous))select.value=previous;
}
function writingTopics(year) {
  const early=['K','1','2'].includes(year);
  const upper=['5','6'].includes(year);
  const prompts=early ? {
    narrative:[
      ['A tiny visitor','A tiny bird lands on your bag. Write a sentence or two about what happens next.'],
      ['The talking shoe','One of your shoes says hello. What does it want to do today?'],
      ['A little door','You see a little door in a tree. What is behind it?']
    ],
    persuasive:[
      ['Beach or park?','Which is more fun, the beach or the park? Write what you think and give a reason.'],
      ['A class pet','Pick a pet for the class. Why would it be a good choice?'],
      ['A game to try','Ask a friend to play your favourite game. Tell them why it is fun.']
    ],
    informative:[
      ['Animal facts','Choose an animal. Write what it looks like and what it eats.'],
      ['A rainy day','What do you wear when it rains? Explain how it keeps you dry.'],
      ['My lunchbox','What would you pack for a picnic? Name the foods and describe one.']
    ]
  } : upper ? {
    narrative:[
      ['The countdown','At sunrise, every clock in town starts counting backwards. Tell a story in which a difficult decision changes the ending.'],
      ['The last ferry','A passenger leaves a sealed package behind on the last ferry. Build suspense as the crew decides what to do.'],
      ['The missing chapter','A reader discovers that the last chapter of a book changes each night. Write a story in which the first clue matters at the end.']
    ],
    persuasive:[
      ['A screen-free day','Should every school have one day a week without screens? Write a letter to the principal with examples and address an opposing view.'],
      ['The vacant block','The council can build a skate park or plant a community garden. Write a speech that weighs up both options and argues for one.'],
      ['A new school rule','Should students help decide school rules? Write an opinion piece with an example, a counterargument and a clear recommendation.']
    ],
    informative:[
      ['Starting a club','Write a guide for a new student explaining how to start a lunchtime club. Use headings, a clear sequence and practical examples.'],
      ['Cooler playgrounds','Explain to a younger class how trees and shade can cool a playground. Include an example and suggest a way to compare temperatures.'],
      ['Checking a claim','Write a guide to checking a surprising fact online. Include how to identify the author, check the date and compare sources.']
    ]
  } : {
    narrative:[
      ['The hidden key','You find a key in a library book. Write a story with a problem, a surprising discovery and a solution.'],
      ['The moving map','The path on your map changes as you walk. Describe where it leads and how you find your way back.'],
      ['After the storm','A storm leaves something unusual in the playground. Tell how two friends solve the mystery.']
    ],
    persuasive:[
      ['A longer lunch','Should students have a longer lunch break? State your view and support it with two reasons and an example.'],
      ['Our next excursion','Choose a place for the next class excursion. Write a letter explaining what students would learn there.'],
      ['Read aloud','Should classes have a daily read-aloud time? Give two reasons and an example that supports your view.']
    ],
    informative:[
      ['From seed to plant','Explain how to grow a plant from seed. Describe each step and what the plant needs to stay healthy.'],
      ['How to play','Teach a new student a playground game. List the equipment, explain the rules and give an example of a turn.'],
      ['Life in a rock pool','Write a short fact file about a rock pool animal. Include what it eats, how it moves and how it stays safe.']
    ]
  };
  return [
    {id:'narrative',label:'Narrative',ideas:prompts.narrative},
    {id:'persuasive',label:'Persuasive',ideas:prompts.persuasive},
    {id:'informative',label:'Informative',ideas:prompts.informative},
    {id:'custom',label:'My own prompt',ideas:[]}
  ];
}
function schoolWriting() {
  return !isExam() && $('homeworkSubject').value==='Writing';
}
function writingSelected() {
  return schoolWriting() || (isExam() && $('homeworkMode').value==='topic' &&
    !!$('homeworkTopics').querySelector('input[value="writing"]:checked'));
}
function writingChoice(){
  return writingTopics(target()?.year_level).find(t=>t.id===$('writingType').value);
}
function suggestWritingTitle(value){
  const title=$('homeworkTitle');
  if(!title.value.trim() || title.value===title.dataset.suggestion){
    title.value=value;
    title.dataset.suggestion=value;
  }
}
function setWritingPrompt(){
  const choice=writingChoice();
  const idea=choice.ideas[$('writingIdea').selectedIndex];
  $('writingPrompt').value=idea?.[1]||'';
  suggestWritingTitle(idea?.[0]||'Writing task');
}
function setWritingType(){
  const {ideas}=writingChoice();
  $('writingIdea').replaceChildren(...ideas.map(([title],i)=>new Option(title,String(i))));
  $('writingIdea').closest('label').hidden=!ideas.length;
  setWritingPrompt();
}
function updateWritingFields() {
  const writing=writingSelected();
  $('chooseWriting').setAttribute('aria-pressed',String(writing));
  $('chooseQuestions').setAttribute('aria-pressed',String(!writing));
  $('writingFields').hidden=!writing||!target()?.year_level;
  $('writingPrompt').required=!$('writingFields').hidden;
  $('homeworkCount').closest('label').hidden=writing;
  $('homeworkBankNote').hidden=writing;
  $('homeworkPublish').textContent=assignmentPreview
    ? (writing?'Preview writing task':'Preview question set')
    : isTeacher() ? (writing?'Assign writing to selected students':'Assign to selected students')
    : (writing?'Assign writing':'Assign to child');
  if(!writing){suggestWritingTitle('');return;}
  if(!target()?.year_level)return;
  if($('writingFields').dataset.context!==target().id){
    $('writingFields').dataset.context=target().id;
    $('writingType').value='narrative';
    setWritingType();
  }else{
    const idea=writingChoice().ideas[$('writingIdea').selectedIndex];
    suggestWritingTitle(idea?.[0]||'Writing task');
  }
}
function chooseTask(writing){
  if(busy || boardLocked || publishUnconfirmed || writing===writingSelected())return;
  if(!isExam()){
    const subject=$('homeworkSubject');
    if(writing)subject.dataset.previous=subject.value;
    subject.value=writing?'Writing':subject.dataset.previous||subjects[0];
  }
  $('homeworkMode').value='topic';
  updateTopics(writing);
}
function updateAssignmentDesign() {
  const exam=isExam();
  $('homeworkSubject').closest('label').hidden=exam;
  const mode=$('homeworkMode'),previous=mode.value;
  mode.innerHTML=exam?'<option value="topic">One section</option><option value="mixed">Selected sections</option><option value="full">Full practice set</option>':'<option value="topic">One topic</option><option value="mixed">Mixed topics</option>';
  if([...mode.options].some(o=>o.value===previous))mode.value=previous;
  mode.closest('label').hidden=schoolWriting();
  $('homeworkTopics').closest('fieldset').hidden=schoolWriting();
  if(schoolWriting())mode.value='topic';
  const count=$('homeworkCount'),oldCount=count.value;
  count.innerHTML=exam&&mode.value==='full'?'<option value="30">30 questions · 10 per section</option>':'<option value="10">10 questions</option><option value="20">20 questions</option>';
  if([...count.options].some(o=>o.value===oldCount))count.value=oldCount;
  $('homeworkBankNote').textContent=exam?'Original Acorn & Shine exam-style questions, not official past papers. A full practice set covers reading, mathematical reasoning and thinking skills. Writing is a separate assignment.':'Mixed homework combines selected topics within this subject. Small question banks may repeat questions for revision.';
  if (!exam && $('homeworkSubject').value === 'General Knowledge') {
    $('homeworkBankNote').textContent = mode.value === 'mixed'
      ? 'Choose at least two topics. Each selected topic will appear in the homework.'
      : 'Choose one topic for 10 or 20 questions. Select Mixed topics to combine topics.';
  }
  $('homeworkTopicsLegend').textContent=exam?'Choose your sections':'Choose your topics';
  $('familyHomeworkModal').dataset.programme=exam?$('homeworkProgramme').value:'curriculum';
}
async function updateTopics(selectWriting=false) {
  updateAssignmentDesign();
  const version = ++bankVersion; bank = null;
  const child = target();
  $('homeworkTopics').textContent = 'Loading topics…'; $('homeworkPublish').disabled = true;
  if(!isExam() || !child?.year_level)updateWritingFields();
  $('homeworkYear').textContent = child ? (child.year_level ? yearLabel(child.year_level) : 'Set a school year first.') : (isTeacher() ? 'Choose a class' : 'Choose a child');
  if (!child?.year_level) { $('homeworkTopics').textContent = ''; return; }
  try {
    const loaded = schoolWriting() ? {topics:writingTopics(child.year_level)} : isExam() ? getExamHomeworkBank(child.year_level,$('homeworkProgramme').value) : await getHomeworkBank(child.year_level, $('homeworkSubject').value);
    if (version !== bankVersion) return;
    bank = loaded; const full=isExam()&&$('homeworkMode').value==='full',mixed = $('homeworkMode').value === 'mixed'||full;
    $('homeworkTopics').innerHTML = bank.topics.map((topic,index) => `<label class="homework-topic"><input type="${mixed?'checkbox':'radio'}" name="homeworkTopic" value="${esc(topic.id)}" ${full||index===0?'checked':''} ${full?'disabled':''}><span>${esc(topic.label)}${topic.note?`<small>${esc(topic.note)}</small>`:''}</span></label>`).join('');
    if(isExam()) {
      const topics=$('homeworkTopics');
      if(mixed){
        topics.insertAdjacentHTML('beforeend',`<button type="button" class="homework-topic writing-separate" id="separateWriting">Writing<small>Switch to a separate writing task</small></button>`);
        $('separateWriting').onclick=()=>{chooseTask(true);$('writingType').focus();};
      }else{
        topics.insertAdjacentHTML('beforeend',`<label class="homework-topic"><input type="radio" name="homeworkTopic" value="writing"><span>Writing<small>${$('homeworkProgramme').value==='OC'?'Extra writing practice':'Set a prompt and read the response'}</small></span></label>`);
        if(selectWriting===true)topics.querySelector('[value="writing"]').checked=true;
      }
      updateWritingFields();
    }
    $('homeworkPublish').disabled = !bank.topics.length || busy || publishUnconfirmed || boardLocked;
  } catch(error) { if (version===bankVersion) $('homeworkTopics').textContent=error.message; }
}
async function publish(event) {
  event.preventDefault(); if (busy || !bank || publishUnconfirmed || boardLocked || $('familyHomeworkForm').hidden) return;
  const out = $('homeworkMessage'); out.classList.remove('success'); out.textContent='';
  const child = target();
  const writing=writingSelected();
  const prompt=$('writingPrompt').value.trim();
  if(writing&&!prompt)return out.textContent='Enter a writing prompt.';
  const topicIds = writing ? [$('writingType').value] : [...document.querySelectorAll('[name="homeworkTopic"]:checked')].map(node=>node.value);
  const count = writing ? 1 : Number($('homeworkCount').value), due = new Date($('homeworkDue').value);
  if (!child?.year_level) return out.textContent='Choose a child or class with a school year set.';
  const students = isTeacher() ? [...document.querySelectorAll('[name="homeworkStudent"]:checked')].map(n=>n.value) : [];
  if (isTeacher() && !students.length) return out.textContent='Choose at least one enrolled student.';
  if (!topicIds.length || topicIds.length > count) return out.textContent='Choose 1 to '+count+' topics.';
  if ($('homeworkMode').value==='mixed' && topicIds.length<2) return out.textContent='Choose at least two topics for mixed homework.';
  if (!Number.isFinite(due.getTime()) || due<=new Date()) return out.textContent='Choose a future due date.';
  // Make it possible to check the actual recipients when switching classes.
  const names = isTeacher()
    ? students.map(id=>children.find(c=>c.id===id)?.full_name || 'Learner')
    : [];
  const recipients = isTeacher()
    ? child.name+' · '+students.length+' selected '+(students.length===1?'student':'students')
      +' ('+names.slice(0,4).join(', ')+(names.length>4?' and '+(names.length-4)+' more':'')+')'
    : child.full_name || 'this learner';
  if(!assignmentPreview&&!window.confirm('Assign '+(writing?'one writing task':count+' questions')+' to '+recipients+'? Due '+deadlineTime(due)+'. '+($('homeworkAllowLate').checked?'Late submissions allowed.':'No late submissions.')))return;
  busy=true; $('homeworkPublish').disabled=true; out.textContent='Preparing homework…';
  try {
    const subject=writing?'Writing':isExam()?$('homeworkProgramme').value:$('homeworkSubject').value;
    const questions=writing?[{text:prompt}]:isExam()?await makeExamHomework(bank,topicIds,count):await makeHomework(bank,topicIds,count);
    if(assignmentPreview){out.textContent=`Preview ready: ${writing?'1 writing task':questions.length+' questions'} · ${subject}. Nothing has been assigned.`;out.classList.add('success');return;}
    const auth=await supabase.auth.getUser();if(auth.error||auth.data?.user?.id!==boardUserId||boardLocked)throw new Error('Your account access changed. Reload the dashboard.');
    // A transport failure may follow a successful insert. Keep the form
    // locked until the response is known, or the user checks and reloads.
    publishUnconfirmed=true;
    const {data,error}=await supabase.rpc(isTeacher() ? 'create_teacher_homework' : 'create_family_homework', {
      ...(isTeacher() ? {class_input:child.id,students_input:students} : {child_input:child.id}), year_input:child.year_level, subject_input:subject,
      topics_input:topicIds, title_input:$('homeworkTitle').value.trim(), instructions_input:$('homeworkInstructions').value.trim(),
      due_input:due.toISOString(), allow_late_input:$('homeworkAllowLate').checked, questions_input:questions
    });
    if(error){
      publishUnconfirmed=!error.code || error.status===0 || /^PGRST00/.test(error.code);
      throw error;
    }
    if(isTeacher()?data!==students.length:typeof data!=='string'||!data)throw new Error('Publication response could not be confirmed.');
    publishUnconfirmed=false;
    if(boardLocked)return;
    out.textContent='';
    $('familyHomeworkForm').hidden=true;
    $('familyHomeworkModal').querySelector('.homework-builder-intro').hidden=true;
    $('homeworkReceiptText').textContent=isTeacher()
      ? 'Assigned to '+recipients+'.'
      : 'This homework is now on '+(child.full_name||'your child')+'’s dashboard.';
    $('homeworkReceipt').hidden=false;
    $('homeworkReceipt').closest('.modal-card').scrollTop=0;
    $('homeworkAnother').focus();
    refresh();
  } catch(error) {
    if (publishUnconfirmed) {
      out.textContent=uncertainMessage;
      out.tabIndex=-1;
      out.focus();
      return;
    }
    const unsupportedExam = isExam() && /supported subject|subject_check|questions_check|10 or 20/.test(error.message || '');
    out.textContent = unsupportedExam
      ? 'This exam set could not be assigned. No homework was sent. Please contact support with the year, section and question count.'
      : friendlyError(error);
  }
  finally { busy=false; $('homeworkPublish').disabled=!bank||!bank.topics.length||publishUnconfirmed||boardLocked||$('familyHomeworkForm').hidden; }
}
function setupModal() {
  const modal=document.createElement('div'); modal.id='familyHomeworkModal'; modal.className='modal'; modal.hidden=true;
  modal.innerHTML=`<section class="modal-card homework-assignment-card" role="dialog" aria-modal="true" aria-labelledby="familyHomeworkTitle"><div class="modal-heading"><h2 id="familyHomeworkTitle">Assign homework</h2><button class="modal-close" id="closeFamilyHomework" type="button" aria-label="Close homework form">×</button></div><div class="homework-builder-intro"><span class="homework-eyebrow">A LITTLE PRACTICE. A BIG STEP FORWARD.</span><p>Choose the right challenge, set a due date and follow their progress.</p></div><form id="familyHomeworkForm" class="dashboard-form"><label>Child<select id="homeworkChild" required><option value="">Choose a child</option>${children.map(c=>`<option value="${c.id}">${esc(c.full_name)}</option>`).join('')}</select></label><p class="notice">School year: <strong id="homeworkYear"></strong> · From the student’s profile.</p><label>Learning pathway<select id="homeworkProgramme"><option value="curriculum">School topics</option></select></label><label>Title<input id="homeworkTitle" required maxlength="120" placeholder="This week’s homework"></label><div class="form-row"><label>Subject<select id="homeworkSubject">${subjects.map(s=>`<option>${s}</option>`).join('')}</select></label><label>Homework type<select id="homeworkMode"><option value="topic">One topic</option><option value="mixed">Mixed topics</option></select></label></div><fieldset><legend id="homeworkTopicsLegend">Choose your topics</legend><div id="homeworkTopics" class="homework-topics"></div></fieldset><p id="homeworkBankNote" class="panel-subtitle">Mixed homework combines selected topics within this subject. Small question banks may repeat questions for revision.</p><div class="form-row"><label>Questions<select id="homeworkCount"><option value="10">10 questions</option><option value="20">20 questions</option></select></label><label>Due date and time (local)<input id="homeworkDue" type="datetime-local" value="${dueValue()}" required></label></div><label>Instructions<textarea id="homeworkInstructions" maxlength="1000" rows="3"></textarea></label><label class="checkbox-row"><input id="homeworkAllowLate" type="checkbox" checked><span>Allow completion after the due date</span></label><button id="homeworkPublish" class="primary-button" type="submit">Assign to child</button><p id="homeworkMessage" class="form-message" role="status" aria-live="polite"></p></form></section>`;
  modal.querySelector('.homework-assignment-card').insertAdjacentHTML('beforeend',`
    <div id="homeworkReceipt" hidden>
      <div class="homework-builder-intro" role="status">
        <strong>Homework assigned</strong>
        <p id="homeworkReceiptText"></p>
      </div>
      <div class="form-row">
        <button type="button" class="primary-button" id="homeworkAnother">Assign another</button>
        <button type="button" class="secondary-button" id="homeworkDone">Done</button>
      </div>
    </div>`);
  document.body.append(modal);
  $('homeworkSubject').add(new Option('Writing','Writing'));
  const intro=modal.querySelector('.homework-builder-intro');
  intro.classList.add('task-switch');
  intro.setAttribute('role','group');
  intro.setAttribute('aria-label','Choose homework');
  intro.innerHTML=`
    <button type="button" id="chooseQuestions" aria-pressed="true">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l2 2 4-5M12 6h9M3 14l2 2 4-5M12 14h9M12 20h9"/></svg>Questions
    </button>
    <button type="button" id="chooseWriting" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16 17 3a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4M13 21h8"/></svg>Writing
    </button>`;
  $('chooseWriting').onclick=()=>chooseTask(true);
  $('chooseQuestions').onclick=()=>chooseTask(false);
  $('homeworkBankNote').insertAdjacentHTML('beforebegin',`
    <fieldset id="writingFields" hidden>
      <legend>Writing task</legend>
      <label>Writing type<select id="writingType">${writingTopics('K').map(t=>`<option value="${t.id}">${t.label}</option>`).join('')}</select></label>
      <label>Choose a topic<select id="writingIdea"></select></label>
      <label>Writing prompt<textarea id="writingPrompt" maxlength="2000" rows="5" placeholder="What should the student write about?"></textarea></label>
      <p class="panel-subtitle">Edit the prompt or write your own. ${isTeacher()?'Each student submits their own response. You and their linked parent or guardian can read it.':'Read your child’s work using View submission.'} Writing is not automatically scored.</p>
    </fieldset>`);
  $('homeworkTopics').onchange=updateWritingFields;
  $('writingType').onchange=setWritingType;
  $('writingIdea').onchange=setWritingPrompt;
  $('homeworkTitle').oninput=()=>delete $('homeworkTitle').dataset.suggestion;
  if (isTeacher()) {
    $('familyHomeworkTitle').textContent='Assign class homework';
    $('homeworkChild').disabled=true; $('homeworkChild').closest('label').hidden=true;
    const classField=document.createElement('label');classField.innerHTML=`Class<select id="homeworkClass" required><option value="">Choose a class</option>${classList.map(c=>`<option value="${c.id}">${esc(c.name)} · ${yearLabel(c.year_level)}</option>`).join('')}</select>`;
    $('familyHomeworkForm').prepend(classField);
    const recipients=document.createElement('fieldset');recipients.innerHTML='<legend>Students · select everyone who should receive this work</legend><div id="homeworkStudents" class="homework-topics"></div>';
    classField.after(recipients);
    $('homeworkPublish').textContent='Assign to selected students';
    $('homeworkYear').parentElement.lastChild.textContent=' · From the selected class.';
    $('homeworkClass').onchange=()=>{renderClassRecipients();changeRecipient();};
  }
  const close=()=>{
    if(busy)return;
    modal.hidden=true;
    homeworkOpener?.focus();
  };
  $('closeFamilyHomework').onclick=close;
  $('homeworkAnother').onclick=anotherAssignment;
  $('homeworkDone').onclick=close;
  document.querySelectorAll('[data-family-homework-open],[data-assign-homework]').forEach(button=>{
    button.disabled=!isTeacher() && !children.length;
  });
  document.addEventListener('click',event=>{
    const opener=event.target.closest('[data-family-homework-open],[data-assign-homework]');
    if(opener && !opener.disabled && modal.hidden)openForm(opener);
  });
  modal.addEventListener('keydown',event=>{
    if(event.key==='Escape')close();
    if(event.key==='Tab'){const focusable=[...modal.querySelectorAll('button,input,select,textarea,a[href]')].filter(n=>!n.disabled&&!n.closest('[hidden]'));const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  $('homeworkChild').onchange=changeRecipient;
  function changeRecipient(){
    const writing=writingSelected();
    updateProgrammes();
    if(writing&&!isExam())$('homeworkSubject').value='Writing';
    updateTopics(writing);
  }
  $('homeworkProgramme').onchange=()=>{
    const writing=$('chooseWriting')?.getAttribute('aria-pressed')==='true';
    if(!isExam()){
      if(writing)$('homeworkSubject').value='Writing';
      else if($('homeworkSubject').value==='Writing')$('homeworkSubject').value=subjects[0];
    }
    updateTopics(writing);
  };
  for(const id of ['homeworkSubject','homeworkMode'])$(id).onchange=()=>updateTopics();
  $('familyHomeworkForm').onsubmit=publish;
}
document.addEventListener('dashboard-access-invalidated',()=>{
  boardLocked=true;
  stopDeadlines?.();
  boardRows=[];
  document.querySelector('.dashboard-header-actions [data-assign-homework]')?.remove();
  document.querySelectorAll('[data-family-homework-list]').forEach(n=>n.replaceChildren());
});
let boardUserId,refreshQueued=false,refreshing=false,boardRows=[],boardSignature='',boardNotice='',boardChildIds=null,boardLocked=false,boardTeacherKey=null;
let stopDeadlines;
function updateBoards(){
  if(boardLocked || !profile)return;
  document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:boardRows,complete:!boardNotice}}));
  paintBoards(false,true);
}
function paintBoards(preview=false,keepReviews=false){
 const selected=$('parentChildScope')?.value||'all';
 const group=$('teacherGroupScope')?.value||'all',learner=$('teacherLearnerScope')?.value||'all';
 const rows=profile.role==='parent'&&selected!=='all'?boardRows.filter(r=>r.student_id===selected):profile.role==='teacher'?boardRows.filter(r=>(group==='all'||r.class_id===group)&&(learner==='all'||r.student_id===learner)):boardRows;
 document.querySelectorAll('[data-family-homework-list]').forEach(host=>{
   // A background refresh can finish during a review. Only reopen submissions
   // still in scope, fetching the response again with current access checks.
   const openIds=new Set(keepReviews
     ? [...host.querySelectorAll('[data-board-review][aria-expanded="true"]')].map(button=>button.dataset.boardReview)
     : []);
   renderAssignmentBoard(host,rows,profile.role,{notice:boardNotice,filter:host.dataset.boardFilter||'all',preview});
   if(openIds.size)host.querySelectorAll('[data-board-review]').forEach(button=>{
     if(openIds.has(button.dataset.boardReview))button.click();
   });
 });
}
document.addEventListener('teacher-scope-changed',()=>{if(profile?.role==='teacher'&&!boardLocked)paintBoards(new URLSearchParams(location.search).get('demo')==='teacher');});
document.addEventListener('parent-scope-changed',()=>{if(profile?.role==='parent'&&!boardLocked)paintBoards(new URLSearchParams(location.search).get('demo')==='parent');});

function mountBoards() {
  for(const section of ['overviewSection','workSection']){
    const panel=document.createElement('article');panel.className='panel family-homework-panel';
    panel.innerHTML=`<div class="panel-heading"><div><h2>Assignment board</h2><p class="panel-subtitle">${profile.role==='student'?'See who sent your work, what is due and what you have submitted.':'See new assignments and completed submissions together.'}</p></div>${profile.role!=='student'?'<button class="primary-button" data-family-homework-open disabled type="button">＋ Assign homework</button>':''}</div><p data-assignment-setup role="status"></p><div data-family-homework-list>Loading assignment activity…</div>`;
    const params=new URLSearchParams(location.search);
    if(section==='workSection'&&['parent','teacher'].includes(profile.role)&&
       params.get('section')==='journal'&&params.get('tab')==='assignments'){
      panel.querySelector('[data-family-homework-list]').dataset.boardFilter='completed';
    }
    if(section==='overviewSection' && ['parent','teacher'].includes(profile.role)){
      const actions=document.querySelector('.dashboard-header-actions');
      const assign=panel.querySelector('[data-family-homework-open]');
      if(actions && assign){
        assign.setAttribute('data-assign-homework','');
        actions.prepend(assign);
      }
    }
    if(section==='overviewSection') ($('boardSlot') || $(section)).append(panel);
    else $(section)?.prepend(panel);
  }
}
async function refresh(force=true) {
  if(boardLocked)return;
  if(refreshing){if(force)refreshQueued=true;return;}
  refreshing=true;
  try{
    const result=await loadAssignmentActivity(profile.role,boardUserId);
    if(boardLocked)return;
    if(profile.role==='parent'){
      if(boardChildIds!==null&&!sameChildScope(boardChildIds,result.childIds)){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent('parent-access-invalidated'));return;}
      boardChildIds=result.childIds;
      if(result.notice)result.rows=[];
    }
    if(profile.role==='teacher'){
      if(boardTeacherKey!==null&&boardTeacherKey!==result.teacherScopeKey){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent('teacher-access-invalidated'));return;}
      boardTeacherKey=result.teacherScopeKey;
      if(result.notice)result.rows=[];
    }
    const signature=JSON.stringify(result);
    if(force||signature!==boardSignature){
      boardRows=result.rows;boardNotice=result.notice;boardSignature=signature;
      stopDeadlines?.();
      stopDeadlines=watchDeadlines(boardRows,updateBoards);
      updateBoards();
    }
  }catch(error){
    if(profile.role==='parent'||profile.role==='teacher'){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent(profile.role==='parent'?'parent-access-invalidated':'teacher-access-invalidated'));return;}
    stopDeadlines?.();
    boardRows=[];boardSignature='';document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:[],complete:false}}));
    document.querySelectorAll('[data-family-homework-list]').forEach(host=>renderAssignmentBoard(host,[],profile.role,{notice:'Could not refresh assignment activity. Try Refresh.',filter:host.dataset.boardFilter||'all'}));
  }finally{
    refreshing=false;
    if(refreshQueued){refreshQueued=false;refresh();}
  }
}
async function init() {
  if(assignmentPreview){
    profile={role:'parent',status:'active'};
    children=[{id:'preview-year5',full_name:'Alex · Sample student',year_level:'5'},{id:'preview-year4',full_name:'Jamie · Sample student',year_level:'4'}];
    setupModal();$('familyHomeworkTitle').textContent='Preview an assignment';$('homeworkPublish').textContent='Preview question set';openForm();return;
  }
  const demo=new URLSearchParams(location.search).get('demo');
  if(['student','parent','teacher'].includes(demo)){
    profile={role:demo,status:'active'};mountBoards();
    const samples=[{id:'sample-1',key:'sample-1',kind:'homework',student_id:'sample',student_name:'Alex',teacher_id:'sample-teacher',sender_name:'Ms Taylor',title:'Selective · Reading and reasoning',subject:'Selective',year_level:'5',total:20,due_at:new Date(Date.now()+864e5).toISOString(),allow_late:true},{id:'sample-2',key:'sample-2',kind:'homework',student_id:'sample',student_name:'Alex',...(demo==='teacher'?{teacher_id:'sample-teacher',sender_name:'Ms Taylor'}:{parent_id:'sample-parent',sender_name:'Sam · Guardian'}),title:'Fractions review',subject:'Maths',year_level:'5',total:10,score:8,due_at:new Date(Date.now()+864e5).toISOString(),submitted_at:new Date().toISOString()}];
    if(demo==='student'){samples.forEach(row=>row.student_id='demo-student');}
    if(demo==='parent'){
      samples[0].student_id='demo-student';samples[0].student_name='Alex';
      samples[1].student_id='demo-child-2';samples[1].student_name='Jamie';
    }
    if(demo==='teacher'){
      samples[0].class_id='class-eng';samples[0].teacher_id='demo-user';samples[0].student_id='student-5';samples[0].student_name='Jamie';
      samples[1].class_id='class-4b';samples[1].teacher_id='demo-user';samples[1].student_id='demo-student';samples[1].student_name='Alex';
    }
    boardRows=samples;paintBoards(true);
    document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:samples,complete:true}}));
    document.querySelectorAll('[data-family-homework-open]').forEach(button=>{button.disabled=true;button.title='Use the assignment builder preview to try this form.';});return;
  }
  if(!supabase)return;
  const {data,error}=await supabase.auth.getUser(); if(error||!data.user)return;
  profile=await getProfile(data.user.id);if(!['student','parent','teacher'].includes(profile.role)||profile.status!=='active')return;
  boardUserId=data.user.id;mountBoards();await refresh();
  document.addEventListener('assignment-board-refresh',()=>refresh());
  window.addEventListener('focus',()=>refresh(false));
  window.addEventListener('storage',event=>{if(event.key==='acorn-assignment-updated')refresh(false);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh(false);});
  document.querySelectorAll('[data-section="overview"],[data-section="work"]').forEach(button=>button.addEventListener('click',()=>refresh(false)));
  setInterval(()=>{if(!document.hidden)refresh(false);},30000);
  try {
  if(isTeacher()){
    try{await ensureTeacherGroups(supabase);}catch(error){console.warn('Learning groups unavailable:',error.message);}
    const classes=await supabase.from('classes').select('id,name,year_level').eq('teacher_id',data.user.id).is('archived_at',null);if(classes.error)throw classes.error;
    classList=classes.data;
    if(classList.length){
      const members=await supabase.from('class_members').select('class_id,student_id').in('class_id',classList.map(c=>c.id));if(members.error)throw members.error;classMembers=members.data;
      const ids=[...new Set(classMembers.map(m=>m.student_id))];
      if(ids.length){const people=await supabase.from('profiles').select('id,full_name,year_level').in('id',ids).eq('role','student').eq('status','active');if(people.error)throw people.error;children=people.data;}
    }
    setupModal();
  }
  if(profile.role==='parent'){
    const links=await supabase.from('guardian_links').select('student_id').eq('parent_id',data.user.id).eq('status','approved');if(links.error)throw links.error;
    const ids=links.data.map(l=>l.student_id);
    if(ids.length){const result=await supabase.from('profiles').select('id,full_name,year_level').in('id',ids).eq('role','student').eq('status','active');if(result.error)throw result.error;children=result.data;}
    setupModal();
  }
  } catch(error) {
    document.querySelectorAll('[data-assignment-setup]').forEach(node=>node.textContent='The assignment form could not load. Existing assignment results remain available below. '+friendlyError(error));
    document.querySelectorAll('[data-family-homework-open]').forEach(button=>button.disabled=!$('familyHomeworkModal'));
  }
  // Recheck access after loading recipients without replacing an unchanged board.
  await refresh(false);
}
init().catch(error=>{console.error('Family homework:',error.message);});

