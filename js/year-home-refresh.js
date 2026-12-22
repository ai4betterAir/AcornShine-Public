(() => {
  const year = new URLSearchParams(location.search).get('year');
  const years = [...'K123456'];
  if (!years.includes(year)) {
    location.replace('index.html#grades');
    return;
  }
  import('./accessibility-core.js').catch(()=>{});
  const name = y => y === 'K' ? 'Kindergarten' : 'Year ' + y;
  const label = name(year);
  const hub = document.getElementById('year-hub');
  document.title = label + ' subjects | Acorn & Shine';
  document.body.classList.add('year-adventure');
  document.body.dataset.year = year;
  hub.hidden = false;

  const themes = {
    K: ['#638d04','#346302','Let’s learn <br>and play!',
      ['Counting to 20','My ABC','Picture stories','First words','Living things','My community']],
    1: ['#0090ed','#005dab','What will you <br>discover today?',
      ['Read the clock','Sentences','Story time','Story words','Living things','Australia']],
    2: ['#8124c0','#490586','Grow your skills <br>every day.',
      ['Numbers to 1,000','Sentence structure','Reading fluency','Word meanings','Life cycles','World geography']],
    3: ['#ff9300','#db3400','Take learning to <br>new heights.',
      ['Place value','Grammar','Finding clues','Word families','Living world','World places']],
    4: ['#ed225e','#b2003b','Dive into <br>something new.',
      ['Large numbers','Punctuation','Using evidence','Synonyms','Materials','Geography']],
    5: ['#00938b','#00565c','Explore <br>new ideas.',
      ['Whole numbers','Writing skills','Inference','Word origins','Earth and space','World geography']],
    6: ['#063e84','#021d48','Ready for your <br>next challenge?',
      ['Fractions','Sentence control','Critical reading','Word choice','Living systems','Civics']]
  };
  const [start, end, intro, topics] = themes[year];
  hub.style.setProperty('--year-start',start);
  hub.style.setProperty('--year-end',end);
  const header = document.querySelector('.adventure-header');
  header.querySelectorAll('[data-year-link]').forEach(a => a.search = '?year=' + year);
  const selector = header.querySelector('select');
  years.forEach(y => selector.add(new Option(name(y),y,y === year,y === year)));
  selector.add(new Option('All years',''));
  selector.addEventListener('change', () => {
    location.href = selector.value ? 'learn.html?year=' + selector.value : 'index.html#grades';
  });

  function resume() {
    try {
      const saved = localStorage.getItem(window.AcornDeviceProgress.key('as.resume.'+year));
      if (!saved) return;
      const u = new URL(saved, location.href);
      if (u.origin !== location.origin) return;
      if (u.pathname === '/early-topic.html' && u.searchParams.get('year')===year ||
          year==='K' && ['/kindergarten-number-one.html','/kindergarten-maths.html'].includes(u.pathname)) return u.href;
    } catch { /* Leave the subject picker available. */ }
  }

  const subjects = ['Maths','English','Reading','Vocabulary','Science','General Knowledge'];
  const arrow = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';

  // One image request per year. The banner sits above two rows of 316 × 242 photos.
  const art = 'assets/year-homes/' + year + '.webp?v=oak1';
  const artwork = (box,cls) => `<svg class="${cls}" aria-hidden="true" viewBox="${box}">
    <image href="${art}" width="1024" height="980"/></svg>`;
  const icons = {
    game: '<path d="M8 6h8c4 0 5 3 6 10 .4 4-3 5-6 1l-1-1H9l-1 1c-3 4-6.4 3-6-1C3 9 4 6 8 6ZM6 11h4m-2-2v4m8-2h.3m2-2h.3"/>',
    leaf: '<path d="M5 19C3 9 12 3 22 3c0 9-6 19-17 16Zm-3 3L17 8m-6 5V9m-3 7h5"/>',
    paper: '<path d="M5 2h10l5 5v15H5zM15 2v6h5M9 8h2m-2 5h7m-7 4h4"/>',
    cap: '<path d="M1 9l11-5 11 5-11 5ZM5 11v6q7 5 14 0v-6m3-1v7"/>',
    medal: '<circle cx="12" cy="9" r="7"/><circle cx="12" cy="9" r="4"/><path d="m7 14-3 8 5-2 2 2 1-6 1 6 2-2 5 2-3-8"/>'
  };
  const resources = [
    ['Worksheets','resources.html?year='+year,'paper'],
    ['Practice','practice.html?level='+year,'game'],
    ['Feed the Squirrel',Number(year)>=2?'play-and-learn.html?game=squirrel&year='+year:'feed-the-squirrel.html?year='+year,'leaf']
  ];
  const tests = [];
  if (['3','5'].includes(year)) tests.push(['NAPLAN Year '+year,'naplan.html?year='+year,'paper']);
  if (year==='4') tests.push(['Opportunity Class','oc.html','cap']);
  if (['5','6'].includes(year)) tests.push(['Selective School','selective.html','medal']);
  const link = ([title,url,icon]) => `<a href="${url.replaceAll('&','&amp;')}">
    <svg class="way-icon ${icon}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg>
    ${title}${arrow}</a>`;

  hub.innerHTML = `
    <div class="adventure-hero">
      ${artwork('0 0 1024 464','adventure-panorama')}
      <div class="adventure-copy">
        <div class="year-kicker">${artwork('4 4 53 45','year-leaf')}Acorn &amp; Shine</div>
        <h1 class="underline">${label}</h1>
        <p>${intro}</p>
        <a href="#subjects" class="adventure-continue">Continue learning ${arrow}</a>
      </div>
    </div>
    <section id="subjects" aria-labelledby="choose-title" tabindex="-1">
      <h2 id="choose-title">Choose a <span class="underline">subject</span></h2>
      <div class="adventure-cards">${subjects.map((subject,i)=>{
        const id=subject.toLowerCase().replace(' ','-');
        return `<a href="subject.html?year=${year}&amp;subject=${id}" data-subject="${id}">
          ${artwork(`${(i%3)*336} ${i<3?480:736} 316 242`,'adventure-object')}
          <span><strong>${subject}</strong><small>${topics[i]}</small></span>${arrow}</a>`;
      }).join('')}</div>
    </section>
    <nav id="year-pathways" aria-label="More learning resources">
      <div class="ways"><h2>More ways <br>to learn</h2>${resources.map(link).join('')}</div>
      ${tests.length ? `<div class="exams" data-australian-pathways><h2>Test preparation</h2>${tests.map(link).join('')}</div>` : ''}
    </nav>`;

  function updateResume(){
    try { localStorage.setItem('skillupYear',year); } catch {}
    selector.value=year;
    hub.querySelector('.adventure-continue').href = resume() || '#subjects';
  }
  updateResume();
  window.addEventListener('pageshow', updateResume);
})();
