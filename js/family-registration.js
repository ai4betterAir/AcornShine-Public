// Render untrusted student text only via textContent. Never store passwords in this module.
function add(host,tag,text,cls) {
  const el=document.createElement(tag);
  if(text)el.textContent=text;
  if(cls)el.className=cls;
  host.append(el);
  return el;
}
function password(label,form){
  const input=add(add(form,'label',label),'input');
  input.type='password';input.required=true;input.minLength=11;input.autocomplete='new-password';
  return input;
}
function button(host,label,action) {
  const b=add(host,'button',label,action?'secondary-button':'primary-button');
  b.type=action?'button':'submit';
  if(action)b.onclick=action;
  return b;
}
export function mountFamilyInbox(client,host,verify,user,role='parent',classes=[]){
  const teacher=role==='teacher';
  let closed=false,working=false,revision=0;
  function clear(){
    closed=true;revision++;host.replaceChildren();host.hidden=true;
  }
  document.addEventListener('dashboard-access-invalidated',clear,{once:true});
  window.addEventListener('pagehide',clear,{once:true});
  function showRequest(row){
    const section=add(host,'article','','family-learner');
    const year=row.school_year==='K'?'Kindergarten':'Year '+row.school_year;
    add(section,'h3',row.nickname+' · '+year);
    add(section,'p','Student username: '+row.username);
    add(section,'small','Review by '+new Date(row.expires_at).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'}));
    const form=add(section,'form','','portal-form');
    form.method='post';
    let group=null, pass=null, confirm=null;
    if(row.provisional){
      add(form,'p','This student can already save progress. Confirm the username with them before approving. They keep their own password.');
      if(teacher){
        group=add(add(form,'label','Connect to your '+year+' group'),'select');
        group.required=true;
        group.add(new Option('Choose a class',''));
        for(const c of classes){
          if(c.teacher_id===user.id&&!c.archived_at&&c.year_level===row.school_year)group.add(new Option(c.name,c.id));
        }
        if(group.options.length===2)group.selectedIndex=1;
        if(group.options.length===1)add(form,'p','Create a group for this year and reload the dashboard before approving.');
      }
      }else{
      add(form,'p','Only approve a request you recognise. Set a separate password for your child and share it with them privately. Use at least 11 characters and no more than 72 bytes.');
      pass=password('New student password',form);
    confirm=password('Confirm student password',form);
    }
    const declaration=add(form,'label','','check');
    const agree=add(declaration,'input');
    agree.type='checkbox';agree.required=true;
    const statement=add(declaration,'span',teacher?'I have school or guardian authorisation for this student and Master Admin approval for teacher-only registration. I approve their account and enrolment in my class under the ':'I am the parent or guardian with parental responsibility. I authorise this account, the use of learning information and the link to my dashboard under the ');
    for(const [title,path] of [['Terms','terms.html'],['Privacy Policy','privacy.html']]){
      if(title==='Privacy Policy')statement.append(' and ');
      const link=add(statement,'a',title);link.href=path;link.target='_blank';link.rel='noopener';
    }
    statement.append('. I agree to saving practice progress across devices.');
    const actions=add(form,'div','','family-actions');
    button(actions,'Approve and link student');
    const decline=button(actions,'Decline',()=>{
      decline.hidden=true;cancel.hidden=false;remove.hidden=false;
      out.textContent=row.provisional?'Decline this request and stop registered access immediately?':'Decline this request? No account will be created.';
    });
    const remove=button(actions,'Yes, decline',()=>decide(false));
    const cancel=button(actions,'Keep request',()=>{
      remove.hidden=cancel.hidden=true;decline.hidden=false;out.textContent='';
    });
    remove.hidden=cancel.hidden=true;
    const out=add(form,'p');out.setAttribute('role','status');
    form.onsubmit=e=>{e.preventDefault();decide(true);};
    async function decide(approve){
      if(working||closed)return;
      if(approve){
        if(!form.reportValidity()||!agree.checked)return;
        if(pass&&pass.value!==confirm.value){out.textContent='The passwords do not match.';return;}
        if(pass&&(Array.from(pass.value).length<11||new TextEncoder().encode(pass.value).length>72)){
          out.textContent='Use at least 11 characters and no more than 72 bytes.';return;
        }
      }
      working=true;
      const controls=host.querySelectorAll('button,input,select');
      controls.forEach(el=>el.disabled=true);
      out.textContent=approve?'Approving this student…':'Declining request…';
      try {
        await verify();
        if(closed)return;
        if(row.provisional){
          const {data,error}=await client.rpc('decide_student_review',{
            p_request:row.request_id,p_approve:approve,p_consent:approve&&agree.checked,
            p_group:approve&&teacher?group.value:null
          });
          if(closed)return;
          if(error)throw error;
          if(data!==true){out.textContent='This request or class is no longer available. Refresh requests.';return;}
          section.replaceChildren();
          add(section,'p',approve?'Student approved and linked.':'Request declined. Registered access has stopped.');
          if(approve)location.replace('dashboard.html');
          return;
        }
        if(!approve){
          const {data,error}=await client.rpc('decline_family_registration',{p_request:row.request_id});
          if(error||data!==true)throw Error();
          section.replaceChildren();add(section,'p','Request declined. No student account was created.');
          return;
        }
        const {data,error}=await client.functions.invoke('family-registration',{body:{
          action:'approve',requestId:row.request_id,consent:agree.checked,password:pass.value
        }});
        pass.value=confirm.value='';
        if(closed)return;
        if(data?.status==='password'){out.textContent='Choose a stronger student password.';return;}
        if(data?.status==='expired'){out.textContent='Request expired or already reviewed. Refresh requests.';return;}
        if(error||data?.status!=='approved')throw Error();
        section.replaceChildren();add(section,'p','Student approved. Loading your linked children…');
        location.replace('dashboard.html');
      }catch{
        out.textContent='Could not confirm this decision. Reload your dashboard to check before retrying.';
      }finally{
        controls.forEach(el=>el.disabled=false);
        working=false;
      }
    }
  }
  async function refresh(){
    if(closed||working)return;
    const current=++revision;
    host.hidden=false;host.replaceChildren();
    const header=add(host,'div','','family-actions');
    add(header,'h2','Student registration requests');
    button(header,'Refresh requests',refresh);
    const status=add(host,'p','Checking requests…');status.setAttribute('role','status');
    try{
      await verify();
      if(teacher){
        const {data:permitted,error:permissionError}=await client.rpc('can_issue_student_link');
        if(permissionError)throw permissionError;
        if(current!==revision||closed)return;
        if(permitted!==true){status.textContent='Teacher-only registration requests are available after Master Admin approves your confirmed teacher account. Existing links remain in your dashboard.';return;}
      }
      const [legacy,reviews]=await Promise.all([
        teacher?Promise.resolve({data:[]}):client.rpc('family_registration_inbox'),
        client.rpc('student_review_inbox')
      ]);
      if(legacy.error||reviews.error||!Array.isArray(legacy.data)||!Array.isArray(reviews.data))throw Error();
      const data=[...reviews.data.map(row=>({...row,provisional:true})),...legacy.data];
      if(current!==revision||closed)return;
      status.textContent=data.length?'Check the nickname, username and year with the student before approving. Decline unfamiliar requests.':'No requests waiting for this email. A student can start from Student sign-up.';
      if(!data.length)add(status,'a',' Start a request').href='sign-up.html';
      for(const row of data)showRequest(row);
      if(user.invited_at||user.user_metadata?.family_invite===true){
        const note=add(host,'p','New to Acorn & Shine? Use a sign-in link each time or ');
        add(note,'a','set your own password by email.').href='forgot-password.html';
      }
    }catch{if(!closed&&current===revision)status.textContent='Unable to load student requests. Confirm your email and refresh.';}
  }
  return refresh();
}
