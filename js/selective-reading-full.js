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

// Each digit indexes one of the eight matching prompts, never an answer.
// Private bank tests check all layouts for repeating answer sequences.
// Keep these orders stable so saved seeds restore the same part labels.
const matchingOrders={
  sr1:["40275361","51273604","72513046","21053647","42763105","75231604","56420731","32516407","15206437","30461725","65124073","32645107","27061354","53607142","06324751","41652073"],
  sr2:["76302415","14627530","41376205","62357410","05126473","62374051","47356210","71254630","63401257","51607423","26451370","71560342","56207413","40751263","14753206","61542307"],
  sr3:["05327416","20437165","53472160","35162074","20761354","51374062","46705213","04516372","42701563","56427310","35704621","71305246","46105327","50746321","46731520","24765013"],
  sr4:["34576201","51704326","67204135","14627350","31645027","64732150","32150476","64120753","75462031","23604751","06215374","37405621","72405361","61457203","43205167","32740165"],
  sr5:["17023564","50137462","10457326","07142365","60745321","30175462","73462501","04521763","32450617","26750341","02736154","56102473","27561043","61403725","43572601","02517643"]
};
export function readingOrder(id,seed){
  const layouts=matchingOrders[id];
  const layout=layouts[(seed>>>0)%layouts.length];
  return [...Array.from({length:30},(_,i)=>i),...Array.from(layout,n=>30+Number(n))];
}
