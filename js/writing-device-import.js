import {draftActivity, writingModes} from './writing-routes.js?v=1';

// Only import keys scoped to the verified student. Keep differing copies in My
// writing for manual comparison, and keep originals until a save is confirmed.
export function importDeviceWriting({store, localCourse, localKey, rows, tasks, draftTitle, type, minutes}) {
  if (!store.owner || !store.guard() || !localCourse.startsWith('acorn:local:' + store.owner + ':')) return;
  const originals = [];
  function recover(storage, name, raw, key, fields) {
    if (!fields.body.trim() || !store.guard()) return;
    const current = store.work.get(key);
    if (current && current.body !== fields.body) {
      store.conflicts.set(name, fields);
      return;
    }
    if (!current) store.queue(key, fields, true);
    originals.push({storage,name,raw,key,body:fields.body});
  }
  function clean() {
    for (let i=originals.length-1; i>=0; --i) {
      const {storage,name,raw,key,body} = originals[i];
      if (!store.confirmed(key) || store.work.get(key)?.body !== body) continue;
      try { if (storage.getItem(name) === raw) storage.removeItem(name); } catch {}
      originals.splice(i,1);
    }
    if (!originals.length) window.removeEventListener('writing-sync',clean);
  }
  for (const [i, row] of rows.entries()) {
    for (const mode of type==='selective' ? writingModes : ['practice']) {
      const activity = draftActivity(i, mode);
      const fields = {activity,topic:draftTitle(i),elapsed_ms:0,deadline_ms:null,finished_ms:null};
      const key = 'draft-' + activity;
      const device = localKey(row, mode);
      const session = type==='naplan' ? localCourse+':draft:'+i :
        type==='english' ? localCourse+':casual:'+i : 'unsent:'+device;
      try {
        const raw = sessionStorage.getItem(session);
        if (raw) {
          const item = type==='naplan' || type==='english' ? JSON.parse(raw) : {text:raw};
          if (typeof item?.text==='string') recover(sessionStorage,session,raw,key,{
            ...fields,body:item.text,elapsed_ms:Number.isSafeInteger(item.ms) && item.ms>0 ? item.ms : 0
          });
        }
      } catch {}
      if (type!=='naplan') try {
        const body = localStorage.getItem(device);
        if (body) recover(localStorage,device,body,key,{...fields,body});
      } catch {}
    }
  }
  if (type==='oc' || type==='naplan') try {
    const name = localCourse+':full-writing:v1';
    let raw = sessionStorage.getItem(name);
    const old = JSON.parse(raw);
    const activity = tasks.findIndex(task=>task.title===old?.title);
    if (activity>=0 && typeof old.text==='string' && old.text.trim() &&
        Number.isSafeInteger(old.deadline) && old.deadline>0 &&
        Number.isSafeInteger(old.finished) && old.finished>=0 && old.finished<=old.deadline) {
      if (!old.importId) {
        old.importId = crypto.randomUUID();
        raw = JSON.stringify(old);
        sessionStorage.setItem(name,raw);
      }
      const finished = old.finished || (Date.now()>=old.deadline ? old.deadline : null);
      recover(sessionStorage,name,raw,'full-'+old.importId,{
        activity,topic:old.title,body:old.text,deadline_ms:old.deadline,finished_ms:finished,
        elapsed_ms:Math.max(0,minutes*60000+(finished||Date.now())-old.deadline)
      });
    }
  } catch {}
  window.addEventListener('writing-sync',clean);
  clean();
}
