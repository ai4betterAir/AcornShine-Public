import {writingRoute} from './writing-routes.js?v=guided1';

export const levels = {K:'Kindergarten',1:'Year 1',2:'Year 2',3:'Year 3',4:'Year 4',5:'Year 5',6:'Year 6',
  n3:'NAPLAN Year 3',n5:'NAPLAN Year 5',oc:'OC',selective:'Selective'};
export const subjects = {maths:'Maths',english:'English',writing:'Writing',science:'Science',
  knowledge:'General Knowledge',thinking:'Thinking Skills',combined:'Combined exam'};
export const modes = ['practice','test','full'];
export const empty = () => ({finished:0});
const school = level => /^[K1-6]$/.test(level);
export function areas(level, records) {
  const standard = school(level) ? ['maths','english','writing','thinking','science','knowledge']
    : ['maths','english','writing',...(['selective','oc'].includes(level)?['thinking']:[]),...(level==='oc'?['combined']:[])];
  return [...new Set([...standard,...records.filter(r=>r.course===level).map(r=>r.subject)])];
}

// Reproduce the stable paper identifiers used by YearTests.
function paperId(value) {
  let h=0;
  for (const c of JSON.stringify(value)) h=(Math.imul(31,h)+c.charCodeAt(0))>>>0;
  return h.toString(16);
}
const labelKey = text => text.toLowerCase().replace(/^\d+\.\s*/,'').replace(/[^a-z0-9]/g,'');
const readable = text => text.replace(/[_.:-]+/g,' ').replace(/^./,x=>x.toUpperCase());
const practiceLink = (year,subject,id) => 'student-practice.html?'+
  new URLSearchParams({year,subject,topics:JSON.stringify([id])});
const examMaths = {
  selective:()=>import('./reasoning-topics.js?v=arith1'), oc:()=>import('./oc-maths.js?v=practice-16434bfe19'),
  n3:()=>import('./naplan-three.js?v=practice-16434bfe19'), n5:()=>import('./naplan-five.js?v=practice-16434bfe19')
};
export const operations = ['Addition','Subtraction','Multiplication','Division'];
export const writingPage = level => school(level) ? 'english-writing.html?grade='+level :
  level.startsWith('n') ? 'naplan-writing.html?year='+level[1] : level+'-writing.html';

// These activities already save under Maths. Reuse their results in the
// Thinking Skills view without writing a second completion.
const reasoningIds=new Set(['patterns','compare','number-order','shapes','missing','position',
  'chance','data','wordproblems','g2datagraphs','g2geometry','g2fractionschance','g2advanceddata',
  'g2advancedgeometry','geometry','equations','ratio','rate','algebra','ratiopercent']);
const advancedSizes={'5M':30,'5T':20,'6M':40,'6T':30,SM:60,ST:60};

export async function homeworkTopics(items){
  const banks=new Map();
  const sections={reading:'Reading',maths:'Maths',thinking:'Thinking Skills'};
  return Promise.all(items.map(async item=>{
    if(!item.topics?.length)return [];
    const key=item.level+'|'+item.subject;
    if(school(item.level)&&['Maths','English','Science','General Knowledge'].includes(item.subject)&&!banks.has(key)){
      banks.set(key,import('./student-practice-bank.js?v=practice-16434bfe19')
        .then(m=>m.getPracticeBank(item.level,item.subject))
        .then(bank=>new Map(bank.topics.map(t=>[t.id,t.label.replace(/^\d+\.\s*/,'')])))
        .catch(()=>null));
    }
    const bank=await banks.get(key);
    return item.topics.map(id=>{
      if(item.subject==='Maths'&&/^arithmetic-[0-3]$/.test(id))return operations[Number(id.at(-1))];
      if(Object.hasOwn(sections,id))return sections[id];
      if(item.subject==='Writing'&&id==='custom')return 'Custom writing';
      return bank?.get(id)||readable(id);
    });
  }));
}

export async function topicRows(level, area, records, pieces=[]) {
  const rows = [], keys = new Map(), names = new Map();
  function add(id, label, href='', action='Practise', aliases=[]) {
    const row = {label,href,action,practice:empty(),test:empty(),full:empty()};
    rows.push(row);
    names.set(labelKey(label),row);
    for(const key of [id,...aliases])keys.set(key,row);
    return row;
  }
  if (area==='writing') {
    const page=writingPage(level);
    add('casual','Casual writing',page+'#casual','Write');
    if (level==='selective') add('guided','Guided writing',page+'#guided','Write');
    add('timed','Full writing',page+'#full','Open');
    if(level==='selective'){
      await import('./selective-writing-vocab-bank.js?v=practice-16434bfe19');
      for(const [id,,name] of window.SKILLUP_WRITING_VOCAB.topics)
        add(id,'Writing vocabulary · '+name,'selective-practice.html?stream=writing&view=practice&topic='+encodeURIComponent(id));
    }
  } else if (school(level) && area!=='thinking') {
    if(area==='maths') {
      await import('./maths-path.js');
      for (const {i,op,topic,href} of [...window.mathsPath(level),...window.extraMaths(level)]) {
        add('lesson.'+i+'.'+op,topic[0],href+'&mode=practice','Practise',['topic.'+i+'.'+paperId(op)]);
      }
    }
    const subject=subjects[area];
    const {getPracticeBank}=await import('./student-practice-bank.js?v=practice-16434bfe19');
    const {topics}=await getPracticeBank(level,subject);
    for(const {id,label} of topics) {
      let name=label.replace(/^\d+\.\s*/,'');
      if(area==='maths') {
        const arithmetic=/^arithmetic-([0-3])$/.exec(id);
        if(arithmetic)name=operations[Number(arithmetic[1])];
        if(['g2add2','simple-addition'].includes(id)||/^Addition to /i.test(name))name='Addition';
        if(id==='g2subtract2'||/^Subtraction to /i.test(name))name='Subtraction';
      }
      const row=names.get(labelKey(name))||add(id,name,practiceLink(level,subject,id));
      if(area==='maths'&&reasoningIds.has(id))row.reasoning=true;
      keys.set(id,row);
      keys.set('hash.'+paperId(id),row);
      if(area==='science'){
        keys.set('hash.'+paperId(label),row);
        keys.set('hash.'+paperId(name),row);
        keys.set(name,row);
      }
      if(area==='maths'&&operations.includes(name))keys.set(name.toLowerCase(),row);
      if(area==='knowledge')keys.set('unit.'+id.slice(3),row);
    }
    if(area==='maths')add('mixed','Mixed maths','maths-practice.html?grade='+level+'&mode=test','Open test');
    if(area==='science')add('mixed','Mixed science','science-practice.html?year='+level+'&mode=test','Open test',['hash.'+paperId('mixed')]);
    if(area==='english')add('year','Full English test','english-practice.html?grade='+level+'#english-test-start','Open test');
  } else if(area==='english' && level.startsWith('n')) {
    const settings='year='+level[1]+'&exam=naplan';
    add('reading','Reading','subject.html?subject=reading&'+settings);
    add('grammar','Grammar','grammar.html?'+settings);
    add('spelling','Spelling','spelling.html?'+settings);
  } else if (area==='maths') {
    const {sections}=await examMaths[level]();
    const base=level==='selective'?'selective-practice.html?stream=math&':
      level==='oc'?'oc-practice.html?':'naplan-practice.html?year='+level[1]+'&';
    for (const [,group] of sections) for (const [title,,focus] of group) {
      for (const [id,part] of Object.entries(focus)) {
        add(id,title+(part?' · '+part:''),base+'topic='+encodeURIComponent(id)+'&view=practice');
      }
    }
    add('mixed','Mixed maths',base+'topic=mixed&view=mock','Open test');
  } else if (area==='combined') {
    add('mixed','Full OC exam','oc-mock.html','Open');
  } else if (area==='thinking' && school(level)) {
    const maths=await topicRows(level,'maths',records);
    rows.push(...maths.filter(r=>r.reasoning||/patterns|challenge problems|multi-step challenges/i.test(r.label)));
  } else if (area==='thinking') {
    await import('./selective-thinking-bank.js?v=practice-16434bfe19');
    const base='selective-practice.html?stream=thinking&'+(level==='oc'?'exam=oc&':'');
    for(const [id,,name] of window.SKILLUP_THINKING.topics)add(id,name,base+'view=practice&topic='+id);
    add('mixed','Mixed thinking skills',base+'view=mock','Open test');
  } else if (area==='english' && ['oc','selective'].includes(level)) {
    await import('./selective-reading-bank.js?v=practice-16434bfe19');
    const base=level==='selective'?'selective-reading-practice.html?':'selective-practice.html?exam=oc&stream=reading&';
    for(const [i,[id,,name]] of window.SKILLUP_READING.topics.entries())
      add(id,name,base+'topic='+id+'&view=practice','Practise',['reading.'+level+'.'+i]);
    for(const name of ['Grammar','Spelling','Vocabulary'])
      add(name.toLowerCase(),name,name.toLowerCase()+'.html?exam='+level);
    add('mixed','Mixed reading',base+'topic=mixed&view=mock','Open test',['reading.'+level+'.9']);
    if (level==='selective') {
      const {FULL_READING_PAPERS}=await import('./selective-reading-full.js?v=2');
      for(const {id,title} of FULL_READING_PAPERS)
        add('full-reading.'+id,'Full test '+id.slice(2)+' · '+title,base+'topic=mixed&view=full&paper='+id,'Open');
    }
  }
  if((area==='thinking'||area==='maths')&&['5','6','selective'].includes(level)){
    const bank=(level==='selective'?'S':level)+(area==='thinking'?'T':'M');
    for(let n=1;n<=advancedSizes[bank];n++){
      add('advanced.v1.'+bank+'.'+n,'Advanced '+(area==='thinking'?'logic':'maths')+' · Set '+n,
        'advanced-challenge.html?bank='+bank+'&set='+n);
    }
  }
  for (const r of records) {
    if(!r.finished || r.course!==level || r.subject!==area || !modes.includes(r.mode))continue;
    const id=r.topic.replace(/\.(quality1|sep2|think[34]|arith[23]|oc2|sg2)$/,'')
      .replace(/^(ac[134]:|oc2:)/,'').replace(/^(mix|5|6):/,'');
    let row=keys.get(id);
    const skill=/^(reading|spelling|grammar|vocabulary)\.([^.]+)\.(\d+)$/.exec(id);
    if(skill&&!row) {
      if(skill[2]===level)row=keys.get(skill[1]+':'+skill[3]);
      if(!row&&!school(level))row=keys.get(skill[1]);
    }
    const yearPaper=/^year\.\d+\.(.+)$/.exec(id);
    if(yearPaper)row=keys.get(yearPaper[1]==='mixed'?'mixed':'hash.'+yearPaper[1]);
    if(id.startsWith('timed.sg2.'))row=keys.get('hash.'+id.split('.').at(-1));
    if(area==='writing' && /^(K|[1-6]|naplan[35]|selective|oc|guided)\.\d+$/.test(id)) {
      const [grade,n]=id.split('.');
      const activity=Number(n);
      const guided=grade==='guided'||(grade==='selective'&&activity>=300&&activity<600);
      const kind=r.mode==='full'?'timed':guided?'guided':'casual';
      const piece=pieces.find(p=>p.grade===grade&&p.activity===activity&&Boolean(p.deadline_ms)===(kind==='timed'));
      if(piece){
        const name=guided?'Guided':kind==='timed'?'Full':'Casual';
        const key=kind+':'+id;
        row=keys.get(key)||add(key,name+' · '+piece.topic,writingRoute(piece).href,'Open');
      }else{
        if(!keys.has(kind))add(kind,'Guided writing',writingRoute({grade,activity}).href,'Open');
        row=keys.get(kind);
      }
    }
    if(!row) {
      let title=readable(id),url='';
      const sub=/^(grammar|reading|vocabulary|spelling)\.(.+)\.(\d+)$/.exec(id);
      if(sub)title=readable(sub[1])+' · Topic '+(Number(sub[3])+1);
      if(/^unit\.\d+$/.test(id)) {
        title=subjects[area]+' · Unit '+id.slice(5);
        url=(area==='science'?'science':'general-knowledge')+'.html?year='+level+'&unit='+id.slice(5)+'&mode=practice';
      }
      if(/^topic\.\d+/.test(id))title='Topic '+(Number(id.split('.')[1])+1);
      if(/^advanced\./.test(id))title='Advanced challenge · Set '+id.split('.').at(-1);
      if(id==='mixed')title='Mixed topics';
      if(!url&&school(level)){
        if(area==='maths')url='maths-practice.html?grade='+level;
        if(area==='english')url='english-practice.html?grade='+level;
        if(area==='science')url='science.html?year='+level;
        if(area==='knowledge')url='general-knowledge.html?year='+level;
      }
      if(!url&&['selective','oc'].includes(level))url=level+'.html';
      if(!url&&level.startsWith('n'))url='naplan.html';
      row=add(id,title,url,'Open');
    }
    row[r.mode].finished+=r.finished;
  }
  // Writing mode links are shortcuts when individual saved prompts are present.
  if(area==='writing'&&pieces.length){
    for(const key of ['casual','guided','timed']){
      const group=keys.get(key);
      if(group && [...keys.keys()].some(id=>id.startsWith(key+':')) && modes.every(m=>group[m].finished===0))
        rows.splice(rows.indexOf(group),1);
    }
  }
  return rows;
}

export function suggestion(rows) {
  const options=rows.filter(r=>r.href&&r.action==='Practise');
  const completions=r=>r.practice.finished;
  if(!options.length)return;
  const least=Math.min(...options.map(completions));
  const most=options.reduce((a,b)=>completions(a)>=completions(b)?a:b);
  const difference=completions(most)>least;
  const pairs={Addition:'Subtraction',Subtraction:'Addition',Multiplication:'Division',Division:'Multiplication'};
  // Prefer the related operation when it is amongst the least practised.
  const paired=options.find(r=>completions(r)>least&&options.some(x=>x.label===pairs[r.label]&&completions(x)===least));
  const focus=paired||most;
  const next=options.find(r=>r.label===pairs[focus.label]&&completions(r)===least)||options.find(r=>completions(r)===least);
  return {next,previous:difference?focus:null,count:completions(focus)};
}
