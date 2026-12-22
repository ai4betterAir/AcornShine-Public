// Optional workshops on the existing subject pages. All examples and classroom counts are original.
(() => {
  const main=document.querySelector('main');
  const year=document.body.dataset.mathsYear;
  const subject=document.body.dataset.subject;
  const grade=Number(year)||0;
  if(!main||!year)return;
  const path='subject.html?year='+year+'&subject='+subject;
  const library=document.createElement('section');
  library.className='as-sets';
  const make=(tag,text,parent=library,cls='')=>{
    const node=document.createElement(tag);
    node.textContent=text;
    if(cls)node.className=cls;
    parent.append(node);
    return node;
  };
  const link=(title,href,parent)=>{const node=make('a',title,parent);node.href=href;return node};
  const button=(text,run,parent,cls='')=>{
    const b=make('button',text,parent,cls);
    b.type='button'; b.onclick=run;
    return b;
  };
  const read=(parent,text)=>{
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    const control=button('Listen',()=>{
      const stop=control.textContent==='Stop';
      speechSynthesis.cancel();
      if(stop){control.textContent='Listen';return}
      const utterance=new SpeechSynthesisUtterance(text);
      utterance.lang='en-AU';utterance.rate=grade<3?.82:.94;
      utterance.onend=utterance.onerror=()=>control.textContent='Listen';
      control.textContent='Stop';speechSynthesis.speak(utterance);
    },parent,'as-quiet');
  };
  const shuffle=values=>{
    const out=values.slice();
    for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
    return out;
  };
  function section(id,title,sub){
    library.id=id;
    make('h2',title);
    make('p',sub);
    const list=make('div','',library,'as-list');
    const hero=main.querySelector('.maths-hero,.kh-hero');
    if(hero)hero.after(library);else main.prepend(library);
    return list;
  }
  const english=(kind,i)=>'english-practice.html?grade='+year+'&skill='+kind+'&activity='+i+'&mode=explore';
  if((subject==='english'||subject==='reading')&&[1,3,4,5,6].includes(grade)){
    const list=section('collection',subject==='reading'?'Read closely':'English workshops',
      grade<4?'Read a story, look for clues and explain how you know.':'Explore extended texts, compare evidence and read between the lines.');
    const first={1:10,3:9,4:17,5:9,6:33}[year];
    const titles={
      1:['The runaway ball','Two lunches','First flight','The last page','The hat','The party','The kitten','A nest','After rain','Block town'],
      3:['The watering team','A strong fold','The bookmark','The old crossing','Platform three','Birdwatch','A duet','After the storm'],
      4:['The second whistle','A library with muddy boots','The creek keeps a list','The empty patch'],
      5:['A ticket for the last row','Before we buy another bench','Night shift at the bakery','The moth count','The wrong north','Three bridges','The photograph','Refill station'],
      6:['The line across the bay','Instructions for packing a room','The price of a quiet minute']
    }[year];
    titles.forEach((t,i)=>link(t,english('reading',first+i),list));
    if(subject==='english'&&[1,3,5].includes(grade)){
      make('h3','Grammar and spelling');
      const menu=make('div','',library,'as-list');
      const skills=grade===5?['Adverbial clauses','Cause and time','Agreement across noun groups','Reporting speech','Agency and voice','Certainty and obligation','Interrupting information','Verb groups and time','Editing for economy']:
        ['Describing words','Who or what?','Questions and statements','One or more','Yesterday and today','Where did it happen?','Word order',grade===1?'Joining two animals':'Pronouns for pairs'];
      if(grade===3)skills.push('How an action happens','One owner or many?');
      skills.push('Mixed editing practice');
      const additional = {
        1: ["Names begin with capitals", "A or an?", "More than one", "It or they?", "Who owns it?", "Words that tell when", "And joins things", "Asking where", "Action words"],
        3: ["Build a noun group", "Pronouns after a verb", "Link events in time", "Future verb groups", "Speaking directly", "Commands and questions"],
        5: ["Conditions and exceptions", "Cohesion across sentences", "Whose and who’s", "Relative clauses", "Possession in a group", "Past participles in context", "Attach the opening phrase", "Reporting with precision"]
      };
      skills.push(...additional[grade]);
      skills.forEach((t,i)=>link(t,english('grammar',({1:9,3:11,5:10})[year]+i),menu));
      link('Spelling · 9 sets of 10 words',english('spelling',1)+'&word=1',menu);
    }
    // Keep the subject's main lesson choices first. Open the library directly via the shortcut.
    main.append(library);
    const bar=main.querySelector('.maths-actions');
    if(bar)link('New workshops ↓','#collection',bar).className='maths-button maths-secondary';
  }else if(subject==='maths'&&grade===4){
    const list=section('extension','Optional extension · Year 4','Try these Stage 3 skills when you are ready. They are separate from mixed core practice.');
    const keys=['unlike','places','decimalops'];
    const cards=Array.from(main.querySelectorAll('a.maths-topic'));
    for(const a of cards){
      const op=new URL(a.href).searchParams.get('op');
      if(keys.includes(op)){
        const item=link(a.querySelector('h3').textContent,a.href,list);
        // The homepage activity control changes each original card's destination.
        new MutationObserver(()=>item.href=a.href).observe(a,{attributes:true,attributeFilter:['href']});
        a.hidden=true;a.style.setProperty('display','none','important');
      }
    }
    main.append(library);
    link('Extension sets ↓','#extension',main.querySelector('.maths-actions')).className='maths-button maths-secondary';
  }else if(subject==='maths'&&grade===6){
    const list=section('extension','Optional extension · Year 6','Go beyond the core course. Each set has a worked example, ten questions and a review.');
    main.append(library);
    link('Extension sets ↓','#extension',main.querySelector('.maths-actions')).className='maths-button maths-secondary';
    const sets={
      interest:['Simple interest','Calculate interest on the original amount each year. At 4% per year, $300 earns $12 a year. Over three years that is $36 in interest. The final balance is $336.'],
      notation:['Scientific notation','A number from 1 up to, but below, 10 is multiplied by a power of ten. For example, 7 × 10^4 means 7 × 10,000, which is 70,000.'],
      circles:['Circumference and area','For a circle with radius 5 cm, use π ≈ 3.14. Distance around the edge is 2 × 3.14 × 5 = 31.40 cm. Area inside is 3.14 × 5 × 5 = 78.50 cm².'],
      surface:['Surface area','A closed box has three pairs of equal faces. For a 3 cm by 4 cm by 5 cm box, add twice each area. 2 × (12 + 15 + 20) = 94 cm².']
    };
    for(const [id,[title,notes]] of Object.entries(sets))card(list,id,title,[notes],[],(test,seed)=>acornDraw({kind:'study',year,unit:0,subject,topic:id,test,seed}));
 }else if(['general-knowledge','science'].includes(subject)){
    const list=section('country','First Nations perspectives','Learn from public accounts of Aboriginal and Torres Strait Islander knowledge. Each story belongs to a particular place and community.');
    for(const [id,topic] of Object.entries(countrySets(subject))){
      const [title,notes,source,rows]=topic;
      card(list,id,title,notes,source,(test,seed)=>acornDraw({kind:'study',year,unit:0,subject,topic:id,test,seed}));}
  }else return;
  const css=document.createElement('link');
  css.rel='stylesheet';css.href='css/study-sets.css?v=1';document.head.append(css);
  if(location.hash==='#'+library.id)requestAnimationFrame(()=>library.scrollIntoView());
  const requested=new URLSearchParams(location.search).get('set');
  if(requested)Array.from(library.querySelectorAll('[data-set]')).find(b=>b.dataset.set===requested)?.click();

  function card(list,id,title,notes,source,bank){
    const open=button(title,()=>{
      const dialog=make('dialog','',library,'as-study');
      dialog.setAttribute('aria-label',title);
      const header=make('div','',dialog,'as-row');
      make('strong',title,header);
      button('Close',()=>dialog.close(),header,'as-quiet');
      const body=make('div','',dialog,'as-body');
      const stop=()=>window.speechSynthesis?.cancel();
      dialog.onclose=()=>{stop();dialog.remove();open.focus()};
      function reset(){
        stop();body.replaceChildren();dialog.scrollTop=0;
      }
      function lesson(){
        reset();
        make('h3',source.length?'Read and explore':'Worked example',body);
        for(const p of notes)make('p',p,body);
        read(body,notes.join(' '));
        if(source.length)link('Source · '+source[0],source[1],body).target='_blank';
        const row=make('div','',body,'as-row');
        button('Practice',()=>start(false),row);
        button('Test',()=>start(true),row,'as-quiet');
      }
      async function start(test,restart=false){
        reset();make('p','Preparing questions…',body);
        let qs;
        const account=test?await YearTests.open(year,subject==='general-knowledge'?'knowledge':subject,'workshop.'+YearTests.hash(id),body,restart):null;
        try{
          const rows=await bank(test,account?.seed);
          qs=account?account.draw(()=>shuffle(rows)):shuffle(rows);
          account?.attach(qs.map(q=>[q.text,q.choices]));
          account?.saved?.answers.forEach((v,j)=>{if(v!=null)qs[j].pick=qs[j].choices[v]});
        }catch(e){reset();make('p','The set could not load. Check your connection and try again.',body);button('Try again',lesson,body);return}
        let i=account?.saved?.position||0;
        function checkpoint(score=null){
          account?.save(qs.map(q=>q.pick==null?null:q.choices.indexOf(q.pick)),Math.min(i,qs.length-1),score);
        }
        function display(){
          checkpoint();
          reset();
          const q=qs[i];
          make('small',(test?'Test':'Practice')+' · '+(i+1)+' of '+qs.length,body);
          make('h3',q.text,body);
          const controls=make('div','',body,'as-answers');
          const feedback=make('p','',body);feedback.setAttribute('role','status');
          const row=make('div','',body,'as-row');
          const action=button(i+1<qs.length?'Next':test?'Submit test':'See results',()=>++i===qs.length?finish():display(),row);
          action.disabled=q.pick==null;
          if(source.length){
            const hint=make('details','',body);
            make('summary','Read the text again',hint);
            for(const p of notes)make('p',p,hint);
          }
          read(body,[q.text,...q.choices].join('. '));
          for(const c of q.choices){
            const b=button(c,async()=>{if(!test&&!await acornMark(q,c))return;
              q.pick=c;checkpoint();stop();action.disabled=false;
              for(const el of controls.children){
                el.setAttribute('aria-pressed',String(el===b));
                if(!test){el.disabled=true;el.classList.toggle('right',el.textContent===q.answer)}
              }
              if(!test)feedback.textContent=(q.pick===q.answer?'Correct. ':'Answer · '+q.answer+'. ')+q.explanation;
            },controls);
            b.setAttribute('aria-pressed',String(q.pick===c));
          }
          if(!test && i%2 && subject==='maths'){
            if(!q.markId)window.ResponseLab?.attach(controls,null,q.answer,q.text,'maths',{values:q.choices});
          }
          if(!test && subject==='science' && i===qs.length-1){
            window.ResponseLab?.evidence(body,{key:'country:'+id,prompt:q.text+' Explain why, using the reading.',science:true,model:q.answer,clue:q.explanation});
          }
          controls.firstChild.focus({preventScroll:true});
        }
        async function finish(){if(test&&!await acornSubmit(qs,qs.map(q=>q.pick)))return;
          reset();const score=qs.filter(q=>q.pick===q.answer).length;checkpoint(score);if(account)button('New test',()=>start(true,true),body);
          make('h3',score+' out of '+qs.length,body);
          button('Back to lesson',lesson,body);
          for(const q of qs){
            const review=make('details','',body);
            make('summary',(q.pick===q.answer?'Correct · ':'Review · ')+q.text,review);
            make('p','Your answer · '+q.pick,review);
            make('p','Answer · '+q.answer+'. '+q.explanation,review);
          }
        }
        if(account?.complete)await finish();else display();
      }
      lesson();dialog.showModal();
    },list);
    open.dataset.set=id;
  }
  function countrySets(subject){return ({"1":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine the same patch of grass in two photos. In one it reaches your shoes. In the other it reaches your knees. What has changed?"],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","Imagine four small squares in a photo of the sea floor. Three have seagrass and one has sand only."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","Think of two ways to notice change. You can look at fruit. You can listen for an animal."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"2":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine the same patch of grass in two photos. In one it reaches your shoes. In the other it reaches your knees. What has changed?"],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","Imagine four small squares in a photo of the sea floor. Three have seagrass and one has sand only."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","Think of two ways to notice change. You can look at fruit. You can listen for an animal."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"3":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine a class field notebook. At the start of the month the grass is 30 cm high. At the end the same patch is 75 cm high. Rain fell on twelve days. These are invented practice observations."],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","In a classroom model, students look at the same ten squares of sea floor in two photos. Seagrass is visible in eight squares in May and six in June. These are invented counts, not a ranger report."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","The calendar places this time around April to June. A month is a useful guide. The plants and animals add information about what is happening on Country."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity.","The design won a competition in 1992. The Australian Government officially recognised the flag in 1995. The design and official recognition are separate events."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"4":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine a class field notebook. At the start of the month the grass is 30 cm high. At the end the same patch is 75 cm high. Rain fell on twelve days. These are invented practice observations."],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","In a classroom model, students look at the same ten squares of sea floor in two photos. Seagrass is visible in eight squares in May and six in June. These are invented counts, not a ranger report."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","The calendar places this time around April to June. A month is a useful guide. The plants and animals add information about what is happening on Country."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity.","The design won a competition in 1992. The Australian Government officially recognised the flag in 1995. The design and official recognition are separate events."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"5":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine a class field notebook. At the start of the month the grass is 30 cm high. At the end the same patch is 75 cm high. Rain fell on twelve days. These are invented practice observations.","The class also measured a sheltered patch. It grew from 40 cm to 65 cm. The two sites had different soil and light. These observations alone cannot explain the difference."],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","In a classroom model, students look at the same ten squares of sea floor in two photos. Seagrass is visible in eight squares in May and six in June. These are invented counts, not a ranger report.","Another team sampled twenty squares elsewhere in June and found seagrass in twelve. At both sites the students marked only whether seagrass was visible, not how dense it was."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","The calendar places this time around April to June. A month is a useful guide. The plants and animals add information about what is happening on Country.","A museum is preparing a display comparing calendars. Its team must label the community and place for each account and check what can be shared before using any further knowledge."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity.","The design won a competition in 1992. The Australian Government officially recognised the flag in 1995. The design and official recognition are separate events."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"6":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine a class field notebook. At the start of the month the grass is 30 cm high. At the end the same patch is 75 cm high. Rain fell on twelve days. These are invented practice observations.","The class also measured a sheltered patch. It grew from 40 cm to 65 cm. The two sites had different soil and light. These observations alone cannot explain the difference."],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","In a classroom model, students look at the same ten squares of sea floor in two photos. Seagrass is visible in eight squares in May and six in June. These are invented counts, not a ranger report.","Another team sampled twenty squares elsewhere in June and found seagrass in twelve. At both sites the students marked only whether seagrass was visible, not how dense it was."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","The calendar places this time around April to June. A month is a useful guide. The plants and animals add information about what is happening on Country.","A museum is preparing a display comparing calendars. Its team must label the community and place for each account and check what can be shared before using any further knowledge."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity.","The design won a competition in 1992. The Australian Government officially recognised the flag in 1995. The design and official recognition are separate events."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}},"K":{"science":{"seasons":["Season clues in Kakadu",["In Kakadu, Aboriginal Traditional Owners recognise six seasons. Rain, flowers and animals can all give clues. During Kudjewk, the monsoon season, there can be heavy rain and the grass grows tall.","Imagine the same patch of grass in two photos. In one it reaches your shoes. In the other it reaches your knees. What has changed?"],["Parks Australia · Seasons in Kakadu","https://kakadu.gov.au/plan/when-come/seasons/"]],"meadow":["Torres Strait · watching seagrass",["Torres Strait Islander rangers care for Sea Country. Their work includes checking seagrass, looking after turtles and dugongs and working on marine rubbish.","Imagine four small squares in a photo of the sea floor. Three have seagrass and one has sand only."],["Torres Strait Regional Authority · Rangers","https://www.tsra.gov.au/the-tsra/programs/environmental-management/rangers/"]]},"general-knowledge":{"dharawal":["D’harawal Country · a local calendar",["The D’harawal people are Aboriginal people in New South Wales. A public D’harawal calendar describes local signs of change. In the time of Marrai’gang, lilly pilly fruit ripens and the calls of quolls may be heard.","Think of two ways to notice change. You can look at fruit. You can listen for an animal."],["Bureau of Meteorology · D’harawal calendar","https://www.bom.gov.au/resources/indigenous-weather-knowledge/indigenous-seasonal-calendars/dharawal-calendar"]],"flag":["The Torres Strait Islander flag",["The late Bernard Namok designed the Torres Strait Islander flag. Its green bands stand for land. The blue centre stands for the sea. Black lines represent Torres Strait Islander people.","A white dhari, a dancer’s headdress, represents Torres Strait Islander culture. The flag is a symbol of identity and unity."],["AIATSIS · Torres Strait Islander flag","https://aiatsis.gov.au/explore/torres-strait-islander-flag"]]}}})[year][subject]}
})();
