import {writingRoute} from './writing-routes.js?v=guided1';
import {studentAssignmentHref, studentWorkState} from './student-dashboard-model.js';
import { supabase, isSupabaseConfigured, requireUser, getProfile, formatDate } from './supabase-client.js?v=20260921';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function mountBox() {
  if (document.getElementById('writingInbox')) return document.getElementById('writingInbox');
  const host = document.getElementById('insightPanel') || document.getElementById('primaryPanel') || document.querySelector('main');
  if (!host) return null;
  const box = document.createElement('section');
  box.id = 'writingInbox';
  box.innerHTML = '<h3>Student writing</h3><div id="writingInboxList">Loading writing…</div>';
  host.after(box);
  return box;
}

let writingAssignments = [];
let showAssignments;
document.addEventListener('assignment-board-data', ({detail}) => {
  writingAssignments = (detail.rows || []).filter(row => row.subject === 'Writing' ||
    (row.kind === 'activity' && /-writing\.html(?:[?#]|$)/.test(row.resource_url)));
  showAssignments?.();
});

function writingLink(container, href, title, subtitle) {
  const entry = document.createElement(href ? 'a' : 'div');
  if (href) entry.href = href;
  entry.textContent = title;
  const stamp = document.createElement('small');
  stamp.textContent = subtitle;
  entry.append(stamp);
  container.append(entry);
}

async function addPrivateWriting(box, userId) {
  const panel = document.createElement('section');
  panel.id = 'privateWriting';
  panel.className = 'panel';
  panel.innerHTML = `
    <div class="panel-heading"><h2>My writing</h2>
      <a class="primary-link" href="selective-writing.html#full">Open Selective Full Writing →</a>
    </div>
    <div id="writingAssignments" class="writing-list"></div>
    <p><a href="selective-writing.html#guided">Open Selective Guided Writing →</a> Choose a section and select AI feedback to request or reopen its saved check.</p>
    <p>Open a finished Full Writing response in Years 4–6 English, NAPLAN Year 5, OC enrichment and Selective to use AI Writing Coach. A linked parent or guardian can give permission on their dashboard. You still need to check each response for private details.</p>
    <div id="recentWriting" class="writing-list" aria-live="polite">Loading your writing…</div>
    <div id="coachHistory"></div>
    <p>English writing by year </p>`;
  box.querySelector('h3').textContent = 'Writing shared with teachers and parents';
  document.getElementById('metricGrid').after(panel);
  document.addEventListener('dashboard-access-invalidated', () => {
    panel.remove();
    box.remove();
    showAssignments = null;
    writingAssignments = [];
  }, {once:true});
  const assignments = panel.querySelector('#writingAssignments');
  showAssignments = () => {
    assignments.replaceChildren();
    for (const item of writingAssignments.filter(row => row.student_id === userId)) {
      const state = studentWorkState(item);
      const href = item.kind === 'homework' ? 'family-homework.html?id=' + encodeURIComponent(item.id)
        : studentAssignmentHref(item.resource_url,item.id,location.href);
      const label = {waiting:'Open assignment',overdue:'Overdue',completed:'View submission',scheduled:'Scheduled',closed:'Closed'}[state];
      writingLink(assignments,['waiting','overdue','completed'].includes(state) ? href : null,
        'Writing assignment · ' + item.title, label + ' · From ' + item.sender_name);
    }
  };
  showAssignments();
  const history = panel.querySelector('#coachHistory');
  import('./writing-coach.js?v=ink1').then(m => m.addHistory(supabase,userId,history))
    .catch(() => { history.textContent = 'Please reload to open saved feedback.'; });
  const years = panel.lastElementChild;
  for (const grade of 'K123456') {
    const a = document.createElement('a');
    a.href = 'english-writing.html?grade=' + grade;
    a.textContent = grade;
    a.setAttribute('aria-label', grade === 'K' ? 'Kindergarten' : 'Year ' + grade);
    years.append(a);
  }

  const recent = panel.querySelector('#recentWriting');
  let revision = 0;
  async function refresh() {
    const current = ++revision;
    const [pieces, attempts, reviews] = await Promise.all([
      supabase.from('english_writing_work')
        .select('grade,activity,topic,work_key,deadline_ms,finished_ms,updated_at,revision,guided_complete_revision')
        .eq('student_id',userId).or('body.neq."",deadline_ms.not.is.null').order('updated_at',{ascending:false}),
      supabase.rpc('my_selective_attempts'), supabase.rpc('my_guided_reviews')
    ]);
    if (current !== revision || !panel.isConnected || (await supabase.auth.getSession()).data.session?.user.id !== userId) return;
    recent.replaceChildren();
    const rows = pieces.data || [];
    const records = new Map((attempts.data || []).map(a => ['full-' + a.attempt_id, a]));
    const date = value => new Date(value).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'});
    for (const row of rows) {
      if (row.grade.startsWith('homework-')) continue; // Assignment board already links these.
      const timed = !!row.deadline_ms;
      const complete = timed && (row.finished_ms || row.deadline_ms <= Date.now());
      const selective = row.grade === 'selective';
      const {level,href} = writingRoute(row);
      const guided = selective && !timed && row.activity >= 300 && row.activity < 600;
      const reviewed = guided && reviews.data?.some(r=>r.revision_id===row.revision);
      const action = guided ? (row.guided_complete_revision===row.revision?'Completed':'Started') +
        (reviewed?' · AI reviewed':'') : !timed ? 'Continue draft' : complete ? 'Review' : 'Resume';
      const coach = complete && (selective || ['4','5','6','naplan5','oc'].includes(row.grade))
        ? records.get(row.work_key)?.marked ? ' · View AI feedback' : ' · AI Writing Coach' : '';
      writingLink(recent,href,level + ' · ' + row.topic, action + coach + ' · ' + date(row.updated_at));
      records.delete(row.work_key);
    }
    if (records.size) {
      const guidance = document.createElement('p');
      guidance.textContent = 'Earlier attempts have no saved text here. Keep the original browser tab open. For a finished task, choose Recover finished response and use the exact text or the downloaded copy.';
      recent.append(guidance);
    }
    for (const record of records.values()) {
      const label = record.can_restore ? 'Recover finished response' : 'Check the original browser tab';
      const href = 'selective-writing.html' + (record.can_restore ? '?recover=' + record.attempt_id : '') + '#full';
      writingLink(recent, href, 'Selective Full Writing · ' + date(record.started),
        label + ' · Earlier attempt, no account copy');
    }
    if (pieces.error || attempts.error) recent.append('Some tasks could not load. Refresh to try again.');
    else if (!recent.childElementCount) recent.textContent = 'Your saved writing will appear here.';
  }
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && panel.isConnected) refresh(); });
  await refresh();
}

async function init() {
  const demo = new URLSearchParams(location.search).get('demo');
  if (demo === 'student') return;
  // Public dashboard previews must remain accessible even when Supabase is configured.
  // Only real dashboards should call requireUser(), which redirects signed-out users.
  if (demo === 'teacher' || demo === 'parent') {
      const box = mountBox();
      if (box) box.querySelector('#writingInboxList').innerHTML = '<article class="task-card"><div><h3>Screens before bed · Introduction</h3><p>Jordan Lee · 86 words · preview</p><p>An hour of screen light at night steals the next morning’s focus. Screens should stay off in the last hour before bed.</p></div></article>';
    return;
  }
  if (!isSupabaseConfigured || !supabase) {
    if (demo === 'teacher' || demo === 'parent') {
      const box = mountBox();
      if (box) box.querySelector('#writingInboxList').innerHTML = '<article class="task-card"><div><h3>Screens before bed · Introduction</h3><p>Jordan Lee · 86 words · preview</p><p>An hour of screen light at night steals the next morning’s focus. Screens should stay off in the last hour before bed.</p></div></article>';
    }
    return;
  }
  const user = await requireUser();
  if (!user) return;
  const profile = await getProfile(user.id);
  if (profile.status === 'active' && ['parent','student'].includes(profile.role)) {
    import('./family-writing.js?v=2').then(m => m.addFamilyInbox(supabase, user.id, profile.role))
      .catch(() => console.warn('Family writing unavailable'));
  }
  if (profile.role === 'parent' && profile.status === 'active') {
    import('./writing-coach-consent.js?v=guided1').then(m => m.addCoachSettings(supabase,user.id))
      .catch(() => console.warn('Writing coach settings unavailable'));
  }
  const box = mountBox();
  if (!box) return;
  if (profile.role === 'student') {
    if (profile.status === 'active') await addPrivateWriting(box, user.id);
  }
  if (profile.status === 'active' && ['teacher','parent'].includes(profile.role)) {
    const shortcut = document.createElement('button');
    shortcut.type = 'button';
    shortcut.className = 'secondary-button';
    shortcut.textContent = 'View writing homework';
    shortcut.onclick = () => {
      const selector = '#boardSlot button[data-board-filter="writing"]';
      const filter = document.querySelector(selector);
      if (!filter) {
        shortcut.textContent = 'Writing homework unavailable. Refresh the dashboard.';
        return;
      }
      filter.click();
      const selected = document.querySelector(selector);
      selected?.focus({preventScroll:true});
      selected?.scrollIntoView({block:'center'});
    };
    const heading = document.createElement('h4');
    heading.textContent = 'Other writing shared by students';
    box.querySelector('#writingInboxList').before(shortcut,heading);
  }
  let query = supabase.from('writing_pieces').select('id,student_id,topic,section,body,word_count,created_at').order('created_at', { ascending: false }).limit(20);
  const { data, error } = await query;
  if (error) {
    box.querySelector('#writingInboxList').textContent = error.message;
    return;
  }
  const rows = data || [];
  const ids = [...new Set(rows.map((r) => r.student_id))];
  let names = {};
  if (ids.length) {
    const { data: people } = await supabase.from('profiles').select('id,full_name').in('id', ids);
    (people || []).forEach((p) => { names[p.id] = p.full_name; });
  }
  if (!rows.length) {
    box.querySelector('#writingInboxList').innerHTML = profile.role === 'student'
      ? '<p>Writing you share with teachers and parents will appear here.</p>'
      : '<p>No other writing shared yet.</p>';
    return;
  }
  box.querySelector('#writingInboxList').innerHTML = rows.map((r) =>
    `<article class="task-card writing-piece"><div><h3>${esc(r.topic)} · ${esc(r.section)}</h3><p>${esc(names[r.student_id] || 'Student')} · ${r.word_count} words · ${formatDate(r.created_at, true)}</p><pre class="writing-body">${esc(r.body)}</pre></div></article>`
  ).join('');
}

init().catch((err) => {
  const box = mountBox();
  if (box) box.querySelector('#writingInboxList').textContent = err.message || 'Could not load writing.';
});
