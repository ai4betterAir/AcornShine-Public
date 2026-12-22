(() => {
  const sections = [
    { name: 'Reading', count: 14, minutes: 40, bank: window.SKILLUP_READING },
    { name: 'Mathematical Reasoning', count: 35, minutes: 40 },
    { name: 'Thinking Skills', count: 30, minutes: 30, bank: window.SKILLUP_THINKING }
  ];
  const byId = id => document.getElementById(id);
  const session = byId('session');
  const paper = byId('paper');
  const next = byId('next');
  let sectionIndex = 0;
  let index = 0;
  let deadline = 0;
  let timer;
  let questions = [];
  let answers = [];
  let sync, parts, active=false;
  const begin = byId('begin');
  const scoreOf = part => part.questions.filter((q,j) =>
    part.answers[j] != null && String(part.answers[j]) === String(q.answer)).length;
  function checkpoint(phase='active',expired=false){
    if(!sync)return;
    const choices=parts.flatMap(part=>part.questions.map((q,i)=>{
      const pick=part.answers[i];
      return pick==null?null:q.choices.indexOf(pick);
    }));
    const scores=parts.slice(0,sectionIndex+(phase==='active'?0:1)).map(scoreOf);
    sync.save({answers:choices,position:index,deadline,section:sectionIndex,phase,scores,expired});
  }

  function add(parent, tag, content) {
    const element = document.createElement(tag);
    element.textContent = content;
    parent.append(element);
    return element;
  }
  function format(q, value) {
    if (!q.steps || !/^-?\d{4,}$/.test(value)) return value;
    return Number(value).toLocaleString('en-AU');
  }
  function figure(parent, q) {
    if (!q.figure) return;
    // Markup is produced solely by the local course diagram renderers.
    const host = document.createElement('div');
    host.className = 'oc-figure';
    host.innerHTML = q.figure;
    parent.append(host);
  }
  function displayQuestion() {
    const section = sections[sectionIndex];
    const q = questions[index];
    byId('exam-title').textContent = section.name + ' · Question ' + (index + 1) + ' of ' + questions.length;
    paper.replaceChildren();
    add(paper, 'p', q.text).style.whiteSpace = 'pre-wrap';
    figure(paper,q);
    if (q.image) {
      const image = document.createElement('img');
      image.src = q.image;
      image.alt = q.imageAlt || 'Reasoning diagram';
      image.style.maxWidth = '100%';
      paper.append(image);
    }
    q.choices.forEach(choice => {
      const label = add(paper, 'label', format(q, choice));
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'response';
      radio.checked = answers[index] === choice;
      radio.onchange = () => { answers[index] = choice; checkpoint(); };
      label.prepend(radio);
    });
    byId('previous').disabled = index === 0;
    next.textContent = index === questions.length - 1 ? 'Finish section' : 'Next question';
  }
  function tick() {
    const left = Math.ceil((deadline - Date.now()) / 1000);
    if (left <= 0) return finishSection(true);
    byId('clock').textContent = 'Time remaining · ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2,'0');
  }
  function startSection(saved=null) {
    clearInterval(timer);
    active=true;
    paper.replaceChildren();
    ({questions,answers}=parts[sectionIndex]);
    index=saved?.position??0;
    deadline=saved?.deadline_ms??Date.now()+sections[sectionIndex].minutes*60000;
    if(!saved)checkpoint();
    next.hidden = byId('previous').hidden = false;
    next.onclick = () => {
      if (index === questions.length - 1) return finishSection();
      index++;checkpoint();
      displayQuestion();
    };
    displayQuestion();
    timer=setInterval(tick,500);
    tick();
  }
  async function finishSection(expired=false) {
    if(!active)return;
    clearInterval(timer);
    if(!await acornSubmit(questions,answers))return;
    active=false;
    checkpoint(sectionIndex+1<sections.length?'break':'complete',expired);
    showSummary();
  }
  function showSummary() {
    byId('previous').hidden=true;
    byId('clock').textContent='';
    paper.replaceChildren();
    if(sectionIndex+1<sections.length){
      byId('exam-title').textContent=sections[sectionIndex].name+' complete';
      const following=sections[sectionIndex+1];
      add(paper,'p','Your next section is '+following.name+'. Its timer starts when you are ready.');
      next.hidden=false;
      next.textContent='Start '+following.name;
      next.onclick=()=>{sectionIndex++;startSection()};
      return;
    }
    byId('exam-title').textContent = 'Your mock exam results';
    add(paper,'h2','Total · '+parts.reduce((sum,p)=>sum+scoreOf(p),0)+' / 79');
    parts.forEach((part, i) => {
      const score = scoreOf(part);
      add(paper, 'h3', sections[i].name + ' · ' + score + ' / ' + part.questions.length);
      part.questions.forEach((q,j) => {
        const row = add(paper, 'details', '');
        add(row, 'summary', 'Question ' + (j + 1) + ' · ' + (String(part.answers[j]) === String(q.answer) ? 'Correct' : 'Review'));
        add(row, 'p', q.text);
        figure(row,q);
        if(q.image){const diagram=document.createElement('img');diagram.src=q.image;diagram.alt=q.imageAlt||'Question diagram';diagram.style.maxWidth='100%';row.append(diagram);}
        if(q.explanation||q.tip)add(row,'p',q.explanation||q.tip);
        add(row, 'p', 'Your answer: ' + format(q, part.answers[j] ?? 'Unanswered'));
        add(row, 'p', 'Correct answer: ' + format(q, q.answer));
      });
    });
    next.hidden = true;
    byId('begin').hidden = false;
    byId('begin').textContent = 'Start another mock exam';
  }
  byId('previous').onclick=()=>{
    if(index>0){index--;checkpoint();displayQuestion()}
  };
  async function launch(connection,saved){
    sync=connection;
    const rows=await acornDraw({kind:'oc-full',seed:sync?.seed});const all=sync?sync.draw(()=>rows):rows;if(!all)return;
    if(all.length!==79){
      byId('exam-title').textContent='Not enough distinct questions. Please try again.';
      session.hidden=false;
      return;
    }
    let offset=0;
    parts=sections.map(({count})=>{
      const questions=all.slice(offset,offset+count);
      const answers=questions.map((q,i)=>q.choices[saved?.answers[offset+i]]??null);
      offset+=count;
      return {questions,answers};
    });
    sectionIndex=saved?.section??0;
    for(let n=0;n<parts.length;n++)if(n<sectionIndex||saved?.phase==='complete'||n===sectionIndex&&saved?.phase==='break')await acornSubmit(parts[n].questions,parts[n].answers);
    begin.hidden=true;
    begin.onclick=()=>sync?sync.restart():launch(null,null);
    session.hidden=false;
    const line=document.querySelector('.mock-sync');
    if(line)session.prepend(line);
    if(saved?.phase==='complete'||saved?.phase==='break')showSummary();
    else startSection(saved);
    session.focus();
    session.scrollIntoView();
  }
  begin.onclick=()=>launch(null,null);
  window.MockProgress?.bind({course:'oc',paper:'full',host:begin,button:begin,launch});
})();

