import {progressStore} from './english-progress.js?v=practice-a3d1bdce5c';
const stores=new Map();
export function wordComplete(course,topic,item){
  const store=stores.get(course);
  return store?.get(course,topic,'build',item)&&store.get(course,topic,'spell',item);
}
export function trackSpelling(ui,course,topic,{bank,resume}={}){
  if(!stores.has(course))stores.set(course,progressStore('spelling',course));
  const {owner,get,put,watch,sync,status}=stores.get(course);
  if(!owner)return;
  const {block,button}=ui;
  document.querySelector('.gs-record')?.remove();
  const line=block('div','gs-record');
  line.dataset.fractionDisplay='off';
  line.setAttribute('role','status');
  document.querySelector('.rs-title').after(line);
  const read=(kind,item=0,j=topic)=>get(course,j,kind,item);
  function complete(j){
    const every=kind=>bank[j].words.every((_,i)=>read(kind,i,j));
    return every('workshop')||(every('build')&&every('spell'));
  }
  function restore(){
    if(!bank||!/^[1-6]$/.test(course)||grade!==course||skill!=='spelling')return;
    const progress=getProgress(),done=new Set(progress.done);
    bank.forEach((_,j)=>{if(complete(j))done.add(j)});
    if(done.size===progress.done.length)return;
    try{
      localStorage.setItem(storageKey(),JSON.stringify({...progress,done:[...done]}));
      updateProgress();
      renderLessons();
    }catch{}
  }
  watch(()=>{
    if(!line.isConnected)return;
    restore();
    line.replaceChildren();
    const label=text=>line.append(block('strong','',text));
    if(bank){
      const list=bank[topic].words;
      const steps=list.flatMap((_,i)=>[read('build',i),read('spell',i)]);
      const extra=list.map((_,i)=>read('workshop',i));
      for(const [title,rows] of [['Practice',steps],['More practice',extra]]){
        const saved=rows.filter(Boolean);
        if(saved.length)label(title+' · '+saved.length+'/'+rows.length+' answered · '+saved.reduce((n,r)=>n+r.score,0)+' correct');
      }
      const next=steps.findIndex(r=>!r);
      if(next>=0&&steps.some(Boolean)&&resume)line.append(button('Resume practice',()=>resume(Math.floor(next/2),next%2===0),'ss-resume'));
    }else{
      const r=read('practice');
      if(r)label('Practice '+r.score+'/'+r.total);
    }
    const test=read('test');
    if(test)label('Test '+test.score+'/'+test.total);
    else if(bank){
      const local=ui.recall('acorn:spelling:'+course+':'+topic+':test');
      if(local)label('Earlier test on this device · '+local.score+'/'+local.total);
    }
    line.append(block('span','gs-sync',status()));
    if(status()==='Not synced')line.append(button('Retry',sync));
  });
  return (kind,score,total,item=0)=>put(course,topic,kind,score,total,'',item);
}
