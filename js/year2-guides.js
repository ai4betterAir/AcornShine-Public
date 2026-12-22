// All display states and solutions use the same quantities. Frame zero is the
// question. Frames one through three match the three spoken explanations.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const div=(cls,html)=>'<div class="zt-'+cls+'">'+html+'</div>';
  const row=(...parts)=>div('row',parts.join(''));
  const label=t=>div('label',t);
  const card=(t,on=false)=>div('card'+(on?' marked':''),t);
  const svg=(w,h,alt,body)=>'<svg class="zt-svg" role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const text=(x,y,t,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+t+'</text>';
  const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#165774" stroke-width="1.4"/>';
  const arrow=(a,b)=>a+' → '+b;
  const money=x=>'$'+(x/100).toFixed(2);
  const tens=n=>n-n%10, hundreds=n=>n-n%100;
  const parts=n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
  const expanded=n=>[hundreds(n),tens(n)%100,n%10].filter(Boolean).join(' + ')||'0';
  const signed=n=>(n>=0?'+':'−')+Math.abs(n);
  const digits=['Hundreds','Tens','Ones'];
  const blocks=(counts,show=true,marked=-1)=>div('places',counts.map((v,i)=>
    div('place p'+i+(marked===i?' marked':''),'<small>'+digits[i]+'</small>'+
    div('rods',repeat(v,()=>'<i></i>'))+(show?'<b>'+v+'</b>':''))).join(''));
  const column=(top,bottom,op,result)=>div('column',
    div('line','<span></span>'+digits.map((d,j)=>'<small class="p'+j+'">'+d+'</small>').join(''))+
    [top,bottom,result].map((arr,i)=>
    div('line','<span>'+(i===1?op:'')+'</span>'+arr.map((v,j)=>'<b class="p'+j+'">'+v+'</b>').join(''))).join(''));
  const clean=n=>parts(n).map((d,i)=>i===0&&!d?'':d);
  const steps=(values,n)=>row(...values.map((v,i)=>card(i<=n?v:'?',i===n)));
  const fraction=(num,den,fromRight=false)=>div('strip',repeat(den,i=>'<i class="'+((fromRight?den-1-i:i)<num?'paint':'')+'"></i>'));
  const clockTime=t=>((Math.floor(t/60)+11)%12+1)+':'+String(t%60).padStart(2,'0');
  function clock(t){
    return svg(216,216,'Clock showing '+clockTime(t),
      '<circle cx="108" cy="108" r="103" fill="white" stroke="#096f62" stroke-width="5"/>'+
      repeat(60,i=>'<path d="M108 10V'+(i%5?14:19)+'" stroke="#14655b" stroke-width="2" transform="rotate('+i*6+' 108 108)"/>')+
      repeat(12,i=>text(108+77*Math.sin(i*Math.PI/6),114-77*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M108 108V57" stroke="#173353" stroke-linecap="round" stroke-width="9" transform="rotate('+t/2+' 108 108)"/>'+
      '<path d="M108 108V21" stroke="#c45609" stroke-linecap="round" stroke-width="5" transform="rotate('+t*6+' 108 108)"/><circle cx="108" cy="108" r="6" fill="#173353"/>');
  }
  function mount(figure,q,step,mode){
    if(mode==='test'||mode==='check'||!q.activity)return;
    const {frames,label}=q.activity;
    let pos=Math.max(0,frames.indexOf(q.frames[step]));
    const host=document.createElement('div');
    host.className='zt-stage';
    host.append(...figure.childNodes);
    const button=document.createElement('button');
    button.className='zt-action';
    button.type='button';
    const update=()=>button.textContent=pos===frames.length-1?'Start again':label;
    button.onclick=()=>{
      pos=(pos+1)%frames.length;
      host.innerHTML=frames[pos];
      update();
    };
    update();
    figure.append(host,button);
  }
  window.YearTwo={mount};})();
