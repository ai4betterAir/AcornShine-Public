// Guided audio edited from Kyutai Pocket TTS, https://huggingface.co/kyutai/pocket-tts
// via https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26
// https://creativecommons.org/licenses/by/4.0/
(async () => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const photo = (key, x = 0, y = 0, w = 100, h = w, fit = 'xMidYMid meet') =>
    `<image href="assets/k-maths/art/${key}.webp?v=2" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}"/>`;
  const art = Object.fromEntries(
    ['apple', 'dog', 'ball', 'star', 'fish', 'flower', 'feather'].map((k) => [k, photo(k)]),
  );
  art.dot = '<circle cx="50" cy="50" r="33" fill="#3631ae"/>';
  const pic = (key) => '<svg class="pic" aria-hidden="true" viewBox="0 0 100 100">' + art[key] + '</svg>';
  const { titles, url } = window.KMaths,
    params = new URLSearchParams(location.search),
    id = Number(params.get('lesson'));
  // The public, unnumbered URL lists the lessons. Keep numbered deep links intact.
  const directory = document.getElementById('maths-directory');
  if (directory && !params.has('lesson')) {
    const main = $('main');
    main.replaceChildren(directory.content.cloneNode(true));
    const groups = [
      [1, 'Numbers and counting'], [23, 'Comparing numbers'],
      [29, 'Adding, taking away and sharing'], [35, 'Shapes and position'],
      [40, 'Patterns'], [43, 'Measurement, time and graphs'],
    ];
    const mode = ['practice', 'test'].includes(params.get('mode')) ? params.get('mode') : 'learn';
    for (const [index, [first, label]] of groups.entries()) {
      const section = document.createElement('details');
      section.open = index === 0;
      const heading = document.createElement('summary');
      heading.textContent = label;
      const list = document.createElement('ul');
      const end = groups[index + 1]?.[0] ?? titles.length;
      for (let n = first; n < end; n++) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = url(n, mode);
        link.textContent = titles[n];
        item.append(link);
        list.append(item);
      }
      section.append(heading, list);
      $('.km-groups').append(section);
    }
    return;
  }
  if (!Number.isInteger(id) || id < 2 || id > 50) {
    location.replace(
      id === 1
        ? url(
            1,
            params.get('mode') === 'test' ? 'test' : params.get('mode') === 'practice' ? 'practice' : 'learn',
          )
        : 'subject.html?year=K&subject=maths',
    );
    return;
  }
  const mode = ['test', 'practice'].includes(params.get('mode')) ? params.get('mode') : 'learn',
    test = mode === 'test',
    learn = mode === 'learn';
  const words =
    'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split(
      ' ',
    );
  const number = id === 11 ? 0 : id <= 10 ? id : id - 1;
  const work = $('#work'),
    cue = $('#cue'),
    status = $('#status'),
    actions = $('#actions'),
    bar = $('progress'),
    heading = $('h2');
  const voice = window.kVoice;
  const range = (n) => Array.from({ length: n }, (_, i) => i),
    repeat = (n, fn) => range(n).map(fn).join('');
  const wrap = (content, c = 'board') => '<div class="' + c + '">' + content + '</div>';
  function objects(n, k = 'apple', slots = n, cut = 0) {
    const cols = Math.max(1, Math.min(5, slots));
    return (
      '<span class="objects" style="--cols:' +
      cols +
      '">' +
      repeat(
        Math.max(1, slots),
        (i) =>
          '<span class="' +
          (i >= n ? 'vacant' : i >= n - cut ? 'crossed' : '') +
          '">' +
          (i < n ? pic(k) : '') +
          '</span>',
      ) +
      '</span>'
    );
  }
  
 const steps=await acornDraw({kind:'numbers',year:'K',unit:id,mode});
 let step = 0,
    answers = [],
    miss = false,
    locked = false,
    finished = false;
  const current = () => steps[step];
  let context,
    playing = [],
    generation = 0,
    watcher;
  const buffers = new Map();
  function stop() {
    generation++;
    clearInterval(watcher);
    playing.forEach((s) => s.stop());
    playing = [];
    $('#listen').classList.remove('active');
  }
  async function sound(keys, repeatAfter = false) {
    stop();
    const token = generation;
    $('#audioNotice').textContent = '';
    try {
      context ??= new (window.AudioContext || window.webkitAudioContext)();
      await context.resume();
      const list = [keys].flat(),
        plan = repeatAfter ? [...list, 'yourturn', 6, 'repeat', ...list, 'good'] : list;
      const parts = await Promise.all(
        plan.map(async (key) => {
          if (typeof key === 'number') return key;
          const voiceBank=window.EarlyVoice;
          const track=voiceBank?.tracks[voiceBank.ids['km:'+key]];
          const [file, start, length]=track?
            ['assets/guide-voice/'+voiceBank.files[track[0]],track[1]/1000,track[2]/1000]:
            ['assets/k-maths/'+voice[key][0]+'.mp3',voice[key][1],voice[key][2]];
          if (!buffers.has(file))
            buffers.set(
              file,
              fetch(file)
                .then((r) => {
                  if (!r.ok) throw Error();
                  return r.arrayBuffer();
                })
                .then((b) => context.decodeAudioData(b))
                .catch((e) => {
                  buffers.delete(file);
                  throw e;
                }),
            );
          return [await buffers.get(file), start, length];
        }),
      );
      if (token !== generation) return;
      let when = context.currentTime + 0.04,
        pause,
        end;
      for (const part of parts) {
        if (typeof part === 'number') {
          pause = when;
          when += part;
          end = when;
          continue;
        }
        const [data, offset, length] = part,
          s = context.createBufferSource();
        s.buffer = data;
        s.connect(context.destination);
        s.start(when, offset, length);
        playing.push(s);
        when += length + 0.22;
      }
      $('#listen').classList.add('active');
      watcher = setInterval(() => {
        const t = context.currentTime;
        if (repeatAfter)
          cue.textContent =
            t >= end
              ? 'Let’s try again!'
              : t >= pause
                ? 'Now you try! · ' + Math.ceil(end - t)
                : current().caption;
        if (t >= when) {
          stop();
          if (repeatAfter) cue.textContent = current().caption;
        }
      }, 80);
    } catch {
      if (token === generation) {
        stop();
        $('#audioNotice').textContent = 'Audio paused. Tap Listen to try again.';
      }
    }
  }
  function button(label, act, style = 'primary') {
    const el = document.createElement('button');
    el.className = style;
    el.textContent = label;
    el.onclick = act;
    actions.append(el);
    return el;
  }
  function link(label, href) {
    const el = document.createElement('a');
    el.className = 'btn primary';
    el.href = href;
    el.textContent = label;
    actions.append(el);
  }
  function next() {
    stop();
    if (step === steps.length - 1) {
      if (learn) {
        location.href = url(id, 'practice');
        return;
      }
      finish();
      return;
    }
    step++;
    render(true);
  }
  function advance() {
    if (learn && step === steps.length - 1) {
      const sing = document.querySelector('.km-sing');
      if (sing) button('♫ Sing & Learn', () => {
        sing.click();
        sing.scrollIntoView({block: 'start'});
      }, 'back');
    }
    button(step < steps.length - 1 ? 'Next →' : learn ? 'Practice →' : 'See results', next);
  }
  function submit(ok, value, answer) {
    if (locked) return;
    const q = current();
    if (!test && !ok) {
      miss = true;
      status.textContent = voice[[q.hint].flat()[0]][3];
      sound(['trymore', ...[q.hint].flat()]);
      return;
    }
    locked = true;
    stop();
    answers[step] = { ok: ok && !miss, value, answer, question: q.title };
    status.textContent = test ? 'Answer saved.' : miss ? 'You got it!' : 'Well done!';
    if (!test) sound('nice');
    actions.querySelector('.check')?.remove();
    advance();
  }
  function setupBasket(q) {
    const goal = q.target,
      capacity = 12,
      picked = new Set();
    work.innerHTML = '<div class="fruitTray"></div><div class="dropzone"><span>Basket</span><div></div></div>';
    const tray = $('.fruitTray'),
      zone = $('.dropzone'),
      box = $('.dropzone div');
    let suppress = 0;
    function update() {
      box.innerHTML = repeat(picked.size, () => pic('apple'));
      zone.querySelector('span').textContent = 'Basket' + (test ? '' : ' · ' + picked.size);
      status.textContent = '';
    }
    function toggle(el, i, onlyAdd = false) {
      if (locked) return;
      if (picked.has(i) && !onlyAdd) picked.delete(i);
      else picked.add(i);
      el.setAttribute('aria-pressed', picked.has(i));
      update();
    }
    range(capacity).forEach((i) => {
      const el = document.createElement('button');
      el.innerHTML = pic('apple');
      el.setAttribute('aria-label', 'Apple ' + (i + 1));
      el.setAttribute('aria-pressed', 'false');
      tray.append(el);
      el.onclick = (e) => {
        if (!e.detail || Date.now() > suppress) toggle(el, i);
      };
      el.onpointerdown = (e) => {
        if (locked) return;
        el.setPointerCapture(e.pointerId);
        const x = e.clientX,
          y = e.clientY;
        el.onpointermove = (m) => {
          el.style.transform = 'translate(' + (m.clientX - x) + 'px,' + (m.clientY - y) + 'px)';
          el.style.zIndex = '3';
        };
        el.onpointerup = (m) => {
          const r = zone.getBoundingClientRect();
          if (m.clientX >= r.left && m.clientX <= r.right && m.clientY >= r.top && m.clientY <= r.bottom) {
            toggle(el, i, true);
            suppress = Date.now() + 150;
          }
          el.onpointercancel();
        };
        el.onpointercancel = () => {
          el.onpointermove = null;
          el.style.transform = '';
          el.style.zIndex = '';
        };
      };
    });
    box.onclick = () => {
      if (!locked && picked.size) tray.children[[...picked].pop()].click();
    };
    update();
    button('Check',async()=>{q.selection=picked.size;if(!test&&!await acornMark(q,picked.size))return;
     submit(!test&&picked.size===q.target,picked.size,q.target)}, 'primary check');
  }
  function setupTouch(n) {
    work.innerHTML =
      '<div class="counts">' +
      repeat(n, (i) => '<button aria-label="Apple ' + (i + 1) + '">' + pic('apple') + '</button>') +
      '</div>';
    let total = 0;
    work.querySelectorAll('button').forEach(
      (el) =>
        (el.onclick = () => {
          if (el.disabled) return;
          el.disabled = true;
          total++;
          el.innerHTML = total;
          sound('n' + total);
          if (total === n) {
            cue.textContent = n + ' apples!';
            advance();
          }
        }),
    );
  }
  const strokes = [
    ['M50 13 C0 13 0 147 50 147 C100 147 100 13 50 13'],
    ['M50 12V147'],
    ['M15 46 C15 0 86 0 85 46 Q85 67 15 147 H88'],
    ['M17 34 C45 -10 125 25 48 75 C118 76 80 180 14 134'],
    ['M62 15 L10 104 H92', 'M71 54V147'],
    ['M84 15 H23 L17 73 C95 31 115 174 15 140'],
    ['M73 13 Q15 56 15 107 C15 161 86 162 86 107 C86 57 20 69 15 107'],
    ['M12 15 H88 L32 147'],
    ['M48 77 C-54 4 151 -19 48 77 C-55 153 155 182 48 77'],
    ['M83 53 C83 0 14 0 14 53 C14 107 83 101 83 53 Q82 116 24 148'],
  ];
  function setupTrace(n) {
    const digits = String(n).split(''),
      w = digits.length * 112;
    work.innerHTML =
      '<svg class="trace" aria-label="Trace ' +
      n +
      '" viewBox="0 0 ' +
      w +
      ' 162">' +
      digits
        .map((d, i) =>
          strokes[d]
            .map((path) => '<path transform="translate(' + (i * 112 + 6) + ' 0)" d="' + path + '"/>')
            .join(''),
        )
        .join('') +
      '<circle r="8" fill="#00836b"/></svg>';
    const box = $('.trace'),
      dot = box.querySelector('circle'),
      paths = [...box.querySelectorAll('path')];
    let at = 0,
      distance = 0,
      drag = false;
    function point(len) {
      const p = paths[at].getPointAtLength(len);
      return { x: p.x + paths[at].transform.baseVal[0].matrix.e, y: p.y };
    }
    function paint() {
      const p = point(distance);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
      paths[at].style.strokeDasharray = distance + ' 999';
    }
    function reset() {
      at = distance = 0;
      drag = false;
      paths.forEach((p) => {
        p.style.strokeDasharray = '0 999';
      });
      paint();
    }
    for (const path of paths) {
      const bg = path.cloneNode();
      bg.classList.add('under');
      box.prepend(bg);
    }
    reset();
    function move(e) {
      if (!drag || at === paths.length) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(box.getScreenCTM().inverse());
      const length = paths[at].getTotalLength();
      let best = distance,
        min = 17;
      for (let d = distance; d <= Math.min(length, distance + 30); d++) {
        const pt = point(d),
          delta = Math.hypot(p.x - pt.x, p.y - pt.y);
        if (delta < min) {
          best = d;
          min = delta;
        }
      }
      distance = best;
      paint();
      if (distance > length - 6) {
        paths[at].style.strokeDasharray = 'none';
        at++;
        distance = 0;
        drag = false;
        if (at === paths.length) {
          dot.remove();
          sound('nice');
          cue.textContent = 'Well done!';
          actions.querySelector('.reset')?.remove();
          actions.querySelector('.skip')?.remove();
          advance();
        } else paint();
      }
    }
    box.onpointerdown = (e) => {
      if (at === paths.length) return;
      box.setPointerCapture(e.pointerId);
      drag = true;
      move(e);
    };
    box.onpointermove = move;
    box.onpointerup = box.onpointercancel = () => (drag = false);
    button('Start again', reset, 'reset');
    button('Skip tracing', next, 'skip');
  }
  function listen() {
    if (finished) {
      sound(test ? 'well' : 'practice');
      return;
    }
    const q = current();
    sound(q.voice, !!q.caption && step === 0);
  }
  function render(auto) {
    stop();
    locked = false;
    miss = false;
    const q = current();
    $('#step').textContent = step + 1 + ' of ' + steps.length;
    bar.max = steps.length;
    bar.value = step + 1;
    heading.textContent = q.title;
    work.innerHTML = q.html || '';
    actions.replaceChildren();
    cue.textContent = q.caption || '';
    status.textContent = '';
    $('#audioNotice').textContent = '';
    if (learn && step)
      button(
        'Back',
        () => {
          step--;
          render(true);
        },
        'back',
      );
    if (q.kind === 'trace') setupTrace(q.target);
    else if (q.kind === 'touch') setupTouch(q.target);
    else if (q.kind === 'basket') setupBasket(q);
    else if (q.options) {
      const row = document.createElement('div');
      row.className = 'row answers' + (id === 43 ? ' pencils' : '') + ' q' + id;
      work.append(row);
      q.options.forEach((o) => {
        const el = document.createElement('button');
        el.className = 'tile';
        el.innerHTML = o.html;
        el.setAttribute('aria-label', o.label);
        row.append(el);
        el.onclick = async () => {
          if (locked) return;
          q.selection=q.options.indexOf(o);
          if(!test&&!await acornMark(q,q.selection))return;
          submit(!test&&o.label===q.right.label&&o.html===q.right.html,o.label,q.right?.label);
          el.setAttribute('aria-pressed', 'true');
          if (locked) row.querySelectorAll('button').forEach((b) => (b.disabled = true));
          else {
            el.disabled = true;
            el.classList.add('retry');
            el.removeAttribute('aria-pressed');
          }
        };
      });
    } else {
      work.querySelectorAll('[data-key]').forEach(
        (el) =>
          (el.onclick = () => {
            cue.textContent = q.caption;
            sound(el.dataset.key);
          }),
      );
      advance();
    }
    if (q.caption && step === 0) {
      work.querySelectorAll('[data-key]').forEach((el) => {
        el.dataset.sound = '';
        const icon = $('#listen svg').cloneNode(true);
        icon.classList.add('speaker');
        el.append(icon);
      });
    }
    if (auto) {
      heading.focus({ preventScroll: true });
      $('article').scrollIntoView({ block: 'start' });
      listen();
    }
  }
  async function finish() {
    if(test){
     if(!await acornSubmit(steps,steps.map(q=>q.selection)))return;
     steps.forEach((q,i)=>{if(q.markId){answers[i].ok=q.markOK;answers[i].answer=q.right?.label??q.target}});
    }
    finished = true;
    stop();
    const score = answers.filter((x) => x.ok).length;
    $('#step').textContent = 'Done';
    heading.textContent = score + ' out of 5';
    cue.textContent = test ? 'Test complete!' : 'First try score';
    status.textContent = '';
    work.innerHTML = '<div class="stars">' + '⭐'.repeat(Math.max(0, score - 2)) + '</div>';
    answers.forEach((a, i) => {
      const q = steps[i],
        el = document.createElement('div');
      el.className = 'review';
      el.innerHTML =
        '<p>' +
        (i + 1) +
        '. ' +
        a.question +
        '</p>' +
        (q.html || '') +
        '<p>' +
        (test ? 'You chose ' + a.value + '. ' : a.ok ? 'First try! ' : 'After practice. ') +
        'Answer: ' +
        a.answer +
        '.</p>';
      if (q.right) el.innerHTML += wrap(q.right.html, 'solution');
      else if (q.kind === 'basket') el.innerHTML += wrap(objects(q.target), 'solution');
      const replay = document.createElement('button');
      replay.textContent = 'Listen';
      replay.onclick = () => sound(q.voice);
      el.append(replay);
      work.append(el);
    });
    try {
      const k = 'acorn.k.maths.' + id + '.' + mode;
      sessionStorage.setItem(k, Math.max(score, Number(sessionStorage.getItem(k)) || 0));
    } catch {}
    actions.replaceChildren();
    link('Learn again', url(id));
    link('More practice', url(id, 'practice'));
    link(test ? 'Retry test' : 'Try the test →', url(id, 'test'));
    if (test && id < 50) link('Next lesson →', url(id + 1));
    $('article').scrollIntoView();
    heading.focus({ preventScroll: true });
    listen();
  }
  $('h1').textContent = titles[id];
  document.title = titles[id] + ' · Kindergarten Maths | Acorn & Shine';
  $('#section').textContent = learn ? 'First steps' : test ? 'Test' : 'Practice';
  document.querySelectorAll('nav a').forEach((el) => {
    const m = el.textContent.toLowerCase();
    el.href = url(id, m);
    if (m === mode) el.setAttribute('aria-current', 'page');
  });
  const forward = $('footer a:last-child');
  forward.href = id === 50 ? 'subject.html?year=K&subject=maths#topics' : url(id + 1);
  forward.textContent = id === 50 ? 'Finish →' : titles[id + 1] + ' →';
  $('#listen').onclick = listen;
  window.addEventListener('km-song-open', stop);
  window.addEventListener('pagehide', stop);
  render(false);
})();

