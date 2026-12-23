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
  const paths = {
    Level:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    Subject:'M12 5C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1v15',
    set:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6',
    progress:'M3 13h4v8H3zM10 8h4v13h-4zM17 3h4v18h-4z',
    correct:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
    bulb:'M9 18c0-5-4-4-4-10a7 7 0 0 1 14 0c0 6-4 5-4 10zM10 21h4M11 23h2',
    reset:'M8 4l-5 5 5 5M3 9h12a6 6 0 1 1 0 12h-4',
    logic:'M3 3h6a3 3 0 1 1 6 0h6v6a3 3 0 1 0 0 6v6h-6a3 3 0 1 0-6 0H3v-6a3 3 0 1 1 0-6z',
    maths:'M3 7h8M7 3v8M15 7h7M4 15l6 6M4 21l6-6M15 16h7M15 20h7',
    arrow:'M3 12h18M14 5l7 7-7 7'
  };
  function icon(name) {
    return '<svg class="icon" aria-hidden="true" viewBox="-1 -1 26 26" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="'+paths[name]+'"/></svg>';
  }
  $('batchLabel').innerHTML = icon('set')+'Practice set';
  function group(obj,name) {
    return '<div><span class="label">'+icon(name)+name+'</span><div class="switch" role="group" aria-label="'+name+'">'+
      Object.entries(obj).map(([id,label])=>'<button data-group="'+id+'" aria-pressed="'+key.includes(id)+'">'+label+'</button>').join('')+'</div></div>';
  }
  function controls() {
    $('picker').innerHTML='<div class="selectors">'+group(years,'Level')+group(subjects,'Subject')+'</div>';
    $('batch').innerHTML=Array.from({length:sizes[key]},(_,j)=>'<option value="'+(j+1)+'">Set '+(j+1)+'</option>').join('');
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
    $('jumpList').replaceChildren();
    $('panel').replaceChildren($('practiceView').content.cloneNode(true));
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
        $('notice').textContent=sync?'Your saved set includes hints and unfinished answers.':'Guest progress stays on this device.';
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
  function exampleFigure(f) {
    if(f.border) {
      const [rows,cols]=f.border;
      return '<div class="example-border" role="img" aria-label="'+rows+' rows and '+cols+' columns, with only outer edge shaded" style="--cols:'+cols+'">'+
        Array.from({length:rows*cols},(_,i)=>'<span class="'+(i<cols||i>=(rows-1)*cols||i%cols===0||i%cols===cols-1?'edge':'')+'"></span>').join('')+'</div>';
    }
    return figure(f);
  }
  function workedExample(q) {
    // Examples contain different questions and their own solutions only.
    // No challenge data or scoring changes are made by opening this panel.
    const ex=window.AcornAdvancedExamples?.[key]?.[q.title];
    if(!ex)return '';
    const images=(ex.visuals||[]).map(v=>'<figure class="example-visual"><figcaption>'+escape(v.label)+'</figcaption><div class="diagram">'+exampleFigure(v.figure)+'</div></figure>').join('');
    return '<details class="worked-example" id="worked-example"><summary>'+icon('Subject')+'<span><strong>Worked example</strong><small>Learn this method on a different question</small></span><span class="example-chevron" aria-hidden="true"></span></summary>'+
      '<div class="example-content"><h3>'+escape(ex.method)+'</h3><p class="example-question">'+escape(ex.prompt)+'</p>'+
      '<h4>Step-by-step solution</h4><ol>'+ex.steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol>'+
      (images?'<div class="example-visuals">'+images+'</div>':'')+
      '<p class="example-answer"><strong>Example answer:</strong> '+escape(ex.answer)+'</p><p class="example-return">Now close this example and try the challenge below.</p></div></details>';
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
    const hints=items.filter(q=>q.hint).length;
    $('jumpList').innerHTML=
      '<h3 class="label">'+icon('progress')+'Your progress</h3>'+
      '<div class="checked score"><b>'+count+'</b> of 10 checked</div>'+
      '<div class="meter"><div style="width:'+count*10+'%"></div></div>'+
      '<div class="metrics"><span class="score">'+icon('correct')+'<span><b>'+score+'</b> correct</span></span><span class="muted">'+icon('bulb')+hints+' hint'+(hints===1?'':'s')+' used</span></div>'+
      '<button id="jump" class="plain" aria-controls="nums" aria-expanded="'+expanded+'">'+(expanded?'Hide questions':'Jump to question')+'</button>'+
      '<div id="nums" class="numbers '+(expanded?'':'fold')+'">'+nums+'</div>'+
      '<button class="plain" id="reset">'+icon('reset')+'Reset set</button>';
    $('results').innerHTML=count===10?'<div class="setdone"><h3>Set complete · '+score+' / 10</h3><p>'+items.filter(q=>correct(q)&&!q.hint).length+' correct without hints.</p><div class="row">'+(score<10?'<button id="miss">Review mistakes</button>':'')+(index<sizes[key]?'<button class="primary" id="more">Next set →</button>':'<button id="other">Switch subject</button>')+'</div></div>':'';
  }
  // Keep prompts and answers on their original service path. Format the
  // visible clues only, without splitting decimals or numbered references.
  function prompt(q) {
    const stage=['Festival speakers','A place on stage','The concert line','Debate partners'].includes(q.title);
    const art=stage?'<img class="speakers" alt="" src="assets/advanced/speakers.webp" width="387" height="260">':'';
    const lines=q.q.trim().split(/(?<=[.?!])\s+(?=[A-Z]|\(\d+\))/);
    const ask=lines.length>1&&lines.at(-1).endsWith('?')?lines.pop():'';
    if(q.title==='Festival speakers' && lines[1]==='Positions run from 1 to 5 in order.'){
      lines.splice(1,1);
      lines[0]=lines[0].replace(/, (\w+) speak/, ' and $1 speak');
      for(let j=1;j<lines.length;j++){
        lines[j]=lines[j].replace('is earlier than','speaks before').replace('is 4 places after','speaks four places after');
      }
    }
    const lead=lines.shift();
    const list=lines.length>1?'<ul>'+lines.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ul>':'';
    return '<div class="prompt">'+art+'<h2>'+escape(q.title)+'</h2><p>'+escape(lead)+(lines.length===1?' '+escape(lines[0]):'')+'</p>'+
      list+(ask?'<p class="ask">'+escape(ask)+'</p>':'')+'</div>';
  }
  function render() {
    const q=items[at];
    progress();
    const choices=q.options.map((v,i)=>{
      const sel=q.pick===i, state=q.done?v===q.a?'right':sel?'wrong':'':sel?'chosen':'';
      return '<button class="choice '+(v.length>16?'long ':'')+state+'" data-choice="'+i+'" aria-pressed="'+sel+'" '+(q.done?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+escape(v)+'</span>'+(q.done&&state?'<span class="mark">'+(state==='right'?'✓':'×')+'</span>':'')+'</button>';
    }).join('');
    const feedback=!q.done?'':'<div id="feedback" tabindex="-1" class="solution '+(correct(q)?'right':'wrong')+'"><b>'+(correct(q)?'Correct! ':'The correct answer is ')+escape(q.a)+'</b><ol>'+q.steps.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ol></div>';
    const hint='<details id="hint" '+(q.hint?'open':'')+'><summary>'+icon('bulb')+'Need a hint?</summary><p>'+escape(q.h)+'</p></details>';
    const left=at?'<button id="previous">← Previous</button>':'<span></span>';
    const right=!q.done?'<button class="primary" id="check" '+(q.pick<0?'disabled':'')+'>Check answer '+icon('arrow')+'</button>':at<9||items.some(u=>!u.done)?'<button id="next" class="primary">'+(at<9?'Next question →':'Finish skipped questions')+'</button>':'';
    $('question').innerHTML=
      '<div class="between"><span class="pill">'+icon(key[1]==='T'?'logic':'maths')+years[key[0]]+' · '+subjects[key[1]]+'</span><span class="counter">Question '+(at+1)+' of 10</span></div>'+
      workedExample(q)+prompt(q)+(q.fig?'<div class="diagram">'+figure(q.fig)+'</div>':'')+
      '<div class="choices" role="group" aria-label="Choose one answer">'+choices+'</div>'+
      feedback+'<div class="controls">'+(q.done?'':hint)+left+right+'</div>';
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
      case 'jump':expanded=!expanded;progress();$('jump').focus({preventScroll:true});break;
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
