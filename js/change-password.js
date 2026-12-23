// Check the existing password without replacing the dashboard or its MFA session.
// This client only exists in memory. Never persist the verification session.
async function checkPassword(user, password) {
  const {createClient} = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  const {url,anonKey} = window.SKILLUP_SUPABASE;
  const {auth} = createClient(url,anonKey,{auth:{
    storageKey:'acorn-password-check-'+crypto.randomUUID(),
    persistSession:false,autoRefreshToken:false,detectSessionInUrl:false
  }});
  const {data,error} = await auth.signInWithPassword({email:user.email,password});
  if (error) {
    if (error.code==='invalid_credentials') return false;
    throw error;
  }
  if (!data.session) throw new Error('Verification unavailable');
  const verified = data.user?.id===user.id;
  const closed = await auth.signOut({scope:'local'});
  if (closed.error) throw closed.error;
  return verified;
}

export function mountPasswordChange(host, client, accountId, verifyAccess) {
  host.innerHTML = `
    <form class="change-password-form" method="post">
      <label>Current password<input id="currentPassword" type="password" autocomplete="current-password" required></label>
      <label>New password<input id="newPassword" type="password" autocomplete="new-password" required minlength="11" aria-describedby="passwordRule"></label>
      <small id="passwordRule">Use at least 11 characters. Choose a unique password or passphrase.</small>
      <label>Confirm new password<input id="confirmNewPassword" type="password" autocomplete="new-password" required minlength="11"></label>
      <button type="submit" class="primary-button">Save new password</button>
      <p role="status" id="passwordMessage"></p>
    </form>`;
  const form=host.querySelector('form');
  const [current,next,repeat]=form.querySelectorAll('input');
  const button=form.querySelector('button'), status=form.querySelector('[role=status]');
  const clear=()=>{form.reset();status.textContent='';};
  host.closest('details')?.addEventListener('toggle',event=>{if(!event.target.open)clear();});
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(button.disabled || !form.isConnected || !form.reportValidity())return;
    const oldPassword=current.value, password=next.value;
    if(Array.from(password).length<11 || new TextEncoder().encode(password).length>72){
      status.textContent='Use at least 11 characters and no more than 72 bytes.';
      return;
    }
    if(password!==repeat.value){status.textContent='The new passwords do not match.';return;}
    if(password===oldPassword){status.textContent='Choose a different new password.';return;}
    button.disabled=true;
    for(const input of [current,next,repeat])input.readOnly=true;
    status.textContent='Checking your current password…';
    try {
      await verifyAccess();
      const {data,error}=await client.auth.getUser();
      if(error || !data.user?.email || data.user.id!==accountId)throw Error('Session changed');
      if(!await checkPassword(data.user,oldPassword)){
        status.textContent='Your current password is incorrect. Please try again.';
        return;
      }
      await verifyAccess();
      if(!form.isConnected || form.closest('[hidden],details:not([open])') || current.value!==oldPassword)return;
      status.textContent='Saving your new password…';
      const updated=await client.auth.updateUser({password,current_password:oldPassword});
      if(updated.error)throw updated.error;
      if(updated.data.user?.id!==accountId)throw Error('Session changed');
      status.textContent='Password changed. Use your new password next time you sign in.';
    } catch(error) {
      if(error.status===429)status.textContent='Too many attempts. Wait a few minutes and try again.';
      else if(error.code==='weak_password')status.textContent='Choose a stronger, unique password and try again.';
      else if(error.code==='same_password')status.textContent='Choose a different new password.';
      else status.textContent='We could not confirm the change. Sign in again or request a password reset.';
    } finally {
      form.reset();
      for(const input of [current,next,repeat])input.readOnly=false;
      button.disabled=false;
    }
  });
}
