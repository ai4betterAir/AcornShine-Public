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
    run = {owner: account(), id: crypto.randomUUID(), state: false};
    sessions.set(set, run);
  }
  if (!finished) return;
  if (run.state || !run.owner || run.owner !== account()) return;
  run.state = true;
  try {
    const {supabase} = await import('./supabase-client.js?v=20260927');
    if (run.owner !== account()) return;
    if (await countsOnly(supabase)) {
      await finish(supabase, run.owner, year, subject, topic, 'practice', run.id);
      return;
    }
    const {error} = await supabase.rpc('journal_lesson', {
      owner_id: run.owner, level_id: String(year), area: subject, skill: topic,
      attempt_id: run.id, done: finished
    });
    if (error) throw error;
  } catch {
    run.state = false;
    // A failed connection must never interrupt the lesson.
  }
}

export async function countsOnly(client) {
  const {data,error}=await client.rpc('journal_counts_only');
  return !error && data===true;
}

// Send only the topic and a stable completion reference. No answer payload.
export async function finish(client, owner, level, area, skill, category, run) {
  const {error}=await client.rpc('finish_journal_set',{
    owner_id:owner, level_id:String(level), area, skill, category, run_id:run
  });
  if(error)throw error;
}

export function finishExam(client, owner, course, activity, topic, mock, run) {
  const area=activity.startsWith('thinking')?'thinking':activity==='reading'?'english':
    ['words','writing-words'].includes(activity)?'writing':activity==='full'?'combined':'maths';
  const advanced=/^advanced[.]v1[.]([56])[MT][.]/.exec(topic);
  const full=activity==='full'||topic.startsWith('full-reading.')||/(^|:)mixed([.]|$)/.test(topic);
  return finish(client,owner,advanced?.[1]||course,area,topic,mock?(full?'full':'test'):'practice',run);
}
