// Numeric responses are parsed as values, never as expressions or HTML.
(() => {
  const clean = text => String(text).replace(/(\d)([¼½¾⅐-⅞])/g,'$1 $2').normalize('NFKC').trim().replace(/[−–]/g,'-').replace(/⁄/g,'/').replace(/\s+/g,' ');
  const units = {
    centimetres:'cm',centimetre:'cm',metres:'m',metre:'m',kilometres:'km',kilometre:'km',
    millimetres:'mm',millimetre:'mm',litres:'l',litre:'l',millilitres:'ml',millilitre:'ml',
    grams:'g',gram:'g',kilograms:'kg',kilogram:'kg',minutes:'min',minute:'min',mins:'min',
    hours:'h',hour:'h',hr:'h',hrs:'h',seconds:'s',second:'s',degrees:'°',degree:'°',
    dollars:'$',dollar:'$',cents:'c',cent:'c',percent:'%', 'per cent':'%'
  };
  const suffix = /(?:per cent|centimetres?|millimetres?|kilometres?|metres?|millilitres?|litres?|kilograms?|grams?|minutes?|seconds?|hours?|degrees?|dollars?|cents?|percent|[ckm]?m[23]?|ml|l|kg|g|mins?|hrs?|h|s|°c|°|%|c)$/i;
  const unitOf = s => units[s.toLowerCase()] || s.toLowerCase();
  function parse(raw) {
    let s = clean(raw), unit = '';
    if (s.startsWith('$')) {unit='$'; s=s.slice(1).trim()}
    const end = s.match(suffix);
    if (end) {
      if (unit) return null;
      unit = unitOf(end[0]);
      s = s.slice(0,end.index).trim();
    }
    const sign = s[0]==='-' ? -1 : 1;
    s=s.replace(/^[+-]\s*/,'').replace(/\s*\/\s*/g,'/');
    const frac=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
    if (frac) {
      const [,whole='0',num,den]=frac;
      if (!+den || ![num,den,whole].every(n=>Number.isSafeInteger(+n)) || (frac[1] && +num>=+den)) return null;
      return {value:sign*(+whole+(+num)/(+den)),unit,fraction:true,num:+num,den:+den,mixed:!!frac[1]};
    }
    if (!/^(?:(?:\d{1,3}(?:,\d{3})+|\d{1,3}(?: \d{3})+|\d+)(?:\.\d+)?|\.\d+)$/.test(s))return null;
    const value=sign*Number(s.replace(/[, ]/g,''));
    return Math.abs(value)<=Number.MAX_SAFE_INTEGER ? {value,unit,decimal:s.includes('.')} : null;
  }
  function target(q) {
    const a=parse(q.answer);
    if (!a) return null;
    const prompt=clean(q.text);
    if (!a.unit) {
      const matches=[...prompt.matchAll(/\b(?:in|how many|as a) (cm[23]?|km|mm|m[23]?|ml|kg|g|l|millilitres?|litres?|metres?|kilometres?|millimetres?|centimetres?|grams?|kilograms?|minutes?|seconds?|hours?|degrees?|dollars?|cents?|percent)\b/gi)];
      if(matches.length)a.unit=unitOf(matches.at(-1)[1]);
      else if (/\? *%|what (?:percentage|percent)\b/i.test(prompt))a.unit='%';
      else if (/^\s*how (?:much|many dollars)/i.test(prompt)&&prompt.includes('$'))a.unit='$';
      else if (/\? *°|how many degrees/i.test(prompt))a.unit='°';
    }
    return a;
  }
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function check(q,raw) {
    const a=target(q), x=parse(raw);
    if(!a || !x)return {valid:false,help:'Enter a number, decimal or fraction. Check the digits and any unit.'};
    if(x.unit && x.unit!==a.unit)return {valid:false,help:a.unit?'Use '+a.unit+' or enter the number alone.':'Enter the number without a unit.'};
    const text=String(q.text);
    if (x.fraction && /simplest|lowest terms|simplify/i.test(text) && gcd(x.num,x.den)!==1)
      return {valid:true,ok:false,help:'Divide the numerator and denominator by their highest common factor.'};
    if ((a.mixed&&!x.mixed&&/mixed (number|numeral)/i.test(text)) ||
        (a.fraction&&!x.fraction&&/as a fraction|simplest|simplify|which fraction/i.test(text)) ||
        (!a.fraction&&x.fraction&&/as a decimal|which decimal|decimal places/i.test(text)))
      return {valid:true,ok:false,help:'Check the form of the answer requested.'};
    const equal=(v,w)=>v===w || Math.abs(v-w)<=Number.EPSILON*4*Math.max(Math.abs(v),Math.abs(w));
    if (equal(x.value,a.value))return {valid:true,ok:true,help:''};
    const near=a.value!==0&&[10,100,.1,.01].some(f=>equal(a.value*f,x.value));
    return {valid:true,ok:false,help:near?'Check the place value. The digits are a factor of 10 or 100 out.':
      a.value===-x.value?'Check which quantity comes first and the sign of the result.':
      /\d\s*[−-]\s*\d/.test(text)?'Check the order of subtraction and whether you need to regroup.':''};
  }
  function suitable(q) {
    // These prompts need a visible list. A number alone may have many valid alternatives.
    return target(q) && !/which (?:of (?:these|the following)|number (?:is|has|comes)|one|option)|choose (?:the|a) (?:largest|smallest|greatest|least|even|odd)|select (?:a|the) (?:number|value)|closest to|which (?:is|has) (?:the )?(?:greatest|least|smallest|largest|most|more|fewest)/i.test(q.text);
  }
  function assign(rows) {
    let count=0;
    for (const q of rows) {
      q.typed=!!suitable(q)&&count++%2===1;
    }
    return rows;
  }
  function mount(host,q,value,change,enter){
    const label=document.createElement('label'),input=document.createElement('input');
    label.className='as-number-response';
    label.style.cssText='display:grid;gap:8px;grid-column:1/-1;min-width:0;width:100%;font-weight:750;text-align:left;color:#133451;padding:8px 0';
    const unit=target(q)?.unit;
    const symbols={ml:'mL',l:'L',cm2:'cm²',cm3:'cm³',m2:'m²',m3:'m³','°c':'°C'};
    label.textContent='Type your answer'+(unit?' ('+(symbols[unit]||unit)+')':'');
    input.type='text';input.autocomplete='off';input.maxLength=40;input.spellcheck=false;
    input.style.cssText='box-sizing:border-box;padding:12px 14px;background:white;color:#153c48;width:100%;min-width:0;max-width:380px;border:2px solid #438375;border-radius:12px;font:inherit;font-size:18px';
    input.value=value||'';
    input.addEventListener('input',()=>change(input.value));
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&enter){e.preventDefault();enter()}});
    label.append(input);host.replaceChildren(label);return input;
  }
  globalThis.MathsResponse={parse,target,suitable,check,assign,mount};
})();
