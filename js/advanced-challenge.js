// One ten-item set per progress record. Option order and IDs are stable across devices.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const sizes = {'5M':30,'5T':20,'6M':40,'6T':30,SM:60,ST:60};
  const years = {5:'Year 5',6:'Year 6',S:'Selective'};
  const subjects = {M:'Maths',T:'Logic'};
  const params = new URLSearchParams(location.search);
  async function rpc(name,body) {
    const config=window.SKILLUP_SUPABASE;
    const res=await fetch(config.url+'/rest/v1/rpc/acorn_'+name,{
      method:'POST',headers:{'Content-Type':'application/json',apikey:config.anonKey},
      body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(16000)
    });
    if(!res.ok) throw Object.assign(new Error('Practice service unavailable'),{status:res.status});
    return res.json();
  }
  async function getQuestion(q) {
    if(q.ticket)return;
    const item=await rpc('issue',{p_id:q.id});
    if(item.id!==q.id||!Array.isArray(item.options))throw Error('Invalid item');
    Object.assign(q,item);
  }
  async function mark(q) {
    const grade=()=>rpc('mark',{p_ticket:q.ticket,p_choice:q.pick});
    try { Object.assign(q,await grade()); }
    catch(err) {
      if(err.status!==409)throw err;
      q.ticket=null;await getQuestion(q);Object.assign(q,await grade());
    }
  }
  let view=0;
  async function display(check=false) {
    const version=++view, q=items[at], pos=at;
    const current=()=>version===view&&items?.[pos]===q;
    progress();
    $('question').innerHTML='<p role="status">'+(check?'Checking your answer…':'Loading your question…')+'</p>';
    try {
      await getQuestion(q);
      if(!current())return;
      if(q.pick>=q.options.length){q.pick=-1;q.done=false;}
      if((check||q.done)&&!q.steps)await mark(q);
      if(!current())return;
      if(check&&!q.done){
        q.done=true;sync?.check(q.pick,q.ok);
      }
      save();render();
      if(check) {
        $('feedback').focus({preventScroll:true});
        $('feedback').scrollIntoView({block:innerWidth<741?'center':'nearest'});
      }
    } catch(err) {
      if(!current())return;
      $('question').innerHTML='<p role="alert">'+(err.status===429?'Please pause before trying again.':'Check your connection and try again.')+'</p><button id="retry">Try again</button>';
      $('retry').onclick=()=>display(check);
    }
  }
  const memory = new Map();
  let key, index, items, at, sync, expanded, request = 0;
  const escape = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const local = suffix => window.AcornDeviceProgress?.key('advanced.v1.'+suffix) || 'advanced.v1.'+suffix;
  function read(k) {
    try {return JSON.parse(localStorage.getItem(local(k)))}
    catch {return memory.get(k)}
  }
  function write(k,value) {
    memory.set(k,value);
    try {localStorage.setItem(local(k),JSON.stringify(value))}
    catch {if(!sync) $('notice').textContent='Storage is unavailable. Keep this page open to retain your results.'}
  }
  function save() {
    const rows=items.map(q=>[q.pick,q.done,q.hint,q.ok]);
    write(key+'.'+index,{rows,at});
    write(key+'.last',index);
  }
  function group(obj,name) {
    return '<div><span class="label">'+name+'</span><div class="switch" role="group" aria-label="'+name+'">'+
      Object.entries(obj).map(([id,label])=>'<button data-group="'+id+'" aria-pressed="'+key.includes(id)+'">'+label+'</button>').join('')+'</div></div>';
  }
  function controls() {
    $('picker').innerHTML='<div class="selectors">'+group(years,'Level')+group(subjects,'Subject')+'</div>';
    $('batch').innerHTML=Array.from({length:sizes[key]},(_,j)=>'<option value="'+(j+1)+'">Set '+(j+1)+' of '+sizes[key]+' · '+key+'-'+String(10*j+1).padStart(3,'0')+' – '+String(10*j+10).padStart(3,'0')+'</option>').join('');
    $('batch').value=index;
  }
  async function open(code,number) {
    const ticket=++request;
    key=Object.hasOwn(sizes,code)?code:'ST';
    const requested=Number(number||read(key+'.last')||1);
    index=Number.isInteger(requested)&&requested>0&&requested<=sizes[key]?requested:1;
    history.replaceState(null,'','?bank='+key+'&set='+index);
    controls();
    sync=null; expanded=false; items=null;
    $('notice').textContent='';
    $('jumpList').replaceChildren();
    $('panel').innerHTML='<div id="quiz"><article class="panel card" tabindex="-1" id="question" aria-label="Question">Loading your set…</article><div id="results"></div></div><p class="muted" id="notice" role="status"></p>';
    try {
      const start=account=>{
        if(ticket!==request)return;
        sync=account;
        if(sync?.setNumber && sync.setNumber!==index){
          index=sync.setNumber;
          $('batch').value=index;
          history.replaceState(null,'','?bank='+key+'&set='+index);
        }
        const saved=read(key+'.'+index);
        items=Array.from({length:10},(_,i)=>{
          const id=key+'-'+String((index-1)*10+i+1).padStart(3,'0');
          const [chosen,checked,hint,prior]=saved?.rows?.[i]||[-1,false,false];
          const done=sync?sync.mark(i):!!checked;
          const pick=sync?(done?sync.answer(i):sync.draft(i)):chosen;
          const valid=Number.isInteger(pick)&&pick>=0&&pick<5;
          return {id,ok:sync?sync.isCorrect(i):prior,pick:valid?pick:-1,done:done&&valid,hint:sync?sync.usedHint(i):!!hint};
        });
        at=sync?sync.at:Number.isInteger(saved?.at)&&items[saved.at]?saved.at:0;
        $('notice').textContent=sync?'Your saved set includes hints and unfinished answers.':'Practice progress stays in this browser.';
        save();display();
        // Older device-only records stored choices without their correctness.
        restoreLegacy(items);
      };
      if(window.ExamProgress) {
        ExamProgress.open($('quiz'),'selective',key[1]==='M'?'maths-challenge':'thinking-challenge','advanced.v1.'+key+'.'+index,10,start,{
          resumeBank:!number, maxSet:sizes[key]
        });
      } else start(null);
    } catch(e) {
      if(ticket!==request)return;
      $('question').innerHTML='<h2>Could not load this set</h2><p>Check your connection and try again.</p><button id="retry">Try again</button>';
      $('retry').onclick=()=>open(key,index);
    }
  }
  function grid(cells,n,label) {
    return '<div class="grid" role="img" aria-label="'+escape(label)+'" style="--cols:'+n+'">'+cells.map(c=>'<span class="'+(c==='#'?'fill':c==='_'?'blank':'')+'">'+(c==='#'||c==='_'?'':escape(c))+'</span>').join('')+'</div>';
  }
  function figure(f) {
    if(f.rows) return '<table>'+f.rows.map((row,i)=>'<tr>'+row.map((x,j)=>{
      const tag=i&&j?'td':'th';return '<'+tag+'>'+escape(x)+'</'+tag+'>';
    }).join('')+'</tr>').join('')+'</table>';
    if(f.star){const [n,v]=f.star;return grid(Array.from({length:n*n},(_,j)=>j===v?'★':''),n,n+' by '+n+' board. Star in cell '+(v+1)+', counting across rows.')}
    if(f.net){const [a,b,c,d,e,g]=f.net;return grid(['_',e,'_','_',a,b,c,d,'_',g,'_','_'],4,'Belt '+[a,b,c,d].join(', ')+' with '+e+' above '+b+' and '+g+' below '+b)}
    if(f.overlay){const [n,...panels]=f.overlay;return panels.map((p,i)=>grid(Array.from({length:n*n},(_,j)=>p.includes(j)?'#':''),n,(i?'Right':'Left')+' panel. Shaded positions counting across rows from one: '+p.map(x=>x+1).join(', '))).join('')}
    if(f.road) {
      const [w,h,c,r]=f.road;
      const x=j=>24+32*j,y=j=>14+32*(h-j);
      let svg='<svg viewBox="0 0 '+(x(w)+25)+' '+(y(0)+16)+'" role="img" aria-label="A is the bottom left corner and B is the top right. The marked segment is closed.">';
      for(let j=0;j<=w;j++)svg+='<path stroke="#226b56" stroke-width="2" d="M'+x(j)+' 14 V'+y(0)+'"/>';
      for(let j=0;j<=h;j++)svg+='<path stroke="#226b56" stroke-width="2" d="M24 '+y(j)+' H'+x(w)+'"/>';
      return svg+'<g transform="translate('+x(c)+' '+y(r)+')"><path d="M1 0h30" stroke="white" stroke-width="5"/><path d="M1 0h30" stroke="#bc4324" stroke-width="3" stroke-dasharray="4 3"/><path d="M10 -6l12 12M10 6l12 -12" stroke="#bc4324" stroke-width="3"/></g><text x="5" y="'+(y(0)+5)+'">A</text><text x="'+(x(w)+6)+'" y="19">B</text></svg>';
    }
    return '';
  }
  async function restoreLegacy(rows) {
    for(const q of rows){
      if(rows!==items)return;
      if(q.done&&q.ok==null&&q!==rows[at]){
        try {
          await getQuestion(q);await mark(q);
          if(rows===items){save();progress()}
        }catch{ /* Opening this question retries the review. */ }
      }
    }
  }
  const correct=q=>q.done&&q.ok===true;
  function progress() {
    const count=items.filter(q=>q.done).length, score=items.filter(correct).length;
    const nums=items.map((q,i)=>'<button data-jump="'+i+'" aria-current="'+(i===at)+'" aria-label="Question '+(i+1)+(q.done?correct(q)?', correct':', incorrect':'')+'" class="'+(q.done?correct(q)?'right':'wrong':'')+'">'+(i+1)+(q.done?correct(q)?' ✓':' ×':'')+'</button>').join('');
    $('jumpList').innerHTML='<div class="between divide"><span class="score"><b>'+count+'</b> / 10 checked</span><span class="score"><b>'+score+'</b> correct</span></div><div class="meter"><div style="width:'+count*10+'%"></div></div><div class="tools"><button id="jump" class="plain" aria-expanded="'+expanded+'">Jump to question</button><span class="muted">'+items.filter(q=>q.hint).length+' hints used</span><button class="plain" id="reset">Reset set</button></div><div id="nums" class="numbers '+(expanded?'':'fold')+'">'+nums+'</div>';
    $('results').innerHTML=count===10?'<div class="setdone"><h3>Set complete · '+score+' / 10</h3><p>'+items.filter(q=>correct(q)&&!q.hint).length+' correct without hints.</p><div class="row">'+(score<10?'<button id="miss">Review mistakes</button>':'')+(index<sizes[key]?'<button class="primary" id="more">Next set →</button>':'<button id="other">Switch subject</button>')+'</div></div>':'';
  }
  function render() {
    const q=items[at];
    progress();
    const choices=q.options.map((v,i)=>{
      const sel=q.pick===i, state=q.done?v===q.a?'right':sel?'wrong':'':sel?'chosen':'';
      return '<button class="choice '+state+'" data-choice="'+i+'" aria-pressed="'+sel+'" '+(q.done?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+escape(v)+'</span>'+(q.done&&state?'<span class="mark">'+(state==='right'?'✓':'×')+'</span>':'')+'</button>';
    }).join('');
    const feedback=!q.done?'':'<div id="feedback" tabindex="-1" class="solution '+(correct(q)?'right':'wrong')+'"><b>'+(correct(q)?'Correct! ':'The correct answer is ')+escape(q.a)+'</b><ol>'+q.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol></div>';
    const hint='<details id="hint" '+(q.hint?'open':'')+'><summary>Need a hint?</summary><p>'+escape(q.h)+'</p></details>';
    const left=at?'<button id="previous">← Previous</button>':'<span></span>';
    const right=!q.done?'<button class="primary" id="check" '+(q.pick<0?'disabled':'')+'>Check answer</button>':at<9||items.some(u=>!u.done)?'<button id="next" class="primary">'+(at<9?'Next question →':'Finish skipped questions')+'</button>':'';
    $('question').innerHTML='<div class="between"><span class="pill">'+years[key[0]]+' · '+subjects[key[1]]+'</span><span class="label">Question '+(at+1)+' of 10</span></div><h2>'+escape(q.title)+'</h2><p class="q">'+escape(q.q)+'</p>'+(q.fig?'<div class="diagram">'+figure(q.fig)+'</div>':'')+'<div class="choices" role="group" aria-label="Choose one answer">'+choices+'</div>'+(q.done?feedback:hint)+'<div class="controls">'+left+right+'</div>';
    if(!q.done)$('hint').ontoggle=e=>{
      if(e.target.open&&!q.hint&&items?.[at]===q){q.hint=true;sync?.hint(at);save();progress()}
    };
  }
  function jump(n) {
    if(!items[n]||n===at)return;
    at=n;expanded=false;sync?.move(at);save();display();
    $('question').focus({preventScroll:true});
    if(innerWidth<741||$('question').getBoundingClientRect().top<0)$('question').scrollIntoView();
  }
  $('batch').onchange=e=>open(key,e.target.value);
  $('main-content').addEventListener('click',e=>{
    const el=e.target.closest('button');
    if(!el||el.disabled)return;
    const {group,choice,jump:target}=el.dataset;
    if(group)return open(group in years?group+key[1]:key[0]+group);
    if(!items||$('quiz').inert)return;
    const q=items[at];
    if(target!==undefined)return jump(+target);
    if(choice!==undefined&&!q.done){
      q.pick=+choice;sync?.pick(q.pick);save();
      document.querySelectorAll('.choice').forEach((b,i)=>{b.classList.toggle('chosen',i===q.pick);b.setAttribute('aria-pressed',i===q.pick)});
      $('check').disabled=false;return;
    }
    switch(el.id){
      case 'jump':expanded=!expanded;progress();break;
      case 'reset':
        if(!confirm('Reset only this set of ten questions?'))return;
        write(key+'.'+index,null);
        if(sync)sync.restart();else open(key,index);
        break;
      case 'previous':jump(at-1);break;
      case 'next':jump(at<9?at+1:items.findIndex(u=>!u.done));break;
      case 'more':open(key,index+1);window.scrollTo(0,0);break;
      case 'other':open(key[0]+(key[1]==='M'?'T':'M'));window.scrollTo(0,0);break;
      case 'miss':{
        const pos=items.findIndex((u,j)=>j>at&&!correct(u));
        jump(pos<0?items.findIndex(u=>!correct(u)):pos);
        $('feedback')?.scrollIntoView({block:'center'});break;
      }
      case 'check':
        if(q.pick<0||q.done)return;
        display(true);break;
    }
  });
  open(params.get('bank')||'ST',params.get('set'));
})();
