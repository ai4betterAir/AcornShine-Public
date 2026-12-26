import {exams,examCards,activityLink,showLearning} from './admin-learning.js?v=1';
import {mountPasswordChange} from './change-password.js?v=1';
import {showPlanning,countryName} from './admin-planning.js?v=courses1';
import {icon} from './admin-icons.js?v=1';
let supabase;

import {trustedAdmin,mfaState} from './admin-mfa.js';

const $ = id => document.getElementById(id);
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const previewOnly = new URLSearchParams(location.search).get('preview') === '1';
let authorised = false;
let adminUserId = null;
let requireMfa = false;
let sessionCheck = 0;
let selectedRole = 'teacher';
let viewSequence = 0;
const pages = [
  ...exams.map(([,title,url])=>[title,url]),
  ['Home', 'index.html'], ['Resources', 'resources.html'], ['Student practice preview', 'practice.html?preview=1'], ['Year hubs', 'index.html#grades'],
  ['Subject hubs', 'subject.html?year=3&subject=english'],
  ['Sign In', 'sign-in.html'], ['Sign Up', 'sign-up.html'], ['About', 'about.html'],
  ['Leaderboard', 'leaderboard.html?demo=student']
];
const views = {
  inbox: ['Inbox', 'Contact messages, support reports and connected email.'],
  planning: ['Dashboard overview','K–6, Selective, OC and NAPLAN activity, visitors and countries.'],
  overview: ['Quick links', 'Open a sample dashboard or a frequently used website page.'],
  previews: ['Dashboard previews', 'Open each experience to review its layout and navigation.'],
  pages: ['Website pages', 'Choose a year and subject to review the corresponding page.'],
  users: ['Users & roles', 'Search the 100 most recent profiles by name or masked email.'],
  'teacher-authority': ['Teacher approvals','Review teacher-only registration authority and revoke when needed.'],
  questions: ['Question banks', 'Review the learning activities and their source banks.'],
  results: ['Results & activity', 'The latest 100 assignment submissions.'],
  learning: ['Learning records','Review saved work across K–6, Selective, OC and NAPLAN. Test accounts are excluded.'],
  password: ['Change password','Update the password for your own administrator account.'],
  design: ['Design settings', 'Review the shared palette and dashboard viewport styles.']
};

function linkList(items) {
  return items.map(([label, href]) => `<a class="admin-page-link" href="${escape(href)}" target="_blank" rel="noopener">${escape(label)} <span>→</span></a>`).join('');
}

function sizePreview() {
  const frame = $('dashboardPreview');
  const width = frame.classList.contains('mobile-preview') ? 390 : 1280;
  const scale = Math.min(1, frame.parentElement.clientWidth / width);
  frame.style.width = width + 'px';
  frame.style.transform = 'scale(' + scale + ')';
  frame.parentElement.style.height = Math.ceil(900 * scale) + 'px';
}
function selectRole(role) {
  if(!['teacher','parent','student'].includes(role))return;
  selectedRole = role;
  const label = role[0].toUpperCase() + role.slice(1);
  $('previewTitle').textContent = label + ' dashboard · Preview';
  const url = 'dashboard.html?demo=' + role;
  if($('dashboardPreview').getAttribute('src')!==url)$('dashboardPreview').src = url;
  $('dashboardPreview').title = label + ' dashboard preview';
  $('openPreview').href = url;
  sizePreview();
  document.querySelectorAll('[data-role]').forEach(button => {
    const selected = button.dataset.role === role;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
function maskEmail(value) {
  const email=String(value||'');
  const at=email.lastIndexOf('@');
  return at>0 ? email.slice(0,1)+'***'+email.slice(at) : '—';
}
function setDevice(device){
  $('dashboardPreview').classList.toggle('mobile-preview',device==='mobile');
  document.querySelectorAll('[data-device]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===device)));
  sizePreview();
}

function recordExplorer(users,rows){
  const headings=users?['Name','Masked email','Role','Status','Year','Country']:['Assignment','Status','Score','Submitted'];
  const host=$('adminContent');
  const filters=users?[[2,'roles'],[3,'statuses'],[5,'countries']]:[[1,'statuses']];
  const option=value=>`<option value="${escape(value)}">${escape(value)}</option>`;
  host.innerHTML=`<section class="panel records"><div class="filters">
    <label>Search<input id="recordSearch" type="search" autocomplete="off" placeholder="${users?'Name or masked email':'Assignment ID'}"></label>
    ${filters.map(([index,all])=>`<label>${headings[index]}<select data-column="${index}"><option value="">All ${all}</option>
      ${[...new Set(rows.map(row=>row[index]).filter(Boolean))].sort().map(option).join('')}</select></label>`).join('')}
    <button id="resetRecords" class="outline">Reset</button></div>
    <table class="record-table"><thead><tr>${headings.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody></tbody></table>
    <div id="emptyRecords" hidden></div>
    <footer class="pager"><span id="recordCount" role="status"></span><div><button id="prevRecords" class="outline">Previous</button>
    <button id="nextRecords" class="outline">Next</button></div></footer></section>`;
  const search=$('recordSearch'),selects=[...host.querySelectorAll('[data-column]')],body=host.querySelector('tbody');
  let page=0;
  const size=10;
  function display(){
    const term=search.value.trim().toLowerCase();
    const matches=rows.filter(row=>row.slice(0,users?2:1).some(value=>String(value??'').toLowerCase().includes(term))
      &&selects.every(s=>!s.value||row[Number(s.dataset.column)]===s.value));
    const start=page*size,end=Math.min(start+size,matches.length);
    body.innerHTML=matches.slice(start,end).map(row=>'<tr>'+row.map((value,i)=>{
      const label=escape(value??'—');
      const cell=headings[i]==='Status'?`<span class="badge ${['active','submitted','completed'].includes(value)?'good':''}">${label}</span>`:label;
      return `<td data-label="${headings[i]}">${cell}</td>`;
    }).join('')+'</tr>').join('');
    $('emptyRecords').hidden=matches.length>0;
    $('emptyRecords').textContent=rows.length?'No matches. Change the search or reset the filters.':'No records available.';
    $('recordCount').textContent=matches.length?`${start+1}–${end} of ${matches.length} recent records`:'0 records';
    $('prevRecords').disabled=!page;
    $('nextRecords').disabled=end>=matches.length;
  }
  function resetPage(){page=0;display();}
  search.oninput=resetPage;
  for(const select of selects)select.onchange=resetPage;
  $('resetRecords').onclick=()=>{for(const control of [search,...selects])control.value='';resetPage();search.focus();};
  $('prevRecords').onclick=()=>{page--;display();};
  $('nextRecords').onclick=()=>{page++;display();};
  display();
}
function examLinks(code){
  const [,title,url]=exams.find(e=>e[0]===code);
  const n=code[1],naplan=code==='n3'||code==='n5';
  const query=naplan?'exam=naplan&year='+n:'exam='+code;
  const core=naplan?[
    ['Numeracy','naplan-practice.html?year='+n],['Reading','subject.html?year='+n+'&subject=reading&exam=naplan'],
    ['Writing','naplan-writing.html?year='+n],['Mock test','naplan-practice.html?year='+n+'&view=mock']
  ]:code==='oc'?[
    ['Maths','oc-practice.html'],['Reading','oc-reading.html'],['Thinking Skills','oc-thinking.html'],
    ['Writing','oc-writing.html'],['Mock test','oc-mock.html']
  ]:[
    ['Maths','selective-practice.html?stream=math'],['Thinking Skills','selective-practice.html?stream=thinking'],
    ['Reading','selective-reading-practice.html'],['Reading full tests','selective-reading-practice.html?topic=mixed&view=full'],
    ['Writing','selective-writing.html'],['Mock test','selective-mock.html'],['Advanced Challenge','advanced-challenge.html?bank=ST']
  ];
  return [[title+' home',url],...core,...['Grammar','Spelling','Vocabulary'].map(s=>[s,s.toLowerCase()+'.html?'+query])];
}
function pageCatalogue() {
  const yearOptions = ['K','1','2','3','4','5','6'].map(year => `<option value="${year}" ${year === '3' ? 'selected' : ''}>${year === 'K' ? 'Kindergarten' : 'Year ' + year}</option>`).join('');
  const examOptions=exams.map(([code,title])=>`<option value="${code}">${title}</option>`).join('');
  const subjects = [['maths','Maths'],['english','English'],['vocabulary','Vocabulary'],['science','Science'],['general-knowledge','General Knowledge']];
  $('adminContent').innerHTML = `<h2>Year and subject pages</h2><div class="catalogue-controls"><label>Year or course<select id="catalogueYear">${yearOptions}${examOptions}</select></label><label>Subject<select id="catalogueSubject">${subjects.map(([id,label]) => `<option value="${id}">${label}</option>`).join('')}</select></label><a class="primary" id="catalogueOpen" target="_blank" rel="noopener">Open page ↗</a></div><h2>Popular pages</h2><div class="admin-catalogue">${linkList(pages)}</div><h2>Exam preparation and guides</h2><div class="admin-catalogue">${linkList([['OC','oc.html'],['Selective','selective.html'],['Year 3 NAPLAN','naplan.html?year=3'],['Year 5 NAPLAN','naplan.html?year=5'],['Parent guide','parents.html']])}</div>`;
  const update=()=>{
    const year=$('catalogueYear').value,exam=exams.find(([code])=>code===year);
    const menu=$('catalogueSubject');
    const links=exam?examLinks(year):subjects.map(([id,title])=>[title,'subject.html?year='+year+'&subject='+id,id]);
    menu.replaceChildren(...links.map(([title,url,id])=>new Option(title,id||url)));
    menu.onchange=()=>{$('catalogueOpen').href=links[menu.selectedIndex][1];};
    menu.onchange();
  };
  $('catalogueYear').onchange = update;

  update();
}
function disableWorkspaceLinks(){
  document.querySelectorAll('#sidebar button[data-view]').forEach(button=>{button.disabled=true;});
}
function lockWorkspace(message){
  disableWorkspaceLinks();
  $('inboxNav').hidden=true;
  $('learningNav').hidden=true;
  $('inboxCount').textContent='';
  $('passwordNav').hidden=true;
  authorised=false;++viewSequence;++sessionCheck;
  closeMenu();$('adminTools').replaceChildren();$('adminWorkspace').hidden=true;$('adminContent').replaceChildren();$('dashboardPreview').removeAttribute('src');
  $('adminGate').hidden=false;$('adminGate').textContent=message;
  const link=document.createElement('a');link.href='Master.html';link.textContent=' Sign in again';$('adminGate').append(link);
}
async function verifyAdminSession(){
  const {data,error}=await supabase.auth.getUser();
  if(error||!trustedAdmin(data?.user)||data.user.id!==adminUserId||(!$('learningNav').hidden&&data.user.app_metadata.role!=='masteradmin'))throw new Error('Administrator session is no longer valid.');
  const state=await mfaState(supabase);
  if(state.mode!=='verified'&&(state.mode!=='setup'||requireMfa))throw new Error('Authenticator verification is required.');
  if(state.mode==='verified')requireMfa=true;
  const {data:role,error:roleError}=await supabase.rpc('current_role');
  if(roleError||role!=='admin')throw new Error('Administrator database access is no longer valid.');
}
async function renderRecords(view, sequence) {
  if (!authorised) {
    $('adminContent').innerHTML = '<h2>Sign in to view live records</h2><p>This design preview uses sample dashboards. Sign in with an active administrator account to review live records.</p><a class="primary" href="Master.html">Administrator sign-in</a>';
    return;
  }
  $('adminContent').textContent = 'Loading records…';
  const users = view === 'users';
  const {data,error}=await supabase.rpc('admin_learning_records',{p_view:view});
  if (sequence !== viewSequence || !authorised) return;
  if (error) throw error;
  await verifyAdminSession();
  if (sequence !== viewSequence || !authorised) return;
  const rows = users
    ? (data || []).map(row => [row.full_name,maskEmail(row.email),row.role,row.status,row.year_level || '—',countryName(row.country)])
    : (data || []).map(row => [row.assignment_id,row.status,row.max_score && row.score!=null ? row.score + '/' + row.max_score : '—',row.submitted_at ? new Date(row.submitted_at).toLocaleDateString('en-AU') : '—']);
  recordExplorer(users,rows);
  if(!users&&!$('learningNav').hidden)activityLink($('adminContent'));
}
async function showView(view,course='all') {
  if (!Object.hasOwn(views,view) || $('adminWorkspace').hidden) return;
  const sequence=++viewSequence;
  closeMenu(false);
  $('adminTitle').textContent=views[view][0];
  $('adminIntro').textContent=views[view][1];
  $('adminTools').replaceChildren();
  document.querySelectorAll('#sidebar [data-view]').forEach(button=>{
    if(button.dataset.view===view)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  if(sequence>1){window.scrollTo(0,0);$('adminTitle').focus({preventScroll:true});}
  $('adminPreviews').hidden=true;
  $('dashboardPreview').removeAttribute('src');
  const host=$('adminContent');
  host.hidden=false;
  host.className=view==='planning'||view==='users'||view==='results'?'':'panel catalogue';
  host.textContent='Loading…';
  try{
    if(authorised){
      try{await verifyAdminSession();}catch(error){if(sequence===viewSequence)lockWorkspace(error.message);return;}
      if(sequence!==viewSequence||!authorised)return;
    }
    const canReview=authorised&&requireMfa&&!$('learningNav').hidden;
    const current=()=>sequence===viewSequence&&authorised&&canReview;
    const request=async params=>{
      if(!current())return;
      try{
        await verifyAdminSession();
        if(!current())return;
        let response;
        try{response=await supabase.rpc('master_learning_activity',params);}catch{return;}
        const {data,error}=response;
        if(!current())return;
        if(error?.code==='42501')throw Error('Access revoked');
        await verifyAdminSession();
        if(!current()||error)return;
        return data;
      }catch{
        if(current())lockWorkspace('Learning records require verified Master Admin access.');
      }
    };
    if(view==='learning'){
      if(!canReview){host.textContent='Verified Master Admin sign-in required.';return;}
      host.className='';
      await showLearning(host,{current,request},course);
      return;
    }
    if(view==='password'){
      if(!authorised){host.textContent='Sign in to change your password.';return;}
      mountPasswordChange(host,supabase,adminUserId,verifyAdminSession);
      return;
    }
    if(view==='teacher-authority'){
      if(!authorised||$('teacherAuthorityNav').hidden){host.textContent='Verified Master Admin sign-in required.';return;}
      host.className='';
      const {showTeacherAuthority}=await import('./teacher-authority.js?v=1');
      if(sequence===viewSequence&&authorised)await showTeacherAuthority(host,supabase,verifyAdminSession,()=>sequence===viewSequence&&authorised);
      return;
    }
    if(view==='inbox'){
      if(!authorised||$('inboxNav').hidden){host.textContent='Master Admin sign-in required.';return;}
      host.className='';
      try {
        const {showInbox}=await import('./master-inbox.js?v=1');
        if(sequence===viewSequence&&authorised) await showInbox(host,supabase,adminUserId,
          ()=>sequence===viewSequence&&authorised,
          ()=>lockWorkspace('Master Admin access is required to open the inbox.'));
      } catch {
        if(sequence===viewSequence)host.textContent='Inbox unavailable. Please reopen it to retry.';
      }
      return;
    }
    if(view==='previews'){
      host.hidden=true;host.replaceChildren();$('adminPreviews').hidden=false;
      selectRole(selectedRole);
      return;
    }
    if(view==='planning')return await showPlanning(host,{
      client:supabase,preview:previewOnly,tools:$('adminTools'),
      showExams:async (target,active)=>{
        const data=canReview?await request({p_summary:true}):null;
        if(active())examCards(target,data?.summary,canReview);
      },
      isCurrent:()=>sequence===viewSequence&&(authorised||previewOnly),
      verify:async()=>{try{await verifyAdminSession();}catch(error){if(sequence===viewSequence&&authorised)lockWorkspace('Administrator access could not be confirmed.');throw error;}}
    });
    if((view==='users'||view==='results')&&!authorised)host.className='panel catalogue';
    if (view === 'pages') return pageCatalogue();
    if (view === 'users' || view === 'results') return await renderRecords(view, sequence);
    if (view === 'overview') {
      $('adminContent').innerHTML = `<h2>Review every experience</h2><div class="admin-catalogue">${linkList([['Student dashboard','dashboard.html?demo=student'],['Teacher dashboard','dashboard.html?demo=teacher'],['Parent dashboard','dashboard.html?demo=parent'],...pages])}</div>`;
    }
    if (view === 'questions') {
      $('adminContent').innerHTML = `<h2>Exam preparation</h2><div class="admin-catalogue">${exams.map(([code,title])=>`<details><summary>${title}</summary>${linkList(examLinks(code))}</details>`).join('')}</div><h2>Learning content</h2><p>Open an activity or inspect its existing source bank.</p><div class="admin-catalogue">${linkList([['Maths activities','practice.html'],['English activities','english-practice.html'],['Science activities','science-practice.html'],['Country Capitals','country-capitals.html'],['Maths source','js/year3to5-bank.js?v=practice-a3d1bdce5c'],['English source','js/english-course-expansion.js?v=practice-a3d1bdce5c'],['Science source','js/science-bank.js?v=practice-a3d1bdce5c']])}</div>`;
    }
    if (view === 'design') {
      $('adminContent').innerHTML = '<h2>Acorn &amp; Shine palette</h2><div class="palette"><span style="background:#09164d;color:white">Navy · #09164D</span><span style="background:#008578;color:white">Teal · #008578</span><span style="background:#f8b515">Gold · #F8B515</span></div><h2>Dashboard viewport</h2><p>Choose a device to open the dashboard preview.</p><div class="segmented"><button id="desktopPreview">Desktop</button><button id="mobilePreview">Mobile</button></div>';
      $('desktopPreview').onclick = () => { setDevice('desktop'); showView('previews'); };
      $('mobilePreview').onclick = () => { setDevice('mobile'); showView('previews'); };
    }
  } catch (error) {
    if (sequence === viewSequence) { if(authorised)lockWorkspace('Administrator access could not be confirmed.');else $('adminContent').textContent=error.message||'These records could not be loaded.'; }
  }
}

const narrow=matchMedia('(max-width: 900px)');
function closeMenu(focus=true){
  const wasOpen=document.body.classList.contains('nav-open');
  document.body.classList.remove('nav-open');
  $('scrim').hidden=true;
  $('openMenu').setAttribute('aria-expanded','false');
  $('stage').inert=false;
  if(focus&&wasOpen&&narrow.matches)$('openMenu').focus();
}
function openMenu(){
  document.body.classList.add('nav-open');
  $('scrim').hidden=false;
  $('openMenu').setAttribute('aria-expanded','true');
  $('stage').inert=true;
  $('closeMenu').focus();
}
async function initialise() {
  document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
  $('openMenu').onclick=openMenu;
  $('closeMenu').onclick=()=>closeMenu();
  $('scrim').onclick=()=>closeMenu();
  narrow.addEventListener('change',()=>closeMenu(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('button[data-view]');
    if(trigger){closeMenu(false);showView(trigger.dataset.view,trigger.dataset.course);}
  });
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(sizePreview).observe($('dashboardPreview').parentElement);
  else window.addEventListener('resize',sizePreview);
  document.querySelectorAll('[data-role]').forEach(button=>{button.onclick=()=>selectRole(button.dataset.role);});
  document.querySelectorAll('[data-device]').forEach(button=>{button.onclick=()=>setDevice(button.dataset.device);});
  setDevice(narrow.matches?'mobile':'desktop');
  $('adminSignOut').onclick = async () => {
    if (previewOnly) { location.replace('Master.html'); return; }
    if(!supabase){location.replace('Master.html');return;}
    const button=$('adminSignOut');
    button.disabled=true;
    try {
      const {error}=await supabase.auth.signOut({scope:'local'});
      if(error)throw error;
      authorised=false;
      $('adminWorkspace').hidden=true;
      $('adminContent').replaceChildren();
      location.replace('Master.html');
    } catch { alert('Sign-out could not be completed. Please retry.'); }
    finally { button.disabled=false; }
  };
  if (previewOnly) {
    $('adminGate').innerHTML='<strong>Preview mode</strong> Sample figures only. <a href="Master.html">Sign in for live data</a>';
    $('adminGate').className='preview';
    $('adminWorkspace').hidden = false;
    $('exitText').textContent='Exit preview';
    await showView('planning');
    return;
  }
  const client=await import('./supabase-client.js?v=profile-setup-fix');
  supabase=client.supabase;
  const {isSupabaseConfigured,getProfile}=client;
  if (!isSupabaseConfigured || !supabase) throw new Error('Connect the account service to use live administrator access.');
  const {data, error} = await supabase.auth.getUser();
  if (error || !data.user) {
    location.replace('Master.html');
    return;
  }
  const claim = data.user.app_metadata?.role;
  const profile = await getProfile(data.user.id);
  if (!['admin','masteradmin'].includes(claim) || profile.role !== 'admin' || profile.status !== 'active') {
    throw new Error('This account does not have administrator access.');
  }
  if(claim==='admin')$('workspaceLabel').textContent='Administrator';
  adminUserId=data.user.id;
  const state=await mfaState(supabase);
  if(state.mode!=='verified'&&state.mode!=='setup'){location.replace('Master.html');return;}
  requireMfa=state.mode==='verified';
  await verifyAdminSession();
  authorised = true;
  $('passwordNav').hidden=false;
  if(claim==='masteradmin'){
    $('inboxNav').hidden=false;
    $('learningNav').hidden=!requireMfa;
    $('teacherAuthorityNav').hidden=!requireMfa;
    const updateInboxCount=async()=>{
      if(!authorised||document.hidden||$('inboxNav').getAttribute('aria-current'))return;
      try{
        const {data,error}=await supabase.rpc('master_inbox',{p_actor:adminUserId,p_action:'count'});
        if(authorised&&!error&&Number.isInteger(data)&&!$('inboxNav').getAttribute('aria-current')){
          $('inboxCount').hidden=!data;
          $('inboxCount').textContent=String(data);
        }
      }catch{ /* Opening Inbox will retry. */ }
    };
    updateInboxCount();
    window.setInterval(updateInboxCount,90000);
    document.addEventListener('visibilitychange',updateInboxCount);
  }
  supabase.auth.onAuthStateChange((event,session)=>{
    if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==adminUserId)){
      lockWorkspace('Administrator session ended.');location.replace('Master.html');return;
    }
    const version=++sessionCheck;
    setTimeout(async()=>{if(!authorised||version!==sessionCheck)return;try{await verifyAdminSession();}catch(error){if(version===sessionCheck)lockWorkspace(error.message);}},0);
  });
  const recheck=async()=>{if(authorised){try{await verifyAdminSession();}catch(error){lockWorkspace(error.message);}}};
  window.addEventListener('focus',recheck);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck();});
  $('adminGate').hidden = requireMfa;
  if(!requireMfa){
    $('adminGate').textContent='Two-step verification is not set up. Password-only access is temporary.';
    const link=document.createElement('a');link.href='Master.html';link.textContent=' Set up authenticator';$('adminGate').append(link);
  }
  $('adminWorkspace').hidden = false;
  await showView('planning');
}
initialise().catch(error => {
  disableWorkspaceLinks();
  $('adminGate').hidden=false;$('adminGate').replaceChildren();
  $('adminGate').append(document.createTextNode(error.message || 'Administrator access could not be checked.'));
  const link = document.createElement('a');
  link.href = 'masteradmin.html?preview=1';
  link.textContent = ' Review the design preview →';
  $('adminGate').append(link);
});
