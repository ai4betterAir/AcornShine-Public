// Kindergarten picture builders. Each item keeps the task, the changing
// picture and the three pieces of working together, including during review.
(() => {
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const copies=(n,fn)=>list(n,fn).join('');
  const art=name=>'<img src="assets/k-maths/art/'+name+'.webp" alt="'+name+'">';
  const colours=['#42b9a4','#ffbc4b','#87b9ff','#ef8870','#b4a1ea'];
  const items=['apple','flower','ball','star','feather'];
  const names=['Circle','Square','Triangle'];
  const solids=['Sphere','Cube','Cylinder'];
  const day=['Morning','Afternoon','Night'];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const cells=(n,html,style='')=>'<div class="kp-cells '+style+'" style="--cols:'+n+'">'+html+'</div>';
  const card=(html,cls='')=>'<span class="kp-card '+cls+'">'+html+'</span>';
  const svg=(w,h,label,body)=>'<svg class="kp-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>';
  const shape=(i,c=i,tilt=0)=>svg(60,60,names[i],'<g stroke="#123957" stroke-width="2.5" fill="'+colours[c%5]+'" transform="rotate('+tilt+' 30 30)">'+
    ['<circle cx="30" cy="30" r="23"/>','<rect x="10" y="10" width="40" height="40" rx="1"/>','<path d="M30 6L55 51H5Z"/>'][i]+'</g>');
  const iconFor=choice=>{
    const key=choice.toLowerCase();
    if(names.includes(choice))return shape(names.indexOf(choice));
    if(items.includes(key)||solids.includes(choice))return art(key);
    return '';
  };
  function drawSolid(i,hue){
    const tint=colours[hue%5];
    const light='<defs><radialGradient id="kp-light" cx=".31" cy=".24" r=".84"><stop stop-color="#fff"/><stop offset=".4" stop-color="'+tint+'"/><stop offset="1" stop-color="#124368"/></radialGradient></defs>';
    return svg(216,164,'A solid with '+['a curved surface','six flat square faces','two flat circular ends'][i],light+
      '<ellipse cx="109" cy="145" rx="81" ry="10" fill="#09404718"/><g stroke="#163e54" stroke-linejoin="round" stroke-width="2.5">'+
      ['<circle cx="108" cy="80" r="66" fill="url(#kp-light)"/>',
        '<path d="M43 41L106 10L173 41V115L108 150L43 115Z" fill="'+tint+'"/><path d="M43 41L108 72L173 41L106 10Z" fill="#ffffff66"/><path d="M108 72V150L173 115V41Z" fill="#10365944"/>',
        '<path d="M53 32V128A55 20 0 0 0 163 128V32Z" fill="url(#kp-light)"/><ellipse cx="108" cy="32" rx="55" ry="20" fill="'+tint+'"/>'][i]+'</g>');
  }
  function sky(i,v){
    const x=43+v*8;
    return svg(120,98,'Sky scene', '<rect width="120" height="98" rx="12" fill="'+['#ffcb95','#96e1ff','#283565'][i]+'"/>'+
      (i===2?'<circle cx="'+x+'" cy="32" r="20" fill="#fff3be"/><circle cx="'+(x+9)+'" cy="25" r="18" fill="#283565"/><path d="M23 21h8m-4-4v8m65 20h10m-5-5v10" stroke="white" stroke-width="3"/>':
      '<circle cx="'+x+'" cy="'+(i?28:67)+'" r="19" fill="#fff293" stroke="#fa9d10" stroke-width="3"/>')+
      '<path d="M0 64Q42 58 100 80H120V98H0" fill="#489572"/><path d="M0 90Q90 55 120 68V98H0" fill="#84bd63"/>');
  }
  window.KPictures={iconFor};})();
