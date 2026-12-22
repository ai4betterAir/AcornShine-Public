// Short response and evidence writing for the existing practice activities.
(() => {
  if (window.ResponseLab) return;
  const el = (tag, name, text) => {
    const node = document.createElement(tag);
    node.className = name;
    if (text != null) node.textContent = text;
    return node;
  };
  const button = (label, fn) => {
    const b = el('button', 'rl-action', label);
    b.type = 'button';
    b.onclick = fn;
    return b;
  };
  const normal = s => String(s ?? '').normalize('NFC').replace(/[‘’]/g,"'").replace(/[“”]/g,'"')
    .replace(/\s+/g,' ').trim();
  const fold = s => normal(s).toLocaleLowerCase('en-AU');
  const words = s => [...String(s).matchAll(/[\p{L}]+(?:['’\-][\p{L}]+)*|[\d]+(?:[.,:\/][\d]+)*/gu)];
  const stop = new Set('and the from into this with your you there are was that they their what which were would when have will does because been had some only than then his her for she'.split(' '));

  function task(answer, prompt, values, kind) {
    const text = normal(answer);
    const tokens = words(text);
    const grammar = kind === 'grammar';
    const other = values.map(normal).filter(v=>v !== text);
    const caseMatters = other.some(v=>fold(v) === fold(text)) || /write (the |a )?(capital|lowercase|upper.?case)/i.test(prompt);
    const same = (a,b) => (caseMatters ? normal : fold)(a) === (caseMatters ? normal : fold)(b);
    const distinct = tokens.filter(m => !other.some(v => words(v).some(t=>same(t[0],m[0]))));
    const sentence = tokens.length > 2 && kind !== 'maths';
    const symbol = grammar && !distinct.length && /punctuat|comma|apostrophe|semicolon|full stop|colon|dash/i.test(prompt)
      ? [...text.matchAll(/[;:,.?!'–—]/g)].find(m=>other.some(v=>v[m.index]!==m[0])) : null;
    const direct = !sentence;
    const target = symbol || (direct ? null : [...(distinct.length ? distinct : tokens)].sort((a,b) =>
      Number(stop.has(fold(a[0]))) - Number(stop.has(fold(b[0]))) || b[0].length-a[0].length)[0]);
    const key = target ? target[0] : text;
    let clue = target ? text.slice(0,target.index)+' ____ '+text.slice(target.index+key.length) : '';
    const gap = /_{2,}|…|□|\[\s*\]/.test(prompt);
    // Pair open-ended questions with the actual candidates, so there is one defensible key.
    const needsBank = /which|choose|identify|select|correct|best|pick|most|proper/i.test(prompt) && !/['"“”]/.test(prompt);
    if(grammar && !symbol && !gap && needsBank){
      const bank = target ? values.map(v=>{
        const ws=words(normal(v));
        return normal(v)===text?key:ws.find(m=>!tokens.some(t=>same(t[0],m[0])))?.[0]||ws[0]?.[0];
      }).filter(Boolean) : values;
      const unique=[...new Set(bank)].sort((a,b)=>String(a).localeCompare(String(b)));
      if(unique.length>1 && unique.join(' ').length<=180)clue=(clue?clue+'\n':'')+'Word bank · '+unique.join('   /   ');
    }
    const hint = key.length >= 3 && /^[\p{L}]+$/u.test(key) ? 'Starts with “'+key[0]+'” · '+key.length+' letters' : '';
    const label = symbol ? 'Type the missing punctuation' : target ? 'Fill the gap in the answer' : gap && grammar ? 'Type the missing part' :
      grammar && tokens.length>2 ? 'Write the correct sentence' : 'Type your answer';
    return {key, clue, hint, label, caseMatters, matches: raw => same(raw,key) || same(raw,text)};
  }

  // Form state stays with the card. The caller owns scoring, navigation and progress.
  function field(host, spec, value, onInput, onEnter) {
    const box = el('div','rl-field');
    const label = el('label','',spec.label);
    const input = el('input','rl-input');
    input.type='text';
    input.autocomplete='off';
    input.spellcheck=false;
    input.autocapitalize='none';
    input.setAttribute('autocorrect','off');
    input.maxLength=Math.max(100,spec.key.length+20);
    input.value=value || '';
    input.oninput=()=>onInput(input.value);
    input.onkeydown=e=>{
      if(e.key==='Enter' && !e.isComposing){e.preventDefault();onEnter()}
    };
    if(spec.clue)box.append(el('p','rl-clue',spec.clue));
    label.append(input);
    box.append(label);
    if(spec.caseMatters)box.append(el('small','','Check capital and small letters.'));
    if(spec.hint){
      const hint=el('span','rl-hint',spec.hint);
      hint.hidden=true;
      const toggle=button('Show a letter clue',()=>{
        hint.hidden=!hint.hidden;
        toggle.textContent=hint.hidden?'Show a letter clue':'Hide letter clue';
        toggle.setAttribute('aria-expanded',String(!hint.hidden));
      });
      toggle.setAttribute('aria-expanded','false');
      box.append(toggle,hint);
    }
    host.append(box);
    return {box,input};
  }

  function attach(options,check,answer,prompt,kind='reading',config={}) {
    if(!options || !answer && answer!==0)return;
    const buttons=[...options.querySelectorAll(config.selector||'button')];
    const values=config.values||buttons.map(b=>b.textContent.trim());
    const index=values.map(normal).indexOf(normal(answer));
    if(index<0||buttons.length<2||!normal(answer)||/<(?:svg|span|img|div)\b/i.test(answer))return;
    const spec=task(answer,prompt,values,kind);
    const host=el('div','rl-short');
    options.before(host);
    options.classList.add('rl-conceal');
    options.style.setProperty('display','none','important');
    let finished=false;
    const action=check||button('Check answer',()=>{});
    const {box,input}=field(host,spec,config.value,raw=>{action.disabled=!normal(raw);config.change?.(raw)},()=>action.click());
    if(!check)host.append(action);
    const switcher=button('Show choices',()=>{
      options.style.removeProperty('display');
      options.classList.remove('rl-conceal');
      host.remove();
      if(check){check.removeEventListener('click',mark,true);check.disabled=false}
      buttons[0].focus({preventScroll:true});
    });
    host.append(switcher);
    if(config.data || (kind==='maths'&&needList(prompt,answer)))box.prepend(el('p','rl-data',values.join('   ·   ')));
    action.disabled=!normal(input.value);
    function mark(event){
      if(!host.isConnected||finished)return;
      if(!normal(input.value)&&buttons.some(b=>b.getAttribute('aria-pressed')==='true'))return;
      if(!normal(input.value)){
        event.preventDefault();event.stopImmediatePropagation();input.focus();return;
      }
      const ok=spec.matches(input.value);
      const found=values.map(normal).indexOf(normal(input.value));
      const chosen=ok?index:found>=0&&found!==index?found:values.findIndex((_,n)=>n!==index&&!buttons[n].disabled);
      if(chosen<0){switcher.click();return}
      finished=true;
      input.readOnly=true;switcher.remove();
      input.classList.add(ok?'rl-good':'rl-miss');
      if(!ok)box.append(el('p','rl-key','Answer · '+answer));
      if(!check)action.remove();
      config.result?.(input.value,ok);
      buttons[chosen].click();
      if(config.retry && !ok){
        options.style.removeProperty('display');
      options.classList.remove('rl-conceal');
        host.remove();
      }
    }
    if(config.done){
      finished=true;input.readOnly=true;switcher.remove();
      if(!check)action.remove();
      if(!spec.matches(input.value))box.append(el('p','rl-key','Answer · '+answer));
    }else action.addEventListener('click',mark,true);
    return {host,input};
  }

  // A response is kept only for this page visit. Self-checks never add automatic marks.
  const drafts = new Map();
  function evidence(host, {key, prompt, model, clue, science=false}) {
    const box=el('details','rl-why');
    const label=el('label','',prompt);
    const input=el('textarea','');
    input.rows=4; input.maxLength=1200;
    input.placeholder=science?'I think … My observation was … This shows …':'I think … The text says … This shows …';
    const state=drafts.get(key)||{text:'',checks:[false,false,false]};
    drafts.set(key,state);
    input.value=state.text;
    label.append(input);
    const sample=el('section','rl-model');
    const count=el('p','rl-count');
    count.setAttribute('role','status');
    const update=()=>{count.textContent=state.checks.filter(Boolean).length+' of 3 self-checks complete'};
    sample.append(el('strong','','Compare your reasoning'),el('p','',model));
    if(clue && fold(clue)!==fold(model))sample.append(el('p','',clue));
    const checks=['I answered the question.',science?'I used a result from the investigation.':'I used a detail from the text.','I explained how my evidence supports my answer.'];
    const toggles=checks.map((text,i)=>{
      const row=el('label','rl-tick');
      const tick=el('input','');tick.type='checkbox';tick.checked=state.checks[i];
      tick.onchange=()=>{state.checks[i]=tick.checked;update()};
      row.append(tick,document.createTextNode(text));sample.append(row);
      return tick;
    });
    sample.append(count);update();
    const compare=button('Compare my answer',()=>{sample.hidden=false;state.open=true;compare.hidden=true});
    sample.hidden=!state.open;compare.hidden=!!state.open;
    compare.disabled=!state.text.trim();
    input.oninput=()=>{
      state.text=input.value; state.open=false;
      sample.hidden=true;compare.hidden=false;compare.disabled=!state.text.trim();
      toggles.forEach((tick,i)=>{tick.checked=state.checks[i]=false});update();
    };
    box.append(el('summary','','Explain why · Written response'),label,
      el('small','','Self-check · Your writing stays on this page.'),compare,sample);
    host.append(box);
    return box;
  }

  const passages=new Map();
  function reading(host,row) {
    if(!row?.text||!row.answer)return;
    if(!passages.has(row.text))passages.set(row.text,{text:row.text,prompt:row.prompt,answer:row.answer,tip:row.tip});
    row=passages.get(row.text);
    const terms=words(row.answer+' '+row.prompt).map(m=>fold(m[0])).filter(w=>w.length>2&&!stop.has(w));
    const rank=s=>words(s).reduce((n,m)=>n+Number(terms.includes(fold(m[0]))),0);
    const sentences=String(row.text).split(/(?<=[.!?])\s+|\n+/).filter(s=>s.length>=12&&s.length<300);
    const quote=sentences.sort((a,b)=>rank(b)-rank(a))[0];
    const why=row.tip && !/^(read the|find the|look for|use the|choose the)/i.test(row.tip)?row.tip:'';
    return evidence(host,{
      key:'read:'+row.text,
      prompt:row.prompt+' Explain why. Use a detail from the text to support your answer.',
      model:'Answer · '+row.answer+(why?' '+why:''),
      clue:quote&&rank(quote)?'Check this detail against your answer — “'+quote+'”':'Check that a detail in the text supports your reason.'
    });
  }
  function needList(text,answer){
    return /which|select|choose|pick|largest|smallest|greatest|least|belongs|odd one|closest|correct (?:pair|order)/i.test(text) || /^[A-E]$/i.test(String(answer));
  }
  window.ResponseLab={needList,task,field,attach,evidence,reading};
})();
