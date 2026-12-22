// Private writing workspace. Only the separate Send action creates a shared writing piece.
export async function openWritingStore(grade) {
  const config = window.SKILLUP_SUPABASE;
  if (!config?.url) return null;
  const authKey = 'sb-' + new URL(config.url).hostname.split('.')[0] + '-auth-token';
  function account() {
    try { return JSON.parse(localStorage.getItem(authKey))?.user?.id || null; }
    catch { return null; }
  }
  const owner = account();
  let changingAccount = false;
  function guard() {
    if (changingAccount) return false;
    if (account() === owner) return true;
    changingAccount = true;
    // Mask the old account immediately. Keep timer and visibility targets mounted
    // until navigation completes so shutdown handlers can still run safely.
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    document.body.style.setProperty('display', 'none', 'important');
    document.querySelectorAll('textarea').forEach(field => { field.value = ''; });
    // device-progress already requested a reload on cross-tab storage changes.
    if (document.documentElement.style.visibility !== 'hidden') location.reload();
    return false;
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === authKey) guard(); });
  window.addEventListener('pageshow', guard);
  if (!owner) return null;

  const {supabase} = await import('./supabase-client.js?v=20260927');
  const {data, error} = await supabase.auth.getUser();
  if (error || data.user?.id !== owner || !guard()) throw Error('Session not available');
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || (session && session.user.id !== owner)) guard();
  });
  const {data: profile, error: profileError} = await supabase.from('profiles')
    .select('role,status').eq('id', owner).single();
  if (profileError || profile.status !== 'active') throw Error('Profile unavailable');
  if (profile.role !== 'student') return null;

  const prefix = 'acorn:work:' + owner + ':' + grade + ':';
  const table = () => supabase.from('english_writing_work');
  const scope = query => query.eq('student_id', owner).eq('grade', grade);
  const work = new Map();
  // Keep a separate revision for each draft or attempt, including repeated attempts on one topic.
  for (let start = 0;; start += 100) {
    const page = await scope(table().select('*')).order('work_key').range(start, start + 99);
    if (page.error || !guard()) throw Error('Cannot load writing');
    for (const row of page.data) work.set(row.work_key, row);
    if (page.data.length < 100) break;
  }

  const conflicts = new Map();
  const pending = new Map(), busy = new Map(), timers = new Map(), states = new Map();
  const update = (key, message) => {
    states.set(key, message);
    window.dispatchEvent(new CustomEvent('writing-sync', {detail:key}));
  };
  const backup = (key, item) => {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(item));
      return true;
    } catch { return false; }
  };
  function removeBackup(key, revision) {
    try {
      const stored = JSON.parse(localStorage.getItem(prefix + key));
      if (stored?.row.revision === revision) localStorage.removeItem(prefix + key);
    } catch {}
  }

  // Serialise saves per piece. Compare the last confirmed revision before replacing a draft.
  async function flush(key) {
    clearTimeout(timers.get(key));
    if (busy.has(key) || !pending.has(key) || !guard()) return;
    const item = pending.get(key);
    const {row, base} = item;
    busy.set(key, row.revision);
    let ok = false;
    try {
      const {body, elapsed_ms, finished_ms, revision, updated_at} = row;
      const request = base
        ? scope(table().update({body, elapsed_ms, finished_ms, revision, updated_at}))
            .eq('work_key', key).eq('revision', base)
        : table().insert(row);
      const result = await request.select('revision').maybeSingle();
      if (result.error || result.data?.revision !== revision) {
        // A retry after a lost response may already have succeeded.
        const check = await scope(table().select('revision')).eq('work_key', key).maybeSingle();
        if (check.error || !check.data) throw Error('Save failed');
        if (check.data.revision !== revision) {
          if (check.data.revision === base) throw Error('Save failed');
          conflicts.set(key, pending.get(key)?.row || row);
          update(key, 'Another copy changed. Copy this text before reloading. Account save paused.');
          return;
        }
      }
      ok = true;
      if (pending.get(key) === item) {
        pending.delete(key);
        removeBackup(key, revision);
        update(key, '✓ Saved to your account');
      } else {
        const next = pending.get(key);
        if (!next) return;
        next.base = revision;
        delete next.inflight;
        backup(key, next);
      }
    } catch {
      if (!pending.has(key)) return;
      const held = backup(key, pending.get(key));
      update(key, held ? 'Saved on this device only. Retrying…' : 'Save failed. Copy your text now.');
      timers.set(key, setTimeout(() => flush(key), 10000));
    } finally {
      busy.delete(key);
      if (ok && pending.has(key)) flush(key);
    }
  }
  function queue(key, fields, urgent) {
    if (!guard()) return;
    const prev = work.get(key);
    if (prev?.finished_ms) return;
    const row = {student_id:owner, grade, work_key:key, ...fields,
      revision:crypto.randomUUID(), updated_at:new Date().toISOString()};
    const existing = pending.get(key);
    const item = {row, base:existing ? existing.base : prev?.revision || null};
    if (busy.has(key)) item.inflight = busy.get(key);
    work.set(key, row);
    pending.set(key, item);
    backup(key, item);
    update(key, 'Saving…');
    clearTimeout(timers.get(key));
    if (urgent) flush(key);
    else timers.set(key, setTimeout(() => flush(key), 650));
  }
  function flushAll() { for (const key of pending.keys()) flush(key); }
  // Only restore outstanding edits for this student. Never import an unowned browser draft.
  for (const k of Object.keys(localStorage).filter(k => k.startsWith(prefix))) {
    try {
      const item = JSON.parse(localStorage.getItem(k));
      const key = k.slice(prefix.length);
      if (item.row.student_id !== owner || item.row.grade !== grade || item.row.work_key !== key) continue;
      const confirmed = work.get(key)?.revision || null;
      if (confirmed === item.row.revision) { removeBackup(key, confirmed); continue; }
      if (confirmed === item.inflight) item.base = confirmed;
      if (item.base !== confirmed) {
        conflicts.set(key, item.row);
        states.set(key, 'Another copy changed. Open My writing to recover your unsaved text.');
        continue;
      }
      pending.set(key, item);
      work.set(key, item.row);
      states.set(key, 'Saving…');
    } catch {}
  }
  flushAll();
  window.addEventListener('online', flushAll);
  window.addEventListener('pagehide', flushAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushAll(); });
  return {
    owner, prefix, work, conflicts, queue, guard, flushAll,
    discard(key) {
      clearTimeout(timers.get(key));
      const item = pending.get(key);
      if (item) removeBackup(key,item.row.revision);
      pending.delete(key);
      work.delete(key);
    },
    confirmed: key => work.has(key) && !pending.has(key) && !conflicts.has(key),
    status: key => states.get(key) || (work.has(key) ? '✓ Saved to your account' : ''),
  };
}
