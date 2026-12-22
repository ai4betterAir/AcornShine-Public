// Companion prompts for the separate English workshop and early reading libraries.
(() => {
  const {make,photo}=window.EnglishExplore;
  const panel=document.querySelector('#activityPanel');
  const watched=document.querySelector(panel?'#learnText':'#title');
  if(!watched) return;
  const box=document.createElement('details');
  box.className='ex-library';
  if(panel) panel.prepend(box);
  else document.querySelector('.story-head').after(box);
  const summary=make(box,'summary','');
  const intro=make(box,'div','ex-intro');
  const patterns=[
    [/rainbow/,'rainbow'],[/rain|umbrella|shower|storm/,'rain'],[/flower|seed|plant|grow/,'grow'],
    [/garden|yard/,'garden'],[/oak|acorn/,'oak'],[/tree|forest/,'roots'],[/bridge/,'bridge'],
    [/beach|water|ocean|\bsea\b|coast|swim/,'wave'],[/bird|wing/,'bird'],[/bee\b/,'bee'],
    [/dog|puppy/,'dog'],[/\bcat\b|kitten/,'cat'],[/farm|chick/,'hen'],[/fish/,'fish'],
    [/ball\b|sport/,'ball'],[/bike|bicycle/,'bike'],[/kite/,'kite'],[/lost|track|mystery/,'track'],
    [/hat\b/,'hat'],[/train\b/,'train'],[/library|book|read/,'nook'],[/travel|map|journey/,'map'],
    [/music|song|dance/,'violin'],[/news|report/,'news'],[/speech|debate|talk|perform/,'stage'],
    [/letter|postcard|invitation/,'note'],[/shop|market/,'shop'],[/story|diary|memoir/,'journal']
  ];
  function refresh(){
    const y=panel?String(grade):location.pathname.includes('year1')?'1':'2';
    const kind=panel?skill:'reading';
    const unit=panel?currentLessons()[lesson]:null;
    const title=panel?(unit?.title||unit?.t):watched.textContent;
    if(!title)return;
    const firstLine=(s='')=>String(s).split(/(?<=[.!?])\s+|\n/)[0];
    const excerpt=kind==='reading'?firstLine(panel?unit.p:document.querySelector('#story').textContent):
      kind==='spelling'?unit.words?.slice(0,3).join(' · '):kind==='writing'?firstLine(unit.prompt):unit.t;
    const young=Number(y)<=2;
    const prompts=young?{
      reading:'Say what you picture in your head. Which word helped you see it?',
      writing:'Tell someone your idea first. Who or what will you write about?',
      spelling:'Say a word slowly. Which letters work together to make one sound?',
      grammar:'Say a sentence of your own. Change one word and listen for the difference.'
    }:{
      reading:'Make a prediction from the opening. Which words support it? Revisit your prediction after reading.',
      writing:'Who will read your piece? Pick an opening that gives that reader a reason to keep going.',
      spelling:'Find a pattern in these words. Change one part and explain whether the spelling rule still works.',
      grammar:'Write a short example using the rule. Change one part, then explain the effect on meaning.'
    };
    const key=(kind==='reading'||kind==='writing')&&patterns.find(([re])=>re.test(title.toLowerCase()))?.[1] ||
      ({reading:'nook',writing:'pen',spelling:'letters',grammar:'highlight'})[kind];
    summary.textContent='Explore · '+title;
    intro.replaceChildren();
    photo(intro,key);
    const text=make(intro,'div','ex-text');
    make(text,'div','ex-tag',kind==='reading'?'Read the opening':'Think first');
    make(text,'div','ex-model',excerpt||title);
    if(panel)make(text,'div','ex-hint',watched.textContent);
    else {
      const word=document.querySelector('#words span');
      make(text,'div','ex-hint',word?'Word to notice — '+word.textContent:'Look for words that tell you where the story begins.');
    }
    make(text,'div','ex-try',prompts[kind]);
  }
  new MutationObserver(refresh).observe(watched,{childList:true,subtree:true,characterData:true});
  refresh();
})();
