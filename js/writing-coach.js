import {addAnnotations,annotationLines} from './coach-annotations.js?v=ink1';
import {privacyIssue, describeIssue} from './writing-privacy.js?v=1';
// A finished attempt owns its panel. Never cache feedback in shared browser storage.
const pending = new WeakMap();
const TOPIC_NAMES = {
  openings: 'Narrative openings',
  character: 'Character',
  setting: 'Setting',
  dialogue: 'Dialogue',
  paragraphs: 'Paragraphing',
  persuasion: 'Persuasive writing',
  vocabulary: 'Vocabulary',
  editing: 'Editing',
};
const el = (tag, attrs = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...kids.filter(Boolean));
  return node;
};
const hash = async (s) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('');
const login = 'Sign in as a student before starting Full Writing.';
async function invoke(client, body, owner) {
  const {
    data: { session },
  } = await client.auth.getSession();
  if (!session || session.user.id !== owner) throw Error(login);
  const { error, data } = await client.functions.invoke('writing-feedback', { body });
  if (error) {
    let message, code;
    try {
      const result = await error.context.json();
      message = result.error;
      code = result.code;
    } catch {}
    throw Object.assign(Error(message || 'Could not reach the coach. Please try again later.'), { code });
  }
  if (!data) throw Error('No result was returned. Please try again.');
  return data;
}
export async function mount({ course, topic, piece, host, isCurrent, remember, savePrivateCopy, retryTopic }) {
  const task = [topic.title, topic.form, topic.situation, topic.task].map((s) => String(s ?? ''));
  const common = { course, task, mode: 'full' };
  const selective = course === 'selective' && !piece.key;
  // Saved Selective and English responses use the same immutable workspace check.
  // Keep the older tab-only protocol for clients without a workspace.
  if (course === 'selective' && piece.key) common.workspace = true;
  function prepare() {
    if (!pending.has(piece))
      pending.set(
        piece,
        (async () => {
          const { supabase } = await import('./supabase-client.js?v=20260927');
          const owner = (await supabase?.auth.getSession())?.data.session?.user.id;
          if (!owner || (!selective && !piece.key)) throw Error(login);
          let id = selective ? piece.coachId : piece.key.slice(5);
          let saved;
          if (!selective)
            saved = (await invoke(supabase, { ...common, id, action: 'ready' }, owner)).feedback;
          if (selective && !id) {
            if (!canStart)
              throw Error('Start a new Full Writing task after signing in and getting parent permission.');
            ({ id } = await invoke(supabase, { ...common, action: 'start' }, owner));
            piece.coachId = id;
            remember();
          }
          return { supabase, owner, id, saved };
        })().then(
          (value) => value,
          (e) => ({ error: e.message || 'The coach is temporarily unavailable.', code:e.code }),
        ),
      );
    return pending.get(piece);
  }
  const canStart = !piece.finished;
  if (canStart) {
    prepare();
    return;
  }
  loadStyle();
  const panel = el('section', { class: 'wf-panel', id: 'writing-coach', 'aria-labelledby': 'wf-title' });
  const status = el('p', { class: 'wf-status', role: 'status', text: 'Preparing your writing check…' });
  const confirm = el('input', { type: 'checkbox' });
  const checkBtn = el('button', { type: 'button', class: 'primary', text: 'Check my writing', disabled: '' });
  const controls = el(
    'div',
    { class: 'wf-controls' },
    el('p', {
      text: 'One marked check per student every 24 hours, shared with Guided Writing. Off-topic responses and failed checks do not count. Use 30–1,500 words and up to 12,000 characters for a practice mark out of 25 and a three-step plan. Only check writing without real names, addresses, school names or private details.',
    }),
    el(
      'p',
      {},
      'Checking sends your task and writing to Groq or Cloudflare for marking and a second review. Both may receive it if the first service fails. ',
      el('a', {
        href: 'privacy.html#writing-coach',
        target: '_blank',
        rel: 'noopener',
        text: 'How it works',
      }),
    ),
    el('label', {}, confirm, ' I checked that my writing has no private details.'),
    checkBtn,
  );
  controls.hidden = true;
  const output = el('div', { class: 'wf-output' });
  panel.append(el('h2', { id: 'wf-title', text: 'AI Writing Coach' }), controls, status, output);
  // Place the action directly after the completion notice, before the long response.
  const result = host.querySelector('#sw-result');
  if (result) result.after(panel);
  else host.append(panel);
  const reopen = !!piece.coachId;
  const { supabase, owner, id, error, saved, code } = await prepare();
  if (!isCurrent()) return;
  pending.delete(piece);
  if (error) {
    controls.hidden = true;
    status.textContent = code === 'consent' || error.includes('enable AI Writing Coach')
      ? 'Ask your linked parent or guardian to sign in to their own dashboard and choose AI Writing Coach → Give permission or Extend permission. Then select Check permission again here. You can keep this response.'
      : error;
    if ((!selective || piece.coachId) && error !== login) {
      const retry = el('button', { type: 'button', text: 'Check permission again' });
      retry.onclick = () => {
        if (!isCurrent()) return;
        pending.delete(piece);
        panel.remove();
        mount({ course, topic, piece, host, isCurrent, remember, savePrivateCopy, retryTopic });
      };
      status.append(' ', retry);
    }
    if (error === login)
      status.append(
        ' ',
        el('a', {
          href:
            'sign-in.html?next=' +
            encodeURIComponent(location.pathname.split('/').pop() + location.search + '#full'),
          text: 'Sign in',
        }),
      );
    return;
  }
  const subscription = supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || (session && session.user.id !== owner)) panel.remove();
  }).data.subscription;
  const observer = new MutationObserver(() => {
    if (!panel.isConnected) {
      subscription.unsubscribe();
      observer.disconnect();
    }
  });
  observer.observe(host, { childList: true });
  const request = { ...common, id };
  const text = piece.text.trim();
  let locked = !selective;
  let previous = saved;
  async function lock() {
    if (!locked) {
      const result = await invoke(
        supabase,
        { ...request, action: 'finish', reopen, answer: await hash(text) },
        owner,
      );
      if (!result.finished) throw Error('Could not verify this response.');
      previous = result.feedback;
      locked = true;
    }
  }
  try {
    await lock();
    status.textContent = '';
  } catch (e) {
    status.textContent = e.message;
    if (['attempt', 'consent', 'student', 'login'].includes(e.code)) return;
  }
  if (!isCurrent() || !panel.isConnected) return;
  if (previous) {
    show(previous);
    return;
  }
  function offerCopy(issue) {
    controls.hidden = true;
    status.textContent = 'Your writing has not been sent to AI. ' + (issue ? describeIssue(issue) : 'Check your writing for private details.');
    if (!savePrivateCopy) {
      status.append(' Download your work and start a new signed-in response without those details.');
      return;
    }
    const editor = el('textarea', {rows:'9', spellcheck:'false', autocorrect:'off',
      'aria-label':'Copy for AI Writing Coach', autocomplete:'off'});
    editor.value = text;
    const message = el('p', {role:'status'});
    const locate = el('button', {type:'button',text:'Show where to edit'});
    const save = el('button', {type:'button',class:'primary',text:'Save edited copy'});
    const validateCopy = () => {
      const problem = privacyIssue(editor.value);
      const count = editor.value.match(/[\p{L}\p{N}]+(?:['’‑-][\p{L}\p{N}]+)*/gu)?.length || 0;
      const size = count < 30 || count > 1500 || editor.value.trim().length > 12000;
      locate.hidden = !problem;
      save.disabled = !!problem || size || editor.value.trim() === text;
      message.textContent = problem ? describeIssue(problem)
        : size ? 'One marked check per student every 24 hours, shared with Guided Writing. Off-topic responses and failed checks do not count. Use 30–1,500 words and no more than 12,000 characters.'
        : 'Check for real names, addresses and school names yourself too. The automatic check can miss them.';
      return problem;
    };
    locate.onclick = () => {
      const problem = validateCopy();
      if (!problem) return;
      editor.focus();
      editor.setSelectionRange(problem.start, problem.end);
    };
    editor.oninput = validateCopy;
    validateCopy();
    save.onclick = () => {
      validateCopy();
      if (save.disabled || !isCurrent() || !panel.isConnected) return;
      save.disabled = true;
      if (!savePrivateCopy(editor.value.trim())) {
        message.textContent = 'Could not save this copy. Keep the tab open and check your connection.';
        save.disabled = false;
      }
    };
    output.replaceChildren(el('section', {class:'wf-copy'},
      el('h3',{text:'Edit a private copy'}),
      el('p',{text:'Your original stays unchanged. Edit this copy and save it to My writing. Nothing goes to AI until you review the new copy and choose Check my writing.'}),
      editor, message, locate, save));
  }
  const issue = privacyIssue(text);
  if (issue) return offerCopy(issue);
  controls.hidden = false;
  status.textContent = 'Parent permission confirmed. Check this response for private details before sharing.';

  confirm.onchange = () => {
    checkBtn.disabled = !confirm.checked;
  };
  checkBtn.onclick = async () => {
    if (!confirm.checked || !isCurrent() || !panel.isConnected) return;
    confirm.disabled = checkBtn.disabled = true;
    status.textContent = 'Checking your writing. You can still download your response.';
    try {
      await lock();
      if (previous) {
        if (isCurrent() && panel.isConnected) show(previous);
        return;
      }
      const data = await invoke(supabase, { ...request, action: 'check', confirmed: true, text }, owner);
      if (
        !isCurrent() ||
        !panel.isConnected ||
        (await supabase.auth.getSession()).data.session?.user.id !== owner
      )
        return;
      if (!data.feedback) throw Error('No assessment was saved. Please try again.');
      show(data.feedback);
      output.querySelector('h2').focus();
    } catch (e) {
      status.textContent = e.message;
      if (e.code === 'personal') return offerCopy(privacyIssue(text));
      if (e.code === 'consent') {
        controls.hidden = true;
        status.textContent = 'Parent permission is off. Ask your parent to give permission on their dashboard.';
        const retry = el('button', { type:'button', text:'Check permission again' });
        retry.onclick = () => {
          if (!isCurrent()) return;
          pending.delete(piece);
          panel.remove();
          mount({ course, topic, piece, host, isCurrent, remember, savePrivateCopy, retryTopic });
        };
        status.append(' ', retry);
      }
      if (['student', 'login'].includes(e.code)) controls.hidden = true;
      confirm.disabled = checkBtn.disabled = false;
    }
  };
  function show(f) {
    controls.hidden = true;
    status.textContent = '';
    renderFeedback(output, f, course, { title: task[0], form: task[1], text });
    if (f.outcome === 'off_topic' && retryTopic) {
      const retry = el('button', { type:'button', class:'primary', text:'Try this task again' });
      retry.onclick = () => {
        if (isCurrent() && panel.isConnected) retryTopic();
      };
      output.querySelector('.sw-actions').prepend(retry);
    }
    output.prepend(
      el('p', {
        text: 'Saved to your student dashboard for up to 30 days. Select Saved writing feedback to reopen it.',
      }),
    );
  }
}

function loadStyle() {
  if (!document.getElementById('wf-style'))
    document.head.append(
      el('link', { id: 'wf-style', rel: 'stylesheet', href: 'css/writing-feedback.css?v=ink1' }),
    );
}

export function renderFeedback(output, f, course, t) {
  const download = el('button', { type: 'button', text: 'Download feedback' });
  download.onclick = () => downloadFeedback(f);
  const offTopic = f.outcome === 'off_topic';
  const fitTitle = f.outcome === 'partial' ? 'Partly answered the task' : 'On topic';
  const note = 'Your response is saved. This did not use a daily mark. Start a new attempt for the same task when you are ready.';
  if (offTopic) {
    output.replaceChildren(
      el('h2', { class:'wf-off-topic', tabindex:'-1', text:'Off topic — no mark' }),
      el('p', { text:f.summary }),
      el('h3', { text:'Try this next' }),
      el('p', { text:f.next_step }),
      el('p', { class:'sw-note', text:note }),
      el('div', { class:'sw-actions' }, download)
    );
    return;
  }
  const score = el(
    'div',
    { class: 'wf-score' },
    el(
      'p',
      { class: 'wf-mark', id: 'wf-mark', tabindex: '-1' },
      el('strong', { text: String(f.mark) }),
      el('span', { text: ` / ${f.out_of}` }),
    ),
    el('p', { class: `wf-band wf-band-${String(f.band).toLowerCase()}`, text: f.band }),

  );

  const criteria = el(
    'ul',
    { class: 'wf-criteria' },
    ...f.criteria.map((c) =>
      el(
        'li',
        {},
        el(
          'div',
          { class: 'wf-crit-head' },
          el('strong', { text: c.name }),
          el('span', { text: `${c.score} / ${c.out_of}` }),
        ),
        el(
          'div',
          { class: 'wf-meter', role: 'img', 'aria-label': `${c.score} out of ${c.out_of}` },
          el('span', { style: `width:${(c.score / c.out_of) * 100}%` }),
        ),
        el('p', { text: c.comment }),
          c.evidence ? el('p',{class:'wa-evidence',text:'“'+c.evidence+'”'}):null,
      ),
    ),
  );

  const strengths = el('ul', { class: 'wf-strengths' }, ...f.strengths.map((s) => el('li', { text: s })));

  const annotations=el('div',{class:'wa-wrap'});
  addAnnotations(annotations,f,t.text || '',f.summary);

  const plan = el(
    'ol',
    { class: 'wf-plan' },
    ...f.improvement_plan.map((p) => {
      const lesson =
        course === 'selective'
          ? el('a', {
              href: `selective-writing.html?topic=${encodeURIComponent(p.topic)}&view=learn`,
              text: `Lesson: ${TOPIC_NAMES[p.topic] || p.topic} →`,
            })
          : el('span', { class: 'wf-topic', text: `Topic: ${TOPIC_NAMES[p.topic] || p.topic}` });
      return el(
        'li',
        {},
        el('strong', { text: p.focus }),
        el('p', { text: p.why }),
        el('p', {}, el('em', { text: 'Practice: ' }), p.practice),
        lesson,
      );
    }),
  );

  output.replaceChildren(
    el('h2', { text: 'Your feedback',tabindex:'-1' }),
    annotations,
    ...(f.task_reason ? [
      el('h3', {text:fitTitle}), el('p', {text:f.task_reason}), el('p', {text:f.next_step}),
    ] : []),
    score,
    el('h3', { text: 'Your marks' }),
    criteria,
    el('h3', { text: 'What you did well' }),
    strengths,

    el('h3', { text: 'Your improvement plan' }),
    plan,
    el('div', { class: 'sw-actions' }, download),
    el('p', {
      class: 'sw-note',
      text: 'This feedback is written by AI to help you practise. It is a guide only and does not predict an official test mark.',
    }),
  );

  function downloadFeedback(f) {
    const lines = [
      'Acorn & Shine · Writing feedback',
      `${t.title} · ${t.form}`,
      '',
      ...(offTopic ? ['Off topic — no mark', f.summary, '', 'Try this next', f.next_step, '', note] : [
      ...(f.task_reason ? [fitTitle, f.task_reason, f.next_step, ''] : []),
      `Mark: ${f.mark} / ${f.out_of} (${f.band})`,
      f.summary,
      '',
      'MARKS',
      ...f.criteria.map((c) => `- ${c.name}: ${c.score}/${c.out_of}. ${c.comment}`),
      '',
      'WHAT YOU DID WELL',
      ...f.strengths.map((s) => `- ${s}`),
      '',
      'LINE-BY-LINE SUGGESTIONS',
      ...annotationLines(t.text,f.suggestions),
      'IMPROVEMENT PLAN',
      ...f.improvement_plan.flatMap((p, i) => [
        `${i + 1}. ${p.focus}`,
        `   ${p.why}`,
        `   Practice: ${p.practice}`,
      ]),
      '',
      ]),
      ...(t.text ? ['YOUR RESPONSE', t.text] : []),
      '',
      'AI practice guidance only. This is not an official test mark.',
    ];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
    a.download = `Writing-feedback-${(t.title || 'response').replace(/[^\w]+/g, '-')}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
}

// Recheck permission for each selection. No essays or feedback go into browser storage.
export function addHistory(client, owner, host) {
  loadStyle();
  const open = el('button', { type: 'button', class: 'secondary-button', text: 'Saved writing feedback' });
  const title = el('h2', { id: 'wf-history-title', text: 'Saved writing feedback' });
  const close = el('button', { type: 'button', class: 'secondary-button', text: 'Close' });
  const body = el('div', { 'aria-live': 'polite' });
  const dialog = el(
    'dialog',
    { class: 'wf-panel', id: 'wf-history', 'aria-labelledby': title.id },
    close,
    title,
    body,
  );
  dialog.style.cssText =
    'width:min(52rem,94vw);max-height:85dvh;margin:auto;color:inherit;overflow:auto;overscroll-behavior:contain';
  host.append(open, dialog);
  let revision = 0;
  function clear() {
    revision++;
    body.replaceChildren();
    if (dialog.open) dialog.close();
  }
  close.onclick = clear;
  dialog.onclose = clear;
  window.addEventListener('pagehide', clear);
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || (session && session.user.id !== owner)) {
      clear();
      host.remove();
    }
  });
  const label = (item) => {
    const level = { year4: 'Year 4', naplan5: 'NAPLAN Year 5', oc: 'OC enrichment', year5: 'Year 5', year6: 'Year 6', selective: 'Selective' }[item.course];
    const date = new Date(item.marked_at).toLocaleString('en-AU', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    return [level, item.number && 'Task ' + item.number, date].filter(Boolean).join(' · ');
  };
  async function load(id) {
    const current = ++revision;
    body.replaceChildren(el('p', { text: 'Opening your feedback…' }));
    try {
      const result = await invoke(client, { action: 'history', id }, owner);
      if ((await client.auth.getSession()).data.session?.user.id !== owner) return clear();
      if (current !== revision || !dialog.open) return;
      if (id) {
        const back = el('button', { type: 'button', class: 'secondary-button', text: 'All saved feedback' });
        back.onclick = () => load();
        const output = el('div', { class: 'wf-output' });
        body.replaceChildren(back, el('h3', { text: label(result) }), output);
        renderFeedback(output, result.feedback, result.course, {
          title: label(result),
          form: 'Full Writing',text:result.text,
        });
        output.querySelector('h2').focus();
      } else {
        body.replaceChildren(
          el('p', {
            text: result.items.length
              ? 'Open a result without using another check. Feedback is available for up to 30 days.'
              : 'No saved feedback yet. Finish a Full Writing task in Years 4–6 English, NAPLAN Year 5, OC enrichment and Selective and choose Check my writing.',
          }),
        );
        for (const row of result.items) {
          const button = el('button', { class: 'secondary-button', type: 'button', text: label(row) });
          button.style.cssText = 'display:block;margin:.6rem 0;width:100%;text-align:left';
          button.onclick = () => load(row.id);
          body.append(button);
        }
        dialog.scrollTop = 0;
        body.querySelector('button')?.focus();
      }
    } catch (e) {
      if (current === revision) body.textContent = e.message;
    }
  }
  open.onclick = () => {
    dialog.showModal();
    load();
  };
}
