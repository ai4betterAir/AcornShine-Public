// English subject homepages only. The existing course scripts supply all lesson URLs.
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  if (query.get('subject') !== 'english') return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'css/english-gallery.css?v=discover1';
  document.head.append(style);

  const years = [...'K123456'];
  const label = y => y === 'K' ? 'Kindergarten' : 'Year ' + y;
  const src = key => key.startsWith('@') ? 'assets/knowledge-home/' + key.slice(1) + '.webp' :
    key.startsWith('~') ? 'assets/science-k6/' + key.slice(1) + '.webp' :
    key.startsWith('+') ? 'assets/science-y4/' + key.slice(1) + '.webp' : 'assets/english-gallery/' + key + '.webp';
  const banner = year => src('cover-' + year);
  const intro = {
    K:'Meet the alphabet, listen for sounds and put your first words together.',
    1:'Play with sounds, build sentences and write a story of your own.',
    2:'Find patterns in words, follow story clues and share your ideas.',
    3:'Follow the clues in a story and build a paragraph around one big idea.',
    4:'Write dialogue, explore poetry and choose evidence to support an opinion.',
    5:'Connect ideas across paragraphs and find the right voice for your reader.',
    6:'Compare sources, shape an argument and edit your writing over four terms.'
  };
  // Reading comes first in the course data. Kindergarten moves its link after setup.
  const titles = {
    K:'nook apple tiles train capital stop draw',
    1:'garden kite bike letters diary listen question',
    2:'ship bridge hen boots marks note eraser shop rainbow sun run grow hat track open icecream mic',
    3:'clue bird cans puzzle tabs journal pencil',
    4:'gate rain bee roots key quill highlight spikes replay wave phones chain silk balance treasure map stage',
    5:'lantern span type oak wall pen glasses',
    6:'cover-library plane @archive @globe news @podium @memoir'
  };
  const prompts = {
    K:[
      'What sound starts “apple”?', 'Can you blend c, a and t?', 'Tell me what the train does.',
      'Which letter starts Ben’s name?', 'Where does the sentence end?', 'What would you write under your picture?'
    ],
    1:[
      'Can you finish “The kite…”?', 'Which word names a thing?', 'Which letters spell “cat”?',
      'What happens next in your story?', 'Can you hear the first sound in “dog”?', 'How do you end a question?'
    ],
    2:[
      'How could “and” join two ideas?', 'Which word describes the hen?', 'What letters make the long a in “rain”?',
      'Is it a question or an exclamation?', 'Write a note to a friend.', 'Can you find a mistake and fix it?',
      'What sound starts “shop”?', 'Which two words make “rainbow”?', 'When do you use “sun” or “son”?',
      'How do you say “run” in the past?', 'What’s the opposite of tiny?', 'Which words rhyme with “hat”?',
      'Who might have left these footprints?', 'What does an OPEN sign tell you?', 'Which flavour would you choose and why?',
      'Can you repeat the steps in order?'
    ],
    3:[
      'How would you tell this in the past?', 'Where should the speech marks go?', 'How does “make” become “making”?',
      'Which details belong together?', 'What reason would persuade a reader?', 'Does the verb match its subject?'
    ],
    4:[
      'How could you finish “Because it rained…”?', 'Which word tells us how the bee flies?', 'Can you spot a root word?',
      'How do you show who owns the key?', 'What detail would set the scene?', 'Could a clearer word replace two others?',
      'What changes if the race was yesterday?', 'What does “re-” add to “play”?', 'How do you choose between “sea” and “see”?',
      'How would you write this conversation?', 'Which phrase links your next idea?', 'What could you compare to silk?',
      'Which evidence supports the claim?', 'What clues tell you what’s inside?', 'How does a caption help the reader?',
      'How would you explain your idea aloud?'
    ],
    5:[
      'Which word signals a contrast?', 'Where does the opening phrase end?', 'How does “predict” become “prediction”?',
      'Does every detail support the main idea?', 'How would you write to the local council?', 'Can one strong verb replace a repeated phrase?'
    ],
    6:[
      'How does “although” change the sentence?', 'Do both verbs describe the same time?', 'What does “inter-” mean in “international”?',
      'When can a semicolon link two clauses?', 'Which evidence would convince your audience?', 'Can you express the same idea in fewer words?'
    ]
  };
  function picture(y,index) {
    const key = titles[y].split(' ')[index];
    return '<img class="eg-photo" width="376" height="248" alt="" decoding="async" ' +
      (index>4 ? 'loading="lazy" ' : '') + 'src="' + src(key) + '">';
  }
  const arrow = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  function el(tag,cls,text) {
    const node=document.createElement(tag);
    node.className=cls;
    if (text) node.textContent=text;
    return node;
  }
  function link(href,text,cls='') {
    const a=el('a',cls,text);
    a.href=href;
    return a;
  }
  function kindergarten(main) {
    const photos={
      abc:'cover-K',sounds:'listen',pairs:'capital',
      blend0:'puzzle',blend1:'hat',blend7:'~fan',blend3:'dog',blend4:'pig',blend5:'hen',
      blend6:'sun',blend2:'cat',blend8:'kite',pictures:'rabbit',phrases:'@apples',read:'nook',
      ideas:'train',names:'letters',dots:'stop',write:'draw'
    };
    const keys='apple ball cat dog egg fish goat hat bee jar key +leaf @moon nose octopus pig @crown rabbit sun tiger rain violin @whale box yarn zebra';
    keys.split(' ').forEach((key,i)=>photos[String.fromCharCode(97+i)]=key);
    for (const card of main.querySelectorAll('.ke-grid a')) {
      const unit=new URL(card.href).searchParams.get('unit');
      const tag=card.querySelector(':scope > span');
      if(!tag || !photos[unit]) continue;
      const img=el('img','eg-small');
      img.alt='';
      img.loading='lazy';
      img.width=376;
      img.height=248;
      img.src=src(photos[unit]);
      tag.replaceWith(img);
    }
  }
  function render() {
    const main=document.querySelector('main.maths-main');
    const y=document.body.dataset.mathsYear;
    if(!main || !years.includes(y) || main.classList.contains('eg-ready')) return;
    const find=s=>main.querySelector(s);
    const original=find('.maths-hero');
    const reading=find('#english-reading');
    const library=find('#topics');
    const list=find('.maths-topics');
    const practice=find('.maths-practice');
    const cards=[...list.querySelectorAll('a:not(#english-reading)')];
    if(!reading || cards.length!==prompts[y].length) return;
    main.classList.add('eg-ready');
    document.body.classList.add('eg-home');
    document.querySelector('meta[name="description"]').content=intro[y];
    const hero=el('section','eg-banner');
    const tools=el('nav','eg-tools');
    tools.setAttribute('aria-label','English collections');
    original.before(hero,tools);
    const name=label(y);
    hero.innerHTML='<img class="eg-scene" width="760" height="248" alt="" fetchpriority="high" src="'+banner(y)+'">'+
      '<div class="eg-copy"><div class="eg-crumb"><a href="index.html">Home</a> / <a href="learn.html?year='+y+'">'+name+'</a> / English</div>'+
      '<h1>'+name+' <span>English</span></h1><p>'+intro[y]+'</p><div class="eg-start"></div></div>';
    const picker=el('select','eg-year');
    picker.setAttribute('aria-label','Choose year');
    for(const year of years) picker.add(new Option(label(year),year));
    picker.value=y;
    picker.onchange=()=>location.assign('subject.html?year='+picker.value+'&subject=english');
    const start=y==='K' && find('.maths-actions .maths-primary');
    const primary=link(start ? start.href : '#topics',start ? start.textContent.split(' · ')[0] : 'Choose a topic');
    primary.insertAdjacentHTML('beforeend',arrow);
    if(start) {
      primary.title=start.textContent;
      primary.setAttribute('aria-label',start.textContent);
    }
    hero.querySelector('.eg-start').append(primary,picker);
    function shortcut(anchor,text,key) {
      anchor.className='eg-tool';
      anchor.removeAttribute('aria-label');
      const img=anchor.querySelector('img') || new Image();
      img.alt='';
      if(key) img.src=src(key);
      anchor.replaceChildren(img,el('strong','',text));
      anchor.insertAdjacentHTML('beforeend',arrow);
      tools.append(anchor);
    }
    shortcut(reading,'Reading');
    shortcut(link('subject.html?year='+y+'&subject=vocabulary'),'Vocabulary',{K:'ball',1:'tiles',2:'puzzle',3:'key',4:'clue',5:'roots',6:'type'}[y]);
    const writing=original.querySelector('a[href*="skill=writing"]');
    let companion;
    if(y==='K' && find('#lessons')) {
      companion=link('#lessons','All lessons');
      kindergarten(main);
    } else if(y==='1' && original.classList.contains('yp-host')) {
      const oldTitle=original.querySelector('h1');
      oldTitle.replaceWith(el('h2','eg-example','Build a sentence'));
      original.querySelector('.maths-crumb')?.remove();
      library.after(original);
      companion=link('#activity','Picture lesson');
    } else if(y==='6' && find('#year6-course')) {
      companion=link('#year6-course','Weekly syllabus');
      library.after(find('#year6-course'));
    }
    shortcut(writing || link('english-practice.html?grade='+y+'&skill=writing'),'Writing studio','pen');
    shortcut(link('resources.html?year='+y+'&subject=English'),'Worksheets',y==='3'?'note':'pencil');

    // Keep all year-specific library and extension links with the practice activities.
    const extras=el('nav','eg-extra');
    extras.setAttribute('aria-label','More English activities');
    for(const a of original.querySelectorAll('.maths-actions a[href*="english-"]')) {
      a.className='';
      extras.append(a);
    }
    if(companion) extras.prepend(companion);
    const grammar=y==='K'?'grammar.html?year=K':'english-practice.html?grade='+y+'&skill=grammar';
    const existing=extras.querySelector('a[href*="skill=grammar"]');
    const grammarLink=existing||link(grammar,'Grammar');
    grammarLink.textContent='Grammar';
    const spelling=y==='K'?'spelling.html?year=K':'english-practice.html?grade='+y+'&skill=spelling';
    const spellingLink=extras.querySelector('a[href*="skill=spelling"]')||link(spelling,'Spelling');
    spellingLink.textContent='Spelling';
    extras.prepend(grammarLink,spellingLink);
    if(extras.childElementCount) practice.before(extras);
    if(!original.classList.contains('yp-host')) original.remove();
    if(y!=='K') practice.querySelector('h2').textContent='Extra grammar practice';
    if(y==='K' && find('#lessons')) practice.after(find('#lessons'));

    const heading=library.querySelector(':scope > h2');
    const row=el('div','eg-heading');
    heading.before(row);
    heading.textContent=cards.length+' English topics';
    const bar=find('.e4-choose') || el('div','');
    row.append(heading,bar);
    bar.classList.add('eg-modes');
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','Choose a topic activity');
    list.classList.toggle('eg-expanded',cards.length>6);
    const context = {'K-3':'A toy train runs along a track. ', '2-2':'A red hen pecks at straw. ',
      '2-15':'Strawberry or vanilla ice cream. ', '4-14':'An open treasure chest glows in a dark cave. '};
    cards.forEach((card,i)=>{
      const title=card.querySelector('h3');
      const prompt=prompts[y][i];
      const badge=el('small','eg-number','Topic '+String(i+1).padStart(2,'0'));
      const action=card.querySelector(':scope > span');
      action.innerHTML=arrow;
      action.className='eg-arrow';
      card.append(badge,el('p','eg-question',prompt));
      const description = context[y+'-'+(i+1)] || '';
      card.setAttribute('aria-label',title.textContent+'. '+description+prompt);
    });
    // Years 2 and 4 already have activity selectors bound to their lesson banks.
    if (!bar.childElementCount) {
      for(const mode of ['Explore','Learn','Practice','Test']) {
        const button=el('button','',mode);
        button.type='button';
        bar.append(button);
        button.onclick=()=>{
          for(const option of bar.children) option.setAttribute('aria-pressed',String(option===button));
          const links=y==='K'?[...cards,...main.querySelectorAll('.ke-grid a'),primary]:cards;
          for(const card of links) {
            const url=new URL(card.href);
            url.searchParams.set('mode',mode.toLowerCase());
            card.href=url.href;
          }
        };
      }
      const preferred=[...bar.children].find(btn=>btn.textContent.toLowerCase()===query.get('mode'));
      (preferred||bar.firstElementChild).click();
    }
    const dest=document.getElementById(location.hash.slice(1));
    if(dest) requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}));
  }
  window.EnglishGallery={picture,banner,render};
})();
