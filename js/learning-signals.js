// Only send aggregate-report inputs, never page URLs, answers or free text.
const pref='as:guest-count:v1';
const day=86400000;
function choice(){
  try{
    const saved=JSON.parse(localStorage.getItem(pref));
    if(saved?.until>Date.now() && typeof saved.id==='string') return saved;
    if(saved)localStorage.removeItem(pref);
  }catch{}
}
export async function installSignals(client){
  const url=new URL(location.href);
  if(window!==window.top||url.searchParams.has('preview')||url.searchParams.has('demo')||
    !['acornandshine.com','www.acornandshine.com'].includes(url.hostname))return;
  const session=async()=> (await client.auth.getSession()).data.session;
  const owner=(await session())?.user.id;
  const visit=async()=>{
    if((await session())?.user.id!==owner)return;
    if(owner){
      await client.rpc('record_learning_signal',{p_kind:'visit'});
    }else{
      const guest=choice();
      if(guest&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'){
        await client.rpc('record_guest_visit',{p_browser:guest.id});
      }
    }
  };
  // Deduplicate within a page. Count only foreground use and skip automated visits.
  let last=0;
  const record=()=>{
    if(document.visibilityState!=='visible'||navigator.webdriver||Date.now()-last<60000)return;
    last=Date.now();
    visit().catch(()=>{});
  };
  document.addEventListener('visibilitychange',record);
  record();
  if(owner){
    window.addEventListener('acorn-complete',async e=>{
      try{
        const {kind,subject}=e.detail;
        if((await session())?.user.id!==owner)return;
        await client.rpc('record_learning_signal',{p_kind:kind,p_subject:subject,p_event:crypto.randomUUID()});
      }catch{}
    });
  }
  const box=document.getElementById('guestCounting');
  if(!box)return;
  const button=box.querySelector('button'),status=box.querySelector('[role=status]');
  const enabled=()=>!!choice();
  function refresh(){
    button.textContent=enabled()?'Stop guest counting':'Allow guest counting for 28 days';
    status.textContent=enabled()?'Guest counting is on for this browser.':'Guest counting is off.';
    if(!enabled()&&(navigator.globalPrivacyControl||navigator.doNotTrack==='1')){
      status.textContent='Guest counting is off because of your browser privacy settings.';
      button.disabled=true;
    }
  }
  button.hidden=false;
  button.onclick=async()=>{
    button.disabled=true;
    try{
      const current=choice();
      if(current){
        localStorage.removeItem(pref);
        // A separate anonymous request lets a parent stop a previous opt-in while signed in.
        const {url,anonKey}=window.SKILLUP_SUPABASE;
        const response=await fetch(url+'/rest/v1/rpc/record_guest_visit',{method:'POST',headers:{apikey:anonKey,'Content-Type':'application/json'},body:JSON.stringify({p_browser:current.id,p_remove:true})});
        if(!response.ok)throw Error();
      }else{
        localStorage.setItem(pref,JSON.stringify({id:crypto.randomUUID(),until:Date.now()+28*day}));
        if(!owner)await visit();
      }
      button.disabled=false;
      refresh();
    }catch{
      button.disabled=false;
      refresh();
      status.textContent+=' Could not confirm the update with the server.';
    }
  };
  refresh();
}
