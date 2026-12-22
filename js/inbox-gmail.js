// These functions run only in the mailbox owner's private Apps Script project.
// The generated script receives a write-only inbox key, never an admin session.
function installInbox() {
  checkMailbox();
  syncInbox();
  ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='syncInbox')
    .forEach(t=>ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('syncInbox').timeBased().everyMinutes(5).create();
}
function checkMailbox(){
  if(Gmail.Users.getProfile('me').emailAddress.toLowerCase()!=='acornshine@gmail.com')
    throw Error('Please run this only as acornshine@gmail.com.');
}
function mailRecord(message){
  const headers=message.payload.headers||[];
  const header=key=>(headers.find(h=>h.name.toLowerCase()===key)||{}).value||'';
  const address=header('from').match(/[^\s<>,;@"()]+@[^\s<>,;@"()]+/);
  const sender=header('from').split('<')[0].replace(/"/g,'').trim();
  const subject=header('subject');
  if(!address||address[0].toLowerCase()==='acornshine@gmail.com')return null;
  if(!/(^|[\s<,])acornshine@gmail\.com([\s>,]|$)/i.test(header('to')+', '+header('cc')))return null;
  if((message.labelIds||[]).some(l=>['SPAM','TRASH','SENT','DRAFT'].includes(l)))return null;
  const collect=part=>{
    if(part.filename)return '';
    if(part.mimeType==='text/plain' && part.body?.data)
      return Utilities.newBlob(Utilities.base64DecodeWebSafe(part.body.data)).getDataAsString('UTF-8');
    return (part.parts||[]).map(collect).filter(Boolean).join('\n');
  };
  const body=collect(message.payload).trim()||message.snippet||'';
  if(/password|passcode|one[- ]time|verification code|verify your|security (alert|code)|login link|magic link|sign[- ]in (code|link)|\bOTP\b|token_hash=|\/auth\/v1\/verify|access_token=|recovery code|reset link|invitation code/i.test(subject+' '+body))return null;
  return {id:message.id,received:new Date(Number(message.internalDate)).toISOString(),
    sender:sender===address[0]?'':sender,email:address[0],subject,
    body:body.length>23900?body.slice(0,23900)+'\n[Open Gmail for the rest.]':body};
}
function pushBatch(records){
  const response=UrlFetchApp.fetch(INBOX_URL,{
    method:'post',headers:{apikey:PUBLIC_KEY},contentType:'application/json',
    payload:JSON.stringify({p_key:INBOX_KEY,p_mail:records}),followRedirects:false,muteHttpExceptions:true
  });
  if(response.getResponseCode()!==200||response.getContentText().trim()!=='true')
    throw Error('Inbox sync failed. Check the connection on your Master Admin dashboard.');
}
function syncInbox(){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(1000))return;
  try{
    checkMailbox();
    const store=PropertiesService.getScriptProperties();
    const after=Number(store.getProperty('checked')||START_TIME);
    const before=Math.floor(Date.now()/1000);
    let cursor=store.getProperty('next')||'';
    const end=Number(store.getProperty('end')||before);
    const q='to:acornshine@gmail.com OR cc:acornshine@gmail.com';
    const filter='{'+q.replace(' OR ',' ')+'} -in:spam -in:trash -in:sent -in:drafts after:'+(after-120)+' before:'+end+(LABEL_ONLY?' label:Acorn-Support':'');
    for(let page=0;page<4;page++){
      const opts={q:filter,maxResults:25,includeSpamTrash:false};
      if(cursor)opts.pageToken=cursor;
      const result=Gmail.Users.Messages.list('me',opts);
      const records=(result.messages||[]).map(m=>mailRecord(Gmail.Users.Messages.get('me',m.id,{format:'full'}))).filter(Boolean);
      pushBatch(records);
      cursor=result.nextPageToken||'';
      if(!cursor){
        store.setProperties({checked:String(end),next:'',end:''});
        break;
      }
      store.setProperties({next:cursor,end:String(end)});
    }
  }finally{lock.releaseLock();}
}

export function instructions(host,key){
  const cfg=window.SKILLUP_SUPABASE;
  const manifest={
    timeZone:'Australia/Sydney',runtimeVersion:'V8',
    dependencies:{enabledAdvancedServices:[{userSymbol:'Gmail',version:'v1',serviceId:'gmail'}]},
    oauthScopes:['https://www.googleapis.com/auth/gmail.readonly','https://www.googleapis.com/auth/script.external_request','https://www.googleapis.com/auth/script.scriptapp']
  };
  const section=document.createElement('div');
  section.innerHTML='<p>Keep these files private. The script checks new messages every five minutes and sends plain text or a preview to this inbox. It skips spam, trash, sent mail, attachments and recognisable sign-in messages. It cannot send mail or change Gmail.</p>'+
    '<ol><li>Sign in to <a target="_blank" rel="noopener noreferrer" href="https://script.google.com/home/projects/create">Google Apps Script</a> as acornshine@gmail.com and create a private project.</li>'+
    '<li>In Project Settings, enable “Show appsscript.json manifest file in editor”. Replace appsscript.json with the first box below and save.</li>'+
    '<li>Replace Code.gs with the second box and save. Keep this code private. It contains your write-only connection key.</li>'+
    '<li>Select <b>installInbox</b>, click Run and approve access in Google. Reopen this inbox to check the last sync. To stop the script, disconnect here and remove the trigger in Apps Script.</li></ol>';
  const add=(label,value)=>{
    const field=document.createElement('textarea');
    field.setAttribute('aria-label',label);
    field.readOnly=true;
    field.value=value;
    const copy=document.createElement('button');
    copy.textContent='Copy '+label;
    copy.className='outline';
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(field.value);copy.textContent='Copied '+label;}
      catch{field.focus();field.select();copy.textContent='Select and copy '+label;}
    };
    section.append(copy,field);
  };
  add('appsscript.json',JSON.stringify(manifest,null,2));
  const code='const PUBLIC_KEY='+JSON.stringify(cfg.anonKey)+';\nconst INBOX_URL='+JSON.stringify(cfg.url+'/rest/v1/rpc/receive_site_email')+
    ';\nconst INBOX_KEY='+JSON.stringify(key)+';\nconst START_TIME='+Math.floor(Date.now()/1000)+';\nconst LABEL_ONLY=false;\n'+
    [installInbox,checkMailbox,mailRecord,pushBatch,syncInbox].map(f=>f.toString()).join('\n');
  add('Code.gs',code);
  const done=document.createElement('button');
  done.textContent='Hide setup code';
  done.onclick=()=>section.remove();
  section.append(done);
  host.append(section);
}
