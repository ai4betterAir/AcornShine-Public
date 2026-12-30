// Interactive models use exact counts and units. Photos supply context only.
(() => {
  'use strict';
  const ink='#123552',blue='#307aca',green='#00836a',red='#ce4249',gold='#f9bc42',pale='#e7eef6';
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(x,y,u,v,c=ink,w=3)=>`<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const poly=(p,c)=>`<polygon points="${p}" fill="${c}" stroke="${ink}" stroke-linejoin="round" stroke-width="2"/>`;
  const label=(x,y,t,size=20,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="800" text-anchor="middle">${t}</text>`;
  const turn=(x,y,r,angle)=>[x+r*Math.cos(angle*Math.PI/180),y-r*Math.sin(angle*Math.PI/180)];
  const fmt=n=>Number(n.toFixed(6)).toLocaleString('en-AU',{maximumFractionDigits:6});
  const scale=(x,y,n,filled,fill=green,width=320,h=42)=>times(n,i=>rect(x+i*width/n+1,y,width/n-2,h,i<filled?fill:'#d7e3ef',Math.min(5,60/n)));
  const model=(control,max,initial,draw,min=0)=>({control,max,initial,draw,min});
  function build(spec,key){
    const [type,...s]=spec.split(' ');
    const values=s.map(Number);
    const [a,b,c]=values;
    switch(type){
      case 'count': case 'join': case 'take':{
        const add=type==='join',take=type==='take',n=add?a+b:a;
        const total=n>10?20:10, size=total===20?30:44;
        const offset=total===20?150:92;
        return model(add?'Add counters':take?'Cross out':'Fill the frame',add?b:Math.max(1,n),type==='count'?(b||0):0,v=>{
          const active=add?a+v:take?n:v;
          let fig=times(total,i=>{
            const x=200+(i%5-2)*size*1.35,y=offset-((total/5-1)-Math.floor(i/5))*size*1.1;
            const colour=add?(i<a?(key==='citrus'?gold:red):(key==='citrus'?green:gold)):green;
            return rect(x-size*.61,y-size*.52,size*1.22,size*1.04,'#dce9f5',4)+
              (i<active?dot(x,y,size*.44,colour)+dot(x-size*.13,y-size*.15,size*.1,'#ffffff85'):'')+
              (take&&i>=n-v&&i<n?line(x-13,y+13,x+13,y-13,'#fff',8)+line(x-13,y+13,x+13,y-13,red,5):'');
          });
          return [fig,add?`${a} + ${v} = ${active}`:take?`${n} − ${v} = ${n-v}`:`${v} highlighted`];
        });
      }
      case 'groups':return model(key==='abacus'?'Rows of four lots of 25':key==='socks'?'Make pairs':'Rows',a,1,v=>{
        const d=Math.min(46,338/b,158/a);
        const rows=times(a,r=>times(b,i=>dot(200+(i-(b-1)/2)*d,95+(r-(a-1)/2)*d,d*.402,r<v?(i>=10?gold:green):'#cddceb')));
        if(key==='socks')return [rows+dot(278,95,10,gold),v+' × 2 paired · '+(15-2*v)+' unpaired'];
        if(key==='abacus')return [rows+label(330,98,'1 dot = 25',16),v*b+' × 25 = '+v*b*25];
        return [rows,`${v} × ${b} = ${v*b}`];
      },1);
      case 'share':return model('Deal one round',a/b,0,v=>{
        const w=350/b;
        return [times(b,j=>{
          const x=200+(j-(b-1)/2)*w;
          return dot(x,92,53,'#a5cfdd')+dot(x,90,46,'#fff')+
            times(v,i=>dot(x+((i%2)-.5)*32,74+Math.floor(i/2)*33,14,red))+
            label(x,172,v);
        }),`${v} in each · ${a-v*b} left to share`];
      });
      case 'chart':return model('Read a column',values.length,1,v=>{
        const d=Math.min(36,146/Math.max(...values)),w=315/values.length;
        return [line(26,166,374,166)+times(values.length,j=>{
          const x=200+(j-(values.length-1)/2)*w,n=values[j];
          return times(n,i=>rect(x-29,165-(i+1)*d,58,d-2,[blue,gold,green][j]))+label(x,157-n*d,n,18)+
            (v===j+1?poly(`${x-7},184 ${x},173 ${x+7},184`,ink):'');
        }),['Blue','Yellow','Green'][v-1]+' · '+values[v-1]];
      },1);
      case 'fraction':return model('Shade equal parts',a,0,v=>{
        const cols=a===12?6:a===8?4:a,rows=a/cols;
        return [times(rows,r=>scale(40,32+r*66,cols,v-r*cols,green,320,rows===1?110:62)),
          `${v}/${a} shaded · ${a-v}/${a} left`];
      });
      case 'product':return model('Rows to keep',4,1,v=>[
        times(4,j=>times(3,i=>rect(77+i*83,17+j*40,80,37,i===2?pale:j<v?green:'#a2dbd6'))),
        `${v}/4 of 2/3 · ${2*v}/12 dark green`]);
      case 'area':return model(key==='fields'?'Columns':'Rows',key==='fields'?a:b,1,v=>{
        const d=Math.min(30,330/a,142/b),x=(400-d*a)/2,y=(177-d*b)/2;
        return [label(200,y-6,a,16)+label(x-16,93,b,16)+times(b,j=>times(a,i=>
          rect(x+i*d,y+j*d,d-1,d-1,(key==='fields'?i:j)<v?green:'#cbdde9',1))),
          key==='fence'?`${a} by ${v} · perimeter ${2*(a+v)} m`:`${key==='fields'?b:a} × ${v} = ${v*(key==='fields'?b:a)}`];
      },1);
      case 'length': return model('Move the yellow strip',3,2,v=>[
        times(9,i=>label(38+i*40,171,i,16)+line(38+i*40,126,38+i*40,148,ink,2))+
        line(38,126,358,126)+scale(38,25,a,a,blue,a*40,37)+scale(38+v*40,75,b,b,gold,b*40,37),
        v?'Move both starts to zero':'Aligned · '+a+' and '+b+' units']);
      case 'balance':return model('Add weights',a+2,0,v=>{
        const off=(a-v)*9;
        return [poly('159,170 200,72 241,170',blue)+line(80,82+off,320,82-off,ink,7)+dot(200,82,9,gold)+
          rect(25,76+off,110,9,green)+rect(265,76-off,110,9,green)+
          label(80,67+off,key==='pear'?'Pear':'Flour',19)+times(v,i=>rect(270+i*17,55-off,15,20,gold,2))+
          label(320,125-off,v,20), v===a?'Balanced':v<a?'Left side is heavier':'Right side is heavier'];
      });
      case 'measure':return model('Fill the jug',a/c,0,v=>[
        rect(107,12,140,164,'#d6e5f3',8)+rect(112,171-154*v*c/a,130,154*v*c/a,blue,3)+
        times(a/c+1,i=>line(225,171-i*154*c/a,242,171-i*154*c/a,ink,2))+
        line(90,171-b*154/a,262,171-b*154/a,red,3)+label(309,177-b*154/a,b,18),
        fmt(v*c)+' '+(v===1 && s[3]==='halves'?'half':s[3])]);
      case 'jump':return model('Equal jumps',c,0,v=>{
        const p=i=>36+328*i/c, val=i=>a+b*i;
        const unit={piggy:'¢',tape:' cm',timer:' s','@cycling':' km','~scale':' kg','+thermometer':'°C'}[key]||'';
        const show=n=>key==='shop'||key==='trays'?'$'+(n/100).toFixed(2):fmt(n);
        return [line(36,107,364,107)+times(c+1,i=>{
          const gap=Math.ceil(c/(key==='trays'?3:6));
          return line(p(i),99,p(i),116,ink,2)+(i%gap===0||i===c?label(p(i),145,show(val(i)),16):'')+
          (i<v?`<path d="M${p(i)},99 Q${p(i+.5)},${c>10?61:17} ${p(i+1)},99" fill="none" stroke="${green}" stroke-width="3"/>`:'');
        })+dot(p(v),107,7,red)+label(200,32,show(val(v))+unit,25),
        `${v} jump${v===1?'':'s'} of ${show(b)}${unit}`];
      });
      case 'digit':{
        const digits=s[0].replace('.',''),whole=s[0].split('.')[0].length,d=Math.min(65,335/digits.length);
        return model('Choose a digit',digits.length,1,v=>{
          const power=whole-v;
          return [times(digits.length,i=>{
            const x=200+d*(i-(digits.length-1)/2)+(i>=whole?9:0);
            return rect(x-d*.46,40,d*.92,78,i===v-1?green:pale)+label(x,90,digits[i],31,i===v-1?'white':ink)+
              (i===whole?dot(x-d*.5-4,113,4,ink):'');
          })+label(200,159,`${digits[v-1]} × ${fmt(10**power)}`,22),
          'Value · '+fmt(Number(digits[v-1])*10**power)];
        },1);
      }
      case 'column':{
        const places=Math.max(...[s[0],s[2]].map(t=>(t.split('.')[1]||'').length)),unit=10**places;
        const result=Math.round(a*unit)+(s[1]==='+'?1:-1)*Math.round(c*unit);
        const strings=[s[0],s[2],(result/unit).toFixed(places)];
        const width=Math.max(...strings.map(t=>t.length)),count=width-(places?1:0);
        const parts=['thousandths','hundredths','tenths','ones','tens','hundreds','thousands','ten thousands'];
        return model('Work from the right',count,1,v=>{
          const x=i=>200+42*(i-(width-1)/2),active=width-v-(places&&v>places?1:0);
          const fig=rect(x(active)-19,6,38,174,'#ffe8ae')+label(x(0)-39,97,s[1]==='-'?'−':'+',29)+
            line(x(0)-56,119,x(width-1)+24,119)+strings.map((t,r)=>times(width,i=>{
              const ch=t.padStart(width)[i];
              return label(x(i),[45,96,162][r],r===2&&i<active&&ch!=='.'?'·':ch,33,i===active?green:ink);
            })).join('');
          // A carry or exchange into this column depends on all places to its right.
          const left=Math.round(a*unit),right=Math.round(c*unit),base=10**(v-1);
          const xDigit=Math.floor(left/base)%10,yDigit=Math.floor(right/base)%10;
          let working;
          if(s[1]==='+'){
            const carry=Number(left%base+right%base>=base);
            working=xDigit+' + '+yDigit+(carry?' + 1':'')+' = '+(xDigit+yDigit+carry);
          }else{
            const available=xDigit-Number(left%base<right%base);
            const regrouped=available+(available<yDigit?10:0);
            working=regrouped+' − '+yDigit+' = '+(regrouped-yDigit);
          }
          return [fig,parts[2+v-places]+' · '+working];
        },1);
      }
      case 'round':{
        const low=Math.floor(a/b+1e-8)*b;
        return model('Locate the number',2,1,v=>[
          line(48,101,352,101)+times(3,i=>line(48+i*152,86,48+i*152,118)+label(48+152*i,142,fmt(low+b*i/2),16))+
          dot(48+304*(a-low)/b,101,7,red)+label(200,33,fmt(a),24)+dot(48+v*152,75,8,green),
          ['Lower · ','Midpoint · ','Upper · '][v]+fmt(low+v*b/2)]);
      }
      case 'compare':return model('Hundredths',100,b,v=>[
        times(2,j=>times(100,i=>rect(42+j*184+i%10*14,18+Math.floor(i/10)*14,13,13,i<(j?v:a)?j?blue:green:'#d5e2ed',2)))+
          label(112,181,(a/100).toFixed(2),19)+label(296,181,(v/100).toFixed(2),19),
          fmt(Math.abs(a-v))+' hundredths apart']);
      case 'machine':return model('Change the input',c,0,v=>{
        const caption={house:'model cm → real cm','+tower':'steps → blocks','@conference':'tables → seats',boats:'groups → boats',cargo:'containers → boxes'}[key]||'input → output';
        return [label(200,30,caption,16)+line(56,96,344,96)+rect(13,60,75,70,pale)+label(50,105,v,24)+
          rect(106,60,173,70,green,14)+label(192,104,'× '+a+(b?' then + '+b:''),20,'white')+
          rect(296,60,94,70,'#ffe5a2')+label(343,104,fmt(v*a+b),21),
          fmt(v)+' × '+a+(b?' + '+b:'')+' = '+fmt(v*a+b)];
      });
      case 'clock':return model('Move '+c+' min',(b-a)/c,0,v=>{
        const t=a+v*c;
        return [dot(200,95,92,ink)+dot(200,95,87,'white')+
          times(12,i=>label(...turn(200,101,73,90-i*30),i||12,16))+
          line(200,95,...turn(200,95,43,90-t/2),ink,7)+line(200,95,...turn(200,95,62,90-t*6),red,4)+dot(200,95,6,green),
          `${Math.floor(t/60)%12||12}:${String(t%60).padStart(2,'0')} · ${v*c} minutes later`];
      });
      case 'angle':return model('Turn '+a+'°',b/a,0,v=>{
        const t=v*a,x=200,y=b===180?164:95,r=b===180?131:80;
        return [times(b/5+1,i=>line(...turn(x,y,r-4,i*5),...turn(x,y,r+(i%6?1:6),i*5),ink,1))+
          line(x,y,x+r,y,ink,4)+line(x,y,...turn(x,y,r,t),red,5)+dot(x,y,5,ink)+
          (t===90?line(x,y-20,x+20,y-20,green)+line(x+20,y-20,x+20,y,green):'')+
          (b===180?times(7,i=>label(...turn(x,y+5,109,i*30),i*30,13)):'')+
          label(b===180?34:52,62,t+'°',20),['Start','Quarter turn','Half turn','Three quarters','Full turn'][t/90]||t+' degrees'];
      });
      case 'shape':{
        const solid={
          circle:dot(200,92,72,green),square:rect(131,23,138,138,blue,0),
          triangle:poly('200,21 107,165 293,165',gold),rectangle:rect(86,39,228,112,green,0),
          cube:poly('132,55 231,55 231,155 132,155',red)+poly('132,55 178,24 277,24 231,55','#fa9393')+poly('231,55 277,24 277,124 231,155','#942936'),
          cylinder:rect(133,41,134,104,green,0)+`<ellipse cx="200" cy="145" rx="67" ry="25" fill="${green}"/><ellipse cx="200" cy="41" rx="67" ry="25" fill="#70dac6"/>`,
          sphere:dot(200,92,74,'#8f2631')+dot(194,86,68,red)+dot(172,56,19,'#ffb5ae')
        };
        return model('Switch shape',1,0,v=>[solid[s[v]],s[v]]);
      }
      case 'pieces':return model('Join the halves',5,0,v=>{
        const d=(5-v)*12;
        return [poly(`${130-d},25 ${270-d},25 ${130-d},165`,blue)+poly(`${270+d},25 ${270+d},165 ${130+d},165`,gold),v===5?'One square':'Two triangles'];
      });
      case 'position':return model('Move the dot',2,0,v=>[rect(115,55,170,81,blue)+rect(121,61,158,69,'white')+dot(200,28+v*67,17,red),['Above','Inside','Below'][v]]);
      case 'pattern':return model('Extend the pattern',b,b-1,v=>{
        const arrange={R:red,Y:gold,B:blue},d=350/b;
        return [times(b,i=>{
          const x=200+(i-(b-1)/2)*d,t=s[0][i%s[0].length];
          if(i>=v)return label(x,103,'?',28);
          if(t==='C')return rect(x-25,67,50,50,red,1)+poly(`${x-25},67 ${x-12},56 ${x+38},56 ${x+25},67`,'#ff9999')+poly(`${x+25},67 ${x+38},56 ${x+38},106 ${x+25},117`,'#8b2630');
          if(t==='S')return rect(x-23,70,46,48,blue)+`<ellipse cx="${x}" cy="70" rx="23" ry="9" fill="#9bc9ef"/><ellipse cx="${x}" cy="118" rx="23" ry="9" fill="${blue}"/>`;
          return dot(x,93,23,arrange[t])+dot(x-7,84,6,'#ffffffbb')+label(x,147,t,15);
        }),v+' in the row'];
      },1);
      case 'factor':return model('Rows to try',8,1,v=>{
        const n=Math.floor(a/v),d=Math.min(30,342/n,138/v);
        return [times(v*n,i=>rect(200+(i%n-n/2)*d,78+(Math.floor(i/n)-v/2)*d,d-2,d-2,green,3))+
          times(a%v,i=>rect(200+(i-a%v/2)*24,155,21,21,gold)),
          `${v} × ${n} · ${a%v} left over`];
      },1);
      case 'common':return model('Group size',24,1,v=>{
        const row=(n,y)=>label(25,y+14,n,15)+times(n,i=>rect(50+i*9,y,8,27,Math.floor(i/v)%2?gold:blue,1));
        return [row(a,30)+row(b,109)+label(200,86,`${a%v} left`,16)+label(200,168,`${b%v} left`,16),
          'Groups of '+v+(a%v||b%v?' · remainder':' · divides both')];
      },1);
      case 'multiple':return model('Mark multiples',48,6,v=>[
        times(48,i=>{
          const x=24+i%12*32,y=29+Math.floor(i/12)*43,n=i+1;
          return label(x,y,n,17,n<=v?ink:'#8b9caf')+(n<=v&&n%a===0?dot(x-5,y+9,4,blue):'')+
            (n<=v&&n%b===0?dot(x+5,y+9,4,red):'');
        }),`Up to ${v} · blue 6s, red 8s`]);
      case 'parts':return model('Set aside two at a time',8,0,n=>{
        const v=2*n;
        const d=320/a;
        return [rect(40,25,320,32,green)+label(200,48,a,19,'white')+
          rect(40,83,(a-v)*d/2,41,blue)+rect(40+(a-v)*d/2,83,(a-v)*d/2,41,green)+
          rect(40+(a-v)*d,83,v*d,41,gold)+label(40+(a-v)*d/4,110,(a-v)/2,17,'white')+
          label(40+3*(a-v)*d/4,110,(a-v)/2,17,'white')+label(337,157,'Extra '+v,16),
          'Baskets · '+(a-v)/2+' and '+(a+v)/2];
      });
      case 'ratio':return model('Blue parts',a+b,a,v=>[scale(40,55,a+b,v,blue,320,74)+
        times(a+b-v,i=>rect(41+(v+i)*64,55,62,74,gold))+label(200,161,`${v} to ${a+b-v}`,20),
        `${v*c} mL blue · ${(a+b-v)*c} mL yellow`]);
      case 'fib':{
        const seq=[1,1,2,3,5,8,13,21];
        return model('Extend the sequence',8,3,v=>[
          times(8,i=>rect(9+i*48,67,44,51,i<v-3?pale:i<v-1?gold:i<v?green:pale)+
            label(31+i*48,99,i<v?seq[i]:'?',19,i===v-1?'white':ink)),`${seq[v-3]} + ${seq[v-2]} = ${seq[v-1]}`],3);
      }
      case 'mirror':return model('Height above the line',5,2,v=>{
        const t=15*v;
        return [line(34,94,366,94,blue,3)+poly(`98,92 200,${94-t} 303,92`,green)+
          poly(`98,96 200,${94+t} 303,96`,'#96d6de')+line(200,94-t,200,94+t,red,2)+
          dot(200,94-t,5,red)+dot(200,94+t,5,red)+label(54,77,v,16)+label(54,125,v,16),
          `${v} units above and below`];
      },1);
      case 'net':return model('Add faces',s[0]==='cube'?6:5,1,v=>{
        const shapes=s[0]==='cube'?[[1,1],[0,1],[2,1],[3,1],[1,0],[1,2]].map(([x,y])=>
          rect(85+x*58,9+y*58,56,56,blue,1)):[
          rect(170,65,60,60,blue,0),...['170,65 200,6 230,65','230,65 290,95 230,125','170,125 200,184 230,125','170,65 110,95 170,125'].map(p=>poly(p,gold))];
        return [shapes.slice(0,v).join(''),v+(v===1?' face':' faces')];
      },1);
      case 'triangle':return model('Bring corners together',1,0,v=>[
        v?poly('75,123 200,123 123,46',blue)+poly('200,123 123,46 277,46',gold)+poly('200,123 277,46 325,123',green)+
          line(48,123,352,123)+label(200,156,'45° + 90° + 45°',19):
          poly('60,160 200,20 340,160','#d7efee')+label(119,148,'45°')+label(281,148,'45°')+label(200,76,'90°'),
        v?'A straight angle':'Three corners']);
      case 'line':return model('Days shown',values.length,1,v=>{
        const point=i=>[50+i*49,155-14*values[i]];
        return [line(34,155,363,155)+line(34,12,34,155)+times(values.length,i=>label(50+i*49,179,['M','Tu','W','Th','F','Sa','Su'][i],16))+
          times(v,i=>(i?line(...point(i-1),...point(i),green):'')+dot(...point(i),5,blue)+label(point(i)[0],point(i)[1]-10,values[i],15)),
          'Day '+v+' · '+values[v-1]+' sales'];
      },1);
      case 'survey':return model('Change the sample',1,0,v=>[
        times(20,i=>dot(65+i%10*30,72+42*Math.floor(i/10),13,i<(v?11:18)?green:'#afc4de')),
        (v?'Mixed group · 11':'Team · 18')+' of 20 support']);
      case 'chance':{
        const spin=key==='spin'||key==='spinner';
        const results=[];
        return model(spin?'Spin':'Draw',30,0,v=>{
          if(!v)results.length=0;
          while(results.length<v)results.push(Math.random()<a/(a+b));
          const r=results.slice(0,v).filter(Boolean).length;
          return [(spin?dot(92,94,66,blue)+'<path d="M92 28 A66 66 0 0 1 92 160Z" fill="'+red+'"/>'+
            line(92,94,v?(results[v-1]?136:48):92,v?73:42,ink,6)+dot(92,94,7,ink):
            times(a+b,i=>dot(53+i%3*37,66+Math.floor(i/3)*41,16,i<a?red:blue)))+
            label(280,36,'Results',18)+times(30,i=>dot(203+i%10*17,66+Math.floor(i/10)*23,7,i<v?results[i]?red:blue:'#d5e0ed'))+
            label(280,150,`Red ${r} · Blue ${v-r}`,16),
            `${v} trial${v===1?'':'s'}`];
        });
      }
      default:throw Error('Unknown model '+type);
    }
  }

  function entry(year,index,picture){
    const all=window.MathsInvestigations;
    if(!picture)return all[year][index];
    if(picture>21)return all.pictures[picture];
    const n=picture===11?0:picture>11?picture-1:picture;
    const word=n===1?'counter':'counters';
    return ['basket','A basket of red apples',`Can you show ${n} ${word} in the frame? Which number is that?`,
      n?'count 20':'count 20 1',String(n),String(n===20?19:n+1),
      n?'Start with an empty frame. Each space can hold one counter.':'Look for a frame with no counters.',
      n>10?'Make ten first. Add '+(n-10)+' more.':n?'Tap plus and count each new dot. Stop at '+n+'.':'Take away any dots until the frame is empty.',
      n===0?'Zero means none.':n>10?'Ten and '+(n-10)+' make '+n+'.':'Count each dot once. The last number is '+n+'.'];
  }
  function node(parent,tag,cls,text){
    const el=document.createElement(tag);
    el.className=cls;
    if(text!=null)el.textContent=text;
    parent.append(el);
    return el;
  }
  function button(parent,cls,text,fn){
    const b=node(parent,'button',cls,text);
    b.type='button';b.onclick=fn;
    return b;
  }
  // Model positions for the three explanations. Leave experimental results
  // under the pupil's control, especially for random trials.
  function walkthrough(key,spec,picture,max){
    const [type,,quantity]=spec.split(' ');
    if(picture && picture<=21){
      const target=picture===11?0:picture>11?picture-1:picture;
      return [0,Math.min(10,target),target];
    }
    if(type==='take')return [0,+quantity,+quantity];
    if(type==='join')return [0,spec==='join 9 6'?1:max,max];
    if(type==='share')return [0,1,max];
    if(type==='pattern')return [max-1,max-1,max];
    if(type==='column')return ({glacier:[2,3,5],'~tanks':[1,3,5],gold:[1,3,5],calipers:[1,2,4],'@coins':[1,2,4]})[key]||[Math.max(1,max-2),max-1,max];
    if(picture)return ({
      22:[0,3,4],23:[3,2,2],24:[3,4,4],25:[0,1,2],26:[1,2,2],27:[3,2,2],28:[1,2,2],
      35:[1,1,0],36:[0,0,1],37:[0,0,0],38:[0,0,0],39:[0,1,1],43:[2,0,0],
      44:[1,2,3],45:[0,0,3],46:[0,1,2],47:[0,0,0],48:[4,4,4],49:[0,1,1],50:[1,2,1]
    })[picture];
    return ({
      basket:[0,10,20],height:[1,2,3],pear:[0,2,3],sticks:[1,10,12],eggs:[1,2,2],
      pencils:[2,0,0],piggy:[1,5,10],'@clock':[0,6,6],frame:[1,2,3],cakes:[1,2,3],
      halves:[2,1,2],jugs:[0,5,10],station:[0,2,4],glass:[0,0,1],stones:[2,4,5],
      socks:[1,7,7],seedlings:[1,5,6],waffle:[0,1,2],melon:[0,3,3],calendar:[1,2,3],
      shop:[0,1,3],maze:[1,2,4],puzzle:[7,7,7],city:[5,2,2],seats:[1,8,8],cups:[1,3,6],
      tart:[0,4,4],tape:[0,5,7],crossing:[0,6,6],stadium:[0,1,2],bales:[1,20,24],
      parcels:[7,7,8],bricks:[1,3,4],pizza:[0,2,6],dew:[56,56,56],fence:[5,5,5],
      stairs:[24,6,6],hourglass:[3,15,17],orchard:[4,4,4],peak:[2,3,4],abacus:[1,2,4],
      gears:[7,7,7],bread:[0,3,5],pipette:[0,1,2],trays:[1,6,6],timer:[0,1,3],
      compass:[0,6,6],box:[1,4,6],stall:[1,4,7],lock:[15,15,15],orbit:[0,1,2],
      panels:[1,3,6],boats:[30,29,29],honeycomb:[18,18,24],cake:[0,7,7],sale:[0,1,1],
      mix:[2,2,2],shell:[3,6,7],pool:[1,10,12],angles:[0,1,1],fields:[24,12,6],
      roads:[7,2,2],cargo:[30,6,36],'@conference':[40,40,39],chain:[1,6,12],pie:[4,3,3],
      '~scale':[1,16,18],'@jar':[3,1,5],'@cycling':[3,1,2],'+tower':[0,1,2],
      '+thermometer':[6,10,10],'+dam':[4,4,10],'@pyramids':[1,3,5],'@ballot':[0,1,1],house:[1,8,8]
    })[key];
  }
  function show(parent,year,index,title,learn,picture=0,nextLabel='Worked examples →',examples=[]){
    const [key,alt,question,spec,answer,other,...steps]=entry(year,index,picture);
    const box=node(parent,'section','mi-card');
    box.dataset.fractionDisplay='off';
    box.setAttribute('aria-label','Explore '+title);
    const head=node(box,'div','mi-head');
    node(head,'div','mi-kicker',(year==='K'?'Kindergarten':'Year '+year)+' Maths · Explore');
    node(head,'div','mi-heading',title).setAttribute('role','heading');
    head.lastChild.setAttribute('aria-level','1');
    if(!parent.classList.contains('mi-workshop')){
      const slot=node(box,'div','mi-skills');
      const row=picture?null:[...window.mathsPath(year),...window.extraMaths(year)][index];
      import('./maths-skills.js?v=lab1')
        .then(m=>m.mountYear(slot,year,row,picture,examples))
        .catch(error=>console.error('Maths Explore models',error));
    }
    const layout=node(box,'div','mi-layout');
    const scene=node(layout,'div','mi-scene');
    const image=node(scene,'img','mi-photo');
    const folder={'@':'knowledge-home','~':'science-k6','+':'science-y4'}[key[0]];
    image.src='assets/'+(folder?folder+'/'+key.slice(1):'maths-gallery/'+key)+'.webp';
    image.alt=alt;image.width=374;image.height=246;
    node(scene,'div','mi-kicker','Think first');
    node(scene,'div','mi-question',question);
    const lab=node(layout,'div','mi-lab');
    const {control,min,max,initial,draw}=build(spec,key);
    node(lab,'div','mi-caption',control);
    const art=node(lab,'div','mi-art');
    const value=node(lab,'div','mi-reading');
    value.setAttribute('aria-live','polite');
    const tools=node(lab,'div','mi-controls');
    let pos=initial;
    const trial=spec.startsWith('chance ');
    const back=button(tools,'mi-less','−',()=>update(pos-1));
    back.setAttribute('aria-label',trial?'Previous trial':'Decrease');
    const range=node(tools,'input','mi-range');
    range.type='range';range.min=min;range.max=max;range.step=1;
    range.setAttribute('aria-label',control);
    range.oninput=()=>update(Number(range.value));
    const next=button(tools,'mi-more',trial?control:'+',()=>update(pos+1));
    next.setAttribute('aria-label',trial?control:'Increase');
    const reset=button(tools,'mi-reset','↺',()=>update(initial));
    reset.setAttribute('aria-label','Reset figure');
    function update(n){
      pos=Math.max(min,Math.min(max,n));
      const [svg,text]=draw(pos);
      art.innerHTML=`<svg viewBox="0 0 400 190" role="img" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
      art.firstChild.setAttribute('aria-label',control+'. '+text);
      value.textContent=text;
      range.value=pos;
      range.setAttribute('aria-valuetext',text);
      back.disabled=pos===min;next.disabled=pos===max;
    }
    update(initial);
    const answers=node(box,'div','mi-options');
    answers.setAttribute('role','group');answers.setAttribute('aria-label',question);
    const feedback=node(box,'div','mi-feedback');
    feedback.setAttribute('role','status');
    const reason=node(box,'div','mi-reason');
    reason.hidden=true;
    const stepsBar=node(reason,'div','mi-steps');
    const explanation=node(reason,'div','mi-explanation');
    explanation.setAttribute('aria-live','polite');
    const actions=node(box,'div','mi-actions');
    const positions=walkthrough(key,spec,picture,max);
    let current=0;
    const detail=button(actions,'mi-detail','See the 3 steps',()=>step(reason.hidden?1:current===3?0:current+1));
    detail.setAttribute('aria-expanded','false');
    button(actions,'mi-go',nextLabel,learn);
    function step(n){
      if(n && positions)update(positions[n-1]);
      current=n;
      reason.hidden=!n;
      detail.setAttribute('aria-expanded',String(!!n));
      detail.textContent=n===0?'See the 3 steps':n===3?'Hide steps':'Next step →';
      [...stepsBar.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i+1===n)));
      explanation.textContent=steps[n-1]||'';
    }
    steps.forEach((_,i)=>button(stepsBar,'','Step '+(i+1),()=>step(i+1)));
    for(const choice of Math.random()<.5?[answer,other]:[other,answer]){
      const el=button(answers,'',choice,()=>{
        const ok=answer===choice;
        for(const option of answers.children){
          option.setAttribute('aria-pressed',String(option===el));
          option.className=option===el?(ok?'mi-yes':'mi-retry'):'';
        }
        feedback.textContent=ok?'Correct! '+steps[2]:'Try again. '+steps[0];
        feedback.classList.toggle('mi-correct',ok);
      });
      el.setAttribute('aria-pressed','false');
    }
    return box;
  }
  function locate(year,i,op){
    const topics=[...window.mathsPath(year),...window.extraMaths(year)];
    const index=topics.findIndex(t=>t.i===i&&t.op===(op||''));
    return index>=0?index:topics.findIndex(t=>t.i===i);
  }
  window.MathsInvestigate={show,locate};
})();

