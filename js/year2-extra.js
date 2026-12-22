// Additional Year 2 pathways. Each row is a model, two practice items
// and a parameterised family for independent tests. No answers in frame 0.
(() => {
  'use strict';
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const row=(...items)=>'<div class="gx-row">'+items.map(s=>'<span>'+s+'</span>').join('')+'</div>';
  const svg=(w,h,alt,body)=>'<svg role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const txt=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#163555">'+s+'</text>';
  const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const words=n=>n<20?small[n]:n<100?['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+small[n%10]:''):n===1000?'one thousand':small[Math.floor(n/100)]+' hundred'+(n%100?' and '+words(n%100):'');
  const money=n=>'$'+(n/100).toFixed(2);
  const pad=n=>String(n).padStart(2,'0');
  const time=(h,m)=>h+':'+pad(m);
  const dur=n=>Math.floor(n/60)+' h '+n%60+' min';
  const strip=(a,d,b=0)=>'<div class="gx-strip" role="img" aria-label="'+a+' blue and '+b+' gold out of '+d+' equal parts">'+seq(d,i=>'<i class="'+(i<a?'blue':i<a+b?'gold':'')+'"></i>').join('')+'</div>';
  const clock=(h,m)=>svg(210,210,'Analogue clock with a long orange minute hand',
    '<circle cx="105" cy="105" r="101" fill="#fffdf3" stroke="#25708a" stroke-width="3"/>'+
    seq(60,i=>'<path d="M105 6V'+(i%5?12:18)+'" stroke="#14385e" stroke-width="'+(i%5?1.5:3)+'" transform="rotate('+6*i+' 105 105)"/>').join('')+
    seq(12,i=>txt(105+73*Math.sin(i*Math.PI/6),111-73*Math.cos(i*Math.PI/6),i||12)).join('')+
    '<path d="M105 105V57" stroke="#14385e" stroke-width="8" stroke-linecap="round" transform="rotate('+(30*h+m/2)+' 105 105)"/><path d="M105 105V14" stroke="#c34b11" stroke-width="4" transform="rotate('+6*m+' 105 105)"/><circle cx="105" cy="105" r="5" fill="#163555"/>');
  const shapes=['Cube','Cuboid','Cone','Cylinder','Sphere'];
  function solid(i){
    const x=i?98:66;
    return svg(164,122,'Solid object', '<g stroke="#155579" stroke-linejoin="round" stroke-width="2" fill="#91dbee">'+
      (i<2?'<g transform="translate('+((138-x)/2)+' 34)"><rect width="'+x+'" height="66"/><path fill="#d1f4ff" d="M0 0l25 -22h'+x+'l-25 22Z"/><path fill="#4ba5c9" d="M'+x+' 0l25 -22v66l-25 22Z"/></g>':
      i===2?'<path d="M37 94L82 9l45 85a45 13 0 0 1-90 0Z"/><path stroke-dasharray="4" d="M37 94a45 13 0 0 1 90 0"/>':
      i===3?'<path d="M39 24v70a43 13 0 0 0 86 0V24"/><ellipse fill="#dbf7ff" cx="82" cy="24" rx="43" ry="13"/>':
      '<circle cx="82" cy="60" r="51"/><ellipse cx="82" cy="60" rx="51" ry="15" stroke-dasharray="5" fill="none"/><ellipse cx="63" cy="33" rx="10" ry="7" fill="white" stroke="none"/>')+'</g>');
  }
  const items=['Red','Blue','Gold'];
  const tally=(values)=>'<div class="gx-chart">'+values.map((n,i)=>'<div><b>'+items[i]+'</b><span style="width:'+n*4+'%"></span><em>'+n+'</em></div>').join('')+'</div>';
  const table=v=>'<table><thead><tr>'+items.map(i=>'<th>'+i+'</th>').join('')+'</tr></thead><tbody><tr>'+v.map(n=>'<td>'+n+'</td>').join('')+'</tr></tbody></table>';
  const votes=v=>v.map((n,i)=>row(items[i],'●'.repeat(n))).join('');
  function activity(main,q){
    const investigations={
      units:'Measure a book with identical paper clips. Try smaller equal blocks. Which measurement leaves a smaller gap? Now compare two containers with the same cup, or weigh two objects with the same blocks on a balance.',
      prices:'Draw a shopping list for two friends. Each friend buys one apple for 65c and one drink for $1. Will $4 cover both lunches? Show two ways to work it out. Explain the change.',
      combine:'Fold a paper strip in half three times. Mark the eighths. Shade three parts, then two more. Write the addition and the matching subtraction.',
      routes:'Put a book on a table. Trace the way from your chair to the book on a map. Describe each move and turn, then give a friend directions back.',
      mental:'Make 16 with counters in two groups. Write two addition sentences and the related subtractions. Find a different pair that makes 16.',
      tables:'Build four rows of five counters. Split each row into two and three. Show why the total stays the same when you put the groups together.',
      digits:'Build a three-digit number with bundles of sticks. Trade one hundred for ten tens, then write the same number both ways.'
    };
    if(!investigations[q.op] && !['surveys','solids'].includes(q.op))return;
    const panel=document.createElement('details');
    panel.className='gx-try';
    if(investigations[q.op] && q.op!=='digits'){
      panel.innerHTML='<summary>Try it yourself</summary><p>'+investigations[q.op]+'</p>';
    }else if(q.op==='surveys'){
      panel.innerHTML='<summary>Try a survey or experiment</summary><p>Ask friends which colour they like, sort coloured objects or draw a random colour. Record each result once. Record up to 15 results. Which colour leads? What stays the same in the list, table, bars and dots? Which makes the difference easiest to see?</p><div></div><output aria-live="polite"></output>';
      let data=[];
      const buttons=panel.querySelector('div'),out=panel.querySelector('output');
      function show(){
        const counts=items.map(v=>data.filter(t=>t===v).length);
        out.innerHTML='<p>'+data.join(' · ')+'</p>'+table(counts)+tally(counts)+row('● = 1 result')+votes(counts);
        Array.from(buttons.children).forEach((b,i)=>b.disabled=i<4?data.length>=15:!data.length);
      }
      [...items,'Random draw','Undo','Clear'].forEach((t,i)=>{
        const button=document.createElement('button');button.textContent=t;button.type='button';
        button.onclick=()=>{if(i===5)data=[];else if(i===4)data.pop();else data.push(items[i===3?Math.floor(Math.random()*3):i]);show();};
        buttons.append(button);
      });
      show();
    }else{
      const shape=q.op==='solids';
      panel.innerHTML='<summary>Make your own pattern</summary><p>'+(shape?'Choose the first two tiles. Which features change? Sketch the next four tiles before checking.':'Choose a start and a jump. Build the pattern with counters or write the next four numbers before checking.')+'</p><div></div><output></output>';
      if(!shape)panel.insertAdjacentHTML('beforeend','<p>'+investigations.digits+'</p>');
      const controls=panel.querySelector('div'),out=panel.querySelector('output');
      const fields=(shape?[['Blue ▲','Gold ▼','Blue ■','Gold ●'],['Gold ▼','Blue ▲','Gold ●','Blue ■']]:[[30,40,50,80,100],[2,5,10,-2,-5]]).map((values,i)=>{
        const menu=document.createElement('select');menu.setAttribute('aria-label',shape?'Tile '+(i+1):i?'Jump':'Start');
        values.forEach(x=>menu.add(new Option(x,x)));menu.onchange=()=>out.textContent='';controls.append(menu);return menu;
      });
      const btn=document.createElement('button');btn.textContent='Check pattern';btn.type='button';
      btn.onclick=()=>out.textContent=seq(6,i=>shape?fields[i%2].value:Number(fields[0].value)+i*Number(fields[1].value)).join(' · ');
      controls.append(btn);
    }
    main.append(panel);
  }
  window.Year2Extra={activity};
})();

