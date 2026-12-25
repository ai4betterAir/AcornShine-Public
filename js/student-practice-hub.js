import { photos } from './practice-photos.js?v=gk2';
import { getPracticeBank } from './student-practice-bank.js?v=practice-d1e6b38cc5';
import { practiceStore } from './student-practice-store.js?v=practice-d1e6b38cc5';
import { progress, label, YEARS, SUBJECTS } from './student-practice-model.js?v=practice-d1e6b38cc5';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yearName = value => value === 'K' ? 'Kindergarten' : 'Year ' + value;
const params = new URLSearchParams(location.search);
const preview = params.get('preview') === '1';
const selected = new Set();
let year, subject, bank, guest = false, expanded = false, loadVersion = 0;

function startUrl(ids) {
  if (preview) return 'student-practice.html?preview=1';
  const query = new URLSearchParams({year, subject, topics:JSON.stringify(ids)});
  if (guest) query.set('guest','1');
  return 'student-practice.html?' + query;
}
function resumeUrl(row) {
  return 'student-practice.html?' + (preview ? 'preview=1' : 'session=' + encodeURIComponent(row.id));
}

function mixState() {
  $("practiceHub").classList.toggle("has-mix", selected.size >= 2);
  const count = selected.size;
  $('mixCount').textContent = count === 1 ? '1 topic selected · Choose one more' :
    count ? count + ' topics selected · 10 questions' : 'Select 2–10 topics for 10 questions.';
  $('startMixedPractice').disabled = count < 2 || count > 10;
}

function topicCard({id,label}, index) {
  const image = photos[subject]?.[year]?.[id] || photos[subject]?.[year]?.[id.split(':')[0] + ':0'];
  const flags = subject === 'General Knowledge' && id === 'gk-9'
    ? '<span class="topic-flags" aria-hidden="true" style="--row:' + YEARS.indexOf(year) + '"><i></i><i></i><i></i></span>'
    : '';
  const parts = label.split(' · ');
  const name = parts.pop();
  return `<article class="sp-topic-card">
    ${image ? `<img src="assets/${esc(image)}.webp" alt="" loading="${index < 2 ? 'eager' : 'lazy'}" decoding="async">` : ''}
    ${flags}<h3>${parts.length ? `<small>${esc(parts[0])}</small>` : ''}${esc(name)}</h3>
    <div class="card-actions">
      <label><input type="checkbox" data-mix-topic="${esc(id)}" aria-label="Add to mix — ${esc(label)}" ${selected.has(id) ? 'checked' : ''}>Add to mix</label>
      <a class="sp-primary" href="${esc(startUrl([id]))}" aria-label="Practise ${esc(label)}">Practise →</a>
    </div>
  </article>`;
}

function renderTopics() {
  if (!bank) return;
  const term = $('topicSearch').value.trim().toLowerCase();
  const words = term.split(/\s+/);
  const matches = bank.topics.filter(t => words.every(word => t.label.toLowerCase().includes(word)));
  const topics = term || expanded ? matches : matches.slice(0,6);
  const toggle = $('showAllPracticeTopics');
  toggle.hidden = Boolean(term) || matches.length <= 6;
  toggle.setAttribute('aria-expanded', String(expanded));
  toggle.textContent = expanded ? 'Show fewer topics ↑' : 'Show all topics ↓';
  $('topicStatus').textContent = matches.length ? '' : 'No matching topics. Try another word.';
  $('practiceTopicGrid').innerHTML = topics.map(topicCard).join('');
}

async function loadTopics() {
  const version = ++loadVersion;
  bank = null;
  expanded = false;
  selected.clear();
  mixState();
  $('topicSearch').value = '';
  $('showAllPracticeTopics').hidden = true;
  $('subjectTitle').textContent = yearName(year) + ' ' + subject;
  $('topicStatus').textContent = 'Loading topics…';
  $('practiceTopicGrid').replaceChildren();
  $('practiceSubjects').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.subject === subject)));
  $('hubMathsLessons').href = 'maths-practice.html?grade=' + year;
  $('hubVocabulary').href = year === 'K' ? 'subject.html?year=K&subject=vocabulary' : 'vocabulary-year'+year+(year==='1'?'-stories':'')+'.html';
  $('hubKnowledge').href = 'subject.html?year='+year+'&subject=general-knowledge';
  try {
    const loaded = await getPracticeBank(year, subject);
    if (version !== loadVersion) return;
    bank = loaded;
    if (year === '3' && subject === 'Maths') {
      const featured = ['number','addition','multiplication','fractions','measurement','time'];
      const rank = topic => featured.includes(topic.id) ? featured.indexOf(topic.id) : featured.length;
      bank = {...loaded, topics:[...loaded.topics].sort((a,b) => rank(a)-rank(b))};
    }
    renderTopics();
  } catch {
    if (version === loadVersion) $('topicStatus').textContent = 'Topics could not load. Choose a subject again or refresh the page.';
  }
}

function openHub(defaultYear, isGuest = false) {
  guest = isGuest;
  year = YEARS.includes(params.get('level')) ? params.get('level') : defaultYear;
  subject = SUBJECTS.includes(params.get('subject')) ? params.get('subject') : 'Maths';
  $('hubYear').value = year;
  $('practiceHub').hidden = false;
  $('publicPractice').hidden = !guest;
  $('accountPractice').hidden = $('practiceHistory').hidden = guest;
  $('practiceGate').hidden = !preview;
  function changeCourse() {
    // Older grade/year URLs still open maths lessons via practice-router.js.
    const url = new URL(location.href);
    url.searchParams.set('level',year);
    url.searchParams.set('subject',subject);
    history.replaceState(null,'',url);
    loadTopics();
  }
  $('practiceSubjects').querySelectorAll('button').forEach(b => b.onclick = () => {
    subject = b.dataset.subject;
    changeCourse();
  });
  $('hubYear').onchange = () => { year = $('hubYear').value; changeCourse(); };
  $('topicSearch').oninput = renderTopics;
  $('showAllPracticeTopics').onclick = () => {
    expanded = !expanded;
    renderTopics();
    const target = $('practiceTopicGrid').children[expanded ? 6 : 0];
    target?.querySelector('input')?.focus({preventScroll:true});
    target?.scrollIntoView({block:'start'});
  };
  $('practiceTopicGrid').onchange = ({target}) => {
    const id = target.dataset.mixTopic;
    if (!id) return;
    if (target.checked && selected.size >= 10) {
      target.checked = false;
      $('mixCount').textContent = '10-topic limit reached. Remove a topic to choose another.';
      return;
    }
    if (target.checked) selected.add(id);
    else selected.delete(id);
    mixState();
  };
  $('startMixedPractice').onclick = () => {
    if (bank && selected.size >= 2 && selected.size <= 10) location.assign(startUrl([...selected]));
  };
  return loadTopics();
}

function guestHub() {
  let preferred;
  try { preferred = localStorage.getItem('skillupYear'); } catch {}
  return openHub(YEARS.includes(preferred) ? preferred : '3',true);
}

function renderHistory(rows){
  const active=rows.find(row=>!progress(row.state).complete),host=$('continuePractice');
  if(active){const p=progress(active.state);host.innerHTML=`<span class="sp-eyebrow">CONTINUE WHERE YOU LEFT OFF</span><h2>${esc(label(active))}</h2><p>${esc(active.subject)} · ${yearName(active.year_level)} · Resume your saved questions and answers.</p><div class="sp-progress-track"><span style="width:${p.answered/p.total*100}%"></span></div><span class="sp-progress-label">${p.answered} of ${p.total} questions checked · ${p.correct} correct · Question ${active.state.cursor+1} ready to open</span><div class="sp-continue-actions"><a class="sp-primary" href="${resumeUrl(active)}">Continue practice →</a><a href="#practiceSubjects">Choose another topic</a></div>`;}
  else host.innerHTML='<span class="sp-eyebrow">YOUR NEXT SMALL STEP</span><h2>Ready when you are.</h2><p>Choose a topic below. Wait for “Saved to your account” before switching devices.</p><div class="sp-continue-actions"><a class="sp-primary" href="#practiceSubjects">Choose a topic →</a></div>';
  $('recentPractice').innerHTML=rows.length?rows.map(row=>{const p=progress(row.state);return `<article class="sp-recent-card"><span class="sp-badge ${p.complete?'complete':''}">${p.complete?'COMPLETED':'IN PROGRESS'}</span><h3>${esc(label(row))}</h3><p>${esc(row.subject)} · ${yearName(row.year_level)} · ${p.complete?p.correct+'/'+p.total+' correct · practice only':p.answered+' of '+p.total+' checked · '+p.correct+' correct'}</p>
    ${row.unsynced ? '<p>Saved on this device only. Open this set to retry syncing.</p>' : ''}<a href="${resumeUrl(row)}">${p.complete?'Review answers':'Continue'} →</a></article>`;}).join(''):'<p class="sp-empty">Your recent practice will appear here after you start your first topic.</p>';
  const recent = $('recentPractice');
  $('moreSavedPractice')?.remove();
  if (rows.length > 9) {
    const toggle = document.createElement('button');
    toggle.id = 'moreSavedPractice';
    toggle.type = 'button';
    toggle.className = 'sp-outline';
    toggle.setAttribute('aria-controls', recent.id);
    function expand(all) {
      for (const card of [...recent.children].slice(9)) card.hidden = !all;
      toggle.textContent = all ? 'Show fewer sets' : 'Show all ' + rows.length + ' saved sets';
      toggle.setAttribute('aria-expanded', String(all));
    }
    expand(false);
    toggle.onclick = () => {
      const all = toggle.getAttribute('aria-expanded') !== 'true';
      expand(all);
      if (all) recent.children[9].querySelector('a').focus();
    };
    recent.after(toggle);
  }
}
async function previewHub(){
  year='2';$('hubYear').value=year;
  $('practiceGate').textContent='Design preview · Sample student data. Sign in to use your own saved practice.';
  $('practiceGreeting').textContent='Welcome back, Alex.';$('practiceHub').hidden=false;$('practiceSignOut').hidden=true;
  const q={text:'34 + 12 = ?',answer:0,choices:['46','44','48'],topic:'g2facts'};
  renderHistory([{id:'sample',subject:'Maths',year_level:'2',topic_labels:['Addition and subtraction'],state:{questions:Array(10).fill(q),answers:[0,0,0,null,null,null,null,null,null,null],checked:[true,true,true,false,false,false,false,false,false,false],cursor:3}}]);
  $('practiceStats').innerHTML='<div><strong>3</strong><span>Completed · sample</span></div><div><strong>1</strong><span>In progress · sample</span></div><div><strong>2</strong><span>School year</span></div>';
  $('practiceSaveNote').textContent='Preview only. Your account progress is shown after student sign-in.';
  await openHub('2');
}
async function init(){
  if(['grade','year','topic','focus','mode','assignment'].some(k=>new URLSearchParams(location.search).has(k)))return;
  if (preview) return previewHub();
  const {supabase,getProfile} = await import('./supabase-client.js?v=20260927').catch(() => ({}));
  if(!supabase) return guestHub();
  const {data,error}=await supabase.auth.getUser();
  if(error){if(error.name==='AuthSessionMissingError')return guestHub();throw error;}
  const user=data?.user;if(!user)return guestHub();
  const profile=await getProfile(user.id);
  if (profile.status === 'active' && ['teacher','parent','guardian','admin'].includes(profile.role)) return guestHub();
  if(profile.role!=='student'||profile.status!=='active'){$('practiceGate').hidden=false;$('practiceGate').innerHTML='This practice hub is for active student accounts. <a href="dashboard.html">Open your dashboard →</a>';return;}
  const store=practiceStore(supabase,user.id);
  // Confirm the live account role before showing personal data or caching the profile.
  if(!await store.verifyOwner()){
    $('practiceGate').hidden=false;
    $('practiceGate').textContent='Account access could not be confirmed. Sign in again or use guest learning.';
    return;
  }
  document.getElementById('publicPractice')?.setAttribute('hidden','');
  $('practiceSignOut').hidden=false;
  try{localStorage.setItem('tyProfile',JSON.stringify({studentName:profile.full_name,grade:profile.year_level||'1',guest:false,cloudAccount:true}));}catch{}
  year=YEARS.includes(profile.year_level)?profile.year_level:'1';$('hubYear').value=year;
  $('practiceGreeting').textContent='Welcome back, '+(String(profile.full_name||'').trim().split(/\s+/)[0]||'learner')+'.';
  $('practiceSignOut').onclick=async()=>{
    const button=$('practiceSignOut');button.disabled=true;
    try{const {error}=await supabase.auth.signOut();if(error)throw error;location.replace('sign-in.html');}
    catch{lock();$('practiceGate').textContent='Sign-out could not be confirmed. Sign out before leaving this device unattended.';}
    finally{button.disabled=false;}
  };
  // Bind year and subject controls as soon as the verified hub is visible.
  // The history requests below can finish much later on a slow connection.
  const topicsReady = openHub(year);
  let locked=false,checking=false;
  const lock=()=>{if(locked)return;locked=true;++loadVersion;$('practiceHub').hidden=true;$('continuePractice').replaceChildren();$('recentPractice').replaceChildren();$('practiceStats').replaceChildren();$('practiceSaveNote').textContent='';$('practiceTopicGrid').replaceChildren();bank=null;selected.clear();$('practiceGreeting').textContent='Learning practice';$('practiceGate').hidden=false;$('practiceGate').textContent='Account access changed. Sign in again to view your practice.';};
  const recheck=async()=>{if(locked||checking)return;checking=true;try{if(!await store.verifyOwner())lock();}finally{checking=false;}};
  supabase.auth.onAuthStateChange((event,s)=>{if(event==='SIGNED_OUT'||(s?.user?.id&&s.user.id!==user.id))lock();});
  window.addEventListener('storage',event=>{if(event.key===store.clearMarkerKey||event.key===null){if(!store.isCurrent())lock();}});
  window.addEventListener('focus',recheck);document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck();});
  if(!await store.verifyOwner()){lock();return;}
  $('clearPracticeDevice').hidden=false;
  $('clearPracticeDevice').onclick=async()=>{if(locked||!await store.verifyOwner()){lock();return;}if(!window.confirm('Remove saved practice for this account from this browser? Unsynced practice will be lost. Cloud records, if any, are not deleted.'))return;
    if(!await store.verifyOwner()){lock();return;}
    if(store.clearLocal()){location.reload();}else $('practiceSaveNote').textContent='Browser data could not be fully cleared. Use your browser settings for this site.';
  };
  const history=await store.list();if(locked||!await store.verifyOwner()){lock();return;}renderHistory(history.rows);
  let complete=history.rows.filter(r=>progress(r.state).complete).length,active=history.rows.length-complete,scope='Recent';
  if(history.cloud){
    const counts=await Promise.allSettled(['completed','active'].map(status=>supabase.from('student_practice_sessions').select('id',{count:'exact',head:true}).eq('student_id',user.id).eq('status',status)));
    if(counts.every(r=>r.status==='fulfilled'&&!r.value.error&&Number.isInteger(r.value.count))){complete=counts[0].value.count;active=counts[1].value.count;scope='';}
  }
  if(locked||!await store.verifyOwner()){lock();return;}
  $('practiceStats').innerHTML=`<div><strong>${complete}</strong><span>${scope} completed</span></div><div><strong>${active}</strong><span>${scope} in progress</span></div><div><strong>${esc(profile.year_level||'1')}</strong><span>School year</span></div>`;
  $('practiceSaveNote').textContent=history.cloud?'Your account keeps up to 50 sets. Starting a new set replaces the oldest completed set when full. Unsynced work stays on this device. Practice scores are not verified assessments.':'Practice is saved in this browser only. Account sync requires approval and an internet connection. Do not rely on this device as a permanent record.';
  await topicsReady;
}
init().catch(error=>{$('practiceGate').hidden=false;$('practiceGate').textContent=error.message||'Your practice could not load. Please refresh or sign in again.';});
