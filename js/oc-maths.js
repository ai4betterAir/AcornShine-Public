// OC has a separate course, sample sequence, storage and test mix. Individual
// methods share the maths diagrams and Masrur recordings already on the site.
import {catalogue as buildCatalogue,searchLesson} from './reasoning-topics.js?v=2';
import {prepare as sharedSkills} from './naplan-five.js?v=practice-7d80c0ec67';
import {bank,strategies,introductions} from './oc-maths-content.js';
import {problem,interactive,illustration} from './oc-maths-models.js?v=practice-7d80c0ec67';
export {searchLesson};
export const exam='oc';

// Each row gives the URL key, menu title, symbol, Explore scene, ordered
// methods and search terms. The first lesson extends the original bus sample.
const course=[
  ['Problem solving',[
    ['wordproblems','Multi-Step Problems','book','ocBus','seatsOC hireOC','word problems buses seats vans costs'],
    ['bars','Bar Models','line','ocBars','balance longOC moveOC','sum difference share equalise compare ribbon quantities'],
    ['backwards','Working Backwards','explore','ocBack','undoOC back','inverse operations number machine input output'],
    ['intervals','Posts & Gaps','grid','ocPosts','openOC loopOC','intervals spacing fences circular paths endpoints'],
    ['combinations','Counting Combinations','grid','ocPairs','pairOC excludeOC','possible outcomes choices flags pairs']
  ]],
  ['Number sense',[
    ['placevalue','Place Value & Digits','123','sel_number','digit swap','whole numbers changing places comparison'],
    ['rounding','Rounding & Estimation','≈','rounding','round estimate low','nearest estimates bounds'],
    ['evenodd','Odd & Even Numbers','2n','evenodd','even odd','parity pairs consecutive numbers'],
    ['factors','Factors & Multiples','grid','factors','factor prime lcm','common primes divisibility bells']
  ]],
  ['Calculations',[
    ['addition','Addition & Subtraction','plus','ocMental','add subtract','mental strategies compensation add subtract'],
    ['multiplication','Multiplication','×','sel_multiplication','times productOC','double halve products arrays two digits'],
    ['division','Division','÷','ocDiv','divideint quotient divideOC','divide one two digit divisor grouping mental maths'],
    ['remainders','Remainders & Packing','cube','sel_division','remainder pack','left over round up division boxes'],
    ['operations','Order of Operations','plus','ocOrder','joinOC order','brackets number sentences mixed operations']
  ]],
  ['Patterns & algebra',[
    ['patterns','Growing Patterns','line','patterns','pattern grow','sequences increasing steps number patterns'],
    ['cycles','Repeating Patterns','explore','ocCycle','patternOC dayOC','sequence cycle weekday days of week remainder'],
    ['equations','Rules & Equations','x','algebra','simpleRule solve','algebra missing numbers functions unknowns']
  ]],
  ['Fractions & decimals',[
    ['fractions','Comparing Fractions','pie','sel_fraction_sense','equiv simplify compare','simplest form ordering equal parts equivalent'],
    ['fractionoperations','Adding & Subtracting Fractions','½','sel_fraction_addsub','sum diff','common denominator fraction operations'],
    ['portions','Fractions of Quantities','¾','npShare','of recover remain','part whole sets fractions remaining fraction'],
    ['decimals','Decimal Calculations','0.1','npDecimal','hundredths decimal decsub','tenths place value decimals addition subtraction'],
    ['conversion','Fractions to Decimals','½','fractiondecimal','convert decfrac','conversion equivalent values'],
    ['ratio','Ratios & Sharing','ratio','ratio','scaleup share gap','proportion sharing parts difference mixture']
  ]],
  ['Everyday maths',[
    ['money','Money & Best Buys','$','ocMoney','money costOC budget','coins shopping prices change savings value'],
    ['time','Elapsed Time','time','elapsed','clock time','duration travel clocks breaks finish minutes'],
    ['calendar','Calendars & Schedules','time','sel_time','dayOC calendar','meetings days dates intervals timetables'],
    ['measurement','Length & Mass','cm','measurement','length mass','measurement metric units centimetres kilograms grams'],
    ['capacity','Capacity','mL','npMeasure','litres pourOC','measurement litres millilitres liquid jug'],
    ['rate','Speed & Distance','time','rate','speed travel','travel speed time rates distance']
  ]],
  ['Geometry & space',[
    ['geometry','Shapes & Polygons','triangle','npShape','polygon edges','geometry sides corners vertices'],
    ['angles','Angles & Turns','angle','angles','straight triangle around','degrees line triangle full turn geometry'],
    ['coordinates','Coordinates & Reflection','grid','symmetry','point reflect','position maps grid symmetry movement transformations'],
    ['scale','Maps & Scale','explore','scale','map mapback','drawing distances kilometres'],
    ['perimeter','Perimeter','□','ocFence','perimeter borderOC','length around boundary width missing sides'],
    ['area','Area & Composite Shapes','grid','ocArea','area cut costAreaOC','rectangle floor tiles cost remaining area'],
    ['volume','Volume & Cross-Sections','cube','sel_solid_views','volume section','rectangular prisms layers cubes solids spatial reasoning']
  ]],
  ['Data & probability',[
    ['data','Graphs & Tables','graph','graphs','graph table charts','data statistics picture graphs prices comparison'],
    ['mean','Averages & Missing Scores','x̄','mean','mean missing','statistics arithmetic mean fair share'],
    ['probability','Probability','pie','sel_probability','chance without','chance counters outcomes replacement'],
    ['venn','Venn Diagrams','explore','sel_logic_venn','venn union overlap','logic sets groups both neither surveys']
  ]]
];

export const sections=course.map(([name,rows])=>[name,rows.map(([id,title,symbol,,,terms])=>[title,symbol,{[id]:''},terms])]);
export const plans=Object.fromEntries(course.flatMap(([,rows])=>rows.map(([id,,,scene,skills])=>[id,[scene,skills]])));
const aliases={number:'placevalue',addition:'addition',subtraction:'addition',addsubconcepts:'addition',
  division2digit:'division',fractionconcepts:'fractions',perimeterarea:'perimeter',graphs:'data',elapsed:'time'};
export function resolveTopic(params){
  const key=params.get('topic');
  if(!key)return ['test','mock','practice'].includes(params.get('view'))?'mixed':'wordproblems';
  const id=key.replace(/^(y3adv|y4)::/,'');
  return Object.hasOwn(aliases,id)?aliases[id]:id;
}
export function catalogue(entries){
  return buildCatalogue(entries.map(({id,name})=>[aliases[id]||id,'',name.replace(/^\d+\.\s*/,'')]),sections);
}
export function prepare(base,recordings){
  const {models:shared,voice}=sharedSkills(base,recordings);
  const common=shared.explore,offset=voice.files.length;
  voice.files.push(...bank);
  for(const [method,card] of Object.entries(strategies)){
    voice.methods[method]=card.cues.map(([text,f,start,len])=>[text,offset+f,start,len]);
  }
  const courses=Object.fromEntries(Object.entries(plans).map(([id,[,methods]])=>[id,methods]));
  const shift=([f,start,len])=>[f+bank.length,start,len];
  const explore={plans,bank:bank.concat(common.bank),introductions:{...introductions},strategies:{...strategies},
    interactive:(scene,i)=>interactive(scene,i)||common.interactive(scene,i)};
  for(const [key,intro] of Object.entries(common.introductions)){
    explore.introductions[key]={...intro,tracks:intro.tracks.map(shift)};
  }
  for(const [key,card] of Object.entries(common.strategies)){
    explore.strategies[key]={...card,example:[card.example[0],...shift(card.example.slice(1))]};
  }
  return {voice,models:{courses,explore,
    illustration:(q,worked)=>illustration(q,worked)||shared.illustration(q,worked)}};
}

