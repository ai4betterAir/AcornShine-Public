import {draftKey,restoreAnswers} from './homework-session-model.js';

// A draft is private to the learner. The server locks the homework row for
// every write so that another device cannot replace a newer set of choices.
export async function openChoices(client,owner,work,notify){
  const key=draftKey(owner,work.id);
  const request=async (action_name,extra={})=>{
    const {data,error}=await client.rpc('homework_choices',{work_id:work.id,action_name,...extra});
    if(error)throw error;
    if(data?.conflict)throw Object.assign(Error('Newer draft'),{code:'40001'});
    return data;
  };
  const remote=await request('load');
  if(remote.submitted)return null;
  let revision=remote.revision, pending, flight, timer, closed=false, conflict=false;
  let local;
  try{local=JSON.parse(sessionStorage.getItem(key))}catch{}
  // Adopt an earlier tab-only draft just once, before the first account save.
  if(Array.isArray(local))local={revision:0,choices:local,position:0};
  const recover=local?.revision===revision && Array.isArray(local?.choices);
  const initial=recover?local:remote;
  const choices=restoreAnswers(work.questions,initial.choices);
  const position=Number.isInteger(initial.position)&&initial.position>=0&&initial.position<choices.length?initial.position:0;
  function clear(){
    try{sessionStorage.removeItem(key)}catch{}
  }
  function cache(){
    try{sessionStorage.setItem(key,JSON.stringify({...pending,revision}));return true}catch{return false}
  }
  function changed(){
    conflict=true;
    clearTimeout(timer);
    notify('This homework changed on another device. Reload to see the latest work.',()=>location.reload(),true);
  }
  async function save(){
    let failures=0;
    while(!closed&&!conflict&&pending){
      const sent=pending;
      try{
        const result=await request('save',{expected_revision:revision,selections:sent.choices,question_index_input:sent.position});
        if(closed)return;
        if(result.submitted){changed();return}
        revision=result.revision;
        failures=0;
        if(pending===sent){
          pending=null;
          clear();
          notify('Draft saved to your account.');
        }else cache();
      }catch(error){
        if(closed)return;
        if(error.code==='40001'){changed();return}
        if(++failures<=2){
          notify('Retrying draft save…');
          await new Promise(resolve=>setTimeout(resolve,750*failures));
        }else{
          notify(cache()?'Draft saved in this tab only.':'Save failed. Keep this tab open.',flush);
          return;
        }
      }
    }
  }
  function flush(){
    clearTimeout(timer);
    if(!closed&&!conflict&&pending&&!flight)flight=save().finally(()=>{flight=null});
    return flight;
  }
  function queue(answers,index){
    if(closed||conflict)return;
    pending={choices:answers.slice(),position:index};
    cache();
    notify('Saving draft…');
    clearTimeout(timer);
    timer=setTimeout(flush,220);
  }
  function hidden(){if(document.hidden)flush()}
  function close(){
    closed=true;
    clearTimeout(timer);
    document.removeEventListener('visibilitychange',hidden);
    window.removeEventListener('online',flush);
    clear();
  }
  document.addEventListener('visibilitychange',hidden);
  window.addEventListener('online',flush);
  if(recover)queue(choices,position);
  else{
    clear();
    notify(revision?'Draft saved to your account.':'Answers save privately until you submit.');
  }
  return {choices,position,queue,close,async submit(answers){
    await flush();
    if(closed||conflict||pending)throw Error('Check the draft status before submitting.');
    try{
      await request('submit',{expected_revision:revision,selections:answers});
      close();
    }catch(error){
      if(error.code==='40001')changed();
      throw error;
    }
  }};
}
