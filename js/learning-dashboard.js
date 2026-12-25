import { icon } from './admin-icons.js';
import { studentWorkSummary } from './student-dashboard-model.js';
import { drawAvatar } from './profile-avatar.js';

const byId = id => document.getElementById(id);
const dueDate = new Intl.DateTimeFormat('en-AU', {
  weekday:'short', day:'numeric', month:'short', hour:'numeric', minute:'2-digit'
});
const glyphs = {overview:'grid',work:'submissions',people:'users',journal:'book',progress:'chart',settings:'shield'};

export function prepareWorkspace(profile, user, demo, navigate) {
  const student = profile.role === 'student';
  const teacher = profile.role === 'teacher';
  const roleName = teacher ? 'Teacher' : student ? 'Student' : 'Parent / guardian';
  const year = String(profile.year_level);
  const validYear = /^(K|[1-6])$/.test(year);
  const yearName = year === 'K' ? 'Kindergarten' : 'Year ' + year;
  const heading = byId('pageTitle').textContent;
  const greeting = byId('welcomeText').textContent;
  const detail = {
    work: student ? 'Find your assignments and check what you’ve finished.' : 'Review assignments, deadlines and submitted answers.',
    people: student ? 'Your student ID, classes and connections.' : teacher ? 'Invite students and manage your learning groups.' : 'Connect with a child or create their private registration link.',
    journal: 'See what you’ve tried and choose your next topic.',
    progress: student ? 'See your results by subject and celebrate your milestones.' : 'Review recorded results and print a private report.',
    settings: 'Manage your profile, learning location and account privacy.'
  };
  document.title = roleName + ' dashboard | Acorn & Shine';
  byId('userRole').textContent = roleName + (student && validYear ? ' · ' + yearName : '');
  drawAvatar(byId('railAvatar'), student ? user.user_metadata?.learner_avatar : null, profile.full_name);
  byId('portalSignOut').textContent = demo ? 'Exit preview' : 'Sign out';
  for (const item of document.querySelectorAll('.dashboard-nav [data-section], .dashboard-resource')) {
    item.insertAdjacentHTML('afterbegin', icon(glyphs[item.dataset.section] || item.dataset.icon || 'chart'));
  }
  for (const [name, selector] of [['menu','#mobileNav'],['close','#closeRail'],['calendar','.calendar-icon']]) {
    document.querySelector(selector).innerHTML = icon(name);
  }
  for (const [name, selector] of [['logout','#signOut'],['refresh','#refreshReminders'],['book','.library-link']]) {
    document.querySelector(selector).insertAdjacentHTML('afterbegin',icon(name));
  }
  const learn = byId('learnNow');
  if (student) {
    learn.href = validYear ? 'learn.html?year=' + year : 'index.html#grades';
    learn.textContent = validYear ? 'Explore ' + yearName : 'Choose your year';
    learn.insertAdjacentHTML('afterbegin',icon('book'));
    learn.hidden = false;
  } else {
    const invite = byId('inviteShortcut');
    invite.hidden = false;
    invite.textContent = teacher ? 'Invite a student' : 'Create a child link';
    invite.insertAdjacentHTML('afterbegin',icon('users'));
    const host = byId('studentInvites');
    if (demo) {
      host.hidden = false;
      host.innerHTML = '<details><summary>Private student registration link</summary><p>Sign in to create a private link. The student uses their assigned username and chooses their own password.</p><a class="view-link" href="sign-in.html">Sign in</a></details>';
    }
    invite.onclick = () => {
      navigate('people');
      const details = host.querySelector('details');
      if (!details) return;
      details.open = true;
      details.querySelector('summary').focus();
      details.scrollIntoView({block:'nearest'});
    };
  }
  document.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => navigate(b.dataset.jump));
  byId('overviewSection').addEventListener('click', event => {
    const action = event.target.closest('[data-work-filter]');
    if (!action) return;
    navigate('work');
    const filter = action.dataset.workFilter;
    byId('workSection').querySelector('[data-board-filter="'+filter+'"]')?.click();
  });
  document.addEventListener('dashboard-access-invalidated', () => {
    byId('railAvatar').replaceChildren();
    byId('statusChart').replaceChildren();
    byId('dueNext').replaceChildren();
    byId('learnNow').hidden = byId('inviteShortcut').hidden = true;
    byId('welcomeText').textContent = '';
  }, {once:true});
  return section => {
    document.body.dataset.view = section;
    byId('pageTitle').textContent = section === 'overview' ? heading : document.querySelector('[data-section="'+section+'"]').textContent;
    byId('welcomeText').textContent = detail[section] || greeting;
  };
}

// Only the assignment rows already restricted to the current selection reach this view.
export function updateSnapshot(rows, role) {
  const host = byId('workSnapshot'), chart = byId('statusChart'), next = byId('dueNext');
  chart.replaceChildren();
  next.replaceChildren();
  host.hidden = !rows;
  if (!rows) return;
  const work = studentWorkSummary(rows);
  const total = rows.length;
  const slices = [
    ['completed', 'Submitted', work.completed.length, '#008578'],
    ['waiting', 'To do', work.actionable.length, '#eba633'],
    ['scheduled', 'Scheduled', work.scheduled, '#6379d3'],
    ['closed', 'Closed', work.closed, '#b3c0d3']
  ];
  const ring = document.createElement('div');
  ring.className = 'work-ring';
  ring.innerHTML = '<strong>'+total+'</strong><span>'+(total===1?'assignment':'assignments')+'</span>';
  const list = document.createElement('div');
  list.className = 'ring-key';
  let angle = 0;
  const stops = [];
  for (const [filter, label, count, colour] of slices) {
    const start = angle;
    angle += count * 360 / (total || 1);
    stops.push(colour+' '+start+'deg '+angle+'deg');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.workFilter = filter;
    button.style.setProperty('--swatch',colour);
    button.innerHTML = label + '<strong>'+count+'</strong>';
    list.append(button);
  }
  if (total) ring.style.background = 'conic-gradient('+stops.join(',')+')';
  chart.append(ring,list);

  const time = row => Number.isFinite(Date.parse(row.due_at)) ? Date.parse(row.due_at) : Infinity;
  const item = work.actionable.slice().sort((a,b) => time(a)-time(b))[0];
  const title = document.createElement('h3'), sub = document.createElement('p'), cta = document.createElement('button');
  cta.type = 'button';
  cta.className = 'next-action';
  if (item) {
    title.textContent = item.title || 'Assignment';
    const due = time(item);
    const when = due === Infinity ? 'No due date' : (due < Date.now() ? 'Overdue · ' : 'Due ')+dueDate.format(due);
    sub.textContent = [role==='student' ? item.subject : item.student_name, when].filter(Boolean).join(' · ');
    cta.dataset.workFilter = 'waiting';
    cta.textContent = role === 'student' ? 'Go to my work' : 'Review open work';
  } else {
    title.textContent = work.scheduled ? 'Upcoming assignments' : total ? 'All caught up' : 'No assignments yet';
    sub.textContent = work.scheduled ? 'Check your scheduled work for opening dates.' : role === 'student' ? 'Choose a subject to practise while you wait.' : 'New work will appear here when it’s assigned.';
    cta.dataset.workFilter = work.scheduled ? 'scheduled' : 'all';
    cta.textContent = work.scheduled ? 'See scheduled work' : 'View assignment board';
  }
  cta.insertAdjacentHTML('beforeend',icon('arrow'));
  next.append(title,sub,cta);
}
