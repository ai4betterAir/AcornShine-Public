// Only the General Knowledge unit lists use this gallery. Keep the original
// links, learning modes, guest profiles, scores and interactive tools intact.
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  const studio = document.body.id === 'gk';
  if (studio ? (query.has('studio') || query.has('pack') || Number(query.get('unit')) > 0)
             : (query.get('subject') !== 'general-knowledge' || query.get('classic') === '1')) return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'css/knowledge-home.css?v=atlas1';
  document.head.append(style);

  const root = 'assets/knowledge-home/';
  const years = ['K','1','2','3','4','5','6'];
  const name = y => y === 'K' ? 'Kindergarten' : 'Year ' + y;
  const banner = y => root + 'banner-' + years.indexOf(String(y)) + '.webp';
  const themes = {
    K: 'Meet community helpers, spot Australian animals and explore the world around you.',
    1: 'Find a landmark, follow a map and dive into life under the sea.',
    2: 'Cross oceans, match countries with capitals and look for clues about the past.',
    3: 'Trace a river, uncover ancient stories and check the clues in a news report.',
    4: 'Explore world heritage, follow trade routes and investigate how communities make decisions.',
    5: 'Travel the Silk Roads, explore the history of Australia and track inventions into space.',
    6: 'Compare historical accounts, explore global trade and investigate how decisions are made.'
  };
  // The order here follows the lesson and audio index for each year.
  const covers = {
    K: 'engine uluru cockatoo stream birthday clock train apples flags wattle paint morning fuji market moon card',
    1: 'harbour compass lamb cliffs post turtle rainbow calendar flags city ranger beans sigiriya jar @planets fair',
    2: 'canberra globe tokyo @forest town history abacus message flags waratah astronaut press aconcagua coins whale newspapers',
    3: 'mountains scale tape pool telescope camera +earth bins flags river podium pyramids castle fair everest postcards',
    4: 'river yacht pottery woodland +station ballot @recycle radio flags bungle +microscope sailing eljem oceanport @eclipse library',
    5: 'bight latitude archive estuary turbine ballot bins cycling flags bungle podium steam registan conference @satellite +solar',
    6: 'parliament navigation memoir stream +filter newspapers green port flags lighthouse crown press tallinn coins telescope camera'
  };
  const questions = {
    K: [
      'Who can help in an emergency?', 'Which Australian landmark can you spot?', 'What helps a bird fly?', 'Where can you find flowing water?',
      'How do we celebrate together?', 'Which tool tells the time?', 'What travels on rails?', 'Which foods grow on trees?',
      'Which flag has a red circle?', 'Which Australian flowers are yellow?', 'What tools does an artist use?', 'What do you do first in the morning?',
      'Which place has a snowy peak?', 'What can you buy at a market?', 'What lights up the night sky?', 'How could you thank a friend?'
    ],
    1: [
      'Where can you see this bridge?', 'Which way is north?', 'What is a baby sheep called?', 'How does a cliff differ from a beach?',
      'Where can you send a parcel?', 'How does a sea turtle swim?', 'How would you record today’s weather?', 'How do we keep track of days?',
      'Which flag has a red disc on green?', 'Which clues help you recognise a city?', 'Who looks after a national park?', 'What grows from a bean seed?',
      'Where can you find Sigiriya?', 'What could you save for?', 'Which planet has bright rings?', 'What might you see at a community fair?'
    ],
    2: [
      'Which territory is home to Canberra?', 'Which ocean lies east of Australia?', 'Which country has Tokyo as its capital?', 'What does a forest provide?',
      'What happens at a town hall?', 'What could an old photo tell you?', 'How many pairs make ten?', 'What details belong on an outing note?',
      'Which capital goes with each flag?', 'Which state has the waratah as its emblem?', 'Who first walked on the Moon?', 'How did printing change the world?',
      'Where is Aconcagua?', 'Which coins could you spend overseas?', 'Which animal is the largest?', 'Who, what and where are in the story?'
    ],
    3: [
      'Which state is home to the Blue Mountains?', 'How does a map scale show distance?', 'How can we preserve a spoken story?', 'What lives in a rock pool?',
      'Which tool helps us study stars?', 'How would you check a local report?', 'Why does daylight change as Earth turns?', 'How could we measure a drop in litter?',
      'Can you match three flags to their capitals?', 'Why do towns grow beside rivers?', 'How do the roles of leaders differ?', 'What can a monument tell us?',
      'Why might a castle stand on a hill?', 'How would you plan a fair?', 'Which mountain rises highest above sea level?', 'Is the message a fact or an opinion?'
    ],
    4: [
      'What clues identify a river landscape?', 'What is the opposite of north-east?', 'What can an artefact tell a historian?', 'How do woodland species depend on each other?',
      'What does a weather station measure?', 'How could a school decide on a new playground?', 'How can we reduce waste at an event?', 'What is the purpose of a broadcast?',
      'Which capitals match these flags?', 'How can you recognise the Bungle Bungles?', 'What discoveries need a microscope?', 'How did ideas travel by sea?',
      'Which ancient structure stands at El Jem?', 'How do goods reach another country?', 'How does Earth’s motion affect daylight?', 'What makes a city a World Book Capital?'
    ],
    5: [
      'When does a coastline form a boundary?', 'Which places lie nearer the equator?', 'How could you find the origin of a diary?', 'Where will two branches of a river meet?',
      'What makes a turbine test fair?', 'Who might a school poll leave out?', 'How can we compare waste per student?', 'Do travel counts support a headline?',
      'Which capitals can you locate in Asia?', 'What distinguishes Australia’s regions?', 'Who helped change Australian public life?', 'How did rail travel change Australia?',
      'Why was Samarkand a meeting place?', 'Which organisations work across borders?', 'What could a satellite tell us?', 'How does clean energy support a global goal?'
    ],
    6: [
      'Who looks after local parks?', 'Which places share a meridian?', 'Why might two accounts disagree?', 'How can a tributary change water quality?',
      'How can you compare two filters fairly?', 'What evidence supports this headline?', 'How could you build a lasting garden on a budget?', 'How could you track trade at a port?',
      'Which capitals match the Baltic flags?', 'How are different boundaries defined?', 'How do formal and elected roles differ?', 'How did printing change access to ideas?',
      'What can the buildings of Tallinn tell us?', 'How do limited resources shape choices?', 'How do we measure distances in space?', 'How could you check the date of a photo?'
    ]
  };
  function picture(year,index) {
    const key = covers[year].split(' ')[index];
    if (key === 'flags') {
      // Each year has its own row of fifteen flags in the site's country atlas.
      const row = years.indexOf(String(year));
      const flags = [0,1,2].map(i => '<i style="background-position:' + (i*100/14) + '% ' + (row*100/6) + '%"></i>').join('');
      return '<div class="kh-flags" aria-hidden="true">' + flags + '</div>';
    }
    const url = key.startsWith('@') ? 'assets/science-k6/' + key.slice(1) :
      key.startsWith('+') ? 'assets/science-y4/' + key.slice(1) : root + key;
    return '<img class="kh-picture" width="378" height="250" ' + (index >= 4 ? 'loading="lazy" ' : '') +
      'decoding="async" alt="" src="' + url + '.webp">';
  }
  const paths = {
    atlas:'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2z M8 3v15 M16 6v15',
    flags:'M5 22V3 M5 4C11 0 14 8 21 4v11c-7 4-10-4-16 0',
    daily:'M3 5h18v16H3z M7 3v5 M17 3v5 M3 10h18 M8 15l3 3 5-5',
    challenge:'M7 4h10v6a5 5 0 1 1-10 0z M7 6H3q0 7 5 7 M17 6h4q0 7-5 7 M12 15v5 M8 21h8',
    quiz:'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 14l3 3 5-6',
    project:'M5 3h15v18H5z M3 7h4 M3 12h4 M3 17h4 M10 8h6 M10 12h4',
    arrow:'M4 12h16 M13 5l7 7-7 7'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[key] + '"/></svg>';
  function make(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function render(year,main) {
    year = String(year);
    const find = selector => main.querySelector(selector);
    const list = find(studio ? '.sc-grid' : '.maths-topics');
    if (!list || !covers[year]) return;
    const cards = [...list.querySelectorAll(':scope > a')];
    const hub = 'general-knowledge.html?year=' + year;
    const title = name(year);
    document.body.classList.add('kh-home');
    document.body.dataset.khYear = year;
    const selector = find('#gk-year') || make('select','');
    if (!studio) {
      selector.id = 'gk-year';
      selector.setAttribute('aria-label','Choose year');
      for (const v of years) selector.add(new Option(name(v),v));
      selector.value = year;
      selector.onchange = () => { location.href = 'subject.html?year=' + selector.value + '&subject=general-knowledge'; };
    }
    const hero = make('section','kh-hero');
    hero.innerHTML = '<img class="kh-scene" alt="" width="764" height="252" fetchpriority="high" src="' + banner(year) + '">' +
      '<div class="kh-copy"><div class="kh-crumb"><a href="index.html">Home</a> / <a href="learn.html?year=' + year + '">' + title + '</a> / General Knowledge</div>' +
      '<h1>' + title + ' <span>General Knowledge</span></h1><p>' + themes[year] + '</p>' +
      '<div class="kh-actions"><a href="' + (studio ? cards[0].getAttribute('href') : '#topics') + '">' +
      (studio ? 'Start Unit 1' : 'Choose a topic') + icon('arrow') + '</a></div></div>';
    hero.querySelector('.kh-actions').append(selector);
    const tools = make('nav','kh-tools');
    tools.setAttribute('aria-label','General Knowledge activities');
    const links = [
      ['atlas','World map','&activity=atlas#discover'],['flags','Flags','&activity=flags#discover'],
      ['daily','Daily & weekly','&activity=daily#discover'],['challenge','GK challenges','&studio=challenges'],
      ['quiz','100 extra questions','&pack=all'],['project','Year project','#project']
    ];
    for (const [key,text,suffix] of links) {
      const a = make('a','kh-tool');
      a.href = hub + suffix;
      a.innerHTML = '<i class="kh-' + key + '">' + icon(key) + '</i>' + text;
      tools.append(a);
    }
    const head = make('div','kh-heading');
    const terms = make('div','kh-terms');
    terms.setAttribute('role','group');
    terms.setAttribute('aria-label','Filter units by school term');
    if (studio) {
      const old = find(':scope > .sc-row');
      const original = old.querySelector('a[href*="classic"]');
      const h = find(':scope > h1');
      h.nextElementSibling.remove();
      h.remove();
      old.replaceWith(hero,tools);
      const discovery = find('#discover');
      const help = find('.gkx-nav');
      list.after(help,discovery);
      const titleNode = make('h2','kh-units-title','16 learning units');
      head.append(titleNode,terms);
      list.before(head);
      discovery.before(make('h2','kh-subheading','Challenges and revision'));
      if (original) help.append(original);
      const projectImage = make('img','kh-project-image');
      projectImage.alt = '';
      projectImage.loading = 'lazy';
      projectImage.src = root + 'banner-7.webp';
      find('#project').prepend(projectImage);
    } else {
      find('.maths-hero').replaceWith(hero,tools);
      const library = find('.maths-library');
      const h = library.querySelector(':scope > h2');
      head.append(h,terms);
      library.prepend(head);
      find('.sg-course-note').textContent = '16 units · 15 examples and 30 practice questions per unit';
      const modes = find('.maths-practice');
      modes.querySelector('h2').textContent = 'Activity';
      list.before(modes);
    }
    list.classList.add('kh-grid');
    cards.forEach((card,index) => {
      const unit = 'Unit ' + String(index+1).padStart(2,'0');
      card.classList.add('kh-unit');
      const tag = card.querySelector('small') || make('small','');
      tag.textContent = unit;
      tag.title = 'Term ' + (1 + Math.floor(index % 8 / 2));
      card.append(tag);
      const heading = card.querySelector('h3');
      const question = questions[year][index];
      const action = card.querySelector(studio ? 'b' : 'span');
      if (studio) card.querySelector('span').remove();
      const prompt = make('p','kh-question',question);
      heading.after(prompt);
      card.setAttribute('aria-label',unit + '. ' + heading.textContent + '. ' + question);
      if (studio && action.textContent.startsWith('Best test')) {
        const score = make('strong','kh-score',action.textContent.replace(' →',''));
        score.dataset.fractionDisplay = 'off';
        card.append(score);
        card.setAttribute('aria-label',card.getAttribute('aria-label') + ' ' + score.textContent);
      }
      action.className = 'kh-arrow';
      action.setAttribute('aria-hidden','true');
      action.innerHTML = icon('arrow');
    });
    for (let t=0;t<=4;t++) {
      const btn = make('button','',t ? 'Term ' + t : 'All units');
      btn.type = 'button';
      btn.setAttribute('aria-pressed',String(!t));
      btn.onclick = () => {
        for (const option of terms.children) option.setAttribute('aria-pressed',String(option===btn));
        cards.forEach((card,i) => {card.hidden = t !== 0 && 1 + Math.floor(i % 8 / 2) !== t;});
        if (studio) head.firstChild.textContent = t ? 'Term ' + t + ' · 4 units' : '16 learning units';
      };
      terms.append(btn);
    }
    for (const img of list.querySelectorAll('img')) {
      const retry = () => {img.src = img.src.split('?')[0] + '?v=atlas1';};
      img.addEventListener('error',retry,{once:true});
      if (img.complete && !img.naturalWidth) retry();
    }
    const target = document.getElementById(location.hash.slice(1)) || (query.has('activity') && find('#discover'));
    if (target) requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}));
  }
  window.KnowledgeHome = {render,picture,banner};
})();
