// One course per URL. The timed runner stays mounted while a student practises.
(async () => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const type = document.body.dataset.course;
  const english = type === 'english',
    oc = type === 'oc',
    naplan = type === 'naplan';
  const selective = type === 'selective';
  const query = new URLSearchParams(location.search);
  const grade = oc
    ? '4'
    : naplan
      ? query.get('year') === '5'
        ? '5'
        : '3'
      : /^[K1-6]$/.test(query.get('grade'))
        ? query.get('grade')
        : '1';
  const year = (y) => (y === 'K' ? 'Kindergarten' : 'Year ' + y);
  const name = english
    ? year(grade)
    : oc
      ? 'OC enrichment'
      : naplan
        ? 'NAPLAN ' + year(grade)
        : 'Selective';
  const key = 'acorn:' + type + (english || naplan ? ':' + grade : '');
  const localCourse = window.AcornDeviceProgress.key(key);
  const minutes = naplan
    ? grade === '3'
      ? 40
      : 42
    : selective
      ? 30
      : oc
        ? 25
        : { K: 10, 1: 15, 2: 20, 3: 25, 4: 30, 5: 35, 6: 40 }[grade];
  const host = document.querySelector('main');
  const ink = window.WritingPictures;
  const icons = {
    flag: 'M4 21V4Q8 1 13 4T21 4V15Q17 17 13 15T4 15',
    folder: 'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10H2zM2 10h20',
    pen: 'M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5',
    timer: 'M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 2h4m-2 0v3m6 2 2-2m-8 5v5l3 2',
    book: 'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5Q17 3 12 6v14',
    expand: 'M14 4h6v6M20 4l-7 7M4 14v6h6M4 20l7-7',
    save: 'M3 3h14l4 4v14H3zM7 3v6h9V3M7 21v-8h10v8',
    light: 'M9 17Q9 15 7 13a7 7 0 1 1 10 0q-2 2-2 4zM10 20h4m-3 3h2',
    layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    star: 'M10 2q0 9 8 10-8 1-8 10-1-9-9-10 8-1 9-10M19 2v6m-3-3h6',
    person: 'M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 21a9 7 0 0 1 18 0Z',
    hill: 'M2 20l7-12 5 9 3-5 5 8ZM18 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    talk: 'M12 17H8l-5 3 1-5a7 6 0 1 1 12-5M20 19l1 3-4-2a5 5 0 1 1 3-1',
    lines: 'M3 5h18M3 10h14M3 15h18M3 20h11',
    horn: 'M3 9h6l11-6v16L9 14H3zM9 9v5m-3 0 2 7h4l-2-6',
    down: 'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
    check: 'M3 12l6 6L21 5',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
    off: 'M5 17 12 3l4 8M9 13h5m3 2 3 6M2 22 22 2',
  };
  const icon = (id) =>
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    icons[id] +
    '"/></svg>';
  const make = (tag, text, parent) => {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  };
  function link(parent, text, url) {
    const a = make('a', text, parent);
    a.href = url;
    return a;
  }
  function load(file) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.async = false;
      s.src = 'js/' + file + '.js?v=' + (file === 'writing-timer' ? 'ink1' : 'studio1');
      s.onload = resolve;
      s.onerror = reject;
      document.head.append(s);
    });
  }
  const {draftActivity, writingModes, writingRoute} = await import('./writing-routes.js?v=guided1');
  const workspace = english ? grade : naplan ? 'naplan' + grade : type;
  let store;
  try {
    const {openWritingStore} = await import('./english-writing-store.js?v=sync1');
    store = await openWritingStore(workspace);
  } catch {
    $('loading').textContent = 'Could not open your saved writing. Check your connection or sign in again. ';
    const retry = make('button', 'Try again', $('loading'));
    retry.onclick = () => location.reload();
    link($('loading'), ' Sign in', 'sign-in.html?next=' + encodeURIComponent(location.pathname.slice(1) + location.search));
    return;
  }
  let rows, tasks, groups;
  const phase =
    selective && (query.has('topic') || query.has('draft')) && writingModes.includes(query.get('view'))
      ? query.get('view')
      : 'practice';
  const independent = phase === 'mock';
  if (english || oc) {
    // Only fetch the library for this year. Preserve the original array positions for assignments.
    const libraries = {
      2: ['english2-topics', 'english2-bank', 'english2-stories', 'english2-library', 'english2-writing'],
      4: ['english4-topics', 'english4-bank', 'english4-library', 'english4-writing'],
      6: [
        'year6-texts',
        'year6-writing',
        'year6-challenges',
        'year6-language',
        'year6-extension',
        'year6-library',
      ],
    };
    await Promise.all(
      [
        'english-data',
        'english-writing-topics',
        'english-course-expansion',
        ...(libraries[grade] || []),
      ].map(load),
    );
    window.addEnglishWritingTasks();
    rows = DATA.writing[grade];
    rows = rows.map((r, i) => ({ ...r, art: ink[grade][i], id: i }));
    tasks = rows.map((r) => ({ ...r, form: r.group || r.t, situation: r.prompt, task: r.goal }));
  } else if (naplan) {
    const n = window.NaplanPrompts[grade];
    groups = n.skills.map((s) => s[0]);
    rows = n.skills.flatMap(([t, tip, questions], g) =>
      questions.map((prompt, i) => ({
        t,
        title: t,
        prompt,
        plan: [tip],
        g,
        i,
        art: ink['p' + grade][g * 4 + i],
      })),
    );
    tasks = Object.entries(n.topics)
      .flatMap(([form, items]) =>
        items.map(([title, situation]) => ({
          form,
          title,
          situation,
          task: n.instructions[form],
        })),
      )
      .map((r, i) => ({ ...r, art: ink['n' + grade][i] }));
  } else {
    const { lessons, extraPrompts } = window.SelectiveWritingSkills;
    const titles = [
      'The Sunday bell',
      'A late invitation',
      'The overdue book',
      'One announcement',
      'The lost wallet',
      'The final shot',
      'A generous choice',
      'How much longer?',
      'After the storm',
      'Before opening time',
      'The first train',
      'An uneasy garden',
      'A hidden surprise',
      'A strange noise',
      'A change of mind',
      'The team decision',
      'Before and after',
      'The unexpected guest',
      'A change in the sky',
      'Look closely',
      'A lesson outside',
      'A quiet space',
      'Protect the wetland',
      'Share the oval',
      'Two moods',
      'Into the playground',
      'Three kinds of rain',
      'The old bicycle',
      'The missed bus',
      'Whose bag?',
      'A tiny boat',
      'The empty boxes',
    ];
    groups = lessons.map((l) => l[1]);
    rows = lessons.flatMap(([slug, t, focus, a, b, example, tip], g) =>
      [a, b, ...extraPrompts[g]].map((prompt, i) => ({
        slug,
        t,
        focus,
        prompt,
        example,
        plan: [tip],
        g,
        i,
        title: titles[g * 4 + i],
        art: ink.selective[g * 4 + i],
      })),
    );
    tasks = Object.entries(window.SelectiveFullTopics)
      .flatMap(([form, items]) =>
        items.map(([title, situation, task]) => ({ form, title, situation, task })),
      )
      .map((r, i) => ({ ...r, art: ink.s[i] }));
  }
  const url = new URL(location.href);
  const source = (r, container, box) => {
    container.replaceChildren();
    const passage = (title, body, open = false) => {
      const d = make('details', '', container);
      d.open = open;
      make('summary', title, d);
      if (grade === '6' && window.renderYear6Text) {
        window.renderYear6Text(make('div', '', d), body);
      } else {
        for (const para of body.split('\n\n')) make('p', para, d);
      }
      return d;
    };
    if (r.starter) {
      const d = passage('Passage to edit', r.starter, true);
      if (box) {
        const copy = make('button', 'Copy passage to empty draft', d);
        copy.id = 'copyWritingPassage';
        copy.disabled = !!box.value;
        copy.onclick = () => {
          if (box.value) return;
          box.value = r.starter.split('\n\n')[0];
          box.dispatchEvent(new Event('input'));
          box.focus();
        };
      }
    }
    if ((!english && !oc) || grade === 'K') return;
    const refs = (r.refs || []).map((i) => DATA.reading[grade][i - 1]);
    if (r.source != null) refs.push(window.Year6Texts[r.source]);
    if (r.title === 'Who leads when plans fail?') refs.push(window.Year6Texts[0]);
    if (r.title === 'The story behind a number') refs.push(window.Year6Texts[2]);
    for (const text of refs) passage('Read the source · ' + text.t, text.p);
  };
  const art = (img, r) => {
    img.alt = r.picture ? r.title.split(' · ')[0] : '';
    img.src = 'assets/' + r.art + '.webp';
    img.onerror = () => {
      img.onerror = null;
      img.src = 'assets/writing/pencil.webp';
    };
  };
  document.body.dataset.year = grade;
  document.title = name + ' Writing | Acorn & Shine';
  $('hub').textContent = name;
  $('hub').href = english
    ? 'subject.html?year=' + grade + '&subject=english'
    : naplan
      ? 'naplan.html?year=' + grade
      : type + '.html';
  $('drafts').innerHTML = icon('folder') + (store ? 'My writing' : 'My drafts');
  host.inert = true; // Do not accept edits until the saved text has been restored.
  host.innerHTML = `
    <div class="head"><h1>Writing</h1><div id="switcher"></div></div>
    <section class="sl-grid">
      <aside class="side">
        <details id="picker">
          <summary>Choose a topic</summary>
          <h2>${icon('book')}Writing topics</h2>
          <label class="search">${icon('search')}<input id="find" aria-label="Search topics" placeholder="Search topics…" type="search"></label>
          <div id="lessonGrid" class="sl-list"></div>
          <p id="empty" hidden>No matching topics.</p>
        </details>
      </aside>
      <div class="workspace">
        <article class="hero">
          <img id="scene" alt="">
          <div class="copy"><div class="eyebrow"><span id="writingType"></span><span id="elapsed"></span></div>
          <h2 id="writingTitle" tabindex="-1"></h2>
          <p id="writingPrompt"></p>
          <button id="tips" aria-controls="plan" aria-expanded="false">${icon('light')}Planning tips <span>⌄</span></button></div>
        </article>
        <details class="sheet ex-library" id="explore" hidden><summary>Explore this prompt</summary><div class="explore-body"><img class="ex-photo" alt=""><div><b>Think first</b><p class="ex-try"></p></div></div></details>
        <div id="writingSources" class="sources"></div>
        <section id="plan" class="sheet" hidden>
          <p id="learnText"></p><ol id="writingPlan"></ol>
          <details id="writingExample"><summary>Worked example</summary><p></p></details>
          <div id="writingChallenge"><b>Extra challenge</b><p></p></div>
          <div id="writingChecklist"></div>
        </section>
        <section class="editor" id="casual-editor">
          <div class="line"><label for="writingBox">Your response</label><span id="wordGoalCard"></span>
          <span id="count"><span id="wordCount">0</span> <span id="unit">words</span></span>
          <button class="expand" aria-label="Expand editor">${icon('expand')}</button></div>
          <textarea id="writingBox" placeholder="Start writing here…" aria-describedby="writingPrompt" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" writingsuggestions="false" data-gramm="false" data-enable-grammarly="false"></textarea>
          <div class="actions"><button id="saveWriting">${icon('save')}Save draft</button>
          <span id="writingFeedback" role="status"></span>
          <button id="writingNext" class="primary">Next prompt →</button></div>
        </section>
        <nav id="related" class="sheet" aria-label="Writing activities"></nav>
        <div class="extras" id="extras"></div>
        <p id="writingCloudStatus" role="status"></p>
      </div>
    </section>
    <dialog id="saved" aria-labelledby="draft-title"><form method="dialog"><button aria-label="Close drafts">×</button></form>
    <h2 id="draft-title">My drafts</h2><p id="scope"></p><div id="saved-list"></div></dialog>`;
  if (english || naplan) {
    const select = make('select', '', $('switcher'));
    select.id = 'gradeSelect';
    select.setAttribute('aria-label', 'Writing year');
    for (const y of naplan ? ['3', '5'] : [...'K123456']) select.add(new Option(year(y), y));
    select.value = grade;
    select.onchange = () =>
      location.assign(location.pathname + (naplan ? '?year=' : '?grade=') + select.value + location.hash);
  }
  $('elapsed').setAttribute('role', 'timer');
  const notes = $('writingFeedback'),
    box = $('writingBox'),
    list = $('lessonGrid');
  if (store) {
    const syncNote = $('writingCloudStatus');
    $('casual-editor').append(syncNote);
    syncNote.style.margin = '0 0 10px';
  }
  const picker = $('picker'),
    small = matchMedia('(max-width:740px)');
  const fit = () => {
    picker.open = !small.matches;
  };
  fit();
  small.addEventListener('change', fit);
  const memory = new Map();
  let index = 0,
    group = -1,
    active = false,
    since = 0;
  const cursor = (store?.prefix || localCourse) + ':cursor';
  const draftKey = i => 'draft-' + draftActivity(i, phase);
  const draftTitle = i => rows[i].title + (naplan ? ' · Prompt ' + (rows[i].i + 1) : '');
  function syncDraft(explicit) {
    const d = draft(index);
    store.queue(draftKey(index), {activity:draftActivity(index, phase), topic:draftTitle(index),
      body:d.text, elapsed_ms:d.ms, deadline_ms:null, finished_ms:null}, explicit);
    showProgress();
  }
  function showProgress() {
    if (!store || !english) return;
    const completed = new Set([...store.work.values()].filter(row =>
      row.finished_ms || (!row.deadline_ms && row.body.trim())).map(row => row.activity));
    $('completeCount').textContent = completed.size + '/' + rows.length;
  }
  window.addEventListener('writing-sync', e => {
    if (e.detail === draftKey(index)) $('writingCloudStatus').textContent = store.status(e.detail);
    showProgress();
  });
  const localKey = (r, mode = phase) => window.AcornDeviceProgress.key(
    english
      ? 'skillup-writing-' + grade + '-' + r.id
      : selective
        ? 'acorn-selective-writing:' + r.slug + ':' + (r.i + 3) + ':' + mode
        : key + ':draft:' + r.id);
  function draft(i) {
    if (!memory.has(i)) {
      const k = localKey(rows[i]);
      let d = { text: '', ms: 0 };
      try {
        if (store) {
          const row = store.work.get(draftKey(i));
          if (row) d = {text:row.body, ms:row.elapsed_ms};
        } else if (naplan || english) {
          const saved = JSON.parse(sessionStorage.getItem(localCourse + (naplan ? ':draft:' : ':casual:') + i));
          if (english) d.text = localStorage.getItem(k) || '';
          if (typeof saved?.text === 'string' && Number.isFinite(saved.ms)) d = saved;
        } else d.text = sessionStorage.getItem('unsent:' + k) ?? localStorage.getItem(k) ?? '';
      } catch {}
      memory.set(i, d);
    }
    return memory.get(i);
  }
  const progressKey = window.AcornDeviceProgress.key('skillup-english-' + grade + '-writing');
  function done() {
    try {
      return JSON.parse(localStorage.getItem(progressKey))?.done || [];
    } catch {
      return [];
    }
  }
  function remember() {
    try {
      sessionStorage.setItem(cursor, JSON.stringify({ index, group }));
    } catch {}
  }
  function elapsed() {
    if (!naplan && !english) return;
    const d = draft(index);
    const now = Date.now();
    if (since) d.ms += Math.max(0, now - since);
    if (!d.text) d.ms = 0;
    since = active && !document.hidden && d.text ? now : 0;
    const s = Math.floor(d.ms / 1000);
    $('elapsed').textContent =
      ' · ' + [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':') + ' elapsed';
  }
  function save(explicit = false) {
    const r = rows[index],
      d = draft(index);
    if (explicit && !d.text.trim()) {
      notes.textContent = 'Write something before saving.';
      return false;
    }
    elapsed();
    if (store) {
      if (explicit) syncDraft(true);
      return true;
    }
    try {
      if (english) {
        try {
          sessionStorage.setItem(localCourse + ':casual:' + index, JSON.stringify(d));
        } catch {
          if (!explicit) throw new Error('Session storage unavailable');
        }
      }
      if (naplan) sessionStorage.setItem(localCourse + ':draft:' + index, JSON.stringify(d));
      else if (!explicit) {
        if (!english) sessionStorage.setItem('unsent:' + localKey(r), d.text);
      } else {
        localStorage.setItem(localKey(r), d.text);
        sessionStorage.removeItem('unsent:' + localKey(r));
        if (english) {
          const progress = JSON.parse(localStorage.getItem(progressKey)) || { done: [] };
          if (!progress.done.includes(index)) progress.done.push(index);
          localStorage.setItem(progressKey, JSON.stringify(progress));
          $('completeCount').textContent = progress.done.length + '/' + rows.length;
        }
      }
      if (explicit) notes.textContent = (naplan ? 'Saved in this tab only.' : 'Saved on this device only.') +
        ' Sign in as a student to save across devices.';
      return true;
    } catch {
      notes.textContent = 'Could not save. Copy your work before leaving.';
      return false;
    }
  }
  if (groups) {
    try {
      const restored = JSON.parse(sessionStorage.getItem(cursor));
      if (rows[restored?.index] && [-1, rows[restored.index].g].includes(restored.group)) {
        index = restored.index;
        group = restored.group;
      }
    } catch {}
    if (selective) {
      const g = rows.find((r) => r.slug === query.get('topic'))?.g ?? -1;
      if (g !== group) {
        group = g;
        index = g < 0 ? 0 : g * 4;
      }
      try {
        if (!sessionStorage.getItem(cursor)) {
          const old = JSON.parse(
            sessionStorage.getItem('acorn-writing-last:' + (query.get('topic') || 'mixed') + ':' + phase),
          );
          const found = rows.findIndex((r) => r.slug === old?.id && r.i === old.index);
          if (found >= 0 && (group < 0 || rows[found].g === group)) index = found;
        }
      } catch {}
      if (query.has('prompt') && rows[Number(query.get('prompt'))]?.g === group)
        index = Number(query.get('prompt'));
    }
    const selected = Number(query.get('draft'));
    if (query.has('draft') && Number.isInteger(selected) && rows[selected]) {
      index = selected;
      group = rows[index].g;
    }
  } else {
    const i = Number(query.get('activity')) - 1;
    index = Number.isInteger(i) && rows[i] ? i : grade === '6' && !query.has('activity') ? 6 : 0;
  }
  const names = groups ? ['Mixed prompts', ...groups] : rows.map((r) => r.title);
  const symbols = ['layers', 'star', 'person', 'hill', 'talk', 'lines', 'horn', 'book', 'pen'];
  const buttons = names.map((title, i) => {
    const b = make('button', '', list);
    b.innerHTML = icon(symbols[groups ? i % 9 : 1 + (i % 8)]);
    make('span', title, b);
    b.onclick = () => {
      if (selective && phase !== 'practice') {
        location.assign(
          i
            ? 'selective-writing.html?topic=' + rows[(i - 1) * 4].slug + '&view=practice'
            : 'selective-writing.html',
        );
        return;
      }
      group = groups ? i - 1 : -1;
      choose(groups ? Math.max(0, group * 4) : i);
    };
    return b;
  });
  $('find').oninput = () => {
    const term = $('find').value.trim().toLowerCase();
    buttons.forEach((b, i) => {
      b.hidden = !(names[i] + ' ' + (groups ? '' : rows[i].t + ' ' + rows[i].prompt))
        .toLowerCase()
        .includes(term);
    });
    $('empty').hidden = buttons.some((b) => !b.hidden);
  };
  const nav = $('related'),
    extras = $('extras');
  if (english || oc) {
    if (english) make('span', (store ? 0 : done().length) + '/' + rows.length, nav).id = 'completeCount';
    showProgress();
    const prev = make('button', '← Previous', nav);
    prev.id = 'writingPrev';
    prev.onclick = () => choose(index - 1);
    if (rows.length > 20) {
      const select = make('select', '', nav);
      select.id = 'writingChoice';
      select.setAttribute('aria-label', 'Writing activity');
      let section;
      rows.forEach((r, i) => {
        const title = r.group || 'Original activities';
        if (section?.label !== title) {
          section = make('optgroup', '', select);
          section.label = title;
        }
        section.append(new Option(i + 1 + '. ' + r.title, i));
      });
      select.onchange = () => choose(Number(select.value));
    }
    make('button', 'Clear draft', nav).id = 'clearWriting';
    $('clearWriting').onclick = () => {
      // The tab can contain edits made after the last explicit device save.
      // Undo must put each version back in its own storage location.
      const k = localKey(rows[index]);
      const current = draft(index);
      elapsed();
      const previous = { ...current };
      if (store) {
        if (!current.text) return;
        box.value = current.text = '';
        current.ms = since = 0;
        elapsed();
        count();
        syncDraft(true);
        notes.textContent = 'Draft cleared. ';
        const undo = make('button', 'Undo', notes);
        undo.onclick = () => {
          Object.assign(current, previous);
          box.value = current.text;
          elapsed();
          count();
          syncDraft(true);
          notes.textContent = 'Draft restored.';
          box.focus();
        };
        undo.focus();
        return;
      }
      try {
        const saved = localStorage.getItem(k);
        if (!previous.text && saved === null) return;
        sessionStorage.removeItem(english ? localCourse + ':casual:' + index : 'unsent:' + k);
        localStorage.removeItem(k);
        box.value = current.text = '';
        elapsed();
        count();
        notes.textContent = 'Draft cleared. ';
        const undo = make('button', 'Undo', notes);
        undo.onclick = () => {
          Object.assign(current, previous);
          box.value = previous.text;
          count();
          notes.textContent = '';
          const restored = save();
          try {
            if (saved !== null && localStorage.getItem(k) === null) localStorage.setItem(k, saved);
            if (restored) notes.textContent = 'Draft restored.';
          } catch {
            notes.textContent = 'Draft restored here. Copy it before leaving.';
          }
          box.focus();
        };
        undo.focus();
      } catch {
        notes.textContent = 'Could not clear this draft.';
      }
    };
    if (english) {
      if (grade !== 'K') {
        // Reuse the same 20-question test and return to the current draft on exit.
        window.grade = grade;
        host.classList.add('english-workspace');
        host.querySelector('.workspace').id = 'activityPanel';
        extras.classList.add('workspace-head');
        await load('english-test');
        $('english-test-start').textContent = 'English test · 20 questions';
        for (const skill of ['reading', 'grammar', 'spelling']) {
          link(
            extras,
            skill[0].toUpperCase() + skill.slice(1),
            'english-practice.html?grade=' + grade + '&skill=' + skill,
          ).dataset.skill = skill;
        }
      } else
        link(
          extras,
          'Early writing lesson',
          'early-topic.html?year=K&subject=english&lesson=5&unit=write&mode=learn',
        );
      const send = make('button', 'Share with teachers and parents →', extras);
      send.id = 'sendWriting';
      send.onclick = async () => {
        if (!save(true) || (store && !store.guard())) return;
        const row = rows[index],
          body = box.value.trim();
        const status = store ? notes : $('writingCloudStatus');
        send.disabled = true;
        status.textContent = 'Sending…';
        try {
          const { submitWritingToDashboard } = await import('./writing-cloud.js?v=20260923');
          const result = await submitWritingToDashboard({
            topic: row.title,
            section: name + ' · ' + row.t,
            body,
            wordCount: Number(body.match(/[\p{L}\p{N}]+(?:['’‑-][\p{L}\p{N}]+)*/gu)?.length || 0),
            assignmentId: query.get('assignment') || null,
          });
          if (rows[index] === row) status.textContent = result.ok ? 'Sent to your dashboard.' : result.reason;
        } catch {
          if (rows[index] === row) status.textContent = 'Could not send. Check your draft and try again.';
        } finally {
          send.disabled = false;
        }
      };
    } else make('span', 'Optional Year 4 enrichment outside the OC test.', extras);
  } else if (naplan)
    link(nav, 'Explore ' + year(grade) + ' English →', 'subject.html?year=' + grade + '&subject=english');
  else {
    link(extras, 'Writing vocabulary questions', 'selective-practice.html?stream=writing&vocab=1');
    link(
      extras,
      'Guided feedback workshop',
      'selective-practice.html?stream=writing&vocab=1&workshop=guided',
    );
  }
  const tips = (show) => {
    $('plan').hidden = !show;
    $('tips').setAttribute('aria-expanded', String(show));
  };
  $('tips').onclick = () => tips($('plan').hidden);
  $('saveWriting').onclick = () => save(true);
  function count() {
    const n = (box.value.match(/[\p{L}\p{N}]+(?:['’‑-][\p{L}\p{N}]+)*/gu) || []).length;
    $('wordCount').textContent = n;
    $('unit').textContent = n === 1 ? 'word' : 'words';
    if ($('copyWritingPassage')) $('copyWritingPassage').disabled = !!box.value;
  }
  function choose(i, initial = false) {
    if (!rows[i]) return;
    if (!initial && (naplan || english) && draft(index).text) save();
    since = 0;
    index = i;
    if (!groups && window.WritingCourse) {
      window.WritingCourse.initial = i;
      window.WritingCourse.changed = true;
    }
    const r = rows[i];
    const chosen = groups ? group + 1 : i;
    if (buttons[chosen].hidden) {
      $('find').value = '';
      $('find').oninput();
    }
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(chosen === j)));
    picker.querySelector('summary').textContent = names[chosen] + ' · Change topic';
    list.scrollTop = buttons[chosen].offsetTop - list.offsetTop - list.clientHeight / 3;
    $('writingType').textContent =
      (r.week ? 'WEEK ' + r.week + ' · ' : '') + (naplan ? 'Prompt ' + (r.i + 1) + ' of 4' : r.t);
    $('writingTitle').textContent = r.title;
    $('writingPrompt').textContent = r.prompt;
    art($('scene'), r);
    $('wordGoalCard').textContent = r.goal || '';
    if (english || oc) {
      const explore = $('explore');
      explore.hidden = false;
      explore.open = false;
      art(explore.querySelector('img'), r);
      explore.querySelector('p').textContent =
        (grade === 'K' || Number(grade) <= 2
          ? 'Tell someone your idea first. Who or what will you write about? '
          : 'Who is your reader? What would make them want to keep reading? ') + (r.focus || r.plan[0]);
    }
    $('learnText').textContent =
      r.focus ||
      (grade === 'K' || grade === '1'
        ? 'Say your idea out loud before you write.'
        : 'Who will read your piece? Choose an opening that gives them a reason to keep reading.');
    $('writingPlan').replaceChildren();
    r.plan.forEach((p) => make('li', p, $('writingPlan')));
    $('writingChecklist').replaceChildren();
    for (const p of r.check || []) {
      const label = make('label', ' ' + p, $('writingChecklist'));
      const check = document.createElement('input');
      check.type = 'checkbox';
      label.prepend(check);
    }
    for (const [id, value] of [
      ['writingExample', r.example],
      ['writingChallenge', r.challenge],
    ]) {
      $(id).hidden = !value;
      $(id).querySelector('p').textContent = value || '';
    }
    $('writingExample').open = phase === 'learn';
    tips(phase === 'learn');
    $('tips').hidden = independent;
    $('writingFeedback').textContent = $('writingCloudStatus').textContent = '';
    $('writingCloudStatus').textContent = store
      ? store.status(draftKey(i)) || 'Your draft saves privately to your student account.'
      : 'Sign in as a student before writing to save across devices.';
    box.dataset.lesson = i;
    box.value = draft(i).text;
    source(r, $('writingSources'), box);
    count();
    if (independent) $('writingNext').textContent = 'Finish and review';
    if (selective) {
      nav.replaceChildren();
      const title = make('strong', 'Explore ' + r.t, nav);
      title.insertAdjacentHTML('afterbegin', icon('book'));
      for (const [id, title] of [
        ['learn', 'Learn'],
        ['practice', 'Practice'],
        ['mock', 'Independent writing'],
      ]) {
        const a = link(
          nav,
          title,
          'selective-writing.html?topic=' + r.slug + '&view=' + id + '&prompt=' + index,
        );
        if (id === phase && group >= 0) a.setAttribute('aria-current', 'page');
      }
      if (!initial && phase === 'practice') {
        if (group >= 0) {
          url.searchParams.set('topic', r.slug);
          url.searchParams.set('view', 'practice');
          url.searchParams.set('prompt', i);
        } else for (const p of ['topic', 'view', 'prompt']) url.searchParams.delete(p);
      }
    } else if (!naplan) {
      if ($('writingChoice')) $('writingChoice').value = i;
      $('writingPrev').disabled = !i;
      $('writingNext').disabled = i === rows.length - 1;
      // Don't turn an initial visit to the public writing page into an activity link.
      if (!initial || !english || url.search || url.hash) url.searchParams.set('activity', i + 1);
    }
    if (groups && url.searchParams.has('draft')) url.searchParams.set('draft', i);
    url.hash = location.hash;
    history.replaceState(null, '', url);
    elapsed();
    remember();
    if (!initial && small.matches) {
      picker.open = false;
      $('writingTitle').focus({ preventScroll: true });
      $('scene').parentElement.scrollIntoView({ block: 'start' });
    }
  }
  $('writingNext').onclick = () => {
    if (independent) {
      if (save(true)) {
        tips(true);
        $('writingExample').open = true;
        $('plan').scrollIntoView();
      }
      return;
    }
    const r = rows[index];
    choose(
      !groups
        ? index + 1
        : group >= 0
          ? group * 4 + ((r.i + 1) % 4)
          : ((r.g + 1) % groups.length) * 4 + (r.g === groups.length - 1 ? (r.i + 1) % 4 : r.i),
    );
  };
  box.oninput = () => {
    notes.textContent = '';
    draft(index).text = box.value;
    count();
    save();
    if (store) syncDraft(false);
  };
  box.addEventListener('beforeinput', (e) => {
    if (e.inputType === 'insertReplacementText') e.preventDefault();
  });
  if (naplan || english) {
    setInterval(elapsed, 1000);
    document.addEventListener('visibilitychange', elapsed);
    window.addEventListener('pagehide', () => save());
  }
  $('drafts').onclick = () => {
    const area = $('saved-list');
    area.replaceChildren();
    $('scope').textContent = name + ' · Casual Writing' + (naplan ? ' in this tab' : ' on this device');
    if (store) {
      $('draft-title').textContent = 'My writing';
      $('scope').textContent = name + ' · Private to your account. Only work you send is shared.';
      for (const row of store.conflicts.values()) {
        const details = make('details', '', area);
        make('summary', 'Recover unsaved text · ' + row.topic, details);
        const text = make('textarea', '', details);
        text.readOnly = true;
        text.value = row.body;
        text.rows = 6;
        text.setAttribute('aria-label', 'Unsaved copy');
        text.style.width = '100%';
      }
      make('h3', 'Casual drafts', area);
    }
    rows.forEach((r, i) => {
      if (!draft(i).text.trim()) return;
      const b = make('button', r.title + (naplan ? ' · ' + (r.i + 1) : ''), area);
      b.onclick = () => {
        $('saved').close();
        $('sw-casual').click();
        group = r.g ?? -1;
        $('find').value = '';
        $('find').oninput();
        if (selective && phase !== 'practice')
          location.assign('selective-writing.html?topic=' + r.slug + '&view=' + phase + '&prompt=' + i);
        else choose(i);
      };
    });
    window.WritingCourse?.guided?.addDrafts(area);
    if (store) {
      if (selective) for (const row of store.work.values()) {
        if (row.deadline_ms || row.activity >= 300 || !row.body.trim() || writingModes[Math.floor(row.activity / 100)] === phase) continue;
        const {level, href} = writingRoute(row);
        make('button', level + ' · ' + row.topic, area).onclick = () => location.assign(href);
      }
      if (!area.querySelector('button')) make('p', 'Your drafts will appear here.', area);
      make('h3', 'Full Writing', area).style.marginTop = '1rem';
      const attempts = [...store.work.values()].filter(r => r.deadline_ms)
        .sort((a,b) => b.updated_at.localeCompare(a.updated_at));
      if (!attempts.length) make('p', 'Your timed responses will appear here.', area);
      for (const row of attempts) {
        const label = row.finished_ms || row.deadline_ms <= Date.now() ? 'Review' : 'Resume';
        const date = new Date(row.updated_at).toLocaleString('en-AU',{dateStyle:'short',timeStyle:'medium'});
        const button = make('button', label + ' · ' + row.topic + ' · ' + date, area);
        button.onclick = () => {
          $('saved').close();
          window.WritingCourse.review(row);
        };
      }
    }
    if (!area.childElementCount) make('p', 'No drafts yet. Choose a topic and start writing.', area);
    $('saved').showModal();
  };
  function expand(button, editor) {
    button.onclick = () => {
      const open = editor.classList.toggle('wide');
      document.body.classList.toggle('focused', open);
      button.setAttribute('aria-label', open ? 'Exit expanded editor' : 'Expand editor');
      if (open) editor.querySelector('textarea').focus();
    };
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]'))
      document.querySelector('.wide .expand')?.click();
  });
  expand(document.querySelector('.expand'), $('casual-editor'));
  if (store?.owner) {
    const {importDeviceWriting} = await import('./writing-device-import.js?v=1');
    importDeviceWriting({store,localCourse,localKey,rows,tasks,draftTitle,type,minutes});
    if (store.conflicts.size) {
      const alert = make('p', 'A different copy is on this device. Open My writing to compare it with your saved work.', $('casual-editor'));
      alert.setAttribute('role','status');
    }
  }
  choose(index, true);
  // Older course links point at the topic list, which is collapsed on phones.
  if (english && ['#lessonGrid', '#writingTitle'].includes(location.hash)) {
    const target = $('writingTitle');
    history.replaceState(history.state, '', '#writingTitle');
    requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
      $('scene').parentElement.scrollIntoView({ block: 'start' });
    });
  }
  host.inert = false;
  window.WritingCourse = {
    store,
    name,
    key,
    minutes,
    tasks,
    icon,
    art,
    source,
    expand,
    syncLocation(i) {
      if (groups) return;
      const current = new URL(location.href);
      if (english && i == null && !current.search && !current.hash && index === 0) return;
      current.searchParams.set('activity', (i ?? index) + 1);
      history.replaceState(null, '', current);
    },
    initial: groups ? 0 : index,
    paper: naplan && grade === '3',
    oc,
    showCasual(on) {
      active = on;
      elapsed();
      $('drafts').disabled = !store && !on;
      document.querySelector('.wide .expand')?.click();
    },
  };
  let opened = [];
  window.addEventListener('beforeprint', () => {
    opened = [...document.querySelectorAll('.sources details:not([open])')];
    opened.forEach((d) => (d.open = true));
  });
  window.addEventListener('afterprint', () => opened.forEach((d) => (d.open = false)));
  if (selective) {
    try {
      const {guidedWriting} = await import('./selective-guided.js?v=4');
      window.WritingCourse.guided = guidedWriting(window.WritingCourse);
    } catch (error) {
      console.error(error);
      make('p', 'Guided Writing could not load. Refresh this page to retry.', host);
    }
  }
  await load('writing-timer');
  import('./family-writing.js?v=1').then(m => m.addFamilyButtons(name, store))
    .catch(() => console.warn('Family sharing unavailable'));
})().catch((error) => {
  document.querySelector('main').inert = false;
  console.error(error);
  const status = document.getElementById('loading') || document.createElement('p');
  if (!status.isConnected) document.querySelector('main').prepend(status);
  if (status) status.textContent = 'Could not load the writing activities. Refresh to try again.';
});

