// Supplementary skills share the closest investigation in the year's main course.
(() => {
  const matches = [
    [/wordproblem|mixed|challenge/, /problem solving|challenges/i],
    [/subtract/, /subtraction/i],
    [/add|make10|doubles|basicfacts|facts/, /addition/i],
    [/division|sharing/, /division|sharing/i],
    [/mult|equalgroups/, /multiplication|groups/i],
    [/fractionoperations/, /add and subtract fractions|different denominators|fractions/i],
    [/fraction/, /fractions|sharing/i],
    [/decimal/, /decimal/i],
    [/percent/, /percent/i],
    [/ratio|speed|^rate$/, /ratio/i],
    [/factor|powers/, /factor/i],
    [/money/, /money|dollars/i],
    [/time|calendar|elapsed/, /time|minutes|measurement/i],
    [/measure|length|mass|area|capacity|volume|scale|perimeter/, /measurement/i],
    [/integer|coordinate/, /integer|grid maps|geometry/i],
    [/angles/, /angles and construction/i],
    [/angles|shape|geometry|symmetry|position|solids|circles/, /geometry|shapes/i],
    [/chance|probability/, /chance experiments/i],
    [/data|graph|mean|chance|probability|charts/, /data|chance/i],
    [/pattern|algebra|equations|skipcount|missing/, /pattern|algebra/i],
    [/order|before|compare/, /order and compare/i]
  ];
  window.mathsWorkshop = (parent,year,skill) => {
    if(!window.MathsInvestigate || !window.MathsInvestigations?.[year] || !window.mathsPath)return;
    const topics=window.mathsPath(year).concat(window.extraMaths(year));
    let index=-1;
    for(const [test,title] of matches){
      if(!test.test(skill))continue;
      index=topics.findIndex(t=>title.test(t.topic[0]));
      if(index>=0)break;
    }
    if(index<0)index=0;
    const prev=parent.querySelector('.mi-workshop');
    if(prev?.dataset.skill===year+skill)return;
    prev?.remove();
    const box=document.createElement('details');
    box.className='mi-workshop';
    box.dataset.skill=year+skill;
    const label=document.createElement('summary');
    label.textContent='Interactive investigation · '+topics[index].topic[0];
    box.append(label);
    parent.querySelector('.mi-skills')?.remove();
    const slot=document.createElement('div');
    slot.className='mi-skills';
    parent.prepend(slot,box);
    import('./maths-skills.js?v=lab1')
      .then(m=>m.mountWorkshop(slot,year,skill))
      .catch(error=>console.error('Maths workshop models',error));
    box.ontoggle=()=>{
      if(box.open && !box.querySelector('.mi-card')){
        window.MathsInvestigate.show(box,year,index,topics[index].topic[0],()=>{
          box.open=false;
          label.focus();
          label.scrollIntoView({block:'start'});
        },0,'Back to examples →');
      }
    };
  };
})();

