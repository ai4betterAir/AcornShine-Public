const labels={contact:'Contact Us',support:'Support',email:'Email'};
const stamp=t=>new Date(t).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'});
function el(tag,text='',cls=''){
  const n=document.createElement(tag);
  n.textContent=text;
  if(cls)n.className=cls;
  return n;
}
function button(label,click,cls='outline'){
  const b=el('button',label,cls);
  b.type='button';
  b.onclick=click;
  return b;
}
function badge(n){
  const b=document.getElementById('inboxCount');
  b.textContent=String(n);
  b.hidden=!n;
}

export async function showInbox(host,client,actor,active,lock){
  let offset=0, generation=0, query='', folder='all';
  const panel=el('article','','panel mailbox');
  const tools=el('form','','mail-actions');
  const filter=el('select');
  filter.setAttribute('aria-label','Message filter');
  for(const [key,title] of Object.entries({all:'All messages',unread:'Unread',...labels,archive:'Archived'})){
    filter.add(new Option(title,key));
  }
  const search=el('input');
  search.type='search';
  search.placeholder='Search name, address or message';
  search.setAttribute('aria-label','Search messages');
  search.maxLength=120;
  const find=button('Search',null,'primary');
  find.type='submit';
  tools.append(filter,search,find,button('Refresh',()=>load()));
  tools.onsubmit=e=>{e.preventDefault();query=search.value.trim();offset=0;load();};
  filter.onchange=()=>{folder=filter.value;offset=0;load();};
  const state=el('p');
  state.setAttribute('role','status');
  const content=el('div'),footer=el('div','','mail-actions');
  const connector=el('details','','panel mail-connection');
  panel.append(tools,state,content,footer);
  host.replaceChildren(panel,connector);
  async function call(action,params={}){
    if(!active())throw Error('Closed');
    const {data,error}=await client.rpc('master_inbox',{p_actor:actor,p_action:action,...params});
    if(!active())throw Error('Closed');
    if(error?.code==='42501'){lock();throw Error('Access denied');}
    if(error||data===null)throw Error('Request failed');
    return data;
  }
  function problem(){
    state.textContent='Unable to confirm this request. Refresh to try again.';
  }
  async function change(row,action){
    const ticket=++generation;
    try{
      await call(action,{p_id:row.id});
      if(ticket===generation)await load();
    }catch{if(active()&&ticket===generation)problem();}
  }
  async function open(row){
    const ticket=++generation;
    state.textContent='Opening message…';
    try{
      const item=await call('open',{p_id:row.id});
      if(ticket!==generation)return;
      tools.hidden=true;
      footer.replaceChildren();
      state.textContent='';
      const actions=el('div','','mail-actions');
      actions.append(button('← Inbox',()=>load()),button('Mark unread',()=>change(item,'unread')),
        button(item.archived?'Restore':'Archive',()=>change(item,item.archived?'restore':'archive')));
      const subject=el('h2',item.subject);
      subject.tabIndex=-1;
      const sender=[item.sender,item.email].filter(Boolean).join(' · ')||'No reply address provided';
      const body=el('div',item.body,'mail-body');
      content.replaceChildren(actions,subject,el('p',labels[item.channel]+' · '+stamp(item.received_at)),
        el('strong',sender),body);
      if(/^[^\s@,;<>?&#]+@[^\s@,;<>?&#]+\.[^\s@,;<>?&#]+$/.test(item.email)){
        const reply=el('a','Reply by email','primary');
        reply.href='mailto:'+encodeURIComponent(item.email).replace('%40','@')+'?subject='+encodeURIComponent('Re: '+item.subject.replace(/[\r\n]/g,' '));
        content.append(reply,el('p','This opens a draft in your email app. Verify the sender before sharing account information.'));
      }
      subject.focus();
      if(!row.opened&&!row.archived){
        const count=await call('count');
        if(ticket===generation)badge(count);
      }
    }catch{if(active()&&ticket===generation)problem();}
  }
  function setup(connection){
    const title=connection?.synced?'Gmail · Last checked '+stamp(connection.synced)
      :connection?'Gmail · Waiting for first sync':'Connect Gmail';
    const summary=el('summary',title);
    if(connection?.synced && Date.now()-Date.parse(connection.synced)>20*60000)
      summary.textContent='Gmail sync delayed · Last checked '+stamp(connection.synced);
    connector.replaceChildren(summary,el('p','Website submissions arrive directly. To include new mail addressed to acornshine@gmail.com, authorise a private Google Apps Script for that mailbox. Existing mail and attachments stay in Gmail.'));
    const actions=el('div','','mail-actions');
    connector.append(actions);
    const make=button(connection?'Replace connection':'Set up Gmail',async()=>{
      if(connection&&!confirm('Replace the connection? The old script will stop delivering email.'))return;
      make.disabled=true;
      try{
        const module=await import('./inbox-gmail.js?v=1');
        const key=await call('connect');
        if(!active())return;
        setup({started:true});
        module.instructions(connector,key);
      }catch{if(active()){problem();make.disabled=false;}}
    });
    actions.append(make);
    if(connection)actions.append(button('Disconnect',async()=>{
      if(!confirm('Stop importing new email? Existing messages stay in the inbox.'))return;
      try{await call('disconnect');setup(null);}catch{if(active())problem();}
    }));
  }
  async function load(){
    const ticket=++generation;
    tools.hidden=false;
    state.textContent='Checking inbox…';
    content.replaceChildren();
    footer.replaceChildren();
    try{
      const data=await call('list',{p_filter:folder,p_search:query,p_offset:offset});
      if(ticket!==generation)return;
      badge(data.unread);
      state.textContent=data.unread+' unread · '+(data.rows.length?'Showing '+(offset+1)+'–'+(offset+Math.min(15,data.rows.length)):'No messages here');
      if(!connector.querySelector('textarea'))setup(data.connection);
      for(const row of data.rows.slice(0,15)){
        const b=button('',()=>open(row),'mail-row');
        const meta=el('span','','mail-meta');
        meta.append(el('span',labels[row.channel],'mail-source'),el('time',stamp(row.received_at)));
        if(!row.opened)meta.prepend(el('span','Unread','mail-new'));
        const desc=el('span','','mail-desc');
        desc.append(el('strong',row.subject),el('span',row.preview));
        b.append(meta,el('span',row.sender||row.email||'Website visitor','mail-person'),desc);
        content.append(b);
      }
      if(offset)footer.append(button('Previous',()=>{offset-=15;load();}));
      if(data.rows.length>15)footer.append(button('Next',()=>{offset+=15;load();}));
    }catch{if(active()&&ticket===generation)problem();}
  }
  await load();
}
