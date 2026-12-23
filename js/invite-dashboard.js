function add(parent,tag,text='',cls=''){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  el.textContent=text; parent.append(el); return el;
}
function button(host,label,action,cls=''){
  const element=add(host,'button',label,cls);
  element.type=action?'button':'submit';
  if(action)element.onclick=action;
  return element;
}
function field(host,label,type,limit){
  const el=add(add(host,'label',label),type);
  el.required=true;
  if(limit)el.maxLength=limit;
  el.autocomplete='off';
  return el;
}
const yearTitle=value=>value==='K'?'Kindergarten':'Year '+value;
export async function mountInvitations(client,host,verify,user,role,classes){
  const teacher=role==='teacher';
  if(!teacher&&role!=='parent')return;
  let closed=false,working=false,sequence=0;
  const clear=()=>{closed=true;host.replaceChildren();host.hidden=true;};
  document.addEventListener('dashboard-access-invalidated',clear,{once:true});
  window.addEventListener('pagehide',clear,{once:true});
  const wrap=add(host,'details');
  add(wrap,'summary',teacher?'Invite a student to my class':'Create a student registration link');
  const note=add(wrap,'p','Checking invitation permissions…');
  host.hidden=false;
  const api=async(name,args={})=>{
    await verify();
    if(closed)throw Error();
    const {data,error}=await client.rpc(name,args);
    if(closed||error)throw Error();
    return data;
  };
  try{
    if(!await api('can_issue_student_link')){
      note.textContent=teacher?'Teacher-only registration and sponsored password reset require a confirmed active account and explicit Master Admin approval. Ask your administrator to review your teacher account. Existing linked classes and learners are unchanged.':'Confirm your email and sign in with an active parent or guardian account to create invitations.';
      return;
    }
  }catch{note.textContent='Cannot check invitation permissions. Refresh your dashboard.';return;}
  note.textContent='Create one private link for each new student. The student chooses their own password. For an existing account, use the usual connection request.';
  const recovery=add(host,'details');
  recovery.id='learnerRecovery';
  add(recovery,'summary','Reset a student password');
  add(recovery,'p','For a student username you originally approved or invited. Share the private link directly with that student. They choose their own password.');
  const resetForm=add(recovery,'form');
  resetForm.method='post';
  const username=field(resetForm,'Student username','input',24);
  username.autocapitalize='none';
  username.spellcheck=false;
  username.pattern='[a-zA-Z][a-zA-Z0-9_]{3,23}';
  const generate=button(resetForm,'Create reset link');
  const notice=add(recovery,'p');
  notice.setAttribute('role','status');
  const box=add(recovery,'div','','as-private-link');
  let timer;
  function hideReset(){
    clearTimeout(timer);
    box.replaceChildren();
    box.hidden=true;
  }
  hideReset();
  username.oninput=()=>{hideReset();notice.textContent='';};
  recovery.ontoggle=()=>{if(!recovery.open){hideReset();notice.textContent='';}};
  resetForm.onsubmit=async event=>{
    event.preventDefault();
    if(closed||working||!resetForm.reportValidity())return;
    hideReset();
    username.disabled=generate.disabled=working=true;
    notice.textContent='Checking this connection…';
    try{
      const code=await api('create_learner_recovery',{p_login:username.value.trim().toLowerCase()});
      if(!recovery.open||closed)return;
      if(typeof code!=='string'||!/^[0-9a-f]{64}$/.test(code)){
        notice.textContent='Check the username and original approval. Wait 30 seconds between requests.';
        return;
      }
      notice.textContent='Use once within 15 minutes. A new link replaces the previous one. Give the username separately.';
      box.hidden=false;
      const link=add(box,'input');
      link.setAttribute('aria-label','Private password reset link');
      link.readOnly=true;
      link.autocomplete='off';
      link.value='https://acornandshine.com/reset-password.html#learner='+code;
      const copy=button(box,'Copy reset link',async()=>{
        try{await navigator.clipboard.writeText(link.value);copy.textContent='Copied';}
        catch{link.select();copy.textContent='Select and copy the link';}
      },'as-copy');
      button(box,'Hide link',()=>{hideReset();notice.textContent='Link hidden.';});
      timer=setTimeout(()=>{hideReset();notice.textContent='Link expired. Create a new link.';},900000);
      link.select();
    }catch{notice.textContent='Could not create a link. Refresh the dashboard and try again.';}
    finally{username.disabled=generate.disabled=working=false;}
  };
  const form=add(wrap,'form');form.method='post';
  const nick=field(form,'First name or nickname','input',40);
  const login=field(form,'New student username','input',24);
  login.autocapitalize='none';login.spellcheck=false;
  login.pattern='[a-zA-Z][a-zA-Z0-9_]{3,23}';
  add(login.parentElement,'small','Start with a letter. Use 4–24 letters, digits or underscores.');
  const level=field(form,teacher?'Learning group':'School year','select');
  level.parentElement.className='as-span';
  level.add(new Option(teacher?'Choose a K–6 group':'Choose a year',''));
  const groups=classes.filter(c=>c.teacher_id===user.id&&!c.archived_at&&/^[K1-6]$/.test(c.year_level));
  if(teacher){
    for(const g of groups)level.add(new Option(g.name+' · '+yearTitle(g.year_level),g.id));
  }else for(const yr of 'K123456')level.add(new Option(yearTitle(yr),yr));
  const declaration=add(form,'label','','as-span as-declaration');
  const consent=add(declaration,'input');consent.type='checkbox';consent.required=true;
  const words=add(declaration,'span',teacher?
    'I have school or guardian authorisation for this student, and my teacher-only registration authority has been approved by Master Admin. I will supervise their learning and share the link privately. No separate parent email will be sent. ':
    'I have parental responsibility for this child and approve creating and linking their account. ');
  words.append('I agree to saving practice progress across devices and accept the ');
  for(const [label,href] of [['Terms','terms.html'],['Privacy Policy','privacy.html']]){
    if(label==='Privacy Policy')words.append(' and ');
    const link=add(words,'a',label);link.href=href;link.target='_blank';link.rel='noopener';
  }
  const send=button(form,'Create private link');send.className='as-span';
  const status=add(wrap,'p');status.setAttribute('role','status');
  const output=add(wrap,'div','','as-private-link');output.hidden=true;
  const heading=add(wrap,'div','','as-row');add(heading,'strong','Registration links');
  const refresh=button(heading,'Refresh',()=>{if(!working)load();});
  const list=add(wrap,'div');
  function hideLink(){output.hidden=true;output.replaceChildren();}
  function displayLink(code,username){
    hideLink();output.hidden=false;
    add(output,'strong','Copy this link now');
    add(output,'p','Share it only with the intended student. Give them the username '+username+' separately. This link works once and expires in 72 hours.');
    const link=add(output,'input');
    link.setAttribute('aria-label','Private registration link');
    link.readOnly=true;link.value='https://acornandshine.com/student-invitation.html#'+code;
    const copy=button(output,'Copy link',async()=>{
      try{await navigator.clipboard.writeText(link.value);copy.textContent='Copied';}
      catch{link.focus();link.select();copy.textContent='Select and copy the link';}
    },'as-copy');
    button(output,'Hide link',hideLink);
    link.focus();link.select();
  }
  async function load(){
    const current=++sequence;refresh.disabled=true;
    try{
      const rows=await api('my_student_links');
      if(closed||current!==sequence)return;
      list.replaceChildren();
      if(!rows.length)add(list,'p','No invitations yet.');
      for(const row of rows){
        const card=add(list,'div','','as-row');
        const info=add(card,'div');
        add(info,'strong',row.username+' · '+yearTitle(row.school_year));
        add(info,'small',row.used?'Registered · refresh your dashboard to view the student':'Expires '+new Date(row.expires_at).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'}));
        if(!row.used)button(card,'Revoke link',async()=>{
          if(working||!window.confirm('Cancel the unused link for '+row.username+'?'))return;
          working=true;
          try{
            const ok=await api('revoke_student_link',{p_invitation:row.invitation_id});
            hideLink();status.textContent=ok?'Link revoked.':'Link no longer available.';
            await load();
          }catch{status.textContent='Unable to confirm revocation. Refresh the list.';}
          finally{working=false;}
        });
      }
    }catch{list.textContent='Unable to load the links. Please refresh.';}
    finally{if(current===sequence)refresh.disabled=false;}
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    if(closed||working||!consent.checked||!form.reportValidity())return;
    const username=login.value.trim().toLowerCase();
    const group=teacher?groups.find(g=>g.id===level.value):null;
    if(!nick.value.trim()||(teacher&&!group)){status.textContent='Check all required fields.';return;}
    if(!output.hidden&&!window.confirm('Have you copied the previous link? Creating another hides it.'))return;
    working=true;send.disabled=true;status.textContent='Creating your link…';
    try{
      const result=await api('create_student_link',{p_nick:nick.value.trim(),p_login:username,p_year:teacher?group.year_level:level.value,
        p_group:group?.id||null,p_country:'',p_region:'',p_consent:true});
      if(result?.status==='taken'){status.textContent='Username unavailable. Choose a different one.';return;}
      if(!/^[0-9a-f]{48}$/.test(result?.code||''))throw Error();
      status.textContent='Invitation ready.';nick.value=login.value='';consent.checked=false;
      displayLink(result.code,username);await load();
    }catch{status.textContent='Could not confirm creation. Check the invitation list before retrying.';}
    finally{working=false;send.disabled=false;}
  };
  await load();
}
