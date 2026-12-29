import { games } from "./library.js?v=moto1";
const $ = (id) => document.getElementById(id);
const key = "acornshire.favourites.1";
let saved = new Set();
function load() {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(ids)) saved = new Set(ids);
  } catch {}
}
function favourite(game) {
  const button = document.createElement("button");
  button.className = "heart";
  button.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 4 13C-2 6 6-1 12 6c6-7 14 0 8 7Z"/></svg>';
  function sync() {
    button.setAttribute("aria-pressed", saved.has(game.id));
    button.setAttribute("aria-label", "Save " + game.title);
  }
  sync();
  button.onclick = () => {
    const index = [...$("cards").children].indexOf(button.parentElement);
    if (saved.has(game.id)) saved.delete(game.id);
    else saved.add(game.id);
    let message = saved.has(game.id)
      ? game.title + " saved."
      : game.title + " removed from saved games.";
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
    } catch {
      message += " Available only while this page is open.";
    }
    $("status").textContent = message;
    sync();
    if (location.hash === "#saved") {
      render();
      const buttons = $("cards").querySelectorAll("button");
      (
        buttons[Math.min(index, buttons.length - 1)] ||
        $("empty").querySelector("a")
      ).focus();
    }
  };
  return button;
}
function render() {
  const filtered = location.hash === "#saved";
  $("showcase").hidden = filtered;
  $("motacorn-test").hidden = filtered;
  $("allNav").setAttribute("aria-current", filtered ? "false" : "page");
  $("savedNav").setAttribute("aria-current", filtered ? "page" : "false");
  $("heading").textContent = filtered ? "Saved games" : "All games";
  $("subtitle").textContent = filtered
    ? "Your favourites on this browser."
    : "Race side by side, take turns or challenge the computer.";
  $("online").hidden = filtered;
  const list = filtered ? games.filter(game => saved.has(game.id)) : games;
  $("empty").hidden = list.length > 0;
  $("cards").replaceChildren();
  for (const game of list) {
    const card = document.createElement("article");
    const a = document.createElement("a");
    a.href = gameUrl(game);
    a.innerHTML =
      '<img alt=""><div><small></small><h3></h3></div><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 16 12 9 19"/></svg></span>';
    a.querySelector("img").src = game.image;
    a.querySelector("small").textContent = game.tag;
    a.querySelector("h3").textContent = game.title.replace(" and ", " & ");
    card.dataset.id = game.id;
    card.append(a, favourite(game));
    $("cards").append(card);
  }
}
load();
render();
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    load();
    render();
  }
});
window.addEventListener("storage", (e) => {
  if (e.key === key) {
    load();
    render();
  }
});
$("help").onclick = () => document.querySelector("dialog").showModal();

function gameUrl(game) {
  return game.href || 'play.html?game=' + encodeURIComponent(game.id);
}

function mountShowcase(root) {
  if (!root || !games.length) return;
  const guide = document.querySelector('dialog');
  const stage = root.querySelector('.shire-stage');
  const scenes = root.querySelector('.shire-scenes');
  const levels = root.querySelector('.shire-all');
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
    if (paused || hovering || !visible || guide.open || document.hidden || gesture || games.length < 2) return;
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
    levels.hidden = game.id !== 'spoolwing';
    play.setAttribute('aria-label', 'Play ' + label(game));
    for (let i = 0; i < games.length; i++) {
      scenes.children[i].classList.toggle('is-current', i === current);
    }
    schedule();
  }

  games.forEach(game => {
    const scene = document.createElement('div');
    scene.className = 'shire-scene';
    scene.dataset.game = game.id;
    const image = document.createElement('img');
    image.alt = '';
    image.decoding = 'async';
    image.loading = 'lazy';
    image.src = game.image;
    scene.append(image);
    scenes.append(scene);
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
  guide.addEventListener('close', schedule);
  new MutationObserver(schedule).observe(guide, { attributes: true, attributeFilter: ['open'] });
  setPaused(paused);
  select(0);
}

mountShowcase(document.querySelector('.shire-entry'));
