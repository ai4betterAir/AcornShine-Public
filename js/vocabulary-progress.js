import {progressStore} from './english-progress.js?v=practice-d1e6b38cc5';

const courses=new Map();
export function trackVocabulary(ui,course,topic,{count,resume}={}){
  if(!courses.has(course))courses.set(course,progressStore('vocabulary',course));
  const {owner,get,put,watch,status,sync}=courses.get(course);
  if(!owner)return;
  const {block,button}=ui;
  document.querySelector('.gs-record')?.remove();
  const line=block('div','gs-record');
  line.dataset.fractionDisplay='off';
  line.setAttribute('role','status');
  document.querySelector('.rs-title').after(line);
  // Only Kindergarten tests are scoped to one group. Other decks sample the whole course.
  const scope=kind=>count&&kind!=='word'&&course!=='K'?0:topic;
  watch(()=>{
    if(!line.isConnected)return;
    line.replaceChildren();
    const label=text=>line.append(block('strong','',text));
    if(count){
      const rows=Array.from({length:count},(_,i)=>get(course,topic,'word',i));
      const done=rows.filter(Boolean);
      if(done.length)label('Group '+(topic+1)+' · '+done.length+'/'+count+' answered · '+done.reduce((sum,r)=>sum+r.score,0)+' correct');
      if(done.length&&done.length<count)line.append(button('Resume practice',()=>resume(rows.findIndex(r=>!r))));
    }
    for(const [kind,name] of [['practice','Practice'],['test','Test'],['year','Year test']]){
      const row=get(course,scope(kind),kind);
      if(row)label(name+' '+row.score+'/'+row.total);
    }
    line.append(block('span','gs-sync',status()));
    if(status()==='Not synced')line.append(button('Retry',sync));
  });
  return (kind,score,total,item=0)=>put(course,scope(kind),kind,score,total,'',item);
}
