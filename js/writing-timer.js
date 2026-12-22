// The existing skill workshop stays mounted so switching tabs preserves unsaved edits.
(() => {
  'use strict';
  const host = document.querySelector('main.sl-wrap');
  const casual = host.querySelector('.sl-grid');
  const course = window.WritingCourse;
  const { tasks: topics, minutes, name: exam, icon } = course;
  const duration = minutes * 60 * 1000;
  const {store} = course;
  let storageKey = (course?.key || 'acorn:selective') + ':full-writing:v1';
  if (course.key !== 'acorn:selective' && !store) {
    storageKey = window.AcornDeviceProgress.key(storageKey);
  }
  // A shared tab may be used by several students. Never restore another
  // student's Selective response after a sign-out or account switch.
  if (!store && course.key === 'acorn:selective' && window.SKILLUP_SUPABASE?.url) {
    const authKey = 'sb-' + new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0] + '-auth-token';
    function account() {
      try { return JSON.parse(localStorage.getItem(authKey))?.user?.id || null; }
      catch { return null; }
    }
    const owner = account();
    if (owner) storageKey += ':' + owner;
    // Storage and the Auth event can both report the same sign-out.
    let changingAccount = false;
    function guard() {
      if (changingAccount || owner === account()) return;
      changingAccount = true;
      document.body.style.display = 'none';
      if (owner) { try { sessionStorage.removeItem(storageKey); } catch {} }
      // device-progress already requested a reload on cross-tab storage changes.
      if (document.documentElement.style.visibility !== 'hidden') location.reload();
    }
    window.addEventListener('storage', e => { if (!e.key || e.key === authKey) guard(); });
    window.addEventListener('pageshow', guard);
    import('./supabase-client.js?v=20260927').then(({supabase}) => {
      supabase?.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT' || event === 'SIGNED_IN') guard();
      });
    }).catch(() => {});
  }
  const $ = (selector) => host.querySelector(selector);
  const tabs = document.createElement('div');
  tabs.className = 'sw-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Writing mode');
  tabs.innerHTML = `
    <button type="button" role="tab" id="sw-casual" aria-controls="sw-skills">${icon('pen')}Casual Writing</button>
    <button type="button" role="tab" id="sw-full" aria-controls="sw-test">${icon('timer')}Full Writing<span id="sw-live" aria-hidden="true"></span></button>`;
  if (course.guided) tabs.insertBefore(course.guided.button, tabs.lastElementChild);
  $('.head').append(tabs);
  casual.id = 'sw-skills';
  casual.setAttribute('role', 'tabpanel');
  casual.setAttribute('aria-labelledby', 'sw-casual');

  const full = document.createElement('section');
  full.id = 'sw-test';
  full.setAttribute('role', 'tabpanel');
  full.setAttribute('aria-labelledby', 'sw-full');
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
      <article class="hero">
        <img id="sw-scene" alt="">
        <div class="copy">
          <div class="eyebrow"><span id="sw-kind"></span> · <span id="sw-number"></span></div>
          <h2 id="sw-title" tabindex="-1"></h2>
          <p id="sw-situation"></p>
          <p id="sw-task"></p>
        </div>
      </article>
      <div class="sources" id="sw-sources"></div>
      <div class="sw-pad">
        <div id="sw-ready">
          <div class="sw-actions">
            <button type="button" class="sw-primary" id="sw-start">Start ${minutes}-minute practice</button>
            <button type="button" id="sw-random">Start a surprise topic</button>
          </div>
          ${course.key === 'acorn:selective' ? (store
            ? '<p class="sw-note">Full Writing saves privately to My writing on your dashboard. Finish to open AI Writing Coach with parent permission.</p>'
            : '<p class="sw-note">This response stays in this tab. <a href="sign-in.html?next=selective-writing.html%23full">Sign in as a student</a> before starting to save to your dashboard and use AI Writing Coach with parent permission.</p>') : ''}
          ${course.key !== 'acorn:selective' ? '<p class="sw-note">' + (store
            ? 'Full Writing saves privately to My writing on your dashboard.'
            : 'Sign in as a student before starting to save across devices. Guest responses stay in this tab.') + '</p>' : ''}
          ${['acorn:english:4','acorn:english:5','acorn:english:6','acorn:naplan:5','acorn:oc'].includes(course.key) ? '<p class="sw-note">Finish a signed-in response to request optional AI Writing Coach feedback with parent permission. Practice marks are unofficial.</p>' : ''}
          <p class="sw-note">Write one complete response. Your ${minutes} minutes include planning and checking. The timer keeps running if you leave this tab.</p>
          <p class="sw-note">Spellcheck and autocorrect are off. If your keyboard or an extension offers suggestions, switch those off too.</p>
          <p class="sw-note">${course.oc ? 'Optional Year 4 enrichment outside the OC test.' : 'Acorn &amp; Shine · ' + exam + ' writing practice'}</p>
        </div>
        <div id="sw-work" hidden>
          <div class="sw-stats">
            <div class="sw-clock">${icon('timer')} Time left <b role="timer" aria-label="Time left" id="sw-time"></b></div>
            <span id="sw-count">0 words</span>
            <span class="off">${icon('off')} Spellcheck and autocorrect off</span>
          </div>
          <div class="editor">
            <p id="sw-result" tabindex="-1" hidden></p>
            <div class="line"><label for="sw-answer">Your response</label>
              <button class="expand" aria-label="Expand editor">${icon('expand')}</button>
            </div>
            <textarea id="sw-answer" rows="12" aria-describedby="sw-task" placeholder="Start writing here…"
              spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" writingsuggestions="false"
              data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" readonly></textarea>
            <div class="actions">
              <span id="sw-save"></span>
              <button type="button" id="sw-download">${icon('down')}Download a copy</button>
              <button type="button" class="primary" id="sw-finish">Finish writing ${icon('check')}</button>
              <button type="button" class="primary" id="sw-another" hidden>Choose another topic</button>
            </div>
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
  host.append(full);

  course.expand($('#sw-work .expand'), $('#sw-work'));
  {
    const print = document.createElement('button');
    print.type = 'button';
    print.id = 'nw-print';
    print.textContent = 'Print prompt';
    print.onclick = () => window.print();
    $('#sw-ready .sw-actions').append(print);
    if (course.paper) {
      const paper = document.createElement('p');
      paper.className = 'sw-note';
      paper.textContent =
        'Year 3 NAPLAN writing is done on paper. Print the prompt to practise handwriting, or type here for a live word count.';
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
  const setPicker = () => {
    picker.open = !mobile.matches;
  };
  mobile.addEventListener('change', setPicker);
  setPicker();

  let current = course.initial;
  let attempt = null;
  let timer;
  let lastSecond;
  const running = () => attempt && !attempt.finished;
  const format = (seconds) =>
    [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
  const words = (text) =>
    (text.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’‑-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu) || []).length;

  function count() {
    const n = words(input.value);
    $('#sw-count').textContent = n + (n === 1 ? ' word' : ' words');
  }
  function showStatus() {
    if (store && attempt) $('#sw-save').textContent = store.status(attempt.key);
  }
  window.addEventListener('writing-sync', showStatus);
  function save() {
    if (store) {
      if (!attempt) return;
      store.queue(attempt.key, {
        activity:current, topic:attempt.title, body:attempt.text,
        elapsed_ms:Math.max(0, duration + (attempt.finished || Date.now()) - attempt.deadline),
        deadline_ms:attempt.deadline, finished_ms:attempt.finished || null,
      }, !!attempt.finished || !attempt.text);
      return;
    }
    try {
      if (attempt) sessionStorage.setItem(storageKey, JSON.stringify(attempt));
      else sessionStorage.removeItem(storageKey);
      $('#sw-save').textContent = '✓ Saved in this tab';
      $('#sw-save').title = 'Download a copy before closing this tab or choosing another topic.';
    } catch {
      $('#sw-save').textContent =
        'This tab cannot save your work. Stay on this page and download your response when you finish.';
    }
  }

  function selectTab(isFull, updateURL = true, guided = false) {
    casual.hidden = isFull || guided;
    full.hidden = !isFull;
    course?.showCasual(!isFull && !guided);
    course.guided?.show(guided);
    for (const button of tabs.children) {
      const selected = button.id === (guided ? 'sw-guided' : isFull ? 'sw-full' : 'sw-casual');
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    if (updateURL) {
      const url = new URL(location.href);
      url.hash = guided ? 'guided' : isFull ? 'full' : 'casual';
      history.replaceState(null, '', url);
    }
    if (running()) tick();
    if (isFull && !attempt && course.changed) {
      form.value = search.value = '';
      filter();
      current = course.initial;
      course.changed = false;
      highlight();
      prompt();
    }
    course.syncLocation(isFull ? current : null);
    if (isFull && !attempt && picker.open) list.scrollTop = entries[current].offsetTop;
  }
  for (const button of tabs.children) {
    button.onclick = () => selectTab(button.id === 'sw-full', true, button.id === 'sw-guided');
    button.onkeydown = (event) => {
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      const all = Array.from(tabs.children);
      const i = all.indexOf(button);
      const next = key === 'End' ? all.at(-1) : key === 'Home' ? all[0] :
        all[(i + (key === 'ArrowLeft' ? -1 : 1) + all.length) % all.length];
      next.click();
      next.focus();
    };
  }
  window.addEventListener('hashchange', () => selectTab(location.hash === '#full', false, !!course.guided && location.hash === '#guided'));

  function prompt() {
    const topic = topics[current];
    $('#sw-title').textContent = topic.title;
    $('#sw-kind').textContent = topic.form;
    $('#sw-number').textContent = 'Task ' + String(current + 1).padStart(2, '0');
    $('#sw-situation').textContent = topic.situation;
    $('#sw-task').textContent = topic.task;
    course.art($('#sw-scene'), topic);
    course.source(topic, $('#sw-sources'));
    if (!full.hidden) {
      course.syncLocation(current);
      if (store) {
        const address = new URL(location.href);
        if (attempt) {
          address.searchParams.delete('recover');
          address.searchParams.set('piece', attempt.key);
        }
        else address.searchParams.delete('piece');
        history.replaceState(null, '', address);
      }
    }
  }
  form.add(new Option('All writing forms', ''));
  for (const name of new Set(topics.map((t) => t.form))) form.add(new Option(name, name));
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
        $('#sw-title').focus({ preventScroll: true });
        full.scrollIntoView({ block: 'start' });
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
      const match =
        (!form.value || form.value === t.form) &&
        (t.title + ' ' + t.form + ' ' + t.situation + ' ' + t.task).toLowerCase().includes(term);
      entries[i].hidden = !match;
      if (match) visible.push(i);
    });
    $('#sw-total').textContent = visible.length
      ? visible.length + ' of ' + topics.length + ' topics'
      : 'No matches. Try a different search.';
    $('#sw-random').hidden = visible.length < 2;
    $('#sw-start').disabled = !visible.length;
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
  // Optional coach. Loading it must never delay the clock, editor or account saving.
  const coachCourse = new Map([
    ['acorn:english:4','year4'], ['acorn:naplan:5','naplan5'], ['acorn:oc','oc'],
    ['acorn:english:5','year5'], ['acorn:english:6','year6'], ['acorn:selective','selective'],
  ]).get(course.key);
  let privacyTools;
  if (coachCourse) import('./writing-privacy.js?v=1').then(module => { privacyTools = module; }).catch(() => {});
  let coachRevision = 0;
  function updateCoach() {
    const revision = ++coachRevision;
    $('#writing-coach')?.remove();
    if (!coachCourse || !attempt || (!attempt.finished && (store || coachCourse !== 'selective'))) return;
    const piece = attempt;
    const topic = topics[current];
    import('./writing-coach.js?v=ink1').then(({mount}) => {
      if (revision !== coachRevision) return;
      return mount({ course:coachCourse, topic, piece, host:$('#sw-work'),
        isCurrent:() => revision === coachRevision && piece === attempt,
        retryTopic:store ? () => {
          if (piece !== attempt || !piece.finished || !store.guard()) return;
          // Keep the completed row intact and return to the same prompt.
          attempt = null;
          form.value = search.value = '';
          filter();
          render();
          picker.open = false;
          $('#sw-start').focus({preventScroll:true});
          full.scrollIntoView({block:'start'});
        } : null,
        savePrivateCopy:store ? body => {
          if (piece !== attempt || !store.guard() || !piece.finished || !piece.key) return false;
          const original = store.work.get(piece.key);
          if (!original?.finished_ms) return false;
          const key = 'full-' + crypto.randomUUID();
          const {activity, topic, elapsed_ms, deadline_ms, finished_ms} = original;
          store.queue(key,{activity,topic,body,elapsed_ms,deadline_ms,finished_ms},true);
          const copy = store.work.get(key);
          if (!copy) return false;
          course.review(copy);
          return true;
        } : null,
        remember:() => { if (!store && attempt === piece) save(); } });
    }).catch(() => {
      if (attempt !== piece || !piece.finished || revision !== coachRevision) return;
      const warning = document.createElement('p');
      warning.id = 'writing-coach';
      warning.textContent = 'The writing coach could not load. You can still download your response.';
      $('#sw-work').append(warning);
    });
  }
  function render() {
    updateCoach();
    prompt();
    $('.sw-bank').hidden = !!attempt;
    full.classList.toggle('sw-session', !!attempt);
    $('#sw-ready').hidden = !!attempt;
    $('#sw-work').hidden = !attempt;
    $('#sw-result').hidden = $('#sw-another').hidden = !attempt?.finished;
    if (attempt?.finished && $('#sw-work').classList.contains('wide')) $('#sw-work .expand').click();
    $('#sw-finish').hidden = !running();
    input.readOnly = !running();
    input.value = attempt?.text || '';
    count();
    if (!attempt) clock(duration / 1000);
    else if (attempt.finished) {
      const left = Math.ceil((attempt.deadline - attempt.finished) / 1000);
      clock(left);
      $('#sw-result').textContent =
        (left ? 'Finished early.' : 'Time’s up.') +
        ' You used ' +
        format(duration / 1000 - left) +
        (store ? '. Your response is locked. Reopen it from My writing.' :
          '. Your response is locked. Download a copy before closing this tab or switching topics.');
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
    if ([300, 60].includes(sec))
      $('#sw-announce').textContent = sec === 300 ? 'Five minutes remaining' : 'One minute remaining';
  }
  function runClock() {
    lastSecond = null;
    clearInterval(timer);
    timer = setInterval(tick, 250);
    tick();
  }
  function start(random) {
    if (attempt || entries[current].hidden) return;
    if (random) {
      const pool = topics.map((_, i) => i).filter((i) => i !== current && !entries[i].hidden);
      if (pool.length) current = pool[Math.floor(Math.random() * pool.length)];
    }
    attempt = { title: topics[current].title, deadline: Date.now() + duration, finished: 0, text: '' };
    if (store) attempt.key = 'full-' + crypto.randomUUID();
    save();
    render();
    runClock();
    full.scrollIntoView({ block: 'start', behavior: 'instant' });
    input.focus({ preventScroll: true });
    if (input.getBoundingClientRect().top > innerHeight - 90) {
      $('.sw-stats').scrollIntoView({ block: 'start' });
    }
  }
  $('#sw-start').onclick = () => start(false);
  $('#sw-random').onclick = () => start(true);
  input.addEventListener('beforeinput', (e) => {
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
    if (!running()) return;
    const message = dialog.querySelector('p');
    message.textContent = 'Finishing locks your response. The timer is still running.';
    const count = words(input.value.trim());
    if (coachCourse && (count < 30 || count > 1500 || input.value.trim().length > 12000)) {
      message.textContent += ' AI Writing Coach needs 30–1,500 words and no more than 12,000 characters. Choose Keep writing to make changes.';
    }
    const issue = privacyTools?.privacyIssue(input.value);
    if (issue) {
      message.textContent += ' ' + privacyTools.describeIssue(issue) + ' Select Keep writing to edit before finishing. You can still finish without using AI.';
    }
    dialog.showModal();
  };
  $('#sw-back').onclick = () => {
    dialog.close();
    input.focus();
  };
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
    $('#sw-title').focus({ preventScroll: true });
    full.scrollIntoView({ block: 'start' });
  };
  $('#sw-download').onclick = () => {
    const topic = topics[current];
    const copy = [
      'Acorn & Shine · ' + exam + ' Writing',
      topic.title + ' · ' + topic.form,
      topic.situation,
      topic.task,
      '',
      $('#sw-count').textContent,
      'Time used ' +
        format(
          Math.floor(
            (duration + (attempt.finished || Math.min(Date.now(), attempt.deadline)) - attempt.deadline) /
              1000,
          ),
        ),
      '',
      attempt.text,
    ].join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([copy], { type: 'text/plain;charset=utf-8' }));
    link.download = exam.replaceAll(' ', '-') + '-Writing-' + (current + 1) + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };

  full.hidden = true;
  filter();
  if (store) {
    $('#sw-save').setAttribute('role', 'status');
    function restore(row) {
      clearInterval(timer);
      current = row.activity;
      attempt = {key:row.work_key, title:row.topic, text:row.body,
        deadline:row.deadline_ms, finished:row.finished_ms || 0};
      showStatus();
    }
    course.review = row => {
      store.flushAll();
      restore(row);
      selectTab(true);
      render();
      if (running()) runClock();
      full.scrollIntoView({block:'start'});
    };
    const timed = [...store.work.values()].filter(row => row.deadline_ms && topics[row.activity])
      .sort((a,b) => b.updated_at.localeCompare(a.updated_at));
    for (const row of timed) {
      if (!row.finished_ms && row.deadline_ms <= Date.now()) {
        restore(row);
        attempt.finished = attempt.deadline;
        save();
      }
    }
    const params = new URLSearchParams(location.search);
    const requested = params.get('piece');
    const latest = timed.find(row => row.work_key === requested) || timed.find(row => !row.finished_ms)
      || (location.hash === '#full' && course.key !== 'acorn:selective' && timed.find(row => row.activity === course.initial));
    attempt = null;
    current = course.initial;
    if (latest) restore(latest);
    if (course.key === 'acorn:selective') {
      import('./selective-recovery.js?v=1').then(({offerRecovery}) =>
        offerRecovery(course, storageKey, params, $('#sw-ready'))
      ).catch(() => {
        if (params.has('recover')) $('#sw-ready').prepend('Could not open recovery. Reload to try again.');
      });
    }
  } else try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    const i = topics.findIndex((t) => t.title === saved?.title);
    if (
      i >= 0 &&
      // Older signed-in attempts used the guest key. Keep them out of the guest editor.
      !(saved.coachId && storageKey === 'acorn:selective:full-writing:v1') &&
      Number.isFinite(saved.deadline) &&
      Number.isFinite(saved.finished) &&
      typeof saved.text === 'string'
    ) {
      attempt = saved;
      current = i;
      save();
    }
  } catch {
    /* A blocked storage area still permits a timed test. */
  }
  selectTab(location.hash === '#full', false, !!course.guided && location.hash === '#guided');
  render();
  if (running()) runClock();
})();
