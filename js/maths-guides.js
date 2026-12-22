window.MathsGuide=true;window.checkMathsEntry=(input,target)=>{
  const parse=raw=>{
    const s=String(raw??'').trim().replaceAll('−','-').replace(/\s*\/\s*/g,'/');
    if(s.length>32)return;
    const fraction=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
    if(fraction){
      const [,whole='0',num,den]=fraction;
      if(BigInt(den)>0n)return [BigInt(whole)*BigInt(den)+BigInt(num),BigInt(den)];
    }
    if(!/^-?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(s))return;
    const [a,b='']=s.replaceAll(',','').split('.');
    return [BigInt(a+b),10n**BigInt(b.length)];
  };
  const a=parse(input),b=parse(target);
  return !!a&&!!b&&a[0]*b[1]===a[1]*b[0];
};

