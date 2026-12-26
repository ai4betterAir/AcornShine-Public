import { getPracticeBank, makePractice } from './student-practice-bank.js?v=practice-a3d1bdce5c';
import { photos } from './practice-photos.js?v=gk2';
import { practiceStore } from './student-practice-store.js?v=practice-a3d1bdce5c';
import { progress, label, newSession, choose, check, move, YEARS, SUBJECTS } from './student-practice-model.js?v=practice-a3d1bdce5c';
import { guidance } from './practice-guidance.js?v=practice-a3d1bdce5c';
import { practiceRecommendations } from './adaptive-practice.js?v=20261212';
const host = document.getElementById('studentPracticeSession'),
  saveStatus = document.getElementById('sessionSaveStatus');
const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
let preview = false,
  locked = false;
let session,
  store,
  queue = Promise.resolve(),
  pending = 0,
  saveError = false,
  review = false,
  conflict = false;
// Questions and choices are immutable once a set is created. Responses live
// alongside them so a later device can resume without changing the answer key.
let draftTimer;
function numberText(raw) {
  return String(raw).replace(/(\d)([¼½¾⅐-⅞])/g, '$1 $2').normalize('NFKC')
    .replace(/[−–]/g, '-').replace(/⁄/g, '/').trim().replace(/\s+/g, ' ');
}
function setNumber(state, i, raw) {
  const value = numberText(raw);
  const valid = value.length <= 40 && MathsResponse.parse(value);
  state.numericEntries ??= Array(state.questions.length).fill(null);
  state.numericEntries[i] = valid ? value : null;
}
function saveDraft() {
  if (guest || preview || locked || !store.isCurrent()) return;
  clearTimeout(draftTimer);
  session.unsynced = true;
  session.updated_at = new Date().toISOString();
  store.write(session);
  saveStatus.textContent = 'Saving your answer…';
  draftTimer = setTimeout(persist, 450);
}
function persist() {
  clearTimeout(draftTimer);
  draftTimer = null;
  if (locked) return;
  if (guest) {
    saveStatus.textContent = 'Guest practice · Answers are not saved.';
    return;
  }
  if (preview) {
    saveStatus.textContent = 'Design preview · Your answers are not saved.';
    return;
  }
  if (!store.isCurrent()) {
    lockPractice();
    return;
  }
  session.updated_at = new Date().toISOString();
  session.unsynced = true;
  const local = store.write(session);
  if (store.browserOnly) {
    saveStatus.textContent = local
      ? 'Saved in this browser for your account. Resume here on this device.'
      : 'Progress could not be saved. Keep this tab open and check browser storage.';
    return;
  }
  // Keep one write in flight. Subsequent snapshots include all earlier answers.
  const snapshot = structuredClone(session);
  pending++;
  saveStatus.textContent = local ? 'Saved in this browser · syncing…' : 'Saving to your account…';
  queue = queue.then(async () => {
    try {
      if (locked || pending > 1) return;
      if (conflict) throw Object.assign(new Error('Session conflict'), { code: '40001' });
      snapshot.version = session.version;
      const result = await store.save(snapshot);
      if (result.journalOnly) {
        saveError = true; // Preserve the local session until detailed cloud saving is available.
        saveStatus.textContent = 'Added to My journal. Answers stay on this device.';
        return;
      }
      session.version = result.version;
      saveError = false;
    } catch (error) {
      saveError = true;
      if (error?.code === '40001') conflict = true;
      saveStatus.textContent =
        error?.code === '40001'
          ? 'This session changed in another tab. Refresh to load the latest saved version.'
          : local
            ? 'Saved in this browser only. Check your connection and adult approval before switching devices.'
            : 'Could not save progress. Keep this tab open and check your connection.';
    } finally {
      pending--;
      if (!locked && !store.isCurrent()) lockPractice();
      if (!locked) {
        session.unsynced = saveError || pending > 0 || Boolean(draftTimer);
        store.write(session);
        if (!session.unsynced) saveStatus.textContent = 'Saved to your account ✓';
      }
    }
  });
}
function nextPractice() {
  const rows = practiceRecommendations(session);
  const messages = {
    'more-evidence': 'Try more questions before drawing conclusions.',
    revise: 'Review the explanations and practise this topic again.',
    consolidate: 'Keep practising this topic to build confidence.',
    extend: 'Try another set or choose a new topic at the same year level.',
  };
  if (!rows.length) return '<p>Topic recommendations are unavailable for this session.</p>';
  const first = rows.find((row) => row.action === 'revise') || rows.find((row) => row.action === 'more-evidence') || rows[0];
  const url =
    'student-practice.html?' +
    new URLSearchParams({
      ...(guest ? { guest: 1 } : {}),
      year: session.year_level,
      subject: session.subject,
      topics: JSON.stringify([first.id]),
    }).toString();
  return (
    '<section class="sp-session-hint" aria-labelledby="nextPracticeTitle"><h2 id="nextPracticeTitle">Your next learning step</h2><p>Based only on this completed practice set. This is not a mastery rating or a formal assessment.</p><ul>' +
    rows
      .map(
        (row) =>
          '<li><strong>' +
          esc(row.label) +
          '</strong> · ' +
          row.correct +
          ' / ' +
          row.total +
          ' correct. ' +
          esc(messages[row.action]) +
          '</li>',
      )
      .join('') +
    '</ul>' +
    (!preview
      ? '<a class="sp-outline" href="' + esc(url) + '">Practise ' + esc(first.label) + ' again →</a>'
      : '<p>Preview only · no new session is saved.</p>') +
    '</section>'
  );
}
function lockPractice() {
  if (locked) return;
  locked = true;
  host.replaceChildren();
  const h = document.createElement('h1');
  h.textContent = 'Practice unavailable';
  const link = document.createElement('a');
  link.href = 'sign-in.html';
  link.textContent = 'Sign in again';
  host.append(h, link);
  saveStatus.textContent = 'Account access changed. No further practice will be saved.';
}
const node = (id) => document.getElementById(id);
function topicName(q) {
  return session.topic_labels[session.topic_ids.indexOf(q.topic)] || label(session);
}
function topicPicture(q) {
  const year = session.year_level,
    subject = session.subject;
  const map = photos[subject]?.[year];
  const path = map?.[q.topic] || map?.[String(q.topic || '').split(':')[0] + ':0'];
  if (
    subject === 'General Knowledge' &&
    q.topic === 'gk-9' &&
    Number.isInteger(q.flagColumn) &&
    q.flagColumn >= 0 &&
    q.flagColumn < 15
  ) {
    return `<span class="sp-gk-flag" aria-hidden="true" style="background-position:${(q.flagColumn * 100) / 14}% ${(YEARS.indexOf(year) * 100) / 6}%"></span>`;
  }
  return typeof path === 'string' ? `<img src="assets/${esc(path)}.webp" alt="" decoding="async">` : '';
}

function heading(q, p) {
  const { year_level: year, subject } = session;
  const name = year === 'K' ? 'Kindergarten' : 'Year ' + year;
  const title = topicName(q);
  const mixed = session.topic_ids.length > 1;
  return `<div class="sp-gk-heading">
   <div><span class="sp-eyebrow">${name} · ${esc(subject)}${mixed ? ' · Mixed practice' : ''}</span>
   <h1>${esc(title)}</h1></div>${topicPicture(q)}</div>
   <div class="sp-session-meta"><span>Question ${session.state.cursor + 1} of ${p.total} · ${p.answered} checked</span><span>${p.correct} correct</span></div>
   <div class="sp-track" role="progressbar" aria-label="Questions checked" aria-valuenow="${p.answered}" aria-valuemin="0" aria-valuemax="${p.total}"><i style="width:${(100 * p.answered) / p.total}%"></i></div>`;
}

function diagram(q) {
  if (session.subject !== 'Maths') return '';
  const pattern = q.text.match(/Which colour comes next\?\s*(.+), □/);
  if (pattern) {
    const colours = pattern[1].split(', ').filter((c) => ['red', 'green', 'blue', 'yellow'].includes(c));
    if (colours.length)
      return (
        '<div class="sp-pattern" aria-hidden="true">' +
        colours.map((c) => '<i class="' + c + '"></i>').join('') +
        '<b>?</b></div>'
      );
  }
  const fraction = q.text.match(/^(\d+)\/(\d+) ([+×]) (\d+)\/(\d+) =/);
  if (fraction) {
    const strip = (a, b) =>
      '<span>' +
      Array.from({ length: Math.min(12, +b) }, (_, i) => '<i class="' + (i < a ? 'filled' : '') + '"></i>').join('') +
      '</span>';
    return (
      '<div class="sp-strips" aria-hidden="true">' +
      strip(fraction[1], fraction[2]) +
      fraction[3] +
      strip(fraction[4], fraction[5]) +
      '</div>'
    );
  }
  const blocks = q.text.match(/^Find the volume of a (\d+) cm × (\d+) cm × (\d+) cm rectangular prism/);
  if (blocks)
    return `<svg class="sp-prism" viewBox="0 0 260 115" role="img" aria-label="Rectangular prism. Sketch only."><path d="M45 35L88 10H211L168 35Z" fill="#82dacc"/><path d="M168 35L211 10V65L168 90Z" fill="#35b2a7"/><path d="M45 35H168V90H45Z" fill="#d3f6ec"/><g fill="#103454" text-anchor="middle"><text x="106" y="108">${blocks[1]} cm</text><text x="206" y="92">${blocks[2]} cm</text><text x="22" y="67">${blocks[3]} cm</text></g></svg>`;
  const sum = q.text.match(/^(\d+) \+ (\d+) =/);
  if (sum && +sum[1] + +sum[2] <= 15 && ['K', '1', '2'].includes(session.year_level)) {
    return (
      '<div class="sp-pattern" aria-hidden="true">' +
      '<i class="blue"></i>'.repeat(+sum[1]) +
      ' + ' +
      '<i class="yellow"></i>'.repeat(+sum[2]) +
      '</div>'
    );
  }
  return '';
}

function lesson(q) {
  const { year_level: y, subject: s } = session;
  if (!q.topic) return '';
  const links = {
    Maths: 'maths-practice.html?' + new URLSearchParams({ grade: y, topic: q.topic }),
    Science: 'science-practice.html?' + new URLSearchParams({ year: y, topic: q.topic }),
    English:
      y === 'K'
        ? 'subject.html?year=K&subject=english'
        : 'english-practice.html?' + new URLSearchParams({ grade: y, skill: String(q.topic || '').split(':')[0] }),
    'General Knowledge': 'subject.html?year=' + y + '&subject=general-knowledge',
  };
  return (
    '<a class="sp-lesson" rel="noopener" target="_blank" href="' + esc(links[s]) + '">Open ' + esc(s) + ' lessons ↗</a>'
  );
}
let mistakesOnly = false,
  listOpen = false;
function render(focus = false) {
  if (locked) return;
  const back = 'practice.html?' + new URLSearchParams({ level: session.year_level, subject: session.subject });
  document.querySelectorAll('.sp-header a[href^="practice.html"],#practiceBack').forEach((a) => (a.href = back));
  const state = session.state,
    p = progress(state),
    i = state.cursor,
    q = state.questions[i],
    checked = state.checked[i];
  const wrong = state.questions.flatMap((item, n) => (state.checked[n] && state.answers[n] !== item.answer ? [n] : []));
  const go = (index, save = true) => {
    move(session, index);
    if (save && !p.complete) persist();
    render(true);
  };
  if (p.complete && !review) {
    host.innerHTML = `<div class="sp-result"><span class="sp-eyebrow">Practice complete</span><h1 tabindex="-1">${esc(label(session))}</h1>
    <p class="sp-finish-score">${p.correct} / ${p.total}</p>
    <p>${wrong.length ? 'Review the questions you missed, then try a fresh set.' : 'Every answer correct. Ready for another challenge?'}</p>
    <div class="sp-session-actions">${wrong.length ? '<button class="sp-primary" id="reviewMissed">Review mistakes (' + wrong.length + ')</button>' : ''}
    <button class="sp-outline" id="reviewPractice">Review answers</button><a class="sp-outline" href="${esc(back)}">Back to my practice</a></div></div>${nextPractice()}`;
    node('reviewPractice').onclick = () => {
      review = true;
      mistakesOnly = false;
      go(0, false);
    };
    if (wrong.length)
      node('reviewMissed').onclick = () => {
        review = true;
        mistakesOnly = true;
        go(wrong[0], false);
      };
    host.querySelector('h1').focus({ preventScroll: true });
    host.scrollIntoView({ block: 'start' });
    return;
  }
  const selected = state.answers[i],
    correct = selected === q.answer,
    short = q.choices.every((v) => v.length <= 15);
  const numeric = q.shortAnswer && globalThis.MathsResponse
    ? {text:q.text, answer:q.choices[q.answer]} : null;
  const word = q.fillIn && globalThis.ResponseLab
    ? (!checked&&q.markId ? {key:'',label:'Type your choice',clue:q.choices.join('  ·  '),matches:()=>false} : ResponseLab.task(q.choices[q.answer],q.text,q.choices,session.subject==='Maths'?'maths':q.topic?.includes('gram')?'grammar':'reading')) : null;
  const guide = guidance(q, session.subject, session.year_level, topicName(q));
  const indices = mistakesOnly ? wrong : state.questions.map((_, n) => n);
  const at = indices.indexOf(i),
    prev = indices[at - 1],
    next = indices[at + 1] ?? (!p.complete ? state.checked.findIndex((v) => !v) : undefined);
  const final = p.complete && next === undefined;
  const hint = checked
    ? ''
    : `<section class="sp-session-hint" id="practiceHintText" hidden>
   <strong>Think first</strong><p id="tutorFirst">${esc(guide.think)}</p>
   <button class="sp-text" id="tutorMore" aria-expanded="false" aria-controls="tutorSecond">Another hint</button><p id="tutorSecond" hidden>${esc(guide.hint)}</p></section>`;
  host.innerHTML =
    heading(q, p) +
    `
 <div class="sp-task ${q.passage ? 'with-reading' : ''}">
 ${q.passage ? `<details class="sp-reading" open><summary>${q.topic.startsWith('spelling') ? 'Word list' : 'Reading passage'}</summary><p class="sp-session-passage">${esc(q.passage)}</p></details>` : ''}
 <div class="sp-answer-area">
 <h2 class="sp-session-question" tabindex="-1">${esc(q.text)}</h2>
 ${diagram(q)}
 ${numeric || word ? '<div id="numericResponse"></div>' : `<fieldset><legend class="sp-sr-only">Choose one answer</legend>
 <div class="sp-session-answers ${short ? 'short' : ''}">${q.choices
   .map((text, n) => {
     const result = checked ? (n === q.answer ? 'correct' : n === selected ? 'wrong' : '') : '';
     return `<label class="sp-session-answer ${result}"><input type="radio" name="practiceAnswer" value="${n}" ${selected === n ? 'checked' : ''} ${checked ? 'disabled' : ''}><b aria-hidden="true">${String.fromCharCode(65 + n)}</b><span>${esc(text)}</span>${result ? '<em aria-label="' + (result === 'correct' ? 'Correct answer' : 'Incorrect answer') + '">' + (result === 'correct' ? '✓' : '×') + '</em>' : ''}</label>`;
   })
   .join('')}</div></fieldset>`}${hint}
 <div id="practiceFeedback" role="status" tabindex="-1" class="sp-response ${checked ? (correct ? 'right' : 'retry') : ''}">${
   checked
     ? `
 <strong>${correct ? 'Correct!' : 'Not quite. The answer is ' + esc(q.choices[q.answer]) + '.'}</strong>
 <p>${esc(guide.steps[1])}</p>
 <details><summary>See the 3 steps</summary><ol>${guide.steps.map((step) => '<li>' + esc(step) + '</li>').join('')}</ol></details>
 ${lesson(q)}`
     : ''
 }</div>
 <div class="sp-session-actions">
 ${checked ? '' : '<button id="practiceHint" class="sp-outline" aria-expanded="false" aria-controls="practiceHintText">Get a hint</button>'}
 <button id="practiceCheck" class="sp-primary sp-check" ${checked ? 'hidden disabled' : selected === null ? 'disabled' : ''}>Check answer</button>
 <button id="practiceNext" class="${checked ? 'sp-primary' : 'sp-text'}" ${next === i && !checked ? 'disabled' : ''}>${final ? 'View practice score' : checked ? (next < i ? 'Next unchecked' : 'Next question →') : 'Skip →'}</button>
 </div></div></div>
 <div class="sp-jump">
 <button class="sp-text" id="practicePrevious" ${prev === undefined ? 'disabled' : ''}>← Previous</button>
 <details class="sp-question-list" ${listOpen ? 'open' : ''}><summary>Question list</summary><nav class="sp-session-dots"  aria-label="Practice questions">${indices
   .map((n) => {
     const result = state.checked[n]
       ? state.answers[n] === state.questions[n].answer
         ? 'correct'
         : 'missed'
       : state.answers[n] === null
         ? 'unchecked'
         : 'selected';
     return `<button data-practice-question="${n}" class="${result}" aria-current="${i === n}" aria-label="Question ${n + 1}, ${result}">${n + 1}</button>`;
   })
   .join('')}</nav></details>
 ${p.complete ? '<button class="sp-text" id="scoreSummary">Score</button>' : '<span class="sp-save-note">Checked answers are locked.</span>'}</div>`;
  const list = host.querySelector('.sp-question-list');
  list.ontoggle = () => {
    if (list.isConnected) listOpen = list.open;
  };
  const score = () => {
    review = false;
    mistakesOnly = false;
    render();
  };
  host.querySelectorAll('[name="practiceAnswer"]').forEach(
    (input) =>
      (input.onchange = () => {
        choose(session, +input.value);
        node('practiceCheck').disabled = false;
        persist();
      }),
  );
  let entry;
  if (word) {
    const checkButton = node('practiceCheck');
    const area = node('numericResponse');
    const choice = q.choices[q.answer];
    if (choice!=null && session.subject==='Maths' && ResponseLab.needList(q.text,choice)) {
      const list=document.createElement('p');
      list.textContent=q.choices.join('  ·  ');
      area.append(list);
    }
    // Only an index into the lesson choices may leave the device. Free-form
    // attempts and unrecognised words are never saved as student text.
    const restored = correct ? word.key : !checked && selected !== null ? q.choices[selected] : '';
    entry = ResponseLab.field(area, word, restored, raw => {
      checkButton.disabled = !raw.trim();
      const match = word.matches(raw) ? q.answer : q.choices.indexOf(raw.trim());
      const nextChoice = match < 0 ? null : match;
      if (state.answers[i] !== nextChoice) {
        state.answers[i] = nextChoice;
        saveDraft();
      }
    }, () => checkButton.click()).input;
    checkButton.disabled = checked || !restored;
    entry.disabled=checked;
    if (checked && !correct)entry.placeholder='Review · '+word.key;
  }
  if (checked && session.subject==='English' && q.passage && !q.topic.startsWith('spelling')) {
    window.ResponseLab?.reading(host.querySelector('.sp-answer-area'),{
      text:q.passage,prompt:q.text,answer:q.choices[q.answer],tip:q.explanation
    });
  }
  if (numeric) {
    const action = node('practiceCheck');
    entry = MathsResponse.mount(node('numericResponse'), numeric, state.numericEntries?.[i] || '', value => {
      action.disabled = !value.trim();
      node('practiceFeedback').textContent = '';
      // Save only valid numeric drafts, never arbitrary free text.
      setNumber(state, i, value);
      saveDraft();
    }, () => action.click());
    entry.disabled = checked;
    action.disabled = checked || !entry.value.trim();
    if (checked && !correct) {
      const help = MathsResponse.check(numeric, state.numericEntries?.[i]).help;
      if (help) node('practiceFeedback').prepend(help + ' ');
    }
  }
  node('practiceCheck').onclick = async () => {
    if(!checked&&q.markId){
      const raw=entry?.value.trim();
      if(numeric&&!MathsResponse.parse(numberText(raw||''))){
        node('practiceFeedback').textContent='Enter a number, decimal or fraction.';return;
      }
      const choice=word?q.choices.findIndex(v=>v.trim()===raw):state.answers[i];
      if((word||numeric)?!raw:choice==null)return;
      if(!await acornMark(q,numeric?numberText(raw):q.choices[choice]??'__other__'))return;
      if(word){
        const matches=q.choices.map(v=>ResponseLab.task(v,q.text,q.choices,session.subject==='Maths'?'maths':q.topic?.includes('gram')?'grammar':'reading'));
        word.matches=v=>v===q.choices[q.answer]||(!q.choices.includes(v)&&matches[q.answer].matches(v));
      }
    }
    if (word && !checked) {
      const value=entry.value.trim();
      if(!value)return;
      // Save an outcome for short language responses without syncing a child's free text.
      if(word.matches(value))choose(session,q.answer);
      else {
        let index=q.choices.findIndex((c,j)=>j!==q.answer&&c===value);
        if(index===-1){
          index=(q.answer+1)%q.choices.length;
        }
        choose(session,index);
      }
    }
    if (numeric && !checked) {
      const value = entry.value.trim();
      const result = MathsResponse.check(numeric, value);
      if (!result.valid) {
        node('practiceFeedback').textContent = result.help;
        entry.focus();
        return;
      }
      setNumber(state, i, value);
      // Keep the same indexed answer format for scores, review and cloud sync.
      let index = q.answer;
      if (!result.ok) {
        index = q.choices.findIndex((c,j) => j !== q.answer && c.normalize('NFKC') === value.normalize('NFKC'));
        if (index < 0) {
          index = (q.answer + 1) % q.choices.length;
        }
      }
      choose(session, index);
    }
    if (!check(session)) return;
    if (progress(state).complete) review = true;
    persist();
    render();
    node('practiceFeedback').focus({ preventScroll: true });
    node('practiceFeedback').scrollIntoView({ block: 'nearest' });
  };
  if (!checked) {
    const reveal = (button, target) => {
      node(button).onclick = () => {
        const area = node(target);
        area.hidden = !area.hidden;
        node(button).setAttribute('aria-expanded', String(!area.hidden));
        node(button).textContent = area.hidden ? (button === 'practiceHint' ? 'Get a hint' : 'Another hint') : 'Hide hint';
        if (!area.hidden) area.scrollIntoView({ block: 'nearest' });
      };
    };
    reveal('practiceHint', 'practiceHintText');
    reveal('tutorMore', 'tutorSecond');
  }
  if (p.complete) node('scoreSummary').onclick = score;
  node('practicePrevious').onclick = () => go(prev);
  node('practiceNext').onclick = final ? score : () => go(next);
  host
    .querySelectorAll('[data-practice-question]')
    .forEach((btn) => (btn.onclick = () => go(+btn.dataset.practiceQuestion)));
  if (focus) {
    host.querySelector('.sp-session-question').focus({ preventScroll: true });
    host.scrollIntoView({ block: 'start' });
  }
}
const params = new URLSearchParams(location.search);
const guest = params.get('guest') === '1' && !params.has('session') && !params.has('preview');
async function prepare(owner, defaultYear) {
  const year = params.get('year') || params.get('level') || defaultYear,
    subject = params.get('subject') || 'Maths';
  if (!YEARS.includes(year) || !SUBJECTS.includes(subject))
    throw new Error('Choose a valid year and subject from My practice.');
  let ids;
  try {
    ids = JSON.parse(params.get('topics') || '[]');
  } catch {
    throw new Error('Choose a topic from My practice.');
  }
  if (!Array.isArray(ids) || !ids.length || ids.length > 10 || new Set(ids).size !== ids.length)
    throw new Error('Choose 1 to 10 topics from My practice.');
  const bank = await getPracticeBank(year, subject);
  if (!guest && (locked || !(await store.verifyOwner()))) {
    lockPractice();
    return;
  }
  if (!ids.every((id) => typeof id === 'string' && bank.topics.some((t) => t.id === id)))
    throw new Error('Choose available topics from My practice.');
  const questions = await makePractice(bank, ids, 10),
    labels = ids.map((id) => bank.topics.find((t) => t.id === id).label);

   questions.forEach((q,i)=>{
     if(i%2===0||!globalThis.MathsResponse)delete q.shortAnswer;
     if(!q.shortAnswer&&i%2&&['English','Maths'].includes(subject)&&q.choices.every(c=>c.length<=36))q.fillIn=true;
   });
  session = newSession(guest ? 'guest' : crypto.randomUUID(), owner, year, subject, ids, labels, questions);
}
async function init() {
  if (guest) {
    await prepare('guest', '');
    persist();
    render();
    return;
  }
  if (new URLSearchParams(location.search).get('preview') === '1') {
    preview = true;
    const bank = await getPracticeBank('2', 'Maths'),
      topic = bank.topics.find((t) => t.id === 'g2facts') || bank.topics[0];
    session = newSession('preview', 'preview', '2', 'Maths', [topic.id], [topic.label], await makePractice(bank, [topic.id], 10));
    await acornSubmit(session.state.questions.slice(0,3),session.state.questions.slice(0,3).map(q=>q.choices[0]));
    session.state.checked.fill(true, 0, 3);
    for (let i = 0; i < 3; i++) session.state.answers[i] = session.state.questions[i].answer;
    session.state.cursor = 3;
    persist();
    render();
    return;
  }
  const { supabase, requireUser, getProfile } = await import('./supabase-client.js?v=profile-setup-fix');
  if (!supabase) throw new Error('Sign-in is temporarily unavailable.');
  const user = await requireUser();
  if (!user) return;
  const profile = await getProfile(user.id);
  if (profile.role !== 'student' || profile.status !== 'active')
    throw new Error('Sign in with an active student account to save your practice.');
  store = practiceStore(supabase, user.id);
  if (!(await store.verifyOwner())) {
    lockPractice();
    return;
  }
  const verify = async () => {
    if (!locked && !(await store.verifyOwner())) lockPractice();
  };
  supabase.auth.onAuthStateChange((event, s) => {
    if (event === 'SIGNED_OUT' || (s?.user?.id && s.user.id !== user.id)) lockPractice();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === store.clearMarkerKey || event.key === null) {
      if (!store.isCurrent()) lockPractice();
    }
  });
  window.addEventListener('online', () => {
    if (!locked && session?.unsynced && !pending && !conflict) persist();
  });
  window.addEventListener('focus', verify);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) verify();
  });
  const id = params.get('session');
  if (id) {
    session = await store.load(id);
    if (locked || !(await store.verifyOwner())) {
      lockPractice();
      return;
    }
    if (!session) throw new Error('This saved practice is unavailable. Return to My practice and choose a topic.');
    // Recover local drafts written before numeric answers had a separate slot.
    if (session.unsynced && session.version === 0 && session.subject === 'Maths') {
      session.state.questions.forEach((question, index) => {
        if (question.shortAnswer && question.entry != null && globalThis.MathsResponse) {
          setNumber(session.state, index, question.entry);
          delete question.entry;
        }
      });
    }
    saveStatus.textContent = session.unsynced ? 'Loaded your saved browser progress.' : 'Loaded your saved practice.';
    if (session.unsynced) persist();
  } else {
    await prepare(user.id, profile.year_level || '1');
    if (locked) return;
    history.replaceState(null, '', 'student-practice.html?session=' + session.id);
    persist();
  }
  render();
}
init().catch((error) => {
  host.replaceChildren();
  const heading = document.createElement('h1');
  heading.textContent = 'Practice unavailable';
  const text = document.createElement('p');
  text.textContent = error.message || 'Please refresh and try again.';
  const link = document.createElement('a');
  link.href = 'practice.html';
  link.className = 'sp-primary';
  link.textContent = 'Back to my practice';
  host.append(heading, text, link);
});

