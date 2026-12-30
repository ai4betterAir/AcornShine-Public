// Each model builds its illustration, example and explanation from the same input.
// The controls can be used without a network request or a saved student attempt.
export const models=Object.create(null);
function model(id,title,rule,control,min,max,start,draw){
  if(models[id])throw Error('Duplicate model '+id);
  models[id]={title,rule,control,min,max,start,draw};
}
const blue='#2568aa',green='#007760',amber='#f5ba45',ink='#12344e',mist='#d8e5ee',red='#ad3d30';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,c=mist,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const dot=(x,y,r,c=blue)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path=(d,c=ink,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(x,y,u,v,c,w)=>path(`M${x},${y}L${u},${v}`,c,w);
const label=(x,y,s,z=18,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" font-weight="800" text-anchor="middle">${s}</text>`;
const fmt=n=>Number(n.toFixed(4)).toLocaleString('en-AU',{maximumFractionDigits:4});
const cash=n=>'$'+(n/100).toFixed(2);
const polar=(r,a,x=180,y=95)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)];
const points=(n,r=74)=>Array.from({length:n},(_,i)=>polar(r,90+i*360/n));
const poly=n=>path('M'+points(n).join('L')+'Z',blue,3,'#cceafc')+points(n).map(p=>dot(...p,5,green)).join('');
function counters(n,a=n,c=green){
 const cols=n<=10?5:10,d=cols===5?49:31;
 return seq(n,i=>dot(180+(i%cols-(cols-1)/2)*d,94+(Math.floor(i/cols)-(Math.ceil(n/cols)-1)/2)*d,d*.38,i<a?c:amber));
}
const array=(rows,cols,highlight=rows)=>{
 const d=Math.min(42,320/cols,165/rows);
 return seq(rows,j=>seq(cols,i=>box(180+(i-cols/2)*d+1,95+(j-rows/2)*d+1,d-2,d-2,j<highlight?green:amber,2)));
};
const tape=(n,k,y=74,other=0)=>seq(n,i=>box(18+i*324/n,y,324/n-2,39,i<k?green:i<k+other?amber:mist,3));
const bars=(a,names,base=Math.max(...a))=>seq(a.length,i=>{
 const h=116*a[i]/base,w=310/a.length,x=25+(i+.5)*w;
 return box(x-w*.35,145-h,w*.7,h,[green,blue,'#ae590e'][i%3])+label(x,137-h,fmt(a[i]),16)+label(x,168,names[i],15);
})+line(22,146,338,146);
function axis(lo,step,n,mark,other=-1){
 const pos=i=>26+308*i/n;
 return line(26,100,334,100)+seq(n+1,i=>line(pos(i),91,pos(i),109)+
  ((n<7||i%2===0)?label(pos(i),134,fmt(lo+i*step),14):''))+
  dot(pos(mark),100,7,green)+label(pos(mark),66,fmt(lo+mark*step),16,green)+
  (other>=0?dot(pos(other),100,6,red):'');
}
const chain=(...items)=>seq(items.length,i=>{
 const w=342/items.length,x=9+w*i;
 return box(x+3,64,w-12,56,i%2?'#ffe2a8':'#cfede5')+label(x+w/2-3,99,items[i],Math.min(20,(w-16)/(String(items[i]).length*.67)))+(i?label(x-3,100,'›',23):'')
});
const bands=(v,names)=>seq(v.length,i=>{
 const h=162/v.length,y=13+i*h;
 return label(55,y+h*.6,names[i],15)+box(109,y+4,226*v[i]/Math.max(...v),h-9,i%2?blue:green);
});
function clock(minutes){
 return dot(180,95,91,ink)+dot(180,95,88,'white')+
  seq(12,i=>label(...polar(73,90-i*30,180,100),i||12,15))+
  line(180,95,...polar(42,90-minutes/2),ink,6)+line(180,95,...polar(63,90-minutes*6),green,4)+dot(180,95,5);
}
const time=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');

// Early number and measurement.
model('count','Counting & zero','Touch each dot once. The last number you say tells how many. An empty frame shows zero.','Dots',0,20,7,n=>[
 'How many spaces are filled?',tape(10,Math.min(n,10),44)+tape(10,n-10,102),
 n<10?'Start at the left and count the green spaces.':'The top row holds ten. Count the extra spaces below.',
 n<10?`There are ${n} green spaces.`:`10 + ${n-10} = ${n}.`]);
model('before','Before & after','Move left to count back one. Move right to count on one.','Starting number',1,9,5,n=>[
 `What comes just before and just after ${n}?`,axis(0,1,10,n),
 `One less is ${n} − 1 = ${n-1}.`,`One more is ${n} + 1 = ${n+1}.`]);
model('compareSmall','More, fewer or equal','Pair one dot from each row. Look for dots with no partner.','Blue dots',1,9,6,n=>[
 'Which row has more dots?',seq(n,i=>dot(48+32*i,65,13))+seq(5,i=>dot(48+32*i,122,13,green)),
 `There are ${n} blue dots and 5 green dots.`,n===5?'All five pairs match. The rows are equal.':`There are ${Math.abs(n-5)} more ${n>5?'blue':'green'} dots.`]);
model('join','Join two groups','Count the first group. Count on once for each new dot.','Yellow dots',1,6,3,n=>[
 `Four green dots and ${n} yellow dots. How many in all?`,counters(4+n,4),
 `Start at 4. Count on ${n}.`,`4 + ${n} = ${4+n}.`]);
model('ten','Make ten','Find a missing part by looking at the empty spaces in a group of ten.','Filled spaces',0,10,7,n=>[
 'How many more to fill this frame?',tape(10,n),`There are 10 places and ${n} are filled.`,`10 − ${n} = ${10-n}. Check ${n} + ${10-n} = 10.`]);
model('take','Take away','Begin with the whole set. Cross out only the ones you take away.','Take away',0,9,4,n=>[
 `Nine dots. Take away ${n}. How many are left?`,counters(9,9-n)+seq(n,i=>{let x=180+((8-i)%5-2)*49,y=94+(Math.floor((8-i)/5)-.5)*49;return line(x-14,y+14,x+14,y-14,red,5)}),
 `Cross out ${n} of the 9 dots.`,`9 − ${n} = ${9-n}. Add back ${n} to check.`]);
model('double','Doubles & near doubles','Double means two equal groups. A near double has one extra or one fewer.','First group',1,9,6,n=>[
 `How much is ${n} + ${n+1}?`,seq(n,i=>dot(40+31*i,60,12)+dot(40+31*i,120,12))+dot(40+31*n,120,12,amber),
 `Double ${n} to get ${2*n}.`,`Add one more. ${2*n} + 1 = ${2*n+1}.`]);
model('rows','Equal groups','Count the rows and the number in each row. Equal rows let you skip count.','Rows',1,5,3,n=>[
 `How many squares are in ${n} rows of 4?`,array(n,4),Array.from({length:n},(_,i)=>(i+1)*4).join(', ')+' — count in fours.',`${n} × 4 = ${n*4}. Turning the array gives 4 × ${n}.`]);
model('share','Share fairly','Give each group one at a time. Stop when all groups have the same share and nothing is left.','Counters per group',1,6,3,n=>[
 `Share ${3*n} counters equally between 3 trays.`,seq(3,i=>box(18+i*110,25,102,140,'#dbece6')+seq(n,j=>dot(48+i*110+40*(j%2),54+40*Math.floor(j/2),15))),
 `One round uses 3 counters. Make ${n} rounds.`,`${3*n} ÷ 3 = ${n} in each tray.`]);
model('half','Halves','Two equal parts make a whole. Each part is one half.','Total pairs',1,8,5,n=>[
 `What is half of ${2*n}?`,array(2,n,1),`Split ${2*n} into two equal rows.`,`Each has ${n}. Check ${n} + ${n} = ${n*2}.`]);
model('pattern','Repeating patterns','Find the shortest block that repeats. Start the block again when it ends.','Place',1,9,7,n=>[
 `Which colour belongs in place ${n}?`,seq(9,i=>dot(36+i*36,82,15,[green,green,amber][i%3])+label(36+i*36,123,i+1,14))+line(36+(n-1)*36,40,36+(n-1)*36,57,red,5),
 'The block is green, green, yellow.',`The marked place is ${n%3?'green':'yellow'}. Every third dot is yellow.`]);
model('sort','Sort by a rule','Pick one feature, such as shape. Ignore colour when sorting by shape.','Squares',1,7,4,n=>[
 'How many shapes have straight sides?',seq(8,i=>{let x=42+i%4*90,y=54+Math.floor(i/4)*78,c=i%2?blue:amber;return i<n?box(x-23,y-23,46,46,c,0):dot(x,y,23,c)}),
 'Squares have straight sides. Circles have a curved edge.',`Count both colours of squares. There are ${n}.`]);
model('position','Where is it?','Use the box as the object you compare the dot with.','Move the dot',0,4,2,n=>[
 'Where is the gold dot?',box(116,47,128,96,blue)+dot(...[[62,95],[180,22],[180,95],[180,168],[298,95]][n],16,amber),
 'Look at the blue box first.',`The dot is ${['to the left of','above','inside','below','to the right of'][n]} the box.`]);
model('length','Length in blocks','Use the same size blocks, with no gaps. Line up the starting ends.','Blocks',1,10,6,n=>[
 'How many blocks long is the strip?',box(20,36,32*n,36,amber)+seq(10,i=>box(20+32*i,89,30,32,i<n?green:mist)+label(35+32*i,145,i+1,15)),
 'Count only blocks under the strip.',`The strip is ${n} block${n===1?'':'s'} long.`]);
model('heavy','Which is heavier?','On a balance the heavier side goes down. Equal masses keep it level.','Blocks on left',1,5,2,n=>{
 const d=12*(n-3);
 return ['Which side is heavier?',path('M140 165L180 112L220 165Z',ink,2,mist)+line(55,112+d,305,112-d,ink,6)+
  line(5,110+d,105,110+d,ink,5)+line(255,110-d,355,110-d,ink,5)+
  seq(n,i=>box(56-10*n+i*20,86+d,18,22,green))+seq(3,i=>box(276+i*20,86-d,18,22,blue)),
  `The same kind of block is used on both sides. Compare ${n} with 3.`,n===3?'The masses are equal.':`The ${n>3?'left':'right'} side goes down.`]
});
model('cups','Full, half or empty','Capacity is how much a container holds when full. Use equal scoops.','Scoops',0,4,2,n=>[
 'How full is the jug?',box(121,158-32*n,118,32*n,blue,0)+path('M120 26V160H240V26')+seq(5,i=>line(120,158-32*i,137,158-32*i)),
 'Four equal scoops fill it.',`${n} out of 4 scoops. The jug is ${['empty','a quarter full','half full','three quarters full','full'][n]}.`]);
model('hour','Read the clock','The short hand tells the hour. When the long hand points to 12, say “o’clock”.','Hour',1,12,7,n=>[
 'What time is it?',clock(n*60),'The long hand points to 12.',`The short hand points to ${n}. It is ${n} o’clock.`]);
model('votes','Picture graphs','Each dot stands for one vote. Read all rows using the same key.','Blue votes',1,8,6,n=>[
 'How many votes are there altogether?',seq(n,i=>dot(48+i*36,58,14))+seq(4,i=>dot(48+i*36,117,14,green)),
 `Blue has ${n} and green has 4.`,`Together there are ${n} + 4 = ${n+4} votes.`]);

// Place value, operations and algebra.
const columns=(digits,names)=>seq(digits.length,i=>{
 const w=340/digits.length,x=10+i*w;
 return box(x,45,w-4,96,i%2?'#dff2f0':'#e3eefd')+label(x+w/2-2,77,names[i],14)+label(x+w/2-2,119,digits[i],27);
});
model('tens','Tens & ones','Bundle ten ones into one ten. Count tens first, then any loose ones.','Tens',1,11,5,n=>[
 `What number has ${n} tens and 6 ones?`,seq(n,j=>seq(10,i=>box(17+j*24,16+i*16,19,14,green,2)))+seq(6,i=>box(294+i%2*23,69+Math.floor(i/2)*21,18,18,amber)),
 `${n} tens make ${10*n}.`,`Add the six ones. ${n*10} + 6 = ${10*n+6}.`]);
model('place','Place value','Each place to the left is worth ten times as much. A zero holds an empty place.','Hundreds',1,9,4,n=>[
 `How much is the hundreds digit worth in ${n}07?`,columns([n,0,7],['Hundreds','Tens','Ones']),`${n} hundreds means ${n} × 100 = ${n*100}.`,`There are no tens. ${n*100} + 7 = ${n*100+7}.`]);
model('digits','Compare & swap digits','Compare from the greatest place. The first different digit decides which number is larger.','Thousands digit',1,9,6,n=>[
 `Swap thousands and hundreds in ${fmt(20308+n*1000)}. What changes?`,columns([2,n,3,0,8],['10,000','1,000','100','10','1']),
 `The new number is ${fmt(23008+n*100)}. The ten-thousands digits still match.`,
 n===3?'Both digits are 3, so nothing changes.':`The new number is ${fmt(Math.abs(n-3)*900)} ${n<3?'larger':'smaller'}. Each digit step changes the value by 1,000 − 100.`]);
model('round','Round & find limits','Find the two nearest multiples. At halfway or beyond, round to the higher one.','Ones',0,9,6,n=>[
 `Round ${340+n} to the nearest ten.`,axis(340,1,10,n),'The ends are 340 and 350. Halfway is 345.',
 `${340+n} rounds to ${n<5?340:350}. Whole numbers from 345 to 354 round to 350.`]);
model('estimate','Estimate & check','Round both terms first. Compare each estimate with its original to see which way the total moves.','First number',44,59,48,n=>[
 `Estimate ${n} + 32 to the nearest ten for each term.`,chain(n,Math.round(n/10)*10,'+ 30',Math.round(n/10)*10+30),
 `Use ${Math.round(n/10)*10} and 30. Their sum is ${Math.round(n/10)*10+30}.`,`The exact sum is ${n+32}. The estimate differs by ${Math.abs(n+2-Math.round(n/10)*10)}.`]);
model('odd','Odd & even','An even number can be put in pairs. An odd number leaves one spare.','Objects',2,19,11,n=>[
 `Is ${n} odd or even?`,seq(n,i=>dot(36+Math.floor(i/2)*32,70+i%2*48,13,i%2===0&&i+1===n?amber:green)),
 `Make ${Math.floor(n/2)} complete pairs.`,n%2?'One is left over. This number is odd.':'There are no extras. This number is even.']);
model('bridge','Bridge through ten','Break the second number into a part that fills the ten and a part to add afterwards.','Amount added',3,10,6,n=>[
 `What is 7 + ${n}?`,tape(10,7,42,3)+tape(10,0,102,n-3),
 `Use 3 of the ${n} to reach 10. That leaves ${n-3}.`,`10 + ${n-3} = ${n+7}.`]);
model('gapSmall','Count up to subtract','The distance between two numbers is their difference. Count up to the next ten first.','Starting number',2,9,7,n=>[
 `How much is 14 − ${n}?`,chain(n,'+ '+(10-n),10,'+ 4',14),
 `From ${n} to 10 is ${10-n}. From 10 to 14 is 4.`,`The full gap is ${10-n} + 4 = ${14-n}.`]);
model('add','Add in columns','Line up matching places. Ten ones trade for one ten. Carry that ten to the next column.','Ones to add',1,9,7,n=>[
 `Calculate 258 + ${30+n}.`,columns([2,5+3+(n>=2?1:0),(8+n)%10],['Hundreds','Tens','Ones']),
 `8 + ${n} = ${8+n}. Write ${(8+n)%10} ones${n===1?' with no carry':' and carry 1 ten'}.`,
 `There are ${8+(n>=2?1:0)} tens and 2 hundreds. The sum is ${288+n}.`]);
model('sub','Exchange across zero','A hundred can be exchanged for ten tens. Exchange one of those tens for ten ones.','Ones to subtract',4,9,8,n=>[
 `Calculate 403 − ${50+n}.`,columns([3,9,13],['Hundreds','Tens','Ones'])+label(180,172,'Subtract 5 tens and '+n+' ones',16),
 `403 becomes 3 hundreds, 9 tens and 13 ones. Subtract ${n} from 13 to get ${13-n}.`,
 `9 tens − 5 tens = 4 tens. The 3 hundreds stay. Answer = ${353-n}.`]);
model('adjust','Round & adjust','If you add too much, take back the extra. If you subtract too much, add back the extra.','Amount',91,99,97,n=>[
 `Find 426 − ${n} using 100.`,chain(426,'− 100',326,'+ '+(100-n),426-n),
 `Subtract 100 to get 326. You took ${100-n} too many.`,`Return ${100-n}. The difference is ${426-n}. Check by adding ${n}.`]);
model('split','Split a product','Break a factor into tens and ones. Multiply both parts and add the products.','Rows',2,9,7,n=>[
 `Find ${n} × 14.`,seq(n,j=>seq(14,i=>box(26+22*i,94-9*n+j*18,20,16,i<10?green:amber,2))),
 `Ten columns give ${n*10}. Four more give ${n*4}.`,`${n*10} + ${n*4} = ${14*n}.`]);
model('product','Two-digit multiplication','Keep the place value of each partial product. The tens row counts groups of ten.','Extra ones',1,9,4,n=>[
 `Work out 32 × ${20+n}.`,box(20,33,210,120,green)+box(230,33,n*11,120,blue)+label(125,100,'32 × 20',20,'white')+label(230+5*n,26,'× '+n,15),
 `32 × 20 = 640. Then 32 × ${n} = ${32*n}.`,`Add the areas. 640 + ${32*n} = ${32*(20+n)}.`]);
model('divide','Divide in parts','Split a dividend into multiples of the divisor. Add the quotients and check by multiplying.','Extra groups',1,9,7,n=>[
 `Work out ${6*(n+10)} ÷ 6.`,array(10+n,6,10),
 `60 ÷ 6 = 10. The remaining ${6*n} give ${n} more groups.`,`${10+n} groups in all. Check ${10+n} × 6 = ${60+6*n}.`]);
model('left','Complete groups & leftovers','Make as many full groups as possible. The remainder must be smaller than the group size.','Items',6,19,14,n=>[
 `Pack ${n} eggs into cartons of 6. How many cartons are needed?`,seq(Math.ceil(n/6),j=>box(15+j*84,46,78,99,mist))+seq(n,i=>dot(33+84*Math.floor(i/6)+i%3*21,74+(Math.floor(i/3)%2)*42,9,i>=n-n%6?amber:green)),
 `${n} = ${Math.floor(n/6)} × 6 + ${n%6}. There are ${Math.floor(n/6)} full cartons.`,`${n%6?'The extra eggs need one more carton.':'There are no extras.'} Use ${Math.ceil(n/6)} in all.`]);
model('factors','Factors & primes','A factor divides a number exactly. A prime has exactly two positive factors, 1 and itself.','Number',2,30,18,n=>{
 const f=Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0),a=f[Math.floor((f.length-1)/2)];
 return [`Is ${n} prime?`,array(a,n/a),`One arrangement is ${a} × ${n/a}. The factors are ${f.join(', ')}.`,f.length===2?'Exactly two factors, so it is prime.':'More than two factors, so it is composite.']
});
const gcd=(a,b)=>b?gcd(b,a%b):a;
model('common','Common factors & multiples','The HCF gives the largest equal group size. The LCM gives the first shared repeat.','Second interval',2,12,9,n=>{
 const h=gcd(6,n),l=6*n/h;
 return [`Lights flash every 6 and ${n} seconds. When will both flash together again?`,
 seq(2,j=>{let d=j?n:6;return line(25,50+j*70,335,50+j*70)+seq(l/d+1,i=>dot(25+i*d*310/l,50+j*70,6,i*d===l?red:j?green:blue))})+label(180,165,l+' seconds'),
 `The HCF of 6 and ${n} is ${h}. The LCM is 6 × ${n} ÷ ${h} = ${l}.`,`After ${l/6} flashes of the first and ${l/n} of the second, they meet again at ${l} seconds.`]
});
model('power','Squares, cubes & roots','A square has two equal factors. A cube has three. A square root recovers the side of a square.','Side length',2,10,5,n=>[
 `A square has ${n*n} tiles. Find the side length and the cube of that length.`,array(n,n),
 `${n} × ${n} = ${n*n}, so √${n*n} = ${n}.`,`Stack ${n} layers. ${n}³ = ${n*n} × ${n} = ${n**3}.`]);
model('sequence','Find a missing term','Look for a constant jump. The first term needs no jump, so term n takes n − 1 jumps.','Term number',2,9,5,n=>[
 `A row starts 2, 5, 8, … Find term ${n}.`,axis(2,3,8,n-1),
 `Add 3 each time. Make ${n-1} jumps from 2.`,`2 + ${n-1} × 3 = ${3*n-1}.`]);
model('grow','Changing jumps','If the jumps change, write them out. A pattern can have a rule for the jumps themselves.','Last jump',3,7,5,n=>[
 `Start at 1. Add 2, then 3 and so on up to ${n}. Where do you finish?`,seq(n,i=>seq(i+1,j=>dot(180+26*(j-i/2),20+24*i,10,i===n-1?amber:blue))),
 `The rows have ${Array.from({length:n},(_,i)=>i+1).join(', ')} dots.`,`Add the rows to get ${n*(n+1)/2}. The next jump would be ${n+1}.`]);
model('missing','Find the starting number','Undo a change with its opposite. Adding and subtracting undo each other.','Final number',7,19,13,n=>[
 `A box now holds ${n} balls after 5 were added. How many were there before?`,counters(n,n-5),
 `Take away the 5 yellow balls that arrived last.`,`${n} − 5 = ${n-5}. Check ${n-5} + 5 = ${n}.`]);
model('undo','Work backwards','Undo the last operation first. Reverse a multiplication by dividing and a division by multiplying.','Output groups',3,12,8,n=>[
 `A machine multiplies by 3 then adds 4. Its output is ${3*n+4}. Find the input.`,chain('?', '× 3',3*n,'+ 4',3*n+4),
 `Undo +4. ${3*n+4} − 4 = ${3*n}.`,`Undo ×3. ${3*n} ÷ 3 = ${n}. Substitute to check.`]);
model('order','Brackets & order','Do brackets, then powers. Work through multiplication and division from left to right, then addition and subtraction from left to right.','Factor',2,9,5,n=>[
 `Evaluate 40 − 24 ÷ (2 + 4) × ${n}.`,chain('2 + 4','24 ÷ 6','4 × '+n,'40 − '+4*n),
 `The bracket is 6. Next do 24 ÷ 6 = 4, then 4 × ${n} = ${4*n}.`,`Subtract last. 40 − ${4*n} = ${40-4*n}.`]);
model('balance','Total & difference','Take the difference away from the larger share. What remains in the two shares is equal.','Difference',1,10,6,n=>[
 `Two ribbons total ${24+n} cm. One is ${n} cm longer. Find both lengths.`,bands([12,12+n],['Short','Long'])+line(109+226*12/(12+n),97,109+226*12/(12+n),170,'white',3),
 `Remove ${n} cm. Split 24 equally to get 12 cm.`,`Restore the extra. The longer ribbon is ${12+n} cm.`]);
model('transfer','Transfer between groups','Moving one item reduces one group by one and increases the other by one. The gap changes by two.','Move from A to B',0,8,3,n=>[
 'A starts with 18 and B with 6. How do their totals change?',bars([18-n,6+n],['A','B'],18),
 `A now has 18 − ${n} = ${18-n}. B has 6 + ${n} = ${6+n}.`,`Their total stays 24. The gap is ${Math.abs(12-2*n)}. They match after 6 moves.`]);
model('integer','Negative numbers','Positive steps move right and negative steps move left. Count intervals across zero.','Change',-3,7,5,n=>[
 `A temperature starts at −2°C. It changes by ${n}°C. Where does it finish?`,axis(-5,1,10,n+3,3),
 `Start at the red mark, −2. Move ${Math.abs(n)} steps ${n<0?'left':'right'}.`,`−2 + (${n}) = ${n-2}°C.`]);

// Fractions, ratio, rates and decimal money.
const reduce=(a,b)=>{const d=gcd(Math.abs(a),b);return d===b?String(a/b):a/d+'/'+b/d};
model('parts','Parts of a whole','The bottom number counts all equal pieces. The top number counts the chosen pieces.','Green pieces',1,7,3,n=>[
 'What fraction of the strip is green?',tape(8,n),
 `There are 8 equal parts. Count ${n} green parts.`,`The green share is ${n}/8. The remaining share is ${8-n}/8.`]);
model('equiv','Equivalent fractions','Multiply or divide the top and bottom by the same non-zero number. The amount stays the same.','Quarters',1,4,3,n=>[
 `How many eighths equal ${n}/4?`,tape(4,n,38)+tape(8,2*n,106),
 'Split every quarter in two. There are now eight pieces.',`${n}/4 = ${2*n}/8. In simplest form this is ${reduce(n,4)}.`]);
model('compareF','Compare fractions','Compare the same whole using equal-sized parts. A common denominator makes the piece sizes match.','Twelfths',1,11,7,n=>[
 `Compare ${n}/12 and 2/3.`,tape(12,n,38)+tape(3,2,109),
 'Two thirds cover 8 of the 12 equal spaces.',`${n}/12 is ${n===8?'equal to':n<8?'less than':'greater than'} 2/3. The gap is ${reduce(Math.abs(8-n),12)}.`]);
model('same','Add & subtract equal parts','The pieces stay the same size, so keep the denominator. Add or subtract the piece counts.','Green eighths',1,6,4,n=>[
 `Join ${n}/8 and 2/8. What fraction is coloured?`,tape(8,n,74,2),
 `Count ${n} green and 2 gold pieces. That makes ${n+2} eighths.`,`${n+2}/8 = ${reduce(n+2,8)}. Remove the gold to return to ${n}/8.`]);
model('unlike','Unlike denominators','Rename both fractions in matching parts before adding or subtracting. Simplify the result.','Thirds',1,3,2,n=>[
 `What is ${n}/3 + 1/4?`,tape(12,n*4,40)+tape(12,0,112,3),
 `Each third makes four twelfths. Each quarter makes three. Add ${n*4}/12 + 3/12.`,
 `The sum is ${reduce(n*4+3,12)}. The difference is ${reduce(n*4-3,12)}.`]);
model('mixed','Mixed numbers','Each whole contains the denominator’s worth of parts. To go back, divide and keep the remainder.','Extra fifths',1,4,2,n=>[
 `How many fifths are in 2 ${n}/5?`,tape(5,5,20)+tape(5,5,73)+tape(5,n,126),
 'Two wholes make 2 × 5 = 10 fifths.',`10 + ${n} = ${10+n}. So ${10+n}/5 is 2 ${n}/5.`]);
model('of','Fraction of a set','Divide by the denominator to find one equal share. Multiply by the numerator to find several shares.','Rows to keep',1,5,3,n=>[
 `Find ${n}/5 of 20.`,array(5,4,n),'One fifth is 20 ÷ 5 = 4.',`${n} rows hold ${n} × 4 = ${n*4}.`]);
model('recover','Find the whole','Divide the known amount by the number of parts it represents. Multiply one part by the total number of parts.','Known parts',2,6,3,n=>[
 `${n}/7 of a collection is ${n*6}. How many in the collection?`,tape(7,n)+label(180,53,n+' parts = '+6*n),
 `One part is ${n*6} ÷ ${n} = 6.`,'The whole is 7 × 6 = 42.']);
model('timesF','Multiply fractions','“Of” means take a share. The overlap of two shares gives their product.','Thirds',1,3,2,n=>[
 `Find ${n}/3 of 3/5.`,seq(3,j=>seq(5,i=>box(30+60*i,29+j*45,57,42,i>=3?mist:j<n?green:amber))),
 `The first three columns show 3/5. Take ${n} of the 3 rows in those columns.`,
 `There are ${n*3} green cells out of 15. The product is ${reduce(n*3,15)}.`]);
model('divideF','Divide by a fraction','Ask how many groups of the divisor fit. Equivalently, multiply by the reciprocal of the divisor.','Eighths',2,8,5,n=>[
 `How many quarters fit into ${n}/8?`,tape(8,n,37)+tape(4,4,110),
 'One quarter occupies two eighths. Count pairs of green pieces.',`${n}/8 ÷ 1/4 = ${n}/8 × 4 = ${fmt(n/2)} quarters.`]);
model('decimal','Read a decimal','Keep zero as a placeholder. Ten hundredths make one tenth. A final zero after the decimal point does not change the value.','Hundredths',0,9,5,n=>[
 `Read 0.3${n} as hundredths.`,columns(['0','3',n],['Ones','Tenths','Hundredths']),
 `Three tenths are 30 hundredths. Add ${n} more.`,`0.3${n} = ${30+n}/100 = ${reduce(30+n,100)}.`]);
model('decAdd','Decimal sums & change','Line up decimal points. Write a zero in each empty place so that matching units are added or subtracted.','Extra cents',1,9,7,n=>[
 `What change is due from $5 after buying a $2.4${n} pen and a $1.20 pad?`,chain('$2.4'+n,'+ $1.20',cash(360+n)),
 `The cost is ${240+n} + 120 = ${360+n} cents.`,`500 − ${360+n} = ${140-n} cents, or ${cash(140-n)}.`]);
model('decScale','Multiply & divide decimals','Work in whole units first, then convert back. For division, scaling both numbers by the same factor keeps the quotient.','Batches',2,8,3,n=>[
 `Each batch uses 0.45 kg. How much for ${n} batches?`,chain('450 g','× '+n,450*n+' g',fmt(.45*n)+' kg'),
 `0.45 kg is 450 g. Multiply by ${n} to get ${450*n} g.`,`That is ${fmt(n*.45)} kg. Check ${fmt(n*.45)} ÷ 0.45 = ${n}.`]);
model('pct','Percentages & discounts','Per cent means out of 100. Find the discount, then subtract it from the original price.','Discount in tens of per cent',1,9,3,n=>[
 `A $70 bag is reduced by ${10*n}%. How much will you pay?`,tape(10,10-n,74,n)+label(180,51,'Green is the amount paid',16),
 `10% is $7. The discount is ${n} × $7 = $${7*n}.`,`Pay $70 − $${7*n} = $${70-7*n}.`]);
model('reverse','Reverse a percentage','Use the percentage left after the change. Divide by that fraction to recover the original.','Sale price in tens of dollars',2,9,6,n=>[
 `A coat costs $${n*10} after 20% off. What was its original price?`,tape(5,4,72,1)+label(180,51,'4 parts = $'+n*10),
 `80% is four fifths. One fifth costs $${fmt(n*10/4)}.`,`Five fifths cost $${fmt(n*12.5)}. Check by multiplying by 0.8.`]);
model('ratio','Ratios & sharing','Add the ratio numbers when sharing a total. When given a difference, use the difference in parts instead.','Gold shares',3,7,5,n=>[
 `Divide ${4*(n+2)} beads in the ratio 2 to ${n}.`,tape(n+2,2,71,n),
 `Each part is ${4*(n+2)} ÷ ${n+2} = 4 beads.`,`Green gets 8 and gold gets ${4*n}. The difference is ${4*(n-2)} beads.`]);
model('rate','Speed, distance & time','Speed is distance divided by travelling time. Use matching time units. Include stops when measuring the average for a whole journey.','Quarter hours',1,8,3,n=>[
 `A bus travels at 60 km/h for ${15*n} minutes. How far does it travel?`,axis(0,15,8,n),
 'In 15 minutes the bus travels 60 ÷ 4 = 15 km.',`${n} quarter hours give ${15*n} km. Check ${15*n} ÷ ${fmt(n/4)} = 60 km/h.`]);
model('coins','Coins & change','Read each coin’s value. Count the largest coins first and use 100 cents for one dollar.','Ten-cent coins',1,5,3,n=>[
 'Can you pay 70 cents with these coins?',dot(180,53,39,amber)+label(180,60,'50c')+seq(n,i=>dot(180+(i-(n-1)/2)*60,132,26,mist)+label(180+(i-(n-1)/2)*60,137,'10c',14)),
 `50c + ${n} × 10c = ${50+10*n}c.`,n===1?'You need 10c more.':n===2?'You have the exact amount.':`Pay for the item and get ${10*n-20}c change if you hand over all the coins.`]);
model('price','Compare value','Divide the total price by the number of items. Compare prices for one item in the same units.','Cost of six in dollars',3,9,5,n=>[
 `Four rolls cost $4. Six cost $${n}. Which pack is cheaper per roll?`,bars([100,n*100/6],['Four-pack (c)','Six-pack (c)'],150),
 `One roll costs $1 in the four-pack. In the six-pack it costs $${n} ÷ 6, about ${cash(n*100/6)}.`,n===6?'The unit prices are equal.':`The ${n<6?'six':'four'}-pack costs less per roll.`]);
model('budget','Budget & full packs','Set aside fixed costs first. For items you can afford, count only full groups. For vehicles you need, allow for every passenger.','Budget in dollars',12,30,22,n=>[
 `You have $${n}. Postage is $4 and each book costs $5. How many can you buy?`,tape(n,n-4,69,4),
 `After postage, $${n-4} remains. Divide by 5.`,`Buy ${Math.floor((n-4)/5)} books and keep $${(n-4)%5}.`]);

// Measurement, geometry and location.
model('ruler','Read a ruler','Use the gaps, not the number of marks. If the object does not start at zero, subtract the starting reading.','End mark',3,10,8,n=>[
 'A pencil begins at 2 cm. How long is it?',axis(0,1,10,n,2)+box(87.6,21,(n-2)*30.8,22,amber),
 `The end reads ${n} cm, but the first 2 cm are outside the pencil.`,`Length = ${n} − 2 = ${n-2} cm.`]);
for(const [key,title,a,b,f] of [['metric','Metres & centimetres','m','cm',100],['mass','Kilograms & grams','kg','g',1000],['litres','Litres & millilitres','L','mL',1000]]){
 model(key,title,`One ${a} contains ${fmt(f)} ${b}. Convert to matching units before adding or comparing. Divide to convert back.`,'Tenths extra',1,9,4,n=>[
  `How many ${b} are in 1.${n} ${a}?`,tape(10,10,30)+tape(10,n,103),
  `The top strip is 1 ${a}. Each extra tenth is ${f/10} ${b}.`,`${f} + ${n} × ${f/10} = ${fmt(f+n*f/10)} ${b}.`]);
}
model('clock','Hours & minutes','The long hand moves five minutes from one number to the next. The short hand moves gradually towards the next hour.','Five-minute jumps',0,11,6,n=>[
 'Read the clock.',clock(480+n*5),
 `The short hand points to 8 or has passed it. Count ${n} jumps of 5 from 12.`,`It is ${time(480+n*5)}. There are ${60-n*5} minutes until 9 o’clock.`]);
model('elapsed','Elapsed time','Count to the next hour first. Use 60 minutes for one hour. To work backwards, subtract the duration from the finish.','Minutes past 3',5,55,25,n=>[
 `A session begins at 2:45 pm and ends at ${time(180+n)} pm. How long is it?`,clock(180+n),
 'From 2:45 pm to 3 pm is 15 minutes.',`Add ${n} minutes. The duration is ${15+n} minutes. The finish in 24-hour time is ${time(900+n)}.`]);
model('calendar','Calendars & cycles','Each whole week brings you back to the same day. Use the remainder to move along the week.','Days later',1,28,17,n=>{
 const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 return [`What day is ${n} days after Monday?`,seq(7,i=>box(6+i*50,66,46,55,i===n%7?amber:mist)+label(29+i*50,99,days[i],14)),
 `${n} days = ${Math.floor(n/7)} full weeks and ${n%7} extra days.`,`Start at Monday and move ${n%7} places to reach ${days[n%7]}.`]
});
model('polygon','Sides & corners','A polygon is a closed flat shape with straight sides. Count each side and corner once.','Sides',3,10,5,n=>[
 'Name this regular polygon.',poly(n),`Follow the outline. There are ${n} sides and ${n} corners.`,
 `It is a ${['triangle','square','pentagon','hexagon','heptagon','octagon','nonagon','decagon'][n-3]}. A circle has a curved edge instead.`]);
model('solid','Faces, edges & vertices','An edge joins two faces. A vertex is a corner. Count hidden parts too.','Base sides',3,8,4,n=>{
 const top=points(n,66).map(([x,y])=>[x,(y-95)*.5+52]),base=top.map(([x,y])=>[x,y+86]);
 return [`A prism has ${n}-sided ends. Count its faces, edges and vertices.`,path('M'+base.join('L')+'Z',blue,2,'#d5eafa')+top.map((p,i)=>line(...p,...base[i],ink,2)).join('')+path('M'+top.join('L')+'Z',green,3,'#d4f4e8'),
 `Two ends plus ${n} side faces give ${2+n} faces. Each end has ${n} vertices, giving ${2*n} vertices.`,`Two rims and the joining edges give 3 × ${n} = ${3*n} edges.`]
});
model('net','A cube net','A net folds to make a solid. Faces sharing a fold become neighbours. Opposite faces do not share an edge.','Choose face',1,6,2,n=>{
 const opposite=[0,3,4,1,2,6,5][n];
 return [`Which face folds opposite face ${n}?`,[[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]].map(([x,y],i)=>box(70+x*55,13+y*55,53,53,i+1===n?amber:mist,0)+label(96+x*55,46+y*55,i+1)).join(''),
 'The four faces in a row wrap round the sides. The other two close the ends.',`Face ${opposite} is opposite face ${n}. The other four touch it along edges.`]
});
model('turn','Types of angle','Measure the turn between the two arms. A right angle is a quarter turn, a straight angle is half a turn and a full turn is 360°.','Degrees',0,360,90,n=>{
 const name=n===0?'zero':n<90?'acute':n===90?'right':n<180?'obtuse':n===180?'straight':n<360?'reflex':'a full turn';
 return ['What type of turn is marked?',(n===360?dot(180,95,61,'#b8e4d5'):n?path(`M180 95L241 95A61 61 0 ${n>180?1:0} 0 ${polar(61,n)}Z`,green,1,'#b8e4d5'):'')+
 line(180,95,300,95)+line(180,95,...polar(87,n),green,4)+dot(180,95,4,ink)+(n===90?path('M198 95V77H180'):''),
 'Acute is between 0° and 90°. Obtuse is between 90° and 180°. Reflex is between 180° and 360°.',`The marked turn measures ${n}°. It is ${name}.`]
});
model('line','Right & straight angles','Parts of a right angle sum to 90° and are complementary. Two angles totalling 180° are supplementary.','Angle in degrees',1,89,35,n=>[
 `Which angles complete a right angle and a straight line with ${n}°?`,
 path('M39 145H321M180 145V15M180 125H200V145')+line(180,145,...polar(124,n,180,145),green,4)+label(255,171,n+'°'),
 `The right angle needs 90° − ${n}° = ${90-n}°.`,`The straight line needs 180° − ${n}° = ${180-n}°.`]);
model('triangle','Triangle angles','The three angles inside a triangle total 180°. Equal sides have equal angles opposite them.','Top angle in degrees',40,120,68,n=>{
 const h=Math.min(142,142/Math.tan(n*Math.PI/360)),w=h*Math.tan(n*Math.PI/360);
 return [`An isosceles triangle has an apex angle of ${n}°. Find each base angle.`,
 path(`M${180-w} 161L180 ${161-h}L${180+w} 161Z`,green,3,'#d9efec')+label(180,151-h,n+'°')+label(180-w,182,'?')+label(180+w,182,'?'),
 `Remove the top angle. The equal pair total ${180-n}°.`,`Each angle is ${180-n}° ÷ 2 = ${(180-n)/2}°. Each exterior neighbour is ${90+n/2}°.`]
});
model('around','Angles at a point','One complete turn is 360°. Remove known angles before sharing the rest.','Equal parts',2,9,5,n=>[
 `One angle is 90°. Split the rest into ${n} equal parts.`,
 path('M180 95H202V73H180')+seq(n+1,i=>line(180,95,...polar(85,90+i*270/n),i===0||i===n?ink:green)),
 '360° − 90° = 270° to share.',`Each part is 270° ÷ ${n} = ${reduce(270,n)}°.`]);
model('sumAngles','Polygon angles','A convex polygon with n sides splits into n − 2 triangles. Its interior angles total (n − 2) × 180°. A regular polygon has equal angles.','Sides',3,12,6,n=>[
 `What is the sum inside a regular ${n}-sided polygon?`,poly(n)+points(n).slice(2,-1).map(p=>line(...points(n)[0],...p,green,2)).join(''),
 `The diagonals make ${n-2} triangles. The sum is ${n-2} × 180° = ${(n-2)*180}°.`,
 `Each interior angle is ${reduce((n-2)*180,n)}°. The exterior turn is 360° ÷ ${n} = ${reduce(360,n)}°.`]);
function grid(){
 return seq(9,i=>line(96+i*21,11,96+i*21,179,i===4?ink:mist,1.5)+line(96,11+i*21,264,11+i*21,i===4?ink:mist,1.5))+label(280,100,'x')+label(180,10,'y',12);
}
model('move','Grid moves','Read across first, then up. A slide changes position without turning the shape.','Steps right',1,4,3,n=>[
 `Start at (0, 1). Move ${n} right and 2 up. Where are you?`,grid()+path(`M180 74h${21*n}v-42`,green,4)+dot(180,74,6,blue)+dot(180+21*n,32,6,red),
 `The first coordinate increases by ${n}.`,`The second becomes 1 + 2 = 3. Finish at (${n}, 3).`]);
model('mirror','Reflection & symmetry','Each point and its image are the same distance from the mirror line, on opposite sides.','Distance from mirror',1,4,3,n=>[
 `Reflect (${n}, 2) across the vertical axis.`,grid()+line(180-21*n,53,180+21*n,53,amber)+dot(180+21*n,53,6)+dot(180-21*n,53,6,green),
 `Walk ${n} units to the mirror, then ${n} farther left.`,`Keep the height. The new point is (−${n}, 2).`]);
model('compass','Directions & turns','Clockwise follows a clock. Each quarter turn is 90°. Half a quarter turn is 45°.','Clockwise steps',0,8,3,n=>{
 const dirs=['N','NE','E','SE','S','SW','W','NW'];
 return ['Face north. Which way do you face after these clockwise steps?',seq(8,i=>label(...polar(84,90-45*i,180,101),dirs[i],16))+line(180,95,...polar(66,90-45*n),green,5)+dot(...polar(66,90-45*n),7,amber),
 `Count ${n} steps of 45° for a turn of ${n*45}°.`,`Face ${dirs[n%8]}. A further ${(360-n*45)%360}° clockwise returns to north.`]
});
model('map','Map scale','Use the key for one unit of map length. Multiply to find real distance, or divide to find map distance.','Map length in cm',1,8,5,n=>[
 `On a map, 1 cm shows 200 m. How far does ${n} cm show?`,tape(8,n)+label(180,52,'Each part = 200 m'),
 `Multiply ${n} × 200 m = ${fmt(n*200)} m.`,`That is ${fmt(n/5)} km. Divide the metres by 200 to return to ${n} cm.`]);
model('rect','Area & perimeter','Trace the outside for perimeter. Count the squares inside for area. Length uses units and area uses square units.','Width in cm',2,10,6,n=>[
 `Find the perimeter and area of a rectangle ${n} cm by 4 cm.`,array(4,n),
 `Boundary = 2 × (${n} + 4) = ${2*(4+n)} cm.`,`Area = ${n} × 4 = ${4*n} cm². Divide area by 4 to find the width again.`]);
model('cut','Composite area','Split a shape into rectangles, or subtract a cut-out from a whole rectangle. Do not count a shared edge twice.','Cut-out width',1,6,3,n=>[
 `An 8 m by 5 m floor has a corner ${n} m by 2 m removed. What area remains?`,
 seq(5,j=>seq(j<2?8-n:8,i=>box(44+34*i,11+j*34,32,32,green,1))),
 `Start with 8 × 5 = 40 m². Remove ${n} × 2 = ${n*2} m².`,`The remaining ${40-2*n} m² cost $${(40-2*n)*7} at $7 per square metre.`]);
model('triArea','Triangle area','Two matching triangles make a rectangle when a rectangle is cut along a diagonal. Use the height perpendicular to the base.','Base in cm',3,12,8,n=>[
 `A triangle has a base of ${n} cm and height of 6 cm. Find its area.`,
 box(180-n*11,29,n*22,132,mist,0)+path(`M${180-n*11} 29v132h${22*n}Z`,green,2,'#79cbb4')+path(`M${180-n*11} 146h15v15`),
 `A rectangle of the same base and height covers ${6*n} cm².`,`Take half. ${n} × 6 ÷ 2 = ${n*3} cm².`]);
model('volume','Layers & volume','Count one layer, then multiply by the number of layers. A horizontal slice of a rectangular prism is a rectangle.','Layers',1,5,3,n=>[
 'Each cube is 1 cm³. What volume does this stack occupy?',
 seq(n,j=>seq(3,k=>seq(4,i=>{const x=156+(i-k)*24,y=92+(i+k)*12-j*19;return path(`M${x} ${y}l24 12v19l-24 12l-24 -12v-19Z`,ink,1,j%2?'#8fc5eb':'#74cbb3')+path(`M${x-24} ${y+12}l24 12l24 -12m-24 12v19`,ink,1)}))),
 'One layer holds 4 × 3 = 12 cubes.',`${n} layers hold ${12*n} cubes. The volume is ${12*n} cm³, equal to ${12*n} mL.`]);

// Data, chance and multi-step reasoning.
model('graph','Graph scales','Check the key and the labels before reading the values. Use the same scale for each group.','Symbols in A',1,8,5,n=>[
 'Each symbol means 4 votes. Compare A with B.',label(26,62,'A')+label(26,123,'B')+seq(n,i=>dot(58+37*i,55,14))+seq(4,i=>dot(58+37*i,116,14,green)),
 `A has ${n} × 4 = ${4*n} votes. B has 4 × 4 = 16 votes.`,`There are ${4*n+16} votes in all. The difference is ${Math.abs(4*n-16)}.`]);
model('chart','Compare totals','Compare like units across the same period. The largest single bar need not belong to the group with the highest total.','B on day two',2,14,9,n=>[
 'Compare the two-day totals for A and B.',bars([8,5,4,n],['A day 1','A day 2','B day 1','B day 2'],14),
 `A collected 8 + 5 = 13. B collected 4 + ${n} = ${n+4}.`,n===9?'The totals are equal.':`${n>9?'B':'A'} collected ${Math.abs(n-9)} more.`]);
model('mean','Mean & missing scores','A mean is the equal share of the total. Multiply a mean by the count to recover the total.','Mean',4,9,6,n=>[
 `Three scores have mean ${n}. The first two are 5 and 6. Find the third.`,
 bars([5,6,3*n-11],['First','Second','Third'],16)+line(19,145-116*n/16,340,145-116*n/16,red,2),
 `The red line shows the mean. The total is 3 × ${n} = ${3*n}.`,`Remove the two known scores. ${3*n} − 11 = ${3*n-11}.`]);
model('median','Median, mode & range','Sort the values first. Median means middle, mode means most frequent and range measures the gap between the extremes.','New value',1,10,8,n=>{
 const a=[2,4,4,7,n].sort((a,b)=>a-b);
 return ['What are the median, mode and range?',bars(a,['1st','2nd','3rd','4th','5th'],10),
 `The middle of ${a.join(', ')} is ${a[2]}. With an even count, average the middle pair.`,
 `${n===2||n===7?'The modes are '+Math.min(n,4)+' and '+Math.max(n,4):'The mode is 4'}. Range = ${a[4]} − ${a[0]} = ${a[4]-a[0]}.`]
});
model('chance','Chance & predictions','For equally likely outcomes divide favourable outcomes by all outcomes. A prediction is an estimate, not a guarantee.','Green counters',0,10,6,n=>[
 'Draw one counter at random. How likely is green?',counters(10,n),
 `The chance is ${n}/10. Green is ${n===0?'impossible':n===10?'certain':n===5?'as likely as yellow':n>5?'more likely than yellow':'less likely than yellow'}.`,
 `With replacement, expect about ${n*5} greens in 50 draws.`]);
model('without','With or without replacement','Check what is left after the first draw. Multiply the first chance by the next chance after that draw.','Green counters',2,9,4,n=>[
 'Find the chance of drawing two greens without putting the first back.',tape(10,n,36,10-n)+tape(9,n-1,109,10-n),
 `First chance = ${n}/10. After taking one green, ${n-1} of 9 are green.`,
 `Multiply to get ${reduce(n*(n-1),90)}. With replacement the chance is ${reduce(n*n,100)}.`]);
model('venn','Venn diagrams','Count the overlap once. Add both groups and subtract those counted twice. Include people outside both circles separately.','Both activities',1,7,4,n=>[
 `Ten pupils swim, 8 run and ${n} do both. Two do neither. How many pupils in all?`,
 box(12,10,336,170,'#edf4fa')+dot(129,92,75,'#a5dcde')+dot(231,92,75,'#face8066')+label(100,74,'Swim',15)+label(260,74,'Run',15)+label(100,104,10-n)+label(260,104,8-n)+label(180,104,n)+label(309,166,'2'),
 `Swimming only = ${10-n}. Running only = ${8-n}.`,`Both groups together have 10 + 8 − ${n} = ${18-n}. Include 2 more for ${20-n}.`]);
model('posts','Posts & gaps','A straight row needs a post at each end. In a closed loop the last gap returns to the first post.','Gaps',3,9,6,n=>[
 `A path is ${2*n} m long. Place a post every 2 m, including both ends. How many posts?`,
 line(30,55,330,55)+seq(n+1,i=>dot(30+300*i/n,55,7))+seq(n,i=>dot(...polar(47,90-i*360/n,180,127),6,green)),
 `${2*n} ÷ 2 = ${n} gaps. Count an extra starting post for ${n+1} posts.`,`A closed loop of the same length needs only ${n} posts.`]);
model('pairs','Combinations','For each choice in one group count the choices in the other. Subtract any forbidden pairs.','Different tops',2,6,4,n=>[
 `There are ${n} tops and 3 shorts. One pairing is forbidden. How many outfits remain?`,
 seq(n,j=>seq(3,i=>box(78+i*70,92-n*13+26*j,63,22,i===2&&j===n-1?red:green))),
 `${n} rows of 3 give ${3*n} possible pairs.`,`Remove the red pair. ${3*n} − 1 = ${3*n-1} outfits remain.`]);
model('seats','Trips & spare seats','A vehicle that is only partly full still counts as a whole vehicle. Calculate the cost after deciding how many are needed.','Passengers',8,30,19,n=>{
 const v=Math.ceil(n/8);
 return [`Vans have 8 seats each and cost $35 each. How much to carry ${n} people?`,
 seq(v,j=>tape(8,Math.min(8,n-8*j),8+45*j)),`${v} vans hold ${8*v}, leaving ${8*v-n} empty seats.`,`The hire cost is ${v} × $35 = $${v*35}.`]
});
model('cycle','Repeating cycles','Divide the position by the length of the repeating block. A zero remainder means the last member of the block.','Position',5,31,18,n=>[
 `The colours repeat green, blue, gold. What colour is at position ${n}?`,
 seq(n,i=>dot(30+(i%11)*30,50+Math.floor(i/11)*45,i===n-1?14:10,[green,blue,amber][i%3])),
 `${n} ÷ 3 gives ${Math.floor(n/3)} complete blocks and remainder ${n%3}.`,`The last dot is ${['gold','green','blue'][n%3]}.`]);
model('journey','Two-step stories','Find what happened at each step. Keep the order of the events.','New arrivals',1,9,6,n=>[
 `Eight birds landed. Three flew away and ${n} more arrived. How many now?`,counters(5+n,5),
 '8 − 3 = 5 birds stayed.',`5 + ${n} = ${5+n} birds now.`]);
model('unitPrice','Prices in a table','Multiply the quantity of each item by its price. Add the subtotals, then subtract from the budget.','Pens',1,7,4,n=>[
 `Pens are $3 each. Books are $5 each. Buy ${n} pens and two books with $35. Find the change.`,
 bars([3*n,10,35-3*n-10],['Pens ($)','Books ($)','Change ($)'],23),
 `Pens cost $${3*n}, books cost $10. The total is $${3*n+10}.`,`The change is $35 − $${3*n+10} = $${25-3*n}.`]);
model('overlap','Overlapping fractions','Adding the shares counts the overlap twice. Subtract it once before finding what is left.','Shared twelfths',1,5,3,n=>[
 `Half a class sings, 5/12 dance and ${n}/12 do both. What fraction does neither?`,
 tape(12,6,26)+seq(12,i=>box(18+27*i,79,25,39,i>=6-n&&i<11-n?amber:mist))+tape(12,11-n,130),
 `The combined share is (6 + 5 − ${n})/12 = ${reduce(11-n,12)}.`,`Subtract from one. The share doing neither is ${reduce(n+1,12)}.`]);
model('mid','Midpoints & spacing','Count gaps between marks. A midpoint lies halfway between its neighbours, even if you must use smaller fractional parts.','First eighths',1,6,3,n=>[
 `Find a fraction between ${n}/8 and ${n+1}/8.`,tape(16,2*n,68,2)+line(18+324*(2*n+1)/16,44,18+324*(2*n+1)/16,136,red),
 `Use sixteenths. The endpoints are ${2*n}/16 and ${2*n+2}/16.`,`The red mark is ${2*n+1}/16. You can halve either gap again.`]);
model('remain','A fraction of the remainder','After a part is removed, the next fraction applies to the smaller quantity. Work backwards one step at a time to recover a starting amount.','Starting groups of eight',2,9,5,n=>[
 `There are ${8*n} cards. Give away a quarter, then half of what remains. How many stay?`,tape(8,6,38,2)+tape(8,3,107,3)+label(180,174,n+' cards in each part',16),
 `Give away ${2*n} and keep ${6*n}.`,`Half of ${6*n} is ${3*n}. Check by doubling and then multiplying by 4/3.`]);
model('remRule','Change a remainder','A remainder is always smaller than the divisor. Adding a whole group does not change the remainder.','Extra items',0,8,4,n=>[
 `17 counters are in groups of 5. Add ${n} more. How many full groups and extras?`,array(Math.floor((17+n)/5),5)+seq((17+n)%5,i=>dot(39,47+30*i,10,amber)),
 `17 has 3 full groups and 2 left. Combine the 2 with ${n} more.`,`${17+n} = ${Math.floor((17+n)/5)} × 5 + ${(17+n)%5}.`]);

// Extension models also used on the supplementary Maths practice pages.
model('circle','Circles','The diameter is twice the radius. Circumference measures the boundary. Area measures the inside.','Radius in cm',1,9,4,n=>[
 `For a radius of ${n} cm, use π ≈ 3.14 to estimate the circumference and area.`,
 dot(180,95,9*n+2,green)+dot(180,95,9*n,'#d9efed')+line(180-9*n,95,180+9*n,95,ink,2)+line(180,95,180+9*n,95,red,4)+dot(180,95,3,ink),
 `Diameter = ${2*n} cm. Circumference ≈ 3.14 × ${2*n} = ${fmt(6.28*n)} cm.`,
 `Area ≈ 3.14 × ${n}² = ${fmt(3.14*n*n)} cm².`]);
model('surface','Surface area','Count all six faces of a rectangular prism. Opposite faces match, so there are three pairs.','Height in cm',2,6,4,n=>[
 `A box measures 5 cm by 3 cm by ${n} cm. Find its surface area.`,
 seq(4,i=>box([68,139,182,253][i],95-7*n,i%2?41:69,14*n-2,i%2?amber:blue,0))+seq(2,i=>box(68,i?95+7*n:53-7*n,69,40,green,0)),
 `One face of each pair measures 15, ${5*n} and ${3*n} cm².`,
 `Double the sum. 2 × (15 + ${5*n} + ${3*n}) = ${30+16*n} cm².`]);
model('pie','Pie charts','A full circle is 360° and represents 100% of the total. Multiply each fraction by 360° to find its sector.','Share in tens of per cent',1,9,3,n=>[
 `A survey result is ${10*n}%. Find its sector angle.`,
 dot(180,95,81,mist)+path(`M180 95V14A81 81 0 ${n>5?1:0} 1 ${polar(81,90-36*n)}Z`,green,2,green),
 'Ten per cent represents one tenth of 360°, or 36°.',`${n} × 36° = ${36*n}°. A fair survey uses neutral questions and includes different groups.`]);
model('independent','Independent outcomes','When the first event does not affect the second, multiply their probabilities. Each ordered pair of fair dice has the same chance.','First die',1,6,3,n=>[
 `What is the chance of rolling ${n} and then 4?`,
 seq(6,j=>seq(6,i=>box(93+29*i,9+j*29,26,26,i===n-1&&j===3?green:i===n-1||j===3?amber:mist))),
 'The first die gives six columns. The second gives six rows. There are 36 pairs.', 'Only one cell matches both results. The chance is 1/6 × 1/6 = 1/36.']);
model('tax','Increases & simple interest','Add a percentage increase to the starting price. Simple interest uses the same starting amount every year.','Starting amount in tens of dollars',3,15,8,n=>[
 `Find the total after adding 10% GST to $${10*n}.`,tape(11,10,75,1)+label(180,51,'Each part = $'+n,16),
 `Ten per cent is one tenth, or $${n}. The total is $${11*n}.`,
 `For comparison, 10% simple interest on $${10*n} for 3 years is 3 × $${n} = $${3*n} in interest alone.`]);
model('signs','Products with signs','Matching signs give a positive product or quotient. Different signs give a negative one.','Second factor',-5,5,-3,n=>[
 `Evaluate (−4) × (${n}).`,axis(-20,4,10,5-n),
 `Multiply 4 by ${Math.abs(n)} to get ${4*Math.abs(n)}.`,n===0?'Any number times zero gives zero.':`The signs ${n<0?'match':'differ'}. The result is ${-4*n}.`]);
model('terms','Expressions & substitution','Add coefficients of like terms. Replace the variable with its given value before calculating.','Value of m',1,9,4,n=>[
 `If m = ${n}, evaluate 2m + 3m.`,array(5,n,2),'There are five equal rows. Combine the terms to make 5m.',`Substitute ${n}. The value is 5 × ${n} = ${5*n}.`]);
model('fold','Lines of symmetry','Fold a shape in your mind. A line of symmetry makes the two halves match exactly.','Fold number',1,4,1,n=>[
 'Does this fold match the two halves of the square?',box(105,20,150,150,'#bfe6da',0)+line(...[[180,20,180,170],[105,95,255,95],[105,20,255,170],[105,170,255,20]][n-1],red,4),
 'Compare the distances from matching corners to the red line.', 'Yes. There are four folds in all, two through opposite side midpoints and two diagonals.']);
model('protractor','Read a protractor','Put the centre on the vertex and align one ray with zero. Read from that same zero towards the second ray.','Degrees',0,180,65,n=>[
 'Read the angle from the right-hand baseline.',
 path('M24 166 A156 156 0 0 1 336 166Z',ink,2,'#edf5f6')+seq(37,i=>line(...polar(i%2?148:142,5*i,180,166),...polar(156,i*5,180,166),ink,1.5))+
 seq(7,i=>label(...polar(122,i*30,180,171),i*30,14))+line(180,166,...polar(156,n,180,166),green,3)+dot(180,166,5,red),
 'Each tick interval is 5°. The middle mark is 90°. Count any extra degrees between ticks.',`The ray is at ${n}°. From the other end you would read ${180-n}°.`]);
model('roundDec','Round a decimal','Choose the place to keep. If the very next digit is 5 or greater, round up. Keep zeros needed for place value.','Thousandths digit',0,9,7,n=>[
 `Round 0.48${n} to hundredths.`,axis(.48,.001,10,n),
 'The endpoints are 0.48 and 0.49. Halfway is 0.485.',`The thousandths digit is ${n}. The result is ${n<5?'0.48':'0.49'}.`]);
model('lineGraph','Line graphs','Read the horizontal axis for time and the vertical axis for quantity. Find change by subtracting the earlier value.','Thursday total',1,10,7,n=>[
 'How did the count change from Wednesday to Thursday?',
 seq(6,i=>line(43,152-i*26,335,152-i*26,mist,1)+label(24,157-i*26,i*2,14))+
 path(`M60 126L145 74L230 100L315 ${152-13*n}`,green,3)+[2,6,4,n].map((v,i)=>dot(60+85*i,152-13*v,6)+label(60+85*i,176,['Mon','Tue','Wed','Thu'][i],14)).join(''),
 `Read 4 on Wednesday and ${n} on Thursday.`,`The change is ${n} − 4 = ${n-4}. ${n===4?'The graph stays level.':n>4?'The graph rises.':'The graph falls.'}`]);
model('binary','Binary place value','In base two the places double towards the left. A 1 includes that place and a 0 leaves it out.','Number',1,15,11,n=>{
 const a=[8,4,2,1];
 return [`Write ${n} in binary.`,columns(a.map(v=>n&v?1:0),['8','4','2','1']),
 `Choose the places that total ${n}. Use ${a.filter(v=>v&n).join(' + ')}.`,`Read the digits from the left. Ignore leading zeros. The binary number is ${n.toString(2)}.`]
});
model('ratioScale','Equivalent ratios','Multiply or divide both sides of a ratio by the same number. Preserve the order.','Multiplier',2,6,3,n=>[
 `A recipe uses 2 cups of rice for 3 of water. How much water for ${2*n} cups of rice?`,
 array(5,n,2),`The rice amount was multiplied by ${n}.`,`Use 3 × ${n} = ${3*n} cups of water. Divide both amounts by ${n} to recover 2 to 3.`]);

// Short investigations for less common assessment methods.
model('tiles','Count separate tiles','Each straight side ends at a vertex. Turning the tile does not change its side count. Only count every side if the pieces are separate.','Sides on each tile',3,9,6,n=>[
 'How many sides are on these three separate tiles?',seq(3,i=>`<g transform="translate(${60+i*120} 95) scale(.66) rotate(${i*15}) translate(-180 -95)">${poly(n)}</g>`),
 `One tile has ${n} sides. Count around once, starting at a corner.`,`Three separate tiles have 3 × ${n} = ${3*n} sides.`]);
model('partition','Add in parts','Split the second number into hundreds, tens and ones. Add one place at a time.','Tens in the second number',1,9,7,n=>[
 `Add 348 and ${206+10*n}.`,chain(348,'+ 200',548,'+ '+10*n,548+10*n),
 `348 + 200 = 548. Add ${n*10} to get ${548+n*10}.`,`Now add the 6 ones. The sum is ${554+10*n}.`]);
model('partitionSub','Subtract in parts','Break the amount to remove into places. Subtract each part once.','Tens to remove',1,9,6,n=>[
 `Find 563 − ${207+10*n}.`,chain(563,'− 200',363,'− '+10*n,363-10*n),
 `First remove 200, then ${n*10}. This leaves ${363-10*n}.`,`Take away the last 7 to get ${356-10*n}.`]);
model('halfProduct','Double & halve','Double one factor and halve the other. You still have the same number of objects in a new arrangement.','Pairs of rows',2,6,4,n=>[
 `Find 25 × ${2*n} without long multiplication.`,chain(25,'× '+2*n,'=',50,'× '+n),
 `Double 25 to 50. Halve ${2*n} to ${n}.`,`The product is unchanged. 50 × ${n} = ${50*n}.`]);
model('rule','Number machines','Follow the operations in the order shown. To reverse the machine, undo the last operation first.','Input',1,15,7,n=>[
 `A machine triples ${n} and adds 5. Find its output.`,chain(n,'× 3',3*n,'+ 5',3*n+5),
 `Triple the input to make ${3*n}.`,`Add 5 to get ${3*n+5}. Check by subtracting 5 and dividing by 3.`]);
model('cupsFull','Full cups & leftovers','Convert litres to millilitres first. Count only complete fills when the question asks for full cups.','Litres',1,5,2,n=>[
 `Pour ${n} L into 300 mL cups. How many can you fill completely?`,tape(Math.ceil(n*10/3),Math.floor(n*10/3))+label(180,51,'One green space = 300 mL',15),
 `${n} L = ${fmt(n*1000)} mL. Divide by 300.`,`Fill ${Math.floor(n*10/3)} cups. There are ${n*1000%300} mL left over.`]);
model('side','Missing side from perimeter','Opposite sides of a rectangle are equal. Half the perimeter gives the sum of one length and one width.','Length in metres',6,12,9,n=>[
 `A rectangle has perimeter 34 m and length ${n} m. Find the width.`,box(180-7*n,95-7*(17-n),14*n,14*(17-n),'#c2e5ea',0)+label(180,89,n+' m')+label(180,115,'? m'),
 `34 ÷ 2 = 17 m for the two different sides together.`,`17 − ${n} = ${17-n} m. Check 2 × (${n} + ${17-n}) = 34 m.`]);
model('unitRate','Find a rate for one','Divide by the number of equal units. Multiply the rate for one by the new number of units.','Litres per minute',2,9,4,n=>[
 `A tap delivers ${n*3} L in 3 minutes. How much in 5 minutes?`,array(5,n,3),
 `Each minute supplies ${n*3} ÷ 3 = ${n} L.`,`Five minutes supply 5 × ${n} = ${5*n} L.`]);
model('fractionJoin','Three shares & a missing part','Use one denominator for all the shares. Subtract their sum from the whole to find a missing amount.','Extra twelfths',1,5,2,n=>[
 `A budget uses 1/3 on food, 1/4 on fares and ${n}/12 on music. What remains?`,
 tape(12,4,35,3)+tape(12,7,108,n),
 `Food and fares take 4/12 + 3/12 = 7/12. Include music to get ${7+n}/12.`,`The remaining fraction is ${reduce(5-n,12)}.`]);
model('regroup','Subtract mixed numbers','When there are too few fractional parts, trade one whole for a full set of equal parts.','Eighths to remove',3,7,5,n=>[
 `Calculate 2 1/4 − 1 ${n}/8.`,tape(8,Math.min(8,10-n),30,Math.max(0,n-2))+tape(8,0,103,2),
 'Remove the whole first. 1 1/4 is 1 2/8, or 10/8. Take away the gold pieces.',`Remove ${n} eighths from 10. The result is ${reduce(10-n,8)}.`
]);
model('foldScale','Scale both dimensions','Changing two dimensions multiplies area by both scale factors. A length is multiplied only once.','Scale factor',2,5,3,n=>[
 `A 2 cm by 1 cm stamp is enlarged by a factor of ${n}. How much larger is its area?`,array(n,2*n),
 `The new dimensions are ${2*n} cm by ${n} cm. Its area is ${2*n*n} cm².`,`Divide by 2 cm². The enlargement covers ${n*n} times the original area.`]);
model('deadlines','Work back from a deadline','Subtract travel and waiting time first. Then choose the latest departure that still works.','Trip in minutes',5,45,26,n=>{
 const last=540-n,bus=15*Math.floor(last/15);
 return [`Buses leave every 15 minutes from 8 am. The ride takes ${n} minutes. Arrive by 9 am.`,
 chain(time(bus),'+'+n+' min',time(bus+n),'by 9:00'),
 `The latest possible start is ${time(last)} am.`,`Take the ${time(bus)} am bus. You arrive with ${last-bus} minutes to spare.`]
});
model('bulk','Buy several, get one free','Count whole qualifying groups. A free item increases the number received without increasing the number paid for.','Pencils paid for',4,20,14,n=>[
 `Every four paid pencils earn one free pencil. How many arrive if you pay for ${n}?`,
 counters(n+Math.floor(n/4),n),`${n} ÷ 4 gives ${Math.floor(n/4)} complete groups. Each earns one yellow pencil.`,`Receive ${n} + ${Math.floor(n/4)} = ${n+Math.floor(n/4)} pencils.`]);
model('totalPair','Paired totals','When you add three pair totals for three objects, each object is counted twice. Halve that sum to get the whole.','First weight in kg',2,9,6,n=>[
 `Three pairs of parcels weigh ${n+5}, ${n+8} and 13 kg. Find the weight outside the 13 kg pair.`,
 bars([n+5,n+8,13],['A + B','A + C','B + C'],17),
 `The three totals add to ${2*n+26} kg. Halve to get ${n+13} kg.`,`Remove 13 kg for B and C. Parcel A weighs ${n} kg.`]);
model('combined','Combined work','Add rates only for the time both are working. Calculate any remaining work separately.','Minutes together',1,6,3,n=>[
 `Two taps deliver 4 and 6 L each minute for ${n} minutes. The slower tap runs another two minutes. Find the total.`,
 bars([4*n,6*n,8],['Slow (L)','Fast (L)','Extra (L)'],36),
 `Together they deliver 10 × ${n} = ${10*n} L.`,`Add 4 × 2 = 8 L to get ${10*n+8} L.`]);
model('series','Sum a sequence','For equal jumps, the average is halfway between the first and last terms. Multiply that average by the number of terms.','Days',2,7,5,n=>[
 `Start with 4 laps on day one and add 2 laps each day. How many in ${n} days?`,bars(Array.from({length:n},(_,i)=>4+i*2),Array.from({length:n},(_,i)=>i+1)),
 `There are ${n-1} jumps. The final day has ${2+2*n} laps.`,`The daily average is ${3+n}. The total is ${3+n} × ${n} = ${(3+n)*n} laps.`]);


// Alternative contexts for multi-step problems.
model('chain','Comparison chains','Write every amount in terms of the known quantity. “Fewer” subtracts from the named group. “More” adds to it.','Middle section in metres',8,18,11,n=>[
 `A middle section is ${n} m long. The first is 3 m shorter and the last 5 m longer than the middle. Find the total length.`,
 bands([n-3,n,n+5],['First','Middle','Last']),
 `First = ${n} − 3 = ${n-3}. Last = ${n} + 5 = ${n+5}.`,`Total = ${n-3} + ${n} + ${n+5} = ${3*n+2} m. The changes together add 2 m.`]);
model('extraCost','Repeated charges','Decide whether a charge applies to every item or only once. Multiply repeated charges by the number of items before finding the difference.','Items bought',2,9,5,n=>[
 `Each parcel costs $6 plus $2 wrapping. There is one $5 delivery fee. What do ${n} parcels cost?`,
 bars([6*n,2*n,5],['Parcels','Wrapping','Delivery']),
 `Each wrapped parcel costs $8. Together they cost $${8*n}.`,`Add delivery once. Total = $${8*n+5}.`]);
model('distribute','Use a known product','When two products have a common factor, multiply that factor by the difference. You can also build a new product from a known one.','Extra rows',1,5,3,n=>[
 `How much greater is ${8+n} × 9 than 8 × 9?`,array(8+n,9,8),
 `The 8 green rows are shared. Only ${n} new rows matter.`,`The difference is ${n} × 9 = ${n*9}. Add this to 72 to get ${(8+n)*9}.`]);
model('gridPoints','Grid intersections','In a row of squares there is one more corner position than there are squares. Remove both end positions for interior points.','Columns',2,8,5,n=>[
 `A grid is ${n} squares across and 4 down. How many intersection points lie strictly inside?`,
 seq(n+1,i=>line(180+(i-n/2)*36,23,180+(i-n/2)*36,167,blue,2))+seq(5,j=>line(180-n*18,23+j*36,180+n*18,23+j*36,blue,2))+
 seq(n-1,i=>seq(3,j=>dot(180+(i+1-n/2)*36,59+j*36,6,amber))),
 `There are ${n+1} vertical lines and 5 horizontal lines. Drop both outside lines in each direction.`,
 `Count the marked points. ${n-1} × 3 = ${3*(n-1)}.`]);
model('doubleChange','Successive percentage changes','For each change use the latest amount. An increase of 20% multiplies by 1.20. A decrease of 20% multiplies by 0.80.','Original tens of dollars',5,12,10,n=>[
 `A $${n*10} price rises by 20% then falls by 20%. Is it back at its starting price?`,
 bars([10*n,12*n,9.6*n],['Start','Rise','Fall']),
 `After the rise the price is ${cash(1200*n)}. The second change is 20% of that new price.`,`Multiply by 0.8 to get ${cash(960*n)}. The result is 96% of the original.`]);
model('groupsOf','Groups within groups','Multiply the sizes of the groups before sharing. To undo several divisions, multiply the group sizes back in reverse order.','Classes',2,8,4,n=>[
 `After keeping 6 books in reserve, ${n} classes each get 3 boxes of 5 books. How many books were there at first?`,
 array(n,3)+label(45,98,'5 per box',13),
 `Each class gets 3 × 5 = 15 books. The classes use ${n*15} books.`,
 `Add the reserve for ${n*15+6}. To check, subtract 6, divide by ${n}, then divide by 3.`]);
model('fracStep','Fraction steps & signs','Equal jumps represent repeated addition. Going back uses a negative jump. Count the gaps, including any that cross zero.','Signed jumps',-5,3,-3,n=>[
 `From 1/4 move ${Math.abs(n)} eighths ${n<0?'left':'right'}. Where do you finish?`,
 axis(-.625,.125,10,7+n,7),
 `Start at 2/8. A jump of 1/8 changes the numerator by 1.`,`The new numerator is 2 + (${n}) = ${2+n}. The position is ${reduce(2+n,8)}.`]);
model('fractionSides','Lengths with fractions','Add the lengths around the shape in matching units. Combine equal sides by repeated addition or multiplication.','Extra eighths',1,7,3,n=>[
 `A square has side 1 ${n}/8 m. Find its perimeter.`,
 box(180-4*(8+n),95-4*(8+n),8*(8+n),8*(8+n),green,0)+label(180,101,'4 sides',16,'white'),
 `One side is ${8+n}/8 m. All four sides match.`,`The perimeter is 4 × ${8+n}/8 = ${reduce(4*(8+n),8)} m.`]);
model('unitsOfTime','Minutes & hours','One hour has 60 minutes. Divide by 60 for complete hours. The remainder gives the minutes.','Total minutes',61,179,135,n=>[
 `How long is ${n} minutes in hours and minutes?`,chain(n+' min',Math.floor(n/60)+' h',n%60+' min'),
 `There are ${Math.floor(n/60)} whole hours. They use ${60*Math.floor(n/60)} minutes.`,`The other ${n%60} minutes give ${Math.floor(n/60)} h ${n%60} min altogether.`]);
model('kday','Parts of the day','The day begins in the morning. Afternoon follows the middle of the day. Evening comes before night.','Time of day',1,4,2,n=>[
 'Which part of the day could this be?',box(21,20,318,148,['','#fff0c5','#c4edff','#fdd1ab','#193054'][n])+dot([0,74,180,280,248][n],[0,118,55,124,64][n],24,n===4?'#fff5cb':amber)+box(21,148,318,20,green),
 ['','The sun is rising.','The sun is high after lunch.','The sun is setting.','The sky is dark.'][n],
 ['','This is morning.','This is afternoon.','This is evening.','This is night.'][n]]);
model('height','Taller & shorter','Line up the bottoms and compare the tops. Each block is the same height.','Green blocks',1,8,6,n=>[
 'Which tower is taller?',seq(n,i=>box(90,148-i*19,65,17,green,1))+seq(4,i=>box(204,148-i*19,65,17,blue,1))+line(55,168,306,168),
 `The green tower has ${n} blocks. The blue tower has 4.`,n===4?'They are the same height.':`The ${n>4?'green':'blue'} tower is taller by ${Math.abs(n-4)} blocks.`]);
model('cap','Read a jug','Find the difference between two scale marks. Divide by the number of equal spaces to find one step.','Scale mark',1,9,6,n=>[
 'How much water is in this jug?',box(97,175-16*n,134,16*n,'#a8d6ed',0)+path('M96 12V176H232V12')+seq(11,i=>line(97,175-16*i,i%5?110:130,175-16*i,ink,2)+(i%5?'':label(284,181-16*i,i*100+' mL',15))),
 'There are 5 gaps between 0 and 500 mL. Each is 100 mL.',`Read the surface at mark ${n}. It holds ${n*100} mL, or 0.${n} L.`]);
model('chances','Likely or unlikely','Imagine picking a ball without looking. More balls of one colour give that colour a better chance.','Green balls',0,6,4,n=>[
 'Is green more likely than yellow?',counters(6,n),`There are ${n} green and ${6-n} yellow balls.`,
 n===3?'Both colours have the same chance.':n===0?'Green is impossible.':n===6?'Green is certain.':`Green is ${n>3?'more':'less'} likely than yellow.`]);
model('tableTime','Minutes past the hour','Every number on a clock marks five minutes. Count any smaller ticks after it, one minute at a time.','Minutes past 4',1,59,23,n=>[
 'What time is it?',clock(240+n)+seq(60,i=>line(...polar(84,90-i*6),...polar(i%5?81:78,90-i*6),ink,1)),
 `Count ${Math.floor(n/5)} jumps of five, then ${n%5} small ticks.`,`The short hand has passed 4. The time is ${time(240+n)}.`]);

