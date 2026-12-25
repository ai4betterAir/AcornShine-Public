import {progressStore} from './english-progress.js?v=practice-abe42e3b2f';

const courses=new Map();
export function trackReading(ui,course,topic,{bank,count,resume}={}){
  if(!courses.has(course))courses.set(course,progressStore('reading',course));
  const {owner,get,put,watch,status,sync}=courses.get(course);
  if(!owner)return;
  const {block,button}=ui;
  document.querySelector('.gs-record')?.remove();
  const line=block('div','gs-record');
  line.dataset.fractionDisplay='off';
  line.setAttribute('role','status');
  document.querySelector('.rs-title').after(line);
  function restoreLessons(){
    // The course picker also displays a completion count. Rebuild it from
    // the student's recorded questions without issuing new completion events.
    if(!bank||skill!=='reading'||currentLessons()!==bank)return;
    const saved=getProgress(),done=new Set(saved.done);
    bank.forEach((row,j)=>{
      if((row.qs||Array.from({length:row.questionCount})).every((_,i)=>get(course,j,'question',i)))done.add(j);
    });
    if(done.size===saved.done.length)return;
    try{
      localStorage.setItem(storageKey(),JSON.stringify({...saved,done:[...done]}));
      updateProgress();renderLessons();
    }catch{}
  }
  watch(()=>{
    if(!line.isConnected)return;
    restoreLessons();
    line.replaceChildren();
    const label=text=>line.append(block('strong','',text));
    if(count){
      const rows=Array.from({length:count},(_,i)=>get(course,topic,'question',i));
      const done=rows.filter(Boolean);
      if(done.length)label('Practice · '+done.length+'/'+count+' answered · '+done.reduce((sum,r)=>sum+r.score,0)+' correct');
      if(done.length&&done.length<count&&resume)line.append(button('Resume practice',()=>resume(rows.findIndex(r=>!r),rows)));
    }
    for(const [kind,name] of [['practice','Practice'],['test','Test']]){
      const row=get(course,topic,kind);
      if(row)label(name+' '+row.score+'/'+row.total);
    }
    line.append(block('span','gs-sync',status()));
    if(status()==='Not synced')line.append(button('Retry',sync));
  });
  return (kind,score,total,item=0)=>put(course,topic,kind,score,total,'',item,count);
}

