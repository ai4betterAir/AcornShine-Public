// One latest mock per student, paper and topic. Recreate the question order
// from a seed. Never render question text or markup from a saved record.
(() => {
  const table = 'student_mock_tests';
  const bindings = new WeakMap();
  const seed = () => crypto.getRandomValues(new Uint32Array(1))[0] % 2147483647 + 1;

  // A content identifier prevents replaying positions against a changed bank.
  function bankId(questions) {
    const data = JSON.stringify(questions.map(q => [
      q.prompt || q.text, q.passage, q.choices || q.options, q.answer,
      q.image, q.diagram, q.typed
    ]));
    let id = 0;
    for (let i=0; i<data.length; i++) id = (Math.imul(31,id)+data.charCodeAt(i)) >>> 0;
    return id.toString(16);
  }

  function numeric(raw) {
    if (typeof raw !== 'string') return raw === -1 ? null : raw;
    const text = raw.replace(/(\d)([¼½¾⅐-⅞])/g,'$1 $2').normalize('NFKC')
      .replace(/[−–]/g,'-').replace(/⁄/g,'/').trim().replace(/\s+/g,' ');
    return text.length <= 40 && window.MathsResponse?.parse(text) ? text : null;
  }

  function bind({course, paper, topic='mixed', host, button, launch, auto=false, positionLabel,assessmentV2=false,assessmentV3=false,assessmentArithmetic=false,assessmentQuality=false,assessmentOCThinking=false}) {
    const revised=new URL(location.href);revised.searchParams.delete('quality-v0');revised.searchParams.delete('oc-thinking-v0');revised.searchParams.delete('legacy-test');revised.searchParams.delete('thinking-v2');revised.searchParams.delete('thinking-v3');revised.searchParams.delete('arithmetic-v1');revised.searchParams.delete('arithmetic-v2');revised.searchParams.delete('start');
    const legacy=assessmentV2&&new URLSearchParams(location.search).has('legacy-test');
    const previousV2=assessmentV3&&!legacy&&new URLSearchParams(location.search).has('thinking-v2');
    const previousV3=assessmentV3&&!legacy&&!previousV2&&new URLSearchParams(location.search).has('thinking-v3');
    const previousArithmetic=assessmentArithmetic&&new URLSearchParams(location.search).has('arithmetic-v1');
    const previousArithmeticV2=assessmentArithmetic&&!previousArithmetic&&new URLSearchParams(location.search).has('arithmetic-v2');
    const previousQuality=assessmentQuality&&new URLSearchParams(location.search).has('quality-v0');
    const previousOCThinking=assessmentOCThinking&&new URLSearchParams(location.search).has('oc-thinking-v0');
    const oldBank=previousQuality||previousOCThinking||legacy||previousV2||previousV3||previousArithmetic||previousArithmeticV2;
    const previousUrl=new URL(revised);previousUrl.searchParams.set(assessmentQuality?'quality-v0':assessmentOCThinking?'oc-thinking-v0':assessmentArithmetic?'arithmetic-v2':assessmentV3?'thinking-v3':'legacy-test','1');
    const newTest=()=>location.assign(revised.href);
    if(assessmentQuality&&!oldBank)topic+='.quality1';else if(assessmentOCThinking&&!oldBank)topic+='.oc2';else if(assessmentArithmetic&&!oldBank)topic+='.arith3';else if(previousArithmeticV2)topic+='.arith2';else if(assessmentV3&&!oldBank)topic+='.think4';else if(previousV3)topic+='.think3';else if(assessmentV2&&!legacy)topic+='.sep2';
    bindings.get(host)?.remove();
    const scope = window.AcornDeviceProgress?.key('mock');
    const owner = scope?.match(/^acorn:local:([^:]+):/)?.[1];
    if (!owner || window.SKILLUP_SUPABASE?.practiceCloudEnabled === false) {
      if(oldBank){button.textContent='Start new assessment';button.onclick=newTest;if(auto)newTest();return;}
      if (auto) button.click();
      return;
    }
    const line = document.createElement('div');
    bindings.set(host,line);
    line.className = 'mock-sync';
    line.setAttribute('role','status');
    line.dataset.fractionDisplay = 'off';
    host.before(line);
    button.disabled = true;
    const original = button.textContent;
    const key = {student_id:owner,course,paper,topic};
    const cacheKey = [scope,course,paper,topic].join(':');
    let client, row, version=0, busy=false, blocked=false, running=false, timer;
    const current = () => bindings.get(host) === line && host.isConnected;
    const pending = () => {
      try { return JSON.parse(localStorage.getItem(cacheKey)); } catch { return null; }
    };
    function backup() {
      try {
        localStorage.setItem(cacheKey,JSON.stringify({version,row}));
        return true;
      } catch { return false; }
    }
    function status(text, action, retry) {
      if (!current()) return;
      const stats = [];
      if (row?.answers) {
        if (row.phase === 'complete') {
          const score = row.scores.reduce((a,b)=>a+b,0);
          stats.push('Mock complete', score+'/'+row.answers.length+' correct');
        } else {
          if (row.phase === 'break') stats.push('Section '+(row.section+1)+' complete');
          else if (!running) stats.push(positionLabel?.(row.position,row.seed)||'Question '+(row.position+1));
          stats.push(row.answers.filter(x=>x!=null).length+'/'+row.answers.length+' answered');
        }
      }
      line.textContent = [...stats,text].join(' · ');
      if(assessmentV2||assessmentArithmetic||assessmentQuality||assessmentOCThinking){
        const a=document.createElement('a');a.href=oldBank?revised.href:previousUrl.href;
        a.textContent=oldBank?'New independent test':'Previous saved test';
        a.style.cssText='display:inline-block;margin-left:10px;text-decoration:underline';
        line.append(a);
        if(assessmentArithmetic&&!previousArithmetic){const earlier=new URL(revised);earlier.searchParams.set('arithmetic-v1','1');const b=document.createElement('a');b.href=earlier.href;b.textContent='Older saved test';b.style.cssText=a.style.cssText;line.append(b);}
        if(assessmentQuality&&previousQuality&&assessmentV2&&!legacy){const earlier=new URL(revised);earlier.searchParams.set('quality-v0','1');earlier.searchParams.set('legacy-test','1');const b=document.createElement('a');b.href=earlier.href;b.textContent='Older saved test';b.style.cssText=a.style.cssText;line.append(b);}if(assessmentV3&&!legacy&&!previousV2){const earlier=new URL(revised);earlier.searchParams.set('thinking-v2','1');const b=document.createElement('a');b.href=earlier.href;b.textContent='Older saved test';b.style.cssText=a.style.cssText;line.append(b);}
      }
      if (action) {
        const b=document.createElement('button');
        b.type='button';
        b.textContent=action;
        b.onclick=retry;
        line.append(b);
      }
    }
    async function verify() {
      const {data,error}=await client.auth.getSession();
      if (error || data.session?.user?.id !== owner) throw Error('Account changed');
    }
    async function flush() {
      if (busy || blocked) return;
      busy=true;
      try {
        let sent;
        do {
          sent=row;
          const payload={...sent,version:version+1};
          await verify();
          const query=client.from(table);
          const {data,error}=await (version
            ? query.update(payload).match(key).eq('version',version)
            : query.insert(payload)).select('version').maybeSingle();
          if (error || !data) {
            blocked=!error || ['23505','40001'].includes(error.code);
            throw Error('Unconfirmed save');
          }
          version=data.version;
          if (sent!==row) backup();
          else {
            const draft=pending();
            if (draft?.version===version-1 && JSON.stringify(draft.row)===JSON.stringify(sent)) {
              try { localStorage.removeItem(cacheKey); } catch {}
            }
          }
        } while (sent!==row);
        clearTimeout(timer);
        status('Saved to your account');
      } catch {
        if (blocked) {
          if (current()) {
            host.inert=true;
            for (const id of ['mockQuiz','mockCard','paper','next','previous']) {
              const el=document.getElementById(id);
              if (el) el.inert=true;
            }
          }
          status('Another device saved newer answers.', 'Load latest', ()=>location.reload());
        } else {
          status(backup()?'Saved on this device only.':'Save failed. Keep this tab open.', 'Retry', flush);
        }
      } finally { busy=false; }
    }
    let journal;
    function open(saved) {
      if (blocked || !current()) return;
      if(oldBank&&!saved){newTest();return;}
      running=true;
      const value=saved?.seed || seed();
      let id;
      const run=journal?crypto.randomUUID():null;
      const sync = {seed:value,
        draw(generate) {
          const questions=ExamProgress.draw(value,generate);
          id=bankId(questions);
          if (saved && (saved.bank_id!==id || saved.answers.length!==questions.length)) {
            status('The questions have changed. The saved score is still available.');
            return null;
          }
          return questions;
        },
        save({answers, position, deadline, section=0, scores=[], flags=[], phase='active', expired=false}, defer=false) {
          if (!current() || blocked || !id || saved?.phase==='complete') return;
          if(journal){
            if(phase==='complete')journal.finishExam(client,owner,course,paper,topic,true,run)
              .then(()=>status('Added to My journal'),()=>status('Could not update My journal.'));
            return;
          }
          row={...key,seed:value,bank_id:id,phase,section,position,
            answers:Array.from(answers,numeric),scores:[...scores],flags:[...flags],
            deadline_ms:deadline || null,expired};
          backup();
          status('Saving…');
          clearTimeout(timer);
          if (defer) timer=setTimeout(flush,350);
          else flush();
        },
        restart(){if(oldBank)newTest();else open(null)}
      };
      launch(sync,saved,value);
    }
    async function load() {
      status('Checking for a saved mock…');
      try {
        if (document.readyState==='loading') {
          await new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
        }
        client=(await import('./supabase-client.js?v=20260927')).supabase;
        await verify();
        const allowed=await client.rpc('practice_cloud_allowed');
        if (allowed.error) throw allowed.error;
        if (!current()) return;
        if (!allowed.data) {if(oldBank){button.textContent='Start new assessment';button.onclick=newTest;button.disabled=false;return;}
          const tracker=await import('./journal-practice.js?v=practice-a3d1bdce5c');
          if(await tracker.countsOnly(client)){
            if(!current())return;
            journal=tracker;
            button.onclick=()=>open(null);
            status('Finished tests count in My journal. Answers stay on this device.');
          }else status('Account saving requires an approved student account.');
          button.disabled=false;
          if (auto) button.click();
          return;
        }
        const {data,error}=await client.from(table).select('*').match(key).maybeSingle();
        if (error) throw error;
        await verify();
        if (!current()) return;
        version=data?.version || 0;
        const draft=pending();
        const recover=draft?.version===version && Object.keys(key).every(k=>draft.row?.[k]===key[k]) &&
          Array.isArray(draft.row.answers) && Array.isArray(draft.row.scores);
        row=recover?draft.row:data;
        const timed=host.querySelector('.mr-timed input');
        if (timed && row) {
          timed.checked=Boolean(row.deadline_ms);
          timed.disabled=true;
        }
        button.textContent=row?(row.phase==='complete'?'View results':'Resume mock'):oldBank?'Start new assessment':original;
        button.onclick=()=>open(row);
        button.disabled=false;
        status(row?'Saved to your account':'Account saving on');
        if (recover) { status('Syncing…'); flush(); }
        if (auto) button.click();
      } catch {
        status('Could not load your mock.', 'Retry', load);
      }
    }
    load();
  }
  window.MockProgress={bind};
})();

