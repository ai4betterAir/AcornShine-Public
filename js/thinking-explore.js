
import {card} from './thinking-player.js?v=reading1';

// Both courses see the method before attempting the independent bank.
const methodNotes={
 logic:[['Read rules in the correct direction','“All swimmers wear caps” means swimmer → cap. A person wearing a cap need not be a swimmer. If a person lacks a cap, they cannot be a swimmer under the rule.'],['Combine conditions','If a locker needs a key AND a code, both must be present. OR means at least one; exactly one forbids both. “If and only if” works in both directions.'],['Use chains and exceptions','If A implies B and B implies C, A implies C. Check any “unless” or “except” clause before applying the usual rule.'],['Test certainty','For “must”, try to construct a counterexample. For “could”, find one valid example. For “cannot”, check that every possible case fails.']],
 evidence:[['Limit the claim','A survey of 15 visitors tells you about those 15, not everyone in town. Check who was surveyed and what is missing.'],['Compare fairly','Use equal periods and conditions, or rates when totals differ. A class with more students may read more total books without reading more per student.'],['Separate correlation and cause','Two changes happening together do not establish causation. Look for competing explanations, a control and repeatable observations.'],['Interpret uncertainty','A forecast, average or estimate does not guarantee every individual result. Use only the precision and scope of the data.']],
 order:[['Represent positions','Write slots 1 to 6 and place fixed positions first. “Before” is not the same as “immediately before”.'],['Combine partial orders','If K is before L and L before M, then K is before M. Keep separate chains until a clue connects them.'],['Try remaining positions','If a clue allows either end, test both. Reject any arrangement that breaks even one rule.'],['Must, could, earliest','A must-answer holds in every valid arrangement; a could-answer needs one. For earliest, compare all permitted positions.']],
 seating:[['Draw the row','Label left-to-right positions so next to, between and immediately before have precise meanings.'],['Place blocks and gaps','Treat two adjacent seats as a block. “Exactly two between” means their position numbers differ by three.'],['Check exclusions','An occupied position cannot be reused. If seats 2 and 5 are allowed, test each separately.'],['Verify all clues','Do not stop at the first arrangement if asked what must be true. Check the remaining possibilities.']],
 time:[['Use a common unit','Convert hours to minutes. 1 h 20 min = 80 min. Use a timeline for midnight and elapsed time.'],['Work backwards','To arrive at 15:00 with 25 min of travel and 10 min spare, leave by 14:25.'],['Repeat and overlap','For repeated events find the common multiple of intervals. An overlap begins at the later start and ends at the earlier finish.'],['Serial versus simultaneous','Sequential durations add; simultaneous tasks finish when the longest ends. Count gaps, not just events.']],
 number:[['Reverse a machine','If 4x + 3 = 31, undo +3 first and then ÷4, giving 7.'],['Use the sum and gap','If two numbers total 64 and differ by 14, the larger is (64 + 14) ÷ 2 = 39.'],['Find a pattern','Compare differences, then ratios or alternating operations. Test the rule against every known term.'],['Check constraints','For a minimum, test the boundary: if 9 packs hold 90 objects and you have 91, you need 10 packs.']],
 rate:[['Find a unit rate','$18 for six pens means $3 per pen. Multiply that common rate by the new quantity.'],['Use consistent units','Speed = distance ÷ time. Convert minutes to hours before using km/h.'],['Combine rates correctly','Two taps adding 5 and 7 litres per minute add 12 L/min. An outlet subtracts its rate.'],['Use total distance and time','For average speed, add both distances and both times before dividing. Do not average speeds unless times are equal.']],
 data:[['Read labels and units','Identify the rows, columns, scale and exact quantity asked for.'],['Use appropriate summaries','Mean = total ÷ count. Median is the middle after sorting. Mode occurs most often; range = largest − smallest.'],['Compare like with like','Compare per-person or percentage values when groups differ in size. Do not confuse percentage change with an absolute difference.'],['Handle missing values','Multiply mean by count to reconstruct the total; subtract the known values.']],
 probability:[['Count outcomes','Probability = favourable outcomes ÷ equally likely total outcomes. Simplify fractions.'],['Track replacement','With replacement, the next chance is unchanged. Without replacement, update both the total and relevant favourable count.'],['Combine events','Multiply independent events for AND. Add disjoint events for OR. For at least one, subtract the probability of none from 1.'],['Check guarantees','To guarantee a match, consider the worst possible sequence before a repeated category is forced.']],
 family:[['Draw generations','Place grandparents above parents, parents above children. Each parent-child link is one generation.'],['Trace side branches','A parent’s sibling is an aunt or uncle. Children of full siblings are first cousins.'],['Distinguish shared parents','Full siblings share two biological parents; half siblings share one. A step-parent is a parent’s spouse, not necessarily a biological parent.'],['Use only stated facts','Names do not establish gender, parent’s side or other relationships. Use explicitly stated family terms.']],
 argument:[['Separate claim and reason','Identify what the speaker wants you to accept, then identify the evidence offered.'],['Find the missing assumption','A plan to shorten queues by adding a counter assumes capacity, not another bottleneck, causes the queue.'],['Strengthen or weaken','Choose evidence that changes confidence in the claim directly. A competing explanation or counterexample may weaken it.'],['Identify flawed arguments','Popularity, personal criticism, a false either-or, circular reasoning and weak analogies are not substitutes for relevant evidence.']],
 sets:[['Use a Venn diagram','Put overlap in the shared region first, then fill each only-region. Total union = A + B − both.'],['Read quantifiers','All A are B does not mean all B are A. Some means at least one. None means zero overlap.'],['Count exactly one','Subtract the overlap twice from the two category totals. Neither = universal total − union.'],['Test minimum and maximum','Minimum overlap is the excess of both sizes over the universe (or zero). Maximum overlap is the smaller set size.']],
 visual:[['Track position and orientation','Compare filled cells, angles, orientation, and count separately.'],['Apply transformations','A clockwise quarter-turn moves the top edge to the right. Reflection reverses across the mirror axis.'],['Check sequences','Apply one consistent rule to each consecutive figure; alternating rules can use two steps.'],['Eliminate distractors','Verify every cell or edge; a figure that matches only part of the reference may be wrong.']],
 cube:[['Use opposite pairs','On a cube each face has one opposite and four neighbouring faces. Opposite faces never share an edge.'],['Track rotations','Write top, bottom, front, back, left, right. Update all positions together after each roll.'],['Fold nets','Hold one face still. Fold neighbouring squares by 90 degrees; check that six different directions result.'],['Painted cubes','Corners have 3 painted faces, edge-interior cubes 2, face-interior cubes 1, and internal cubes none.']],
 ocfigures:[['Compare one property at a time','Look for orientation, symmetry, cell count, connectivity, and size.'],['Work through sequences','Check every successive transformation, not just the last two.'],['Count all sizes','Count the smallest complete shapes, then larger compounds. Only closed boundaries count.']],
 symmetry:[['Locate the mirror line','Reflect each point an equal distance on the opposite side. Vertical reflection swaps left and right; horizontal swaps top and bottom.'],['Diagonal symmetry','In a square grid a main-diagonal reflection swaps row and column numbers.'],['Count axes','Test vertical, horizontal and both diagonals separately. A 180-degree turn is rotational symmetry, not a mirror line.']],
 figurematch:[['Compare landmarks','Start at a distinctive corner or cluster; then check the rest of the grid.'],['Distinguish turn and mirror','A rotation preserves handedness; reflection changes it. Apply only the stated movement.'],['Check every cell','An almost identical grid can differ in just one position. Compare row by row.']],
 visualpatterns:[['Test the rule','Track the number of filled cells, then movement, reflection, growth or inversion.'],['Consider alternating operations','An A-B-A-B pattern may alternate different moves or two grid states.'],['Wrap and rotate','When a shift wraps, a cell leaving an edge reappears on the opposite edge. Recheck all cells after the next step.']],
 figureodd:[['Choose a precise property','Compare the exact criterion stated, such as filled-cell count, symmetry, shared edges or corners.'],['Check all four choices','Three options must meet the same criterion and exactly one must fail.'],['Connectivity and groups','Cells sharing an edge are connected; touching at a corner alone does not join groups.']],
 shapecount:[['Count by size','Count the 1-by-1 squares first, then 2-by-2 and larger squares. For rectangles use width and height.'],['Require complete sides','A missing line means the candidate shape is not closed. Diagonals may form additional triangles.'],['Avoid double counting','Use an organised list by size, orientation or vertex combinations and sum the subtotals.']]
};

function css(href){
  return new Promise(resolve=>{
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href=href;
    link.onload=link.onerror=resolve;
    document.head.append(link);
  });
}
// Reading and Thinking share the navigation, independent answer cards and audio controls.
export async function mount(topics,oc,requested,reader=null){
  const subject=reader?'Reading':'Thinking Skills';
  const topicLabel=reader?'Reading topics':'Thinking topics';
  const current=topics.find(t=>t[0]===requested)||topics[0];
  const [id,,title]=current;
  const course=oc?'OC':'Selective';
  const base=reader?(oc?'selective-practice.html?exam=oc&stream=reading':'selective-reading-practice.html'):
    'selective-practice.html?'+(oc?'exam=oc&':'')+'stream=thinking';
  const url=(key,view='explore')=>base+(base.includes('?')?'&':'?')+(key?'topic='+key+'&':'')+'view='+view;
  const home=oc?'oc.html':'selective.html';
  const cards=reader?null:await acornDraw({kind:'think-models',course:oc?'oc':'selective',topic:id});
  const model=i=>reader?reader(id,!oc,i):cards[i];
  const opening=model(0);
  const classes=reader?['Close reading','Language and style','Structure and evidence']:['Reading clues','Numbers and data','Words and relationships','Visual reasoning'];
  const groups=reader?[topics.slice(0,3),topics.slice(3,6),topics.slice(6)]:[topics.slice(0,4),topics.slice(4,9),topics.slice(9,12),topics.slice(12)];
  const links=groups.map((g,j)=>`<div class="mr-group"><div class="mr-strand">${classes[j]}</div>${g.map(([key,icon,name])=>
    `<a href="${url(key)}" ${key===id?'aria-current="page"':''}><i aria-hidden="true" style="--h:${[261,187,353,208][j]}">${icon}</i>${name}</a>`).join('')}</div>`).join('');
  const head=document.querySelector('body > header');
  const main=document.querySelector('main');
  await Promise.all([css('css/reasoning.css?v=8'),css('css/thinking-explore.css?v=1')]);
  if(reader){
    await css('css/reading-explore.css?v=1');
    document.body.classList.add('reading-explore');
  }
  document.title=title+' · '+course+' '+subject+' | Acorn & Shine';
  document.body.classList.add('mr','tk');
  // Keep the live header and its navigation listeners intact.
  head.classList.replace('sel-header','mr-head');
  head.querySelector('.sel-brand').className='mr-logo';
  head.querySelector('nav').innerHTML=`<a href="index.html">Home</a><a href="${home}">${course}</a>
    <a href="${oc?'oc-practice.html':'selective-practice.html?stream=math'}">Maths</a><a href="${base}" aria-current="page">${subject}</a>`;
  head.insertAdjacentHTML('beforeend','<div class="nav-actions"><a href="sign-in.html">Sign in</a></div>');
  main.id='main-content';
  main.innerHTML=`<div class="mr-hero"><a href="${home}">← ${oc?'Opportunity Class':'Selective test'} preparation</a>
      <h1>${course} ${subject}</h1><div class="tk-art" aria-hidden="true">${reader?'Aa <b>?</b>':'◆ ● ▲ <b>?</b>'}</div></div>
    <div class="mr-grid"><aside><details><summary>Choose topic · ${title}</summary><h2>${topicLabel}</h2>
    <label><input type="search" placeholder="Search topics…" aria-label="Search ${topicLabel}"></label>
    <nav aria-label="${topicLabel}">${links}</nav><p hidden>No matching topics</p></details>
    <a class="tk-mix" href="${url(null,'practice')}">Mixed practice</a><a class="tk-mix" href="${url(null,'mock')}">Mixed test</a></aside>
    <section class="mr-work"><div class="mr-tabs"><h2>${title}</h2>
    <nav aria-label="Topic activities">${[['explore','Explore'],['practice','Practice'],['mock','Test']].map(([v,n])=>
      `<a href="${url(id,v)}" ${v==='explore'?'aria-current="page"':''}>${n}</a>`).join('')}</nav></div>
    <div class="mr-panel"><h2>${opening.title}</h2>${reader?'<p class="rd-info">Try an answer, then open the steps to highlight the evidence. Masrur reads the question or gives a listening prompt. Follow the written steps as he guides you.</p>':''}<div class="tk-intro"></div>
    <h3 class="tk-sub">Worked examples</h3><div class="tk-pair"></div><div class="tk-last"></div>
    <div class="tk-next"><a href="${url(id,'practice')}">Start practice →</a></div></div></section></div>
    <footer>Independent ${course} practice by Acorn &amp; Shine.</footer>`;
  if(!reader){
    const intro=main.querySelector('.tk-intro');
    try{
      const [guide]=await Promise.all([import('./thinking-methods.js?v=reason1'),css('css/thinking-methods.css?v=reason1')]);
      const section=document.createElement('section');
      guide.mountMethods(section,id,oc);
      intro.before(section);
      const openingHeading=main.querySelector('.mr-panel > h2');
      if(openingHeading)intro.prepend(openingHeading);
    }catch(error){console.error('Thinking methods',error)}
  }
  if(!reader&&methodNotes[id]){
    const notes=document.createElement('details');notes.className='tk-method-notes';
    const title=document.createElement('summary');title.className='tk-sub';title.textContent='Quick reference';notes.append(title);
    for(const [name,example] of methodNotes[id]){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=name+': ';p.append(b,document.createTextNode(example));notes.append(p)}
    main.querySelector('.tk-intro').before(notes);
  }
  main.querySelector('.tk-intro').append(card(opening,'Think first','think'));
  main.querySelector('.tk-pair').append(card(model(1),'Example 1','worked'),card(model(2),'Example 2','worked'));
  main.querySelector('.tk-last').append(card(model(3),'Your turn','try'));
  const side=main.querySelector('aside details'), list=side.querySelector('nav');
  const wide=matchMedia('(min-width:821px)');
  const resize=()=>{side.open=wide.matches;};
  const centre=()=>{
    if(side.open)list.scrollTop=list.querySelector('[aria-current]').offsetTop-list.clientHeight/2;
  };
  resize();wide.addEventListener('change',resize);side.ontoggle=centre;centre();
  side.querySelector('input').oninput=event=>{
    const term=event.target.value.trim().toLowerCase();
    for(const group of list.children){
      for(const a of group.querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(term);
      group.hidden=!group.querySelector('a:not([hidden])');
    }
    side.querySelector('p').hidden=!!list.querySelector('a:not([hidden])');
    if(term)list.scrollTop=0;else centre();
  };
  // The shared Maths stylesheet normally expects a custom SVG trigger.
  if(!head.classList.contains('as-mobile-ready'))await import('./mobile-navigation.js?v=numeracy5');
}



