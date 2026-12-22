// Year 3. Generate diagrams, method steps and answers from the same inputs.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const fmt=new Intl.NumberFormat('en-AU');
  const f=n=>fmt.format(n);
  const money=n=>'$'+(n/100).toFixed(2);
  const div=(type,html)=>'<div class="tc-'+type+'">'+html+'</div>';
  const row=(...cells)=>div('row',cells.join(''));
  const label=html=>div('label',html);
  const card=(html,mark=false)=>div('card'+(mark?' lit':''),html);
  const svg=(w,h,desc,body)=>'<svg role="img" class="tc-svg" viewBox="0 0 '+w+' '+h+'" aria-label="'+desc+'">'+body+'</svg>';
  const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#225576" stroke-width="1.2"/>';
  const line=(x,y,a,b,color='#628f9c',width=2)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+color+'" stroke-width="'+width+'"/>';
  const dot=(x,y,r=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#c84d12" stroke="white" stroke-width="2"/>';
  const text=(x,y,v,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+v+'</text>';
  const digits=(n,w=4)=>String(n).padStart(w,'0').split('').map(Number);
  const expanded=n=>digits(n,5).map((v,i)=>v*10**(4-i)).filter(Boolean);
  const names=['Thousands','Hundreds','Tens','Ones'];
  const jump=(a,b,c,s)=>row(card(f(a)),label(s?'+'+f(b-a):'→'),card(s?f(b):'?'),label(s>=2?'+'+f(c-b):'→'),card(f(c)));
  const strip=(d,a,b=0)=>div('strip',repeat(d,i=>'<i class="'+(i<a?'blue':i<a+b?'tc-amber':'')+'"></i>'));
  const bar=(whole,a,b,x,y)=>div('bar','<strong>'+whole+'</strong><div><span style="flex:'+x+'">'+a+'</span><span style="flex:'+y+'">'+b+'</span></div>');
  function table(rows,i=-1){
    const w=rows[0][1].length,offset=4-w;
    const band=(op,values,tag)=>'<div class="tc-band" style="--n:'+w+'"><span>'+op+'</span>'+
      values.map((v,j)=>'<'+tag+' class="place'+(j+offset)+(j===i?' lit':'')+'">'+v+'</'+tag+'>').join('')+'</div>';
    return div('table',band('',names.slice(offset),'small')+rows.map(([op,arr])=>band(op,arr,'b')).join(''));
  }
  // Keep a snapshot after every single trade. An exchange cannot change the total.
  function regroup(a,b,add){
    const w=Math.max(3,String(add?a+b:a).length);
    const top=digits(a,w),bottom=digits(b,w);
    const current=top.map((v,i)=>v+(add?bottom[i]:0));
    const trades=[current.slice()];
    for(let i=w-1;i>0;i--){
      if(add&&current[i]>=10){
        current[i]-=10;current[i-1]++;trades.push(current.slice());
      }
      if(!add&&current[i]<bottom[i]){
        let left=i-1;
        while(left>0&&!current[left])left--;
        for(let j=left;j<i;j++){
          current[j]--;current[j+1]+=10;trades.push(current.slice());
        }
      }
    }
    return {trades,top,bottom,w};
  }
  const time=t=>((Math.floor(t/60)+11)%12+1)+':'+String(t%60).padStart(2,'0');
  function clock(t){
    return svg(228,228,'Analogue clock at '+time(t),
      '<circle cx="114" cy="114" r="110" fill="white" stroke="#127664" stroke-width="5"/>'+
      repeat(60,i=>'<path d="M114 9V'+(i%5?15:22)+'" stroke="#195977" stroke-width="'+(i%5?1.5:3)+'" transform="rotate('+6*i+' 114 114)"/>')+
      repeat(12,i=>text(114+78*Math.sin(i*Math.PI/6),120-78*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M114 114V65" stroke="#103452" stroke-width="9" stroke-linecap="round" transform="rotate('+t/2+' 114 114)"/>'+
      '<path d="M114 114V20" stroke="#c35212" stroke-width="5" stroke-linecap="round" transform="rotate('+t*6+' 114 114)"/>'+dot(114,114));
  }
  const outcomes=values=>div('draws',values.map(v=>'<i class="'+(v?'blue':'tc-amber')+'">'+(v?'B':'G')+'</i>').join(''));
  function mount(figure,q,step,mode){
    if(!q.activity||mode==='test'||mode==='check')return;
    const {frames,trial}=q.activity;
    const button=document.createElement('button');
    button.className='tc-action';button.type='button';
    const host=document.createElement('div');
    host.className='tc-stage';
    host.setAttribute('aria-live','polite');
    if(trial){
      if(mode!=='learn')return;
      button.textContent='Try 10 more draws';
      button.onclick=()=>{
        const values=list(10,()=>Math.random()<.5),blue=values.filter(Boolean).length;
        host.innerHTML=label('New round · '+blue+' blue · '+(10-blue)+' gold')+outcomes(values);
      };
    }else{
      host.append(...figure.childNodes);
      let pos=Math.max(0,frames.indexOf(q.frames[step]));
      const update=()=>button.textContent=pos===frames.length-1?'Start again':q.activity.label;
      button.onclick=()=>{pos=(pos+1)%frames.length;host.innerHTML=frames[pos];update();};
      update();
    }
    figure.append(host,button);
  }
  window.YearThree={mount};})();
