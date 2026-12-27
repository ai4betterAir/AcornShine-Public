import {mountRegion,regionValues} from './education-region.js';
import { supabase, isSupabaseConfigured, showSetupNotice, friendlyError } from './supabase-client.js?v=profile-setup-fix';

import { safeNext, recoveryState, genericSignupMessage } from './auth-guards.js?v=reading1';

const setup = document.getElementById('setupNotice');
// Use the canonical HTTPS site for authentication callbacks.
const PUBLIC_SITE_URL = 'https://acornandshine.com/';
const publicAuthUrl = (path) => new URL(path, PUBLIC_SITE_URL).href;
const REMEMBERED_EMAIL = 'skillupRememberedEmail';
const MIN_NEW_PASSWORD = 11;
const newPasswordError = password => Array.from(password).length < MIN_NEW_PASSWORD
  ? 'Use a password with at least 11 characters. A unique passphrase is a good choice.'
  : new TextEncoder().encode(password).length > 72 ? 'Choose a shorter password within the 72-byte limit.' : '';
const rateLimited = error => error?.status === 429 || ['over_request_rate_limit','over_email_send_rate_limit'].includes(error?.code);
let signInRetryAfter = 0;
if (!isSupabaseConfigured || !supabase) {
  showSetupNotice(setup);
  if (setup) setup.textContent = 'Account service is unavailable. Please try again later or use the public learning resources without signing in.';
}

const message = (text, success = false) => {
  const node = document.getElementById('formMessage');
  if (!node) return;
  node.textContent = text;
  node.classList.toggle('success', success);
};

const setBusy = (form, busy) => {
  const button = form?.querySelector('button[type="submit"]');
  if (!button) return;
  button.disabled = busy;
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.textContent = busy ? 'Please wait…' : button.dataset.label;
};

const nextUrl = () => safeNext(new URLSearchParams(location.search).get('next'));

const rememberEmail = (email, remember) => {
  try {
    if (remember) localStorage.setItem(REMEMBERED_EMAIL, email);
    else localStorage.removeItem(REMEMBERED_EMAIL);
  } catch { /* Optional email preference must not block authentication. */ }
};

const emailInput = document.getElementById('email');
if (emailInput && document.getElementById('rememberMe')) {
  let remembered = null;
  try { remembered = localStorage.getItem(REMEMBERED_EMAIL); } catch { /* Storage unavailable. */ }
  if (remembered) { emailInput.value = remembered; const rememberBox = document.getElementById('rememberMe'); if (rememberBox) rememberBox.checked = true; }
}

const usernamePattern = /^[a-z][a-z0-9_]{3,23}$/;
const parentMagic = document.getElementById('parentMagic');
if (parentMagic && supabase) {
  parentMagic.disabled = false;
  parentMagic.onclick = async () => {
    const email = emailInput.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.endsWith('@learners.acornandshine.com')) return message('Enter your adult account email in the sign-in field.');
    parentMagic.disabled = true;
    try {
      const {error} = await supabase.auth.signInWithOtp({email, options:{shouldCreateUser:false,emailRedirectTo:publicAuthUrl('dashboard.html')}});
      if (rateLimited(error)) return message('Please wait a few minutes before requesting another link.');
      if (error) return message('We could not confirm delivery. Check your inbox and spam folder before trying again.');
      message('If your account can receive a link, check your inbox and spam folder. New adults can register with this email.',true);
    } catch { message('Could not request a link. Please try again.'); }
    finally { parentMagic.disabled = false; }
  };
}
const signInForm = document.getElementById('signInForm');
if (signInForm) {
  const forgot = document.getElementById('forgotLink');
  const resend = document.getElementById('resendVerification');
  let unconfirmedEmail = '';
  function syncRecovery() {
    const name = emailInput.value.trim().toLowerCase();
    if (forgot) forgot.href='forgot-password.html'+(usernamePattern.test(name)?'#student':name.includes('@')?'#email':'');
    if (resend) resend.hidden = !unconfirmedEmail || name!==unconfirmedEmail;
  }
  emailInput.addEventListener('input',syncRecovery);
  syncRecovery();
  if (resend) resend.onclick = async () => {
    if (resend.disabled || !unconfirmedEmail || emailInput.value.trim().toLowerCase()!==unconfirmedEmail) return;
    resend.disabled = true;
    try {
      const {error} = await supabase.auth.resend({type:'signup',email:unconfirmedEmail,options:{emailRedirectTo:publicAuthUrl('dashboard.html')}});
      if(error) throw error;
      message('Check your email and spam folder. Open the newest verification link.', true);
    } catch(error) {
      message(rateLimited(error)?'Please wait a few minutes before requesting another link.':'We could not confirm delivery. Check your inbox before requesting a new link.');
    } finally {setTimeout(()=>{resend.disabled=false;},60000);}
  };
  signInForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (signInForm.querySelector('button[type="submit"]')?.disabled) return;
  const identifier = emailInput.value.trim().toLowerCase();
  const learner = usernamePattern.test(identifier);
  if (!learner && !identifier.includes('@')) return message('Enter an email address or student username.');
  const email = learner ? identifier+'@learners.acornandshine.com' : identifier;
  const password = document.getElementById('password').value;
  const remember = Boolean(document.getElementById('rememberMe')?.checked);

  if (!supabase) return message('Account service is unavailable. Please try again later.');
  if (Date.now() < signInRetryAfter) return message('Too many attempts. Please wait before trying again.');

  setBusy(signInForm, true); message('');
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (rateLimited(error)) {
      signInRetryAfter = Date.now() + 60000;
      return message('Too many attempts. Please wait at least one minute before trying again.');
    }
    if (!learner && error?.code==='email_not_confirmed') {
      unconfirmedEmail = email;
      syncRecovery();
      return message('Open the verification link in your email before signing in. Check your spam folder or request a new link.');
    }
    if (error || !data?.session || !data?.user) return message(learner?'Unable to sign in. Check your username and password and ask your parent, guardian or teacher whether registration is complete.':'Unable to sign in. Check your credentials and email verification.');
    if (learner) {
      const {data:review,error:reviewError}=await supabase.rpc('my_registration_review');
      if (reviewError || ['expired','declined'].includes(review?.status)) {
        await supabase.auth.signOut({scope:'local'});
        return message(reviewError?'Unable to check your account. Please try again.':
          'Registered access has stopped. '+(review.status==='expired'?'The 72-hour approval period ended.':'Your request was declined.')+' Ask a trusted adult to contact Support. You can still learn as a guest.');
      }
    }
    rememberEmail(identifier, remember);
    location.replace(nextUrl());
  } catch (error) {
    message(friendlyError(error));
  } finally {
    setBusy(signInForm, false);
  }
  });
  signInForm.dataset.authReady = 'true';
  signInForm.querySelector('button[type="submit"]').disabled = !supabase;
  if (supabase) message('');
if (document.getElementById('signInForm') && new URLSearchParams(location.search).get('error_code') === 'otp_expired') {
  message('This email link is unavailable or expired. Request a fresh link and open the most recent email.');
}

}

const signUpForm = document.getElementById('signUpForm');
if (signUpForm) {
  mountRegion(signUpForm);
  const yearField = document.getElementById('yearField');
  const reviewer = document.getElementById('reviewer');
  const updateReviewer = () => {
    document.getElementById('reviewerLabel').textContent = reviewer.value==='teacher'?'Teacher email':'Parent or guardian email';
  };
  reviewer.addEventListener('change',updateReviewer);
  updateReviewer();
  const updateRoleFields = () => {
    const role = new FormData(signUpForm).get('role');
    if (yearField) yearField.hidden = role !== 'student';
    const nameLabel = document.getElementById('nameLabel');
    const nameHelp = document.getElementById('nameHelp');
    const nameInput = document.getElementById('fullName');
    if (nameLabel) nameLabel.textContent = role === 'student' ? 'Preferred learning name' : 'Full name';
    if (nameHelp) nameHelp.textContent = role === 'student' ? 'Use a first name or nickname, not your full legal name.' : 'Enter your own name, not the learner’s name.';
    if (nameInput) nameInput.autocomplete = role === 'student' ? 'nickname' : 'name';
    const student = role === 'student';
    const adult = document.getElementById('adultCredentials');
    adult.hidden = document.getElementById('email').disabled = student;
    reviewer.disabled = !student;
    nameInput.maxLength = student ? 40 : 80;
    for (const id of ['studentNameField','guardianField','studentSteps']) document.getElementById(id).hidden = !student;
    for (const id of ['studentUsername','parentEmail']) document.getElementById(id).disabled = !student;
    document.getElementById('termsIntro').textContent = student ? 'I have checked the email with my adult and read the' : 'I agree to the';
    const roleLabel = role === 'parent' ? 'parent / guardian' : role;
    const button = document.getElementById('createAccountButton');
    if (button && signUpForm.dataset.submitting !== 'true') {
      button.textContent = role === 'student' ? 'Create my student account' : 'Create ' + roleLabel + ' account';
      button.disabled = !supabase;
      button.dataset.label = button.textContent;
    }
    const help = document.getElementById('roleHelp');
    if (help) help.textContent = role === 'parent'
      ? 'Create your own parent or guardian account and confirm your email. Create a private registration link from your dashboard for your child. A learner’s approval is not independent proof of parental responsibility.'
      : role === 'teacher' ? 'Create a teacher account using your own email. Confirm your email to invite new students to your class from your dashboard. Teacher credentials are not independently verified.'
      : 'For Kindergarten to Year 6, choose a parent, guardian or teacher to review your account. If you already have a private invitation, open that link instead.';
  };
  signUpForm.addEventListener('change', event => {
    if (event.target.name === 'role') {
      for (const id of ['fullName','email','password','confirmPassword','studentUsername','parentEmail']) document.getElementById(id).value='';
      document.getElementById('terms').checked=false;
      message(''); updateRoleFields();
    }
  });
  const requestedRole = new URLSearchParams(location.search).get('role');
  if (['student', 'parent', 'teacher'].includes(requestedRole)) {
    signUpForm.elements.namedItem('role').value = requestedRole;
  }
  updateRoleFields();

  signUpForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(signUpForm);
    const role = data.get('role');
    const region = regionValues(signUpForm);
    if (!region.education_country) return message('Choose your country.');

    const email = document.getElementById('email').value.trim().toLowerCase();
    const fullName = document.getElementById('fullName').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    const yearLevel = role === 'student' ? document.getElementById('yearLevel').value : null;

    if (role === 'student') {
      const username = document.getElementById('studentUsername').value.trim().toLowerCase();
      const parentEmail = document.getElementById('parentEmail').value.trim().toLowerCase();
      if (!fullName || fullName.length>40) return message('Enter your first name or nickname, up to 40 characters.');
      if (!usernamePattern.test(username)) return message('Choose a username starting with a letter, with 4–24 letters, numbers or underscores.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail) || parentEmail.endsWith('@learners.acornandshine.com')) return message('Enter the email of your parent, guardian or teacher.');
      if (!/^[K1-6]$/.test(yearLevel)) return message('Choose your school year.');
      if (!document.getElementById('terms').checked) return message('Check the email with your adult and read the Terms and Privacy Policy.');
      if(password!==confirm)return message('The passwords do not match.');
      if(newPasswordError(password))return message(newPasswordError(password));
      if (!supabase || signUpForm.dataset.submitting==='true') return;
      const kind=reviewer.value;
      signUpForm.dataset.submitting='true';
      const types=signUpForm.querySelector('.account-types');
      types.disabled=true;setBusy(signUpForm,true);message('Sending your request…');
      try {
        const {data:result,error}=await supabase.functions.invoke('family-registration',{body:{
          action:'start-review',country:region.education_country,region:region.education_state,
          reviewer:kind,password,nickname:fullName,username,parentEmail,year:yearLevel,terms:true
        }});
        if (result?.status==='taken') return message('That username is in use or waiting for approval. Choose another username.');
        if (result?.status==='limited') return message('Too many requests. Please try again later.');
        if (result?.status==='invalid') return message('Check the details and your adult’s email.');
        if (result?.status==='password') return message('Choose a stronger password. Please allow three minutes before retrying this username.');
        if (error || result?.status!=='provisional') throw Error();
        document.getElementById('reviewDeadline').textContent='Your '+(kind==='teacher'?'teacher':'parent or guardian')+' must approve within 72 hours to keep your account open. You can see the exact deadline on your dashboard.';
        signUpForm.reset();signUpForm.hidden=true;
        const receipt=document.getElementById('requestReceipt');
        receipt.hidden=false;receipt.focus();
      } catch { message('We could not confirm your registration. Try signing in with your username before submitting again.'); }
      finally { types.disabled=false;signUpForm.dataset.submitting='false';setBusy(signUpForm,false); }
      return;
    }
    if (password !== confirm) return message('The passwords do not match.');
    if (newPasswordError(password)) return message(newPasswordError(password));

    if (!fullName) return message(role === 'student' ? 'Enter your preferred learning name.' : 'Enter your full name.');
    if (!['student', 'parent', 'teacher'].includes(role)) return message('Choose an account type.');
    if (!document.getElementById('terms').checked) return message('Please agree to the Terms and Privacy Policy.');

    if (!supabase) return message('Account service is unavailable. Please try again later.');

    if (signUpForm.dataset.submitting === 'true') return;
    signUpForm.dataset.submitting = 'true';
    setBusy(signUpForm, true);
    signUpForm.querySelector('.account-types').disabled=true;
    message('Creating your account…');
    try {
      const { data: result, error } = await supabase.auth.signUp({
        email, password,
        options: {
          emailRedirectTo: publicAuthUrl('dashboard.html'),
          data: { full_name: fullName, requested_role: role, year_level: yearLevel, ...region }
        }
      });
      if (error) {
        if (['user_already_exists','email_exists'].includes(error.code) || /already (?:registered|been registered|exists)/i.test(error.message || '')) return message(genericSignupMessage(), true);
        return message(friendlyError(error));
      }
      const user = result?.user;
      if (user && Array.isArray(user.identities) && user.identities.length === 0) {
        return message(genericSignupMessage(), true);
      }
      if (!user) return message('The account service returned no account details. Please try again.');
      // Registration does not opt the user into remembering their email.
      if (result.session) {
        message('Account created. Opening your dashboard…', true);
        return location.replace('dashboard.html');
      }
      document.getElementById('password').value = '';
      document.getElementById('confirmPassword').value = '';
      const note = genericSignupMessage();
      message(note, true);
    } catch (error) {
      message(friendlyError(error));
    } finally {
      signUpForm.querySelector('.account-types').disabled=false;
      signUpForm.dataset.submitting = 'false';
      setBusy(signUpForm, false);
    }
  });
  signUpForm.dataset.authReady = 'true';
  signUpForm.querySelector('button[type="submit"]').disabled = !supabase;
  if (supabase) message('');
}

// Forgot password uses the dedicated password-recovery module.

const resetForm = document.getElementById('resetForm');
const learnerToken = new URLSearchParams(location.hash.slice(1)).get('learner');
if (resetForm && learnerToken !== null) {
  history.replaceState(null, '', location.pathname);
  const login = document.getElementById('learnerLogin');
  const field = document.getElementById('learnerField');
  const button = resetForm.querySelector('button[type="submit"]');
  field.hidden = false;
  field.style.removeProperty('display');
  login.disabled = false;
  login.required = true;
  let ready = !!supabase && /^[a-f0-9]{64}$/.test(learnerToken);
  button.disabled = !ready;
  message(ready ? 'Enter your student username and choose a new password.' : 'Ask the adult who approved your account for a new link.');
  resetForm.dataset.authReady = 'true';
  resetForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!ready || !resetForm.reportValidity()) return;
    const password = document.getElementById('password').value;
    if (password !== document.getElementById('confirmPassword').value) return message('The passwords do not match.');
    if (newPasswordError(password)) return message(newPasswordError(password));
    ready = false;
    button.disabled = true;
    message('Updating your password…');
    try {
      const {data,error} = await supabase.functions.invoke('family-registration', {
        body:{action:'reset-learner', token:learnerToken, username:login.value.trim(), password}
      });
      if (error) throw error;
      if (data?.status === 'password') {
        ready = true;
        button.disabled = false;
        return message('Choose a stronger password with at least 11 characters.');
      }
      if (data?.status !== 'updated') {
        ready = true;
        button.disabled = false;
        return message('Check your username. If the link was used or more than 15 minutes have passed, ask your adult for a new one.');
      }
      resetForm.reset();
      message('Password updated. Sign in with your new password.', true);
      setTimeout(() => location.replace('sign-in.html'), 1200);
    } catch {
      message('Could not confirm the change. Try signing in with your new password or ask your adult for a fresh link.');
    }
  });
} else if (resetForm) {
  const resetButton = resetForm.querySelector('button[type="submit"]');
  const query = new URLSearchParams(location.search);
  const fragment = new URLSearchParams(location.hash.slice(1));
  const recoveryError = query.has('error') || query.has('error_code') || fragment.has('error') || fragment.has('error_code');
  let recoveryUser = null;
  let updating = false;
  resetButton.disabled = true;
  if (!supabase || recoveryError) {
    message('This reset link is unavailable or expired. Request a new password reset link.');
  } else {
    message('Checking your recovery link…');
    supabase.auth.onAuthStateChange((event, session) => {
      const previous = recoveryUser;
      recoveryUser = recoveryState(recoveryUser, event, session, recoveryError);
      resetButton.disabled = !recoveryUser || updating;
      if (event === 'PASSWORD_RECOVERY' && recoveryUser) message('Choose your new password.');
      else if (event === 'INITIAL_SESSION' && !recoveryUser) message('Open a valid password reset link from your email, or request a new link.');
      else if (previous && !recoveryUser) message('Your recovery session ended. Request a new reset link.');
    });
  }
  resetForm.dataset.authReady = 'true';
  resetForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!supabase || !recoveryUser || updating) return;
    const password = document.getElementById('password').value;
    if (password !== document.getElementById('confirmPassword').value) return message('The passwords do not match.');
    if (newPasswordError(password)) return message(newPasswordError(password));
    updating = true;
    setBusy(resetForm, true); message('');
    try {
      const verified = await supabase.auth.getUser();
      if (verified.error || !recoveryUser || verified.data?.user?.id !== recoveryUser) {
        recoveryUser = null;
        throw new Error('Your recovery session ended. Request a new reset link.');
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      recoveryUser = null;
      document.getElementById('password').value = '';
      document.getElementById('confirmPassword').value = '';
      // Recovery may follow a stolen password: revoke refresh sessions across devices.
      const { error: signOutError } = await supabase.auth.signOut({scope: 'global'});
      if (signOutError) return message('Password updated, but sign-out across devices could not be confirmed. Sign in again and contact Support if you suspect unauthorised access.');
      message('Password updated. Sign in with your new password. Other refresh sessions have been signed out.', true);
      setTimeout(() => location.replace('sign-in.html'), 900);
    } catch (error) {
      message(friendlyError(error));
    } finally {
      updating = false;
      setBusy(resetForm, false);
      resetButton.disabled = !recoveryUser;
    }
  });
}
