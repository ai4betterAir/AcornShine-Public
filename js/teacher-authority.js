// Approval controls are rendered only for the verified Master Admin. Every RPC independently authorises the session.
const add=(host,tag,text='',cls='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;host.append(n);return n;};
const button=(host,label,cls='outline')=>{const n=add(host,'button',label,cls);n.type='button';return n;};
const labels={pending:'Pending',approved:'Approved',revoked:'Revoked',needs_review:'Review required'};
export async function showTeacherAuthority(host,client,verify,isCurrent){
 if(!isCurrent())return;
 host.replaceChildren();
 const wrap=add(host,'section','','teacher-authority');
 const head=add(wrap,'div','','panel');
 add(head,'h2','Teacher-only registration');
 add(head,'p','Approve only after checking the teacher’s identity, email and authority. This allows new student registrations without a parent email, private invitations and teacher-sponsored password recovery. Each learner still needs the teacher’s declaration of school or guardian authorisation.');
 add(head,'p','Revocation cancels unused links and stops new teacher-only registrations. Existing connected students and learning groups remain unchanged.');
 const refresh=button(head,'Refresh approvals');
 const notice=add(head,'p','','ta-notice');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
 const rows=add(wrap,'div','','teacher-authority');
 let busy=false,seq=0;
 const valid=()=>isCurrent()&&host.contains(wrap);
 async function run(name,args={}){
   await verify();if(!valid())throw Error('View closed');
   const {data,error}=await client.rpc(name,args);
   await verify();if(!valid()||error)throw Error('Unable to confirm permission');
   return data;
 }
 function row(r){
  const card=add(rows,'article','','panel ta-record');
  const top=add(card,'div','','ta-heading');
  add(top,'h2',r.teacher_name||'Teacher');add(top,'span',labels[r.authority_status]||'Review required','ta-status');
  add(card,'p','Account: '+r.masked_email);
  if(r.decided_at)add(card,'p','Last decision: '+new Date(r.decided_at).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'}));
  const actions=add(card,'div','','ta-controls');
  if(r.authority_status==='approved'||r.authority_status==='needs_review'){
    const revoke=button(actions,'Revoke authority');
    revoke.onclick=async()=>{if(busy||!valid()||!window.confirm('Revoke teacher-only registration and expire unused invitations and recovery links? Existing learning groups remain.'))return;await decide(r,false,'',false);};
  }
  if(r.authority_status!=='approved'&&r.eligible){
    const form=add(card,'form','','ta-form');
    const label=add(form,'label','Enter the exact teacher email you verified');
    const email=add(label,'input');email.type='email';email.required=true;email.autocomplete='off';
    const check=add(form,'label','','ta-check');const checked=add(check,'input');checked.type='checkbox';checked.required=true;
    add(check,'span','I have verified the teacher’s identity and authority to use this registration route. I understand that this does not establish authority for every learner.');
    const approve=button(form,'Approve teacher','primary');approve.type='submit';
    form.onsubmit=async event=>{event.preventDefault();if(busy||!valid()||!form.reportValidity())return;await decide(r,true,email.value.trim(),checked.checked);};
  }else if(!r.eligible)add(card,'p','Account must be active and email confirmed before approval.');
 }
 async function load(message=''){
   if(!valid())return;const version=++seq;
   refresh.disabled=true;notice.textContent='Checking teacher approvals…';rows.replaceChildren();
   try{const data=await run('master_teacher_authorities');if(!valid()||version!==seq)return;if(!Array.isArray(data))throw Error('Unexpected result');data.forEach(row);notice.textContent=message||(!data.length?'No teacher accounts to review.':'Review teacher accounts below.');}
   catch{if(valid()&&version===seq){rows.replaceChildren();notice.textContent='Unable to load approvals. A verified Master Admin session is required. Refresh to retry.';}}
   finally{if(valid()&&version===seq)refresh.disabled=false;}
 }
 async function decide(r,approve,email,confirmed){
   if(!valid()||busy)return;busy=true;
   const controls=Array.from(wrap.querySelectorAll('button,input'));controls.forEach(n=>n.disabled=true);
   notice.textContent=approve?'Recording approval…':'Revoking authority…';
   let message;
   try{const ok=await run('set_teacher_authority',{p_teacher:r.teacher_id,p_approve:approve,p_email:email||null,p_confirmed:confirmed,p_expected_version:r.authority_version});message=ok===true?(approve?'Teacher approved.':'Teacher authority revoked.'):'This decision changed in another session. Review the refreshed status.';}
   catch{message='Decision not confirmed. Check the verified email and session, then review the refreshed status.';}
   finally{busy=false;if(valid())await load(message);}
 }
 refresh.onclick=()=>{if(!busy)load();};
 await load();
}