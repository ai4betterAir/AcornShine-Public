import './maths-choices.js?v=phase1';
// All three worked lines, answer choices and figures derive from the same
// values. Each cue describes the corresponding line, even on a retry.
const digits=['ones','tens','hundreds','thousands'];
const cash=c=>'$'+(c/100).toFixed(2);
const clock=t=>((Math.floor(t/60)%12)||12)+':'+String(t%60).padStart(2,'0');
const range=(count,f)=>Array.from({length:count},(_,i)=>f(i));
const question=(text,answer,steps,diagram=null,wrong=[])=>({text,answer:String(answer),steps,diagram,wrong});
const bar=(...rows)=>({type:'bar',rows});
const rect=(w,h)=>({type:'floor',w,h});
const timePicture=t=>({type:'clock3',t});

export const make=()=>null;
const ink='#10385a',blue='#226bbc',mint='#bef1df',teal='#007d70',gold='#ffbf40',cream='#fff0bd';
const repeat=(n,f)=>range(n,f).join('');
const path=(d,fill='none',stroke=ink,w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const box=(x,y,w,h,fill,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const label=(x,y,t,size=18,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-weight="800" font-size="${size}">${t}</text>`;
function array(w,h,chairs){
  const u=Math.min(68,390/w,210/h);
  return repeat(h,j=>repeat(w,i=>{
    const x=220+(i-w/2)*u,y=120+(j-h/2)*u;
    if(!chairs)return box(x+1,y+1,u-2,u-2,j===0?gold:(i+j)%2?teal:'#3aa994',2);
    return `<g transform="translate(${x} ${y}) scale(${u/50})">`+
      path('M12 29v15M38 29v15','none',ink,4)+box(7,4,36,29,j%2?blue:teal,8)+
      box(4,26,42,11,j%2?'#79c0fc':mint,5)+'</g>';
  }));
}
function fence(w,h){
  const u=Math.min(325/w,155/h),W=u*w,H=u*h,x=220-W/2,y=120-H/2;
  return box(x,y,W,H,mint)+path(`M${x} ${y}h${W}v${H}h-${W}Z`,'none',teal,7)+
    repeat(2,j=>repeat(2,i=>dot(x+W*i,y+H*j,7,ink)))+
    repeat(2,j=>label(220,y-13+j*(H+45),w+' m',19)+label(x-31+j*(W+62),126,h+' m',18));
}
function stack(x,y,z){
  const u=Math.min(365/(x+.55*y),191/(z+.38*y)),ox=220-u*(x+.55*y)/2,oy=120+u*(z+.38*y)/2;
  const p=(i,j,k)=>[ox+u*(i+.55*j),oy-u*(k+.38*j)];
  const face=(a,b,c,d,color)=>path(`M${a}L${b}L${c}L${d}Z`,color,ink,1.6);
  return repeat(z,k=>repeat(x,i=>face(p(i,0,k),p(i+1,0,k),p(i+1,0,k+1),p(i,0,k+1),k%2?'#8edcd4':'#bdf0e3'))+
    repeat(y,j=>face(p(x,j,k),p(x,j+1,k),p(x,j+1,k+1),p(x,j,k+1),k%2?'#237fb3':'#59a9dd')))+
    repeat(x,i=>repeat(y,j=>face(p(i,j,z),p(i+1,j,z),p(i+1,j+1,z),p(i,j+1,z),cream)));
}
function scales(left,right){
  return path('M172 216L220 65L268 216Z',teal,teal)+box(140,208,160,15,ink)+
    path('M95 77H345','none',ink,7)+dot(220,77,13,gold)+
    [left,right].map((v,j)=>{
      const x=95+250*j;
      return path(`M${x-69} 172L${x} 77L${x+69} 172`,'none',ink,2)+
        path(`M${x-77} 172h154q-9 24-77 24t-77-24`,blue,ink)+
        box(x-63,123,126,48,j?cream:gold,7)+label(x,153,v,17);
    }).join('');
}
function pencil(x,y,len){
  return box(x,y,len-15,17,gold,2)+box(x,y,11,17,'#f77973',2)+box(x+11,y,7,17,'#8399a9',1)+
    path(`M${x+len-15} ${y}l15 8.5l-15 8.5Z`,'#fdcf95',ink,1)+path(`M${x+len-5} ${y+6}l5 2.5l-5 2.5Z`,ink,ink,1);
}
function faceTime(t){
  const end=(v,r)=>[220+r*Math.sin(v*2*Math.PI),120-r*Math.cos(v*2*Math.PI)];
  return dot(220,120,118,ink)+dot(220,120,111,'white')+
    repeat(60,j=>path(`M${end(j/60,108)}L${end(j/60,j%5?104:99)}`,'none',j%5?'#a6bbcc':ink,j%5?1:3))+
    repeat(12,j=>{const [x,y]=end(j/12,83);return label(x,y+7,j||12,21)})+
    path(`M220 120L${end(t/720,49)}`,'none',ink,10)+path(`M220 120L${end(t/60,75)}`,'none',teal,6)+dot(220,120,7,gold);
}
export function illustration(q,worked){
  const d=q.diagram;
  if(!d)return '';
  let drawing,title;
  switch(d.type){
    case 'places':{
      const values=String(d.v).split(''),u=420/values.length;
      drawing=values.map((v,i)=>{
        const j=values.length-1-i,x=10+i*u;
        return box(x+1,50,u-3,140,j===d.place?cream:'white',10)+label(x+u/2,88,digits[j],16)+label(x+u/2,158,v,50,j===d.place?teal:ink);
      }).join('');
      title=`${d.v}, with the ${digits[d.place]} column marked`;break;
    }
    case 'seats':case 'floor':
      drawing=array(d.w,d.h,d.type==='seats');title=`${d.h} rows of ${d.w} ${d.type==='seats'?'chairs':'squares'}`;break;
    case 'fence':drawing=fence(d.w,d.h);title=`Garden with sides ${d.w} m and ${d.h} m`;break;
    case 'stack3':drawing=stack(d.x,d.y,d.z);title=`${d.z} layers, each ${d.x} cubes by ${d.y} cubes`;break;
    case 'ruler3':{
      const step=390/Math.max(12,d.start+d.len+1),mark=i=>25+i*step;
      drawing=pencil(mark(d.start),81,step*d.len)+box(12,100,416,64,'#ffde8c')+
        repeat(Math.max(12,d.start+d.len+1)+1,i=>path(`M${mark(i)} 100v21`)+label(mark(i),147,i,16))+label(397,188,'cm');
      title=`Pencil from ${d.start} to ${d.start+d.len} cm`;break;
    }
    case 'scale3':drawing=scales('?',d.kg+' kg + '+d.g+' g');title=`${d.kg} kg and ${d.g} g on the balance`;break;
    case 'jug3':
      drawing=box(124,18,175,200,'white',0)+box(124,218-d.fill*24,175,d.fill*24,'#79d6fe',0)+
        path('M124 17V218H299V17M299 55H334Q381 84 334 176H299','none',ink,4)+
        repeat(9,j=>path(`M124 ${218-24*j}h${j%2?16:29}`)+
          (j%2?'':label(76,224-24*j,`${d.step*j} mL`,16)));
      title=`Water at mark ${d.fill} above zero. Every two marks represent ${d.step*2} millilitres.`;break;
    case 'clock3':
      drawing=faceTime(d.t);
      title=`Short hand at or just past ${Math.floor(d.t/60)}, long hand at ${d.t%60/5||12}.`;break;
    case 'coins3':
      drawing=[Array(d.dollars).fill('$1'),d.coins.map(v=>v+'c')].map((coins,j)=>coins.map((v,i)=>{
        const x=220+(i-(coins.length-1)/2)*80,y=72+96*j;
        return dot(x,y,38,j?'#7f9bb7':'#d0821c')+dot(x,y,34,j?'#e1edf9':gold)+label(x,y+8,v,22);
      }).join('')).join('');
      title=`${d.dollars} one-dollar coins, plus ${d.coins.join(', ')} cents in coins`;break;
    case 'counters3':
      drawing=[d.blue,d.gold].map((n,j)=>repeat(n,i=>dot(220+(i-(n-1)/2)*35,81+78*j,16,j?gold:blue))).join('');
      title=`${d.blue} blue counters and ${d.gold} gold counters`;break;
    default:return '';
  }
  return `<svg class="np5-model" viewBox="0 0 440 240" role="img" aria-label="${title}">${drawing}</svg>`;
}
export function interactive(scene,i){
  const result=(choices,drawing,equation)=>({choices,drawing,equation,viewBox:'0 0 440 240',description:equation});
  switch(scene){
    case 'take':{
      const count=[14,10,8][i];
      const drawing=repeat(14,j=>{
        const x=34+j%2*205,y=12+Math.floor(j/2)*33;
        return pencil(x,y,166)+(j<count?'':path(`M${x+69} ${y-4}l28 25m0 -25l-28 25`,'none','#a52e43',5));
      });
      return result(['Start','Take 4','Take 2 more'],drawing,['14 pencils','14 − 4 = 10','10 − 2 = 8    ·    14 − 6 = 8'][i]);
    }
    case 'seats':return result(['2 rows','3 rows','4 rows'],array(5,2+i,true),`${i+2} × 5 = ${(2+i)*5} chairs`);
    case 'mat':return result(['2 rows','3 rows','4 rows'],array(5,2+i,false),`${i+2} × 5 = ${(2+i)*5} square units`);
    case 'fence':return result(['4 m long','6 m long','8 m long'],fence(4+i*2,3),`${4+i*2} + 3 + ${4+i*2} + 3 = ${14+i*4} m`);
    case 'balance3':{
      const w=250*(i+1);
      return result(['250 g extra','500 g extra','750 g extra'],scales('Parcel',`1 kg + ${w} g`),`1,000 + ${w} = ${1000+w} g`);
    }
    case 'steps3':{
      const step=[2,5,10][i],x=j=>40+90*j;
      const drawing=path('M34 145H406')+repeat(5,j=>
        (j?path(`M${x(j)-90} 135q45 -110 90 0l-12 -6m12 6l2 -13`,'none',teal,4)+label(x(j)-45,66,'+'+step,20,teal):'')+
        dot(x(j),145,8,j===4?gold:ink)+label(x(j),183,10+step*j,23));
      return result(['Twos','Fives','Tens'],drawing,`${10+step*3} + ${step} = ${10+step*4}`);
    }
    default:return null;
  }
}

