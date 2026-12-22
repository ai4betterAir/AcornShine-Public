// Only site navigation receives Contact Us. Year selectors and activity tabs
// are separate controls. Some lesson renderers replace their entire header.
import {mountMenus} from './site-menus.js?v=1';
const destination = new URL('../contact.html', import.meta.url);
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('../css/contact-navigation.css?v=1',import.meta.url);
if (!document.querySelector('link[href*="contact-navigation.css"]')) document.head.append(css);

function insert(target, mode) {
  mountMenus(target,mode);
  if (target.querySelector('a[href$="contact.html"]')) return;
  const link = document.createElement('a');
  link.href = location.pathname.endsWith('/404.html') || !location.pathname.endsWith('.html')
    ? destination.href : 'contact.html';
  link.textContent = 'Contact Us';
  link.className = 'as-contact ' + mode;
  if (target.classList.contains('dashboard-nav')) link.classList.add('dashboard-resource');
  const account = target.querySelector(':scope > a[href^="sign-in.html"],:scope > button#practiceSignOut');
  target.insertBefore(link,account);
}

function addContact() {
  const rail = document.querySelector('.dashboard-nav, #sidebar .sidebar-end');
  if (rail) return insert(rail, 'as-contact-rail');
  const top = document.querySelector('body > header.rs-top, body > header, #lesson header');
  const menu = top?.querySelector('nav:not([aria-label="Choose year"])');
  if (menu) {
    insert(menu,'as-contact-item');
    if (menu !== watched) {
      watcher.disconnect();
      watcher.observe(menu, {childList:true});
      watched = menu;
    }
    return;
  }
  if (top) {
    insert(top, 'as-contact-shortcut');
    return;
  }
  const controls = document.querySelector('#lesson main .crumb, #lesson .early-hero, main .controls, main .info-hero, main#lesson-fallback, main .intro');
  if (controls) insert(controls,controls.matches('.crumb')?'as-contact-lesson':'as-contact-shortcut');
}
let watched;
const watcher = new MutationObserver(addContact);
addContact();
new MutationObserver(addContact).observe(document.body,{childList:true});
const lesson = document.getElementById('lesson');
if (lesson) {
  new MutationObserver(addContact).observe(lesson,{childList:true});
  Promise.resolve(window.topicLayoutReady).then(addContact,addContact);
}
