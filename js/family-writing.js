// Private, explicit deliveries. Never reuse the class-wide writing submission.
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('../css/family-writing.css?v=2', import.meta.url);
document.head.append(css);

const byId = id => document.getElementById(id);
function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function button(label, action, style) {
  const b = node('button', label, style);
  b.type = 'button';
  b.onclick = action;
  return b;
}
function dashboardLink(text, section) {
  const a = node('a', text);
  a.href = 'dashboard.html' + (section ? '?section=' + section : '');
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}
async function request(client, actor, name, params = {}) {
  const {data, error} = await client.rpc(name, {p_actor:actor, ...params});
  if (error) throw error;
  return data;
}

function modal(title) {
  const dialog = node('dialog', '', 'family-dialog');
  const heading = node('h2', title);
  heading.id = 'family-heading';
  dialog.setAttribute('aria-labelledby', heading.id);
  const content = node('div');
  const status = node('p');
  status.setAttribute('role', 'status');
  const footer = node('div', '', 'family-line');
  const close = button('Close', () => dialog.close());
  footer.append(close);
  dialog.append(heading, content, status, footer);
  document.body.append(dialog);
  dialog.onclose = () => dialog.remove();
  dialog.oncancel = event => { if (close.disabled) event.preventDefault(); };
  dialog.showModal();
  return {dialog, content, status, footer, close};
}

async function compose(piece, store) {
  if (store && !store.guard()) return;
  const {dialog, content, status, footer, close} = modal('Send to parent or guardian');
  if (!piece.body.trim()) {
    status.textContent = 'Write something first, then come back to send a copy.';
    return;
  }
  if ([...piece.body].length > 60000) {
    status.textContent = 'Please shorten your writing to 60,000 characters or fewer before sending.';
    return;
  }
  content.append(node('strong', piece.title), node('p', piece.course, 'family-meta'),
    node('div', piece.body, 'family-text family-preview'));
  status.textContent = 'Checking your family links…';
  try {
    const {supabase} = await import('./supabase-client.js?v=20260927');
    const {data, error} = await supabase.auth.getUser();
    const actor = data?.user?.id;
    if (!actor) {
      if (error && error.name !== 'AuthSessionMissingError' && error.status !== 401) throw error;
      status.textContent = 'Save your draft and sign in as a student to send a copy.';
      return;
    }
    const family = await request(supabase, actor, 'writing_guardians');
    if (!dialog.open || (store && !store.guard())) return;
    if (!family.length) {
      status.textContent = 'You need an approved parent or guardian linked to your student account.';
      footer.append(dashboardLink('Check family links', 'people'));
      return;
    }
    const choices = node('fieldset');
    choices.append(node('legend', 'Who should receive this copy?'));
    const selected = new Map();
    const send = button('Send copy', async () => {
      if (!selected.size || send.disabled || (store && !store.guard())) return;
      send.disabled = close.disabled = choices.disabled = true;
      status.textContent = 'Sending…';
      try {
        const count = await request(supabase, actor, 'send_family_writing', {
          p_parents:[...selected.keys()], p_title:piece.title, p_course:piece.course, p_body:piece.body
        });
        const names = [...selected.values()].join(', ');
        status.textContent = (count ? 'Copy available on the dashboard for ' : 'This copy was already sent to ') + names + '.';
        content.replaceChildren();
        send.remove();
        footer.append(dashboardLink('View sent writing'));
        close.textContent = 'Done';
      } catch (err) {
        choices.disabled = send.disabled = false;
        status.textContent = err.message?.includes('refresh family links')
          ? 'A family link changed. Close this window and choose again.'
          : err.message?.includes('wait before sending') ? 'Please wait a few minutes before sending more copies.'
          : 'Could not confirm delivery. Check your sent writing or try again.';
      } finally {
        close.disabled = false;
        close.focus();
      }
    }, 'family-primary');
    send.disabled = true;
    const displayName = person => person.parent_name?.trim() || 'Parent or guardian';
    for (const person of family) {
      const {parent_id} = person;
      const label = node('label');
      const input = node('input');
      input.type = 'checkbox';
      const sameName = family.filter(p => displayName(p).toLowerCase() === displayName(person).toLowerCase());
      const name = displayName(person) + (sameName.length > 1 ? ' · Reference ending ' + parent_id.slice(-6) : '');
      input.onchange = () => {
        if (input.checked) selected.set(parent_id, name);
        else selected.delete(parent_id);
        send.disabled = !selected.size;
      };
      label.append(input, node('span', name));
      choices.append(label);
    }
    content.append(choices, node('p', 'Only the people you select will get this copy in their dashboards. Later edits and AI feedback are not included.', 'family-meta'));
    footer.append(send);
    status.textContent = '';
    close.textContent = 'Cancel';
  } catch {
    status.textContent = 'Could not check family links. Check your connection and try again.';
    footer.append(button('Retry', () => { dialog.remove(); compose(piece, store); }));
  }
}

export function familyButton(current, store) {
  return button('Send to parent or guardian', () => compose(current(), store), 'family-send');
}
export function addFamilyButtons(name, store) {
  byId('saveWriting').after(familyButton(() => ({
    title:byId('writingTitle').textContent, course:name + ' · Casual Writing', body:byId('writingBox').value
  }), store));
  const full = familyButton(() => ({
    title:byId('sw-title').textContent, course:name + ' · Full Writing', body:byId('sw-answer').value
  }), store);
  const another = byId('sw-another');
  const sync = () => { full.hidden = another.hidden; };
  sync();
  new MutationObserver(sync).observe(another, {attributes:true,attributeFilter:['hidden']});
  another.before(full);
}

export function addFamilyInbox(client, actor, role) {
  const student = role === 'student';
  const panel = node('article', '', 'panel');
  panel.id = 'familyWriting';
  const header = node('div', '', 'family-line');
  const heading = node('h2', student ? 'Sent to family' : 'Writing from your children');
  const list = node('div');
  list.setAttribute('aria-live', 'polite');
  const pages = node('div', '', 'family-line');
  header.append(heading, button('Refresh', () => load()));
  panel.append(header, list, pages);
  byId('workSnapshot').after(panel);
  let version = 0, viewer;
  const date = time => new Date(time).toLocaleString('en-AU', {dateStyle:'medium',timeStyle:'short'});
  function updateBadge(badge, time) {
    badge.hidden = !time;
    badge.textContent = time ? (student ? 'Feedback received' : 'Feedback sent') + ' · ' + date(time) : '';
  }

  async function read(row, offset, badge) {
    const {dialog, content, footer, status, close} = modal(row.title);
    viewer = dialog;
    status.textContent = 'Opening writing…';
    try {
      const copy = await request(client, actor, 'open_family_writing', {p_copy:row.id});
      if (!dialog.open) return;
      if (!copy) {
        status.textContent = 'This copy is no longer available. Refresh the list.';
        return;
      }
      status.textContent = '';
      const author = node('p', row.person + ' · ' + row.course, 'family-meta');
      const writing = node('div', copy.body, 'family-text');
      const reply = node('section', '', 'family-reply');
      function showFeedback() {
        updateBadge(badge, copy.feedback_at);
        reply.hidden = !copy.feedback;
        if (!copy.feedback) return;
        reply.replaceChildren(
          node('h3', student ? 'Feedback from ' + row.person : 'Your feedback'),
          node('p', date(copy.feedback_at), 'family-meta'),
          node('p', copy.feedback, 'family-comment')
        );
      }
      showFeedback();
      if (student) {
        content.append(author, reply, node('h3', 'Your writing'), writing);
        const withdraw = button('Withdraw copy', async () => {
          if (!confirm('Remove this copy and its feedback from both dashboards? ' + row.person + ' may already have saved it.')) return;
          close.disabled = withdraw.disabled = true;
          try {
            await request(client, actor, 'withdraw_family_writing', {p_copy:row.id});
            if (dialog.open) load(offset);
          } catch {
            status.textContent = 'Could not confirm removal. Refresh and try again.';
            close.disabled = withdraw.disabled = false;
          }
        });
        footer.append(withdraw);
        return;
      }

      writing.classList.add('family-essay');
      writing.tabIndex = 0;
      const editor = node('div', '', 'family-editor');
      const label = node('label', 'Feedback for ' + row.person);
      const helper = node('p', 'What worked well? Suggest one thing to try next.', 'family-meta');
      const field = node('textarea');
      label.htmlFor = field.id = 'familyFeedback';
      field.rows = 4;
      field.maxLength = 2000;
      field.placeholder = 'I liked the way you…';
      field.setAttribute('aria-describedby', 'feedbackHint');
      helper.id = 'feedbackHint';
      const info = node('div', '', 'family-meta');
      const count = node('span');
      info.append(node('span', 'Only you and ' + row.person + ' can see this feedback.'), count);
      editor.append(label, helper, field, info);
      content.append(author, writing, reply, editor);
      const edit = button('Edit feedback', () => {
        status.textContent = '';
        setEditing(true);
        field.focus();
      });
      function sync() {
        count.textContent = field.value.length + ' / 2000';
        send.disabled = !field.value.trim() || field.value.trim() === copy.feedback;
      }
      function setEditing(editing) {
        editor.hidden = send.hidden = !editing;
        edit.hidden = editing;
        reply.hidden = editing || !copy.feedback;
        field.value = copy.feedback || '';
        send.textContent = copy.feedback ? 'Send updated feedback' : 'Send feedback';
        sync();
      }
      const send = button('Send feedback', async () => {
        if (send.disabled) return;
        const feedback = field.value.trim();
        send.disabled = close.disabled = field.disabled = true;
        status.textContent = 'Sending feedback…';
        try {
          const time = await request(client, actor, 'send_family_feedback', {
            p_copy:row.id, p_feedback:feedback, p_previous:copy.feedback_at || null
          });
          if (!dialog.open) return;
          if (!time) throw Error('Missing confirmation');
          copy.feedback = feedback;
          copy.feedback_at = time;
          showFeedback();
          setEditing(false);
          status.textContent = 'Feedback sent to ' + row.person + '’s dashboard.';
        } catch (error) {
          status.textContent = error.message === 'Feedback changed'
            ? 'Feedback changed on another device. Copy your text and reopen this writing before editing.'
            : error.message === 'Writing unavailable'
              ? 'This writing is no longer shared with you. Your message was not sent.'
              : 'Could not confirm delivery. Your text is still here. Try sending again.';
        } finally {
          close.disabled = field.disabled = false;
          sync();
          if (dialog.open) status.scrollIntoView({block:'nearest'});
        }
      }, 'family-primary');
      field.oninput = sync;
      footer.append(edit, send);
      setEditing(!copy.feedback);
    } catch { status.textContent = 'Could not open the writing. Please try again.'; }
  }

  async function load(offset = 0) {
    viewer?.close();
    if (!panel.isConnected) return;
    const current = ++version;
    const child = !student && byId('parentChildScope')?.value;
    list.textContent = 'Loading writing…';
    pages.replaceChildren();
    try {
      const rows = await request(client, actor, 'family_writing_inbox', {
        p_child:child && child !== 'all' ? child : null, p_offset:offset
      });
      if (current !== version) return;
      list.replaceChildren();
      if (!rows.length) list.textContent = offset ? 'No older copies.' : student
        ? 'Choose “Send to parent or guardian” on a writing page to share a copy.'
        : 'Writing your children send to you will appear here.';
      for (const row of rows) {
        const line = node('div', '', 'family-line family-row');
        const details = node('div');
        const when = date(row.sent_at);
        const badge = node('span', '', 'family-badge');
        updateBadge(badge, row.feedback_at);
        details.append(node('strong', row.title), node('p', row.person + ' · ' + row.course + ' · ' + when, 'family-meta'));
        details.append(badge);
        const open = button('Open', () => read(row, offset, badge));
        open.setAttribute('aria-label', 'Open ' + row.title + ' · ' + row.person);
        line.append(details, open);
        list.append(line);
      }
      if (offset) pages.append(button('Newer', () => load(offset - 6)));
      if (rows.length === 6) pages.append(button('Older', () => load(offset + 6)));
    } catch {
      if (current === version) list.textContent = 'Could not load writing. Select Refresh to try again.';
    }
  }
  document.addEventListener('parent-scope-changed', () => load());
  document.addEventListener('dashboard-access-invalidated', () => {
    version++;
    viewer?.close();
    panel.remove();
  }, {once:true});
  load();
}
