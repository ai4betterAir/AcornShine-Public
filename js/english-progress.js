export function progressStore(subject,scope=''){
  // Namespace queued results before doing any async work. Never upload guest work.
  const prefix=globalThis.AcornDeviceProgress?.key(subject+'-queue:'+scope)||'';
  const owner=prefix.match(/^acorn:local:([^:]+):/)?.[1];
  const table='student_'+subject+'_progress';
  const indexed=subject!=='grammar';
  const key=r=>[r.course,r.topic,r.kind].join(':')+(indexed?':'+r.item:'');
  const records=new Map(), pending=new Map();
  let state='', client, busy=false, render=()=>{};
  function merge(row){
    if((records.get(key(row))?.saved_ms||0)<row.saved_ms)records.set(key(row),row);
  }
  function readQueue(){
    try{
      for(const name of Object.keys(localStorage)){
        if(!name.startsWith(prefix))continue;
        const row=JSON.parse(localStorage.getItem(name));
        if(row?.student_id!==owner||name!==prefix+key(row))continue;
        pending.set(key(row),row);
        merge(row);
      }
    }catch{}
  }
  function status(message){state=message;render()}
  async function checkOwner(){
    const {data,error}=await client.auth.getSession();
    if(error||data.session?.user?.id!==owner)throw Error('Account changed');
  }
  async function sync(){
    if(!owner||busy)return;
    busy=true;
    try{
      if(!client){
        if(window.SKILLUP_SUPABASE?.practiceCloudEnabled===false){status('Account sync is off');return}
        status('Checking progress…');
        const {supabase}=await import('./supabase-client.js?v=20260927');
        client=supabase;
        await checkOwner();
        const access=await client.rpc('practice_cloud_allowed');
        if(access.error)throw access.error;
        if(!access.data){
          const journal=await import('./journal-practice.js?v=practice-a3d1bdce5c');
          const counts=await journal.countsOnly(client);
          client=null;
          status(counts?'Finished sets count in My journal. Answers stay on this device.':'Account sync requires an approved student account');
          return;
        }
        let query=client.from(table).select('*').eq('student_id',owner);
        if(indexed)query=query.eq('course',scope);
        const {data,error}=await query;
        if(error)throw error;
        await checkOwner();
        data.forEach(merge);
      }
      while(pending.size){
        status('Saving…');
        await checkOwner();
        const [id,row]=pending.entries().next().value;
        const {data,error}=await client.from(table).upsert(row,{onConflict:'student_id,course,topic,kind'+(indexed?',item':'')}).select().single();
        if(error||data?.student_id!==owner)throw Error('No acknowledgement');
        await checkOwner();
        merge(data);
        if(pending.get(id)===row)pending.delete(id);
        try{
          if(JSON.parse(localStorage.getItem(prefix+id))?.saved_ms===row.saved_ms)localStorage.removeItem(prefix+id);
        }catch{}
      }
      status('Synced');
    }catch{
      client=null;
      status('Not synced');
    }finally{busy=false}
  }
  // Count a set of reading questions once, even if an item is checked twice.
  const sets=new Map();
  async function journalResult(row){
    if(!owner||window.SKILLUP_SUPABASE?.practiceCloudEnabled===false)return;
    const {course,topic,kind,item,journal_size:size}=row;
    if(kind==='test'&&subject==='reading'&&['selective','oc'].includes(course))return;
    if(kind==='question'&&size){
      const group=course+':'+topic;
      const items=sets.get(group)||new Set();
      sets.set(group,items.add(item));
      if(items.size!==size)return;
      sets.delete(group);
    }else if(!['practice','test','year'].includes(kind))return;
    const level=course==='writing'?'selective':String(course).replace(/^(intro|short|library|reading)-/,'');
    const {supabase}=await import('./supabase-client.js?v=20260927');
    const journal=await import('./journal-practice.js?v=practice-a3d1bdce5c');
    if(!await journal.countsOnly(supabase))return;
    await journal.finish(supabase,owner,level,'english',subject+'.'+course+'.'+topic,
      kind==='year'?'full':kind==='test'?'test':'practice',crypto.randomUUID());
  }
  function put(course,topic,kind,score,total,choices='',item=0,size){
    const row={student_id:owner,course,topic,kind,score,total,saved_ms:Date.now()};
    if(subject==='reading'&&kind==='question'&&Number.isInteger(size)&&size>=1&&size<=80)row.journal_size=size;
    if(indexed)row.item=item;else row.choices=choices;
    const id=key(row);
    const previous=records.get(id)?.saved_ms||0;
    const related=kind==='practice'?'draft':kind==='draft'?'practice':kind;
    row.saved_ms=Math.max(row.saved_ms,previous+1,(get(course,topic,related,item)?.saved_ms||0)+1);
    merge(row);
    pending.set(id,row);
    journalResult(row).catch(()=>{});
    try{localStorage.setItem(prefix+id,JSON.stringify(row))}catch{}
    render();
    sync();
  }
  function get(course,topic,kind,item=0){return records.get(key({course,topic,kind,item}))}
  function watch(fn){
    render=fn;
    if(!state){
      readQueue();
      window.addEventListener('online',sync);
      sync();
    }
    render();
  }
  return {owner,get,put,watch,sync,status:()=>state};
}
