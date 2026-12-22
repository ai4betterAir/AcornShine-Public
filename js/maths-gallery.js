// The lesson engine owns lesson numbers, saved work and activity modes.
// Each preview below is a short, standalone question for the topic card.
(() => {
  'use strict';
  const query=new URLSearchParams(location.search);
  if ((query.get('subject') || 'maths') !== 'maths') return;
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href='css/maths-gallery.css?v=patterns1';
  document.head.append(style);

  const years=[...'K123456'];
  const yearName=y=>y==='K'?'Kindergarten':'Year '+y;
  const intro={
    K:'Count to 20, share treats and spot shapes and patterns in everyday things.',
    1:'Make groups of ten, compare lengths and find out what your coins can buy.',
    2:'Build numbers to 1,000, explore equal groups and split a whole into fractions.',
    3:'Use place value, find fractions and discover angles in the world around you.',
    4:'Find factors, compare decimals and use geometry to plan a garden.',
    5:'Connect fractions, decimals and percentages. Use ratios to mix colours and explore patterns.',
    6:'Calculate rates, solve equations and use scale to design a model house.'
  };
  const gallery={
    K:[
      ['basket','Can you count from 1 to 20?'],
      ['height','Which is tallest, 1 blue block, 2 yellow blocks or 4 green blocks?'],
      ['citrus','Add 2 lemons and 2 limes. How many in all?'],
      ['biscuits','You have 4 biscuits and eat 1. How many are left?'],
      ['berries','How can you share 6 berries equally between 3 bowls?'],
      ['shapes','Which can roll, a cube or a cylinder?'],
      ['beads','Red, yellow, red, yellow. What comes next?'],
      ['pear','How could you find out how heavy a pear is?']
    ],
    1:[
      ['sticks','How many tens are in 120?'],
      ['balloons','3 red balloons and 3 yellow ones. How many in all?'],
      ['pots','If you fill 1 of 3 pots, how many are empty?'],
      ['eggs','How many eggs are in 2 rows of 4?'],
      ['muffins','Share 4 muffins equally between 2 plates.'],
      ['mosaic','Which shapes can you put together to make a square?'],
      ['pencils','How could you compare the lengths of two pencils?'],
      ['piggy','How many 10-cent coins make a dollar?'],
      ['@clock','Where does the minute hand point at half past?'],
      ['+graph','How would you show the class vote in a graph?'],
      ['@market','You buy 2 bags of 5 apples and give away 3. How many are left?']
    ],
    2:[
      ['frame','How many hundreds, tens and ones make 427?'],
      ['fruit','You pick 38 apples, then 25 more. How many in all?'],
      ['bus','A bus has 42 passengers. How many stay if 17 get off?'],
      ['cakes','How many cupcakes are in 3 rows of 4?'],
      ['daisies','How would you share 12 flowers equally among 3 vases?'],
      ['halves','What makes two pieces equal halves?'],
      ['jugs','Which holds more, 1 litre or 500 millilitres?'],
      ['station','A train leaves at 9 and arrives at 11. How long is the trip?'],
      ['glass','How many sides does a triangle have?'],
      ['jars','How would you group pencils by colour?'],
      ['stones','Count by fives. What comes after 25?'],
      ['chest','You find 8 marbles and now have 20. How many did you start with?'],
      ['socks','Can you put 15 socks into pairs without one left over?'],
      ['counters','How could you add 9 by making a ten first?'],
      ['seedlings','How many rows of 5 would hold 30 seedlings?'],
      ['waffle','Which is bigger, half or a quarter of the same waffle?'],
      ['melon','What is one quarter plus two quarters?'],
      ['spoons','Would you measure flour in grams or metres?'],
      ['calendar','How many days are in 3 weeks?'],
      ['shop','A toy costs $3.50. What change do you get from $5?'],
      ['solids','Cube, cylinder, cube, cylinder. What comes next?'],
      ['maze','How many quarter turns make a full turn?'],
      ['stacks','What does the tallest column tell you?'],
      ['puzzle','Double a number and add 4 to get 18. What was the number?']
    ],
    3:[
      ['city','What is the value of 7 in 17,350?'],
      ['harbour','A ferry has 248 passengers. Another 175 board. How many now?'],
      ['cricket','A team needs 300 runs and has 186. How many more runs does it need?'],
      ['seats','How many seats are in 8 rows of 12?'],
      ['cups','How many cups do you need for 36 pencils in groups of 6?'],
      ['tart','How many eighths make one half?'],
      ['tape','How many centimetres are in 2 metres and 35 centimetres?'],
      ['crossing','Where can you find a right angle in a street crossing?'],
      ['@coins','How much change is left after spending $6.75 from $10?'],
      ['marbles','A bag holds 4 red marbles and 2 blue. Which colour is more likely?'],
      ['map','A trail is 9 km long. You walk 3 km, then 2 km. How far is left?']
    ],
    4:[
      ['stadium','Round a crowd of 47,638 to the nearest thousand.'],
      ['books','A library adds 1,875 books to 3,648. What is the new total?'],
      ['train','A train travels 428 km of a 750 km journey. How far is left?'],
      ['bales','How many bales fit in 24 rows of 15?'],
      ['parcels','How many vans are needed for 95 parcels if each holds 12?'],
      ['bricks','Which rectangular arrays can you make with 16 bricks?'],
      ['pizza','How many eighths make three quarters of a pizza?'],
      ['dew','Which is greater, 0.6 or 0.56?'],
      ['fence','How much fencing surrounds an 8 m by 5 m garden?'],
      ['stairs','What kind of angle is a quarter turn?'],
      ['hourglass','How many minutes pass from 2:45 pm to 4:10 pm?'],
      ['spin','How could repeated spins help you test a prediction?'],
      ['orchard','Two baskets hold 48 apples. One holds 8 more. How many are in each?'],
      ['peak','Count up in steps of 250 from 1,750. What comes next?'],
      ['abacus','How could you multiply 25 by 16 mentally?'],
      ['gears','A rule doubles a number and adds 3. Which input gives 17?'],
      ['bread','How could you add one half and one third of a loaf?'],
      ['pipette','What is 0.375 rounded to the nearest hundredth?'],
      ['trays','What is the cost of 6 trays at $2.45 each?'],
      ['timer','How many seconds are in 3 minutes and 15 seconds?'],
      ['compass','How would you draw a 60° angle?'],
      ['mirror','Where is the line of symmetry in a reflection?'],
      ['box','What flat arrangement of squares folds into a cube?'],
      ['stall','Which graph would show a week of fruit sales by day?'],
      ['bag','How would you record the results of 30 draws with replacement?'],
      ['lock','Three times a number plus 7 is 52. What is the number?']
    ],
    5:[
      ['orbit','How would you round 3,682,410 to the nearest 100,000?'],
      ['coins','Two teams raise $4,785 and $3,968. What is the total?'],
      ['glacier','A glacier shrinks from 12,500 m to 9,845 m. How much length is lost?'],
      ['panels','A solar farm has 125 rows of 48 panels. How many panels is that?'],
      ['boats','How many groups of 12 can you make from 348 boats?'],
      ['honeycomb','What is the smallest common multiple of 6 and 8?'],
      ['cake','What fraction remains if you eat a third and then a quarter of the original cake?'],
      ['calipers','Find the difference between 12.5 mm and 8.75 mm.'],
      ['sale','A $60 jumper is 25% off. What is the sale price?'],
      ['mix','Mix blue and yellow in a 2 to 3 ratio. How much blue goes into 500 mL?'],
      ['shell','What rule connects 1, 1, 2, 3, 5 and 8?'],
      ['pool','What is the area of a 25 m by 12 m pool?'],
      ['angles','How much do the three angles in a triangle add up to?'],
      ['spinner','How could you test whether a spinner is fair?'],
      ['fields','A farm has 18 rows of 24 plants. A quarter bloom. How many is that?']
    ],
    6:[
      ['roads','What is the value of the 6 in 4,625,003.7?'],
      ['gold','What is the total mass of 12.48 kg and 9.765 kg?'],
      ['~tanks','A tank holds 12,000 L. How much remains after 3,785 L is used?'],
      ['cargo','How many boxes fit in 36 containers with 245 boxes each?'],
      ['@conference','How many full tables of 12 can seat 468 guests?'],
      ['chain','Two gears have 24 and 36 teeth. What is their highest common factor?'],
      ['pie','What is three quarters of two thirds of a pie?'],
      ['~scale','How many 0.25 kg packs make 4.5 kg?'],
      ['@jar','If $72 is 60% of your savings goal, what is the goal?'],
      ['@cycling','A cyclist rides 42 km in 90 minutes. What is the average speed in km/h?'],
      ['+tower','A tower starts with 4 blocks and gains 3 per step. Write a rule.'],
      ['+thermometer','The temperature rises from −6°C to 4°C. What is the change?'],
      ['+dam','How many litres are in 2.5 cubic metres of water?'],
      ['@pyramids','Which shapes form the net of a square pyramid?'],
      ['@ballot','How could the choice of voters affect a survey result?'],
      ['house','At a scale of 1 to 100, how long is an 8 m wall on the model?']
    ]
  };
  const src=key=>{
    const folders={'@':'knowledge-home','+':'science-y4','~':'science-k6','!':'english-gallery'};
    const folder=folders[key[0]];
    return 'assets/'+(folder?folder+'/'+key.slice(1):'maths-gallery/'+key)+'.webp';
  };
  const banner=year=>src('hero-'+year);
  function picture(year,index) {
    const item=gallery[year]?.[index];
    if(!item) return '';
    return '<img class="mt-photo" width="374" height="246" alt="" decoding="async" '+
      (index>=4?'loading="lazy" ':'')+'src="'+src(item[0])+'">';
  }
  const arrow='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  function el(tag,cls,text) {
    const node=document.createElement(tag);
    node.className=cls;
    if(text) node.textContent=text;
    return node;
  }
  function render() {
    const y=document.body.dataset.mathsYear;
    const main=document.querySelector('main.maths-main');
    if(!main || !gallery[y] || main.classList.contains('mt-ready')) return;
    const find=selector=>main.querySelector(selector);
    const hero=find('.maths-hero');
    const library=find('#topics');
    const list=find('.maths-topics');
    const cards=[...list.querySelectorAll('a.maths-topic')];
    const controls=find('.maths-practice .maths-actions');
    const heading=library.querySelector(':scope > h2');
    const note=find('.sg-course-note');
    const more=find('#more-skills');
    if(!hero || !controls || !heading || !cards.length) return;
    document.body.classList.add('mt-home');
    main.classList.add('mt-ready');
    document.querySelector('meta[name="description"]').content=intro[y];

    // Keep the original starting checks, year links and extension destinations.
    const links=[...hero.querySelectorAll('.maths-actions a')];
    const choose=links.find(a=>a.hash==='#topics');
    const check=links.find(a=>a.href.includes('mode=check'));
    const first=links.find(a=>a.href.includes('kindergarten-number-one'));
    const weekly=find('#year6-course');
    hero.className='maths-hero mt-banner';
    const scene=hero.querySelector('img') || new Image();
    scene.className='mt-scene';
    scene.alt='';
    scene.width=758;
    scene.height=246;
    scene.fetchPriority='high';
    scene.src=banner(y);
    const copy=el('div','mt-copy');
    const crumb=hero.querySelector('.maths-crumb');
    crumb.className='mt-crumb';
    const title=el('h1','',yearName(y)+' ');
    title.append(el('span','','Maths'));
    const start=el('div','mt-start');
    choose.className='mt-choose';
    choose.insertAdjacentHTML('beforeend',arrow);
    const picker=el('select','mt-year');
    picker.setAttribute('aria-label','Choose year');
    for(const year of years) picker.add(new Option(yearName(year),year));
    picker.value=y;
    picker.onchange=()=>location.assign('subject.html?year='+picker.value+'&subject=maths');
    start.append(choose,picker);
    copy.append(crumb,title,el('p','',intro[y]),start);
    hero.replaceChildren(scene,copy);

    const tools=el('nav','mt-tools');
    tools.setAttribute('aria-label','Maths activities');
    hero.after(tools);
    function shortcut(href,label,key) {
      const a=el('a','mt-tool');
      a.href=href;
      const img=new Image();
      img.src=src(key);
      img.alt='';
      a.append(img,el('strong','',label));
      a.insertAdjacentHTML('beforeend',arrow);
      tools.append(a);
      return a;
    }
    if(first) shortcut(first.href,'Start with 1','!apple');
    if(weekly) {
      shortcut('#year6-course','Weekly syllabus','!tabs');
      library.after(weekly);
    }
    if(check) shortcut(check.href,check.textContent,'balance');
    let problem;
    if(more) shortcut('#more-skills','More challenges','!puzzle');
    else if(!first) problem=shortcut(cards.at(-1).href,'Problem solving','!key');
    shortcut('resources.html?year='+y+'&subject=Maths','Worksheets','!pencil');
    shortcut('play-and-learn.html?year='+y,'Games','!ball');

    // Reuse the course's mode handlers so topic URLs and narration IDs stay aligned.
    const row=el('div','mt-heading');
    const details=el('div','mt-summary');
    heading.before(row);
    heading.setAttribute('aria-live','polite');
    note.textContent=cards.length+' topics · 10 worked examples and 20 practice questions per topic';
    details.append(heading,note);
    const activity=find('.maths-practice');
    activity.querySelector('h2').remove();
    controls.classList.add('mt-modes');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label','Choose a Maths activity');
    row.append(details,activity);
    const setHeading=button=>{
      const mode=button.textContent.toLowerCase();
      heading.textContent='Choose a topic to '+(mode==='practice'?'practise':mode);
      if(problem) problem.href=cards.at(-1).href;
    };
    for(const button of controls.querySelectorAll('button')) {
      button.type='button';
      button.addEventListener('click',()=>setHeading(button));
    }
    setHeading(controls.querySelector('[aria-pressed=true]'));
    const preferred=[...controls.children].find(button=>button.textContent.toLowerCase()===query.get('mode'));
    if(preferred) preferred.click();
    if(more) {
      more.removeAttribute('style');
      more.textContent='More skills and challenges';
    }
    cards.forEach((card,i)=>{
      const item=gallery[y][i];
      const title=card.querySelector('h3').textContent;
      const action=card.querySelector(':scope > span');
      action.className='mt-arrow';
      action.innerHTML=arrow;
      const question=item?.[1] || card.getAttribute('aria-label');
      const badge=el('small','mt-number','Topic '+String(i+1).padStart(2,'0'));
      card.append(badge,el('p','mt-question',question));
      card.setAttribute('aria-label',badge.textContent+'. '+title+'. '+question);
      if(y==='4' && (i===12 || i===25)) card.classList.add('mt-feature');
      if(['1','3','5'].includes(y) && i>=cards.length-3) card.classList.add('mt-wide');
    });
    const destination=document.getElementById(location.hash.slice(1));
    if(destination) requestAnimationFrame(()=>destination.scrollIntoView({behavior:'instant'}));
  }
  window.MathsGallery={picture,banner,render};
})();
