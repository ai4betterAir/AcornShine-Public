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
    ++pending;
    const timer=setTimeout(()=>{if(!failed)status('Loading questions…')},600);
    try{
      for(let attempt=0;attempt<3;attempt++){
        const control=new AbortController(),limit=setTimeout(()=>control.abort(),22000);
        try{
          const r=await fetch(url+'/functions/v1/acorn-practice',{method:'POST',signal:control.signal,
            headers:{apikey:anonKey,'Content-Type':'application/json'},body:JSON.stringify(options)});
          if(r.ok)return await r.json();
          if(r.status<500)throw Object.assign(Error('Unavailable selection'),{status:r.status});
        }catch(e){if(e.status||attempt===2)throw e}
        finally{clearTimeout(limit)}
        await new Promise(resolve=>setTimeout(resolve,450*(attempt+1)+Math.random()*260));
      }
      throw Error('Unable to load practice');
    }catch(e){
      failed=true;
      status(e.status===429?'Busy practice session. Please retry in a minute. ':'Could not load these questions. ');
      const retry=document.createElement('button');
      retry.textContent='Reload';retry.onclick=()=>location.reload();banner?.append(retry);
      throw e;
    }finally{clearTimeout(timer);if(!--pending&&!failed&&banner)status('')}
  };
})();

