(() => {
'use strict';
const sounds={
 K:'LIV-ing|SHEL-tuh|ub-ZURV|WIND|WAW-tuh-proof|FLOHT|PUSH|SHAD-oh|WIND|URTH-kwayk|BUSH-fy-uh|FLUD|SHAYD|ig-ZAWST',
 1:'STEM|FEE-chuh|TEKS-chuh|SEE-zun|ub-ZORB|VY-brayt|SUR-fiss|DYE-uh-ree|SY-klohn|BAYS|FYOO-ul|SOHK|AT-muh-sfeer|ih-MISH-un',
 2:'LYFE SY-kul|HAB-ih-tat|SIV|MELT|mag-NET-ik|RUN-off|FAYZ|FAIR test|EYE-wawl|SIZE-mik wayv|EM-buh|FLASH flud|KLY-mut|KAR-bun mon-OK-side',
 3:'klas-ih-fih-KAY-shun|kun-SYOO-muh|GAS|TEM-pruh-chuh|oh-PAYK|ri-PEL|SY-kul|VAIR-ee-uh-bul|HUH-ri-kun|SIZE-muh-gram|FYOO-ul kon-tin-YOO-ih-tee|RUN-off|GREEN-house ih-FEKT|MOL-ih-kyool',
 4:'ZY-lum|ub-ZORP-shun|FOOD chayn|kon-den-SAY-shun|in-syuh-LAY-shun|SUR-kit|ih-ROH-zhun|SPAN|TRAK|FAWLT|hyoo-MID-uh-tee|GAYJ|EN-uh-jee BAL-uns|ih-MISH-un FAK-tuh',
 5:'dis-PUR-sul|FLOH-em|sur-kyuh-LAY-shun|fil-TRAY-shun|PAR-uh-lel|OR-bit|WOT|OUT-ly-uh|STORM surj|PEE wayv|FY-uh frunt|DIS-charj|TEM-pruh-chuh uh-NOM-uh-lee|KIL-uh-wot OW-uh',
 6:'res-puh-RAY-shun|by-oh-dye-VUR-sih-tee|kon-suh-VAY-shun of mass|ih-FISH-un-see|MOH-ment|KLY-mut|LYFE SY-kul kost|kun-FOWN-duh|pruh-POR-shun|uh-RY-vul tym|FY-uh weth-uh|RUN-off koh-uh-FISH-unt|RAY-dee-uh-tiv im-BAL-uns|kon-sun-TRAY-shun'
};
const sources=[
 ['Geoscience Australia','https://www.ga.gov.au/education/natural-hazards/tsunami','Explore with pictures and models. Follow official warnings with an adult.'],
 ['Bureau of Meteorology','https://www.bom.gov.au/resources/learn-and-explore/severe-weather-knowledge-centre','Use records and pictures indoors. Never go out to observe a storm.'],
 ['Air Quality NSW','https://www.airquality.nsw.gov.au/health-advice/air-quality-categories','Use official categories for real air quality advice. Our examples are invented.'],
 ['CSIRO','https://www.csiro.au/en/research/environmental-impacts/climate-change/climate-change-qa/how-do-greenhouse-gases-warm-the-planet','Model values help us test an idea. They are not forecasts.'],
 ['ARENA','https://arena.gov.au/renewable-energy/battery-storage/','Use the on-screen models only. Leave batteries and wiring to adults.'],
 ['Sydney Water','https://www.sydneywater.com.au/content/dam/sydneywater/documents/education/drinking-water-filtration-new-template.pdf','Work with a grown-up. Never drink water from an experiment.'],
 ['Reef Authority','https://www.gbrmpa.gov.au/sites/default/files/2024-02/Reef%20Authority-Factsheet-coral-bleaching.pdf','Our invented counts illustrate survey methods.'],
 ['Australian biodiversity','https://www.dcceew.gov.au/environment/biodiversity/threatened/species','Observe from a distance and leave wildlife undisturbed.'],
 ['Healthdirect Australia','https://www.healthdirect.gov.au/anatomy/immune-system','Use the supplied examples. They are for learning about body systems.'],
 ['Science Learning Hub','https://www.sciencelearn.org.nz/resources/3019-acids-and-bases-introduction','Use the model cards only. Do not mix, smell or taste chemicals.'],
 ['Science Learning Hub','https://www.sciencelearn.org.nz/resources/1602-electricity-and-sensors','Use screen circuits only. Keep away from sockets and loose batteries.'],
 ['Geoscience Australia','https://www.ga.gov.au/scientific-topics/dea/dea-data-and-products/dea-bushfire-burnt-area-nrt-services','Use the example data. A model prediction needs checking.']
];
function resource(u){return sources[Number(u.topic.slice(2))-1]}
function figure(u,i,open,html){
 const answer=u.results[u.order[i]];
 return '<div class="sd-case">'+(document.body.classList.contains('s4')?'':'<img class="sd-banner" alt="" src="'+window.SciencePicture(u.topic)+'">')+
 '<svg class="sc-model hz-figure" viewBox="0 0 360 44" aria-hidden="true">'+u.conditions.map((s,j)=>'<rect x="'+(j*120+3)+'" y="5" width="114" height="34" rx="12" fill="'+(i===j?'#006a64':'#d6ebec')+'"/><text x="'+(60+j*120)+'" y="28" text-anchor="middle" font-size="18" fill="'+(i===j?'white':'#174067')+'">'+String.fromCharCode(65+j)+'</text>').join('')+'</svg>'+
 '<strong>'+html(u.conditions[i])+'</strong> → '+(open?html(answer):'?')+'</div>';
}
async function open(ctx){
 const {main,year,course,hub,label,params,link,html,shuffle,words,pairFor,save,get}=ctx;
 const grade=Number(year)||0;
 const photos=window.ScienceGallery?.enable(year);
 const labs=window.ScienceExperiments.labs;
 const pages={labs:'Experiments',field:'Field notebook',dictionary:'Science words',review:'Revision',exam:'Year exam'};
 if(grade>=4)pages.challenge='Olympiad challenges';
 const requested=params.get('studio');
 const page=Object.hasOwn(pages,requested)?requested:'labs';
 const url=key=>hub+'&studio='+key;
 document.querySelector('.science-hero').hidden=true;
 main.classList.add('sc','sc-unit');
 document.title=label+' · '+pages[page]+' | Acorn & Shine';
 main.innerHTML=link(hub,'← '+label+' Science')+'<h1>'+pages[page]+'</h1><nav class="sc-row" aria-label="Science workshop">'+Object.entries(pages).map(([k,v])=>link(url(k),v,k===page?'primary':'')).join('')+'</nav><section id="sd-work" class="sc-card"></section>';
 const area=main.querySelector('#sd-work');
 const details=(name,body)=>'<details class="sc-word"><summary>'+html(name)+'</summary>'+body+'</details>';
 const source=n=>'<a class="sc-link" target="_blank" rel="noopener" href="'+sources[n][1]+'">'+sources[n][0]+' ↗</a>';
 if(page==='labs'){
  const i=Number(params.get('ex'))-1;
  if(labs[i]&&labs[i][0]<=grade){
    window.ScienceExperiments.render(i,area,year,link,hub,html);
    if(photos)area.insertAdjacentHTML('afterbegin',photos.view(photos.labKeys[i]));
    return;
  }
  area.innerHTML='<h2>What will change?</h2><p>Choose an experiment, change one setting and predict the result. Compare your trials on a graph.</p><div class="sd-shelf">'+labs.map(([min,name,topic],j)=>grade<min?'':'<a href="'+html(url('labs')+'&ex='+(j+1))+'">'+(photos?photos.image(photos.labKeys[j],true,true):'<img alt="" src="'+window.SciencePicture(topic)+'">')+'<small>EX-'+String(j+1).padStart(2,'0')+'</small><h3>'+name+' →</h3></a>').join('')+'</div>';
 }else if(page==='dictionary'){
  const sorted=course.units.map((u,i)=>[u,i]).sort(([a],[b])=>a.word.localeCompare(b.word));
  area.innerHTML='<label>Find a word <input id="sd-search" type="search" placeholder="Type a term"></label><p>Say the parts in capitals a little more strongly.</p>'+sorted.map(([u,i])=>details(u.word+' · '+(u.sound||sounds[year].split('|')[i]),(photos?photos.image(photos.unitKey(i+1),true):'')+'<p>'+html(u.meaning)+'</p>'+link(hub+'&unit='+(i+1),u.title))).join('')+'<p hidden>No matching terms.</p>';
  area.querySelector('input').oninput=e=>{
   const term=e.target.value.toLowerCase().trim();
   let found=0;
   area.querySelectorAll('details').forEach((el,j)=>{el.hidden=!sorted[j][0].word.toLowerCase().includes(term);if(!el.hidden)found++});
   area.lastElementChild.hidden=!!found;
  };
 }else if(page==='field'){
  
 const {practical,studies}=await acornDraw({kind:'science-work',year,unit:0,activity:page,level:0});
 const [name,method,prompt,guide]=practical;
  area.innerHTML=(photos?photos.view(photos.field):'')+'<small>WORK WITH AN ADULT · DO NOT TASTE EXPERIMENT MATERIALS</small><h2>'+name+'</h2><p>'+method+'</p><h3>'+prompt+'</h3>'+details('Plan a fair test',guide)+
  '<label for="sd-note">My prediction, observations and conclusion</label><textarea id="sd-note" rows="4" maxlength="1500"></textarea><button id="sd-save">Save on this device</button> <span role="status"></span><h2>Australian case studies</h2><p>Use the invented examples below to investigate real Australian science projects.</p>'+
  studies.filter(s=>s[0]<=grade).map(([,title,n,q,a])=>'<h3>'+title+'</h3>'+(photos?photos.view(({5:'filter',6:'reef',2:'sensor',11:'satellite'})[n]):'')+'<p>'+q+'</p>'+details('Discuss the evidence',a)+source(n)).join('');
  const note=area.querySelector('textarea');
  note.value=get('field')||'';
  area.querySelector('#sd-save').onclick=()=>area.querySelector('[role="status"]').textContent=save('field',note.value)?'Saved here.':'Storage unavailable.';
 }else if(page==='challenge'){
  area.innerHTML='<small>EXTENSION · ORIGINAL PROBLEMS</small><h2>Can you justify your answer?</h2>'+(await acornDraw({kind:'science-work',year,unit:0,activity:page,level:0})).map(([name,q,a,why],i)=>'<h3>'+(i+1)+' · '+name+'</h3>'+(photos?photos.view(photos.challenges[i]):'')+'<p>'+q+'</p><label>Your reasoning<textarea rows="2" maxlength="800"></textarea></label>'+details('Check your reasoning','<b>'+a+'</b> · '+why)).join('');
 }else{
  const exam=page==='exam';
  function start(){
   area.innerHTML=(photos?photos.view('microscope'):'')+'<h2>'+course.units.length+' questions · one per unit</h2><p>'+(exam?'Answer all questions, then submit to review your work. Stay on this page until you finish.':'Choose a level and see feedback as you work.')+'</p>'+
    (exam?'<button class="primary" data-level="3">Start year exam</button>':'<div class="sc-row">'+['Easy · predict','Medium · work backwards','Hard · explain','Challenge · check claims'].map((s,i)=>'<button data-level="'+i+'">'+s+'</button>').join('')+'</div>')+
    (exam&&get('year-best-'+course.units.length)!==null?'<p>Best on this device · '+html(get('year-best-'+course.units.length))+'/'+course.units.length+'</p>':'');
   area.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>run(Number(b.dataset.level)));
  }
  async function run(level){
   const qs=await acornDraw({kind:'science-work',year,unit:0,activity:page,level});
   let at=0;
   function show(){
    const r=qs[at],feedback=!exam&&r.pick!==undefined;
    area.innerHTML=(photos?photos.lesson(r.j+1,r.ref):'')+'<small>QUESTION '+(at+1)+' OF '+qs.length+'</small><h2>'+html(r.q)+'</h2><div class="sc-options">'+r.options.map((s,i)=>'<button data-pick="'+i+'" aria-pressed="'+(r.pick===s)+'" '+(feedback?'disabled':'')+'>'+html(s)+'</button>').join('')+'</div>'+
     (feedback?'<p class="sc-result">'+(r.pick===r.correct?'Correct. ':'Look again. ')+html(r.explain)+'</p>':'')+
     '<div class="sc-row"><button id="sd-back" '+(!at?'disabled':'')+'>Back</button><button id="sd-next" class="primary" '+(r.pick===undefined?'disabled':'')+'>'+(at===qs.length-1?(exam?'Submit exam':'Finish revision'):'Next')+'</button></div>';
    area.querySelectorAll('[data-pick]').forEach(b=>b.onclick=async()=>{if(!exam&&!await acornMark(r,r.options[Number(b.dataset.pick)]))return;r.pick=r.options[Number(b.dataset.pick)];show();area.querySelector('[data-pick="'+b.dataset.pick+'"]').focus()});
    area.querySelector('#sd-back').onclick=()=>{at--;show()};
    area.querySelector('#sd-next').onclick=()=>{if(++at<qs.length)show();else finish()};
   }
   async function finish(){if(exam&&!await acornSubmit(qs,qs.map(r=>r.pick)))return;
    const score=qs.filter(r=>r.pick===r.correct).length,key='year-best-'+qs.length;
    if(exam)save(key,Math.max(score,Number(get(key))||0));
    area.innerHTML='<h2>'+score+' out of '+qs.length+'</h2><button id="sd-again">New set</button><h3>Review your answers</h3>'+qs.map((r,i)=>details((i+1)+' · '+(r.pick===r.correct?'Correct':'Revisit')+' · '+course.units[r.j].title,'<p>'+html(r.q)+'</p><p>Your answer · '+html(r.pick)+'</p><b>Answer · '+html(r.correct)+'</b><p>'+html(r.explain)+'</p>'+link(hub+'&unit='+(r.j+1),'Revisit unit'))).join('');
    area.querySelector('#sd-again').onclick=start;
   }
   show();
  }
  start();
 }
}
window.ScienceWorkshop={open,resource,figure};
})();

