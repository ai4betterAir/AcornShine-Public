// Keep local learning records separate on family and classroom browsers.
// This identifies a storage namespace only. The account service verifies all cloud access.
(() => {
  if (window.AcornDeviceProgress) return;
  const project = window.SKILLUP_SUPABASE?.url
    ? new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0]
    : 'ozulajyjcttnpesvrbbm';
  const authKey = 'sb-' + project + '-auth-token';
  function current() {
    try {
      const account = JSON.parse(localStorage.getItem(authKey));
      return account?.user?.id || '';
    } catch { return ''; }
  }
  const owner = current();
  let leaving = false;
  function refresh() {
    if (leaving || current() === owner) return;
    leaving = true;
    document.documentElement.style.visibility = 'hidden';
    location.reload();
  }
  window.addEventListener('storage', e => {
    if (e.key === null || e.key === authKey) refresh();
  });
  window.addEventListener('pageshow', refresh);
  window.AcornDeviceProgress = Object.freeze({
    key: name => owner ? 'acorn:local:' + owner + ':' + name : name
  });
})();
