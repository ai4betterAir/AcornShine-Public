// Shared by General Knowledge and Science. All course text is escaped by the caller's helper.
(() => {
  'use strict';
  function intro(year, number, unit, photo, html) {
    const meaning = unit.meaning || unit.definition;
    const title = unit.meaning ? 'The science behind it' : 'The big idea';
    return '<section class="explore-intro" aria-label="'+title+'">'+
      '<div class="explore-text"><small>'+title+'</small>'+
      '<p>'+html(window.ExploreIdeas[year][number-1])+'</p>'+
      '<div class="explore-word"><strong>'+html(unit.word)+'</strong> '+html(meaning)+'</div></div>'+
      photo+'</section>';
  }

  // Use the classroom atlas projection (2 coordinates per degree). Each viewport follows
  // one illustrative crossing. The dashed paths show direction, not navigational tracks.
  const routes = [
    {view:[621,220,100],from:[151.21,-33.87],to:[174.77,-36.85],labels:['Sydney','New Zealand'],
      why:'The Tasman Sea lies between Australia and New Zealand. It is part of the South Pacific Ocean.'},
    {view:[359,156,302],from:[115.86,-31.95],to:[31.02,-29.86],labels:['Perth','Africa'],
      why:'Perth is on Australia’s west coast. The Indian Ocean stretches from that coast to eastern Africa.'},
    {view:[186,42,212],from:[-9.14,38.72],to:[-52.71,47.56],labels:['Europe','North America'],
      why:'The Atlantic Ocean lies between the west coast of Europe and the east coast of North America.'}
  ];
  const outlines = [];
  function oceanMap(i,checked) {
    const {view:[x,y,w],from,to,labels}=routes[i];
    const scale=600/w;
    const project=([lon,lat])=>[(360+2*lon-x)*scale,(180-2*lat-y)*scale];
    const [a,b]=project(from),[c,d]=project(to);
    const mid=(a+c)/2,top=Math.min(b,d)-(i===1?35:63);
    const path='M'+a+' '+b+' Q'+mid+' '+top+' '+c+' '+d;
    if(!outlines[i]){
      // Include only coastlines that intersect this regional map.
      outlines[i]=Object.values(window.GKMap).filter(shape=>{
        const pts=Array.from(shape.matchAll(/(\d+)[ ,](\d+)/g));
        return pts.some(([,u,v])=>+u>=x&&+u<=x+w&&+v>=y&&+v<=y+w/2);
      }).join(' ');
    }
    const label=(point,name)=>'<text x="'+Math.max(107,Math.min(493,point[0]))+'" y="'+(point[1]+40)+'">'+name+'</text>';
    const caption=labels[0]+' '+(a<c?'east':'west')+' towards '+labels[1];
    return '<figure class="ocean-route"><svg role="img" aria-label="Map showing '+caption+'. The yellow dot marks the start." viewBox="0 0 600 300">'+
      '<rect width="600" height="300" fill="#bce8f6"/>'+
      '<g transform="scale('+scale+') translate('+(-x)+' '+(-y)+')"><path fill="#6db78d" stroke="#337e65" stroke-width="'+(1/scale)+'" d="'+outlines[i]+'"/></g>'+
      '<path d="'+path+'" stroke="#fff" stroke-width="9" fill="none"/>'+
      '<path class="sea-line" d="'+path+'" stroke="#154363" fill="none" stroke-width="4.5" stroke-dasharray="10 7"/>'+
      '<circle cx="'+a+'" cy="'+b+'" r="10" stroke="#163852" stroke-width="4" fill="#ffce49"/>'+
      '<path transform="translate('+c+' '+d+') rotate('+(Math.atan2(d-top,c-mid)*180/Math.PI)+')" d="M3 0L-19 -11L-15 0L-19 11Z" fill="#153751"/>'+
      '<g font-size="25" font-weight="900" fill="#073c47" stroke="white" stroke-width="5" paint-order="stroke" text-anchor="middle">'+
      label([a,b],labels[0])+label([c,d],labels[1])+'</g></svg>'+
      '<figcaption>'+ (checked?routes[i].why:'Start at the yellow dot. Follow the dashed line across the water.')+'</figcaption></figure>';
  }

  function basin(){
    return '<details class="ocean-basin"><summary>Why does water collect in ocean basins?</summary>'+
      '<p>Gravity pulls water towards the centre of Earth. Water flows downhill and fills low places. The sea floor is rock, and it has hills and valleys too.</p>'+
      '<svg viewBox="0 0 600 186" role="img" aria-label="Side view of ocean water filling a low basin between two areas of higher land.">'+
      '<rect width="600" height="186" fill="#e2f5ff"/><rect y="55" width="600" height="131" fill="#2583b9"/>'+
      '<path d="M0 31L60 13L128 48L160 64L181 71L210 140L324 156L379 135L419 144L459 75L500 48L545 12L600 23V186H0Z" fill="#a56634"/>'+
      '<path d="M0 31L60 13L128 48L160 64L181 71L210 140L324 156L379 135L419 144L459 75L500 48L545 12L600 23" fill="none" stroke="#724621" stroke-width="5"/>'+
      '<path d="M0 31L60 13L128 48L143 55M491 55L500 48L545 12L600 23" fill="none" stroke="#407843" stroke-width="11"/>'+
      '<g font-size="25" font-weight="900" text-anchor="middle" fill="white"><text x="80" y="105">Land</text><text x="300" y="97">Ocean</text><text x="533" y="105">Land</text><text x="310" y="180">Sea floor</text></g></svg>'+
      '<small>Side view · simplified model</small></details>';
  }
  window.ExploreLesson={intro,oceanMap,basin};
})();
