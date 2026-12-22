import {supabase,getProfile} from './supabase-client.js?v=profile-setup-fix';
import {trustedAdmin,mfaState,verifyTotp} from './admin-mfa.js';
const $=id=>document.getElementById(id);
const form=$('adminLogin'),button=form.querySelector('button[type="submit"]'),status=$('status');
const panel=$('adminMfa'),mfaStatus=$('mfaStatus'),setup=$('mfaSetup'),challenge=$('mfaChallenge'),secret=$('mfaSecret'),choice=$('mfaFactor'),code=$('mfaCode');
const friendlyName='Acorn & Shine administrator';
const qr=$('mfaQr'),scan=$('scanMode'),manual=$('manualMode'),title=$('accessTitle');
let signedIn=false,userId=null,factorId=null,busy=false,pendingId=null,setupKey='';
function clearPairing(){
  setupKey='';
  qr.onerror=null;qr.removeAttribute('src');
  secret.textContent='';$('copyNotice').textContent='';
  $('mfaSecretHelp').hidden=true;
  $('scanPanel').hidden=true;$('manualPanel').hidden=true;
  code.value='';
}
function showMethod(useQr){
  if(!setupKey)return;
  const scanning=useQr&&qr.hasAttribute('src');
  scan.setAttribute('aria-pressed',String(scanning));
  manual.setAttribute('aria-pressed',String(!scanning));
  $('scanPanel').hidden=!scanning;
  $('manualPanel').hidden=scanning;
  secret.textContent=scanning?'':setupKey;
  $('copyNotice').textContent='';
}
function showPairing(totp){
  clearPairing();
  setupKey=totp.secret;
  $('mfaSecretHelp').hidden=false;
  const image=typeof totp.qr_code==='string'?totp.qr_code.trim():'';
  // Only use the image supplied by the enrolment service. Never send a key to a QR API.
  const raw=image.replace(/^data:image\/svg\+xml(?:;[^,]*)?,/i,'').trim();
  const src=/^<(?:svg[\s>]|\?xml\s)/i.test(raw)?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(raw):
    /^data:image\/(?:svg\+xml|png)(?:;[^,]*)?,/i.test(image)?image:'';
  const fallback=()=>{
    if(!setupKey)return;
    qr.removeAttribute('src');scan.hidden=true;
    showMethod(false);
    mfaStatus.textContent='QR code unavailable. Use the manual setup key.';
  };
  scan.hidden=false;
  if(!src){fallback();return;}
  qr.onerror=fallback;qr.src=src;showMethod(true);
}
scan.onclick=()=>showMethod(true);
manual.onclick=()=>showMethod(false);
$('copyKey').onclick=async()=>{
  if(!setupKey||$('manualPanel').hidden)return;
  try{
    await navigator.clipboard.writeText(setupKey);
    if(setupKey)$('copyNotice').textContent='Key copied. Paste it into your authenticator app.';
  }catch{
    if(!setupKey)return;
    const selection=window.getSelection();
    selection?.selectAllChildren(secret);
    $('copyNotice').textContent='Select and copy the key above.';
  }
};
async function unfinishedSetup(){
  const {data,error}=await supabase.auth.mfa.listFactors();
  if(error||!Array.isArray(data?.all))throw new Error('Could not check authenticator setup.');
  return data.all.find(f=>f.factor_type==='totp'&&f.status==='unverified'&&f.friendly_name===friendlyName)?.id||null;
}
function showSetup(id){
  pendingId=id;setup.hidden=false;challenge.hidden=true;
  title.textContent='Set up your authenticator';
  $('setupIntro').textContent=id?
    'You have an unfinished setup. Replace it to retire the previous key and get a new QR code and manual key.':
    'Add Acorn & Shine to your authenticator app using a QR code or a manual key.';
  $('mfaEnroll').textContent=id?'Replace unfinished setup':'Set up authenticator';
  $('mfaEnroll').focus();
}
function wipe(){
  clearPairing();pendingId=null;title.textContent='Administrator sign-in';mfaStatus.textContent='';choice.replaceChildren();factorId=null;setup.hidden=true;challenge.hidden=true;panel.hidden=true;form.elements.password.value='';
}
async function closeSession(){
  wipe();userId=null;form.hidden=false;button.disabled=true;
  try{if(signedIn){const {error}=await supabase.auth.signOut({scope:'local'});if(error)throw error;}signedIn=false;status.textContent='Signed out.';}
  catch{status.textContent='Sign-out could not be confirmed. Do not leave this device unattended.';return false;}
  finally{button.disabled=!supabase;}
  return true;
}
async function currentAdmin(){
  const {data,error}=await supabase.auth.getUser();
  if(error||!trustedAdmin(data?.user)||data.user.id!==userId)throw new Error('Administrator session changed.');
  return data.user;
}
async function openDashboard(requireMfa){
  const user=await currentAdmin();
  const state=await mfaState(supabase);
  if(requireMfa?state.mode!=='verified':state.mode!=='setup')throw new Error('Complete authenticator verification first.');
  const profile=await getProfile(user.id);
  if(profile.role!=='admin'||profile.status!=='active')throw new Error('Administrator access denied.');
  wipe();location.replace('masteradmin.html');
}
function showChallenge(factors,enrolling=false){
  title.textContent=enrolling?'Connect your app':'Verify your sign-in';
  $('factorLabel').hidden=factors.length<2;
  setup.hidden=true;challenge.hidden=false;choice.replaceChildren();
  factors.forEach((f,i)=>{const opt=document.createElement('option');opt.value=f.id;opt.textContent=f.friendly_name||'Authenticator '+(i+1);choice.append(opt);});
  factorId=choice.value;choice.onchange=()=>{factorId=choice.value;code.value='';};if(!enrolling)code.focus();
}
async function run(action){
  if(busy)return;busy=true;
  panel.querySelectorAll('button').forEach(b=>b.disabled=true);
  mfaStatus.textContent='';
  try{await action();}
  catch(error){code.value='';mfaStatus.textContent=error.message||'Verification could not be completed.';}
  finally{busy=false;panel.querySelectorAll('button').forEach(b=>b.disabled=false);}
}
form.onsubmit=async event=>{
  event.preventDefault();if(button.disabled||!supabase)return;
  button.disabled=true;status.textContent='Checking access…';
  try{
    const {data,error}=await supabase.auth.signInWithPassword({email:form.elements.email.value.trim(),password:form.elements.password.value});
    form.elements.password.value='';
    if(error||!data?.session||!data?.user)throw new Error('Sign-in failed.');
    signedIn=true;userId=data.user.id;
    if(!trustedAdmin(data.user))throw new Error('Access denied.');
    const state=await mfaState(supabase);
    if(state.mode==='verified')return await openDashboard(true);
    if(state.mode==='unsupported')throw new Error('A supported authenticator is required.');
    if(state.mode==='setup'){
      const profile=await getProfile(userId);
      if(profile.role!=='admin'||profile.status!=='active')throw new Error('Access denied.');
    }
    form.hidden=true;panel.hidden=false;
    mfaStatus.textContent='';
    if(state.mode==='setup')showSetup(await unfinishedSetup());
    else showChallenge(state.factors);

  }catch{
    const ok=await closeSession();if(ok)status.textContent='Unable to open the dashboard. Check your credentials and administrator access.';
  }finally{button.disabled=!supabase;}
};
$('mfaEnroll').onclick=()=>run(async()=>{
  await currentAdmin();
  if((await mfaState(supabase)).mode!=='setup')throw new Error('Authenticator state changed. Sign out and sign in again.');
  const unfinished=await unfinishedSetup();
  if(unfinished!==pendingId){
    showSetup(unfinished);
    throw new Error('Setup changed. Review the new options before continuing.');
  }
  if(unfinished){
    // Explicit replacement only for the same unverified setup. Never remove a verified factor.
    const {error}=await supabase.auth.mfa.unenroll({factorId:unfinished});
    if(error)throw new Error('Could not replace the unfinished setup. Sign out and try again.');
    showSetup(null);
  }
  const {data,error}=await supabase.auth.mfa.enroll({factorType:'totp',friendlyName,issuer:'Acorn & Shine'});
  if(error||!data?.id||!data?.totp?.secret)throw new Error('Could not start setup. Sign out and try again.');
  await currentAdmin();
  showChallenge([{id:data.id,friendly_name:'New authenticator'}],true);
  showPairing(data.totp);
  (scan.hidden?manual:scan).focus();
});
$('mfaContinue').onclick=()=>run(()=>openDashboard(false));
$('mfaVerify').onclick=()=>run(async()=>{
  await currentAdmin();await verifyTotp(supabase,factorId,code.value.trim());
  clearPairing();
  await openDashboard(true);
});
$('mfaCancel').onclick=()=>run(async()=>{if(await closeSession())$('mfaSecretHelp').hidden=true;});
code.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('mfaVerify').click();}});
window.addEventListener('pagehide',wipe);
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
supabase?.auth.onAuthStateChange((event,session)=>{
  if(userId&&(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==userId))){
    wipe();userId=null;signedIn=false;form.hidden=false;
    status.textContent='Your session changed. Please sign in again.';
  }
});
form.dataset.authReady='true';button.disabled=!supabase;
status.textContent=supabase?'':'Account service is unavailable. Please try again later.';
