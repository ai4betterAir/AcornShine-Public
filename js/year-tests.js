// Account checkpoints for protected K–6 tests. Never save bank content, answer keys or HTML.
(() => {
  const owner = () => {
    try {
      const ref = new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0];
      return JSON.parse(localStorage.getItem('sb-'+ref+'-auth-token'))?.user?.id;
    } catch { return null; }
  };
  const seed = () => crypto.getRandomValues(new Uint32Array(1))[0] % 2147483647 + 1;
  const hash = data => {
    const value = JSON.stringify(data);
    let h = 0;
    for (let i=0;i<value.length;i++) h = (Math.imul(31,h)+value.charCodeAt(i))>>>0;
    return h.toString(16);
  };
  const numeric = raw => {
    if (typeof raw !== 'string') return raw;
    const value = raw.replace(/(\d)([¼½¾⅐-⅞])/g,'$1 $2').normalize('NFKC')
      .replace(/[−–]/g,'-').replace(/⁄/g,'/').trim().replace(/\s+/g,' ');
    return value.length<=40 && window.MathsResponse?.parse(value) ? value : null;
  };
  const table='student_year_tests';
  let client, allowed;
  async function verify(id) {
    client ??= (await import('./supabase-client.js?v=20260927')).supabase;
    const {data,error}=await client.auth.getSession();
    if(error || data.session?.user?.id!==id || owner()!==id)throw Error('Sign in again');
    if(!allowed){
      const res=await client.rpc('practice_cloud_allowed');
      if(res.error)throw res.error;
      if(res.data)allowed=id;
    }
    return allowed===id;
  }
  function note(host){
    const line=document.createElement('div');
    line.className='year-test-save';
    line.setAttribute('role','status');
    line.dataset.fractionDisplay='off';
    line.style.cssText='padding:8px 12px;margin:5px auto;text-align:center;background:#edf7f3;color:#075752;border-radius:12px;max-width:100%;overflow-wrap:anywhere;font:600 14px/1.5 system-ui;grid-column:1/-1';
    host.previousElementSibling?.matches('.year-test-save') && host.previousElementSibling.remove();
    host.before(line);
    return (text,label,action)=>{
      line.textContent=text;
      if(label){
        const b=document.createElement('button');
        b.type='button';b.textContent=label;b.onclick=action;
        b.style.cssText='margin-left:8px;background:white;color:#075752;padding:8px;border-radius:9px';
        line.append(b);
      }
    };
  }
  // Labels are advisory. Always re-read the version when the learner actually opens a paper.
  async function label(button,y,subject,paper) {
    const id=owner();
    if(!id||!button)return;
    const marker=button.dataset.yearPaper=[y,subject,paper].join('/');
    const previous=button.textContent;
    try {
      if(!await verify(id))return;
      const {data}=await client.from(table).select('score,position,answers').match({student_id:id,year_level:String(y),subject,paper}).maybeSingle();
      if(!data||button.dataset.yearPaper!==marker||button.textContent!==previous)return;
      button.textContent=data.score==null?'Resume test · Question '+(data.position+1):'View results · '+data.score+'/'+data.answers.length;
    }catch{}
  }
  async function open(y,subject,paper,host,restart=false){
    const student_id=owner();
    if(!student_id||window.SKILLUP_SUPABASE?.practiceCloudEnabled===false)return null;
    const key={student_id,year_level:String(y),subject,paper};
    const status=note(host);
    const cache='acorn:local:'+student_id+':year-test:'+[y,subject,paper].join('/');
    const local=()=>{try{return JSON.parse(localStorage.getItem(cache))}catch{return null}};
    let row,version=0,busy=false,blocked=false,signature,deadline,waiting;
    status('Checking saved test…');
    let remote;
    try{
      if(!await verify(student_id)){
        const journal=await import('./journal-practice.js?v=practice-16434bfe19');
        if(!await journal.countsOnly(client)){status('Account saving requires an approved student.');return null}
        const id=crypto.randomUUID();
        const category=paper==='year'||/^year[.]\d+[.]mixed$/.test(paper)?'full':'test';
        status('Finished tests count in My journal. Answers stay on this device.');
        return {
          seed:seed(), saved:null, complete:false, draw:make=>make(),
          attach:(_items,duration)=>duration?Date.now()+duration:null,
          save(_answers,_position,score){
            if(score==null||owner()!==student_id)return;
            journal.finish(client,student_id,y,subject,paper,category,id)
              .then(()=>status('Added to My journal'),()=>status('Could not update My journal.'));
          }
        };
      }
      const {data,error}=await client.from(table).select('*').match(key).maybeSingle();
      if(error)throw error;
      remote=data;
    }catch(error){
      status('Could not check your saved test.','Reload',()=>location.reload());
      throw error;
    }
    version=remote?.version||0;
    const draft=local();
    const recover=draft?.version===version && Object.keys(key).every(k=>key[k]===draft.row?.[k]) &&
      Array.isArray(draft.row.answers) && Number.isInteger(draft.row.seed);
    row=recover?draft.row:remote;
    if(restart && row?.score!=null && !recover)row=null;
    const initial=row;
    const value=initial?.seed||seed();
    function backup(){
      try{localStorage.setItem(cache,JSON.stringify({row,version}));return true}catch{return false}
    }
    function show(){
      status(row.score==null ? row.answers.filter(x=>x!=null).length+'/'+row.answers.length+' answered · Saved to your account'
        : 'Score '+row.score+'/'+row.answers.length+' · Saved to your account');
    }
    function stop(message){
      blocked=true;
      if(host.isConnected)host.inert=true;
      status(message,'Reload',()=>location.reload());
    }
    // The connection may drop after the database commits. Before retrying,
    // accept only the exact version and contents sent by this tab.
    let sent,uncertain,retryTimer,failures=0;
    const same=(a,b)=>a&&b&&a.version===b.version&&a.seed===b.seed&&a.bank_id===b.bank_id&&
      a.position===b.position&&a.deadline_ms===b.deadline_ms&&a.score===b.score&&
      JSON.stringify(a.answers)===JSON.stringify(b.answers);
    async function reconcile(){
      const {data,error}=await client.from(table).select('*').match(key).maybeSingle();
      if(error)throw error;
      if(same(data,uncertain)){
        version=data.version;
        if(sent===row){
          if(local()?.version===version-1){
            try{localStorage.removeItem(cache)}catch{}
          }
          show();return true;
        }
        backup();
      }else if((data?.version||0)!==version){
        stop('Another device saved a newer test.');return true;
      }
      return false;
    }
    async function flush(){
      if(busy||blocked||!row)return;
      busy=true;
      clearTimeout(retryTimer);retryTimer=null;
      try{
        if(uncertain){
          if(!await verify(student_id))throw Error('Account unavailable');
          const finished=await reconcile();
          uncertain=null;
          if(finished){failures=0;return}
        }
        do{
          sent=row;
          if(!await verify(student_id))throw Error('Account unavailable');
          const payload={...sent,version:version+1};
          delete payload.best;delete payload.updated_at;
          const query=client.from(table);
          uncertain=payload;
          const result=await (version ? query.update(payload).match(key).eq('version',version)
            : query.insert(payload)).select('version,best').maybeSingle();
          if(result.error || !result.data){
            if(!result.error||['23505','40001'].includes(result.error.code)){
              stop('Another device saved a newer test.');return;
            }
            throw result.error;
          }
          uncertain=null;
          failures=0;
          version=result.data.version;
          if(sent!==row)backup();
          else if(local()?.version===version-1){
            try{localStorage.removeItem(cache)}catch{}
          }
        }while(sent!==row);
        clearTimeout(waiting);
        show();
      }catch{
        const cached=backup();
        if(++failures<=3 && owner()===student_id){
          status(cached?'Saved on this device. Retrying account save…':'Keep this page open. Retrying…');
          retryTimer=setTimeout(flush,1500*2**(failures-1));
        }else{
          status(cached?'Saved on this device only.':'Save failed. Keep this page open.','Retry',flush);
        }
      }finally{busy=false}
    }
    status('Loading test…');
    return {
      seed:value, saved:initial, complete:initial?.score!=null,
      // Reproduce the client-side shuffle, independently of other page activity.
      draw(make){
        let n=value;
        const random=Math.random;
        try{
          Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
          return make();
        }finally{Math.random=random}
      },
      attach(questions,duration=0){
        signature=hash(questions);
        deadline=initial?initial.deadline_ms:duration?Date.now()+duration:null;
        if(initial && (initial.bank_id!==signature||initial.answers.length!==questions.length)){
          status('These questions have changed.'+(initial.score==null?'':' Saved score '+initial.score+'/'+initial.answers.length+'.'));
          throw Error('Question set changed');
        }
        if(recover)flush();
        else if(row)show();
        else this.save(Array(questions.length).fill(null),0);
        return deadline;
      },
      save(answers,position,score=null,defer=false){
        if(!signature||blocked||row?.score!=null)return;
        answers=Array.from(answers,numeric);
        if(row&&row.position===position&&row.score===score&&JSON.stringify(row.answers)===JSON.stringify(answers))return;
        row={...key,seed:value,bank_id:signature,deadline_ms:deadline,answers,position,score};
        status('Saving…');backup();clearTimeout(waiting);
        if(retryTimer&&failures>0&&failures<=3)return;
        if(defer)waiting=setTimeout(flush,320);else flush();
      }
    };
  }
  function key(name){
    const id=owner();
    return id?'acorn:local:'+id+':'+name:name;
  }
  async function latest(year){
    const id=owner();
    if(!id)return;
    try{
      if(!await verify(id))return;
      const {data}=await client.from(table).select('answers,score').match({student_id:id,year_level:String(year),subject:'maths'})
        .like('paper','year.%').not('score','is',null).order('updated_at',{ascending:false}).limit(1).maybeSingle();
      return data;
    }catch{}
  }
  window.YearTests={open,label,hash,latest,key};
})();
