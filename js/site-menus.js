// One picker for full headers, course menus and dashboard sidebars.
// Keep the original destinations as the last link in each disclosure.
const root = new URL('../', import.meta.url);
const path = name => new URL(name, location.href).href === new URL(name, root).href
  ? name : new URL(name, root).href;
const sheet = document.createElement('link');
sheet.rel = 'stylesheet';
sheet.href = new URL('css/site-menus.css?v=2', root).href;
document.head.append(sheet);

const years = Array.from('K123456');
const subjects = [
  ['maths','Maths'], ['english','English'], ['science','Science'],
  ['general-knowledge','General Knowledge']
];
const exams = [['naplan','NAPLAN'], ['oc','Opportunity Class'], ['selective','Selective School']];
let active;

function link(href, text) {
  const a = document.createElement('a');
  a.href = path(href);
  a.textContent = text;
  return a;
}

function yearLinks(subject) {
  const links = document.createElement('div');
  links.className = subject ? 'subject-years' : 'learn-years';
  for (const y of years) {
    const target = subject ? 'subject.html?subject='+subject+'&year='+y : 'learn.html?year='+y;
    links.append(link(target, y === 'K' ? 'Kindergarten' : 'Year '+y));
  }
  return links;
}

function chooseYear(subject, title, trigger) {
  closeMenu();
  const toggle = trigger.closest('#sidebar')
    ? document.querySelector('#mobileNav[aria-expanded=true], #openMenu[aria-expanded=true]')
    : trigger.closest('header')?.querySelector('.as-mobile-trigger[aria-expanded=true]');
  if (toggle?.id === 'openMenu') document.getElementById('closeMenu').click();
  else if (toggle) toggle.click();
  (toggle || trigger).focus({preventScroll:true});
  const card = document.querySelector('.home-refresh .subject-card[href="subject.html?subject='+subject+'"]');
  if (card) return card.click();
  const dialog = document.createElement('dialog');
  dialog.id = 'subject-year';
  dialog.className = 'as-subject-picker';
  dialog.setAttribute('aria-labelledby','subject-name');
  dialog.innerHTML = '<button type="button" aria-label="Close year selection">×</button><h2 id="subject-name"></h2><p>Choose your year</p>';
  dialog.querySelector('h2').textContent = title;
  dialog.append(yearLinks(subject));
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right ||
      e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  document.body.append(dialog);
  dialog.showModal();
}

function content(trigger, tests, home) {
  const panel = document.createElement('div');
  panel.id = tests ? 'tests-panel' : 'learn-panel';
  panel.setAttribute('role','group');
  panel.setAttribute('aria-label', tests ? 'Test preparation' : 'Learn');
  if (tests) {
    for (const [key,label] of exams) panel.append(link(key+'.html',label));
  } else {
    panel.innerHTML = '<div><strong>Choose your year</strong></div><div><strong>Explore subjects</strong><div class="learn-subjects"></div></div>';
    panel.firstElementChild.append(yearLinks());
    for (const [key,label] of subjects) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-haspopup','dialog');
      const img = document.createElement('img');
      img.alt = '';
      img.src = path('assets/homepage/oak/'+key+'.webp');
      button.append(img,label);
      button.onclick = () => chooseYear(key,label,trigger);
      panel.querySelector('.learn-subjects').append(button);
    }
  }
  const all = link(tests ? 'index.html#pathways' : 'index.html#grades',
    tests ? 'View all tests →' : 'View all years →');
  if (home) all.href = '#grades';
  all.className = 'all-years';
  panel.append(all);
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) requestAnimationFrame(() => {
      if (active?.panel === panel) closeMenu();
    });
  });
  return panel;
}

function positionMenu() {
  if (!active || active.inline) return;
  const {trigger, panel} = active;
  const r = trigger.getBoundingClientRect();
  if (!r.width || r.bottom <= 0 || r.top >= innerHeight) return closeMenu();
  const left = Math.max(8,Math.min(r.left - 16, innerWidth - panel.offsetWidth - 8));
  const below = innerHeight - r.bottom - 14;
  const above = r.top - 14;
  const up = below < Math.min(280, panel.scrollHeight) && above > below;
  panel.style.maxHeight = Math.min(innerHeight - 16, Math.max(180, up ? above : below))+'px';
  panel.style.left = left+'px';
  panel.style.top = Math.max(8,Math.min(innerHeight - panel.offsetHeight - 8,
    up ? r.top - panel.offsetHeight - 6 : r.bottom + 6))+'px';
}

function closeMenu(focus = false) {
  if (!active) return;
  const {trigger, panel} = active;
  active = null;
  trigger.setAttribute('aria-expanded','false');
  trigger.removeAttribute('aria-controls');
  panel.remove();
  if (focus) trigger.focus();
}

function openMenu(trigger, tests) {
  closeMenu();
  const home = !!trigger.closest('.learn-picker');
  const inline = home || !!trigger.closest('.as-menu-open .as-mobile-panel, .rs-menu');
  const panel = content(trigger, tests, home);
  if (!home) panel.className = 'as-site-flyout';
  if (!inline && panel.showPopover) panel.popover = 'manual';
  trigger.after(panel);
  active = {trigger,panel,inline};
  trigger.setAttribute('aria-expanded','true');
  trigger.setAttribute('aria-controls',panel.id);
  if (!inline) panel.showPopover?.();
  positionMenu();
}

function makeTrigger(tests, old) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'as-site-trigger '+(tests ? 'tests-trigger' : 'learn-trigger');
  button.innerHTML = (tests ? 'Tests' : 'Learn')+'<i aria-hidden="true"></i>';
  button.setAttribute('aria-expanded','false');
  if (tests) button.setAttribute('data-australian-pathways','');
  if (old?.id) button.id = old.id;
  if (old?.hasAttribute('aria-current')) button.setAttribute('aria-current',old.getAttribute('aria-current'));
  if (old?.hasAttribute('data-education-hidden')) button.setAttribute('data-education-hidden','');
  button.addEventListener('click', () => {
    if (active?.trigger === button) closeMenu();
    else openMenu(button,tests);
  });
  button.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    openMenu(button,tests);
    active.panel.querySelector('a').focus();
  });
  return button;
}

// Called again if an activity rebuilds its header. Ignore lesson modes and
// standalone year selectors, which have different behaviour from navigation.
export function mountMenus(target, mode) {
  if (active && (!active.trigger.isConnected || !active.panel.isConnected)) closeMenu();
  if (!target || target.querySelector('.learn-trigger') || target.nextElementSibling?.matches('.as-rail-learn')) return;
  if (target.matches('.dashboard-nav') && document.querySelector('.as-rail-learn')) return;
  const items = Array.from(target.querySelectorAll(':scope > a, :scope > .learn-picker > a'));
  const find = re => items.find(a => re.test(a.textContent.trim()));
  const old = find(/^(Learn|Learning|Choose a year)$/i);
  const trigger = makeTrigger(false,old);
  if (old) old.replaceWith(trigger);
  else if (mode === 'as-contact-rail') {
    // Dashboard buttons inside the section list are owned by the dashboard router.
    trigger.classList.add('as-rail-learn');
    if (target.matches('.dashboard-nav')) {
      target.after(trigger);
      // A locked dashboard disables its drawer. Leave public learning accessible.
      const notice = document.getElementById('setupNotice');
      function showPublicMenu() {
        if (notice) notice.after(trigger);
      }
      document.addEventListener('dashboard-access-invalidated',showPublicMenu);
      if (notice && !notice.hidden && document.getElementById('mobileNav')?.disabled) showPublicMenu();
    } else target.prepend(trigger);
  } else {
    const home = find(/^Home$/i);
    if (mode !== 'as-contact-item') trigger.classList.add('as-compact-learn');
    if (home) home.after(trigger);
    else target.insertBefore(trigger, target.querySelector(':scope > .as-contact, :scope > a[href^="sign-in.html"]'));
  }
  const tests = items.find(a => a.getAttribute('href') === 'index.html#pathways' && a.textContent.trim() === 'Tests');
  if (tests) tests.replaceWith(makeTrigger(true,tests));
}

document.addEventListener('keydown', event => {
  if (active && event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeMenu(true);
  }
},true);
function outside(event) {
  if (active && !active.panel.contains(event.target) && !active.trigger.contains(event.target)) closeMenu();
}
document.addEventListener('click', outside, true);
document.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible')) outside(event);
});
document.addEventListener('touchstart', event => {
  if (!event.target.closest('header, #sidebar')) outside(event);
}, {capture:true, passive:true});
window.addEventListener('resize', positionMenu);
document.addEventListener('scroll', event => {
  if (active && !active.panel.contains(event.target)) positionMenu();
}, true);
window.addEventListener('pagehide', () => closeMenu());
matchMedia('(max-width: 860px)').addEventListener('change', () => closeMenu());
