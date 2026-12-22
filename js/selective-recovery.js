// Older Full Writing timers kept a single response in the signed-in tab.
// Do not look at the unscoped guest key or silently overwrite a newer account copy.
import {supabase} from './supabase-client.js?v=20260927';

async function fingerprint(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
}

export async function offerRecovery(course, storageKey, params, ready) {
  const {store, tasks} = course;
  const owner = (await supabase.auth.getSession()).data.session?.user.id;
  if (!owner || !store.guard()) return;
  const key = storageKey + ':' + owner;
  const requested = params.get('recover');
  const duration = course.minutes * 60000;
  const add = (parent, tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  };
  const note = document.createElement('section');
  note.setAttribute('aria-label', 'Recover Selective writing');
  note.style.cssText = 'margin:12px 0;padding:16px;background:#eef8f4;border-radius:14px;overflow-wrap:anywhere';
  const show = () => ready.closest('.sw-paper').prepend(note);
  const save = (id, activity, body, deadline, finished) => {
    const workKey = 'full-' + id;
    if (!store.guard() || store.work.has(workKey)) return;
    store.queue(workKey, {activity, topic:tasks[activity].title, body,
      elapsed_ms:Math.max(0, duration + (finished || Date.now()) - deadline),
      deadline_ms:deadline, finished_ms:finished}, true);
    return store.work.get(workKey);
  };

  let old;
  try { old = JSON.parse(sessionStorage.getItem(key)); } catch {}
  const activity = tasks.findIndex(t => t.title === old?.title);
  if (activity >= 0 && typeof old.text === 'string' && old.text.trim() &&
      Number.isSafeInteger(old.deadline) && old.deadline > 0 &&
      Number.isSafeInteger(old.finished) && old.finished >= 0 && old.finished <= old.deadline) {
    const id = old.recoveryId || (old.finished && old.coachId) || crypto.randomUUID();
    const workKey = 'full-' + id;
    const finished = old.finished || (old.deadline <= Date.now() ? old.deadline : null);
    if (!store.work.has(workKey)) {
      try { sessionStorage.setItem(key, JSON.stringify({...old, recoveryId:id})); } catch {}
      const row = save(id, activity, old.text, old.deadline, finished);
      if (row && !params.has('piece') && (!requested || requested === old.coachId) &&
          !new URLSearchParams(location.search).has('piece') && location.hash === '#full') course.review(row);
    }
    // Preserve the old tab copy until its exact text has reached the account.
    function clearAfterSave() {
      if (store.work.get(workKey)?.body !== old.text || !store.confirmed(workKey)) return;
      try { sessionStorage.removeItem(key); } catch {}
      window.removeEventListener('writing-sync', clearAfterSave);
    }
    window.addEventListener('writing-sync', clearAfterSave);
    clearAfterSave();
  }
  if (!requested || !store.guard()) return;
  const existing = store.work.get('full-' + requested);
  if (existing) {
    course.review(existing);
    return;
  }
  show();
  const msg = add(note, 'p', 'Looking up your saved task…');
  msg.setAttribute('role', 'status');
  const {data, error} = await supabase.rpc('my_selective_attempts', {copy_id:requested});
  if (!store.guard()) return;
  const record = data?.[0];
  if (error || !record?.can_restore) {
    msg.textContent = 'No completed response to match. Check the original signed-in tab for your writing.';
    return;
  }
  const prompts = await Promise.all(tasks.map(t => fingerprint(JSON.stringify([t.title,t.form,t.situation,t.task]))));
  const index = prompts.indexOf(record.prompt);
  if (index < 0) {
    msg.textContent = 'The original topic is unavailable. Keep your downloaded copy.';
    return;
  }
  msg.textContent = 'Restore “' + tasks[index].title + '” from the original tab or paste your exact response below. You can also paste the whole downloaded text file. This does not send it to AI.';
  const field = add(note, 'textarea', '');
  field.setAttribute('aria-label', 'Original Selective response');
  field.rows = 6;
  field.style.cssText = 'display:block;width:100%;margin:12px 0';
  const button = add(note, 'button', 'Restore to My writing');
  button.type = 'button';
  const status = add(note, 'p', '');
  status.setAttribute('role', 'status');
  button.onclick = async () => {
    if (!store.guard()) return;
    button.disabled = true;
    try {
      const raw = field.value;
      const body = raw.startsWith('Acorn & Shine · Selective Writing\n')
        ? raw.replace(/^[\s\S]*?\nTime used \d+:\d+\n\n/, '') : raw;
      const check = await supabase.rpc('my_selective_attempts', {
        copy_id:requested, copy_digest:await fingerprint(body.trim())
      });
      if (check.error) throw check.error;
      if (!check.data?.[0]?.matches_copy) {
        status.textContent = 'This copy does not match the finished response. Check the original wording and line breaks.';
        return;
      }
      const finished = Date.parse(record.finished);
      const row = save(requested, index, body, Math.max(finished, Date.parse(record.started) + duration), finished);
      if (!row) throw Error('Cannot restore');
      note.remove();
      course.review(row);
    } catch {
      status.textContent = 'Could not restore your writing. Keep your copy and try again.';
    } finally { button.disabled = false; }
  };
}
