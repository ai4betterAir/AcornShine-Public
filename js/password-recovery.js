import { supabase } from './supabase-client.js?v=profile-setup-fix';

const form = document.getElementById('forgotForm');
const input = document.getElementById('email');
const button = document.getElementById('sendResetButton');
const label = document.getElementById('sendResetLabel');
const message = document.getElementById('formMessage');
const request = document.getElementById('recoveryRequest');
const success = document.getElementById('recoverySuccess');
const summary = document.getElementById('recoveryEmailSummary');
const returnLink = document.querySelector('.recovery-return');
let submitting = false;

const byEmail = document.getElementById('byEmail');
const byUsername = document.getElementById('byUsername');
function chooseRecovery(student) {
  if (submitting) return;
  byEmail.setAttribute('aria-pressed',String(!student));
  byUsername.setAttribute('aria-pressed',String(student));
  document.getElementById('studentRecovery').hidden = !student;
  document.getElementById('emailPrivacy').hidden = student;
  document.querySelector('.recovery-steps').hidden = student;
  form.hidden = student;
  input.disabled = student;
}
byEmail.onclick = () => chooseRecovery(false);
byUsername.onclick = () => chooseRecovery(true);
try {
  const remembered = window.localStorage.getItem('skillupRememberedEmail');
  if (remembered && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(remembered) && !remembered.toLowerCase().endsWith('@learners.acornandshine.com')) input.value = remembered;
  else if (remembered) chooseRecovery(true);
} catch { /* Recovery still works if browser storage is disabled. */ }

if (location.hash === '#student') chooseRecovery(true);
if (location.hash === '#email') chooseRecovery(false);

function recoveryError(error) {
  if ([502,503,504].includes(error?.status)) {
    return 'The email service did not confirm delivery. Check your inbox and spam folder before trying again in a few minutes. Use the newest link. If you’re signed in elsewhere, open Account settings and choose Change password.';
  }
  if (error?.status === 429 || /rate.limit|too many requests/i.test(error?.message || '')) {
    return 'Please wait a few minutes before requesting another reset link.';
  }
  if (/failed to fetch|network|load failed/i.test(error?.message || '')) {
    return 'We couldn’t connect. Check your internet connection and try again.';
  }
  return 'We couldn’t send the reset link right now. Please try again in a few minutes. If this continues, visit our support page.';
}

form.dataset.authReady = 'true';
button.disabled = !supabase;
if (supabase) message.textContent = '';
if (!supabase) {
  button.disabled = true;
  message.textContent = 'Account recovery is temporarily unavailable. Please try again later.';
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitting || form.hidden || !supabase || !form.reportValidity()) return;
  const email = input.value.trim().toLowerCase();
  if (email.endsWith('@learners.acornandshine.com')) {
    input.value = '';
    chooseRecovery(true);
    byUsername.focus();
    return;
  }
  submitting = true;
  byEmail.disabled = byUsername.disabled = input.readOnly = true;
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  label.textContent = 'Sending your link…';
  message.textContent = '';
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://acornandshine.com/reset-password.html'
    });
    if (error) throw error;
    summary.textContent = email;
    request.hidden = true;
    success.hidden = false;
    returnLink.hidden = true;
    document.getElementById('recovery-success-heading').focus();
  } catch (error) {
    message.textContent = recoveryError(error);
  } finally {
    submitting = false;
    byEmail.disabled = byUsername.disabled = input.readOnly = false;
    button.disabled = false;
    form.setAttribute('aria-busy', 'false');
    label.textContent = 'Send reset link';
  }
});

document.getElementById('useAnotherEmail').addEventListener('click', () => {
  success.hidden = true;
  request.hidden = false;
  returnLink.hidden = false;
  summary.textContent = '';
  message.textContent = '';
  input.value = '';
  input.focus();
});
