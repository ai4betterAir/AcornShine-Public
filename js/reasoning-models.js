// Selective Mathematical Reasoning. The question, working and diagrams all
// come from one set of quantities. The method key also selects Masrur's cues.
(() => {
  const courses={
    sel_number:'swap digit',sel_estimation:'estimate add subtract low',
    sel_multiplication:'times square order',sel_division:'divideint pack budget',
    sel_factors:'prime factor lcm',sel_fraction_sense:'equiv simplify compare part mid',
    sel_fraction_addsub:'unitsum sum diff',sel_fraction_multdiv:'product divide of recover remain',
    sel_decimals:'convert decfrac decimal dectimes',sel_prob_stats:'chance mean without missing twice',
    sel_perimeter_area:'perimeter cut area',sel_volume3d:'section surface paint volume tank',
    sel_measure_time:'clock time length mass',sel_coords_scale:'map point reflect mapback',
    sel_integers:'negative int temp',sel_ratio_percent:'scaleup gap reverse share percent',
    sel_problem_solving:'remain recover pack budget balance average',sel_exponents_order:'order power square root',
    sel_number_enrichment:'binary digit',sel_logic_venn:'venn union overlap',
    sel_rational_numbers:'mid negative compare between',sel_solid_views:'views section surface paint',
    sel_comparative_graphs:'charts graph table',sel_density_fractions:'between mid compare',
    sel_unit_fractions:'unit unitback unitsum',sel_fractions_decimals:'decfrac convert compare',
    sel_percent_patterns:'percentstep percent reverse repeat',
    number:'add subtract times divideint order', fractions:'part equiv simplify compare improper sum diff product divide of recover remain',
    decimals:'decimal decsub dectimes money',percentage:'percent discount reverse',ratio:'scaleup share gap',
    powers:'square root power',algebra:'solve both',rate:'speed travel',volume:'volume tank surface',
    geometry:'around line',data:'graph chance mean',
    wordproblems:'pack balance remain',
    numeration:'digit round low',rounding:'round estimate low',
    evenodd:'even odd',factors:'factor lcm',patterns:'grow pattern',
    fractiondecimal:'convert decfrac equiv',money:'money discount budget',
    mean:'mean missing',probability:'chance without',coordinates:'point reflect',
    symmetry:'reflect rotate',angles:'line triangle',perimeterarea:'area perimeter',
    measurement:'length mass',elapsed:'clock time',graphs:'graph table',
    scale:'map mapback',equations:'back solve',operations:'times divideint add subtract',integers:'temp negative',
    ratiopercent:'percent share scaleup',
    sel_multistep:'budget pack average balance',sel_rate:'average speed travel',
    sel_fraction:'share of gap recover remain',sel_percent:'profit discount reverse repeat percent',
    sel_geometry:'triangle perimeter area cut around line',sel_data:'mean missing graph table',sel_probability:'without twice',
    sel_algebra:'pattern back solve balance both',sel_time:'calendar clock time',sel_measure:'tank volume length mass',
    sel_patterns:'pattern square grow',sel_spatial:'point reflect rotate views section paint'
  };
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const frac=(a,b)=>{const g=gcd(a,b);return b===g?String(a/g):a/g+'/'+b/g};
  const decimal=n=>String(+n.toFixed(5));
  const cash=n=>'$'+(n/100).toFixed(2);
  const fmt=n=>n.toLocaleString('en-AU');
  const time=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  function picture(q,worked=false,models={}){
    const extraDiagram=models.illustration?.(q,worked);
    if(extraDiagram)return extraDiagram;
    const diagram=q.diagram;
    if(!diagram)return '';
    const {type,rows,start,gap}=diagram;
    if(type==='prism'||type==='rectangle'||type==='triangle'){
      let drawing;
      if(type==='prism'){
        const [a,b,h]=diagram.edges;
        drawing=`<path d="M53 50h145v78H53z" fill="#afe6ff"/>
          <path d="M53 50l45-30h145l-45 30z" fill="#d8f7ea"/>
          <path d="M198 50l45-30v78l-45 30z" fill="#ffd874"/>
          <text x="125" y="154">${a}</text><text x="233" y="140">${b}</text><text x="27" y="99">${h}</text>`;
      }else if(type==='triangle'){
        const {a,b}=diagram,ta=Math.tan(a*Math.PI/180),tb=Math.tan(b*Math.PI/180);
        const height=Math.min(102,236/(1/ta+1/tb));
        const left=143-height*(1/ta+1/tb)/2,right=286-left,peak=left+height/ta;
        drawing=`<path d="M${left} 128 L${peak} ${128-height} L${right} 128Z" fill="#b5e7ff"/>
          <text x="${peak}" y="${119-height}">?</text><text x="${left}" y="154">${a}°</text><text x="${right}" y="154">${b}°</text>`;
      }else{
        drawing=`<path d="M56 30H${q.method==='cut'?'181V71H':' '}243V131H56Z" fill="#c1f0da"/><text x="150" y="155">${diagram.w}</text><text x="29" y="88">${diagram.h}</text>`;
      }
      return `<svg class="mr-figure" viewBox="0 0 286 165" aria-hidden="true"><g stroke="#124c73" stroke-width="2.5" text-anchor="middle" fill="#10274e">${drawing}</g></svg>`;
    }
    if(type==='bar'){
      if(!worked&&q.method!=='part')return '';
      return '<div class="mr-bars">'+rows.map(([d,n])=>`<div class="mr-strip" role="img" aria-label="${n} of ${d} equal parts shaded" style="--parts:${d}">${Array.from({length:d},(_,i)=>`<i class="${i<n?'fill':''}" style="--wait:${i*12}ms"></i>`).join('')}</div>`).join('')+'</div>';
    }
    if(type==='venn'&&worked)return `<svg class="mr-venn" viewBox="0 0 400 174" role="img" aria-label="Tennis only ${rows[0]}, both ${rows[1]}, cricket only ${rows[2]}, neither ${rows[3]}"><circle cx="153" cy="86" r="72" stroke="#2b72b1" fill="#9ddcff"/><circle cx="247" cy="86" r="72" stroke="#c08717" fill="#ffd365aa"/><g fill="#10274e" text-anchor="middle"><text x="51" y="25">Tennis</text><text x="349" y="25">Cricket</text><text x="130" y="91">${rows[0]}</text><text x="200" y="91">${rows[1]}</text><text x="270" y="91">${rows[2]}</text><text x="345" y="164">Neither ${rows[3]}</text></g></svg>`;
    if(type==='charts')return `<table><tr><th>Park</th><th>Sat</th><th>Sun</th></tr><tr><td>A</td><td>${rows[0]}</td><td>${rows[1]}</td></tr><tr><td>B</td><td>${rows[2]}</td><td>${rows[3]}</td></tr></table>`;
    if(type==='table')return `<table><tr><th>Item</th><th>Price each</th></tr><tr><td>Pen</td><td>$${rows[0]}</td></tr><tr><td>Folder</td><td>$${rows[1]}</td></tr></table>`;
    if(type==='graph')return '<div class="mr-graph">'+rows.map((n,j)=>`<div>Class ${j?'B':'A'}<span role="img" aria-label="${n} squares">${'<i></i>'.repeat(n)}</span></div>`).join('')+'</div>';
    if(type==='calendar'&&worked)return '<div class="mr-days">'+Array.from({length:Math.floor((31-start)/gap)+1},(_,i)=>`<b>${start+i*gap}</b>`).join('')+'</div>';
    return '';
  }
  window.ReasoningModels={courses,picture};
})();

