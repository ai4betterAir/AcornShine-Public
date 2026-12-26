import {progressStore} from './english-progress.js?v=practice-a3d1bdce5c';
const {owner,get,put,watch,sync,status}=progressStore('grammar');
function restoreDone(course){
  if(!/^[1-6]$/.test(course)||skill!=='grammar'||grade!==course)return;
  const info=getProgress(), size=currentLessons().length;
  const done=new Set(info.done);
  for(let i=0;i<size;i++)if(get(course,i,'practice'))done.add(i);
  if(done.size===info.done.length)return;
  try{
    localStorage.setItem(storageKey(),JSON.stringify({...info,done:[...done]}));
    updateProgress();
    renderLessons();
  }catch{}
}
export function trackGrammar(ui,course,topic,{start,count,resume,topicIndex}={}){
  if(!owner)return;
  const {block,button}=ui;
  const oldKey=(count?'':'year:')+course+':'+topic;
  const localTest=ui.recall('acorn:grammar:test:'+oldKey);
  document.querySelector('.gs-record')?.remove();
  const line=block('div','gs-record');
  line.setAttribute('role','status');
  line.dataset.fractionDisplay='off';
  document.querySelector('.rs-title').after(line);
  watch(()=>{
    const state=status();
    if(!line.isConnected)return;
    restoreDone(course);
    const practice=get(course,topic,'practice'),test=get(course,topic,'test');
    const draft=get(course,topic,'draft'),example=get(course,topic,'example');
    const labels=[];
    let missing=-1;
    if(count){
      const rows=Array.from({length:count},(_,i)=>get(course,start+i,'practice'));
      const hits=rows.filter(Boolean);
      if(hits.length&&resume)missing=rows.findIndex(r=>!r);
      if(hits.length)labels.push('Practice · '+hits.length+'/'+count+' answered · '+hits.reduce((n,r)=>n+r.score,0)+' correct');
    }else if(practice)labels.push('Practice '+practice.score+'/'+practice.total);
    if(test)labels.push('Test '+test.score+'/'+test.total);
    else if(localTest)labels.push('Earlier test on this device · '+localTest.score+'/'+localTest.total);
    if(example&&!practice)labels.push('Warm-up '+example.score+'/1');
    line.replaceChildren(...labels.map(text=>block('strong','',text)));
    if(missing>=0)line.append(button('Resume practice',()=>resume(start+missing),'gs-resume'));
    if(draft&&draft.saved_ms>(practice?.saved_ms||0)){
      line.append(block('span','',draft.choices.length+'/'+draft.total+' answered'));
      if(resume?.(draft,false))line.append(button('Resume practice',()=>resume(draft,true),'gs-resume'));
    }
    line.append(block('span','gs-sync',state));
    if(state==='Not synced')line.append(button('Retry',sync));
  });
  return (kind,score,total,choices='')=>put(course,kind==='practice'&&count?topicIndex:topic,kind,score,total,choices);
}
