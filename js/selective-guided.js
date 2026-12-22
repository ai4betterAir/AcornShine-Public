import {addAnnotations} from './coach-annotations.js?v=ink1';
import { privacyIssue, describeIssue } from './writing-privacy.js?v=1';

// The 100 prompt indexes are shared with Full Writing. Blocks 0–2 are
// reserved for the three existing Casual Writing modes.
const labels = ['Introduction', 'Main Body', 'Conclusion'];
const nouns = ['introduction', 'body paragraph', 'conclusion'];
const plural = ['introductions', 'body paragraphs', 'conclusions'];
const activity = (i, part) => 300 + part * 100 + i;
const key = (i, part) => 'draft-' + activity(i, part);
const words = (text) => text.match(/[\p{L}\p{N}]+(?:['’‑-][\p{L}\p{N}]+)*/gu)?.length || 0;
const guides = {
  Story: [
    [
      'Start with an action or detail that makes us wonder what happens next.',
      'On the morning of the final, a second finish line appeared beyond the trees.',
    ],
    [
      'Put a choice in your character’s way. Show what changes after it.',
      'I could hear the cheering behind me. I folded the map into my pocket, turned back and held out a hand to the last runner.',
    ],
    [
      'Return to an earlier detail and show what has changed.',
      'I hung the map beside my medal. It was the only part of the race I wanted to remember.',
    ],
  ],
  'Advice sheet': [
    [
      'Name the reader’s problem and explain how your advice will help.',
      'Sharing one microphone? A little preparation will give both presenters a chance to shine.',
    ],
    [
      'Give a practical step, then explain how to do it and why it works.',
      'Write each question on a card. Deal the cards between you so both hosts know exactly when to speak.',
    ],
    [
      'Finish with one last check your reader can do straight away.',
      'Before you press record, practise the first exchange and listen for any awkward pauses.',
    ],
  ],
  'Persuasive letter': [
    [
      'Open with a question, then tell your reader what you want them to do.',
      'What if the empty shop by the station could give broken toys a second life? I urge the council to open a repair workshop.',
    ],
    [
      'Give one reason, show an example and explain why it matters.',
      'A repair workshop could save families money. A missing wheel need not mean buying a new scooter if a volunteer can show us how to fit a spare.',
    ],
    [
      'Bring your main idea back and ask the reader to take action.',
      'Please open the workshop for a trial term. Let us see how many useful things we can keep out of landfill.',
    ],
  ],
  'Diary entry': [
    [
      'Begin in your own voice with a moment you cannot stop thinking about.',
      'My hands are still shaking. I can hear the applause even though the hall is empty.',
    ],
    [
      'Describe a turning point and show how it felt from the inside.',
      'When the curtain rose I forgot my line. Then my friend tapped our secret rhythm on the stage and the words came back.',
    ],
    [
      'End with a private thought or a change in how you feel.',
      'Tomorrow I will thank her. Tonight I just want to remember that tiny tapping sound.',
    ],
  ],
  Speech: [
    [
      'Address your listeners and give them a reason to care.',
      'Hands up if you have ever stood at the edge of a game, waiting to be picked.',
    ],
    [
      'Use one clear example your audience can picture and explain your point.',
      'On Monday we drew teams from a hat. For once everyone was laughing before the whistle blew, because nobody was picked last.',
    ],
    [
      'Give the audience one memorable action to take.',
      'At lunch today, look to the edge of the oval and invite someone in.',
    ],
  ],
  'Feature article': [
    [
      'Draw the reader in with a scene that introduces your subject.',
      'Before the first bell, an entire kitchen is already at work behind the library.',
    ],
    [
      'Connect a vivid observation to the bigger story.',
      'Each lunch bag carries a small green stamp. It tells volunteers which meals came from vegetables the students grew themselves.',
    ],
    [
      'Return to the opening image with a fresh insight.',
      'When the last bell sounds, the kitchen is quiet. Outside, next term’s lunches are just beginning to sprout.',
    ],
  ],
  Report: [
    [
      'State what was investigated, where and why.',
      'This report examines how students use the library at lunchtime and whether more seats are needed.',
    ],
    [
      'Group related findings and explain what the evidence suggests.',
      'On both wet days every desk was in use by noon. On dry days several remained empty. This suggests the shortage is linked to wet weather.',
    ],
    [
      'Summarise the main finding and give a supported recommendation.',
      'The library needs extra seats on wet days. Folding chairs would meet that need without blocking the aisles during the week.',
    ],
  ],
  Review: [
    [
      'Introduce the work or experience and give your first judgement.',
      'The tiny museum beside the river promised a journey through time. To my surprise, it delivered.',
    ],
    [
      'Evaluate a specific detail and explain its effect on the audience.',
      'Turning the wheel made the model bridge rise slowly. I could finally see how a single person could lift such a heavy structure.',
    ],
    [
      'Give a verdict and say who would enjoy it most.',
      'Visit if you like solving puzzles with your hands. Leave plenty of time for the bridge.',
    ],
  ],
  Discussion: [
    [
      'Introduce the decision and explain why people disagree.',
      'A longer lunch would give children more time to play, but it might mean a later finish. Which matters more to families?',
    ],
    [
      'Weigh a benefit against a drawback using a concrete example.',
      'An extra break could help students return ready to learn. Yet a later bell might leave some children waiting an hour for the next bus.',
    ],
    [
      'Weigh up the strongest points and reach a fair judgement.',
      'A longer lunch is worth a trial if the school can protect the bus connections families depend on.',
    ],
  ],
  Email: [
    [
      'Choose a suitable greeting and explain why you are writing.',
      'Dear Library Team,\nI am writing to ask whether our class can display its book reviews near the entrance.',
    ],
    [
      'Give the details your reader needs to respond.',
      'We have ten short reviews, each on a postcard. We can bring our own display board and collect it at the end of term.',
    ],
    [
      'Make the next step clear and close politely.',
      'Could you let us know by Friday whether the space is available? Thank you for considering our idea.\nKind regards,\nThe reading club',
    ],
  ],
};

export function guidedWriting(course) {
  const { tasks, store, icon } = course;
  const forms = [...new Set(tasks.map((t) => t.form))];
  const button = document.createElement('button');
  button.id = 'sw-guided';
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', 'gw');
  button.innerHTML = icon('book') + 'Guided Writing';
  const panel = document.createElement('section');
  panel.id = 'gw';
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', button.id);
  panel.hidden = true;
  panel.className = 'sl-grid';
  document.querySelector('main.sl-wrap').append(panel);
  const $ = (selector) => panel.querySelector(selector);
  const make = (host, tag, text, cls) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    host.append(el);
    return el;
  };
  const small = matchMedia('(max-width:740px)');
  const drafts = new Map();
  const sessionKey = window.AcornDeviceProgress.key('acorn:selective:guided:v1:');
  const params = new URLSearchParams(location.search);
  let index = Number(params.get('guided'));
  if (!Number.isInteger(index) || !tasks[index]) index = 0;
  let part = Number(params.get('part'));
  if (!Number.isInteger(part) || !labels[part]) part = 0;
  let visible = [],
    generation = 0,
    selected = false;
  const read = (i = index, n = part) => {
    const k = key(i, n);
    if (store) return store.work.get(k)?.body || '';
    if (!drafts.has(k)) {
      try {
        drafts.set(k, sessionStorage.getItem(sessionKey + k) || '');
      } catch {
        drafts.set(k, '');
      }
    }
    return drafts.get(k);
  };
  panel.innerHTML = `
    <aside class="side"><details class="bank"><summary>Writing topics · Change topic</summary>
      <h2>${icon('book')}Writing topics</h2>
      <label class="search">${icon('search')}<input type="search" aria-label="Search guided topics" placeholder="Search topics…"></label>
      <select class="drop" aria-label="Writing form"></select>
      <div class="stat"><b></b><span></span></div><div class="statsMore"></div><div class="track"><i></i></div>
      <div class="topics"></div>
    </details></aside>
    <div class="right">
      <div class="banner"><img class="pic" alt="">
        <div class="desc"><strong></strong><h2 tabindex="-1"></h2><p></p><div class="ask"></div></div>
      </div>
      <section class="workspace">
        <div class="parts" role="group" aria-label="Practise one section">
          ${labels.map((t, i) => '<button>' + icon(['pen', 'lines', 'flag'][i]) + t + '</button>').join('')}
        </div>
        <div class="inner edit">
          <div class="hint">${icon('light')}<span></span><button aria-expanded="false" aria-controls="gw-sample">See example ⌄</button></div>
          <div id="gw-sample" hidden><b>Example technique</b><p></p></div>
          <div class="row title"><h2 id="gw-heading"></h2><select aria-label="Go to paragraph" class="para"></select>
            <span class="count"></span><button class="expand" aria-label="Expand editor">${icon('expand')}</button>
          </div>
          <textarea id="gw-text" aria-labelledby="gw-heading" class="written" placeholder="Start writing here…" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" maxlength="12000"></textarea>
          <div class="minibar"><span role="status"></span><button class="add">＋ Add paragraph</button><button class="view">${icon('book')}View my writing</button></div>
          <div class="stageRow"><span class="stage" role="status"></span><button class="complete">Mark complete</button></div>
          <div class="notice" role="status"></div>
          <div class="footer"><button class="save">${icon('save')}Save draft</button><button class="ai">${icon('star')}AI feedback</button></div>
        </div>
        <div class="inner fb" hidden>
          <div class="row aiTitle">${icon('star')}<h2 tabindex="-1">AI Writing Coach</h2><span></span><b></b></div>
          <div class="taskFit"></div><div class="legend"></div><div class="quote"></div><div class="wa-wrap"></div>
          <div class="feedgrid">
            <div><h3>What worked</h3><p></p></div>
            <div><h3>Try this next</h3><p></p></div>
          </div>
          <section class="sentenceNotes"></section><div class="footer"><button class="revise"></button><button class="ai again">View my writing</button></div>
        </div>
      </section>
    </div>
    <dialog class="review" aria-label="My guided writing"><form method="dialog"><button>Close</button></form><article></article></dialog>
    <dialog class="confirm" aria-labelledby="gw-confirm">
      <h2 id="gw-confirm">AI Writing Coach</h2><p></p>
      <label><input type="checkbox"> I have removed real names, school names, contact details and private information.</label>
      <p>One mark per student every 24 hours across Guided and Full Writing. Off-topic warnings and reopening feedback do not use a mark. Feedback may contain mistakes. <a href="privacy.html#writing-coach" target="_blank" rel="noopener">Privacy and retention</a></p>
      <form method="dialog"><button value="cancel">Cancel</button><button value="check" class="primary" disabled>Check my writing</button></form>
    </dialog>`;
  const picker = $('.bank'),
    form = $('.drop'),
    search = $('.search input'),
    area = $('#gw-text');
  const togglePicker = () => {
    picker.open = !small.matches;
  };
  small.addEventListener('change', togglePicker);
  togglePicker();
  form.add(new Option('All writing forms', ''));
  for (const type of forms) form.add(new Option(type, type));
  form.value = tasks[index].form;
  course.expand($('.expand'), $('.workspace'));
  for (const footer of panel.querySelectorAll('.footer')) {
    make(footer, 'span', '', 'keep');
    make(footer, 'button', 'Next topic →', 'primary next').onclick = () => {
      const found = visible.indexOf(index);
      if (visible.length) choose(visible[(found + 1) % visible.length], part, true);
    };
  }
  function list() {
    const needle = search.value.trim().toLowerCase();
    const box = $('.topics');
    box.replaceChildren();
    visible = [];
    for (const [i, t] of tasks.entries()) {
      if (form.value && form.value !== t.form) continue;
      if (!t.title.toLowerCase().includes(needle)) continue;
      visible.push(i);
      const b = make(box, 'button', '', i === index ? 'topic now' : 'topic');
      b.dataset.topic = i;
      b.setAttribute('aria-pressed', String(i === index));
      const progress = make(b, 'span', '', 'state');
      progress.setAttribute('aria-hidden', 'true');
      make(b, 'b', t.title);
      if (i === index) make(b, 'span', '›', 'arrow');
      b.onclick = () => choose(i, part, true);
    }
    if (!visible.length) make(box, 'p', 'No matching topics. Try another search.');
    progress();
    for (const b of panel.querySelectorAll('.next'))
      b.disabled = !visible.length || (visible.length === 1 && visible[0] === index);
    const current = box.querySelector('.now');
    if (current && !panel.hidden) box.scrollTop = Math.max(0, current.offsetTop - box.clientHeight / 2);
  }
  let reviewed = new Set(), reviewRead = 0;
  const guestDone = k => {
    try { return sessionStorage.getItem(sessionKey + 'done:' + k) === '1'; }
    catch { return false; }
  };
  const stateFor = (i,n) => {
    if (!read(i,n).trim()) return '';
    const k = key(i,n), row = store?.work.get(k);
    const done = store ? !!row?.revision && row.guided_complete_revision === row.revision : guestDone(k);
    return { done, reviewed: !!row?.revision && reviewed.has(row.revision) };
  };
  const describe = state => !state ? 'Not started' :
    (state.done ? 'Completed' : 'Started') + (state.reviewed ? ' · AI reviewed' : '');
  async function refreshReviews() {
    if (!store?.guard() || !selected) return;
    const ticket = ++reviewRead;
    try {
      const {supabase} = await import('./supabase-client.js?v=20260927');
      const {data,error} = await supabase.rpc('my_guided_reviews');
      if (error || ticket !== reviewRead || !store.guard()) return;
      reviewed = new Set(data.map(r=>r.revision_id));
      progress();
    } catch { /* Drafts remain available if the review list is offline. */ }
  }
  const completing = new Set();
  function progress() {
    let started = 0, done = 0, checked = 0;
    for (const b of panel.querySelectorAll('.topic')) {
      const i = Number(b.dataset.topic);
      const flag = stateFor(i,part);
      if (flag) started++;
      if (flag.done) done++;
      if (flag.reviewed) checked++;
      const state = b.firstElementChild;
      state.innerHTML = flag.reviewed ? icon('star') : flag.done ? icon('check') :
        i === index || flag ? icon('pen') : '';
      state.className = 'state ' + (flag.reviewed ? 'reviewed' : flag.done ? 'done' : i === index || flag ? 'here' : 'empty');
      b.title = describe(flag);
      b.setAttribute('aria-label', tasks[i].title + ', ' + b.title);
    }
    $('.stat b').textContent = plural[part][0].toUpperCase() + plural[part].slice(1);
    $('.stat span').textContent = done + ' of ' + visible.length + ' completed';
    $('.statsMore').textContent = (started-done)+' in progress · '+checked+' AI reviewed';
    $('.track i').style.width = (visible.length ? (100 * done) / visible.length : 0) + '%';
    const state = stateFor(index,part);
    $('.stage').textContent = describe(state);
    $('.complete').disabled = !state || completing.has(key(index,part)) || area.readOnly;
    $('.complete').textContent = state.done ? 'Reopen draft' : 'Mark complete';
    $('.edit .ai').innerHTML = icon('star') + (state.reviewed ? 'View feedback' : 'AI feedback');
  }
  $('.complete').onclick = async () => {
    const k = key(index,part), state = stateFor(index,part);
    if (!state || completing.has(k)) return;
    const here = () => selected && key(index,part) === k && (!store || store.guard());
    completing.add(k);
    lastRead++;
    save(true);
    try {
      if (!store) {
        if (state.done) sessionStorage.removeItem(sessionKey+'done:'+k);
        else sessionStorage.setItem(sessionKey+'done:'+k,'1');
      } else {
        if (!store.guard()) return;
        const row = store.work.get(k);
        for (let n=0;n<80 && !store.confirmed(k) && !store.conflicts.has(k);n++)
          await new Promise(r=>setTimeout(r,150));
        if (!store.guard() || store.work.get(k)!==row) return;
        if (!store.confirmed(k)) throw Error();
        const {supabase} = await import('./supabase-client.js?v=20260927');
        const stamp = state.done ? null : row.revision;
        const {data,error} = await supabase.from('english_writing_work')
          .update({guided_complete_revision:stamp}).eq('student_id',store.owner)
          .eq('grade','selective').eq('work_key',k).eq('revision',row.revision)
          .select('guided_complete_revision').maybeSingle();
        if (error || !data || data.guided_complete_revision!==stamp) throw Error();
        if (store.work.get(k)?.revision===row.revision) store.work.get(k).guided_complete_revision=stamp;
      }
      if (here()) $('.notice').textContent = '';
    } catch {
      if (here()) $('.notice').textContent = 'Completion could not be confirmed. Check your saved draft and try again.';
    } finally {
      completing.delete(k);
      if (here()) progress();
    }
  };
  search.oninput = () => {
    if (search.value.trim()) form.value = '';
    list();
  };
  form.onchange = () => {
    search.value = '';
    list();
    if (visible.length && !visible.includes(index)) choose(visible[0], part);
  };
  function status() {
    if (!store) return;
    $('.minibar span').textContent = store.status(key(index, part)) || 'Private student draft';
  }
  window.addEventListener('writing-sync', (e) => {
    if (e.detail === key(index, part)) status();
  });
  function save(urgent) {
    const k = key(index, part);
    const body = area.value;
    if (store) {
      if (!store.guard()) return;
      if (store.conflicts.has(k)) {
        status();
        area.readOnly = true;
        return;
      }
      if (read() !== body)
        store.queue(
          k,
          {
            activity: activity(index, part),
            topic: tasks[index].title + ' · ' + labels[part],
            body,
            elapsed_ms: 0,
            finished_ms: null,
            deadline_ms: null,
          },
          urgent,
        );
      else if (urgent) store.flushAll();
      status();
    } else {
      const changed = read() !== body;
      drafts.set(k, body);
      try {
        if (changed) sessionStorage.removeItem(sessionKey+'done:'+k);
        sessionStorage.setItem(sessionKey + k, body);
        $('.minibar span').textContent = 'Saved in this tab only';
      } catch {
        $('.minibar span').textContent = 'Unable to save. Copy this text before leaving.';
      }
    }
    progress();
  }

  function updateCount() {
    const count = words(area.value);
    $('.count').textContent = count + ' word' + (count === 1 ? '' : 's');
    if (part !== 1) return;
    const chunks = area.value.split(/\n{2,}/);
    if ($('.para').length !== chunks.length) {
      $('.para').replaceChildren();
      chunks.forEach((_, i) => $('.para').add(new Option('Paragraph ' + (i + 1), String(i))));
    }
    $('.para').selectedIndex = area.value.slice(0, area.selectionStart).split(/\n{2,}/).length - 1;
  }
  $('.para').onchange = (e) => {
    const i = e.target.selectedIndex;
    const breaks = [...area.value.matchAll(/\n{2,}/g)];
    const start = i ? breaks[i - 1].index + breaks[i - 1][0].length : 0;
    area.focus();
    area.setSelectionRange(start, breaks[i]?.index ?? area.value.length);
  };
  $('.add').onclick = () => {
    if (area.value.trim() && !/\n\n$/.test(area.value) && area.value.length <= 11998) {
      area.value = area.value.trimEnd() + '\n\n';
      area.dispatchEvent(new Event('input'));
    }
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
    area.scrollTop = area.scrollHeight;
  };
  function syncURL() {
    const url = new URL(location.href);
    url.searchParams.set('guided', index);
    url.searchParams.set('part', part);
    url.hash = 'guided';
    history.replaceState(null, '', url);
  }
  // A second device can save after this page was loaded. Read just the
  // requested section. Never overwrite a keystroke, pending save or conflict.
  let lastRead = 0;
  async function refreshSection() {
    if (!selected || !store || !store.guard() || !$('.fb').hidden || $('.edit .ai').disabled) return;
    const k = key(index, part);
    const previous = store.work.get(k);
    if (store.conflicts.has(k) || (previous && !store.confirmed(k))) return;
    const token = generation;
    const request = ++lastRead;
    const unchanged = () =>
      selected &&
      token === generation &&
      request === lastRead &&
      store.guard() &&
      store.work.get(k) === previous &&
      area.value === (previous?.body || '') &&
      !store.conflicts.has(k);
    try {
      const { supabase } = await import('./supabase-client.js?v=20260927');
      if (!unchanged()) return;
      const { data, error } = await supabase
        .from('english_writing_work')
        .select('*')
        .eq('student_id', store.owner)
        .eq('grade', 'selective')
        .eq('work_key', k)
        .maybeSingle();
      if (!unchanged()) return;
      if (error) throw error;
      if (!data) return;
      if (data.revision === previous?.revision) {
        if (completing.has(k)) return;
        previous.guided_complete_revision = data.guided_complete_revision;
        progress();
        return;
      }
      store.work.set(k, data);
      $('.notice').textContent = '';
      area.value = data.body;
      updateCount();
      progress();
      $('.minibar span').textContent = 'Latest account draft loaded';
    } catch {
      if (unchanged()) $('.minibar span').textContent = 'Could not check for newer drafts. Reopen to retry.';
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { refreshSection(); refreshReviews(); }
  });
  window.addEventListener('focus', () => { refreshSection(); refreshReviews(); });
  let opened = false, reviewTimer;
  function choose(i, n, focus = false) {
    if (store && !store.guard()) return;
    generation++;
    store?.flushAll();
    index = i;
    part = n;
    const t = tasks[i];
    if (selected) syncURL();
    if (form.value && t.form !== form.value) form.value = t.form;
    for (const [pos, b] of [...panel.querySelectorAll('.parts button')].entries()) {
      b.classList.toggle('active', pos === part);
      b.setAttribute('aria-pressed', String(pos === part));
      b.onclick = () => choose(index, pos);
    }
    $('.desc strong').textContent = t.form.toUpperCase();
    $('.desc h2').textContent = t.title;
    $('.desc p').textContent = t.situation;
    $('.ask').textContent = t.task;
    if (selected && $('.pic').dataset.task !== String(i)) {
      $('.pic').dataset.task = String(i);
      course.art($('.pic'), i === 28 ? { art: 'writing/guided-grove' } : t);
    }
    const [tip, example] = guides[t.form][part];
    $('.hint span').textContent = tip;
    $('.hint button').setAttribute('aria-expanded', 'false');
    $('.hint button').textContent = 'See example ⌄';
    $('#gw-sample').hidden = true;
    $('#gw-sample p').textContent = example;
    $('#gw-heading').textContent = 'Your ' + nouns[part];
    $('.para').hidden = $('.add').hidden = part !== 1;
    for (const keep of panel.querySelectorAll('.keep')) keep.textContent = '↻ Keep practising ' + plural[part];
    $('.fb').hidden = true;
    $('.edit').hidden = false;
    $('.notice').textContent = '';
    $('.edit .ai').disabled = false;
    area.readOnly = !!store?.conflicts.has(key(i, n));
    area.value = read();
    area.scrollTop = 0;
    $('.minibar span').textContent = area.value ? 'Saved in this tab only' : 'Guest drafts stay in this tab';
    status();
    updateCount();
    list();
    if (opened) {
      refreshSection();
      // Feedback can arrive on a different device without changing the draft.
      // Coalesce rapid topic switches and reject responses from earlier views.
      clearTimeout(reviewTimer);
      reviewRead++;
      if (store && selected) reviewTimer = setTimeout(refreshReviews, 250);
    }
    opened = true;
    if (small.matches && focus) picker.open = false;
    if (focus) {
      $('.desc h2').focus({ preventScroll: true });
      $('.banner').scrollIntoView({ block: 'nearest' });
    }
  }
  $('.hint button').onclick = (e) => {
    const sample = $('#gw-sample');
    sample.hidden = !sample.hidden;
    e.currentTarget.textContent = sample.hidden ? 'See example ⌄' : 'Hide example ⌃';
    e.currentTarget.setAttribute('aria-expanded', String(!sample.hidden));
  };
  area.oninput = () => {
    generation++;
    $('.edit .ai').disabled = false;
    $('.notice').textContent = '';
    updateCount();
    save(false);
  };
  area.onclick = area.onkeyup = updateCount;
  $('.save').onclick = () => save(true);
  $('.view').onclick = () => {
    const out = $('.review article');
    out.replaceChildren();
    make(out, 'h2', tasks[index].title);
    labels.forEach((label, n) => {
      make(out, 'h3', label);
      make(out, 'p', read(index, n) || 'No writing yet.');
    });
    $('.review').showModal();
  };
  const revise = () => {
    $('.fb').hidden = true;
    $('.edit').hidden = false;
    $('.notice').textContent = '';
    area.focus();
  };
  $('.revise').onclick = revise;
  $('.again').onclick = () => {
    revise();
    $('.view').click();
  };
  function renderNotes(result,text) {
    const quote = $('.quote'), notes = $('.sentenceNotes'), legend = $('.legend');
    quote.replaceChildren();
    notes.replaceChildren();
    legend.replaceChildren();
    const categories = { spelling:'Spelling', grammar:'Grammar', punctuation:'Punctuation', other:'Other' };
    const lines = result.lines || [];
    if (!lines.length) {
      // Older feedback and unmarked responses only contain an evidence quote.
      const at = text.indexOf(result.quote);
      if (at<0) quote.textContent = text;
      else {
        quote.append(text.slice(0,at));
        make(quote,'mark',result.quote);
        quote.append(text.slice(at+result.quote.length));
      }
      return;
    }
    let cursor = 0;
    const targets = new Map();
    const edits = lines.flatMap(l=>l.edits);
    if (edits.length)
      for (const [kind,name] of Object.entries(categories)) make(legend,'mark',name,kind);
    for (const edit of edits) {
      quote.append(text.slice(cursor,edit.start));
      const mark = make(quote,'mark',text.slice(edit.start,edit.end),edit.kind);
      mark.title = categories[edit.kind]+' → '+edit.to;
      mark.tabIndex = 0;
      mark.setAttribute('role','button');
      mark.setAttribute('aria-label',categories[edit.kind] + ', ' + mark.textContent + '. Show suggestion');
      mark.onclick = () => targets.get(edit)?.focus();
      mark.onkeydown = e => {
        if (e.key==='Enter' || e.key===' ') { e.preventDefault(); mark.click(); }
      };
      cursor = edit.end;
    }
    quote.append(text.slice(cursor));
    make(notes,'h3','Sentence by sentence');
    for (const [i,line] of lines.entries()) {
      const row = make(notes,'div','','sentence');
      make(row,'b','Sentence '+(i+1));
      const sentence = text.slice(line.start,line.end);
      make(row,'p',sentence,'original');
      if (line.edits.length) {
        let revised = sentence;
        for (const edit of [...line.edits].reverse())
          revised = revised.slice(0,edit.start-line.start)+edit.to+revised.slice(edit.end-line.start);
        make(row,'p','Try this — '+revised,'alternative');
        for (const edit of line.edits) {
          const why = make(row,'p','');
          why.tabIndex = -1;
          targets.set(edit,why);
          make(why,'mark',categories[edit.kind],edit.kind);
          why.append(' '+text.slice(edit.start,edit.end)+' → '+edit.to+' · '+edit.why);
        }
      } else make(row,'p',line.tip || 'Read this sentence aloud and check how it connects to your main idea.');
    }
  }
  function feedback(result, text) {
    const off = result.outcome === 'off_topic';
    if (!off && store) {
      reviewRead++;
      reviewed.add(store.work.get(key(index,part)).revision);
      progress();
    }
    $('.notice').textContent = '';
    $('.aiTitle span').textContent = labels[part] + ' feedback';
    $('.aiTitle b').textContent = off ? 'Off topic' : result.mark + ' / 10';
    $('.taskFit').textContent = off ? 'No mark used. Revise this section and try again.' :
      result.outcome==='partial' ? 'Partly on topic · Check the task and the writing form.' : '';
    const wrap = $('.wa-wrap');
    wrap.replaceChildren();
    const legacy = !off && !result.lines && Array.isArray(result.suggestions);
    wrap.hidden = !legacy;
    $('.quote').hidden = $('.feedgrid').hidden = legacy;
    renderNotes(result,text);
    if (legacy) addAnnotations(wrap,result,text,result.strength+' '+result.next_step);
    $('.feedgrid h3').textContent = off ? 'Check the topic' : 'What worked';
    $('.feedgrid p').textContent = result.reason || result.strength;
    $('.feedgrid div+div p').textContent = result.next_step;
    $('.revise').textContent = 'Revise ' + nouns[part];
    $('.edit').hidden = true;
    $('.fb').hidden = false;
    $('.aiTitle h2').focus();
  }
  const confirm = $('.confirm');
  const check = confirm.querySelector('input');
  const send = confirm.querySelector('.primary');
  check.onchange = () => {
    send.disabled = !check.checked;
  };
  function permission() {
    check.checked = false;
    send.disabled = true;
    confirm.returnValue = '';
    confirm.querySelector('p').textContent =
      'Send this task and your ' +
      labels[part].toLowerCase() +
      ' section to Groq or Cloudflare for feedback and a second review? Processing may take place overseas. Feedback may include excerpts for up to 30 days.';
    confirm.showModal();
    return new Promise((resolve) =>
      confirm.addEventListener('close', () => resolve(confirm.returnValue === 'check' && check.checked), {
        once: true,
      }),
    );
  }
  async function ask() {
    const notice = $('.notice');
    const text = area.value.trim();
    if (!store) {
      notice.textContent =
        'Sign in as a student and ask a linked parent to give or extend permission. Copy your guest writing before signing in. ';
      make(notice, 'a', 'Sign in').href = 'sign-in.html?role=student';
      return;
    }
    if (!store.guard()) return;
    if (words(text) < 10 || words(text) > 1500 || text.length > 12000) {
      notice.textContent = 'Use 10 to 1,500 words and up to 12,000 characters for AI feedback.';
      return;
    }
    const issue = privacyIssue(text);
    if (issue) {
      notice.textContent = describeIssue(issue);
      return;
    }
    save(true);
    const token = ++generation;
    const k = key(index, part);
    const valid = () => selected && token === generation && store.guard();
    const t = tasks[index];
    const request = {
      mode: 'guided',
      course: 'guided',
      section: labels[part],
      task: [t.title, t.form, t.situation, t.task],
      text,
    };
    $('.edit .ai').disabled = true;
    try {
      notice.textContent = 'Checking your saved section…';
      for (let n = 0; n < 80 && valid() && !store.confirmed(k) && !store.conflicts.has(k); n++)
        await new Promise((resolve) => setTimeout(resolve, 200));
      if (!valid()) return;
      if (!store.confirmed(k)) throw Error('Wait for your account save to finish before requesting a check.');
      request.id = store.work.get(k).revision;
      const { supabase } = await import('./supabase-client.js?v=20260927');
      async function call(action) {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!valid() || session?.user.id !== store.owner) throw Error('Please sign in again.');
        const { error, data } = await supabase.functions.invoke('writing-feedback', {
          body: { ...request, action, confirmed: action === 'check' },
        });
        if (error) {
          const info = await error.context?.json?.().catch(() => null);
          if (info?.code === 'consent')
            throw Error(
              'Ask your linked parent to choose Give permission or Extend permission under AI Writing Coach on their dashboard.',
            );
          throw Error(info?.error || 'The coach is unavailable. Your draft is safe. Please try again.');
        }
        return data?.feedback;
      }
      let result = await call('ready');
      if (!valid()) return;
      if (!result) {
        notice.textContent = '';
        if (!(await permission()) || !valid()) return;
        notice.textContent = 'Reading your ' + nouns[part] + '…';
        result = await call('check');
      }
      if (!result) throw Error('No assessment was received. Please try again.');
      if (valid()) feedback(result, text);
    } catch (error) {
      if (valid()) notice.textContent = error.message;
    } finally {
      if (valid()) $('.edit .ai').disabled = false;
    }
  }
  $('.edit .ai').onclick = ask;
  return {
    button,
    show(on) {
      if (!on && selected) {
        clearTimeout(reviewTimer);
        reviewRead++;
        generation++;
        store?.flushAll();
      }
      if (on) document.getElementById('drafts').disabled = false;
      selected = on;
      panel.hidden = !on;
      if (on) { if (!opened) refreshReviews(); choose(index, part); }
    },
    addDrafts(host) {
      let heading;
      tasks.forEach((task, i) =>
        labels.forEach((label, n) => {
          if (!read(i, n).trim()) return;
          if (!heading) heading = make(host, 'h3', 'Guided Writing');
          make(host, 'button', task.title + ' · ' + label + ' · ' + describe(stateFor(i,n))).onclick = () => {
            document.getElementById('saved').close();
            form.value = task.form;
            search.value = '';
            index = i;
            part = n;
            button.click();
          };
        }),
      );
    },
  };
}
