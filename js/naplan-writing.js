(() => {
  'use strict';
  const year = new URLSearchParams(location.search).get('year') === '5' ? '5' : '3';
  const name = 'NAPLAN Year ' + year;
  const key = 'acorn:naplan:' + year;
  const {skills, topics, instructions} = window.NaplanPrompts[year];
  const $ = s => document.querySelector(s);
  const box = $('#nw-text');
  const picker = $('.sl-picker');
  const narrow = matchMedia('(max-width:740px)');
  const list = $('.sl-list');
  const items = skills.flatMap(([skill, tip, prompts], i) =>
    prompts.map((question, j) => ({skill, tip, question, group:i, pos:j})));
  const all = items.map((_,i) => (i % skills.length) * 4 + Math.floor(i / skills.length));
  const work = new Map();
  let group = -1;
  let index = 0;
  let since = 0;
  let casual = false;
  let updateClock;

  const home = 'naplan.html?year=' + year;
  $('.nw-heading').dataset.duration = (year === '3' ? 40 : 42) + ' minutes including planning and checking';
  $('#nw-hub').href = $('#nw-home').href = home;
  $('#nw-hub').textContent = name;
  $('.sl-title').textContent = name + ' Writing';
  document.title = name + ' Writing | Acorn & Shine';
  $('.nw-English').href = 'subject.html?year=' + year + '&subject=english';
  $('.nw-English').textContent = 'Explore Year ' + year + ' English →';
  function showCasual(active) {
    casual = active;
    for (const a of document.querySelectorAll('.nw-heading a')) {
      a.hash = active ? 'casual' : 'full';
      if (new URL(a.href).searchParams.get('year') === year) a.setAttribute('aria-current','page');
    }
    updateClock();
  }

  function setupCasual(words, format) {
    const cursor = key + ':cursor';
    const draftKey = i => key + ':draft:' + i;
    const status = $('#nw-status');
    const help = $('#nw-help');
    const matches = () => group < 0 ? all : all.filter(i => items[i].group === group);
    const resize = () => { picker.open = !narrow.matches; };
    resize();
    narrow.addEventListener('change',resize);
    try {
      const saved = JSON.parse(sessionStorage.getItem(cursor));
      if (items[saved?.index] && [-1,items[saved.index].group].includes(saved.group)) {
        group = saved.group;
        index = saved.index;
      }
    } catch { /* Continue in memory when storage is unavailable. */ }

    function current() {
      if (!work.has(index)) {
        let draft = null;
        try { draft = JSON.parse(sessionStorage.getItem(draftKey(index))); } catch {}
        work.set(index, typeof draft?.text === 'string' && Number.isFinite(draft.ms) ? draft : {text:'', ms:0});
      }
      return work.get(index);
    }
    function pause() {
      if (since) current().ms += Math.max(0, Date.now() - since);
      since = 0;
    }
    updateClock = () => {
      const draft = current();
      if (!casual || document.hidden || !draft.text) pause();
      else if (!since) since = Date.now();
      const ms = draft.ms + (since ? Date.now() - since : 0);
      $('#nw-elapsed').textContent = format(Math.floor(ms / 1000)) + ' elapsed';
    };
    function save(show = false) {
      pause();
      const draft = current();
      draft.text = box.value;
      try {
        sessionStorage.setItem(draftKey(index), JSON.stringify(draft));
        sessionStorage.setItem(cursor, JSON.stringify({index,group}));
        if (show) status.textContent = 'Draft saved in this browser tab.';
      } catch {
        status.textContent = 'Storage is unavailable. Copy your response before leaving this page.';
      }
      updateClock();
    }
    function count() {
      const n = words(box.value);
      $('#nw-words').textContent = n + (n === 1 ? ' word' : ' words');
    }
    function tips(on) {
      help.setAttribute('aria-expanded',String(on));
      help.textContent = on ? 'Hide tip' : 'Show tip';
      $('#nw-tip').hidden = !on;
    }
    function render() {
      const item = items[index];
      const options = matches();
      const label = group === -1 ? 'Mixed prompts' : item.skill;
      picker.querySelector('summary').textContent = label + ' · Change skill';
      Array.from(list.children).forEach((b,i) => b.setAttribute('aria-pressed',String(i === group + 1)));
      $('#nw-index').textContent = 'Prompt ' + (options.indexOf(index)+1) + ' of ' + options.length;
      $('#nw-skill').textContent = item.skill;
      $('#nw-question').textContent = item.question;
      $('#nw-tip').textContent = item.tip;
      tips(false);
      box.value = current().text;
      status.textContent = '';
      count();
      updateClock();
      try { sessionStorage.setItem(cursor, JSON.stringify({index,group})); } catch {}
    }
    function choose(g, i) {
      save();
      pause();
      group = g;
      index = i;
      render();
      if (narrow.matches) picker.open = false;
      $('#nw-skill').focus({preventScroll:true});
      $('.sl-card').scrollIntoView({block:'nearest'});
    }
    ['Mixed prompts', ...skills.map(s => s[0])].forEach((title,i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title;
      button.onclick = () => choose(i-1, i === 0 ? 0 : items.findIndex(t => t.group === i-1));
      list.append(button);
    });
    $('#nw-find').oninput = e => {
      const term = e.target.value.trim().toLowerCase();
      for (const b of list.children) b.hidden = !b.textContent.toLowerCase().includes(term);
      $('#nw-empty').hidden = !!list.querySelector('button:not([hidden])');
    };
    help.onclick = () => tips($('#nw-tip').hidden);
    $('#nw-save').onclick = () => save(true);
    $('#nw-next').onclick = () => {
      const options = matches();
      choose(group, options[(options.indexOf(index)+1) % options.length]);
    };
    box.addEventListener('beforeinput', e => {
      if (e.inputType === 'insertReplacementText') e.preventDefault();
    });
    box.oninput = () => { status.textContent = ''; count(); save(); };
    render();
    setInterval(updateClock, 1000);
    document.addEventListener('visibilitychange', updateClock);
    window.addEventListener('pagehide', () => save());
  }
  const bank = Object.fromEntries(Object.entries(topics).map(([form, entries]) =>
    [form, entries.map(([title, situation]) => [title, situation, instructions[form]])]));
  window.NaplanWriting = {year, name, key, minutes:year === '3' ? 40 : 42, topics:bank, setupCasual, showCasual};
})();
