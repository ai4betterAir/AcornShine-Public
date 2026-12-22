// Role links describe a public page only. The authenticated account decides
// which dashboard opens, even when someone follows a different role's link.
(() => {
  const pages = new Map([
    ['student', 'students.html'],
    ['parent', 'parents.html'],
    ['teacher', 'teachers.html']
  ]);
  if (location.pathname.endsWith('/accounts.html')) {
    const page = pages.get(new URLSearchParams(location.search).get('role'));
    if (page) location.replace(page);
    return; // Keep the general comparison page and membership information available.
  }

  const config = window.SKILLUP_SUPABASE;
  if (!config?.url) return;
  const key = 'sb-' + new URL(config.url).hostname.split('.')[0] + '-auth-token';
  let revision = 0;
  async function checkSession() {
    const request = ++revision;
    const root = document.documentElement;
    const reveal = () => {
      if (request === revision) root.classList.remove('checking-account');
    };
    // This hint avoids flashing a registration form during a normal sign-in.
    // Only the verified user returned by the account service can redirect.
    try {
      if (!localStorage.getItem(key)) return reveal();
      root.classList.add('checking-account');
    } catch { /* Storage may be unavailable in private browsing. */ }
    const timeout = setTimeout(reveal, 5000);
    try {
      const {supabase} = await import('./supabase-client.js?v=20260927');
      const {data, error} = await supabase.auth.getUser();
      if (request !== revision || error || !data.user) return reveal();
      const admin = ['admin','masteradmin'].includes(data.user.app_metadata?.role);
      location.replace(admin ? 'masteradmin.html' : 'dashboard.html');
    } catch {
      reveal();
    } finally {
      clearTimeout(timeout);
    }
  }
  checkSession();
  window.addEventListener('pageshow', event => { if (event.persisted) checkSession(); });
  window.addEventListener('storage', event => { if (!event.key || event.key === key) checkSession(); });
})();
