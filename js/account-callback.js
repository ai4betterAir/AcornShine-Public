// Auth may fall back to the configured site root. Route implicit-flow callbacks
// before any homepage code can consume the session. Never put tokens in a query.
(() => {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.has('error') || params.has('error_code')) {
    location.replace('sign-in.html?error_code=otp_expired');
    return;
  }
  if (!params.get('access_token') || !params.get('refresh_token')) return;
  const type = params.get('type');
  if (type === 'recovery') location.replace('reset-password.html' + location.hash);
  else if (['invite', 'magiclink', 'signup'].includes(type)) location.replace('dashboard.html' + location.hash);
})();
