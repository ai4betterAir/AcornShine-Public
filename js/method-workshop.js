// Optional practice. Each problem has two independently marked method steps and a final answer.
(() => {
  const strategies={
    bar:['Draw a bar model','Split a total into equal parts. Label the known part before finding the missing part.'],
    list:['Make a systematic list','Start with the smallest possible case. Change one thing at a time and stop when a case repeats.'],
    back:['Work backwards','Start with the final amount. Undo the last operation first. Check by going forwards.'],
    check:['Guess and check','Try one simple arrangement. Use the difference from the target to improve your guess.'],
    pattern:['Look for a pattern','Find what repeats or grows. Use one complete group to predict a later result.'],
    simplify:['Solve a simpler problem','Remove a complication, solve the smaller problem, then put back the missing part.']
  };
  const add=(host,tag,text,style='')=>{
    const el=document.createElement(tag);
    el.className=style;
    if(text!==null)el.textContent=text;
    host.append(el);
    return el;
  };
  const action=(host,name,run,style='')=>{
    const b=add(host,'button',name,'rl-action '+style);
    b.type='button';b.onclick=run;
    return b;
  };
  function modal(title){
    const dialog=add(document.body,'dialog',null,'fl-modal');
    dialog.setAttribute('aria-label',title);
    const head=add(dialog,'div',null,'fl-head fl-top');
    add(head,'span',title);
    action(head,'Close',()=>dialog.close());
    const panel=add(dialog,'section',null,'fl-panel');
    dialog.addEventListener('close',()=>dialog.remove());
    dialog.showModal();
    return {dialog,panel};
  }
  function mark(problem,entries){
    return problem.steps.map(([,key],i)=>{
      const raw=entries[i].trim();
      if(!raw)return false;
      const q={answer:key,text:problem.steps[i][0]};
      return !!MathsResponse.check(q,raw).ok;
    });
  }
  function method(topic,year){
    const {panel,dialog}=modal('Challenge · Show your working');
    const level=Math.min(6,Math.max(4,year));
    let seed=Math.floor(Math.random()*800);
    let current=topic;
    async function show(){
      panel.replaceChildren();
      const q=await acornDraw({kind:'workshop',topic:String(current),grade:Number(year)});
      const [strategy,tip]=strategies[q.strategy];
      add(panel,'small','Optional · P'+level+' style · 3 marks');
      add(panel,'h2',q.title);
      add(panel,'p',q.question,'fl-question');
      const guide=add(panel,'details',null,'rl-hint');
      add(guide,'summary','Strategy · '+strategy);
      add(guide,'p',tip);
      if(q.parts){
        const bar=add(guide,'div',null,'fl-bar');
        bar.setAttribute('aria-label',q.parts+' equal parts');
        for(let i=0;i<q.parts;i++)add(bar,'span','?');
      }
      add(panel,'small','Each step earns one mark. Leave a box blank if you need to skip it.');
      const form=add(panel,'form',null);
      const fields=q.steps.map(([title],i)=>{
        const row=add(form,'fieldset',null);
        add(row,'legend',i===2?'Final answer · 1 mark':'Step '+(i+1)+' · 1 mark');
        const label=add(row,'label',title);
        const input=add(label,'input',null);
        input.autocomplete='off';input.maxLength=32;input.spellcheck=false;
        if(!/[\/\-]/.test(String(q.steps[i][1])))input.inputMode='decimal';
        return input;
      });
      const check=add(form,'button','Check my working','rl-action');
      check.type='submit';
      const feedback=add(panel,'div',null,'fl-score');
      feedback.setAttribute('role','status');feedback.tabIndex=-1;
      form.onsubmit=e=>{
        e.preventDefault();
        if(check.disabled)return;
        if(fields.every(f=>!f.value.trim())){feedback.textContent='Try at least one step first.';fields[0].focus();return}
        const marks=mark(q,fields.map(f=>f.value));
        const total=marks.filter(Boolean).length;
        fields.forEach((field,i)=>{
          field.readOnly=true;
          field.classList.add(marks[i]?'rl-good':'rl-miss');
          const [,key,rule]=q.steps[i];
          add(field.parentNode.parentNode,'p',(marks[i]?'✓ 1 mark':'0 marks')+' · '+rule+' Answer · '+key,'fl-answer');
        });
        check.disabled=true;check.hidden=true;
        feedback.textContent=total+' / 3 marks · Method '+Number(marks[0]+marks[1])+' / 2 · Final answer '+Number(marks[2])+' / 1';
        action(panel,'New problem',()=>{seed+=17;show()});
        const more=add(panel,'details',null,'rl-hint');
        add(more,'summary','Try another strategy');
        for(const [label,id] of [['Draw a bar model','ratio'],['Make a systematic list','factors'],['Work backwards','percentage'],['Guess and check','puzzle'],['Look for a pattern','patterns'],['Solve a simpler problem','area']]){
          action(more,label,()=>{current=id;seed+=23;show()});
        }
        feedback.focus();
      };
      dialog.scrollTop=0;
    }
    show();
  }

  // Every ordered fact appears once before the pool is shuffled again.
  const facts=(year,unit)=>acornDraw({kind:'fluency',year:String(year),unit});function fluency(year){
    const {panel,dialog}=modal('Year '+year+' · Timed fluency');
    const title=year<=2?'Addition within '+(year===1?10:20):'Times tables to 12 × 12';
    let timer,table=0;
    dialog.addEventListener('close',()=>clearInterval(timer));
    const historyKey=()=>('as.fluency.1.'+year+'.'+table);
    function history(){
      try{
        const list=JSON.parse(localStorage.getItem(historyKey())||'[]');
        return Array.isArray(list)?list.filter(r=>Number.isInteger(r.score)&&Number.isInteger(r.total)).slice(0,10):[];
      }catch{return []}
    }
    function intro(){
      panel.replaceChildren();
      add(panel,'h2',title);
      add(panel,'p','How many facts can you recall in 60 seconds? Type your answer and press Enter or Next. You can pass and review afterwards.');
      const recent=add(panel,'div',null);
      if(year>=3){
        const label=add(panel,'label','Choose a table');
        const select=add(label,'select',null);
        for(let i=0;i<=12;i++)add(select,'option',i?i+' times table':'Mixed tables').value=i;
        select.value=table;
        select.onchange=()=>{table=Number(select.value);renderHistory()};
      }
      action(panel,'Start 60 seconds',start);
      panel.append(recent);
      function renderHistory(){
        recent.replaceChildren();
        add(recent,'h3','Recent rounds on this device');
        const rows=history();
        if(!rows.length)add(recent,'p','Your completed rounds will appear here.');
        else{
          add(recent,'strong','Best of these rounds · '+Math.max(...rows.map(r=>r.score))+' correct');
          const list=add(recent,'ol',null);
          for(const row of rows)add(list,'li',row.date+' · '+row.score+' / '+row.total+' correct');
        }
        add(recent,'small','Only dates and scores are kept, up to ten per level and table. Other people using this browser can see them.');
      }
      renderHistory();
    }
    async function start(){const firstBatch=await facts(year,table);
      panel.replaceChildren();
      const clock=add(panel,'div','60 seconds left','fl-clock');
      clock.setAttribute('role','timer');
      add(panel,'h3',table?table+' times table':title);
      const record=[],form=add(panel,'form',null);
      const label=add(form,'label',null);
      const question=add(label,'span',null,'fl-sum');
      question.setAttribute('aria-live','polite');
      const input=add(label,'input',null);
      input.inputMode='numeric';input.autocomplete='off';input.maxLength=4;
      const row=add(form,'div',null,'fl-top');
      const next=add(row,'button','Next','rl-action');next.type='submit';
      action(row,'Pass',()=>submit(true),'fl-back');
      const status=add(panel,'p','','fl-status');
      status.setAttribute('role','status');
      action(panel,'End round',()=>finish(false),'fl-back');
      let pool=firstBatch,item,ended=false;
      const deadline=performance.now()+60000;
      async function draw(){
        if(!pool.length)pool=await facts(year,table);if(ended)return;
        item=pool.pop();
        question.textContent=item[0]+' = ?';
        input.value='';input.focus();
      }
      function submit(pass){
        if(ended)return;
        if(performance.now()>=deadline)return finish(true);
        const raw=input.value.trim();
        if(!pass&&!/^\d+$/.test(raw)){status.textContent='Enter a whole number or choose Pass.';input.focus();return}
        record.push({text:item[0],key:item[1],value:pass?'Passed':raw,correct:!pass&&Number(raw)===item[1]});
        status.textContent=record.length+' facts attempted';
        draw();
      }
      function finish(expired){
        if(ended)return;
        ended=true;clearInterval(timer);
        const score=record.filter(r=>r.correct).length;
        panel.replaceChildren();
        add(panel,'h2',expired?'Time is up':'Round ended early');
        add(panel,'p',score+' / '+record.length+' correct','fl-score');
        if(expired&&record.length){
          const data=[{score,total:record.length,date:new Date().toLocaleString('en-AU',{dateStyle:'short',timeStyle:'short'})},...history()].slice(0,10);
          try{localStorage.setItem(historyKey(),JSON.stringify(data));add(panel,'small','Saved on this device.')}
          catch{add(panel,'small','This browser could not save the score.')}
        }else add(panel,'small','Complete a full round with at least one attempt to record a score.');
        action(panel,'See history and play again',intro);
        const misses=record.filter(r=>!r.correct);
        if(misses.length){
          add(panel,'h3','Try these again');
          const list=add(panel,'ol',null);
          for(const r of misses)add(list,'li',r.text+' = '+r.key+' · Your answer · '+r.value);
        }
        dialog.scrollTop=0;
      }
      form.onsubmit=e=>{e.preventDefault();submit(false)};
      draw();
      timer=setInterval(()=>{
        const left=Math.ceil((deadline-performance.now())/1000);
        if(left<=0)return finish(true);
        clock.textContent=left+(left===1?' second':' seconds')+' left';
      },200);
    }
    intro();
  }
  function mount(host,year,topic){
    if(!host||!year)return;
    const row=add(host,'div',null,'fl-top');
    if(year<=4)action(row,'Timed fluency',()=>fluency(year));
    if(year>=4)action(row,'Challenge · Show working',()=>method(typeof topic==='function'?topic():topic,year));
    if(+year===5||+year===6)action(row,'Advanced Challenge',()=>location.assign('advanced-challenge.html?bank='+year+'M'));
    return row;
  }
  window.MethodWorkshop={mark,facts,mount,method,fluency};
})();


