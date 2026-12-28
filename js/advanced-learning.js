(() => {
  'use strict';
  const access = window.AdvancedAccess;
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const next = params.get('next');
  const target = Object.hasOwn(access.routes, next) ? access.routes[next] : null;
  const form = $('entry'), pass = $('pass'), error = $('loginError');
  function open() {
    if (target) { location.replace(target); return; }
    history.replaceState(null, '', location.pathname);
    form.hidden = true;
    $('unlocked').hidden = false;
    $('activities').hidden = false;
  }
  $('lockBoth').onclick = () => access.lock();
  if (access.resume()) { open(); return; }
  form.hidden = false;
  if (target) $('destination').textContent = 'Continue to ' + (next === 'reading' ? 'Advanced Reading' : 'Full Test');
  const status = params.get('status');
  if (status === 'expired') error.textContent = 'Your session has ended. Enter the password to continue.';
  if (status === 'locked') $('destination').textContent = 'Both activities are locked';
  $('reveal').onclick = () => {
    pass.type = pass.type === 'password' ? 'text' : 'password';
    $('reveal').textContent = pass.type === 'text' ? 'Hide' : 'Show';
  };
  form.onsubmit = async event => {
    event.preventDefault();
    if ($('enter').disabled) return;
    $('enter').disabled = true;
    error.textContent = '';
    $('enter').textContent = 'Opening…';
    const pending = access.enter(pass.value);
    pass.value = '';
    pass.type = 'password';
    $('reveal').textContent = 'Show';
    try {
      await pending;
      open();
      if (!target) $('activities').querySelector('a').focus();
    } catch (e) {
      error.textContent = e.message === 'password' ? 'That password didn’t match. Try again.' :
        e.message === 'wait' ? 'Please try again in ' + (Math.ceil(e.seconds/60) || 15) + ' min.' :
        e.message === 'storage' ? 'Allow session storage in your browser and try again.' :
        'Could not connect to both activities. Check your connection and try again.';
      pass.focus();
    } finally {
      $('enter').disabled = false;
      $('enter').textContent = 'Enter Advanced Learning →';
    }
  };
})();
