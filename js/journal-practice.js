// One identity per generated set. Going back, correcting an answer or
// reopening the results screen must not start a second attempt.
const sessions = new WeakMap();
function account() {
  try {
    const ref = new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0];
    return JSON.parse(localStorage.getItem('sb-' + ref + '-auth-token'))?.user?.id;
  } catch { return null; }
}

export async function record(set, year, subject, topic, finished) {
  let run = sessions.get(set);
  if (!run) {
    run = {owner: account(), id: crypto.randomUUID(), state: 0};
    sessions.set(set, run);
  }
  const state = finished ? 2 : 1;
  if (run.state >= state || !run.owner || run.owner !== account()) return;
  run.state = state;
  try {
    const {supabase} = await import('./supabase-client.js?v=20260927');
    if (run.owner !== account()) return;
    const {error} = await supabase.rpc('journal_lesson', {
      owner_id: run.owner, level_id: String(year), area: subject, skill: topic,
      attempt_id: run.id, done: finished
    });
    if (error) throw error;
  } catch {
    if (run.state === state) run.state = 0;
    // A failed connection must never interrupt the lesson.
  }
}
