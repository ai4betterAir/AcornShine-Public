// Anonymous, write-only intake. Never attach the visitor's signed-in session.
(() => {
  let last, id;
  window.submitSiteMessage = async (source, fields) => {
    const cfg = window.SKILLUP_SUPABASE;
    const data = {p_source:source, p_sender:fields.name || '', p_email:fields.email || '',
      p_subject:fields.topic, p_body:fields.message, p_trap:fields._honey || ''};
    const key = JSON.stringify(data);
    if (key !== last) {
      id = crypto.randomUUID();
      last = key;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(cfg.url + '/rest/v1/rpc/submit_site_message', {
        method:'POST', credentials:'omit', referrerPolicy:'no-referrer', redirect:'error',
        headers:{apikey:cfg.anonKey,'Content-Type':'application/json'},
        body:JSON.stringify({...data, p_id:id}), signal:controller.signal
      });
      if (!res.ok || await res.json() !== true) throw Error('Submission unconfirmed');
      last = null;
    } finally { clearTimeout(timer); }
  };
})();
