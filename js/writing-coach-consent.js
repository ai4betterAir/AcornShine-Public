// Consent belongs to a specific approved family link. Both dashboard views
// reflect the same server response. Signing in never grants permission.
export async function addCoachSettings(client, parentId) {
  const settings = document.getElementById('settingsSection');
  if (!settings || document.getElementById('coach-permission')) return;
  function panel(id, heading, help) {
    const box = document.createElement('article');
    box.id = id;
    box.className = 'panel coach-permissions';
    const title = document.createElement('h2');
    title.textContent = heading;
    const note = document.createElement('p');
    note.textContent = help;
    const policy = document.createElement('a');
    policy.href = 'privacy.html#writing-coach';
    policy.target = '_blank';
    policy.rel = 'noopener';
    policy.textContent = 'Privacy and retention';
    note.append(' ', policy);
    const list = document.createElement('div');
    list.className = 'coach-students';
    list.textContent = 'Checking permission…';
    box.append(title, note, list);
    return box;
  }
  const detail = panel('coach-permission', 'AI Writing Coach',
    'Optional for Years 4–6 English, NAPLAN Year 5, OC enrichment and Selective Full Writing, plus individual sections in Selective Guided Writing. When your child chooses Check my writing, Groq or Cloudflare may process their task and response overseas. Both may receive it if the first service fails. Feedback can include excerpts and may be inaccurate. Removing permission deletes saved coach feedback. Your child can still save and download their writing.');
  settings.prepend(detail);
  const overview = document.getElementById('overviewSection');
  const summary = panel('coach-overview', 'AI Writing Coach',
    'Allow your child to request feedback on Years 4–6 English, NAPLAN Year 5, OC enrichment and Selective Full Writing, plus individual sections in Selective Guided Writing. This is optional. Each response still needs a privacy check.');
  overview?.prepend(summary);
  const panels = overview ? [detail, summary] : [detail];
  const lists = panels.map(box => box.querySelector('.coach-students'));
  let stopped = false;
  function stop() {
    stopped = true;
    panels.forEach(box => box.remove());
  }
  document.addEventListener('dashboard-access-invalidated', stop, {once:true});
  document.addEventListener('parent-access-invalidated', stop, {once:true});
  const isOwner = async () => !stopped && (await client.auth.getSession()).data.session?.user?.id === parentId && !stopped;
  const refreshers = [];
  function filterChildren() {
    const selected = document.getElementById('parentChildScope')?.value || 'all';
    for (const row of summary.querySelectorAll('[data-coach-child]')) {
      row.hidden = selected !== 'all' && row.dataset.coachChild !== selected;
    }
  }
  document.addEventListener('parent-scope-changed', filterChildren);
  function bind(student) {
    const rows = lists.map(list => {
      const row = document.createElement('section');
      row.className = 'coach-child';
      row.dataset.coachChild = student.id;
      const heading = document.createElement('h3');
      heading.textContent = student.full_name;
      const status = document.createElement('p');
      status.setAttribute('role', 'status');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'secondary-button';
      row.append(heading, status, button);
      list.append(row);
      const extend = document.createElement('button');
      extend.type = 'button';
      extend.className = 'primary-button';
      extend.hidden = true;
      extend.textContent = 'Extend permission';
      row.append(extend);
      return {status, button, extend};
    });
    let busy = false;
    async function request(action) {
      if (busy || stopped) return;
      busy = true;
      for (const {status, button, extend} of rows) {
        extend.hidden = true;
        button.disabled = true;
        button.textContent = 'Please wait…';
        status.textContent = action === 'permission' ? 'Checking permission…' : 'Saving…';
      }
      try {
        if (!await isOwner()) return stop();
        const { data, error } = await client.functions.invoke('writing-feedback', {
          body: { action, student: student.id, accepted: action === 'allow', scope: 'guided-v3' },
        });
        if (!await isOwner()) return stop();
        if (error || typeof data?.enabled !== 'boolean') throw Error();
        for (const {status, button, extend} of rows) {
          status.textContent = data.enabled ? 'Permission granted' : 'Permission off';
          if (data.enabled && data.guided !== true) {
            status.textContent = data.expanded ? 'Full Writing only. Extend permission to include Selective Guided Writing.' : 'Year 5, Year 6 and Selective Full Writing only.';
            extend.hidden = false;
            extend.onclick = () => {
              if (window.confirm('Also allow Selective Guided Writing' + (data.expanded ? '' : ', Year 4 English, NAPLAN Year 5 and OC enrichment') + ' for ' + student.full_name + '? When they choose Check, Groq or Cloudflare may process their task and writing overseas. Feedback may include excerpts and be stored for 30 days.')) request('allow');
            };
          }
          status.classList.toggle('allowed', data.enabled);
          button.textContent = data.enabled ? 'Withdraw permission' : 'Give permission';
          button.className = data.enabled ? 'secondary-button' : 'primary-button';
          button.onclick = () => {
            const message = data.enabled
              ? 'Stop AI checks and delete saved coach feedback for ' + student.full_name + '? Their original writing stays saved. This can also prevent recovery of older unsaved attempts.'
              : 'I have parental responsibility for ' + student.full_name + '. I agree that for Years 4–6 English, NAPLAN Year 5, OC enrichment and Selective Full Writing, plus Selective Guided Writing sections, when they choose to request feedback, their task and response may be sent to Groq and Cloudflare for AI feedback, including overseas. Feedback may include excerpts, be inaccurate and be stored for up to 30 days. Give permission?';
            if (window.confirm(message)) request(data.enabled ? 'withdraw' : 'allow');
          };
        }
      } catch {
        for (const {status, button, extend} of rows) {
          status.textContent = 'Permission not confirmed. Check your connection and verified email.';
          button.textContent = 'Retry';
          button.onclick = () => request('permission');
        }
      } finally {
        busy = false;
        rows.forEach(({button}) => {button.disabled = false;});
      }
    }
    refreshers.push(() => request('permission'));
  }
  async function load() {
    try {
      lists.forEach(list => {list.textContent = 'Checking family connections…';});
      if (!await isOwner()) return stop();
      const links = await client.from('guardian_links').select('student_id')
        .eq('parent_id', parentId).eq('status', 'approved');
      if (links.error || !Array.isArray(links.data)) throw Error();
      const ids = new Set(links.data.map(row => row.student_id));
      const profiles = ids.size ? await client.from('profiles').select('id,full_name')
        .in('id', [...ids]).eq('role', 'student').eq('status', 'active') : {data:[]};
      if (profiles.error || !Array.isArray(profiles.data)) throw Error();
      if (!await isOwner()) return stop();
      const students = profiles.data.filter(student => ids.has(student.id));
      lists.forEach(list => {list.textContent = students.length ? '' : 'Link a child and have the connection approved first.';});
      summary.hidden = !students.length;
      students.forEach(bind);
      filterChildren();
      await Promise.all(refreshers.map(refresh => refresh()));
    } catch {
      for (const list of lists) {
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'secondary-button';
        retry.textContent = 'Retry';
        retry.onclick = load;
        list.replaceChildren('Could not load family connections. ', retry);
      }
    }
  }
  await load();
}
