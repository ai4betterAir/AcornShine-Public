// Use absolute timestamps for comparisons and the viewer's time zone for display.
const stamp = new Intl.DateTimeFormat('en-AU', {
  year:'numeric', month:'short', day:'numeric', hour:'numeric', minute:'2-digit', timeZoneName:'short'
});
export const deadlineTime = value => stamp.format(new Date(value));

export function homeworkTiming(row, now=Date.now()) {
  const due=Date.parse(row.due_at);
  if (!Number.isFinite(due)) return {text:'No due date',closed:false};
  const date='Due '+deadlineTime(due);
  const submitted=Date.parse(row.submitted_at);
  if (Number.isFinite(submitted)) {
    const label=submitted>due ? 'Submitted late' : 'Submitted on time';
    return {text:label+' · '+deadlineTime(submitted)+' · '+date,closed:false};
  }
  const past=now>due;
  const rule=row.allow_late ? 'Late submissions allowed' : 'No late submissions';
  const state=past ? (row.allow_late?'Overdue · ':'Closed · ') : '';
  return {text:state+date+' · '+rule,closed:past&&!row.allow_late};
}

// Recheck the clock on wake-up. A browser may throttle a background tab
// or clamp a long delay. The database still makes the submission decision.
export function watchDeadlines(rows, update) {
  let timer, stopped=false;
  const pending=rows.filter(r=>!r.submitted_at);
  const times=[...new Set(pending.flatMap(r=>[Date.parse(r.opens_at),Date.parse(r.due_at)+1]))]
    .filter(Number.isFinite).sort((a,b)=>a-b);
  let last=Date.now();
  function check(){
    if(stopped)return;
    clearTimeout(timer);
    const now=Date.now();
    const changed=times.some(t=>(last<t)!==(now<t));
    last=now;
    if(changed)update();
    const next=times.find(t=>t>now);
    if(next && !stopped)timer=setTimeout(check,Math.min(next-now,2147483647));
  }
  check();
  document.addEventListener('visibilitychange',check);
  window.addEventListener('pageshow',check);
  return ()=>{
    stopped=true;
    clearTimeout(timer);
    document.removeEventListener('visibilitychange',check);
    window.removeEventListener('pageshow',check);
  };
}
