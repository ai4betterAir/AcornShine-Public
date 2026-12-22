// Accessibility is independent of navigation and authentication.
import('./accessibility-core.js').catch(error => console.error('Accessibility setup failed', error));
/* Narrow-screen navigation; preserve desktop navigation and existing links. */
(() => {
  const header = document.querySelector('body > header');
  const nav = header?.querySelector('nav');
  if (!nav || header.classList.contains('as-mobile-ready')) return;
  const mobile = matchMedia('(max-width: 860px)');
  const panel = nav.closest('.nav-menu') || nav;
  let button = header.querySelector('.site-menu-button, .nav-toggle, .home-menu-btn, .menu-toggle, .course-menu, .mobile-nav-toggle');
  const created = !button;
  if (created) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'as-menu-trigger';
    button.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
    panel.parentElement.insertBefore(button, panel);
  }
  if (!panel.id) {
    let id = 'as-mobile-navigation', count = 1;
    while (document.getElementById(id)) id = 'as-mobile-navigation-' + count++;
    panel.id = id;
  }
  button.setAttribute('aria-controls', panel.id);
  if (!nav.hasAttribute('aria-label')) nav.setAttribute('aria-label', 'Main navigation');
  header.classList.add('as-mobile-ready');
  panel.classList.add('as-mobile-panel');
  if (panel !== nav) nav.classList.add('as-mobile-inner');
  button.classList.add('as-mobile-trigger');
  const original = button.classList.contains('site-menu-button');
  let open = false;
  function fitPanel() {
    if (!open) return;
    const room = window.innerHeight - panel.getBoundingClientRect().top - 12;
    panel.style.setProperty('--menu-room', Math.max(60, Math.floor(room)) + 'px');
  }
  function setOpen(value, focus = false) {
    open = value && mobile.matches;
    header.classList.toggle('as-menu-open', open);
    nav.classList.toggle('open', open);
    nav.classList.toggle('site-nav-open', open);
    if (panel !== nav) document.body.classList.toggle('nav-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (created) {
      button.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19L19 5' : 'M3 5h18M3 12h18M3 19h18');
    }
    if (open) {
      header.querySelectorAll('details.account-dropdown[open]').forEach(account => { account.open = false; });
      panel.scrollTop = 0;
      fitPanel();
    }
    if (focus) button.focus();
  }
  function update() {
    if (mobile.matches) {
      button.classList.add('site-menu-button');
      if (getComputedStyle(header).position === 'static') header.classList.add('as-mobile-anchor');
    } else {
      header.classList.remove('as-mobile-anchor');
      if (!original) button.classList.remove('site-menu-button');
    }
    setOpen(false);
  }
  button.addEventListener('click', event => {
    if (!mobile.matches) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setOpen(!open);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) { event.preventDefault(); setOpen(false, true); }
  });
  function dismissOutside(event) {
    if (open && !panel.contains(event.target) && !button.contains(event.target)) setOpen(false);
  }
  // A touch on non-interactive page space may not produce a bubbling click in WebKit.
  document.addEventListener('touchstart', dismissOutside, {capture: true, passive: true});
  document.addEventListener('click', dismissOutside);
  document.addEventListener('focusin', dismissOutside);
  window.addEventListener('resize', fitPanel);
  panel.addEventListener('click', event => {
    if (open && event.target.closest('a[href]')) setOpen(false);
  });
  mobile.addEventListener('change', update);
  update();
})();
