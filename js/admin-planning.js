import {validCount,sumCounts,otherYears} from './admin-planning-model.js';
import {icon} from './admin-icons.js?v=1';


const grades=['K','1','2','3','4','5','6'];
const yearLabel=year=>year==='K'?'Kindergarten':'Year '+year;
const format=value=>value===null?'Unavailable':value.toLocaleString('en-AU');
const time=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});

// Preview is isolated from the live RPC, even when a signed-in administrator opens it.
function sample(days){
  const [registrations,activity,homework]=({1:[5,38,16],7:[36,264,106],28:[119,984,387]})[days];
  const scale=days===1?1:days===7?4:6;
  const usage=Array.from({length:days},(_,i)=>({
    d:new Date(Date.now()-86400000*i).toISOString().slice(0,10),
    calls:9+i%5,metered:9+i%5,groq:8+i%5,cloudflare:1,tokens:21400+i%5*2345,checks:8+i%5
  }));
  return {
    accounts:[['student',1080,1028],['parent',563,512],['teacher',42,39]],
    years:[112,146,132,178,158,186,116],groups:52,registrations,activity,homework,
    active:123*scale,today:95,week:458,month:702,lessons:96*scale,practice:175*scale,tests:38*scale,writing:7*scale,stars:88*scale,
    visitors:144*scale,guests:57*scale,checks:usage.reduce((n,row)=>n+row.checks,0),writers:6*scale,usage,
    countries:[['AU',1124,103,38],['BD',245,21,12],['GB',165,12,2],['NZ',102,6,4],['ZZ',49,2,1]]
      .map(([country,accounts,visitors,guests])=>({country,accounts,visitors:visitors*scale,guests:guests*scale}))
  };
}
async function snapshot(client,days){
  const {data,error}=await client.rpc('admin_learning_overview',{p_days:days});
  if(error||!Array.isArray(data?.accounts)||data.accounts.length!==3||data.years.length!==7||
     !Array.isArray(data.countries)||!Array.isArray(data.usage))throw Error('Report unavailable');
  return data;
}
const safeNumber=n=>format(validCount(n));
const names=new Intl.DisplayNames(['en-AU'],{type:'region',fallback:'none'});
export function countryName(code){
  return /^[A-Z]{2}$/.test(code||'')&&code!=='ZZ'&&code!=='XX' ? names.of(code)||'Unknown' : 'Unknown';
}
function counts(items){
  return '<dl class="counts">'+items.map(([title,n])=>`<div><dt>${title}</dt><dd>${safeNumber(n)}</dd></div>`).join('')+'</dl>';
}
function group(items){
  return '<div class="report-numbers">'+items.map(([title,n])=>`<div><small>${title}</small><b>${safeNumber(n)}</b></div>`).join('')+'</div>';
}
function locations(data,period){
  const grouped=new Map();
  for(const row of data.countries){
    const name=countryName(row.country);
    const entry=grouped.get(name)||{accounts:0,visitors:0,guests:0};
    for(const key of ['accounts','visitors','guests'])entry[key]=sumCounts([entry[key],row[key]]);
    grouped.set(name,entry);
  }
  const rows=[...grouped].sort(([a,x],[b,y])=>Number(a==='Unknown')-Number(b==='Unknown')||y.visitors-x.visitors||y.guests-x.guests||y.accounts-x.accounts||a.localeCompare(b));
  return `<section class="panel report-section places"><h2>Countries</h2>
    <p>Registration country for accounts. Approximate connection country for visits.</p>
    <div class="report-scroll"><table class="geo-table" aria-label="Countries by registration and visits">
    <thead><tr><th>Country</th><th>Accounts</th><th>Signed in</th><th>Guests</th></tr></thead>
    <tbody>${rows.map(([name,r])=>`<tr><th scope="row">${name}</th><td>${safeNumber(r.accounts)}</td><td>${safeNumber(r.visitors)}</td><td>${safeNumber(r.guests)}</td></tr>`).join('')||'<tr><td colspan="4">No countries recorded yet.</td></tr>'}</tbody></table></div>
    <p class="report-note">Visits · ${period}. Each account or opted-in guest browser appears once under its most recent country. Unknown means no usable country was supplied.</p></section>`;
}
function ai(data,period){
  const sum=k=>sumCounts(data.usage.map(r=>r[k]));
  const startDay=data.started?new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Sydney'}).format(new Date(data.started)):'';
  const daily=data.usage.filter(r=>!startDay||r.d>=startDay||r.checks||r.calls);
  return `<section class="panel report-section ai-report"><h2>AI Writing Coach</h2><p>${period} · New assessments and provider use</p>
    ${group([['Students',data.writers],['Marks saved',data.checks],['API calls',sum('calls')]])}
    <details open><summary>Daily API usage</summary>
    <div class="report-scroll"><table class="geo-table" aria-label="Daily AI usage in Sydney time">
    <thead><tr><th>Day</th><th>Marks</th><th>Groq</th><th>Cloudflare</th><th>Tokens</th></tr></thead>
    <tbody>${daily.map(r=>{
      const day=new Date(r.d+'T00:00:00Z').toLocaleDateString('en-AU',{timeZone:'UTC',day:'numeric',month:'short'});
      const tokens=!r.calls?'0':!r.metered?'—':safeNumber(r.tokens)+(r.metered<r.calls?'*':'');
      return `<tr><th scope="row">${day}</th><td>${safeNumber(r.checks)}</td><td>${safeNumber(r.groq)}</td><td>${safeNumber(r.cloudflare)}</td><td>${tokens}</td></tr>`;
    }).join('')}</tbody></table></div></details>
    <p class="report-note">${data.started?'API tracking since '+time.format(new Date(data.started))+'. ':''}Calls include retries and fallback attempts. Saved feedback views use no API calls. A dash means tokens were unavailable, * means partial reporting.</p></section>`;
}
function metric(name,label,value,caption,theme){
  return `<article class="admin-planning-kpi panel ${theme}"><div class="metric-head"><span class="tile-icon">${icon(name)}</span><span>${label}</span></div>
    <strong class="${value===null?'missing':''}">${format(value)}</strong><small>${caption}</small></article>`;
}
function distribution(years,students){
  const max=Math.max(1,...years.map(n=>n??0));
  const extra=otherYears(students,years);
  const bars=years.map((value,i)=>`<div class="year-bar" role="listitem" aria-label="${yearLabel(grades[i])}, ${format(value)}">
    <div class="rail"><div class="bar" style="height:${(value??0)/max*100}%"><b>${value===null?'—':format(value)}</b></div></div>
    <span>${i?'Year '+i:'K'}</span></div>`).join('');
  return `<section class="panel chart-panel"><h2>Students by year</h2><p>Enabled student profiles from Kindergarten to Year 6</p>
    <div class="bars" role="list" aria-label="Active student profiles by school year">${bars}</div>
    <div class="chart-foot">${extra===null?'Some year counts are unavailable or changed during loading.':extra?'Other or unspecified year · '+format(extra):'All enabled student profiles have a school year.'}</div></section>`;
}
function breakdown(accounts,total){
  const first=total?accounts[0][1]*100/total:0;
  const second=total?(accounts[0][1]+accounts[1][1])*100/total:0;
  const fill=total?`conic-gradient(var(--teal) ${first}%, var(--blue) ${first}% ${second}%, var(--gold) ${second}% 100%)`:'var(--line)';
  return `<section class="panel chart-panel"><h2>Accounts by role</h2><p>Registered profiles by account status</p>
    <div class="role-summary">
      <div class="ring" aria-hidden="true" style="background:${fill}"><div><b>${total===null?'—':format(total)}</b><small>Accounts</small></div></div>
      <table class="role-table"><thead><tr><th>Role</th><th>Total</th><th>Enabled</th></tr></thead>
      <tbody>${accounts.map(([,all,active],i)=>`<tr><th scope="row"><i></i>${['Students','Parents','Teachers'][i]}</th><td>${format(all)}</td><td>${format(active)}</td></tr>`).join('')}</tbody></table>
    </div></section>`;
}
function render(report,data,period,now,preview){
  const {accounts,years,groups,registrations,activity,homework}=data;
  const total=sumCounts(accounts.map(r=>r[1]));
  const students=accounts[0][2];
  const submitted=sumCounts([activity,homework]);
  const measures=[['New accounts',registrations],['Assignment submissions',activity],['Homework submissions',homework],['Combined submission records',submitted]];
  const note=preview?'':('Reporting since '+time.format(new Date(data.started))+' Sydney time.');
  report.innerHTML=`
    ${preview?'<p class="report-source">Preview only · All figures below are examples.</p>':`<p class="report-source">Live records · Test accounts excluded · Updated ${time.format(new Date(now))} Sydney time</p>`}
    <div class="admin-planning-kpis">
      ${metric('users','Registered accounts',total,'Excludes admins and tests','mint')}
      ${metric('student','Active students',data.active,period,'sky')}
      ${metric('book','Learning groups',groups,'With enrolled students','violet')}
      ${metric('submissions','Submitted work',submitted,period,'honey')}
    </div>
    <div id="examOverview"></div>
    <div class="report-grid">
      <section class="panel report-section"><h2>Students learning</h2><p>Distinct students with recorded learning activity</p>
        ${group([['Today',data.today],['This week',data.week],['This month',data.month]])}
        <p class="report-note">Sydney time · Weeks start on Monday.</p></section>
      <section class="panel report-section"><h2>Unique visitors</h2><p>${period} · Counted separately</p>
        ${group([['Signed-in accounts',data.visitors],['Guest browsers',data.guests]])}
        <p class="report-note">Guests are counted only with permission. ${note}</p></section>
      ${locations(data,period)}
      <section class="panel report-section"><h2>Learning completed</h2><p>${period}</p>
        ${counts([['Lessons completed',data.lessons],['Practice sets finished',data.practice],['Tests submitted',data.tests],['Full English writing',data.writing],['Game stars earned',data.stars]])}<p class="report-note">Lessons, practice and tests cover connected activities. ${note}</p></section>
      ${ai(data,period)}
      <section class="panel report-section"><h2>Activity · ${period}</h2>
        ${counts(measures)}
        <h2 class="quick-heading">Quick actions</h2><div class="shortcuts">
          ${[['users','users','Review users'],['results','chart','View results'],['pages','pages','Browse pages'],['previews','screen','Preview dashboards']].map(([view,glyph,label])=>`<button data-view="${view}">${icon(glyph)}${label}${icon('arrow')}</button>`).join('')}
        </div></section>
      ${distribution(years,students)}
      ${breakdown(accounts,total)}
    </div>
    <div class="report-meta"><span>${preview?'Sample figures for preview only':'Updated '+time.format(new Date(now))+' · Sydney time'}</span>
    <details><summary>How counts work</summary>
      <p>Registration totals and group membership are current. Administrator, pending review and identified test profiles are excluded. Enabled means active account status. It does not indicate recent use.</p>
      <p>Active students have a recorded lesson, practice set, test, General Knowledge event, homework, submission, writing result, shared piece, game star or AI assessment. Visiting a page alone does not count. Learning totals cover connected activities only. Work stored solely on a device cannot be counted.</p>
      <p>Visitors are counted on participating pages. A signed-in account and a guest browser may belong to the same person. A network or VPN can change the reported location. Country figures are for internal planning only.</p>
      <p>${preview?'Preview uses examples only.':'Visit, completion and API reporting started '+time.format(new Date(data.started))+' Sydney time.'} Earlier periods can be incomplete. Daily API totals use the selected time window, so the first and last days may be partial. Tokens reflect provider reports, not charges.</p>
    </details></div>`;
}
export async function showPlanning(host,{verify,isCurrent,client,tools,preview=false,showExams}){
  tools.innerHTML=`<label class="period">${icon('calendar')}<select id="planningPeriod" aria-label="Activity period">
    <option value="1">Last 24 hours</option><option selected value="7">Last 7 days</option><option value="28">Last 28 days</option>
    </select></label><button class="primary" id="refreshPlanning">${icon('refresh')}Refresh</button>`;
  const select=tools.querySelector('select'),refresh=tools.querySelector('button');
  const report=document.createElement('div');
  report.id='planningReport';report.setAttribute('aria-live','polite');
  host.replaceChildren(report);
  let version=0;
  async function load(){
    const v=++version;
    const current=()=>isCurrent()&&report.isConnected&&v===version;
    const days=Number(select.value),now=Date.now();
    report.setAttribute('aria-busy','true');refresh.disabled=true;
    if(!report.children.length)report.textContent='Loading overview…';
    try{
      if(!preview)await verify();
      if(!current())return;
      const data=preview?sample(days):await snapshot(client,days,now);
      if(!current())return;
      if(!preview)await verify();
      if(current()){
        render(report,data,select.selectedOptions[0].text,data.asOf||now,preview);
        await showExams?.(report.querySelector('#examOverview'),current);
      }
    }catch{
      if(current())report.textContent='The overview could not load. Select Refresh to retry.';
    }finally{
      if(current()){report.removeAttribute('aria-busy');refresh.disabled=false;}
    }
  }
  select.onchange=load;refresh.onclick=load;
  await load();
}
