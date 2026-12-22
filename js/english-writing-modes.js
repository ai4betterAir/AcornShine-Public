// The English course owns the guided editor, saved draft IDs, Explore and dashboard.
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const writing = skill === 'writing';
  const route = (year, section, hash = '') => {
    location.assign('english-practice.html?grade=' + year + '&skill=' + section + hash);
  };
  const skillTabs = el('skillTabs');
  skillTabs.addEventListener('click', e => {
    const next = e.target.closest('[data-skill]')?.dataset.skill;
    if (!next || (!writing && next !== 'writing')) return;
    e.stopPropagation();
    if (next !== skill) route(grade, next);
  }, true);
  if (!writing) return;

  const year = grade;
  const name = year === 'K' ? 'Kindergarten' : 'Year ' + year;
  const minutes = {K:10,1:15,2:20,3:25,4:30,5:35,6:40}[year];
  const key = 'acorn:english:' + year;
  const activities = DATA.writing[year];
  const host = document.querySelector('main');
  const workspace = document.querySelector('.english-workspace');
  const editor = el('writingBox');
  const gradePicker = el('gradeSelect');
  const heading = document.createElement('div');
  const home = 'subject.html?year=' + year + '&subject=english';
  const casual = document.createElement('section');
  const initial = Number(params.get('activity')) - 1;
  const byId = new Map();
  document.title = name + ' English Writing | Acorn & Shine';
  document.body.classList.add('ew-page');
  host.classList.add('sl-wrap');
  heading.className = 'ew-heading';
  heading.dataset.duration = minutes + ' minutes including planning and checking';
  heading.innerHTML = '<div><a class="ew-back"></a><h1></h1></div>';
  heading.querySelector('a').href = home;
  heading.querySelector('a').textContent = '← ' + name + ' English';
  heading.querySelector('h1').textContent = name + ' Writing';
  heading.append(gradePicker.closest('label'));
  gradePicker.onchange = () => route(gradePicker.value, 'writing', location.hash === '#full' ? '#full' : '#casual');
  workspace.before(heading);
  casual.className = 'sl-grid';
  workspace.before(casual);
  casual.append(workspace);
  if (year === 'K') {
    document.body.classList.add('ew-k');
    editor.placeholder = 'Write here…';
    el('english-test-start').hidden = true;
  }
  el('englishMark').dataset.fractionDisplay = 'off';
  el('completeCount').dataset.fractionDisplay = 'off';
  const headingRow = document.querySelector('.workspace-head');
  headingRow.querySelector('div:first-child').hidden = true;
  for (const a of workspace.querySelectorAll(':scope > a')) {
    if (!a.hidden) headingRow.prepend(a);
    else a.remove();
  }
  // A sentence prompt and a source passage are different things. Keep the source accessible
  // in both modes without bringing examples, editing tips or draft buttons into a timed task.
  workspace.append(headingRow);
  if (year !== 'K') casual.append(skillTabs);
  const picture = document.createElement('div');
  picture.className = 'ew-picture';
  document.querySelector('.writing-heading').prepend(picture);
  const elapsed = document.querySelector('.writing-badge');
  elapsed.setAttribute('role','timer');
  elapsed.setAttribute('aria-label','Writing time elapsed');
  const promptImage = (host, item) => {
    host.replaceChildren();
    host.hidden = !item.picture;
    if (item.picture) window.EnglishExplore.photo(host,item.picture);
  };
  const directions = document.createElement('p');
  directions.className = 'ew-note';
  directions.textContent = 'Write at your own pace. Spellcheck and autocorrect are off.';
  editor.after(directions);
  editor.addEventListener('beforeinput', event => {
    if (event.inputType === 'insertReplacementText') event.preventDefault();
  });

  const ordered = activities.map(item => ({
    form:item.group || item.t,
    title:item.title,
    situation:item.prompt,
    task:item.goal
  }));
  const topics = Object.fromEntries(ordered.map(item => [item.form, true]));
  const sessionKey = i => key + ':casual:' + i;
  let active = false;
  let current = -1;
  let start = 0;
  let formatter;
  function draft(i) {
    if (!byId.has(i)) {
      let saved;
      try { saved = JSON.parse(sessionStorage.getItem(sessionKey(i))); } catch {}
      byId.set(i, saved && typeof saved.text === 'string' && Number.isFinite(saved.ms)
        ? saved : {text:null, ms:0});
    }
    return byId.get(i);
  }
  function stop() {
    if (!start) return;
    draft(current).ms += Math.max(0, Date.now() - start);
    start = 0;
  }
  function tick() {
    if (current < 0) return;
    if (!active || document.hidden || !editor.value) stop();
    else if (!start) start = Date.now();
    const ms = draft(current).ms + (start ? Date.now() - start : 0);
    elapsed.textContent = formatter(Math.floor(ms / 1000)) + ' elapsed';
  }
  function persist() {
    if (current < 0) return;
    stop();
    const state = draft(current);
    if (state.text !== null) {
      try { sessionStorage.setItem(sessionKey(current),JSON.stringify(state)); } catch {
        el('writingCloudStatus').textContent = 'Use Save draft before leaving this page.';
      }
    }
  }
  function changed() {
    const changedLesson = current !== lesson;
    persist();
    current = lesson;
    const saved = draft(current);
    if (saved.text !== null) editor.value = saved.text;
    if (year === 'K') {
      const tag = el('writingType');
      tag.textContent = tag.textContent.replace('YEAR K','KINDERGARTEN');
      const progress = el('englishMark');
      progress.textContent = progress.textContent.replace('Year K','Kindergarten');
    }
    countWords();
    if (el('copyWritingPassage')) el('copyWritingPassage').disabled = !!editor.value;
    promptImage(picture, activities[current]);
    if (changedLesson && active) window.EnglishWriting.selectActivity?.(current);
    tick();
  }
  function edit() {
    const state = draft(current);
    state.text = editor.value;
    if (!editor.value) { start = 0; state.ms = 0; }
    persist();
    tick();
  }
  function setupCasual(words, format) {
    formatter = format;
    changed();
    editor.addEventListener('input',edit);
    el('clearWriting').addEventListener('click',edit);
    window.addEventListener('pagehide',persist);
    document.addEventListener('visibilitychange',tick);
    setInterval(tick,1000);
    const photo = document.createElement('div');
    photo.id = 'ew-photo';
    el('sw-situation').before(photo);
    const sources = document.createElement('div');
    sources.id = 'ew-sources';
    el('sw-task').after(sources);
    el('sw-answer').placeholder = year === 'K' ? 'Write here…' : 'Write your response here…';
    el('sw-start').textContent = 'Start writing · ' + minutes + ' min';
    el('sw-ready').querySelector('.sw-note').textContent = 'You have ' + minutes +
      ' minutes to plan, write and check your work. The timer keeps running when you leave this tab.';
  }
  function illustrate(i) {
    const activity = activities[i];
    promptImage(el('ew-photo'),activity);
    window.showWritingSource(activity,year,el('ew-sources'));
  }
  function writeLocation(i) {
    if (location.hash !== '#full') return;
    const url = new URL(location.href);
    url.searchParams.set('activity',i+1);
    history.replaceState(null,'',url);
  }
  function showCasual(visible) {
    active = visible;
    if (visible && location.hash === '#full') {
      const url = new URL(location.href);
      url.searchParams.set('activity',lesson+1);
      history.replaceState(null,'',url);
    }
    tick();
  }

  // Expand the activity's reading passages when printing a prompt, then restore the reader's choice.
  let printSources = [];
  window.addEventListener('beforeprint', () => {
    printSources = Array.from(document.querySelectorAll('#ew-sources details:not([open])'));
    for (const source of printSources) source.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const source of printSources) source.open = false;
  });

  window.EnglishWriting = {
    name:name+' English', key, minutes, topics, ordered, changed,
    initial:activities[initial] ? initial : (year === '6' ? 6 : 0),
    showCasual, setupCasual, writeLocation, illustrate
  };
})();
