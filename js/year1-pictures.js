// Year 1 picture lessons. Query parameters only select a local lesson.
(() => {
  const hub = !document.getElementById('lesson');
  const params = new URLSearchParams(location.search);
  const subject = hub ? document.body.dataset.subject : params.get('subject');
  const hero = document.querySelector(hub ? '.maths-hero' : '.early-hero');
  if (!hero || !window.YearOneQuestions) return;

  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const objects = ['apple', 'flower', 'star', 'ball', 'fish', 'unit'];
  const art = (name, i = 0, effect = '') =>
    `<img class="yp-object ${effect}" style="--i:${i}" alt="" src="assets/${objects.includes(name) ? 'k-maths/art' : 'k-art'}/${name}.webp">`;
  const scene = (bg, alt, content, type = '') => ({ bg, alt, content, type });
  const meadow = (alt, content, bg = 'orchard') => scene(bg, alt, content, 'yp-outdoors');
  const group = (name, n, gone = 0) =>
    `<div class="yp-group">${repeat(n, i => art(name, i, i >= n - gone ? 'yp-away' : ''))}</div>`;
  const frame = (count, start) => `<div class="yp-stack"><div class="yp-frame">
    ${repeat(10, i => `<span>${i < count ? art('apple', i + start) : ''}</span>`)}
    </div><b>${count === 10 ? '1 ten' : count + (count === 1 ? ' one' : ' ones')}</b></div>`;
  const tens = (n, ones) => scene('orchard', n + ' full groups of ten apples' + (ones ? ' and ' + ones + ' extra apples' : ''),
    repeat(n, i => frame(10, i * 10)) + (ones ? frame(ones, n * 10) : ''), 'yp-tens');
  const shapes = (sequence) => scene('desk', sequence.join(', ').replace('?', 'blank'),
    sequence.map((shape, i) => `<span style="--i:${i}" class="yp-shape yp-${shape === '?' ? 'missing' : shape}">${shape === '?' ? '?' : ''}</span>`).join(''), 'yp-row');
  const ribbons = (top, bottom) => scene('desk', `A red ribbon ${top} blocks long and a blue ribbon ${bottom} blocks long, with matching starting points`,
    [top, bottom].map(n => `<div class="yp-length"><div style="width:${n * 20}%"></div>${repeat(n, i => art('unit', i))}</div>`).join(''), 'yp-ribbons');
  const coins = (...values) => scene('desk', values.map(v => v + ' cents').join(', '),
    values.map((v, i) => `<span class="yp-coin yp-c${v}" style="--i:${i}">${v}c</span>`).join(''), 'yp-row');
  const clock = (h, half = false) => {
    const angle = (h + (half ? .5 : 0)) * 30;
    return scene('desk', `Long hand at ${half ? 6 : 12}, short hand ${half ? 'halfway from ' + h + ' to ' + (h + 1) : 'at ' + h}`,
      `<svg viewBox="-105 -105 210 210" aria-hidden="true">
        <circle r="99" fill="white" stroke="#08796c" stroke-width="9"/>
        ${repeat(12, i => `<text text-anchor="middle" x="${77 * Math.sin(i*Math.PI/6)}" y="${6-77 * Math.cos(i*Math.PI/6)}">${i||12}</text>`)}
        <g stroke-linecap="round"><path stroke="#c5411c" stroke-width="9" d="M0 0V-45" transform="rotate(${angle})"/>
        <path stroke="#104176" stroke-width="6" d="M0 0V-63" transform="rotate(${half ? 180 : 0})"/></g>
        <circle r="6" fill="#102950"/></svg>`, 'yp-clock');
  };
  const chart = (cats, dogs) => scene('desk', `${cats} cat pictures and ${dogs} dog pictures`,
    [['cat', cats], ['dog', dogs]].map(([pet,n]) =>
      `<div><b>${pet === 'cat' ? 'Cats' : 'Dogs'}</b>${repeat(5, i => `<span>${i < n ? art(pet,i) : ''}</span>`)}</div>`).join(''), 'yp-chart');
  const pond = (n, more = 0) => meadow(`${n} ducks` + (more ? ` and ${more} more joining them` : '') + ' at the pond',
    repeat(n + more, i => art('duck',i,i >= n ? 'yp-join' : '')), 'pond');
  const step = (picture, model, line) => ({ picture, model, line });
  const maths = [
    [
      step(tens(1,0), '10', 'Tap the box to count. Two rows of five make one ten.'),
      step(tens(2,0), '10 + 10 = 20', 'Count the full boxes. Ten, twenty.'),
      step(tens(2,3), '20 + 3 = 23', 'Count on from 20. Say 21, 22, 23.'),
    ],
    [
      step(scene('orchard','Three apples',group('apple',3)), '3 apples', 'Point to each apple. Count with me.'),
      step(scene('orchard','Three apples and two more apples',group('apple',3)+'<strong>+</strong>'+group('apple',2)), '3 + 2', 'Two more apples join the group.'),
      step(scene('orchard','Five apples together',group('apple',5)), '3 + 2 = 5', 'Start at three. Count on. Four, five!'),
    ],
    [
      step(scene('desk','Six balls',group('ball',6)), '6 balls', 'Six balls are on the table.'),
      step(scene('desk','Two of six balls roll away',group('ball',6,2)), '6 − 2', 'Two roll away. Count the balls still here.'),
      step(scene('desk','Four balls left',group('ball',4)), '6 − 2 = 4', 'Count back from six. Five, four.'),
    ],
    [
      step(shapes(['circle','square']), 'Circle, square', 'A circle is round. A square has four equal sides.'),
      step(shapes(['circle','square','circle','square']), 'Say it twice', 'Circle, square. Circle, square. The pair repeats.'),
      step(shapes(['circle','square','circle','square','circle']), 'Circle again!', 'After each square comes a circle.'),
    ],
    [
      step(ribbons(3,2), 'Line them up', 'Start both ribbons at the same line.'),
      step(ribbons(5,3), '5 blocks', 'Count the blocks under the red ribbon. Leave no gaps.'),
      step(ribbons(5,3), '5 is more than 3', 'The red ribbon reaches further. It is longer.'),
    ],
    [
      step(coins(5), '5 cents', 'Look for the number on the coin.'),
      step(coins(5,5), '5 + 5 = 10', 'Count by fives. Five cents, ten cents.'),
      step(coins(10,5), '15 cents', 'Start at ten cents. Add five more cents.'),
    ],
    [
      step(clock(3), '3 o’clock', 'The long hand points to 12. The short hand points to 3.'),
      step(clock(4), '4 o’clock', 'The short hand has moved to 4. A whole hour has passed.'),
      step(clock(4,true), 'Half past 4', 'The long hand points to 6. The short hand is halfway to 5.'),
    ],
    [
      step(chart(3,0), '3 votes', 'Each picture stands for one vote. Three children chose cats.'),
      step(chart(3,2), '2 more votes', 'Two children chose dogs. Put their votes in a new row.'),
      step(chart(3,2), '3 is more than 2', 'Match each dog to a cat above it. One cat has no match.'),
    ],
    [
      step(pond(3), '3 ducks', 'Three ducks swim in a pond.'),
      step(pond(3,2), '2 more ducks', 'Two friends swim over. Do we have more ducks or fewer?'),
      step(pond(5), '3 + 2 = 5', 'They joined us, so we add. Now there are five.'),
    ]
  ];

  const rabbit = (jump = false) => meadow(jump ? 'A rabbit hopping' : 'A white rabbit', art('rabbit',0,jump ? 'yp-hop' : ''));
  const frog = (jump = false) => meadow(jump ? 'A frog jumping' : 'A frog by a pond', art('frog',0,jump ? 'yp-hop' : ''), 'pond');
  const cat = (ball = false) => meadow(ball ? 'A cat beside a ball' : 'A cat by a window', ball ? art('ball',0,'yp-roll') : '', 'nook');
  const bird = (fly = false) => meadow(fly ? 'A blue bird flying up' : 'A blue bird at its nest', art('bird',0,fly ? 'yp-fly' : ''), 'nest');
  const pet = name => scene('desk', 'A ' + name, art(name), 'yp-pet');
  const english = [
    [
      step(rabbit(), 'The rabbit', 'Who can you see? Tap a word to hear it.'),
      step(rabbit(true), 'hops', 'What does the rabbit do? Say the action.'),
      step(rabbit(true), 'The rabbit hops.', 'Now we know who and what they do. Read it with me.'),
    ],
    [
      step(frog(), 'frog', 'A noun names something. Frog names this animal.'),
      step(frog(true), 'jumps', 'A verb can tell us what happens. Watch the frog jump.'),
      step(frog(true), 'The frog jumps.', 'Frog names the animal. Jumps tells what it does.'),
    ],
    [
      step(pet('cat'), 'cat', 'Say cat slowly. Listen for three sounds.'),
      step(pet('cat'), 'cat', 'Say the sounds slowly. Blend them to read cat.'),
      step(pet('bat'), 'bat', 'Swap the first letter. Cat becomes bat.'),
    ],
    [
      step(cat(), 'I see a cat.', 'Look at the picture. Say what you see.'),
      step(cat(), 'I see a cat.', 'Write your idea. Start with a capital. End with a full stop.'),
      step(cat(true), 'A ball rolls by.', 'Something new happens. Add one more sentence.'),
    ],
    [
      step(pet('dog'), 'dog', 'Listen to the start of dog.'),
      step(pet('duck'), 'duck', 'Duck starts with the same sound as dog.'),
      step(scene('desk','A dog and a duck',art('dog')+art('duck',1),'yp-pet'), 'dog duck', 'Both start with d. Say both words slowly.'),
    ],
    [
      step(bird(), 'A bird sits.', 'Start with a capital letter. A full stop ends this telling sentence.'),
      step(bird(true), 'Can it fly?', 'This asks something. End it with a question mark.'),
      step(bird(true), 'It can fly.', 'This tells us the answer. Use a full stop.'),
    ]
  ];

  const bee = (n = 1) => meadow(n === 1 ? 'One bee near a pink flower' : 'Two bees near a pink flower',
    art('flower') + repeat(n,i => art('bee',i,'yp-buzz')));
  const dog = (ball = false) => meadow(ball ? 'A dog and a ball by a kennel' : 'A dog by a kennel',
    art('dog') + (ball ? art('ball',0,'yp-roll') : ''), 'kennel');
  const reading = [
    [
      step(dog(), 'This is Pip.', 'Read with me. Point to Pip.'),
      step(dog(true), 'Pip sees a ball.', 'Point to the word ball. Tap it to hear it.'),
      step(dog(true), 'The ball rolls.', 'What happened to the ball? Show me with your hand.'),
    ],
    [
      step(bee(), 'A bee visits a flower.', 'Who is this about?'),
      step(bee(2), 'More bees come.', 'What animal do we keep reading about?'),
      step(bee(2), 'Bees sip nectar.', 'Nectar is sweet juice in a flower.'),
    ],
    [
      step(rabbit(), 'Meet Dot.', 'Dot is a rabbit. She is in our story.'),
      step(bird(), 'Meet Blue.', 'Blue is a bird. He is in the story too.'),
      step(meadow('A bird and a rabbit',art('bird')+art('rabbit',1)), 'Dot and Blue play.', 'The people or animals in a story are its characters.'),
    ],
    [
      step(bird(), 'First, a bird sits.', 'First tells us how the story starts.'),
      step(bird(true), 'Next, it flies up.', 'Next tells us what happens after that.'),
      step(bird(), 'Last, it comes back.', 'Last tells us how the story ends.'),
    ],
    [
      step(pond(2), 'Two ducks swim.', 'Let’s find out how many ducks there are.'),
      step(pond(2), 'Two ducks swim.', 'Find the word that tells how many. Tap it to hear it.'),
      step(pond(2), 'Two', 'The first word gives us the answer.'),
    ],
    [
      step(meadow('A small ant beside a large flower',art('ant',0,'yp-tiny')+art('flower')), 'A tiny ant runs.', 'What could tiny mean?'),
      step(meadow('A small ant next to a big apple',art('ant',0,'yp-tiny')+art('apple')), 'It is so small!', 'Small is a clue. The ant is much smaller than the apple.'),
      step(meadow('A small ant and a big elephant',art('ant',0,'yp-tiny')+art('elephant')), 'The ant is tiny.', 'Tiny means very small.'),
    ]
  ];


  const index = hub ? 0 : Number(params.get('lesson'));
  const key = subject + index;
  const unit = window.YearOneQuestions[key];
  const pages = {maths, english, reading}[subject]?.[index];
  if (!unit || !pages) return;

  // Always draw from the same item that supplied the prompt and answer.
  function questionScene(q, help) {
    const [type,a,b] = q.picture;
    const counters = (object,n,offset=0,remove=0) =>
      `<div class="yp-counters" style="--cols:${Math.min(n,5)}">` +
      repeat(n,i=>`<span class="${i>=n-remove?'yp-out':''}">${art(object,i+offset)}</span>`) + '</div>';
    const pair = (object,bg) => scene(bg, a+' and '+b+' more',
      counters(object,a)+'<b>+</b>'+counters(object,b,a), 'yp-pair');
    switch (type) {
      case 'tens': return tens(a,b);
      case 'add': return pair('apple','orchard');
      case 'take': return scene('desk', a+' balls. Take away '+b, counters('ball',a,0,help?b:0),'yp-subtract');
      case 'ducks': return pair('duck','pond');
      case 'pattern': {
        const names = {c:'circle',s:'square',t:'triangle'};
        const seq = [...a].map(c=>names[c]);
        const model = shapes([...seq,help?names[a[a.length%b]]:'?']);
        model.type += ' yp-pattern yp-block'+b;
        return model;
      }
      case 'measure': return ribbons(a,b);
      case 'coins': return coins(...q.picture.slice(1));
      case 'clock': return clock(a,b);
      case 'graph': return chart(a,b);
      case 'book': return help?pet(a):meadow('An open storybook','','story');
      case 'pet': return pet(a);
    }
  }

  const section = document.createElement('section');
  section.className = 'yp-lesson';
  section.setAttribute('aria-label','Year 1 picture lesson');
  section.innerHTML = `
    <div class="yp-top"><div></div><div class="yp-modes" aria-label="Choose an activity" role="group">
      <button type="button" data-mode="learn">Learn</button>
      <button type="button" data-mode="practice">Practice</button>
      <button type="button" data-mode="test">Test</button>
    </div></div>
    <div class="yp-book" id="activity">
      <div class="yp-scene">
        <div class="yp-bar">
          <div class="yp-status">
            <span class="yp-stage" tabindex="-1"></span>
            <div class="yp-progress" aria-hidden="true"><div></div></div>
          </div>
          <button type="button" class="yp-listen">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>
            <span>Listen</span>
          </button>
        </div>
        <div class="yp-picture"></div>
        <div class="yp-panel">
          <div class="yp-content" aria-live="polite"></div>
          <div class="yp-feedback" role="status"></div>
          <div class="yp-working" aria-live="polite"></div>
          <div class="yp-options"></div>
          <div class="yp-buttons"></div>
          <div class="yp-audio-note" role="status"></div>
        </div>
      </div>
    </div>
    <nav class="yp-links" aria-label="Lesson links"></nav>`;
  const find = selector => section.querySelector(selector);
  const display = find('.yp-book');
  const pictureArea = find('.yp-picture');
  const working = find('.yp-working');
  const listen = find('.yp-listen');
  const options = find('.yp-options');
  const note = find('.yp-feedback');
  const box = find('.yp-content');
  const controls = find('.yp-buttons');
  const stage = find('.yp-stage');
  const audioNote = find('.yp-audio-note');
  const top = find('.yp-top');
  const heading = hero.querySelector('h1');
  top.firstChild.append(hero.querySelector(hub ? '.maths-crumb' : '.crumb'),heading);
  if (hub) {
    const topic = document.createElement('span');
    topic.textContent = ' · '+(subject==='maths'?'Tens and ones':'Sentences');
    heading.append(topic);
    find('.yp-links').append(hero.querySelector('.maths-primary'),hero.querySelector('.maths-secondary'));
  } else {
    const nav = document.querySelector('.early-next');
    if (nav) {
      // Keep the reading library and topic navigation. Never route phonics into general grammar.
      for (const a of [...nav.querySelectorAll('a')]) {
        if (!a.href.includes('practice.html')) find('.yp-links').append(a);
      }
      nav.remove();
    }
    document.querySelector('.early-work')?.remove();
  }
  const goal = document.createElement('div');
  goal.className = 'yp-goal';
  goal.textContent = unit.goal;
  top.firstChild.append(goal);

  // Masrur recordings only. Buffer a track on first use and stop it when the page changes.
  const audio = window.YearOneVoice;
  const voice = audio?.units[key];
  const buffers = new Map();
  let context, generation = 0, sources = [], autoRead = false, muted = false, playlist = [];
  function stop() {
    generation++;
    if(section.dataset.speaking){window.speechSynthesis?.cancel();delete section.dataset.speaking}
    for (const node of sources) { node.onended = null; node.stop(); }
    sources = [];
    listen.querySelector('span').textContent = 'Listen';
    section.querySelectorAll('.yp-speaking').forEach(el=>el.classList.remove('yp-speaking'));
  }
  async function play(ids, tile) {
    stop();
    const token = generation;
    audioNote.textContent = '';
    listen.querySelector('span').textContent = 'Stop';
    tile?.classList.add('yp-speaking');
    try {
      if((readingPictures||grammarPictures||spellingPictures)&&mode==='practice'&&positions.practice<practiceSize&&ids.length){
        if(!window.speechSynthesis){audioNote.textContent='Reading aloud is unavailable on this device.';stop();return}
        const msg=new SpeechSynthesisUtterance([box,working,options,note].map(el=>el.innerText).join('. ').replaceAll('____','blank'));
        msg.lang='en-AU';msg.rate=.85;
        msg.onend=msg.onerror=()=>{if(generation===token)stop()};
        section.dataset.speaking='1';window.speechSynthesis.speak(msg);return;
      }
      if (!ids?.length || !voice) throw Error('No recording');
      context ??= new (window.AudioContext || window.webkitAudioContext)();
      await context.resume();
      const clips = await Promise.all(ids.map(async id=>{
        const [file,offset,duration] = audio.tracks[id];
        if (!buffers.has(file)) {
          const download = fetch('assets/year1-voice/'+audio.files[file]+'.mp3')
            .then(r=>{ if (!r.ok) throw Error('Audio unavailable'); return r.arrayBuffer(); })
            .then(b=>context.decodeAudioData(b))
            .catch(e=>{buffers.delete(file);throw e;});
          buffers.set(file,download);
        }
        return [await buffers.get(file),offset/1000,duration/1000];
      }));
      if (token!==generation) return;
      let when = context.currentTime + .04;
      for (const [buffer,offset,duration] of clips) {
        const node = context.createBufferSource();
        node.buffer = buffer;
        node.connect(context.destination);
        node.start(when,offset,duration);
        sources.push(node);
        when += duration + .16;
      }
      sources.at(-1).onended = () => { if (token===generation) stop(); };
    } catch {
      if (token!==generation) return;
      stop();
      audioNote.textContent = 'Masrur’s recording could not load. Tap Listen to try again.';
    }
  }
  listen.onclick = () => {
    if (listen.querySelector('span').textContent==='Stop') { autoRead=false; muted=true; stop(); }
    else { autoRead=true; muted=false; play(playlist); }
  };
  function button(parent, label, css, handler) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = css;
    b.textContent = label;
    b.onclick = handler;
    parent.append(b);
    return b;
  }
  function line(parent, text, css='') {
    const e = document.createElement('div');
    e.className = css;
    e.textContent = text;
    parent.append(e);
    return e;
  }
  function draw(picture,help=false) {
    const {bg,alt,type,content} = picture;
    const backdrop = new URL('assets/k-games/'+bg+'.webp',document.baseURI);
    display.style.setProperty('--yp-art', 'url("'+backdrop.href+'")');
    display.classList.toggle('yp-guided',help);
    pictureArea.innerHTML = `<div role="img" aria-label="${alt}" class="yp-board ${type}">${content}</div>`;
    if (help) {
      current().working.forEach(s=>line(working,s));
    }
  }
  function countApples() {
    const board = find('.yp-board');
    board.removeAttribute('role');
    board.removeAttribute('aria-label');
    const frame = find('.yp-frame');
    const apples = frame.querySelectorAll('span');
    const label = find('.yp-stack b');
    label.setAttribute('aria-live','polite');
    let n=0;
    const counter = button(board,'','yp-count',()=>{
      if (n===10) {
        apples.forEach(cell=>cell.classList.remove('yp-counted'));
        n=0;
      }
      play([audio?.counter[n]]);
      apples[n++].classList.add('yp-counted');
      label.textContent = n===10?'10 apples = 1 ten':n+(n===1?' apple':' apples');
    });
    counter.setAttribute('aria-label','Count the next apple');
    frame.replaceWith(counter);
    counter.append(frame);
  }

  const order = array => {
    const copy = [...array];
    for(let i=copy.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  };
  // The picture sequence and its guided questions share one Learn position.
  const exploring = subject!=='maths' && !hub && window.EnglishExplore && window.EnglishDiscoveries?.['1']?.[subject]?.[index];
  if (exploring) find('.yp-modes').insertAdjacentHTML('afterbegin','<button class="ex-mode" type="button" data-mode="explore">Explore</button>');
  if (hub && subject==='english') {
    const jump = document.createElement('button');
    jump.type='button';
    jump.textContent='Explore';
    jump.onclick=()=>location.assign('early-topic.html?year=1&subject=english&lesson=0&mode=explore');
    find('.yp-modes').prepend(jump);
  }
  const combined=window.grammarLesson||window.spellingLesson||window.readingLesson;
  if(window.readingLesson){
    // The paper asks about Pip, Dot, Blue and the meaning of tiny.
    const scenes=[
      ['Rex pulls a rope. The knot comes loose.','The rope changes when Rex pulls.'],
      ['A worm digs. It turns the soil.','Both sentences tell us about the worm.'],
      ['“Come in, Ash,” says Fay. Ash opens the door.','Fay speaks and Ash opens the door. Both are characters.'],
      ['Uma puts bread in the toaster. It pops up. She adds jam.','The bread pops up before Uma spreads the jam.'],
      ['Four mugs stand on a shelf.','Four tells how many. On a shelf tells where.'],
      ['The box is hollow. There is nothing inside.','The second sentence tells us that hollow means empty inside.']
    ];
    window.readingModels=[scenes[index]];
  }
  if(combined||exploring||hub&&subject==='english')find('[data-mode="learn"]').remove();
  else find('[data-mode="learn"]').textContent='Explore';
  const practiceSize=combined?20:10;
  const selected = params.get('mode');
  let mode = ['practice','test'].includes(selected) ? selected : exploring&&(combined||selected!=='learn'&&params.get('section')!=='examples') ? 'explore' : 'learn';
  const learnSize = pages.length + 10;
  // Vary the starting character for each literacy skill without mixing topic pools.
  const rotation = subject==='maths'?0:(index*3+(subject==='reading'?2:0))%10;
  const positions = {learn:0, practice:0, test:0};
  // Preserve the service-marked paper. Build separate application tasks for Practice.
  const grammarPictures=window.grammarLesson&&subject==='english'&&[0,1,5].includes(index);
  const spellingPictures=window.spellingLesson&&subject==='english'&&[2,4].includes(index);
  // Each picture has a fresh story for each skill. Keep the original marked paper intact.
  const readingPictures=window.readingLesson&&subject==='reading';
  function pictureStory(q,j){
    const pets=['cat','dog','frog','rabbit','bird','pig','duck','hen','fox','bee','fish','goat','mouse','tiger','bear','sheep','lion','cow','snake','turtle'];
    const data=[
      ['washes its paws','licks its fur','stretches','Roo','a rug','neat','Every hair is in place.','tidy','messy'],
      ['fetches a stick','sniffs the path','wags its tail','Ollie','a bench','keen','It cannot wait to play.','eager','unwilling'],
      ['catches a fly','calls for a mate','dives in','Mint','a lily','wary','It checks for danger before it moves.','careful','careless'],
      ['chews a leaf','twists its ears','ducks down','Nell','a stump','alert','Each little sound makes its ears turn.','listening closely','asleep'],
      ['builds a nest','collects twigs','adds soft grass','Sky','a branch','bold','It comes close without fear.','brave','scared'],
      ['sips some water','rolls in straw','shakes it off','Pearl','a fence','content','It has all it wants and grunts happily.','happy','cross'],
      ['shakes its wings','steps into the pond','paddles away','Sunny','a reed','soaked','Water drips from every feather.','very wet','dry'],
      ['calls to a chick','scratches the soil','finds a worm','Rose','a shed','proud','It holds its prize high for all to see.','pleased','ashamed'],
      ['follows a scent','lifts its nose','trots away','Rusty','a bush','sly','It tricks the guard and slips by.','clever at tricks','easy to fool'],
      ['visits a rose','collects pollen','returns home','Bram','a hive','laden','It carries as much pollen as it can.','loaded up','empty'],
      ['blows bubbles','turns in a circle','darts away','Flash','a shell','gleaming','Its scales shine in the sun.','shining','dull'],
      ['tugs a rope','stands up tall','plucks a leaf','Chip','a barrel','sturdy','Its strong legs hold it on the rocks.','strong','weak'],
      ['carries a pea','pokes out its nose','scurries out','Poppy','a boot','peckish','It looks for a bit of bread to eat.','a little hungry','full'],
      ['cools off in water','pads to the pool','steps in','Flame','a rock','striped','Dark lines run across its coat.','marked with lines','plain'],
      ['turns over a log','follows a scent','finds some honey','Oak','a cave','drowsy','Its eyes keep closing.','sleepy','wide awake'],
      ['follows the flock','waits by the gate','joins the flock','Belle','a trough','shorn','The farmer has cut off its wool.','with wool cut off','with long wool'],
      ['licks a paw','climbs a hill','looks around','Zig','a tree','restless','It walks up and down without settling.','unable to settle','asleep'],
      ['flicks its tail','lowers its head','takes a drink','Maple','a barn','thirsty','It drinks a whole bucket of water.','needing a drink','needing sleep'],
      ['tests the air','winds around a stick','unwinds again','Stripe','a log','coiled','Its body forms loops like a spring.','curled up','straight'],
      ['lifts its head','leaves the sand','enters the sea','Pebble','a jetty','safe','Inside its shell nothing can hurt it.','out of danger','in danger']
    ];
    const pet=pets[j], [action,first,last,name,place,word,clue,meaning,opposite]=data[j];
    const task=(model,prompt,answer,other,why)=>({picture:['pet',pet],model,prompt,answer,
      choices:[answer,...other],why,working:[why]});
    if(index===0)return task('At noon the '+pet+' '+action+'.','What is happening at noon?',action,
      [data[(j+1)%20][0],data[(j+3)%20][0]],'Read the words after the animal to find its action.');
    if(index===1)return task('A '+pet+' '+first+'. It '+last+'.','Which title covers both parts?',
      'A day with a '+pet,['A day with a '+pets[(j+2)%20],'A day with a '+pets[(j+6)%20]],'Who does “it” stand for?');
    if(index===2)return task('“Come back, '+name+'!” calls Lou. The '+pet+' turns to look.',
      'Who is Lou calling?',name,['Lou',data[(j+1)%20][3]],'Look inside the speech marks for the name Lou calls.');
    if(index===3)return task('Before it '+last+', the '+pet+' '+first+'.',j%2?'Which action happens later?':'Which action comes earlier?',
      j%2?last:first,[j%2?first:last],'Read the part after the comma first. The action after “before” comes later.');
    if(index===4)return task('I spot a '+pet+' beside '+place+'.','What is beside the '+pet+'?',place,
      [data[(j+3)%20][4],data[(j+5)%20][4]],'Read on from “beside” to find the place.');
    return task('The '+pet+' is '+word+'. '+clue,'Which meaning fits “'+word+'”?',meaning,[opposite],clue);
  }
  const picturePractice=readingPictures?unit.questions.map(pictureStory):spellingPictures?unit.questions.map(q=>{
    const pet=q.picture[1];
    if(index===2){
      const end=({duck:'ck',fish:'sh',rabbit:'it',sheep:'p',mouse:'se',snake:'ke',bee:'ee',cow:'ow'})[pet]||pet.slice(-1);
      return {picture:q.picture,model:pet.slice(0,-end.length)+'____',prompt:'What is missing at the end of this animal’s name?',
        choices:[end,...['m','s','n','d'].filter(x=>x!==end).slice(0,2)],answer:end,working:['Listen to the end of the name.']};
    }
    const match=({cat:'kite',dog:'doll',frog:'fan',rabbit:'ring',bird:'bus',pig:'pot',duck:'desk',hen:'hill',
      fox:'fork',bee:'bag',fish:'farm',goat:'gum',mouse:'mat',tiger:'tap',bear:'box',sheep:'shoe',lion:'lip',
      cow:'key',snake:'sock',turtle:'tent'})[pet];
    return {picture:q.picture,model:pet,prompt:'Which word begins with the same sound as '+pet+'?',
      choices:[match,...['web','jam','nut'].filter(x=>x[0]!==match[0]).slice(0,2)],answer:match,working:['Say both words slowly. Listen to the beginning.']};
  }):grammarPictures?unit.questions.map((q,j)=>{
    const pet=q.picture[1];
    const actions=['purrs','barks','croaks','sniffs','chirps','grunts','paddles','clucks','runs','flies','dives','eats','hides','stretches','rests','walks','roars','grazes','turns','swims'];
    const action=actions[j],s='The '+pet+' '+action;
    if(index===0){
      const answer=j%2?s+' outside.':'A little '+pet+' '+action+'.';
      return {picture:q.picture,model:'',prompt:'Which tells a whole idea about the '+pet+'?',answer,
        choices:[answer,'The little '+pet+' near the tree.','Near the '+pet+' in the sun.'],working:['Look for who and what happens.']};
    }
    if(index===1){
      const verb=j%2===1;
      return {picture:q.picture,model:s+' nearby.',prompt:verb?'Which word tells what happens?':'Which word names the animal?',
        answer:verb?action:pet,choices:[action,pet,'nearby'],working:['A noun names something. A verb can show an action.']};
    }
    const question=j%2===0;
    return {picture:q.picture,model:(question?'Is the '+pet+' hungry':s+' today')+' ____',prompt:'How should the sentence end?',
      answer:question?'?':'.',choices:['.','?'],working:['Does the speaker want an answer or tell you something?']};
  }):null;
  const records = (source=unit.questions) => source.map(q=>({choices:order(q.choices),answer:null,help:false}));
  let marks=records(picturePractice||unit.questions), test=records(), testOrder=order([...test.keys()]);
  let started=false, submitted=false, deadline, timer;
  function currentIndex() {
    if (mode==='test') return testOrder[positions.test];
    const offset = mode==='learn' ? positions.learn-pages.length : positions.practice;
    if(combined&&mode==='practice')return (offset+rotation)%10+10*Math.floor(offset/10);
    return (offset+rotation)%10 + (mode==='practice'?10:0);
  }
  const current = () => (mode==='practice'&&picturePractice||unit.questions)[currentIndex()];
  function move(name, n=positions[name]) {
    if(subject==='maths' && (name==='practice'||name==='test')){
      location.assign('early-topic.html?year=1&subject=maths&lesson='+index+'&mode='+name);
      return;
    }
    positions[name]=n;
    mode=name;
    render();
    if (name==='explore') return;
    stage.focus({preventScroll:true});
    if (display.getBoundingClientRect().top<0) display.scrollIntoView({block:'start'});
  }
  section.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>move(b.dataset.mode));
  if (!hub) {
    const practiceLink = document.querySelector('#lesson header a[href="practice.html"]');
    if (practiceLink) {
      const url = new URL(location.href);
      url.searchParams.set('mode','practice');
      practiceLink.href = url.href;
      practiceLink.onclick = event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        if (!started) move('practice');
      };
    }
  }
  function message(label, at, size) {
    stage.textContent=label;
    find('.yp-progress div').style.width=(100*at/size)+'%';
  }
  function modelPage() {
    const i = positions.learn;
    const page = pages[i];
    message('Example · '+(i+1)+' of '+learnSize,i+1,learnSize);
    draw(page.picture);
    if (key==='maths0' && i===0) countApples();
    const model = line(box,'','yp-model');
    if (subject==='maths') {
      const pair=page.model.split(' = ');
      if(pair.length===2){
        model.append(pair[0]+' = ');
        const reveal=line(model,'','yp-check-model');
        const check=button(reveal,'Check my idea','',()=>{
          reveal.replaceChildren();
          const result=document.createElement('output');
          result.textContent=pair[1];reveal.append(result);
          play(playlist);
        });
        check.setAttribute('aria-label','Reveal the answer to '+pair[0]);
      }else model.textContent=page.model;
    }
    else page.model.split(' ').forEach((word,j)=>{
      const id=audio?.tiles[word.toLowerCase().replace(/[.,?!]/g,'')];
      const tile=button(model,word,'',()=>{
        play([id],tile);
        if(key==='reading4'&&i===1) note.textContent=word==='Two'?'Yes! Two tells us how many.':'Try the first word.';
      });
      tile.style.setProperty('--i',j);
    });
    if (key==='english2' && i>0) model.classList.add('yp-blend');
    const p=document.createElement('p');
    p.textContent=page.line;
    box.append(p);
    playlist=[voice?.[0][i]];
    if (i) button(controls,'← Back','yp-back',()=>move(mode,i-1));
    button(controls,'Replay','yp-replay',()=>{render();if(!autoRead)play(playlist);});
    button(controls,i===pages.length-1?'Your turn →':'Next →','yp-next',()=>move('learn',i+1));
  }


  function question() {
    const exam=mode==='test';
    const n=positions[mode], idx=currentIndex(), q=current();
    const record=(exam?test:marks)[idx];
    const [read=[],choices=[],guide=[]]=voice?.[1][idx]||[];
    const finished=!exam&&record.answer===q.answer;
    const assisted=record.help&&!exam;
    const label={learn:'Example',practice:'Practice',test:'Test'}[mode];
    const size=exam?20:mode==='learn'?learnSize:practiceSize;
    message(label+' · '+(n+1)+' of '+size,n+1,size);
    draw(questionScene(q,assisted),assisted);
    if (q.model) line(box,q.model,'yp-question-model');
    line(box,q.prompt||unit.instruction,'yp-question-line');
    const prompt=[...read,...record.choices.map(c=>choices[q.choices.indexOf(c)])];
    playlist=prompt;
    record.choices.forEach(choice=>{
      const b=button(options,choice,'',async()=>{
        if (exam) {
          stop();
          record.answer=choice;checkpoint();
          options.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
          if (n===19) render(false);
          return;
        }
        if (!await acornMark(q,choice))return;if (choice===q.answer) {
          record.answer=choice;
          render(false);
          find('.yp-next').focus({preventScroll:true});
          if (autoRead) play(playlist);
        } else {
          record.help=true;
          record.missed=choice;
          render(false);
          if (!muted) play(playlist);
          if (display.getBoundingClientRect().top<0) display.scrollIntoView({block:'start'});
        }
      });
      if (exam) b.setAttribute('aria-pressed',String(choice===record.answer));
      if (choice==='?'||choice==='.') b.setAttribute('aria-label',choice==='?'?'Question mark':'Full stop');
      if (choice===record.missed&&!finished) b.classList.add('yp-retry');
      if (finished) {
        b.disabled=true;
        if (choice===q.answer) b.classList.add('yp-right');
      }
    });
    if(!readingPictures && !grammarPictures && !spellingPictures && mode==='practice' && n%2 && !finished && !assisted){
      if(!q.markId)window.ResponseLab?.attach(options,null,q.answer,q.prompt||unit.instruction,subject,{values:record.choices});
      if(options.classList.contains('rl-conceal'))playlist=read;
    }
    if(subject==='reading' && mode==='practice' && finished){
      window.ResponseLab?.reading(working,{text:q.model||q.prompt,prompt:q.prompt||unit.instruction,answer:q.answer,tip:q.why});
    }
    if (exam) return testControls(n);
    if (finished) {
      note.textContent=assisted?'You did it with the picture!':'Well done!';
      playlist=[audio?.feedback[0],...guide.slice(1)];
    } else if (assisted) {
      note.textContent=(readingPictures&&mode==='practice'?q.why:unit.guide)+' Try again.';
      playlist=[...guide,audio?.feedback[2]];
    }
    if (n) button(controls,'← Back','yp-back',()=>move(mode,n-1));
    if (!finished) {
      button(controls,assisted?'See it again':'Show me how','yp-help',()=>{
        record.help=true;
        render(false);
        play(playlist);
        if (display.getBoundingClientRect().top<0) display.scrollIntoView({block:'start'});
      });
      if (assisted) button(controls,'Hear question','yp-hear',()=>play(prompt));
    } else {
      button(controls,n===size-1?'Finish →':'Next →','yp-next',()=>move(mode,n+1));
    }
  }
  function complete() {
    const start=mode==='learn'||combined?0:10;
    const helped=marks.slice(start,start+practiceSize).filter(r=>r.help).length;
    if(combined)window.saveLanguageResult?.('practice',practiceSize-helped,practiceSize);
    const total=mode==='learn'?learnSize:practiceSize;
    message(mode==='learn'?'Examples complete!':'Practice complete!',total,total);
    draw(scene('orchard','Three gold stars',group('star',3)));
    line(box,practiceSize+' of '+practiceSize+' questions completed','yp-question-model');
    line(box,(practiceSize-helped)+' on your own · '+helped+' with help','yp-question-line');
    playlist=[audio?.feedback[4]];
    button(controls,'Try again','yp-replay',()=>{
      marks.splice(start,practiceSize,...records(picturePractice||unit.questions).slice(start,start+practiceSize));
      move(mode,0);
    });
    if (mode==='learn') button(controls,'Practice →','yp-next',()=>move('practice'));
    else if(combined)button(controls,'Review notes','yp-next',()=>move('explore'));
    else button(controls,'Review examples','yp-next',()=>move('learn',0));
  }
  // Test uses both sets in a new order. Keep answers private until submission.
  function tick() {
    const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    const clockLabel=find('.yp-time');
    if (clockLabel) clockLabel.textContent='Time left '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
    if (!left) finishTest();
  }
  let account,again=false;
  function checkpoint(mark=null){
    if(account)account.save(testOrder.map(i=>test[i].answer==null?null:test[i].choices.indexOf(test[i].answer)),positions.test,mark);
  }
  async function finishTest() {
    if(!started)return;
    clearInterval(timer);if(!await acornSubmit(unit.questions,test.map(t=>t.answer)))return;
    checkpoint(test.filter((r,i)=>r.answer===unit.questions[i].answer).length);
    if(combined)window.saveLanguageResult?.('test',test.filter((r,i)=>r.answer===unit.questions[i].answer).length,test.length);
    clearInterval(timer);
    submitted=true;
    started=false;
    if (mode==='test') move('test',0);
  }
  function testControls(n) {
    line(controls,'','yp-time');
    if(n) button(controls,'← Back','yp-back',()=>move('test',n-1));
    if(n<19) button(controls,'Next →','yp-next',()=>move('test',n+1));
    const unanswered=testOrder.findIndex(i=>test[i].answer===null);
    if(n===19&&unanswered>=0) button(controls,'Go to question '+(unanswered+1),'yp-next',()=>move('test',unanswered));
    button(controls,'Submit test','yp-submit',()=>{
      if (unanswered<0) return finishTest();
      note.textContent='Some questions are blank. Finish anyway?';
      controls.replaceChildren();
      button(controls,'Keep going','',()=>move('test',unanswered));
      button(controls,'Finish now','yp-next',finishTest);
    });
    tick();
  }
  function assessment() {
    if (started){checkpoint();return question()}
    if (!submitted) {
      message('Test',0,20);
      draw(pages[0].picture);
      playlist=[audio?.feedback[5]];
      line(box,'20 questions · 20 minutes','yp-question-model');
      line(box,'Apply what you learned. Check your answers before you finish.','yp-question-line');
      const launch=button(controls,'Start test','yp-next',async ()=>{
        launch.disabled=true;
        try{
          if(subject==='english')account=await YearTests.open('1','english','topic.'+index,stage,again);
          const reset=()=>{test=records();testOrder=order([...test.keys()])};
          if(account){
            unit.questions=await acornDraw({kind:'picture',year:'1',subject,unit:index,seed:account.seed,test:true});
            unit.questions.forEach(q=>q.choices.sort());
            account.draw(reset);
          }else reset();
          deadline=account?.attach(testOrder.map(i=>[unit.questions[i].prompt,unit.questions[i].answer,test[i].choices]),1200000)??Date.now()+1200000;
          account?.saved?.answers.forEach((v,n)=>{
            if(v!=null){const r=test[testOrder[n]];r.answer=r.choices[v]}
          });
          submitted=!!account?.complete;started=!submitted;again=false;
          if(submitted&&!await acornSubmit(unit.questions,test.map(t=>t.answer)))return;
          if(started)timer=setInterval(tick,1000);
          move('test',submitted?0:account?.saved?.position||0);
          if(started)tick();
        }finally{launch.disabled=false}
      });
      if(subject==='english'&&!again)YearTests.label(launch,'1','english','topic.'+index);
      return;
    }
    const n=positions.test, q=current(), idx=currentIndex();
    const score=test.filter((r,i)=>r.answer===unit.questions[i].answer).length;
    message('Review · '+(n+1)+' of 20',n+1,20);
    draw(questionScene(q,true),true);
    line(box,'Score · '+score+' / 20','yp-question-model');
    line(box,[q.model,q.prompt||unit.instruction].filter(Boolean).join(' '),'yp-question-line');
    note.textContent='Your answer — '+(test[idx].answer??'Skipped')+' · Correct answer — '+q.answer;
    playlist=voice?.[1][idx][2]||[];
    if (n) button(controls,'← Back','yp-back',()=>move(mode,n-1));
    if (n<19) button(controls,'Next →','yp-next',()=>move(mode,n+1));
    button(controls,'New test','yp-replay',()=>{again=true;submitted=false;move(mode,0);});
  }
  function render(speak=true) {
    stop();
    playlist=[];
    if(options.previousElementSibling?.classList.contains('rl-short'))options.previousElementSibling.remove();
    options.classList.remove('rl-conceal');
    options.style.removeProperty('display');
    [box,working,options,controls,note,audioNote].forEach(el=>el.replaceChildren());
    section.querySelectorAll('[data-mode]').forEach(b=>{
      b.setAttribute('aria-pressed',String(b.dataset.mode===mode||exploring&&mode==='learn'&&b.dataset.mode==='explore'));
      b.disabled=started&&b.dataset.mode!=='test';
    });
    if (exploring) {
      window.EnglishExplore.sync(mode==='learn'?'explore':mode);
      const here=new URL(location.href);if(mode==='learn')here.searchParams.set('section','examples');else here.searchParams.delete('section');history.replaceState(history.state,'',here);
      display.querySelector('.ex-card')?.remove();
      if(mode==='explore'){
        window.EnglishExplore.show(display,'1',subject,index,()=>move(combined?'practice':'learn'),speak,combined?'Start practice →':'Picture examples →');
        return;
      }
    }
    if (mode==='learn' && positions.learn<pages.length) {modelPage();if(exploring)button(controls,'← Topic notes','',()=>move('explore'));}
    else if (mode==='test') assessment();
    else if (positions[mode]===(mode==='learn'?learnSize:practiceSize)) complete();
    else question();
    listen.hidden=playlist.length===0;
    if (autoRead && speak && playlist.length) play(playlist);
  }
  if (hub) {
    // Keep all starting links together. English includes the separate Reading collection.
    const syllabus=document.createElement('details');
    syllabus.className='yp-syllabus';
    const summary=document.createElement('summary');
    summary.textContent='Year 1 learning plan';
    syllabus.append(summary);
    const topics=subject==='maths'
      ? Array.from({length:9},(_,n)=>'maths'+n)
      : ['english4','english2','reading0','english0','english1','english5','reading2','reading3','reading4','reading1','reading5','english3'];
    const list=document.createElement('ol');
    for (const id of topics) {
      const li=document.createElement('li');
      const link=document.createElement('a');
      link.href='early-topic.html?year=1&subject='+id.slice(0,-1)+'&lesson='+id.slice(-1)+(subject==='maths'?'':'&mode=explore');
      link.textContent=window.YearOneQuestions[id].goal;
      li.append(link);
      list.append(li);
    }
    syllabus.append(list);
    section.append(syllabus);
    const mixed=document.querySelector('.maths-practice h2');
    if(mixed) mixed.textContent=subject==='maths'?'Extra practice across Maths':'Extra grammar practice';
  }
  render(mode!=='explore');
  hero.replaceChildren(section);
  hero.classList.add('yp-host');
  section.addEventListener('click',e=>{if(e.target.closest('a'))stop();});
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',event=>{if(event.persisted && started) tick();});
  if(location.hash==='#activity') display.scrollIntoView({block:'start'});
})();

