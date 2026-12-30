// Only mounted in Selective Maths Explore. Examples and checks are authored separately.
import {lessons,plans} from './selective-maths-lessons.js?v=skills2';

const navy='#14345a',teal='#007464',gold='#f8c75b',blue='#a7d5fb';
const deg=Math.PI/180;
const point=(x,y,r,a)=>[x+r*Math.cos(a*deg),y-r*Math.sin(a*deg)];
const path=(d,fill='none',stroke=navy,width=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const label=(x,y,text,size=17,colour=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${colour}" font-weight="850">${text}</text>`;
const line=(a,b,c=navy,w=3)=>path('M'+a+'L'+b,'none',c,w);
const circle=(x,y,r,fill=navy)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const wedge=(x,y,r,start,angle,fill)=>{
  if(angle===360)return circle(x,y,r,fill);
  if(!angle)return '';
  return path(`M${x},${y} L${point(x,y,r,start)} A${r},${r} 0 ${angle>180?1:0} 0 ${point(x,y,r,start+angle)} Z`,fill,'none');
};
const count=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const diagram=(desc,body)=>`<svg viewBox="0 0 300 208" role="img" aria-label="${desc}">${body}</svg>`;

export const classify=a=>a===0?'Zero':a<90?'Acute':a===90?'Right':a<180?'Obtuse':a===180?'Straight':a<360?'Reflex':'Full turn';
function angle(a){
  const name=classify(a),centre=[150,103];
  const square=a===90?path('M170 103V83H150','none',teal,2):'';
  return [diagram(name+' angle, '+a+' degrees',
    circle(...centre,91,'#fff')+wedge(...centre,66,0,a,'#99e1cc')+
    line(centre,[253,103])+line(centre,point(...centre,93,a),teal,4)+square+circle(...centre,4)),
    name+' · '+a+'°'];
}
const exact=(x,y)=>x%y===0?x/y+'°':x+'/'+y+'° ≈ '+(x/y).toFixed(2)+'°';
function polygon(n,exterior){
  const turn=360/n, sum=(n-2)*180;
  const pts=Array.from({length:n},(_,i)=>point(150,101,87,90+(i+.5)*turn));
  const [a,b]=pts;
  let s=path('M'+pts.join('L')+'Z','#def6eb',navy,2.5);
  if(!exterior){
    s+=pts.slice(2,-1).map(p=>line(a,p,teal,1.8)).join('')+circle(...a,4,teal);
    return [diagram(n+' sides divided into '+(n-2)+' triangles',s),`${n} sides · ${n-2} triangles · ${sum}° total`];
  }
  // At the upper left vertex, the previous side extends horizontally to the left.
  const [x,y]=a;
  s+=wedge(x,y,32,180,turn,gold)+wedge(x,y,22,180+turn,180-turn,blue);
  s+=line(a,[x-52,y],teal,2.5)+line(a,b)+line(a,pts.at(-1));
  return [diagram('Regular polygon, gold exterior turn and blue interior angle',s),
    'Gold exterior '+exact(360,n)+' · Blue interior '+exact(sum,n)];
}
function clock(min){
  const h=min/2,m=min*6,origin=[150,104],gap=Math.abs(h-m%360);
  let s=circle(150,104,101,navy)+circle(150,104,98,'white');
  s+=count(12,i=>label(...point(150,109,81,90-30*i),i||12,15));
  s+=line(origin,point(...origin,42,90-h),navy,6)+line(origin,point(...origin,68,90-m),teal,4)+circle(...origin,5);
  return [diagram('Clock with a short navy hour hand and a long green minute hand',s),
    (Math.floor(min/60)||12)+':'+String(min%60).padStart(2,'0')+' · Smaller angle '+Math.min(gap,360-gap)+'°'];
}
const controls={
 types:['Turn in degrees',0,360,1,90,angle,[0,42,90,128,180,241,360]],
 polygon:['Number of sides',3,15,1,7,n=>polygon(n,false)],
 regular:['Number of sides',3,15,1,8,n=>polygon(n,true)],
 clockAngles:['Minutes after 12',0,720,1,260,clock]
};

function figure(key){
  const rays=(x,y,angles,r)=>angles.map(a=>line([x,y],point(x,y,r,a))).join('');
  const at=(x,y,r,a,t)=>label(...point(x,y,r,a),t,16);

  switch(key){
    case 'right':return ['Two parts of a right angle',wedge(89,169,88,0,56,blue)+wedge(89,169,88,56,34,gold)+rays(89,169,[0,56,90],137)+path('M89 151H107V169')+label(150,145,'56°')+label(108,115,'34°'),'34° + 56° = 90°'];
    case 'line':return ['Adjacent angles on a straight line',wedge(150,162,92,0,41,blue)+wedge(150,162,92,41,68,gold)+wedge(150,162,92,109,71,'#99e1cc')+rays(150,162,[0,41,109,180],131)+at(150,168,66,22,'41°')+at(150,168,62,75,'68°')+at(150,168,62,145,'71°'),'41° + 68° + 71° = 180°'];
    case 'cross':return ['Two intersecting straight lines',wedge(150,104,75,0,64,gold)+wedge(150,104,75,180,64,gold)+rays(150,104,[0,64,180,244],105)+count(4,i=>at(150,109,54,32+90*i,i%2?'116°':'64°')),'Opposite angles are equal'];
    case 'point':return ['One 114 degree sector and three equal sectors',wedge(150,104,88,0,114,gold)+rays(150,104,[0,114,196,278],98)+[57,155,237,319].map((a,i)=>at(150,109,55,a,i?'82°':'114°')).join(''),'114° + 3 × 82° = 360°'];
    case 'triangle':return ['An isosceles triangle with equal base angles',path('M45 177L150 37.66L255 177Z','#dbf5ed')+label(150,91,'74°')+label(84,165,'53°')+label(216,165,'53°')+path('M90 101L104 112 M196 112L210 101','none',teal),'Equal sides face equal angles'];
    case 'exterior':return ['A triangle with the base extended',path('M16 176L107 30L217 176Z','#dbf5ed')+line([217,176],[288,176])+wedge(217,176,39,0,127,gold)+label(55,164,'58°')+label(110,81,'69°')+label(181,164,'53°')+label(248,134,'127°'),'58° + 69° = 127°'];
    case 'quad':return ['Parallelogram with equal opposite angles',path('M22 167L74 38H278L226 167Z','#dbf5ed')+label(57,153,'68°')+label(95,65,'112°')+label(241,64,'68°')+label(202,153,'112°'),'Neighbours total 180°'];
    case 'ratioAngles':return ['Ten equal divisions of a straight angle',wedge(150,160,112,0,54,gold)+wedge(150,160,112,54,126,blue)+rays(150,160,[0,54,180],123)+count(9,i=>line(point(150,160,92,(i+1)*18),point(150,160,110,(i+1)*18),navy,2))+at(150,164,63,27,'54°')+at(150,164,63,117,'126°'),'3 parts + 7 parts = 10 parts'];
    case 'squareAngles':return ['Square with both diagonals',path('M64 18H236V190H64Z','#dbf5ed')+path('M64 18L236 190M236 18L64 190')+path('M140 94L150 84L160 94','none',teal)+label(150,77,'90°')+label(109,41,'45°'),'45° at the corner · 90° at the centre'];
    case 'turnCount':return ['Seven quarter turns clockwise from north',circle(150,104,66,'#d5efe6')+wedge(150,104,66,180,270,blue)+rays(150,104,[0,90,180,270],71)+line([150,104],[79,104],teal,6)+label(150,22,'N')+label(150,199,'S')+label(58,110,'W')+label(242,110,'E')+label(180,84,'1, 5',14)+label(180,134,'2, 6',14)+label(120,134,'3, 7',14)+label(120,84,'4',14),'One full turn + three quarter turns'];
    case 'turn':return ['Compass with marked turns from north',wedge(150,104,70,-45,135,blue)+count(8,i=>{const a=90-i*45;return line([150,104],point(150,104,70,a),i===2?teal:navy,i===2?5:1.5)+label(...point(150,109,90,a),['N','NE','E','SE','S','SW','W','NW'][i],15)})+circle(150,104,4),'N → SE → E · net turn 90° clockwise'];
    case 'parallel':return ['A transversal crosses two parallel lines',path('M20 61H280M20 146H280M97 204L203 4')+wedge(172.8,61,38,0,62,gold)+wedge(127.8,146,38,0,62,gold)+label(224,40,'62°')+label(179,125,'62°')+label(91,126,'118°'),'Matching angles are equal'];
    case 'exact':return ['A circle with fourteen equal sectors',circle(150,104,89,'#cfe5fa')+wedge(150,104,89,0,360/14,gold)+count(14,i=>line([150,104],point(150,104,89,i*360/14),navy,1.6)),'14 equal gaps in 360°'];
  }
}
function showDiagram(box,key){
  const control=controls[key];
  if(!control){
    const art=figure(key);
    if(!art){box.hidden=true;return}
    box.innerHTML=diagram(art[0],art[1])+'<figcaption>'+art[2]+'</figcaption>';
    return;
  }
  const [title,min,max,step,start,draw,presets]=control;
  box.innerHTML=`<div></div><figcaption aria-live="polite"></figcaption>
    <label>${title}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>
    ${presets?'<div class="sg-presets">'+presets.map(a=>'<button type="button" data-angle="'+a+'">'+classify(a)+'</button>').join('')+'</div>':''}`;
  const slider=box.querySelector('input');
  function update(){
    const n=Number(slider.value),[svg,text]=draw(n);
    box.firstElementChild.innerHTML=svg;
    box.querySelector('figcaption').textContent=text;
    slider.setAttribute('aria-valuetext',text);
    for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',classify(n)===b.textContent);
  }
  slider.oninput=update;
  for(const b of box.querySelectorAll('button'))b.onclick=()=>{slider.value=b.dataset.angle;update()};
  update();
}
export function mountGuide({topic,panel,esc}){
  if(!plans[topic]||panel.querySelector('.sg'))return;
  if(!document.getElementById('selective-guide-sheet')){
    const style=document.createElement('link');
    style.rel='stylesheet';style.href='css/selective-maths-guide.css?v=skills2';style.id='selective-guide-sheet';
    document.head.append(style);
  }
  const ids=plans[topic].split(' '),section=document.createElement('section');
  section.className='sg';
  section.setAttribute('aria-label','Skills for practice and test');
  const heading=panel.querySelector('.xp-heading h3');
  if(heading&&['angles','geometry'].includes(topic))heading.textContent='Explore angles';
  const items=ids.map(id=>esc(lessons[id][0]));
  section.innerHTML=`<div class="sg-top"><strong>Skills for Practice and Test</strong><span></span></div>
    <div class="sg-nav" role="group" aria-label="Choose a skill">${items.map(t=>'<button type="button">'+t+'</button>').join('')}</div>
    <select aria-label="Choose a skill">${items.map((t,i)=>'<option>'+(i+1)+'. '+t+'</option>').join('')}</select>
    <div class="sg-current"></div><div class="sg-footer"><button type="button">← Previous skill</button><button type="button">Next skill →</button></div>`;
  const page=section.querySelector('.sg-current'),select=section.querySelector('select');
  const nav=[...section.querySelectorAll('.sg-nav button')];
  const [back,next]=section.querySelectorAll('.sg-footer button');
  if(ids.length>18)section.classList.add('sg-long');
  function show(i,scroll=false){
    const key=ids[i], [title,rule,question,first,second,check,why]=lessons[key].map(esc);
    nav.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    select.selectedIndex=i;
    section.querySelector('.sg-top span').textContent='Skill '+(i+1)+' of '+ids.length;
    page.innerHTML=`<div class="sg-rule"><h3 tabindex="-1">${title}</h3><p>${rule}</p></div>
      <div class="sg-body"><figure></figure><div class="sg-work"><strong>Worked example</strong>
      <p>${question}</p><ol><li>${first}</li><li>${second}</li></ol></div></div>
      <div class="sg-try"><strong>Try it yourself</strong><p>${check}</p><details><summary>Check your reasoning</summary><p>${why}</p></details></div>`;
    showDiagram(page.querySelector('figure'),key);
    back.disabled=i===0;next.disabled=i===ids.length-1;
    back.onclick=()=>show(i-1,true);next.onclick=()=>show(i+1,true);
    if(scroll){
      page.querySelector('h3').focus({preventScroll:true});
      section.scrollIntoView({block:'start'});
    }
  }
  nav.forEach((b,i)=>b.onclick=()=>show(i));
  select.onchange=()=>show(select.selectedIndex);
  show(0);
  const intro=panel.querySelector('.xp-lead');
  if(intro)intro.after(section);
  else panel.prepend(section);
}
