// Keep the one-time code out of requests, referrers, analytics and persistent storage.
(() => {
  const code=location.hash.slice(1);
  if(location.hash)history.replaceState(null,'',location.pathname);
  document.addEventListener('DOMContentLoaded',()=>{
    if(!/^[A-Fa-f0-9]{48}$/.test(code))return;
    const field=document.getElementById('invitationCode');
    field.value=code;
    document.getElementById('codeLabel').hidden=true;
  },{once:true});
})();
