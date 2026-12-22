(() => {
  const form = document.getElementById('enquiry');
  const send = form.querySelector('button[type=submit]');
  const result = document.getElementById('result');
  const recipient = 'acornshine@gmail.com';
  const fields = form.elements;
  const get = name => fields.namedItem(name).value.trim();

  function offerEmail() {
    const subject = encodeURIComponent('Acorn & Shine — ' + get('topic'));
    const body = encodeURIComponent(get('message') + '\r\n\r\n' + get('name') + '\r\nReply to ' + get('email'));
    const mail = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
    const gmail = document.createElement('a');
    gmail.textContent = 'Open in Gmail';
    gmail.target = '_blank';
    gmail.rel = 'noopener noreferrer';
    gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + recipient + '&su=' + subject + '&body=' + body;
    const retry = document.createElement('a');
    retry.href = mail;
    const guidance = 'Delivery could not be confirmed. Please retry or send your message by email.';
    retry.textContent = 'Open email app';
    result.replaceChildren(guidance, document.createElement('br'), gmail, ' · ', retry);
    result.focus();
  }

  async function deliver() {
    const payload = Object.fromEntries(['name','email','topic','message','_honey'].map(k=>[k,get(k)]));
    const entries = [...form.querySelectorAll('input,textarea,select,button')];
    entries.forEach(input=>{input.disabled=true});
    const label = send.querySelector('span');
    label.textContent = 'Sending…';
    result.replaceChildren();
    try {
      await window.submitSiteMessage('contact', payload);
      form.reset();
      result.textContent = 'Thank you! Your message has been sent to Acorn & Shine.';
      result.focus();
    } catch {
      offerEmail();
    } finally {
      label.textContent = 'Send message';
      entries.forEach(input=>{input.disabled=false});
    }
  }

  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    result.replaceChildren();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (send.disabled || get('_honey')) return;
    for (const name of ['name','email','topic','message']) {
      if (get(name)) continue;
      fields.namedItem(name).setCustomValidity('Please complete this field.');
      fields.namedItem(name).reportValidity();
      return;
    }
    deliver();
  });
  send.disabled = false;
})();
