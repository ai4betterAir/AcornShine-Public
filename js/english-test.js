(() => {
  const host = document.querySelector('.english-workspace');
  const activity = document.getElementById('activityPanel');
  const lessonGrid = document.getElementById('lessonGrid');
  const workspaceHead = document.querySelector('.workspace-head');
  if (!host || !activity || !lessonGrid || !workspaceHead || typeof DATA === 'undefined') return;

  const shuffle = values => asShuffleChoices(values);
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let questions = [], answers = [], index = 0, timer = null, seconds = 1200;

  const startButton = document.createElement('button');
  startButton.type = 'button';
  startButton.id = 'english-test-start';
  startButton.className = 'english-test-launch';
  startButton.textContent = 'Take Year English Test · 20 questions';
  workspaceHead.appendChild(startButton);
  if (location.hash === '#english-test-start') {
    startButton.scrollIntoView({block: 'center'});
    startButton.focus({preventScroll: true});
  }

  const panel = document.createElement('section');
  panel.className = 'english-test-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="english-test-top">
      <div><span>YEAR ENGLISH TEST</span><h2 id="englishTestTitle">20-question test</h2></div>
      <div class="english-test-clock" id="englishTestClock" aria-label="Time remaining">20:00</div>
    </div>
    <div id="englishTestBody">
      <div class="english-test-progress"><span id="englishTestCount">Question 1 of 20</span><i id="englishTestBar"></i></div>
      <span class="english-test-skill" id="englishTestSkill"></span>
      <div class="english-test-context" id="englishTestContext" hidden></div>
      <h3 id="englishTestQuestion"></h3>
      <div class="answers" id="englishTestAnswers"></div>
      <div class="english-test-actions">
        <button class="secondary" id="englishTestPrevious">← Previous</button>
        <button class="secondary" id="englishTestExit">Back to lessons</button>
        <button class="primary" id="englishTestNext">Next →</button>
      </div>
    </div>
    <div class="english-test-result" id="englishTestResult" role="status" aria-live="polite" hidden></div>`;
  host.appendChild(panel);

  const element = id => document.getElementById(id);

  function showCourse() {
    clearInterval(timer);
    panel.hidden = true;
    lessonGrid.hidden = false;
    activity.hidden = false;
    YearTests.label(startButton,grade,'english','year');
    workspaceHead.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  let account,deadline,loading=false;
  function render() {
    account?.save(answers,index);
    const question = questions[index];
    element('englishTestCount').textContent = `Question ${index + 1} of ${questions.length}`;
    element('englishTestBar').style.width = `${((index + 1) / questions.length) * 100}%`;
    element('englishTestSkill').textContent = question.skill.toUpperCase();
    element('englishTestQuestion').textContent = question.question;
    const context = element('englishTestContext');
    context.hidden = !question.context;
    // Keep the pupil's place as they answer four questions on the same reading.
    if (context.activeReading !== question.context || context.activeYear !== grade) {
      context.activeReading = question.context;
      context.activeYear = grade;
      context.classList.remove('y6-passage');
      context.removeAttribute('tabindex');
      if (String(grade)==='6' && question.context) {
        window.renderYear6Text(context,question.context);
        context.tabIndex=0;
      } else {
        context.style.whiteSpace = 'pre-line';
        context.textContent = question.context || '';
      }
      context.scrollTop = 0;
    }
    element('englishTestAnswers').innerHTML = question.choices.map((choice, choiceIndex) =>
      `<button type="button" data-choice="${choiceIndex}" class="${answers[index] === choiceIndex ? 'selected' : ''}">${safe(choice)}</button>`
    ).join('');
    element('englishTestAnswers').querySelectorAll('button').forEach(button => button.onclick = () => {
      answers[index] = Number(button.dataset.choice);
      render();
    });
    element('englishTestPrevious').disabled = index === 0;
    element('englishTestNext').textContent = index === questions.length - 1 ? 'Finish test ✓' : 'Next →';
  }

  function updateClock() {
    seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000)); const minutes = Math.floor(seconds / 60);
    const remaining = String(seconds % 60).padStart(2, '0');
    element('englishTestClock').textContent = `${minutes}:${remaining}`;
    if (seconds <= 0) finish();

  }

  async function start(restart=false) {
    if(loading)return;
    loading=true;
    try{
    const selectedYear=grade;
    account=await YearTests.open(grade,'english','year',panel.firstElementChild,restart===true);
    if(grade!==selectedYear)return;
    element('englishTestContext').activeReading = null;
    questions = await acornDraw({kind:'english-test',year:String(grade),seed:account?.seed});
    if (grade!==selectedYear || questions.length !== 20) return;
    answers = Array(20).fill(null);
    deadline=account?.attach(questions.map(q=>[q.question,q.context,q.choices,q.answer]),1200000)??Date.now()+1200000;
    index=account?.saved?.position||0;
    if(account?.saved)answers=account.saved.answers.slice();
    seconds = 1200;
    lessonGrid.hidden = true;
    activity.hidden = true;
    panel.hidden = false;
    element('englishTestBody').hidden = false;
    element('englishTestResult').hidden = true;
    element('englishTestTitle').textContent = `Year ${grade} English · 20 questions`;
    clearInterval(timer);
    if(account?.complete)finish();
    else { render();timer=setInterval(updateClock,1000);updateClock(); }
    panel.scrollIntoView({behavior: 'smooth', block: 'start'});
    }finally{loading=false}
  }

  async function finish() {
    if(element('englishTestBody').hidden)return;clearInterval(timer);
    if(!await acornSubmit(questions,questions.map((q,i)=>q.choices[answers[i]])))return;
    if(!account?.complete&&answers.some(v=>v!=null)){window.dispatchEvent(new CustomEvent("acorn-complete",{detail:{kind:'test',subject:"english"}}));}
    clearInterval(timer);
    const bySkill = {};
    let score = 0;
    questions.forEach((question, questionIndex) => {
      const chosen = answers[questionIndex] === null ? null : question.choices[answers[questionIndex]];
      const correct = chosen === question.answer;
      score += correct ? 1 : 0;
      bySkill[question.skill] ||= {correct: 0, total: 0};
      bySkill[question.skill].total++;
      bySkill[question.skill].correct += correct ? 1 : 0;
    });
    account?.save(answers,index,score);
    const percent = Math.round(score / 20 * 100);
    localStorage.setItem(window.AcornDeviceProgress.key(`skillup-english-test-${grade}`), JSON.stringify({score, total: 20, percent, date: new Date().toISOString()}));
    element('englishTestBody').hidden = true;
    const result = element('englishTestResult');
    result.hidden = false;
    result.innerHTML = `
      <span>FINAL MARK</span><strong>${score} / 20</strong><b>${percent}%</b>
      <p>${percent >= 85 ? 'Excellent English work!' : percent >= 70 ? 'Strong result. Review the weaker skill below.' : percent >= 50 ? 'Good effort. Review the lessons, then try again.' : 'Return to the lessons and practice before another test.'}</p>
      <div class="english-test-breakdown">${Object.entries(bySkill).map(([name, value]) => `<div><span>${name}</span><b>${value.correct}/${value.total}</b></div>`).join('')}</div>
      <div class="english-test-actions"><button class="secondary" id="englishTestReview">Back to lessons</button><button class="primary" id="englishTestAgain">New test</button></div>`;
    element('englishTestReview').onclick = showCourse;
    element('englishTestAgain').onclick = ()=>start(true);
  }

  startButton.onclick = start;
  YearTests.label(startButton,grade,'english','year');
  element('gradeSelect')?.addEventListener('change',()=>{
    clearInterval(timer);
    if(!panel.hidden)showCourse();
    startButton.textContent='Take Year English Test · 20 questions';
    YearTests.label(startButton,grade,'english','year');
  });
  element('englishTestExit').onclick = showCourse;
  element('englishTestPrevious').onclick = () => { if (index > 0) { index--; render(); } };
  element('englishTestNext').onclick = () => {
    if (index < questions.length - 1) { index++; render(); }
    else finish();
  };
})();

