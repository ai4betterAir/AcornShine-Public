// The two server services still validate their own opaque tickets on every request.
// Keep both in a single tab-scoped record so a partial login never grants access.
(() => {
  'use strict';
  const config = window.SKILLUP_SUPABASE;
  const storageKey = 'as-advanced-access-v1';
  const browserKey = 'as-reading-browser-v1';
  const endpoint = config.url + '/functions/v1/selective-room';
  const entrance = '/advanced_learning/';
  const routes = Object.freeze({ reading: '/ad_reading/', test: '/test/' });
  const identity = () => window.AcornDeviceProgress.key('reading');
  const valid = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
  let timer, current, leaving = false;
  let channel;
  try { channel = new BroadcastChannel(storageKey); } catch {}

  function guest() {
    const random = () => Array.from(crypto.getRandomValues(new Uint8Array(32)),
      n => n.toString(16).padStart(2, '0')).join('');
    try {
      let device = localStorage.getItem(browserKey);
      if (!valid(device)) {
        device = random();
        localStorage.setItem(browserKey, device);
      }
      return { device, persistent: true };
    } catch { return { device: random(), persistent: false }; }
  }
  async function post(url, payload, headers = {}, keepalive = false) {
    const response = await fetch(url, {
      method: 'POST', credentials: 'omit', cache: 'no-store', keepalive,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(16000)
    });
    const result = await response.json();
    if (result?.error) throw Object.assign(new Error(result.error), {seconds: result.seconds});
    if (!response.ok || !result) throw Error('connection');
    return result;
  }
  function reading(p, keepalive = false) {
    return post(config.url + '/rest/v1/rpc/advanced_reading', {p}, {apikey:config.anonKey}, keepalive);
  }
  function revoke(s) {
    // Both endpoints accept logout by ticket, even after account sign-out.
    if (valid(s?.ticket)) reading({op:'logout', ticket:s.ticket}, true).catch(() => {});
    if (valid(s?.token)) post(endpoint, {op:'logout', token:s.token}, {}, true).catch(() => {});
  }
  function clear() {
    clearTimeout(timer);
    try { sessionStorage.removeItem(storageKey); } catch {}
    current = null;
  }
  function redirect(next, reason) {
    if (leaving) return;
    leaving = true;
    document.documentElement.hidden = true;
    const url = new URL(entrance, location.origin);
    if (Object.hasOwn(routes, next)) url.searchParams.set('next', next);
    if (reason) url.searchParams.set('status', reason);
    location.replace(url.href);
  }
  function lock(next, reason = 'locked') {
    if (leaving) return;
    const old = current;
    clear();
    if (old) {
      revoke(old);
      channel?.postMessage(old.id);
    }
    redirect(next, reason);
  }
  function watch(s) {
    current = s;
    clearTimeout(timer);
    timer = setTimeout(() => lock(null, 'expired'), s.expiry - Date.now());
    return s;
  }
  function resume(next) {
    let s;
    try {
      s = JSON.parse(sessionStorage.getItem(storageKey));
      // Retire the separate, pre-upgrade room sessions.
      const token = sessionStorage.getItem('as-room-session');
      const ticket = JSON.parse(sessionStorage.getItem('as-reading-room-v1') || 'null')?.ticket;
      sessionStorage.removeItem('as-room-session');
      sessionStorage.removeItem('as-reading-room-v1');
      if (token || ticket) revoke({token, ticket});
    } catch {}
    if (valid(s?.ticket) && valid(s?.token) && Number.isFinite(s.expiry) &&
        s.expiry > Date.now() && s.identity === identity()) return watch(s);
    clear();
    if (s) revoke(s);
    if (next) redirect(next, s ? 'expired' : '');
    return null;
  }
  async function enter(pass) {
    try {
      sessionStorage.setItem(storageKey, 'null');
      sessionStorage.removeItem(storageKey);
    } catch { throw Error('storage'); }
    const {device, persistent} = guest();
    const s = {identity:identity(), persistent, id:crypto.randomUUID()};
    try {
      const p = {op:'login', pass, device};
      let data;
      if (s.identity === 'reading') {
        data = await reading(p);
      } else {
        const {supabase} = await import('./supabase-client.js?v=profile-setup-fix');
        const result = await supabase.rpc('advanced_reading', {p});
        if (result.error) throw Error('connection');
        data = result.data;
        if (data?.error) throw Object.assign(Error(data.error), {seconds:data.seconds});
      }
      s.ticket = data.ticket;
      s.student = data.student;
      s.expiry = Date.parse(data.expires);
      if (!valid(s.ticket) || !(s.expiry > Date.now())) throw Error('connection');
      s.token = (await post(endpoint, {op:'login', pass})).token;
      if (!valid(s.token)) throw Error('connection');
      sessionStorage.setItem(storageKey, JSON.stringify(s));
      return watch(s);
    } catch (err) {
      clear();
      revoke(s);
      throw err;
    }
  }
  if (channel) channel.onmessage = event => {
    if (current && current.id === event.data) { clear(); redirect(null, 'locked'); }
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && current && current.expiry <= Date.now()) lock(null, 'expired');
  });
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  window.addEventListener('pagehide', e => {
    if (e.persisted) document.documentElement.hidden = true;
  });
  window.AdvancedAccess = Object.freeze({routes, endpoint, browserKey, enter, resume, lock});
})();
