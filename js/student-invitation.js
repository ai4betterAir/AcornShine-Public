import {mountRegion,regionValues} from './education-region.js';
import {supabase} from './supabase-client.js?v=20260921';
const get=id=>document.getElementById(id);
const check=get('invitationForm'), finish=get('choosePassword'), status=get('formMessage');
const pass=get('newStudentPassword'), repeat=get('repeatStudentPassword');
const message=(text,ok=false)=>{
  status.textContent=text;
  status.classList.toggle('success',ok);
};
const expired='This invitation is unavailable. Check the username and code, or ask the adult for a fresh invitation.';
mountRegion(finish);
let ticket=null, busy=false;
async function submit(form,body,success){
  if(busy||!supabase)return;
  busy=true;
  const button=form.querySelector('button');
  button.disabled=true;
  message('Please wait…');
  try{
    const {data,error}=await supabase.functions.invoke('family-registration',{body});
    if(error)throw error;
    if(data?.status==='expired'){
      ticket=null;
      check.hidden=false;finish.hidden=true;
      get('stepTitle').textContent='Check your invitation';
      get('codeLabel').hidden=false;
      get('recogniseIssuer').checked=false;
      return message(expired);
    }
    if(data?.status==='password')return message('Choose a different, stronger password.');
    if(data?.status!==(form===check?'ready':'approved'))throw Error();
    success(data);
  }catch{
    message(form===check?'Unable to check your invitation. Try again shortly.':'We could not confirm account creation. Try signing in before asking for another link.');
  }finally{busy=false;button.disabled=false;}
}
check.onsubmit=async e=>{
  e.preventDefault();
  const code=get('invitationCode').value.trim().toLowerCase();
  const username=get('invitationUser').value.trim().toLowerCase();
  if(!/^[0-9a-f]{48}$/.test(code)||!/^[a-z][a-z0-9_]{3,23}$/.test(username))return message(expired);
  await submit(check,{action:'inspect-link',code,username},data=>{
    ticket={code,username};
    const kind=data.issuer==='teacher'?'teacher':'parent or guardian';
    const year=data.year==='K'?'Kindergarten':'Year '+data.year;
    get('stepTitle').textContent='Choose your password';
    get('invitationSummary').textContent='Your '+kind+' '+data.name+' invited you to '+year+'. Your username is '+username+'. They will be able to see your learning progress. If you do not know this person, stop and ask a trusted adult.';
    check.hidden=true;finish.hidden=false;
    message('');pass.focus();
  });
};
finish.onsubmit=async e=>{
  e.preventDefault();
  if(!ticket||busy||!get('recogniseIssuer').checked)return;
  const {education_country:country,education_state:region}=regionValues(finish);
  if(!country)return message('Choose your country.');
  if(pass.value!==repeat.value)return message('Both passwords need to match.');
  if(Array.from(pass.value).length<11||new TextEncoder().encode(pass.value).length>72)return message('Use at least 11 characters and at most 72 bytes.');
  try{
    await submit(finish,{action:'use-link',...ticket,country,region,password:pass.value,recognised:true},()=>{
      ticket=null;check.reset();finish.reset();finish.hidden=true;
      get('stepTitle').textContent='You’re ready to learn!';
      message('Your new account is connected. Sign in with your username and the password you just chose.',true);
      get('inviteSignIn').hidden=false;
    });
  }finally{pass.value=repeat.value='';}
};
window.addEventListener('pagehide',()=>{ticket=null;check.reset();finish.reset();});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
for(const f of [check,finish])f.querySelector('button').disabled=!supabase;
message(supabase?'':'The account service is unavailable. Please try again later.');
