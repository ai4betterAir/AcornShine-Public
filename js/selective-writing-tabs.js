// The existing skill workshop stays mounted so switching tabs preserves unsaved edits.
(() => {
  'use strict';
  const host = document.querySelector('main.sl-wrap');
  const casual = host?.querySelector('.sl-grid');
  const course = window.NaplanWriting || window.EnglishWriting;
  const bank = course?.topics || window.SelectiveFullTopics;
  if (!casual || !bank) return;
  const minutes = course?.minutes || 30;
  const exam = course?.name || 'Selective';
  const topics = course?.ordered || Object.entries(bank).flatMap(([form, items]) =>
    items.map(([title, situation, task]) => ({ form, title, situation, task })));
  const duration = minutes * 60 * 1000;
  const storageKey = (course?.key || 'acorn:selective') + ':full-writing:v1';
  const $ = selector => host.querySelector(selector);
  const tabs = document.createElement('div');
  tabs.className = 'sw-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Writing mode');
  tabs.innerHTML = `
    <button type="button" role="tab" id="sw-casual" aria-controls="sw-skills">Casual Writing</button>
    <button type="button" role="tab" id="sw-full" aria-controls="sw-test">Full Writing<span id="sw-live" aria-hidden="true"></span></button>`;
  casual.before(tabs);
  casual.id = 'sw-skills';
  casual.setAttribute('role','tabpanel');
  casual.setAttribute('aria-labelledby','sw-casual');

  const full = document.createElement('section');
  full.id = 'sw-test';
  full.setAttribute('role','tabpanel');
  full.setAttribute('aria-labelledby','sw-full');
  full.innerHTML = `
    <aside class="sw-bank">
      <details open>
        <summary>Choose a topic</summary>
        <h2>Full writing topics</h2>
        <select id="sw-form" aria-label="Filter by writing form"></select>
        <input type="search" id="sw-search" placeholder="Search topics…" aria-label="Search full writing topics">
        <div id="sw-total" role="status"></div>
        <div id="sw-list" role="group" aria-label="Available writing tasks"></div>
      </details>
    </aside>
    <article class="sw-paper">
      <div class="sw-stats">
        <div class="sw-clock">
          <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>
          <span>Time left</span> <b role="timer" aria-label="Time left" id="sw-time">${minutes}:00</b>
        </div>
        <span id="sw-count">0 words</span>
      </div>
      <div class="sw-pad">
        <div class="sw-label"><span id="sw-kind"></span><span id="sw-number"></span></div>
        <h2 id="sw-title" tabindex="-1"></h2>
        <p id="sw-situation"></p>
        <p id="sw-task"></p>
        <div id="sw-ready">
          <div class="sw-actions">
            <button type="button" class="sw-primary" id="sw-start">Start ${minutes}-minute test</button>
            <button type="button" id="sw-random">Start a surprise topic</button>
          </div>
          <p class="sw-note">Write one complete response. Your ${minutes} minutes include planning and checking. The timer keeps running if you leave this tab.</p>
          <p class="sw-note">Spellcheck and autocorrect are off. If your keyboard or an extension offers suggestions, switch those off too.</p>
          <p class="sw-note">Original ${exam} practice tasks from Acorn &amp; Shine.</p>
        </div>
        <div id="sw-work" hidden>
          <p id="sw-result" tabindex="-1" hidden></p>
          <div class="sw-line"><label for="sw-answer">Your response</label><span>Spellcheck and autocorrect off</span></div>
          <textarea id="sw-answer" rows="12" aria-describedby="sw-task" placeholder="Write your response here…"
            spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" writingsuggestions="false"
            data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" readonly></textarea>
          <p id="sw-save" class="sw-note"></p>
          <div class="sw-actions">
            <button type="button" class="sw-primary" id="sw-finish">Finish writing</button>
            <button type="button" class="sw-primary" id="sw-download" hidden>Download response</button>
            <button type="button" id="sw-another" hidden>Choose another topic</button>
          </div>
        </div>
        <div class="sw-sr" role="status" id="sw-announce"></div>
      </div>
    </article>
    <dialog id="sw-confirm" aria-labelledby="sw-confirm-title">
      <h2 id="sw-confirm-title">Finish writing early?</h2>
      <p>You won’t be able to edit this response again. The timer is still running.</p>
      <div class="sw-actions">
        <button type="button" id="sw-back" autofocus>Keep writing</button>
        <button type="button" id="sw-end" class="sw-primary">Finish and review</button>
      </div>
    </dialog>`;
  casual.after(full);

  if (course) {
    const print = document.createElement('button');
    print.type = 'button';
    print.id = 'nw-print';
    print.textContent = 'Print prompt';
    print.onclick = () => window.print();
    $('#sw-ready .sw-actions').append(print);
    if (window.NaplanWriting && course.year === '3') {
      const paper = document.createElement('p');
      paper.className = 'sw-note';
      paper.textContent = 'Year 3 NAPLAN writing is done on paper. Print the prompt to practise handwriting, or type here for a live word count.';
      $('#sw-ready').prepend(paper);
    }
  }
  const input = $('#sw-answer');
  const picker = $('.sw-bank details');
  const form = $('#sw-form');
  const search = $('#sw-search');
  const list = $('#sw-list');
  const dialog = $('#sw-confirm');
  const mobile = matchMedia('(max-width: 740px)');
  const setPicker = () => { picker.open = !mobile.matches; };
  mobile.addEventListener('change', setPicker);
  setPicker();

  let current = course?.initial || 0;
  let attempt = null;
  let timer;
  let lastSecond;
  const running = () => attempt && !attempt.finished;
  const format = seconds => [Math.floor(seconds / 60), seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
  const words = text => (text.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’‑-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu) || []).length;
  if (course) course.setupCasual(words, format);
  function count() {
    const n = words(input.value);
    $('#sw-count').textContent = n + (n === 1 ? ' word' : ' words');
  }
  function save() {
    try {
      if (attempt) sessionStorage.setItem(storageKey, JSON.stringify(attempt));
      else sessionStorage.removeItem(storageKey);
      $('#sw-save').textContent = 'Saved in this browser tab. Download a copy before closing it or choosing another topic.';
    } catch {
      $('#sw-save').textContent = 'This tab cannot save your work. Stay on this page and download your response when you finish.';
    }
  }

  function selectTab(isFull, updateURL = true) {
    casual.hidden = isFull;
    full.hidden = !isFull;
    course?.showCasual(!isFull);
    for (const button of tabs.children) {
      const selected = (button.id === 'sw-full') === isFull;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    if (updateURL) {
      const url = new URL(location.href);
      url.hash = isFull ? 'full' : 'casual';
      history.replaceState(null, '', url);
    }
    if (running()) tick();
    if (isFull && !attempt && picker.open) list.scrollTop = entries[current].offsetTop;
    if (course?.ordered && isFull && !attempt) course.writeLocation(current);
  }
  for (const button of tabs.children) {
    button.onclick = () => selectTab(button.id === 'sw-full');
    button.onkeydown = event => {
      const key = event.key;
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(key)) return;
      event.preventDefault();
      const toFull = key === 'End' || (key !== 'Home' && button.id === 'sw-casual');
      selectTab(toFull);
      $(toFull ? '#sw-full' : '#sw-casual').focus();
    };
  }
  window.addEventListener('hashchange', () => selectTab(location.hash === '#full', false));

  function prompt() {
    const topic = topics[current];
    $('#sw-title').textContent = topic.title;
    $('#sw-kind').textContent = topic.form;
    $('#sw-number').textContent = 'Task ' + String(current + 1).padStart(2, '0');
    $('#sw-situation').textContent = topic.situation;
    $('#sw-task').textContent = topic.task;
    course?.illustrate?.(current);
    if (!full.hidden && !attempt) course?.writeLocation?.(current);
  }
  form.add(new Option(course?.ordered ? 'All writing topics' : 'All writing forms', ''));
  for (const name of Object.keys(bank)) form.add(new Option(name, name));
  const entries = topics.map((topic, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    const name = document.createElement('strong');
    name.textContent = topic.title;
    const label = document.createElement('span');
    label.textContent = topic.form;
    button.append(name, label);
    button.onclick = () => {
      if (attempt) return;
      current = i;
      highlight();
      prompt();
      if (mobile.matches) {
        picker.open = false;
        $('#sw-title').focus({preventScroll:true});
        full.scrollIntoView({block:'start'});
      }
    };
    list.append(button);
    return button;
  });
  function highlight() {
    entries.forEach((button, i) => button.setAttribute('aria-pressed', String(current === i)));
  }
  function filter() {
    const term = search.value.trim().toLowerCase();
    const visible = [];
    topics.forEach((t, i) => {
      const match = (!form.value || form.value === t.form) &&
        (t.title + ' ' + t.form + ' ' + t.situation + ' ' + t.task).toLowerCase().includes(term);
      entries[i].hidden = !match;
      if (match) visible.push(i);
    });
    $('#sw-total').textContent = visible.length ? visible.length + ' of ' + topics.length + ' topics' : 'No matches. Try a different search.';
    $('#sw-random').hidden = visible.length < 2;
    if (visible.length && !visible.includes(current)) current = visible[0];
    list.scrollTop = 0;
    highlight();
    prompt();
  }
  form.onchange = search.oninput = filter;

  function clock(sec) {
    $('#sw-time').textContent = format(sec);
    $('.sw-clock').classList.toggle('sw-urgent', !!running() && sec <= 300);
    $('#sw-live').textContent = running() ? ' · ' + format(sec) : '';
  }
  function render() {
    prompt();
    $('.sw-bank').hidden = !!attempt;
    full.classList.toggle('sw-session', !!attempt);
    $('#sw-ready').hidden = !!attempt;
    $('#sw-work').hidden = !attempt;
    $('#sw-result').hidden = $('#sw-another').hidden = $('#sw-download').hidden = !attempt?.finished;
    $('#sw-finish').hidden = !running();
    input.readOnly = !running();
    input.value = attempt?.text || '';
    count();
    if (!attempt) clock(duration / 1000);
    else if (attempt.finished) {
      const left = Math.ceil((attempt.deadline - attempt.finished) / 1000);
      clock(left);
      $('#sw-result').textContent = (left ? 'Finished early.' : 'Time’s up.') +
        ' You used ' + format(duration / 1000 - left) + '. Your response is locked for review.';
    }
  }
  function finish(expired) {
    if (!running()) return;
    clearInterval(timer);
    attempt.finished = expired ? attempt.deadline : Math.min(Date.now(), attempt.deadline);
    if (dialog.open) dialog.close();
    save();
    render();
    $('#sw-announce').textContent = $('#sw-result').textContent;
    if (!full.hidden) $('#sw-result').focus();
  }
  function tick() {
    if (!running()) return;
    const sec = Math.min(duration / 1000, Math.ceil((attempt.deadline - Date.now()) / 1000));
    if (sec <= 0) return finish(true);
    if (sec === lastSecond) return;
    lastSecond = sec;
    clock(sec);
    if ([300,60].includes(sec)) $('#sw-announce').textContent = sec === 300 ? 'Five minutes remaining' : 'One minute remaining';
  }
  function runClock() {
    lastSecond = null;
    clearInterval(timer);
    timer = setInterval(tick, 250);
    tick();
  }
  function start(random) {
    if (attempt) return;
    if (random) {
      const pool = topics.map((_, i) => i).filter(i => i !== current && !entries[i].hidden);
      if (pool.length) current = pool[Math.floor(Math.random() * pool.length)];
    }
    attempt = { title:topics[current].title, deadline:Date.now() + duration, finished:0, text:'' };
    save();
    render();
    runClock();
    full.scrollIntoView({block:'start', behavior:'instant'});
    input.focus({preventScroll:true});
  }
  $('#sw-start').onclick = () => start(false);
  $('#sw-random').onclick = () => start(true);
  input.addEventListener('beforeinput', e => {
    tick();
    if (!running() || e.inputType === 'insertReplacementText') e.preventDefault();
  });
  input.oninput = () => {
    tick();
    if (!running()) {
      input.value = attempt?.text || '';
      return;
    }
    attempt.text = input.value;
    count();
    save();
  };
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);
  $('#sw-finish').onclick = () => {
    tick();
    if (running()) dialog.showModal();
  };
  $('#sw-back').onclick = () => { dialog.close(); input.focus(); };
  $('#sw-end').onclick = () => finish(false);
  $('#sw-another').onclick = () => {
    attempt = null;
    save();
    form.value = search.value = '';
    current = (current + 1) % topics.length;
    filter();
    render();
    setPicker();
    if (!mobile.matches) list.scrollTop = entries[current].offsetTop;
    $('#sw-title').focus({preventScroll:true});
    full.scrollIntoView({block:'start'});
  };
  $('#sw-download').onclick = () => {
    const topic = topics[current];
    const copy = ['Acorn & Shine · ' + exam + ' Writing', topic.title + ' · ' + topic.form,
      topic.situation, topic.task, '', $('#sw-count').textContent,
      'Time used ' + format(Math.floor((duration + attempt.finished - attempt.deadline) / 1000)), '', attempt.text].join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([copy], {type:'text/plain;charset=utf-8'}));
    link.download = exam.replaceAll(' ', '-') + '-Writing-' + (current + 1) + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };

  if (course?.ordered) {
    course.selectActivity = index => {
      if (attempt || !topics[index]) return;
      current = index;
      form.value = search.value = '';
      filter();
    };
  }
  full.hidden = true;
  filter();
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    const i = topics.findIndex(t => t.title === saved?.title);
    if (i >= 0 && Number.isFinite(saved.deadline) && Number.isFinite(saved.finished) && typeof saved.text === 'string') {
      attempt = saved;
      current = i;
      save();
    }
  } catch { /* A blocked storage area still permits a timed test. */ }
  selectTab(location.hash === '#full', false);
  render();
  if (running()) runClock();
})();
