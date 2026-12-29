// Use the same eight games and local favourites as the original collection.
import { games } from '../acornshire/js/library.js?v=moto1';

const menu = document.getElementById('community-games');
const shelf = menu.querySelector('.shire-grid');
const target = '#' + menu.id;
const storageKey = 'acornshire.favourites.1';
const cards = new Map();
let saved = new Set();

function syncFavourites() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(ids)) saved = new Set(ids);
  } catch { /* In restricted browsers, favourites last until navigation. */ }
  for (const [id, heart] of cards) heart.setAttribute('aria-pressed', String(saved.has(id)));
}

function populate() {
  for (const game of games) {
    const card = document.createElement('div');
    card.className = 'shire-card';
    const link = document.createElement('a');
    link.href = gameUrl(game);
    const image = document.createElement('img');
    image.src = 'acornshire/' + game.image;
    image.alt = '';
    image.decoding = 'async';
    const title = document.createElement('strong');
    title.textContent = game.title;
    link.append(image, title);

    const heart = document.createElement('button');
    heart.type = 'button';
    heart.setAttribute('aria-label', 'Save ' + game.title);
    heart.textContent = '♥';
    heart.addEventListener('click', () => {
      if (saved.has(game.id)) saved.delete(game.id);
      else saved.add(game.id);
      heart.setAttribute('aria-pressed', String(saved.has(game.id)));
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
    });
    cards.set(game.id, heart);
    card.append(link, heart);
    shelf.append(card);
  }
}

function showGames() {
  if (!cards.size) populate();
  syncFavourites();
  if (!menu.open) menu.showModal();
}

function syncLocation() {
  if (location.hash === target) showGames();
  else if (menu.open) menu.close();
}

for (const link of document.querySelectorAll('a[href="#community-games"]')) {
  link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== target) history.replaceState(history.state, '', target);
    showGames();
  });
}
menu.querySelector('.shire-close').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target !== menu) return;
  const r = menu.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) menu.close();
});
menu.addEventListener('close', () => {
  if (location.hash === target) history.replaceState(history.state, '', location.pathname + location.search);
});
window.addEventListener('hashchange', syncLocation);
window.addEventListener('pageshow', syncLocation);
window.addEventListener('storage', event => { if (event.key === storageKey) syncFavourites(); });
syncLocation();

// The homepage showcase and favourites dialog share the same catalogue and URLs.
function gameUrl(game) {
  return 'acornshire/' + (game.href || 'play.html?game=' + encodeURIComponent(game.id));
}

function mountShowcase(root) {
  if (!root || !games.length) return;
  const stage = root.querySelector('.shire-stage');
  const scenes = root.querySelector('.shire-scenes');
  const choices = root.querySelector('.shire-choices');
  const toggle = root.querySelector('.shire-toggle');
  const title = root.querySelector('.shire-name');
  const play = root.querySelector('.shire-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const label = game => game.id === 'spoolwing' ? 'Spoolwing' : game.title;
  let current = 0;
  let paused = reduced.matches;
  let visible = !('IntersectionObserver' in window);
  let hovering = false;
  let timer;
  let gesture;

  function schedule() {
    clearTimeout(timer);
    if (paused || hovering || !visible || menu.open || document.hidden || gesture || games.length < 2) return;
    timer = setTimeout(() => select(current + 1), 5000);
  }

  function setPaused(value) {
    paused = value;
    toggle.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Start rotation' : 'Pause rotation');
    title.setAttribute('aria-live', paused ? 'polite' : 'off');
    schedule();
  }

  function select(index, manual = false) {
    if (manual) setPaused(true);
    current = (index + games.length) % games.length;
    const game = games[current];
    title.textContent = label(game);
    play.href = gameUrl(game);
    play.setAttribute('aria-label', 'Play ' + label(game));
    for (let i = 0; i < games.length; i++) {
      scenes.children[i].classList.toggle('is-current', i === current);
      choices.children[i].setAttribute('aria-pressed', String(i === current));
    }
    schedule();
  }

  games.forEach((game, index) => {
    const scene = document.createElement('div');
    scene.className = 'shire-scene';
    scene.dataset.game = game.id;
    const image = document.createElement('img');
    image.alt = '';
    image.decoding = 'async';
    image.loading = 'lazy';
    image.src = 'acornshire/' + game.image;
    scene.append(image);
    scenes.append(scene);

    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'shire-choice';
    choice.title = label(game);
    choice.setAttribute('aria-label', 'Show ' + label(game));
    const caption = document.createElement('span');
    caption.textContent = label(game);
    choice.append(image.cloneNode(), caption);
    choice.addEventListener('click', () => select(index, true));
    choices.append(choice);
  });

  root.querySelector('.shire-controls').hidden = games.length < 2;
  for (const arrow of root.querySelectorAll('[data-step]')) {
    arrow.addEventListener('click', () => select(current + Number(arrow.dataset.step), true));
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  root.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    select(current + (event.key === 'ArrowRight' ? 1 : -1), true);
    if (choices.contains(event.target)) choices.children[current].focus({ preventScroll: true });
  });
  root.addEventListener('focusin', event => {
    if (event.target !== toggle && event.target.matches(':focus-visible')) setPaused(true);
  });
  // Hold the target still while someone is deciding whether to play.
  for (const link of root.querySelectorAll('.shire-actions a')) {
    link.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') { hovering = true; schedule(); }
    });
    link.addEventListener('pointerleave', () => { hovering = false; schedule(); });
    link.addEventListener('pointerdown', () => setPaused(true));
  }
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.target.closest('button,a') || event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
    schedule();
  });
  stage.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.5)) select(current + (dx < 0 ? 1 : -1), true);
    else schedule();
  });
  stage.addEventListener('lostpointercapture', () => { gesture = null; schedule(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(root);
  }
  reduced.addEventListener('change', e => { if (e.matches) setPaused(true); });
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('pageshow', schedule);
  menu.addEventListener('close', schedule);
  new MutationObserver(schedule).observe(menu, { attributes: true, attributeFilter: ['open'] });
  setPaused(paused);
  select(0);
}

mountShowcase(document.querySelector('.shire-entry'));
