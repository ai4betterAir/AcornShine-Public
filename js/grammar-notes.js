// Reuse the approved examples and the local photographs. Only authored lesson text enters these templates.
import {notes} from './grammar-notes-data.js?v=gn2';

const classes=[
['Noun','kite, bravery','Names a person, place, thing or idea. Use a precise noun to tell your reader exactly what you mean.','A kite rose. • Bravery takes practice.'],
['Pronoun','she, it','Can take the place of a noun group. Make sure your reader knows who or what you mean.','Ella smiled. She waved. • I held the kite. It tugged at the string.'],
['Verb','flies, is','Tells what happens or describes a state. Choose a verb to show what your subject does or is like.','A kite flies. • The string is long.'],
['Adjective','yellow, long','Describes a noun or pronoun. Use one to show a detail such as size or colour.','A yellow kite rose. • The tail was long.'],
['Adverb','high, slowly','Can add detail to a verb, an adjective or another adverb. Try telling how, when or where something happens.','The kite flew high. • It landed slowly.'],
['Preposition','above, after','Shows a relationship such as place or time. Use it before a noun group to add detail.','We flew above the clouds. • We left after lunch.'],
['Conjunction','and, because','Joins words or ideas. Use “and” to add something or “because” to give a reason.','Sam and I ran. • We stopped because the wind died down.'],
['Determiner','the, my','Goes before a noun, sometimes with describing words in between. It helps tell which one or whose. “The” is also called an article.','The yellow kite rose. • My hat blew away.'],
['Interjection','wow, ouch','Shows a sudden feeling. Use one in dialogue to let readers hear a reaction.','Wow! Look at it go! • Ouch! That hurt.']];
const words=[['The',7,'Points to a particular kite.'],['yellow',3,'Describes the colour of the kite.'],['kite',0,'Names the thing in the sky.'],['flies',2,'Tells us what the kite does.'],['high',4,'Adds detail to the verb “flies”.'],['above',5,'Shows the position of the kite in relation to the sea.'],['the',7,'Goes with “sea” and tells us which stretch of water we mean.'],['sea.',0,'Names the place below the kite.']];
const templates={
subjects:`<div class="gn-grid">
<section class="gn-card left"><img class="photo gn-photo" style="height:auto" src="assets/grammar/fox.webp" alt="A red fox running through a meadow of wildflowers">
<div class="notes"><div class="tools"></div>
<h2>Subjects and predicates</h2>
<p class="intro">A sentence like “The fox ran” has two parts. One tells us <strong>who or what</strong> we’re talking about. The other tells us <strong>something about them</strong>.</p>
<div class="note"><h3><span class="tag a">Subject</span></h3><p>The subject tells us who or what the sentence is about. Sometimes one word, like <b>she</b>, is enough. In “The little fox ran”, <b>fox</b> is the noun, but <b>the little fox</b> is the complete subject.</p></div>
<div class="note"><h3><span class="tag b">Predicate</span></h3><p>The predicate includes the verb and tells us what the subject does or what it is like. In “The fox is hungry”, <b>is hungry</b> is the predicate. Nothing has to move!</p></div>
</div></section>
<section class="gn-card"><div class="label">Worked example</div>
<div class="sentence"><span class="a">The little fox</span> <span class="b">ran through the grass.</span></div>
<h3>How do I find the two parts?</h3>
<ol><li>Find the verb. What happened? The fox <b>ran</b>.</li><li>Ask “Who or what ran?” The full answer is <b>the little fox</b>. That’s the subject.</li><li>What did the fox do? It <b>ran through the grass</b>. Keep the extra detail about where it ran in the predicate.</li></ol>
<div class="examples"><h3>Three more examples</h3>
<div class="example"><div class="sentence"><span class="a">She</span> <span class="b">laughed.</span></div><small>A pronoun can be the subject. A verb can be the whole predicate.</small></div>
<div class="example"><div class="sentence"><span class="a">The two red bikes</span> <span class="b">are shiny.</span></div><small>“Are” links the subject to a description. It’s a verb too.</small></div>
<div class="example"><div class="sentence"><span class="a">Zara and Ben</span> <span class="b">built a sandcastle.</span></div><small>Both names belong in the subject. The sandcastle is what they built.</small></div></div>
<div class="note"><h3>What if there are two nouns?</h3><p>“The box of pencils fell.” What fell? The <b>box</b>. The words “of pencils” describe the box, so the complete subject is <b>the box of pencils</b>. The predicate is <b>fell</b>.</p></div><div class="tip"><b>Try it in your writing</b><br>Start with “Birds sing.” Add detail to both parts. <br><span class="sentence" style="font-size:1.12em"><span class="a">Two tiny birds</span> <span class="b">sing outside my window.</span></span></div>
</section></div>`,
parts:`<div class="gn-grid"><section class="gn-card left"><img class="photo gn-photo" style="height:auto" src="assets/grammar/kite.webp" alt="A yellow kite flying above a blue sea">
<div class="notes"><div class="tools"></div><h2>Parts of speech</h2>
<p class="intro">Words do different jobs in a sentence. We call these jobs <b>parts of speech</b>, or word classes. Some words name things. Others tell us what happens or add detail.</p>
<h3>What job does each word do?</h3>
<p>Choose a word to see how it works.</p><div class="words"></div><div id="meaning" aria-live="polite"></div>
<div class="note"><h3>One word, two jobs</h3><p>“I went for a <b>walk</b>.” Here, <b>walk</b> names an activity. It’s a noun.</p><p>“I <b>walk</b> to school.” Here, <b>walk</b> tells what I do. It’s a verb.</p></div></div></section>
<section class="gn-card"><div class="label">Writing with detail</div><h2 style="margin-top:8px">Build a sentence</h2>
<div class="example"><div class="sentence">The kite flies.</div><small>Start with a noun and a verb. What flies? The kite.</small></div>
<div class="example"><div class="sentence">The <span class="a">yellow</span> kite flies <span class="b">high</span>.</div><small>The adjective “yellow” describes the kite. The adverb “high” tells us the kite is far above the ground.</small></div>
<div class="example"><div class="sentence">The yellow kite flies high <span class="c">above the sea</span>.</div><small>The preposition “above” begins a group of words telling us where.</small></div>
<div class="examples"><h3>Word classes at a glance</h3><p style="margin:5px 0 12px">Open any row for a rule and two examples.</p><div id="classes"></div></div></section></div>`,
clauses:`<div class="gn-grid">
<section class="gn-card left"><img class="photo gn-photo" src="assets/grammar/rainbow.webp" alt="A rainbow over green hills after a storm"><div class="notes"><div class="tools"></div><h2>Independent and dependent clauses</h2>
<p class="intro">A <b>clause</b> is a group of words built around a verb. In these examples, each clause has its own subject and predicate. A sentence can have more than one clause.</p>
<div class="note"><h3><span class="tag a">Independent clause</span></h3><p>It makes sense on its own. “A rainbow appeared.” The subject is <b>a rainbow</b>. The predicate is <b>appeared</b>.</p></div>
<div class="note"><h3><span class="tag b">Dependent clause</span></h3><p>It needs another clause to complete the idea. “After the storm passed” has a subject and a verb, but we’re still waiting to hear what happened next.</p></div></div></section>
<section class="gn-card"><div class="label">Worked example</div>
<div class="sentence"><span class="b">After the storm passed,</span> <span class="a">a rainbow appeared.</span></div>
<h3>How do the clauses fit together?</h3><ol><li>Find the verbs <b>passed</b> and <b>appeared</b>. What passed? The storm. What appeared? A rainbow.</li>
<li>Try saying each part on its own. <b>A rainbow appeared</b> makes sense by itself.</li>
<li>The word <b>after</b> makes the first part depend on the second. Together they tell us what happened and when.</li></ol>
<div class="examples"><h3>Change the link, change the meaning</h3>
<div class="example"><div class="sentence"><span class="a">We stayed inside</span> <span class="b">because it rained.</span></div><small>“Because” gives a reason. Why did we stay inside?</small></div>
<div class="example"><div class="sentence"><span class="b">Although it rained,</span> <span class="a">we played outside.</span></div><small>“Although” introduces a contrast. The rain didn’t stop us.</small></div>
<div class="example"><div class="sentence"><span class="b">If the sky clears,</span> <span class="a">we can fly our kite.</span></div><small>“If” gives a condition. What needs to happen first?</small></div></div>
<div class="tip"><b>Writing tip</b><br>When you start with a dependent clause like “After the storm passed”, put a comma before the main clause.</div></section></div>`,
};

const special={'3-0':'subjects','3-9':'parts','4-0':'clauses','4-9':'parts'};
const mark=text=>text.replace(/\[([^\]]+)\]/g,'<span class="a">$1</span>').replace(/\{([^}]+)\}/g,'<span class="b">$1</span>');

function lesson(ui,root,model){
  const [title,definition,method,sentence,reason,first,why,second,how,tip]=notes[model.note];
  const example=(text,explanation)=>`<div class="example"><div class="sentence">${mark(text)}</div><small>${explanation}</small></div>`;
  root.innerHTML=`<div class="gn-grid">
    <section class="gn-card left"><div class="notes">
      <div class="tools"></div><h2>${title}</h2><p class="intro">${definition}</p>
      <div class="note"><h3><span class="tag a">How to use it</span></h3><p>${method}</p></div>
    </div></section>
    <section class="gn-card"><div class="label">Worked example</div>
      <div class="sentence">${mark(sentence)}</div><p>${reason}</p>
      <div class="examples"><h3>Two more examples</h3>${example(first,why)}${example(second,how)}</div>
      <div class="tip"><b>Try it in your writing</b><br>${tip}</div>
    </section></div>`;
  // Avoid inserting visual spaces inside words or immediately before punctuation.
  for(const span of root.querySelectorAll('.sentence span')){
    if(/^[.,?!:;]$/.test(span.textContent)||/\w$/.test(span.previousSibling?.textContent||'')||
       /^\w/.test(span.nextSibling?.textContent||''))span.classList.add('piece');
  }
  const photo=ui.photo(model.art,title);
  photo.className='gn-photo';
  root.querySelector('.left').prepend(photo);
}
function wordClasses(ui,root){
  const buttons=root.querySelector('.words');
  words.forEach(([word,k,tip])=>{
    const b=ui.button(word,()=>{
      for(const other of buttons.children)other.setAttribute('aria-pressed',String(other===b));
      root.querySelector('#meaning').replaceChildren(ui.block('b','',word.replace('.','')+' · '+classes[k][0]),ui.block('p','',tip));
    });
    buttons.append(b);
  });
  buttons.children[2].click();
  for(const [name,sample,rule,pair] of classes){
    const d=document.createElement('details');
    d.innerHTML=`<summary>${name}<span>${sample}</span></summary><p>${rule}</p><p><i>${pair}</i></p>`;
    root.querySelector('#classes').append(d);
  }
}
export function renderNotes(ui,root,model,key){
  const type=special[model.note];
  if(type)root.innerHTML=templates[type];
  else lesson(ui,root,model);
  if(type==='parts')wordClasses(ui,root);
  const tools=root.querySelector('.tools');
  // Read complete sentences across coloured spans, without reading control labels.
  const speech=ui.block('div');
  for(const node of root.querySelectorAll('h2,h3,p,li,.sentence,small,.tip,summary,.words')){
    if(node.closest('.tip')&& !node.matches('.tip'))continue;
    const line=node.matches('.tip,summary,.words')?[...node.childNodes].map(n=>n.textContent).join(' '):node.textContent;
    speech.append(document.createTextNode(line.trim()+' '));
  }
  tools.append(ui.block('span','label','Lesson notes'),ui.listen(speech),ui.sizeButton());
  if(key)tools.append(ui.bookmark(key));
}
