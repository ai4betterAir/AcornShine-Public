// Signed-in practice uses the same question generators as guest practice.
// Persist a seed and response positions, never question HTML or free text.
(() => {
  const table = 'student_exam_practice';
  const mounts = new WeakMap();
  const seed = () => crypto.getRandomValues(new Uint32Array(1))[0] % 2147483647 + 1;

  // Bank APIs are synchronous. Restore the original source even if a bank fails.
  function draw(value, generate) {
    const random = Math.random;
    try {
      Math.random = () => {
        value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
        return value / 4294967296;
      };
      return generate();
    } finally {
      Math.random = random;
    }
  }

  function open(host, course, activity, topic, count, start, options = {}) {
    const previous = mounts.get(host);
    previous?.remove();
    host.inert = false;
    const scope = globalThis.AcornDeviceProgress?.key('exam');
    const owner = scope?.match(/^acorn:local:([^:]+):/)?.[1];
    if (!owner || window.SKILLUP_SUPABASE?.practiceCloudEnabled === false) {
      if(options.resumeOnly){options.resumeOnly();return;}
      start(null);
      return;
    }
    const line = document.createElement('div');
    mounts.set(host, line);
    line.className = 'exam-sync';
    line.role = 'status';
    line.dataset.fractionDisplay = 'off';
    host.before(line);
    host.inert = true;
    line.textContent = 'Checking saved practice…';
    const key = {student_id: owner, course, activity, topic};
    const advanced = /^advanced[.]v1[.][56S][MT][.][1-9][0-9]?$/.test(topic) && count === 10;
    const bank = topic.slice(0, topic.lastIndexOf('.') + 1);
    const cacheFor = name => [scope,course,activity,name].join(':');
    let cache = cacheFor(topic);
    const empty = '0'.repeat(count);
    const writeDigit = (s,i,n) => s.slice(0,i) + String(n) + s.slice(i+1);
    const active = () => mounts.get(host) === line && host.isConnected;
    let client, row, busy = false, revision = 0, delay, conflict = false;

    function blank(version) {
      return {...key, version, seed:seed(), position:0, picked:0,
        marks:empty, numeric_input:'',
        ...(advanced ? {advanced_hints:empty, advanced_choices:empty} : {})};
    }
    function stats() {
      return {
        correct:row.marks.replace(/[^1-9]/g,'').length,
        checked:row.marks.replace(/0/g,'').length
      };
    }
    function status(message, retry) {
      if (!active()) return;
      const {correct,checked} = stats();
      line.textContent = checked + '/' + count + ' checked · ' + correct + ' correct · ' + message;
      if (retry) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = conflict ? 'Load latest' : 'Retry';
        button.onclick = retry;
        line.append(button);
      }
    }
    async function verify() {
      const {data,error} = await client.auth.getSession();
      if (error || data.session?.user?.id !== owner) throw Error('Account changed');
    }
    function local() {
      try { return JSON.parse(localStorage.getItem(cache)); } catch { return null; }
    }
    function backup() {
      try { localStorage.setItem(cache, JSON.stringify(row)); return true; }
      catch { return false; }
    }
    async function flush() {
      if (busy || conflict) return;
      busy = true;
      try {
        let sent;
        do {
          sent = revision;
          const copy = {...row};
          await verify();
          const request = client.from(table);
          const {data,error} = await (copy.version
            ? request.update({...copy,version:copy.version+1}).match(key).eq('version',copy.version)
            : request.insert({...copy,version:1})).select('version').maybeSingle();
          if (error || !data) {
            conflict = !error || ['23505','40001'].includes(error.code);
            throw Error('Could not confirm save');
          }
          row.version = data.version;
          if (sent !== revision) backup();
          else {
            const pending = local();
            if (pending?.seed === copy.seed && pending.version === copy.version &&
                pending.marks === copy.marks && pending.position === copy.position &&
                pending.picked === copy.picked && pending.numeric_input === copy.numeric_input &&
                pending.advanced_choices === copy.advanced_choices &&
                pending.advanced_hints === copy.advanced_hints) {
              try { localStorage.removeItem(cache); } catch {}
            }
          }
        } while (sent !== revision);
        status('Saved to your account');
      } catch {
        if (conflict) {
          if (active()) host.inert = true;
          status('Newer work is available.', () => location.reload());
        } else {
          status(backup() ? 'Saved on this device only.' : 'Save failed. Keep this tab open.', flush);
        }
      } finally { busy = false; }
    }
    let journal, runId;
    function save(defer = false) {
      if (!active() || conflict) return;
      if(journal){
        if(api.complete)journal.finishExam(client,owner,course,activity,topic,false,runId)
          .then(()=>status('Added to My journal'),()=>status('Could not update My journal.'));
        return;
      }
      revision++;
      backup();
      clearTimeout(delay);
      status('Saving…');
      if (defer) delay = setTimeout(flush, 400);
      else flush();
    }
    const api = {
      get seed(){return row.seed},get at() { return row.position; },
      get setNumber() { return advanced ? Number(key.topic.slice(bank.length)) : null; },
      draft(i) {
        return advanced ? Number(row.advanced_choices[i])-1 : -1;
      },
      usedHint(i) { return advanced && row.advanced_hints[i] === '1'; },
      hint(i) {
        if (!advanced || api.mark(i) || api.usedHint(i)) return;
        row.advanced_hints = writeDigit(row.advanced_hints,i,1);
        save();
      },
      get picked() { return row.picked - 1; },
      get number() { return row.numeric_input; },
      get score() { return stats().correct; },
      get checked() { return stats().checked; },
      get complete() { return !row.marks.includes('0'); },
      isCorrect(i) { return /[1-9]/.test(row.marks[i]); },
      mark(i) { return row.marks[i] !== '0'; },
      answer(i) {
        const code = row.marks.charCodeAt(i);
        return code >= 97 ? code - 97 : code - 49;
      },
      draw(fn) { return draw(row.seed, fn); },
      pick(i) {
        if (api.mark(row.position)) return;
        row.picked = i+1;
        if (advanced) row.advanced_choices = writeDigit(row.advanced_choices,row.position,i+1);
        save(!advanced);
      },
      type(raw) {
        if (api.mark(row.position)) return;
        const text = raw.replace(/(\d)([¼½¾⅐-⅞])/g,'$1 $2').normalize('NFKC')
          .replace(/[−–]/g,'-').replace(/⁄/g,'/').trim().replace(/\s+/g,' ');
        row.numeric_input = text.length <= 40 && MathsResponse.parse(text) ? text : '';
        save(true);
      },
      check(i, right) {
        if (api.mark(row.position)) return;
        row.picked = i+1;
        if (advanced) row.advanced_choices = writeDigit(row.advanced_choices,row.position,0);
        const code = String.fromCharCode((right ? 49 : 97) + i);
        row.marks = row.marks.slice(0,row.position) + code + row.marks.slice(row.position+1);
        save();
      },
      move(i) {
        row.position = i;
        row.picked = advanced ? Number(row.advanced_choices[i]) : 0;
        row.numeric_input = '';
        save();
      },
      restart() {
        if(options.resumeOnly){options.resumeOnly();return;}
        if(journal)runId=crypto.randomUUID();
        row = blank(row.version);
        save();
        start(api);
      }
    };
    async function load() {
      try {
        if (document.readyState === 'loading') {
          await new Promise(resolve => document.addEventListener('DOMContentLoaded',resolve,{once:true}));
        }
        client = (await import('./supabase-client.js?v=20260927')).supabase;
        await verify();
        const access = await client.rpc('practice_cloud_allowed');
        if (access.error) throw access.error;
        if (!access.data) {
          if (!active()) return;
          if(options.resumeOnly){options.resumeOnly();return;}
          host.inert = false;
          const tracker=await import('./journal-practice.js?v=practice-abe42e3b2f');
          if(await tracker.countsOnly(client)){
            if(!active())return;
            journal=tracker;
            runId=crypto.randomUUID();
            row=blank(0);
            status('Finished practice counts in My journal. Answers stay on this device.');
            start(api);
            return;
          }
          line.textContent = 'Account saving requires an approved student account.';
          start(null);
          return;
        }
        // A link to a named set always wins. A bank-only link resumes the most
        // recent cloud save unless this device has a pending write for this set.
        const resume = advanced && options.resumeBank && !local();
        let query = client.from(table).select('*');
        if (resume) {
          query = query.match({student_id:owner,course,activity}).like('topic',bank+'%')
            .order('advanced_saved_at',{ascending:false,nullsFirst:false})
            .order('version',{ascending:false}).order('topic',{ascending:true}).limit(1);
        } else query = query.match(key);
        const {data,error} = await query.maybeSingle();
        if (error) throw error;
        await verify();
        if (!active()) return;
        if (resume && data) {
          const selected = Number(data.topic.slice(bank.length));
          if (!Number.isInteger(selected) || selected < 1 || selected > options.maxSet ||
              data.topic !== bank+selected) throw Error('Invalid saved set');
          key.topic = data.topic;
          cache = cacheFor(key.topic);
        }
        row = blank(data?.version || 0);
        const pending = local();
        const recover = pending && pending.version === row.version &&
          Object.keys(key).every(k => pending[k] === key[k]) &&
          typeof pending.marks === 'string' && pending.marks.length === count &&
          Number.isInteger(pending.position) && pending.position >= 0 && pending.position < count;
        const source = recover ? pending : data;
        if(options.resumeOnly&&source?.marks?.length!==count){options.resumeOnly();return;}
        if (source?.marks.length === count) {
          for (const k of ['seed','position','marks','picked','numeric_input']) row[k] = source[k];
          if (advanced) {
            if (/^[01]{10}$/.test(source.advanced_hints)) row.advanced_hints = source.advanced_hints;
            if (/^[0-5]{10}$/.test(source.advanced_choices)) row.advanced_choices = source.advanced_choices;
            // Preserve the current choice made before multi-question drafts were supported.
            if (!api.mark(row.position) && row.picked>0 && row.picked<=5)
              row.advanced_choices = writeDigit(row.advanced_choices,row.position,row.picked);
          }
        }
        host.inert = false;
        status(recover ? 'Syncing…' : data ? 'Saved to your account' : 'Account saving on');
        if (recover) save();
      } catch {
        if (!active()) return;
        row = blank(0);
        status('Could not load practice.', load);
        return;
      }
      start(api);
    }
    load();
  }
  globalThis.ExamProgress = {open, draw};
})();

