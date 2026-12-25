function practiceProfile(){
 try{
  const saved=JSON.parse(localStorage.getItem('tyProfile'));
  if(saved && typeof saved==='object' && !Array.isArray(saved))return saved;
 }catch{}
 return {studentName:'Learner',grade:'1',guest:true};
}
const profile=practiceProfile(),$=id=>document.getElementById(id),params=new URLSearchParams(location.search);let grade=params.get('grade')||params.get('year')||profile.grade||'2',topic='number',questions=[],idx=0,selected=null,score=0,attempted=0,completed=new Set();
const cfg={K:{label:'Kindergarten',max:10},1:{label:'Year 1',max:20},2:{label:'Year 2',max:1000},3:{label:'Year 3',max:10000},4:{label:'Year 4',max:100000},5:{label:'Year 5',max:1000000},6:{label:'Year 6',max:1000000}};
if(!Object.hasOwn(cfg,grade))grade='1';
const base=[['addition','+','Addition','Add numbers with confidence'],['subtraction','−','Subtraction','Find the difference'],['multiplication','×','Multiplication','Equal groups and facts'],['division','÷','Division','Sharing and grouping'],['number','123','Number Sense','Place value and comparison'],['mixed','⚡','Mixed Challenge','Use different maths skills']];
const y2=[['number','123','Number & Place Value','Hundreds, tens, ones and number forms'],['compare','<>','Compare & Order','Greater than, less than and ordering'],['skipcount','↗','Skip Counting','Forward and backward patterns'],['evenodd','2·4','Even & Odd','Pairs and leftovers'],['basicfacts','★','Basic Facts','Fast addition and subtraction facts'],['doubles','2×','Doubles & Near Doubles','Use doubles to add quickly'],['make10','10','Make a Ten','Bridge through 10'],['addition','+','Addition','Mental and written strategies'],['addition2','+','2-Digit Addition','Regroup tens and ones'],['subtraction','−','Subtraction','Count back and find differences'],['subtraction2','−','2-Digit Subtraction','Regroup tens and ones'],['addsub','↔','Addition & Subtraction','Fact families and inverse operations'],['patterns','◆','Patterns','Repeating and growing patterns'],['equations','=','Equations & Equality','Missing numbers and balance'],['equalgroups','●●','Equal Groups','Repeated addition'],['multiplication','×','Multiplication','2s, 3s, 5s and 10s'],['division','÷','Division','Sharing and grouping'],['fractions','½','Fractions','Halves, thirds and quarters'],['money','$','Money','Australian coins, totals and change'],['time','◷','Time','5-minute intervals and duration'],['calendar','▣','Calendar','Days, weeks and months'],['length','cm','Length','Centimetres and metres'],['area','▦','Area','Covering and grid area'],['mass','⚖','Mass','Heavier, lighter and measuring'],['capacity','◫','Capacity & Volume','Compare and measure'],['shapes2d','△','2D Shapes','Sides, vertices and symmetry'],['shapes3d','▣','3D Objects','Faces and surfaces'],['position','⌖','Position','Directions, paths and turns'],['data','▥','Data','Tables and graphs'],['chance','?','Chance','Likely, unlikely and impossible'],['wordproblems','ABC','Word Problems','Mixed Year 2 real-life problems'],['mixed','⚡','Mixed Challenge','Questions from across Year 2']];
function topicList(){if(grade==='K')return [...KINDY_MATHS.topics,...base];if(grade==='1'&&window.TY_YEAR1)return window.TY_YEAR1.topics;if(grade==='2'&&window.TY_YEAR2)return window.TY_YEAR2.topics;if(grade==='2')return y2;if(['3','4','5'].includes(grade)&&window.TY_YEARS345)return window.TY_YEARS345.topics[grade];if(grade==='6'&&window.TY_YEAR6)return window.TY_YEAR6.topics;return base}
function setSize(){return 10}
function yearDescription(){if(grade==='1')return 'Foundation number, operations, patterns, measurement, shapes, data and word problems.';if(grade==='2')return 'All 12 textbook chapters, with advanced material moved into Year 3.';if(grade==='3')return 'Whole numbers, multiplication and division, fractions, measurement, geometry and the advanced topics moved from the Grade 2 textbook.';if(grade==='4')return 'All 14 textbook chapters: place value, operations, measurement, data and probability, fractions, geometry, area and volume, decimals, equations and functions.';if(grade==='5')return 'Fractions, decimals, percentages, ratio, powers, early algebra, rate, volume, geometry and data.';if(grade==='6')return 'Eight textbook-based groups: number and decimals, algebra, integers, fractions, data and probability, geometry, ratio and percent, and measurement.';return 'Core maths practice matched to the selected year.'}
function buildTopics(){let list=topicList(),host=$('topicGrid');host.innerHTML='';$('topicHeading').textContent=`${cfg[grade].label} Maths — skill library`;$('topicIntro').textContent=`${list.length-1} topic areas. ${yearDescription()}`;list.forEach((x,i)=>{let b=document.createElement('button');b.className='p-topic '+(i===0?'active':'');b.dataset.topic=x[0];b.innerHTML=`<b>${x[1]}</b><strong>${x[2]}</strong><span>${x[3]}</span>`;b.onclick=()=>{host.querySelectorAll('button').forEach(z=>z.classList.remove('active'));b.classList.add('active');topic=x[0];buildSet();$('quiz').scrollIntoView({behavior:'smooth'})};host.appendChild(b)});topic=list[0][0]}
function topicName(){let x=topicList().find(x=>x[0]===topic);return x?x[2]:topic}

let version=0;
async function buildSet(){
 const request=++version;
 await new Promise(requestAnimationFrame);
 if(request!==version)return;
 const batch=await acornDraw({kind:'maths',year:grade,topic,count:setSize()});
 if(request!==version)return;
 questions=batch.map((q,i)=>({...q,typed:!!(i%2&&q.numeric)}));
 idx=score=attempted=0;completed.clear();render()
}
function render(){if(!questions[idx])return;let z=questions[idx];$('yearTag').textContent=`${cfg[grade].label.toUpperCase()} MATHS`;$('welcomeText').textContent=`Hi ${profile.studentName||'there'}! ${yearDescription()}`;$('topicBadge').textContent=topicName();$('quizTitle').textContent=`${topicName()} Practice`;$('qCount').textContent=`${idx+1} / ${questions.length}`;$('qBar').style.width=`${((idx+1)/questions.length)*100}%`;$('questionText').textContent=z.text;window.SKILLUP_GEOMETRY?.renderImage('practiceGeometryFigure',z);$('tipText').textContent=z.tip||'Read the question again and decide which operation you need.';$('scoreText').textContent=`${score} / ${attempted}`;$('practiceFeedback').textContent='';selected=null;let h=$('answerChoices');
 h.previousElementSibling?.classList.contains('rl-short')&&h.previousElementSibling.remove();
 $('checkAnswer').disabled=false;
 h.classList.remove('rl-conceal');h.style.removeProperty('display');h.innerHTML='';
if(z.typed){
 const input=MathsResponse.mount(h,z,z.entry,value=>{z.entry=value;selected=null},()=>$('checkAnswer').click());
 if(completed.has(idx)){
   input.disabled=true;
   $('practiceFeedback').textContent=z.feedback;
   $('practiceFeedback').style.color=z.correct?'#277c48':'#ad4949';
 }
}else z.choices.forEach((v,i)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>{h.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');selected=i};h.appendChild(b)});
 if(!z.markId && !z.typed && idx%2 && !completed.has(idx)){
   window.ResponseLab?.attach(h,$('checkAnswer'),z.answer,z.text,'maths',{values:z.choices});
 }
 nav()}
function nav(){let h=$('questionNav');h.innerHTML='';questions.forEach((_,i)=>{let b=document.createElement('button');b.textContent=i+1;if(i===idx)b.classList.add('current');if(completed.has(i))b.classList.add('done');b.onclick=()=>{idx=i;render()};h.appendChild(b)})}
$('checkAnswer').onclick=async()=>{
const row=questions[idx];
if(completed.has(idx))return;
if(row.typed&&!MathsResponse.parse(row.entry||'')){$('practiceFeedback').textContent='Enter a number, decimal or fraction.';return}
if(row.typed||selected!==null){if(!await acornMark(row,row.typed?row.entry:row.choices[selected]))return}
if(row.typed){
 const result=MathsResponse.check(row,row.entry||'');
 const input=$('answerChoices').querySelector('input');
 if(!result.valid){$('practiceFeedback').textContent=result.help;input.focus();return}
 input.disabled=true;
 row.correct=result.ok;row.hint=result.help;
 selected=result.ok?row.choices.findIndex(v=>String(v)===String(row.answer)):-1;
}
if(selected===null){$('practiceFeedback').textContent='Choose an answer first.';return}if(completed.has(idx))return;let z=questions[idx],ci=z.choices.findIndex(v=>String(v)===String(z.answer)),ok=selected===ci;attempted++;if(ok)score++;document.querySelectorAll('#answerChoices button').forEach((b,i)=>{b.disabled=true;if(i===ci){b.classList.add('correct');b.textContent='✓ '+b.textContent}else if(i===selected){b.classList.add('wrong');b.textContent='✕ '+b.textContent}});$('practiceFeedback').textContent=ok?'✓ Correct! Great work.':`Not quite. The correct answer is ${z.choices[ci]}.`;if(row.typed){
 if(!ok&&row.hint)$('practiceFeedback').textContent=row.hint+' '+$('practiceFeedback').textContent;
 row.feedback=$('practiceFeedback').textContent;
}
$('practiceFeedback').style.color=ok?'#277c48':'#ad4949';completed.add(idx);
{
      const journalSet=[questions,grade,'maths',topic,completed.size===questions.length];
      import('./journal-practice.js?v=practice-d1e6b38cc5').then(j=>j.record(...journalSet)).catch(()=>{});
    }
if(completed.size===questions.length){window.dispatchEvent(new CustomEvent("acorn-complete",{detail:{kind:'practice',subject:"maths"}}));}$('scoreText').textContent=`${score} / ${attempted}`;nav();save()};$('nextQuestion').onclick=()=>{idx=(idx+1)%questions.length;render()};$('restartBtn').onclick=buildSet;$('gradeSelect').value=grade;if($('studentChip'))$('studentChip').textContent=profile.studentName||'Student';$('gradeSelect').onchange=e=>{grade=e.target.value;profile.grade=grade;if(!profile.guest)localStorage.setItem('tyProfile',JSON.stringify(profile));buildTopics();buildSet()};function save(){if(profile.guest)return;let all=JSON.parse(localStorage.getItem('tyPracticeProgress')||'{}');all[`${grade}-${topic}`]={score,attempted,date:new Date().toISOString()};localStorage.setItem('tyPracticeProgress',JSON.stringify(all))}buildTopics();buildSet();

