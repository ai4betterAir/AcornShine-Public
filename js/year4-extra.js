// Year 4 extension topics. All amounts used in arithmetic are integers
// (including cents, thousandths and minutes) until the final formatting step.
(() => {
  'use strict';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const row=(...a)=>'<div class="gx-row">'+a.map(s=>'<span>'+s+'</span>').join('')+'</div>';
  const svg=(w,h,alt,body)=>'<svg role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const txt=(x,y,s,z=15)=>'<text x="'+x+'" y="'+y+'" fill="#153859" text-anchor="middle" font-size="'+z+'">'+s+'</text>';
  const path=(s,c='#175581',fill='none')=>'<path d="'+s+'" stroke="'+c+'" fill="'+fill+'" stroke-width="2" stroke-linejoin="round"/>';
  const rect=(x,y,w,h,c='#a2e0ea')=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z','#175581',c);
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const frac=(a,b)=>{const k=gcd(a,b);return b===k?String(a/k):a/k+'/'+b/k;};
  const dec=(a,p=2)=>(a/(10**p)).toFixed(p);
  const num=a=>a.toLocaleString('en-AU');
  const small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  function words(n){
    if(n<20)return small[n];
    if(n<100)return 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[Math.floor(n/10)]+(n%10?'-'+small[n%10]:'');
    const d=n>=1000?1000:100;
    return words(Math.floor(n/d))+(d===100?' hundred':' thousand')+(n%d?(n%d<100?' and ':' ')+words(n%d):'');
  }
  const face=(n,d)=>'<div class="gx-strip" aria-label="'+n+' of '+d+'">'+seq(d,i=>'<i class="'+(i<n?'blue':'')+'"></i>').join('')+'</div>';
  const clock=t=>((Math.floor(t/60)%12)||12)+':'+String(t%60).padStart(2,'0')+(t%1440<720?' am':' pm');
  const gridName=(x,y)=>'ABCDEFGH'[x]+(y+1);
  function grid(x,y,line=false){
    return svg(255,235,'Grid with letters across and numbers upwards',seq(8,i=>txt(48+i*25,227,'ABCDEFGH'[i])+txt(19,202-i*25,i+1)+seq(8,j=>rect(36+i*25,185-j*25,25,25,x===i&&y===j?'#ffbd47':'#f3fbff')).join('')).join('')+(line?path('M136 4v210','#b3471c'):''));
  }
  function angle(a,labels=true){
    const point=(r,t)=>[157+r*Math.cos(t*Math.PI/180),142-r*Math.sin(t*Math.PI/180)];
    return svg(318,173,'Protractor with baseline BC and ray BA',
      path('M27 142A130 130 0 0 1 287 142Z','#317891','#f1faff')+
      seq(37,i=>path('M'+point(130,i*5)+'L'+point(i%2?123:117,i*5))+(i%6?'':txt(...point(100,i*5),i*5+'°',12))).join('')+
      path('M'+point(134,a)+'L157 142H294','#bd4b16')+
      (labels?txt(157,162,'B')+txt(303,147,'C')+txt(...point(143,a),'A'):''));
  }
  function net(i){
    const cube=seq(4,j=>rect(10+j*40,52,40,40)).join('')+rect(50,12,40,40)+rect(50,92,40,40);
    const box=rect(10,55,55,32)+rect(65,55,30,32)+rect(95,55,55,32)+rect(150,55,30,32)+rect(65,0,30,55)+rect(65,87,30,55);
    const prism=seq(3,j=>rect(14+j*54,55,54,35)).join('')+path('M68 55l27 -46.765L122 55ZM68 90l27 46.765L122 90Z','#175581','#ffcf72');
    const pyramid=rect(67,45,50,50)+path('M67 45l25 -42 25 42 42 25 -42 25 -25 42 -25 -42 -42 -25Z','#175581','#ffcf72')+rect(67,45,50,50);
    const cylinder=rect(14,49,Math.PI*44,45)+'<g fill="#ffcf72" stroke="#175581" stroke-width="2"><circle cx="83" cy="27" r="22"/><circle cx="83" cy="116" r="22"/></g>';
    const cone=path('M15 90L95 90A80 80 0 0 0 15 10Z','#175581','#a2e0ea')+'<circle cx="115" cy="90" r="20" fill="#ffcf72" stroke="#175581" stroke-width="2"/>';
    return svg(192,145,'An unfolded solid',[cube,box,prism,pyramid,cylinder,cone][i]);
  }
  function lineGraph(v){
    return svg(330,189,'Amounts for four days on a line graph',
      seq(6,i=>txt(22,158-i*28,5*i,13)+path('M40 '+(153-i*28)+'H304','#bfd6df')).join('')+
      path('M'+v.map((n,i)=>(50+i*80)+','+(153-5.6*n)).join('L'),'#007662')+
      v.map((n,i)=>'<circle cx="'+(50+80*i)+'" cy="'+(153-5.6*n)+'" r="5" fill="#b94e12"/>'+txt(50+i*80,181,['Mon','Tue','Wed','Thu'][i])).join(''));
  }
  function pie(k){
    const p=i=>[95+83*Math.sin(i*Math.PI/4),95-83*Math.cos(i*Math.PI/4)];
    return svg(190,190,'Circle split into eight equal sectors',seq(8,i=>path('M95 95L'+p(i)+'A83 83 0 0 1 '+p(i+1)+'Z','#175581',i<k?'#40b2df':'#ffe8ae')).join(''));
  }
  const prompts={
    notation:[3,'Which two hundreds does this number sit between?','Write a five-digit number in words. Change just one digit so it rounds to a different thousand.'],
    strategies:[6,'Can doubling one factor make the product easier?','Practise a times table and the related division facts. Then estimate a four-digit product and check it with a calculator.'],
    rules:[7,'Is your starting number odd or even? What will the first move do to it?','Make a rule with a decision. Change the start and compare the sequences.'],
    unlike:[6,'What is the smallest equal piece you could use to count both strips?','Make a paper number line. Mark thirds, sixths and twelfths between 0 and 2. Count past one in steps of a sixth.'],
    places:[8,'Which digit tells you whether the last retained digit changes?','Place 0.3, 0.33 and 0.303 on a number line. Which is closest to a third?'],
    decimalops:[7,'How far must the division go before you can round the quotient?','Find two whole numbers that give a quotient between 2.5 and 2.6. Check by multiplying.'],
    scales:[3,'Do the tick marks or the spaces tell you the number of intervals?','Read a measuring jug and a digital thermometer. Sketch both scales and explain the units. Convert 2 hours and 15 minutes to minutes.'],
    construct:[2,'Which ray lines up with zero on your scale?','Slide the ray to make 65°. Draw the same angle with a protractor. Sketch a 6 cm by 4 cm rectangle and a 4 cm square. Check that opposite sides are parallel, adjacent sides perpendicular and every corner 90°.'],
    symmetry:[4,'How far is the gold square from the mirror line?','Create the other half of the design. Try a new pattern with more than one line of symmetry.'],
    nets:[2,'Which faces could be the ends? Which pieces wrap around them?','Choose a solid. Sketch its front, top and side views. For the cone and cylinder, match the separate pieces. Draw its net, cut it out and fold it. Check which edges meet.'],
    displays:[8,'How many votes would one eighth represent?','Ask how many books friends read last month. Record each number, then try a survey of favourite book types. Which display best shows the spread?'],
    trials:[4,'If a counter stays out, can every colour keep the same chance?','Predict ten tosses, then run two experiments. Why might the counts differ even though each new toss has the same chance?'],
    challenge4:[1,'How many equal parts will remain when the extra tiles are removed?','Draw a bar model. Explain your answer in a full sentence. Change one constraint and solve again.']
  };
  function solidDrawing(i){
    const front='#b2e3ee',side='#78bbc9',top='#ffe5a0',ink='#175581',w=i===0?66:105;
    const body=i<2?rect(25,39,w,66,front)+path('M25 39l35 -25h'+w+'l-35 25Z',ink,top)+path('M'+(25+w)+' 39l35 -25v66l-35 25Z',ink,side):
      i===2?path('M23 108L61 38l38 70Z',ink,front)+path('M61 38l60 -22 38 70 -60 22Z',ink,side):
      i===3?path('M90 12L20 99l85 14Z',ink,front)+path('M90 12l15 101 55 -28Z',ink,side)+path('M20 99L75 73 160 85M75 73L90 12'):
      i===4?path('M44 25v74a46 14 0 0 0 92 0V25Z',ink,front)+'<ellipse cx="90" cy="25" rx="46" ry="14" fill="#ffe5a0" stroke="#175581" stroke-width="2"/>':
      path('M30 100L90 8l60 92a60 15 0 0 1-120 0Z',ink,front)+path('M30 100a60 15 0 0 1 120 0');
    return svg(184,130,'Solid in perspective',body);
  }
  function activity(host,q){
    const [,,instruction]=prompts[q.op],box=document.createElement('details');
    box.className='gx-try';
    box.innerHTML='<summary>Try it yourself</summary><p>'+instruction+'</p><div class="q4-controls"></div><output aria-live="polite"></output>';
    const controls=box.querySelector('.q4-controls'),out=box.querySelector('output');
    const button=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;controls.append(b);return b;};
    const select=(title,values,update)=>{
      const el=document.createElement('select');el.setAttribute('aria-label',title);
      values.forEach((s,i)=>el.add(new Option(s,i)));el.onchange=update;controls.append(el);return el;
    };
    if(q.op==='strategies'){
      const factors=seq(10,i=>i+1);
      const table=select('Choose a times table',factors.map(v=>v+' times table'),reset);
      const operation=select('Operation',['Multiply','Divide'],reset);
      const prompt=document.createElement('p'),input=document.createElement('input');
      input.type='text';input.inputMode='numeric';input.maxLength=3;
      input.setAttribute('aria-label','Answer to the current fact');
      controls.append(prompt,input);
      let i=1;
      function reset(){
        i=1;ask();
      }
      function ask(){
        const a=table.selectedIndex+1;
        prompt.textContent=operation.selectedIndex?(i*a)+' ÷ '+a+' = ?':i+' × '+a+' = ?';
        input.value='';out.textContent='';
      }
      function check(){
        const a=table.selectedIndex+1,correct=operation.selectedIndex?i:i*a;
        out.textContent=/^\d+$/.test(input.value.trim())&&Number(input.value)===correct?'Correct! '+i+' × '+a+' = '+i*a:'Try counting equal groups of '+a+'.';
      }
      button('Check',check);button('Next fact',()=>{i=i%10+1;ask();input.focus();});
      input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check();}};
      table.selectedIndex=6;reset();
    }else if(q.op==='construct'){
      const slider=document.createElement('input');
      slider.type='range';slider.min=10;slider.max=170;slider.value=90;slider.step=5;
      slider.setAttribute('aria-label','Angle in degrees');controls.append(slider);
      slider.oninput=()=>out.innerHTML=angle(+slider.value)+row('∠ABC = '+slider.value+'°');slider.oninput();
    }else if(q.op==='symmetry'){
      const field=document.createElement('div');field.className='q4-paint';
      const tiles=seq(48,i=>{
        const b=document.createElement('button');b.type='button';
        b.setAttribute('aria-label',gridName(i%8,5-Math.floor(i/8)));
        b.setAttribute('aria-pressed',String([2,9,18,27,34,41].includes(i)));
        b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));out.textContent='';};
        field.append(b);return b;
      });
      controls.append(field);
      button('Check reflection',()=>{
        const filled=tiles.map(b=>b.getAttribute('aria-pressed')==='true');
        out.textContent=!filled.includes(true)?'Colour a square first.':filled.every((v,i)=>v===filled[i+7-2*(i%8)])?'Both sides match across the vertical line.':'Check cells the same distance from the centre line.';
      });
      button('Clear',()=>{tiles.forEach(b=>b.setAttribute('aria-pressed','false'));out.textContent='';});
    }else if(q.op==='nets'){
      const menu=select('Choose a solid',['Cube','Cuboid','Triangular prism','Square pyramid','Cylinder','Cone'],update);
      function update(){out.innerHTML='<div class="q4-fold">'+solidDrawing(menu.selectedIndex)+net(menu.selectedIndex)+'</div>';}
      update();
    }else if(q.op==='rules'){
      const start=select('Starting number',['Start at 3','Start at 4','Start at 5'],update);
      const odd=select('If odd',['Odd → add 3','Odd → add 5','Odd → add 7'],update);
      const even=select('If even',['Even → double','Even → add 1'],update);
      function update(){
        const nums=[3+start.selectedIndex];
        for(let i=0;i<6;i++){
          const last=nums.at(-1);nums.push(last%2?last+3+2*odd.selectedIndex:even.selectedIndex?last+1:last*2);
        }
        out.textContent=nums.join(' → ');
      }
      update();
    }else if(q.op==='trials'){
      const logs=[];
      button('Toss 10 times',()=>{
        const results=seq(10,()=>Math.random()<.5?'H':'T'),h=results.filter(x=>x==='H').length;
        logs.push(h);out.innerHTML=row(results.join(' '))+'Heads in each round: '+logs.join(', ')+'<br>Total heads: '+logs.reduce((a,b)=>a+b,0)+' of '+logs.length*10;
      });
      button('Reset',()=>{logs.length=0;out.textContent='';});
    }else if(q.op==='displays'){
      const values=[];
      const names=select('Question',['Books read','Favourite type'],()=>{values.length=0;update();});
      const labels=[['0','1','2','3','4+'],['Story','Science','Poetry','History','Other']];
      const buttons=seq(5,i=>button('',()=>{values.push(i);update();}));
      button('Undo',()=>{values.pop();update();});
      button('Clear',()=>{values.length=0;update();});
      function update(){
        const namesNow=labels[names.selectedIndex],v=seq(5,i=>values.filter(x=>x===i).length);
        buttons.forEach((b,i)=>{b.textContent=namesNow[i];b.disabled=values.length>=40;});
        const cols=v.map((n,i)=>'<div><b>'+n+'</b><i style="height:'+Math.round(110*n/Math.max(...v,1))+'px"></i><small>'+namesNow[i]+'</small></div>').join('');
        out.innerHTML='<p>'+values.length+' of 40 results</p><div class="q4-cols">'+cols+'</div><p>● = 2 responses · ◐ = 1</p>'+v.map((n,i)=>'<div>'+namesNow[i]+' '+('●'.repeat(Math.floor(n/2)))+(n%2?'◐':'')+'</div>').join('');
      }
      update();
    }
    host.append(box);
  }
  function explore(host,guide,learn){
    const [g,hint]=prompts[guide.route],q=guide.groups[g][0],check=guide.check;
    const page=document.createElement('section');
    page.className='q4-explore';
    page.innerHTML='<h2>'+guide.title+'</h2><article><h3>Think first</h3>'+q.visual+'<strong>'+q.prompt+'</strong><p>'+hint+'</p></article>'+
      '<details><summary>See the 3 steps</summary><ol>'+q.steps.map(s=>'<li>'+s.label+' <b>'+s.sum+'</b></li>').join('')+'</ol></details>'+
      '<article><h3>Your turn</h3>'+check.visual+'<strong>'+check.prompt+'</strong><div class="q4-options"></div><output aria-live="polite"></output></article>';
    const options=page.querySelector('.q4-options'),out=page.querySelector('output');
    const choices=check.choices.slice();
    for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
    choices.forEach(v=>{
      const b=document.createElement('button');b.type='button';b.textContent=v;
      b.onclick=()=>{
        const correct=v===check.answer;
        out.textContent=correct?'Correct! '+check.steps[2].sum:'Try again. '+check.steps[0].label+' '+check.steps[0].sum;
        b.setAttribute('aria-pressed',String(correct));
        if(correct)Array.from(options.children).forEach(el=>el.disabled=true);
      };
      options.append(b);
    });
    activity(page,q);
    const begin=document.createElement('button');begin.type='button';begin.textContent='Start Learn →';begin.className='yp-next';begin.onclick=learn;
    page.append(begin);host.append(page);
  }
  window.Year4Extra={activity,explore};
})();

