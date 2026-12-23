// Standalone, ungraded picture investigations. No scores, recordings or storage.
(() => {
  'use strict';
  const captions = {
    apple:'A red apple beside a wooden A', letters:'Colourful alphabet letters', ball:'A football on grass',
    capital:'A capital B and a blue ball', dog:'A puppy running across grass', cat:'A cat in a garden',
    egg:'An egg in an egg cup', fish:'A goldfish swimming', goat:'A white goat grazing', hat:'A straw hat with a red bow',
    bee:'A bee flying near purple flowers', jar:'An empty glass jar', key:'An ornate key beside two chests',
    '+leaf':'Water droplets on a leaf', '@moon':'The moon above trees', nose:'A dog’s nose', octopus:'An octopus underwater',
    pig:'A pink pig', '@crown':'A jewelled crown', rabbit:'A white rabbit with long ears', sun:'Sunlight across the water',
    tiger:'A tiger in the forest', rain:'A blue umbrella in the rain', violin:'A wooden violin and bow',
    '@whale':'A whale swimming near the surface', box:'A cardboard box', yarn:'A ball of red yarn', zebra:'A zebra on the grass',
    '~fan':'A red paper fan', tiles:'Three wooden letter tiles spelling cat', hen:'A red hen pecking at straw',
    '@apples':'Apples on a tree', train:'A toy train on a track', stop:'A pencil drawing a full stop',
    draw:'A drawing of a house and a tree', grow:'Stages from a seedling to a sunflower', boots:'Rain boots and coat in a shower',
    pencil:'A pencil drawing a line', bike:'A red bicycle by a fence', kite:'A red kite in the sky', diary:'A drawing of flowers in a notebook',
    question:'A red question mark', garden:'A little red door in a garden', bird:'A kingfisher flying over water',
    shop:'A shop near the beach', track:'Boot prints in mud', open:'A shop sign saying OPEN', bridge:'A wooden bridge over a stream',
    marks:'An exclamation mark and a question mark', note:'A blank card with envelopes and a pencil', eraser:'An eraser by a pencil',
    rainbow:'A rainbow over hills', run:'Shoes on a running track', icecream:'Two flavours of ice cream in cones',
    mic:'A microphone on a desk', ship:'A model sailing ship in a bottle', lantern:'A lantern lighting a book', wave:'A breaking wave',
    cans:'Two tin cans joined by string', puzzle:'Three interlocking puzzle pieces', tabs:'Books marked with colourful tabs',
    journal:'A journal and compass', oak:'Acorns beside a young oak', gate:'A wooden garden gate', roots:'The roots of a large tree',
    replay:'A green rewind button', quill:'A feather pen beside an ink bottle', highlight:'A highlighted line of text',
    spikes:'Running spikes on a track', phones:'Two telephones', chain:'Heavy metal links', silk:'Soft folds of blue fabric',
    balance:'A pair of scales', treasure:'Light spilling from a chest', map:'An open atlas', stage:'A microphone on stage',
    span:'A suspension bridge at dusk', type:'A printing press', wall:'A stone wall', pen:'A fountain pen on paper',
    glasses:'Reading glasses on a book', plane:'A paper plane in flight', news:'A newspaper and camera',
    '@archive':'A stack of old volumes', '@globe':'A globe in a library', '@podium':'A lectern in a debating chamber',
    '@memoir':'A handwritten journal and photographs', nook:'A cosy reading corner', clue:'A magnifying glass over a map'
  };
  function make(parent, tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }
  function photo(parent, key) {
    const group = {'@':'knowledge-home','+':'science-y4','~':'science-k6'}[key[0]];
    const img = make(parent,'img','ex-photo');
    img.alt = captions[key];
    img.src = 'assets/' + (group ? group+'/'+key.slice(1) : 'english-gallery/'+key) + '.webp';
    img.width=376;
    img.height=248;
    return img;
  }
  function sync(mode, update=true) {
    const u = new URL(location.href);
    if (update && u.searchParams.get('mode') !== mode) {
      u.searchParams.set('mode',mode);
      history.replaceState(history.state,'',u);
    }
    for (const a of document.querySelectorAll('#lesson .as-topic-strip a')) {
      const link = new URL(a.href);
      link.searchParams.set('mode',mode);
      a.href=link.href;
    }
  }
  function show(host, year, subject, id, next, focus=false, nextLabel='Start practice →') {
    const row = window.EnglishDiscoveries[year][subject][id];
    const [key,model,ask,answer,other,hint,why,tryIt] = row;
    host.querySelector('.ex-card')?.remove();
    const young = ['K','1','2'].includes(year);
    const card = make(host,'section','ex-card'+(young?' ex-young':''));
    card.setAttribute('aria-label','Explore');
    card.dataset.fractionDisplay='off';
    const intro = make(card,'div','ex-intro');
    photo(intro,key);
    const text = make(intro,'div','ex-text');
    const label = make(text,'div','ex-tag',young?'Look and say':'Read closely');
    label.tabIndex=-1;
    make(text,'div','ex-model',model);
    make(text,'div','ex-hint',hint);
    const task = make(card,'div','ex-task');
    make(task,'div','ex-tag','Think first');
    make(task,'div','ex-question',ask);
    const choices = make(task,'div','ex-options');
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label',ask);
    const feedback = make(task,'div','ex-feedback');
    feedback.setAttribute('role','status');
    const reason = make(task,'div','ex-reason');
    reason.hidden = true;
    make(reason,'strong','',answer);
    make(reason,'div','',why);
    make(reason,'div','ex-try','Your turn — '+tryIt);
    const actions = make(card,'div','ex-actions');
    const reveal = make(actions,'button','ex-why','Show why');
    reveal.setAttribute('aria-expanded','false');
    const go = make(actions,'button','ex-go',nextLabel);
    reveal.type=go.type='button';
    go.onclick=next;
    function explain(open) {
      reason.hidden=!open;
      reveal.textContent=open?'Hide explanation':'Show why';
      reveal.setAttribute('aria-expanded',String(open));
    }
    reveal.onclick=()=>explain(reason.hidden);
    const options=[answer,other];
    if (Math.random()<.5) options.reverse();
    for (const value of options) {
      const option=make(choices,'button','',value);
      option.type='button';
      option.setAttribute('aria-pressed','false');
      option.onclick=()=>{
        for (const b of choices.children) {
          b.setAttribute('aria-pressed',String(b===option));
          b.className='';
        }
        const ok=value===answer;
        option.className=ok?'ex-right':'ex-again';
        feedback.textContent=ok?'That’s right!':'Have another look. '+hint;
        explain(ok);
      };
    }
    if(focus) {
      label.focus({preventScroll:true});
      if(card.getBoundingClientRect().top<0)host.closest('#activity')?.scrollIntoView({block:'start'});
    }
  }
  window.EnglishExplore={show,sync,photo,make};
})();

