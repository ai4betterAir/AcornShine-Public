// Topic challenges use a separate session. A retry draws new quantities.
(() => {
  function mount(host,opts){
    if(opts.course&&window.ExamProgress){
      ExamProgress.open(host,opts.course,opts.thinking?'thinking-challenge':'maths-challenge',
        (opts.thinking||opts.selective?'ac1:':'')+opts.topic,6,sync=>round(host,opts,sync));
    }else round(host,opts,null);
  }
  async function round(host,opts,sync){const deck=await acornDraw({kind:'challenge',guide:opts.guide,op:opts.op,year:opts.grade?String(opts.grade):'K',grade:+opts.grade||0,topic:opts.topic,course:({n3:'three',n5:'five'})[opts.course]||opts.course,thinking:!!opts.thinking,seed:sync?.seed});
    const box=document.createElement('div');box.className='as-challenge';
    host.replaceChildren(box);
    const add=(tag,text,cls='',parent=box)=>{
      const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;
    };
    function button(name,handler,cls='go',parent){
      const b=add('button',name,cls,parent);b.type='button';b.onclick=handler;return b;
    }
    let i=sync?.at||0,score=sync?.score||0;
    for(let n=0;n<i;n++)deck[n].pick=deck[n].options[sync.answer(n)];
    function show(){
      box.replaceChildren();
      const q=deck[i];
      add('div','Challenge · '+opts.title+' · '+(i+1)+' of '+deck.length,'eyebrow');
      const heading=add('h3',q.text);
      heading.tabIndex=-1;
      if(i)heading.focus();
      q.parts?.forEach((part,j)=>{
        const slab=add('div',(j+1)+'. '+part.text,'problem');
        const illustration=opts.illustrate?.(part);
        if(illustration)slab.insertAdjacentHTML('beforeend',illustration);
      });
      const choices=add('div','','options');
      const feedback=add('div','');feedback.setAttribute('role','status');
      async function answer(v,restoring=false){if(!await acornMark(q,v))return;
        if(q.pick!=null)return;
        q.pick=v;const right=v===q.answer;
        if(!restoring){
          if(right)score++;
          sync?.check(q.options.indexOf(v),right);
        }
        [...choices.children].forEach((el,j)=>{
          el.disabled=true;
          if(q.options[j]===q.answer)el.classList.add('good');
          else if(q.options[j]===v)el.classList.add('bad');
        });
        feedback.className='working';
        add('strong',(right?'Correct. ':'Answer: '+q.answer+'. ')+q.strategy,'',feedback);
        q.steps.forEach(line=>add('p',line,'',feedback));
        button(i===deck.length-1?'See results':'Next question →',()=>{
          if(++i<deck.length){sync?.move(i);show()}else finish();
        });
        if(!restoring)feedback.scrollIntoView({block:'nearest'});
      }
      q.options.forEach((v,j)=>{
        const b=button('',()=>answer(v),'',choices);add('b','ABCDE'[j],'',b);add('span',v,'',b);
      });
      if(sync?.mark(i))answer(q.options[sync.answer(i)],true);
    }
    function finish(){
      box.replaceChildren();
      const title=add('h3',score+' of '+deck.length+' correct');
      title.tabIndex=-1;title.focus();
      for(const q of deck){
        const details=add('details','');
        add('summary',(q.answer===q.pick?'Correct · ':'Review · ')+q.strategy,'',details);
        add('p',q.text,'',details);
        q.parts?.forEach(part=>{
          const note=add('div',part.text,'problem',details);
          const illustration=opts.illustrate?.(part);
          if(illustration)note.insertAdjacentHTML('beforeend',illustration);
        });
        add('p','Your answer: '+q.pick+' · Correct answer: '+q.answer,'',details);
        q.steps.forEach(s=>add('p',s,'',details));
      }
      button('Another challenge',()=>sync?sync.restart():mount(host,opts));
    }
    if(deck.length)show();else add('p','This exercise needs more examples. Try another topic.');
  }
  function launch(opts){
    const dialog=document.createElement('dialog');dialog.className='as-trail';
    dialog.setAttribute('aria-label',opts.title+' challenge');
    const bar=document.createElement('div');bar.className='as-level';
    const close=document.createElement('button');close.type='button';close.textContent='Close';
    close.onclick=()=>dialog.close();bar.append(close);
    const panel=document.createElement('div');
    dialog.append(bar,panel);dialog.onclose=()=>dialog.remove();document.body.append(dialog);
    dialog.showModal();mount(panel,opts);
  }
  globalThis.TopicChallenge={mount,launch};
})();


