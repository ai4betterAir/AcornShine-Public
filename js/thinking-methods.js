// All examples are teaching material. This module has no access to assessment records.
import {lessons} from './thinking-steps.js?v=reason1';

export const groups={
 visual:['symmetry','figurematch','visualpatterns','figureodd','cube'],
 ocfigures:['symmetry','figurematch','visualpatterns','figureodd','shapecount']
};
const labels={symmetry:'Symmetry',figurematch:'Matching figures',visualpatterns:'Visual sequences',figureodd:'Odd one out',shapecount:'Counting shapes',cube:'Cubes'};
export const numbers={
 time:'elapsed deadlines common calendar tableTime elapsed deadlines deadlines cycle unitsOfTime seats clock',
 number:'undo balance sequence balance remRule digits series sequence pairs remain common doubleChange integer factors digits round',
 rate:'unitPrice groupsOf rate rate rate combined ratio transfer foldScale seats doubleChange price unitRate',
 data:'median mean mean chart pie lineGraph chart median unitRate venn',
 probability:'chance venn independent without without independent chance chance pairs cycle',
 sets:'venn venn pairs overlap venn common chart'
};

const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(txt,extra='')=>`<button type="button" ${extra}>${esc(txt)}</button>`;
const opts=arr=>arr.map((s,i)=>`<option value="${i}">${esc(s)}</option>`).join('');
const svg=(body,title)=>`<svg viewBox="0 0 320 178" role="img" aria-label="${esc(title)}">${body}</svg>`;
const green='#006756',gold='#ffcb64',navy='#133753',pale='#d0e6f4';
const text=(x,y,s,size=15,c=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${c}">${esc(s)}</text>`;
const rect=(x,y,w,h,c=pale)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="3"/>`;
const path=(d,c=navy,w=2,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round"/>`;
const tile=(x,y,t,active)=>rect(x-25,y-17,50,34,active?green:pale)+text(x,y+5,t,15,active?'white':navy);

// A model owns its controls. Changing a lesson replaces the controls as well as the picture.
function tool(host,title,hint,actions,draw){
 host.innerHTML=`<strong>${esc(title)}</strong><div class="ts-hint">${esc(hint)}</div><div class="ts-picture"></div>
 <div class="ts-actions">${Object.keys(actions).map(a=>btn(a)).join('')}</div><div class="ts-note" role="status"></div>`;
 const update=()=>{
  const [image,note]=draw();
  host.querySelector('.ts-picture').innerHTML=image;
  host.querySelector('.ts-note').textContent=note;
 };
 const toolbar=host.querySelector('.ts-actions');
 if(Object.keys(actions).length>8){
  const names=Object.keys(actions).filter(name=>name!=='Reset');
  toolbar.innerHTML='<select aria-label="Grid transformation">'+opts(names)+'</select>'+btn('Apply move')+btn('Reset');
  const [apply,reset]=toolbar.querySelectorAll('button');
  apply.onclick=()=>{actions[names[toolbar.querySelector('select').selectedIndex]]();update()};
  reset.onclick=()=>{actions.Reset();update()};
 }else toolbar.querySelectorAll('button').forEach(b=>b.onclick=()=>{actions[b.textContent]();update()});
 update();
}
function truth(host,i){
 let a=true,b=false,mode=[3,3,0,2,4,3,0,3,0,2,1,2,2,3][i];
 const names=['Both needed','At least one','Exactly one','If A then B','A if and only if B'];
 const ops=[()=>a&&b,()=>a||b,()=>a!==b,()=>!a||b,()=>a===b];
 tool(host,'Test two conditions','A means kayak. B means carries a light. Switch the facts or change the rule.',{'Switch A':()=>a=!a,'Switch B':()=>b=!b,'Next rule':()=>mode=(mode+1)%5},()=>{
  const ok=ops[mode]();
  const desc=mode===3&&!a?'A is off. The rule leaves B free.':ok?'This combination fits.':'This combination breaks the rule.';
  const body=path('M79 38H116V88H231M79 138H116V88')+tile(54,38,'A',a)+tile(54,138,'B',b)+text(54,73,a?'On':'Off')+text(54,172,b?'On':'Off')+tile(258,88,ok?'Fits':'Fails',ok)+text(197,29,names[mode],13);
  return [svg(body,'A '+a+', B '+b+', '+names[mode]),names[mode]+'. '+desc];
 });
}
function compare(host){
 let n=20;
 tool(host,'Test a claim','Red has more votes. Does it have more support as a share of its group?',{'10 asked':()=>n=10,'20 asked':()=>n=20,'40 asked':()=>n=40},()=>{
  const pct=800/n;
  const body=[['Red',8,n,'#ac4343'],['Blue',6,10,'#165d9b']].map(([name,a,b,c],i)=>{
   const y=14+82*i;
   return text(160,y+10,name+' • '+a+' of '+b+'  ('+100*a/b+'%)')+rect(16,y+24,288,32,'#d4e6e4')+rect(16,y+24,288*a/b,32,c);
  }).join('');
  return [svg(body,'Compare '+pct+'% with 60%'),(pct>60?'Red':'Blue')+' leads by share. The number of votes alone cannot settle the claim. Check how each group was selected too.'];
 });
}
function tree(host){
 let index=0;
 const info=['Uma is Jo’s grandparent. Follow two links up.','Pip is Jo’s parent.','Ren is a sibling of Jo’s parent. The name alone does not tell you aunt or uncle.','Jo is the starting person.','Kit is Jo’s first cousin. Their parents are siblings.'];
 const names=['Uma','Pip','Ren','Jo','Kit'];
 tool(host,'Trace a family tree','Start at Jo. Select someone to trace the relationship.',Object.fromEntries(names.map((v,i)=>[v,()=>index=i])),()=>{
  const active=[[3,1,0],[3,1],[3,1,0,2],[3],[3,1,0,2,4]][index];
  const body=path('M160 24V53H70V149M160 53H250V149','#7896a2',3)+[[160,24],[70,88],[250,88],[70,149],[250,149]].map(([x,y],i)=>tile(x,y,names[i],active.includes(i))).join('');
  return [svg(body,'Uma above Pip and Ren, Jo below Pip and Kit below Ren'),info[index]];
 });
}
export function arrangements(circle){
 const perm=s=>s.length?[...s].flatMap(c=>perm(s.replace(c,'')).map(p=>c+p)):[''];
 return circle?perm('BCD').map(p=>'A'+p):perm('ABCD');
}
function ordering(host,circle){
 let fixed=true,second=true,i=0;
 const all=arrangements(circle);
 tool(host,circle?'Seats around a table':'Find possible orders',circle?'A stays at the top. B sits opposite A. C is clockwise immediately after B. Toggle the two clues.':'Read left to right. A is before B. D immediately follows C. Toggle each clue.',{
  [circle?'B opposite A':'A before B']:()=>{fixed=!fixed;i=0},
  [circle?'C after B':'D after C']:()=>{second=!second;i=0},
  'Next order':()=>i++
 },()=>{
  const rows=all.filter(s=>(!fixed||(circle?s[2]==='B':s.indexOf('A')<s.indexOf('B')))&&(!second||(circle?s.includes('BC'):s.includes('CD'))));
  const s=rows[i%rows.length];
  const body=(circle?'<circle cx="160" cy="89" r="61" stroke="#648793" fill="#fff" stroke-width="3"/>':path('M38 82H282'))+
   [...s].map((c,j)=>{const [x,y]=circle?[[160,24],[240,89],[160,154],[80,89]][j]:[43+78*j,82];return tile(x,y,c,j===0)+(!circle?text(x,124,j+1):'')}).join('');
  return [svg(body,(circle?'Clockwise ':'Left to right ')+s),'Clue 1 '+(fixed?'on':'off')+' · Clue 2 '+(second?'on':'off')+'. Order '+(i%rows.length+1)+' of '+rows.length+'. '+(circle?'Read clockwise from A.':'A can finish as early as '+Math.min(...rows.map(x=>x.indexOf('A')+1))+' and as late as '+Math.max(...rows.map(x=>x.indexOf('A')+1))+'.')];
 });
}
export const gridMoves={
 'Turn right':(r,c)=>[4-c,r],'Turn left':(r,c)=>[c,4-r],'Half-turn':(r,c)=>[4-r,4-c],
 'Left ↔ right':(r,c)=>[r,4-c],'Top ↔ bottom':(r,c)=>[4-r,c],
 'Main diagonal':(r,c)=>[c,r],'Other diagonal':(r,c)=>[4-c,4-r],
 'Wrap right':(r,c)=>[r,(c+4)%5],'Wrap down':(r,c)=>[(r+4)%5,c]
};
const masks={'Invert all':()=>true,'Corners':(r,c)=>r%4===0&&c%4===0,'Border':(r,c)=>[r,c].some(x=>x===0||x===4),
 'Diagonal':(r,c)=>r===c,'Centre':(r,c)=>r===2&&c===2,'Cross':(r,c)=>r===2||c===2,'Checkerboard':(r,c)=>(r+c)%2===0};
const grid=(g,x)=>seq(25,i=>rect(x+i%5*28,7+Math.floor(i/5)*28,26,26,g[i]?green:'#d2e5e2'));
export function transform(g,move){
 return g.map((v,i)=>{const r=Math.floor(i/5),c=i%5;if(masks[move])return v^Number(masks[move](r,c));
 const [a,b]=gridMoves[move](r,c);return g[a*5+b]});
}
function patterns(host,id){
 const start=[1,1,0,0,0, 1,0,0,0,0, 0,1,0,1,0, 1,0,0,0,0, 0,0,0,1,1];
 let g=start,prev=start,caption='Choose a move. Compare each cell in the two pictures.';
 const actions={};
 for(const name of [...Object.keys(gridMoves),...Object.keys(masks)])actions[name]=()=>{
  prev=g;g=transform(g,name);
  caption=(masks[name]?'Toggle ':'')+name+'. '+g.filter((x,i)=>x!==prev[i]).length+' cells changed.';
 };
 for(const name of ['Merge','Shared only','Differences','Reset'])actions[name]=()=>{
  if(name==='Reset'){prev=g=start;caption='Back to the starting grid.';return}
  const reflected=transform(g,'Left ↔ right');
  prev=g;g=g.map((x,i)=>name==='Merge'?x|reflected[i]:name==='Shared only'?x&reflected[i]:x^reflected[i]);
  caption=name+' with a left–right reflection. '+g.filter(Boolean).length+' shaded cells remain.';
 };
 tool(host,'Transform the grid','Apply one move at a time. Shading moves toggle the named cells. Merge, Shared only and Differences use a left–right mirror.',actions,()=>{
  const rows=seq(5,i=>g.slice(i*5,5*i+5).filter(Boolean).length+(i===4?'':', '));
  const diff=transform(g,'Left ↔ right').filter((x,i)=>x!==g[i]).length;
  const note=id==='figureodd'?' Row counts '+rows+'. Total '+g.filter(Boolean).length+'.':' Vertical symmetry needs '+diff/2+' pair repairs.';
  return [svg(grid(prev,7)+grid(g,175)+text(76,168,'Before')+text(244,168,'After'),'Before and after. Row counts '+rows),caption+note];
 });
}
export const turns={
 'Roll right':([t,b,f,k,l,r])=>[l,r,f,k,b,t],
 'Roll left':([t,b,f,k,l,r])=>[r,l,f,k,t,b],
 'Forward':([t,b,f,k,l,r])=>[k,f,t,b,l,r],
 'Back':([t,b,f,k,l,r])=>[f,k,b,t,l,r],
 'Spin right face to front':([t,b,f,k,l,r])=>[t,b,r,l,f,k]
};
function cube(host){
 const original=[...'ABCDEF'];
 let c=original;
 const actions=Object.fromEntries(Object.entries(turns).map(([name,move])=>[name,()=>c=move(c)]));
 actions.Reset=()=>c=original;
 tool(host,'Roll a cube','Predict the next top face. Opposites stay together in pairs AB, CD and EF.',actions,()=>{
  const [t,b,f,k,l,r]=c;
  const body=path('M74 49L160 9L246 49L160 89Z',navy,2,gold)+path('M74 49V130L160 170V89Z',navy,2,'#a6dce7')+path('M160 89L246 49V130L160 170Z',navy,2,'#a9e0bc')+
   text(160,56,t,24)+text(118,116,f,24)+text(204,116,r,24);
  return [svg(body,'Top '+t+', front '+f+', right '+r),'Top '+t+' · Bottom '+b+' · Front '+f+' · Back '+k+' · Left '+l+' · Right '+r];
 });
}
function stacks(host){
 let level=1;
 tool(host,'Build from a plan','The numbers give heights. Switch layers or view the tallest stack in each line.',{'Layer 1':()=>level=1,'Layer 2':()=>level=2,'Layer 3':()=>level=3,'Front':()=>level=4,'Side':()=>level=5},()=>{
  const h=[3,0,1,2];
  const plan=h.map((v,i)=>tile(51+55*(i%2),60+51*Math.floor(i/2),v,v>=level)).join('');
  const skyline=level===4?[3,2]:[2,3];
  const body=level<=3?h.map((v,i)=>rect(186+(i%2)*54,34+Math.floor(i/2)*54,51,51,v>=level?green:pale)).join(''):seq(2,i=>seq(skyline[i],j=>rect(196+42*i,109-42*j,39,39,green)));
  return [svg(plan+body+text(78,167,'Plan')+text(236,167,level<4?'Layer '+level:level===4?'Front':'Right side'),'Stack heights 3, 0, 1 and 2'),level<4?'Count every height of '+level+' or more. This layer holds '+h.filter(v=>v>=level).length+' cubes.':'The taller stack hides shorter ones in its line. '+skyline.join(' + ')+' = 5 visible squares.'];
 });
}
function net(host){
 let pair=0;
 const pairs=['AC','BD','EF'];
 tool(host,'Fold a cube net','Choose a face pair to see where the two squares meet the folded cube.',{'Left and right':()=>pair=0,'Front and back':()=>pair=1,'Top and bottom':()=>pair=2},()=>{
  const body=[[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]].map(([x,y],i)=>{
   const letter='ABCDEF'[i],active=pairs[pair].includes(letter);
   return rect(47+x*57,5+y*57,54,54,active?green:pale)+text(74+x*57,39+y*57,letter,20,active?'white':navy);
  }).join('');
  return [svg(body,'Cube net with opposite faces '+pairs[pair]),['A and C fold around opposite edges of B.','D folds past C and ends up behind B.','E and F close the top and bottom.'][pair]];
 });
}
function shapes(host,tri){
 let i=0;
 const all=[];
 if(tri){
  for(const [x,y,d] of [[0,0,1],[1,1,1],[0,0,2]])for(const sign of [0,1])all.push([x,y,d,sign]);
 }else for(let w=1;w<=3;w++)for(let h=1;h<=2;h++)for(let x=0;x+w<=3;x++)for(let y=0;y+h<=2;y++)all.push([x,y,w,h]);
 const advance=n=>i=(i+n+all.length)%all.length;
 tool(host,tri?'Trace each triangle':'Trace each rectangle','Move through the outlines. Count a new shape when its size or position changes.',{'Previous shape':()=>advance(-1),'Next shape':()=>advance(1),'Reset':()=>i=0},()=>{
  const [x,y,w,h]=all[i],l=tri?88:52;
  const bg=seq(tri?3:4,j=>path(`M${l+j*72} 14v144`))+seq(3,j=>path(`M${l} ${14+j*72}h${tri?144:216}`))+(tri?path('M88 14L232 158'):'');
  const a=l+72*x,b=14+72*y,d=w*72;
  const outline='M'+a+' '+b+(tri?(h?'v'+d+'h'+d:'h'+d+'v'+d):'h'+d+'v'+h*72+'h-'+d)+'Z';
  const name=tri?'Area '+(w===1?'½':'2')+' square units':w+' × '+h+(w===h?' square':' rectangle');
  return [svg(bg+path(outline,green,5,'#45c6a455'),name),name+' · '+(i+1)+' of '+all.length+'.'];
 });
}
function clock(host){
 let m=20;
 tool(host,'Watch both hands','Change the minutes after four. Each minute moves the hour hand half a degree.',{'−5 min':()=>m=(m+55)%60,'+5 min':()=>m=(m+5)%60,Reset:()=>m=20},()=>{
  const angle=Math.abs(120+.5*m-6*m);
  const end=(deg,r)=>[160+r*Math.sin(deg*Math.PI/180),87-r*Math.cos(deg*Math.PI/180)];
  const body='<circle cx="160" cy="87" r="82" fill="white"/>'+seq(12,i=>{const [x,y]=end(i*30,68);return text(x,y+5,i||12)})+
   path('M160 87L'+end(120+m/2,40),navy,7)+path('M160 87L'+end(6*m,59),green,4);
  const time='4:'+String(m).padStart(2,'0');
  return [svg(body,time),time+' · Hands at '+(120+m/2)+'° and '+6*m+'°. Smaller angle '+Math.min(angle,360-angle)+'°.'];
 });
}
function numeric(host,models,topic,i){
 const keys=numbers[topic].split(' ');
 let m=models[keys[i]],n=m.start;
 const ids=[...new Set(keys)];
 const choices=document.createElement('select');
 choices.setAttribute('aria-label','Choose a related diagram');
 choices.innerHTML=opts(ids.map(id=>models[id].title));
 choices.selectedIndex=ids.indexOf(keys[i]);
 const part=document.createElement('div');
 host.replaceChildren(choices,part);
 function render(){
  tool(part,'Another topic example',m.rule,{'−':()=>n=Math.max(m.min,n-1),Reset:()=>n=m.start,'+':()=>n=Math.min(m.max,n+1)},()=>{
   const [ask,art,one,two]=m.draw(n);
   return [`<svg viewBox="0 0 360 190" role="img" aria-label="${esc(m.control)} ${n}">${art}</svg>`,m.control+' '+n+'. '+ask+' '+one+' '+two];
  });
  const buttons=part.querySelectorAll('button');
  buttons[0].setAttribute('aria-label','Decrease '+m.control);
  buttons[2].setAttribute('aria-label','Increase '+m.control);
 }
 choices.onchange=()=>{m=models[ids[choices.selectedIndex]];n=m.start;render()};
 render();
}

async function diagram(host,t,i){
 switch(t){
  case 'logic':return truth(host,i);
  case 'evidence':return compare(host);case 'argument':return argument(host);
  case 'family':return tree(host);
  case 'order':case 'seating':return ordering(host,t==='seating'&&i>=2);
  case 'cube':return i===1?net(host):i===4?stacks(host):i===2||i===3?painted(host,i===3):cube(host);
  case 'shapecount':return i===1?boundary(host):shapes(host,i===2);
  case 'rate':if(i===1)return wages(host);break;
  case 'probability':if(i===9)return guarantee(host);if(i===2)return trials(host);if(i===5)return dieGrid(host);break;
  case 'time':if(i===11)return clock(host);if(i===5||i===7)return timeline(host,i===7);break;
 }
 if(numbers[t]){
  const {models}=await import('./maths-live-models.js?v=lab1');
  return numeric(host,models,t,i);
 }
 return patterns(host,t);
}

export function mountMethods(host,id,oc){
 const topics=groups[id]||[id];
 const entries=topics.flatMap(t=>lessons[t].map((row,i)=>({row,t,i})));
 host.className='ts-guide';
 host.setAttribute('aria-label','Thinking skills for Practice and Test');
 host.innerHTML=`<div class="ts-header"><b>${oc?'OC':'Selective'} · Skills for Practice and Test</b><span></span></div>
 <select aria-label="Choose a reasoning method">${opts(entries.map(({t,row},j)=>(j+1)+'. '+(topics.length>1?labels[t]+' · ':'')+row[0]))}</select>
 <div class="ts-content"></div><div class="ts-footer">${btn('← Previous method')+btn('Next method →')}</div>`;
 const select=host.querySelector('select'),content=host.querySelector('.ts-content');
 const [prev,next]=host.querySelectorAll('.ts-footer button');
 function show(j){
  const {row,t,i}=entries[j];
  select.selectedIndex=j;
  host.querySelector('.ts-header span').textContent=(j+1)+' of '+entries.length;
  content.innerHTML=`<h3>${esc(row[0])}</h3><div class="ts-layout">
   <div class="ts-lesson"><strong>Worked example</strong><div class="ts-prompt">${esc(row[1])}</div>
   <div class="ts-flow" role="group" aria-label="Reasoning steps">${seq(3,k=>btn((k+1)+'. '+row[2+k*2]))}</div>
   <div class="ts-proof" aria-live="polite"></div>
   <div class="ts-actions">${btn('Next step →')+btn('Show all steps')}</div></div>
   <div class="ts-tool"></div></div>`;
  const steps=[...content.querySelectorAll('.ts-flow button')];
  const [forward,all]=content.querySelectorAll('.ts-lesson .ts-actions button');
  function reveal(k){
   steps.forEach((b,s)=>b.setAttribute('aria-pressed',String(k===3||s===k)));
   content.querySelector('.ts-proof').innerHTML=seq(3,s=>k===3||s===k?`<div><b>${s+1}. ${esc(row[2+s*2])}</b> ${esc(row[3+s*2])}</div>`:'');
   forward.textContent=k>=2?'Start again':'Next step →';
   forward.onclick=()=>reveal(k>=2?0:k+1);
   all.hidden=k===3;
  }
  steps.forEach((b,k)=>b.onclick=()=>reveal(k));all.onclick=()=>reveal(3);reveal(0);
  const panel=content.querySelector('.ts-tool');
  diagram(panel,t,i).catch(e=>{console.error('Thinking diagram',e);panel.textContent='The diagram could not load. Refresh to try again.'});
  prev.disabled=!j;next.disabled=j===entries.length-1;
  prev.onclick=()=>show(j-1);next.onclick=()=>show(j+1);
 }
 select.onchange=()=>show(select.selectedIndex);show(0);
}

function painted(host,partial){
 let z=1;
 const w=4,d=partial?3:4,h=partial?2:4;
 tool(host,'Count painted faces by layer',partial?'Only the top and front are painted. The front is the bottom row of this plan.':'All six outer faces are painted. Each number counts painted sides of a small cube.',{
 'Layer below':()=>z=z===1?h:z-1,'Layer above':()=>z=z===h?1:z+1,Reset:()=>z=1
 },()=>{
  const counts=[0,0,0,0];
  const body=seq(w*d,i=>{
   const r=Math.floor(i/w),c=i%w;
   const n=Number(z===h)+Number(r===d-1)+(partial?0:Number(z===1)+Number(r===0)+Number(c===0||c===w-1));
   counts[n]++;
   return rect(84+c*38,4+r*38,36,36,[pale,'#91ccba',gold,navy][n])+text(102+c*38,27+r*38,n,17,n===3?'white':navy);
  });
  return [svg(body+text(160,172,'Layer '+z+' of '+h+' from the bottom',13),'Layer '+z+' painted face counts'),'On this layer, '+counts[0]+' unpainted, '+counts[1]+' with one painted side, '+counts[2]+' with two and '+counts[3]+' with three.'];
 });
}
function boundary(host){
 let broken=true;
 tool(host,'Follow the boundary','Does the outside rectangle still close?',{'Remove or restore line':()=>broken=!broken},()=>[
  svg(path('M30 24H290V154H30Z',green,5)+(broken?'':path('M160 24V154',navy,4)),broken?'One wide rectangle':'Two squares and one wider rectangle'),
  broken?'Only the wide rectangle is complete.':'Both small squares close. With the wide outline, there are three rectangles.']);
}
function trials(host){
 let n=3;
 tool(host,'Toss fair coins','H means heads and T means tails. Count paths with exactly one head.',{'2 tosses':()=>n=2,'3 tosses':()=>n=3,'4 tosses':()=>n=4},()=>{
  const body=seq(2**n,i=>{
   const word=i.toString(2).padStart(n,'0').replaceAll('1','H').replaceAll('0','T');
   return tile(43+i%4*78,22+Math.floor(i/4)*44,word,word.split('H').length===2);
  });
  return [svg(body,n+' tosses'),n+' of '+2**n+' paths have exactly one head. All except the all-tails path have at least one.'];
 });
}
function wages(host){
 let n=3;
 tool(host,'Share a fixed job','The order takes 24 worker-hours. Assume the same output per person each hour.',{'2 workers':()=>n=2,'3 workers':()=>n=3,'4 workers':()=>n=4,'6 workers':()=>n=6},()=>{
  const h=24/n;
  return [svg(seq(24,i=>rect(10+i%h*25,10+Math.floor(i/h)*25,23,23,Math.floor(i/h)%2?green:'#276c9e'))+text(160,175,n+' rows of '+h+' hours'),n+' workers'),n+' × '+h+' = 24. With '+n+' workers the job takes '+h+' hours.'];
 });
}
function timeline(host,parallel){
 let start=parallel?5:12;
 tool(host,'Move the second task','The first task takes 18 minutes. The second takes 16. Compare overlap and finishing time.',{'Start together':()=>start=0,'5 later':()=>start=5,'12 later':()=>start=12,'In sequence':()=>start=18},()=>{
  const last=Math.max(18,start+16),both=34-last;
  return [svg(rect(24,29,144,29,green)+rect(24+start*8,71,128,29,'#266598')+rect(24+8*start,108,both*8,12,gold)+path('M24 129H296')+seq(5,i=>text(24+64*i,150,8*i))+text(160,176,'Minutes',13),'Overlap '+both+' minutes'),'Gold shows '+both+' minutes together. Both finish by minute '+last+'. With 4 more minutes for packing, finish at '+(last+4)+'.'];
 });
}
function dieGrid(host){
 let mode=0;
 const rules=[(a,b)=>a+b===5,(a,b)=>a*b===5,(a,b)=>a>b,(a,b)=>a+b!==5];
 tool(host,'Compare two dice','Each square represents one ordered result. The red die labels the rows.',{'Sum 5':()=>mode=0,'Product 5':()=>mode=1,'Red greater':()=>mode=2,'Sum not 5':()=>mode=3},()=>{
  let hits=0;
  const body=seq(36,i=>{
   const r=Math.floor(i/6)+1,c=i%6+1,hit=rules[mode](r,c);hits+=Number(hit);
   return rect(75+c*24,8+r*24,22,22,hit?green:pale)+(r===1?text(86+c*24,24,c):'')+(c===1?text(83,24+r*24,r,15,'#963243'):'');
  });
  return [svg(body,hits+' matching pairs'),hits+' shaded pairs out of 36. Probability = '+hits+'/36.'];
 });
}

function guarantee(host){
 let n=4;
 tool(host,'Worst case for red','Imagine drawing every black and white sock before any red sock.',{'Draw one':()=>n=Math.min(12,n+1),'Put one back':()=>n=Math.max(0,n-1),Reset:()=>n=4},()=>{
  const body=seq(12,i=>rect(10+(i%6)*51,40+Math.floor(i/6)*48,42,42,i>=n?'#b4cdcf':i<4?navy:i<9?'white':'#b12c37')+text(31+(i%6)*51,66+Math.floor(i/6)*48,i>=n?'?':i<4?'B':i<9?'W':'R',15,i<4&&i<n||i>=9&&i<n?'white':navy));
  return [svg(body,n+' socks drawn'),n+' drawn. '+(n<10?'It is still possible to have no red socks.':'Even in the worst case, at least '+(n-9)+' red must appear.')];
 });
}
function argument(host){
 let state=0;
 const sample=[
  ['Queues grew','Open a till','Shorter wait','What is causing the delay? Choose evidence to test this prediction.'],
  ['Same demand','Extra till','Wait halved','Support. The change fits the prediction under similar conditions.'],
  ['Kitchen slow','Extra till','Same wait','Challenge. Adding a till cannot speed up food preparation.'],
  ['Popular café','Nice cups','Unknown','Irrelevant. The cups tell us nothing about queue times.']
 ];
 tool(host,'Test an argument','Will opening another till reduce waiting time?',{Trial:()=>state=1,Bottleneck:()=>state=2,Popularity:()=>state=3,Reset:()=>state=0},()=>{
  const row=sample[state];
  const body=path('M160 23V152M150 49L160 59L170 49M150 108L160 118L170 108')+seq(3,j=>rect(60,6+j*59,200,37,j===2?gold:pale)+text(160,30+j*59,row[j]));
  return [svg(body,row.slice(0,3).join(' to ')),row[3]];
 });
}
