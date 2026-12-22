(() => {
  const main = document.querySelector('main');
  if (!main || document.getElementById('vocabularyYearTest')) return;
  if (!document.querySelector('link[href$="vocabulary-test.css"]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'css/vocabulary-test.css';
    document.head.appendChild(stylesheet);
  }

  const shuffle = values => [...values].sort(() => Math.random() - .5);
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const yearMatch = document.title.match(/Year\s+([1-6])/i) || document.body.textContent.match(/YEAR\s+([1-6])/i);
  const year = yearMatch?.[1] || '4';
  let questions = [], answers = [], index = 0, seconds = 1200, timer = null;

const buildQuestions=()=>acornDraw({kind:'words',year:window.SKILLUP_Y4_READING_LESSONS?'7':year,test:true});
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'vbtn primary vocabulary-test-launch';
  launch.textContent = 'Take 20-question Year Test';
  const launchHost = document.querySelector('.hero-actions, .subnav, .lesson-heading') || main;
  launchHost.appendChild(launch);

  const section = document.createElement('section');
  section.id = 'vocabularyYearTest';
  section.className = 'vocabulary-year-test';
  section.hidden = true;
  section.innerHTML = `
    <div class="vocabulary-test-head"><div><span>YEAR ${safe(year)} VOCABULARY TEST</span><h2>20-question independent test</h2></div><b id="vocabularyTestClock">20:00</b></div>
    <div id="vocabularyTestBody">
      <div class="vocabulary-test-progress"><span id="vocabularyTestCount"></span><i id="vocabularyTestBar"></i></div>
      <span class="question-type" id="vocabularyTestSkill"></span>
      <h3 id="vocabularyTestQuestion"></h3>
      <div class="vocab-answers" id="vocabularyTestAnswers"></div>
      <div class="vocabulary-test-actions"><button id="vocabularyTestPrevious">← Previous</button><button id="vocabularyTestClose">Back to lessons</button><button class="primary" id="vocabularyTestNext">Next →</button></div>
    </div>
    <div id="vocabularyTestResult" class="vocabulary-test-result" role="status" aria-live="polite" hidden></div>`;
  main.appendChild(section);
  const element = id => document.getElementById(id);

  function render() {
    const question = questions[index];
    element('vocabularyTestCount').textContent = `Question ${index + 1} of 20`;
    element('vocabularyTestBar').style.width = `${(index + 1) * 5}%`;
    element('vocabularyTestSkill').textContent = question.skill.toUpperCase();
    element('vocabularyTestQuestion').textContent = question.question;
    element('vocabularyTestAnswers').innerHTML = question.choices.map((choice, choiceIndex) => `<button type="button" data-choice="${choiceIndex}" class="${answers[index] === choiceIndex ? 'selected' : ''}">${safe(choice)}</button>`).join('');
    element('vocabularyTestAnswers').querySelectorAll('button').forEach(button => button.onclick = () => {
      answers[index] = Number(button.dataset.choice);
      render();
    });
    element('vocabularyTestPrevious').disabled = index === 0;
    element('vocabularyTestNext').textContent = index === 19 ? 'Finish test ✓' : 'Next →';
  }

  function updateClock() {
    element('vocabularyTestClock').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    if (seconds <= 0) finish();
    seconds--;
  }

  async function start() {
    questions = await buildQuestions();
    if (questions.length < 20) {
      alert('This course needs more unique questions before the Year Test can start.');
      return;
    }
    questions = questions.slice(0, 20);
    answers = Array(20).fill(null);
    index = 0;
    seconds = 1200;
    section.hidden = false;
    element('vocabularyTestBody').hidden = false;
    element('vocabularyTestResult').hidden = true;
    clearInterval(timer);
    updateClock();
    timer = setInterval(updateClock, 1000);
    render();
    section.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  function close() {
    clearInterval(timer);
    section.hidden = true;
    launch.scrollIntoView({behavior: 'smooth', block: 'center'});
    launch.focus();
  }

  async function finish() {
    clearInterval(timer);if(!await acornSubmit(questions,questions.map((q,i)=>q.choices[answers[i]])))return;
    let score = 0;
    questions.forEach((question, questionIndex) => {
      const chosen = answers[questionIndex] === null ? null : question.choices[answers[questionIndex]];
      if (String(chosen) === String(question.answer)) score++;
    });
    const percent = Math.round(score / 20 * 100);
    localStorage.setItem(`skillup-vocabulary-test-${year}`, JSON.stringify({score, total: 20, percent, date: new Date().toISOString()}));
    element('vocabularyTestBody').hidden = true;
    const result = element('vocabularyTestResult');
    result.hidden = false;
    window.saveVocabularyYearTest?.(score,20);
    result.innerHTML = `<span>FINAL MARK</span><strong>${score} / 20</strong><b>${percent}%</b><p>${percent >= 85 ? 'Excellent vocabulary knowledge!' : percent >= 70 ? 'Strong result. Review unfamiliar words before trying again.' : percent >= 50 ? 'Good effort. Return to Explore and Practice, then take another test.' : 'Spend more time in Explore and Practice before another test.'}</p><div class="vocabulary-test-actions"><button id="vocabularyTestReturn">Back to lessons</button><button class="primary" id="vocabularyTestAgain">New test</button></div>`;
    element('vocabularyTestReturn').onclick = close;
    element('vocabularyTestAgain').onclick = start;
  }

  launch.onclick = start;
  element('vocabularyTestClose').onclick = close;
  element('vocabularyTestPrevious').onclick = () => { if (index > 0) { index--; render(); } };
  element('vocabularyTestNext').onclick = () => { if (index < 19) { index++; render(); } else finish(); };
})();

