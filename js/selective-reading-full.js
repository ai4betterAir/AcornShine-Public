// This public module contains navigation metadata only. The server returns
// question text, choices and opaque receipts; solutions arrive on submission.
export const FULL_READING_PAPERS=[
  {id:'sr1',title:'Small decisions, lasting effects'},
  {id:'sr2',title:'Evidence and imagination'},
  {id:'sr3',title:'Choices under pressure'},
  {id:'sr4',title:'Looking beyond first impressions'},
  {id:'sr5',title:'Perspective and judgement'}
];
export const fullReadingPaper=id=>FULL_READING_PAPERS.find(p=>p.id===id);
export async function loadFullReadingRows(id){
  if(!fullReadingPaper(id))throw Error('Unknown paper');
  const {url,anonKey}=window.SKILLUP_SUPABASE||{};
  if(!url||!anonKey)throw Error('Reading service unavailable');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
  try{
    const response=await fetch(url+'/functions/v1/selective-reading-full',{
      method:'POST',headers:{apikey:anonKey,'Content-Type':'application/json'},
      body:JSON.stringify({paper:id}),signal:controller.signal
    });
    if(!response.ok)throw Error('Could not load reading paper');
    const rows=await response.json();
    if(!Array.isArray(rows)||rows.length!==38||rows.some((q,n)=>q.id!==id+'-'+(n+1)||
      !Array.isArray(q.options)||q.options.length!==(q.kind==='Sentence placement'?9:4)||
      typeof q.markId!=='string'||typeof q.prompt!=='string'||typeof q.text!=='string'||
      Object.hasOwn(q,'answer')||Object.hasOwn(q,'tip')))throw Error('Incomplete paper');
    return rows;
  }finally{clearTimeout(timer)}
}
