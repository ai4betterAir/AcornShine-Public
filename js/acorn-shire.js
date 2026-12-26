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
    link.href = 'acornshire/' + (game.href || 'play.html?game=' + encodeURIComponent(game.id));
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
