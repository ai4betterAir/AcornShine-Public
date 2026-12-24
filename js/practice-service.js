// Public browser configuration for Acorn & Shine.
// This publishable key is safe to include in browser code when Supabase RLS policies are enabled.
// Never place a service-role key here.
window.SKILLUP_SUPABASE = {
  practiceCloudEnabled: true,
  url: 'https://ozulajyjcttnpesvrbbm.supabase.co',
  anonKey: 'sb_publishable_Ofx31uI5SCuFyykEleHBHA_lJ_ITFRg'
};

// Guests and signed-in students use the same public session endpoint.
(() => {
  const {url,anonKey}=window.SKILLUP_SUPABASE;
  let pending=0,banner;
  const status=message=>{
    if(!document.body)return;
    if(!banner){
      banner=document.createElement('div');
      banner.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:99999;background:#153c35;color:white;border-radius:12px;padding:10px 18px;max-width:90vw;width:max-content';
      banner.setAttribute('role','status');
      document.body.append(banner);
    }
    banner.textContent=message;banner.hidden=!message;
  };
  let failed=false;
  window.acornDraw=async options=>{
    const quiet=options.quiet===true;
    if(!quiet)++pending;
    const timer=quiet?null:setTimeout(()=>{if(!failed)status('Loading questions…')},600);
    try{
      const headers={apikey:anonKey,'Content-Type':'application/json'};
      if(['homework','assignment'].includes(options.kind)){
        const {supabase}=await import('./supabase-client.js?v=profile-setup-fix');
        const {data:{session}}=await supabase.auth.getSession();
        if(session)headers.Authorization='Bearer '+session.access_token;
      }
      for(let attempt=0;attempt<3;attempt++){
        const control=new AbortController(),limit=setTimeout(()=>control.abort(),22000);
        try{
          const endpoint=options.kind==='exam'&&options.stream==='thinking'&&(options.course==='selective'&&['v3','v4'].includes(options.thinkingBank)||options.course==='oc'&&options.thinkingBank==='oc-v2')?'selective-thinking':options.kind==='reason'&&(options.qualityBank==='v1'||options.course==='selective'&&/^sel_(addition|subtraction|multiplication|division)_advanced$/.test(options.topic))?'selective-arithmetic':'acorn-practice';
          const r=await fetch(url+'/functions/v1/'+endpoint,{method:'POST',signal:control.signal,
            headers,body:JSON.stringify({...options,marking:1})});
          if(r.ok){if(!quiet)failed=false;return await r.json()}
          if(r.status<500)throw Object.assign(Error('Unavailable selection'),{status:r.status});
        }catch(e){if(e.status||attempt===2)throw e}
        finally{clearTimeout(limit)}
        await new Promise(resolve=>setTimeout(resolve,450*(attempt+1)+Math.random()*260));
      }
      throw Error('Unable to load practice');
    }catch(e){
      if(quiet)throw e;
      if(options.kind==='submit'){
        status(e.status===429?'Please wait a minute and submit again.':e.status===422?'This response is already locked or expired. Start a new set.':'Could not check your answer. Please submit again.');
        failed=true;
        throw e;
      }
      failed=true;
      status(e.status===429?'Busy practice session. Please retry in a minute. ':'Could not load these questions. ');
      const retry=document.createElement('button');
      retry.textContent='Reload';retry.onclick=()=>location.reload();banner?.append(retry);
      throw e;
    }finally{clearTimeout(timer);if(!quiet&&!--pending&&!failed&&banner)status('')}
  };
})();


// A question has only an opaque receipt until an explicit check or submission.
(()=>{
 const done=new WeakSet(),pending=new Map();
 async function submit(rows,values){
   const selected=rows.map((q,i)=>({q,pick:values[i]??null})).filter(({q})=>q?.markId&&!done.has(q));
   if(!selected.length)return true;
   const first=selected[0].q.markId;
   if(pending.has(first))return false;
   const active=document.activeElement,root=active?.closest('dialog[open]')||document.body;
   const before=root.inert;root.inert=true;
   pending.set(first,true);
   try{
     const entries=selected.map(({q,pick})=>({id:q.markId,pick}));
     const result=await window.acornDraw({kind:'submit',entries});
     if(!Array.isArray(result)||result.length!==entries.length||result.some((r,i)=>r.id!==entries[i].id))throw Error('Unconfirmed');
     selected.forEach(({q},i)=>{
       Object.assign(q,result[i].fields);
       Object.defineProperty(q,'markOK',{value:result[i].ok,configurable:true});
       done.add(q);
     });
     return true;
   }finally{
     pending.delete(first);root.inert=before;
     if(active?.isConnected)active.focus({preventScroll:true});
   }
 }
 window.acornMark=(q,pick)=>submit([q],[pick]);
 window.acornSubmit=submit;
})();

