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
  $("feature").hidden = filtered;
  $("allNav").setAttribute("aria-current", filtered ? "false" : "page");
  $("savedNav").setAttribute("aria-current", filtered ? "page" : "false");
  $("heading").textContent = filtered ? "Saved games" : "Play together";
  $("subtitle").textContent = filtered
    ? "Your favourites on this browser."
    : "Race side by side, take turns or challenge the computer.";
  $("online").hidden = filtered;
  $("feature").querySelector(".heart")?.remove();
  $("feature").append(favourite(games[0]));
  const list = games.filter((g) =>
    filtered ? saved.has(g.id) : g !== games[0],
  );
  $("empty").hidden = list.length > 0;
  $("cards").replaceChildren();
  for (const game of list) {
    const card = document.createElement("article");
    const a = document.createElement("a");
    a.href = game.href || "play.html?game=" + game.id;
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
