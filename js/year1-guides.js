// Year 1 uses one set of quantities for the question, diagram, steps and answer.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const picture=id=>'<img alt="'+id+'" src="assets/k-maths/art/'+id+'.webp">';
  const pair=(...parts)=>'<div class="yf-pair">'+parts.join('')+'</div>';
  const label=s=>'<div class="yf-label">'+s+'</div>';
  const cue=(s,cls='')=>'<span class="yf-cue '+cls+'">'+s+'</span>';
  const grid=(n,body,cls='')=>'<div class="yf-grid '+cls+'" style="--cols:'+n+'">'+body+'</div>';
  const apple=(style='',icon='apple')=>'<span class="yf-fruit '+style+'">'+picture(icon)+'</span>';
  const fruit=(n,cols=5,style='',icon='apple')=>grid(Math.min(cols,n),repeat(n,()=>apple(style,icon)));
  const frame=(n,tint=0,style='')=>grid(5,repeat(10,i=>i<n?apple(i>=n-tint?'extra':style):'<span class="yf-space"></span>'),'yf-ten');
  const svg=(w,h,alt,body)=>'<svg class="yf-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+alt+'">'+body+'</svg>';
  const txt=(x,y,s,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+s+'</text>';
  const cents=n=>n+'c';
  const shapeNames=['Circle','Square','Triangle'];
  const shape=i=>svg(60,60,shapeNames[i],['<circle cx="30" cy="30" r="24" fill="#2fa38f"/>','<rect x="7" y="7" width="46" height="46" rx="3" fill="#efa32a"/>','<path d="M30 4L57 54H3Z" fill="#3475b8"/>'][i]);
  const iconFor=s=>shapeNames.includes(s)?shape(shapeNames.indexOf(s)):['Star','Apple','Flower'].includes(s)?picture(s.toLowerCase()):'';
  const wholeTens=n=>Math.floor(n/10)*10;
  function bundles(t,u){
    if(t===1&&u<10)return pair(frame(10),u?fruit(u):'');
    return '<div class="yf-bundles">'+repeat(t,()=>'<div>'+repeat(10,()=>'<i></i>')+'</div>')+
      (u?'<aside>'+repeat(u,()=>'<i></i>')+'</aside>':'')+'</div>';
  }
  function line(points,s,reverse=false){
    const count=points.length,step=360/(count-1);
    return svg(444,113,'Number line starting at '+points[0],
      '<path d="M24 73H420" stroke="#306788" stroke-width="4"/>'+
      repeat(count,i=>{
        const x=42+i*step;
        const known=i===0||s>=i||(i===count-1&&reverse);
        let path='<circle cx="'+x+'" cy="73" r="6" fill="#016e61"/>'+txt(x,104,known?points[i]:'?',23);
        if(i&&s>=i){
          const d=points[i]-points[i-1];
          path+='<path d="M'+(x-step)+' 66q'+step/2+' -65 '+step+' 0l-12 -5" fill="none" stroke="#cd6e13" stroke-width="4"/>'+txt(x-step/2,24,(d>0?'+':'−')+Math.abs(d),22);
        }
        return path;
      }));
  }
  function bar(whole,left,right,cut=.5){
    cut=Math.max(.15,Math.min(.85,cut));
    return '<div class="yf-bar"><strong>'+whole+'</strong><div style="grid-template-columns:'+cut+'fr '+(1-cut)+'fr"><span>'+left+'</span><span>'+right+'</span></div></div>';
  }
  const clockTime=t=>((Math.floor(t/60)+11)%12+1)+':'+(t%60?'30':'00');
  function clock(t){
    return svg(210,210,'Clock with short hand at or just past '+clockTime(t).split(':')[0]+' and minute hand at '+(t%60?6:12),
      '<circle cx="105" cy="105" r="100" fill="#fff" stroke="#007665" stroke-width="6"/>'+
      repeat(12,i=>txt(105+80*Math.sin(i*Math.PI/6),111-80*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M105 105V57" stroke="#12385b" stroke-linecap="round" stroke-width="9" transform="rotate('+t/2+' 105 105)"/>'+
      '<path d="M105 105V37" stroke="#c44c0b" stroke-linecap="round" stroke-width="5" transform="rotate('+6*t+' 105 105)"/><circle cx="105" cy="105" r="6" fill="#10355c"/>');
  }
  function mount(figure,q,step,mode){
    if(mode==='test'||mode==='check')return;
    let host=figure;
    const marked=new Set();
    function bind(){
      host.querySelectorAll('.yf-fruit:not(.cross),.yf-coin,.yf-votes i').forEach((item,i)=>{
        item.tabIndex=0;
        item.setAttribute('role','button');
        item.setAttribute('aria-label',(item.querySelector('img')?.alt||item.textContent||'Vote')+' '+(i+1));
        const refresh=()=>item.setAttribute('aria-pressed',String(marked.has(i)));
        item.onclick=()=>{if(marked.has(i))marked.delete(i);else marked.add(i);refresh();};
        item.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();item.click();}};
        refresh();
      });
    }
    if(q.activity){
      const {frames,label}=q.activity;
      let pos=Math.max(0,frames.indexOf(q.frames[step]));
      host=document.createElement('div');
      host.className='yf-stage';
      host.append(...figure.childNodes);
      const action=document.createElement('button');
      action.type='button';action.className='yf-action';
      const update=()=>action.textContent=pos===frames.length-1?'Start again':label;
      action.onclick=()=>{
        pos=(pos+1)%frames.length;
        host.innerHTML=frames[pos];
        marked.clear();
        bind();
        update();
      };
      update();
      figure.append(host,action);
    }
    bind();
  }
  window.YearOne={mount,iconFor};})();
