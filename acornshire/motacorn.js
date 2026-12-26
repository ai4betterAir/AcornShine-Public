(()=>{var Jd={Performance:[105e3,36e4,1049088],Low:[125e3,235e3,385e3],Balanced:[146e3,49e4,92e4],High:[42e4,125e4,125e4]};function pc(i,e=!1){let[t,n,r]=Jd[i],s=n,a=0,o=0,l=0,c=0,f=0;function d(h=0){c=o=a=l=0,f=h}function u(h,g,x=!1){if(e||!(h>0))return!1;if(f>0)return f-=h,!1;if(a+=h,l++,o+=+(h>.02),a<(x?.32:.72)||l<3)return!1;let m=o/l,p=a/l<.0175&&m<.04,b=m>.23;c=p?c+a:0;let S=s;return b&&s>t?s=Math.max(t,Math.round(Math.min(s,g)*(m>.6?.64:.83))):c>3.5&&s<Math.min(r,g)&&(s=Math.min(r,g,Math.round(s*1.18))),o=a=l=0,s===S?!1:(d(x?.12:1.25),!0)}return{sample:u,reset:d,get pixels(){return s},scale(h,g,x){return e?1:Math.min(x,1.65,Math.sqrt(s/(h*g)))}}}function jh(i,e,t){let n=new Set;e.traverse(r=>{let s=r.material;s&&(s.map&&!s.map.isRenderTargetTexture&&n.add(s.map),s.emissiveMap&&n.add(s.emissiveMap))});for(let r of n)i.initTexture(r);i.compile(e,t)}var Zo=i=>typeof MOTACORN_LOCAL_ART>"u"?i:MOTACORN_LOCAL_ART[i]||i;var $d=i=>Math.max(0,Math.min(1,i)),Kn=(i,e,t)=>$d((t-i)/(e-i)),Fs=["Dry","Mixed","Wet"];function Si(i){return i==="Rain"?"Wet":i==="Showers"?"Mixed":"Dry"}function Bs(i=1){return 9+(Math.imul(i,16807)>>>0)%9}function Os(i,e,t){if(i!=="Showers"){let o=+(i==="Rain");return{rain:o,water:o,drying:0,phase:i}}let n=e/60%108-Bs(t),r=Kn(0,12,n)*(1-Kn(36,48,n)),s=Kn(0,24,n)*(1-Kn(45,86,n)),a=Kn(43,61,n)*(1-Kn(74,86,n));return{rain:r,water:s,drying:a,phase:n<0||n>=86?"Dry":n<15?"Onset":n<45?"Rain":"Drying"}}function mc(i,e){if(i.id!==8)return 1;let t=e%i.length;return 1-Kn(269,289,t)*(1-Kn(353,378,t))}function Kd(i,e,t,n){let r=1-Kn(.1,.4,Math.abs(n/(i.width/2)));return e.water*mc(i,t)*(1-.8*r*e.drying)}function Qh(i,e,t,n){let r=Kd(e,t,i.d,i.x);i.water=r;let s=i.compound==="Dry",a=i.compound==="Mixed",o=s?82:a?65:51,l=26-9*r,c=Math.min(1,i.v/52),f=Math.min(1,i.v/20)*(.18+Math.abs(i.lean)*.68+i.slip),d=l+c*44+f*53+(i.brake?c*15:0)-r*17*c+(s?0:a?6:13)*c;i.tyreTemp+=(d-i.tyreTemp)*(1+r*1.3+c*.27)/1250,i.brakeTemp+=((i.brake?Math.min(1,i.v/26)*172:0)-(i.brakeTemp-l)*(.065+.105*c+.14*r))/60;let u=Math.min(.19,Math.max(0,Math.abs(i.tyreTemp-o)-22)*.0035),h=s?.245*r:a?.036+.023*Math.abs(2*r-1):.166*(1-r);return(n==="Dust"?.82:n==="Fog"?.93:1-.26*r)*(1-u-h)}function eu(i,e){i.compound=e,i.tyreTemp={Wet:45,Dry:67,Mixed:55}[e]}function tu(i,e){eu(i,Fs.includes(e.tyre)?e.tyre:Si(e.weather)),i.brakeTemp=31,i.service={lap:i.i?1+i.i:e.stopLap===void 0?3:e.stopLap,tyre:i.i?Si(e.weather):e.nextTyre||i.compound,repair:!i.i&&!!e.repair,phase:"track",remaining:0,visits:0}}function Vr(i){let e=i.service;return e.visits===1&&e.completedLap>=2&&e.completedLap<=4}function nu(i,e,t,n){let r=i.service;return r.visits||r.phase!=="track"||![2,3,4,null].includes(e)||!Fs.includes(t)?!1:(Object.assign(r,{lap:e,tyre:t,repair:!!n}),!0)}function iu(i,e){let{track:t,config:n}=i,r=e.service;if(!n.endurance||!t.service)return!1;let s=e.d%t.length-t.service,a=t.width/2;if(r.phase==="track"){if(r.visits||!n.drill&&(r.lap!==e.lap||e.lap<2||e.lap>4)||s<-42||s>=-40)return!1;r.phase="entry",r.arrival=i.ticks,r.startX=e.x,r.origin=e.d-s,r.entered=e.lap}let o=e.d-r.origin;e.prevD=e.d,e.prevX=e.x,e.prevLean=e.lean,e.turn=e.lean=e.steering=e.slip=e.lat=e.posture=0,e.touching=null,e.contact=e.rail=e.kerb=e.off=e.warn=e.tuck=!1,e.gear=1,e.brake=!0,e.clean=!1;let l=60/3.6,c=a+3.7;if(r.phase==="entry"){let f=0;for(let d of i.riders){let u=d.service;d===e||u.phase==="track"||d.done||(u.arrival<r.arrival||u.arrival===r.arrival&&d.i<e.i)&&(f=Math.min(f,d.d-u.origin-4))}if(f<0&&o>=f-.15)return r.waiting=!0,e.v=0,e.rpm=1450,!0;r.waiting=!1,e.v=Math.min(l,Math.max(6,e.v+.075),Math.sqrt(Math.max(.01,(f-o)*17))),e.d=Math.min(r.origin+f,e.d+e.v/60),e.x=r.startX+(c-r.startX)*Kn(-42,-12,e.d-r.origin),e.d>=r.origin&&(e.x=c,e.v=0,r.phase="box",r.remaining=r.repair?420:240)}else if(r.phase==="box"){if(e.v!==0||Math.abs(o)>.2||Math.abs(e.x-c)>.32)r.phase="merge",r.remaining=0;else if(--r.remaining===0){if(eu(e,r.tyre),r.repair){e.damage=0;for(let f in e.impact)e.impact[f]=0}r.visits++,r.completedLap=r.entered,r.phase="merge"}}else{let f=u=>u.d%t.length-e.d%t.length,d=i.riders.some(u=>u!==e&&!u.done&&u.service.phase==="track"&&u.x>a-3.3&&f(u)>-18&&f(u)<6);if(o>=10&&o<12&&d)return e.v=0,r.waiting=!0,!0;r.waiting=!1,e.v=Math.min(l,e.v+.147),e.d+=e.v/60,e.brake=!1,e.x=c+(a-1.55-c)*Kn(12,42,e.d-r.origin),e.d>=r.origin+42&&(r.phase="track",e.line=a-1.55,e.protectedUntil=i.ticks+60,n.drill&&(e.ms=Math.round(i.ticks*1e3/60),e.done=!0))}return e.rpm=1450+e.v*380,e.roll+=(e.d-e.prevD)/.306,!0}var ru=["d","x","lean","lat","v","roll","rpm","posture","fork","shock","steering","slip","lift","damage","water","tyreTemp","brakeTemp"];function jd(i){return{tick:i.ticks,states:i.riders.map(e=>{let t={};for(let n of ru)t[n]=e[n]||0;return t.gear=e.gear,t.brake=e.brake,t.fade=e.fade,t.done=e.done,t.impact={...e.impact},t.compound=e.compound,t})}}function gc(i,e){i.ticks%6&&!i.p.done||(e.push(jd(i)),e.length>4801&&e.splice(0,300))}function xc(i,e,t){let n=0,r=e.length-1;for(;r-n>1;){let l=n+r>>1;e[l].tick<=t?n=l:r=l}let s=e[n],a=e[r],o=Math.min(1,Math.max(0,(t-s.tick)/Math.max(1,a.tick-s.tick)));i.ticks=t,i.sky=Os(i.config.weather,t,i.config.seed),i.riders.forEach((l,c)=>{let f=s.states[c],d=a.states[c];if(Object.assign(l,o<1?f:d),Math.abs(d.d-f.d)<15)for(let u of ru)l[u]=f[u]+o*(d[u]-f[u]);l.prevD=l.d,l.prevX=l.x,l.prevLean=l.lean})}function _c(i){let e=i.config;return["v2",i.track.id,e.bike,e.weather,e.time,e.tyre,e.assist,e.traction,e.cruise,e.seed].join(".")}function su(i,e){return!i.config.trial||!i.p.done||i.p.hits||i.p.penalty||i.p.sectors!==4||e[0]?.tick!==0?null:{ms:i.p.ms,path:e.map(({tick:t,states:[n]})=>[t,Math.round(n.d*100),Math.round(n.x*100),Math.round(n.lean*1e3),Math.round(n.posture*100)])}}function ou(i,e){return i&&Number.isFinite(i.ms)&&i.ms>0&&Array.isArray(i.path)&&i.path.length>2&&i.path.length<=4801&&i.path[0]?.[0]===0&&i.path.at(-1)?.[1]===e*100&&i.path.every((t,n)=>Array.isArray(t)&&t.length===5&&t.every(Number.isSafeInteger)&&(n===i.path.length-1?t[0]>(n-1)*6&&t[0]<=n*6:t[0]===n*6)&&t[1]>=0&&t[1]<=e*100&&Math.abs(t[2])<1e3&&Math.abs(t[3])<1200)}function Jo(i,e){let t=i?.path;if(!t||e>t.at(-1)[0])return null;let n=Math.min(Math.floor(e/6),t.length-2),r=t[n],s=t[n+1],a=(e-r[0])/Math.max(1,s[0]-r[0]),o=l=>r[l]+(s[l]-r[l])*a;return{d:o(1)/100,x:o(2)/100,lean:o(3)/1e3,posture:o(4)/100}}var Fu=0,eh=1,Bu=2;var So=1,Ou=2,xi=3,Ii=0,pn=1,_t=2,Di=0,dr=1,wo=2,th=3,nh=4,ku=5,qi=100,zu=101,Vu=102,Gu=103,Hu=104,Wu=200,Xu=201,qu=202,Yu=203,ba=204,Sa=205,Zu=206,Ju=207,$u=208,Ku=209,ju=210,Qu=211,ef=212,tf=213,nf=214,el=0,tl=1,nl=2,pr=3,il=4,rl=5,sl=6,ol=7,ih=0,rf=1,sf=2,Ui=0,of=1,af=2,lf=3,cf=4,hf=5,uf=6,ff=7;var rh=300,yr=301,Mr=302,br=303,al=304,To=306,rs=1e3,Xi=1001,wa=1002,In=1003,df=1004;var Ao=1005;var ni=1006,vs=1007;var ji=1008;var si=1009,sh=1010,oh=1011,ys=1012,ll=1013,Qi=1014,oi=1015,Ms=1016,cl=1017,hl=1018,bs=1020,ah=35902,lh=35899,ch=1021,hh=1022,Jn=1023,ss=1026,Ss=1027,ul=1028,fl=1029,uh=1030,dl=1031;var pl=1033,Eo=33776,Co=33777,Ro=33778,Io=33779,ml=35840,gl=35841,xl=35842,_l=35843,vl=36196,yl=37492,Ml=37496,bl=37808,Sl=37809,wl=37810,Tl=37811,Al=37812,El=37813,Cl=37814,Rl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Ul=37820,Nl=37821,Fl=36492,Bl=36494,Ol=36495,kl=36283,zl=36284,Vl=36285,Gl=36286;var $s=2300,Ta=2301,ya=2302,Xc=2400,qc=2401,Yc=2402;var pf=3200,Hl=3201;var fh=0,mf=1,ai="",jt="srgb",mr="srgb-linear",Ks="linear",wt="srgb";var fr=7680;var Zc=519,gf=512,xf=513,_f=514,dh=515,vf=516,yf=517,Mf=518,bf=519,Jc=35044,ph=35048;var mh="300 es",ti=2e3,js=2001;var Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,qs=Math.PI/180,os=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function Qd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ep(i,e,t){return i!==e?(t-i)/(e-i):0}function Ys(i,e,t){return(1-t)*i+t*e}function tp(i,e,t,n){return Ys(i,e,1-Math.exp(-t*n))}function np(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function op(i,e){return i+Math.random()*(e-i)}function ap(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(au=i);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cp(i){return i*qs}function hp(i){return i*os}function up(i){return(i&i-1)===0&&i!==0}function fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),h=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*f,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*f,o*c);break;case"XZX":i.set(o*f,l*g,l*h,o*c);break;case"YXY":i.set(l*h,o*f,l*g,o*c);break;case"ZYZ":i.set(l*g,l*h,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $n={DEG2RAD:qs,RAD2DEG:os,generateUUID:ws,clamp:ot,euclideanModulo:gh,mapLinear:Qd,inverseLerp:ep,lerp:Ys,damp:tp,pingpong:np,smoothstep:ip,smootherstep:rp,randInt:sp,randFloat:op,randFloatSpread:ap,seededRandom:lp,degToRad:cp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:fp,floorPowerOfTwo:dp,setQuaternionFromProperEuler:pp,normalize:Tn,denormalize:ns},Ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],d=n[r+3],u=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||c!==h||f!==g){let m=1-o,p=l*u+c*h+f*g+d*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),E=Math.atan2(R,p*b);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}let v=o*b;if(l=l*m+u*v,c=c*m+h*v,f=f*m+g*v,d=d*m+x*v,m===1-o){let R=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=R,c*=R,f*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],d=s[a],u=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+f*d+l*h-c*u,e[t+1]=l*g+f*u+c*d-o*h,e[t+2]=c*g+f*h+o*u-l*d,e[t+3]=f*g-o*d-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),d=o(s/2),u=l(n/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*d+c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d-u*h*g;break;case"YXZ":this._x=u*f*d+c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d+u*h*g;break;case"ZXY":this._x=u*f*d-c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d-u*h*g;break;case"ZYX":this._x=u*f*d-c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d+u*h*g;break;case"YZX":this._x=u*f*d+c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d-u*h*g;break;case"XZY":this._x=u*f*d-c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d+u*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=n+o+d;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(f-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-s*d,this.z=r+l*d+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new k,lu=new Bn,it=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],h=n[5],g=n[8],x=r[0],m=r[3],p=r[6],b=r[1],S=r[4],v=r[7],R=r[2],E=r[5],C=r[8];return s[0]=a*x+o*b+l*R,s[3]=a*m+o*S+l*E,s[6]=a*p+o*v+l*C,s[1]=c*x+f*b+d*R,s[4]=c*m+f*S+d*E,s[7]=c*p+f*v+d*C,s[2]=u*x+h*b+g*R,s[5]=u*m+h*S+g*E,s[8]=u*p+h*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*s,h=c*s-a*l,g=t*d+n*u+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-f*n)*x,e[2]=(o*n-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yc.makeScale(e,t)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new it;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=as("canvas");return i.style.display="block",i}var cu={};function ls(i){i in cu||(cu[i]=!0,console.warn(i))}function wf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var hu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ai?Ks:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var pt=mp();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=as("canvas")),Gr.width=e.width,Gr.height=e.height;let r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ri(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Mc(r[a].image)):s.push(Mc(r[a]))}else s=Mc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,bc=new k,Mn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,r=Xi,s=ni,a=ji,o=Jn,l=si,c=i.DEFAULT_ANISOTROPY,f=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ws(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=rh;Mn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],h=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(h+1)/2,R=(p+1)/2,E=(f+u)/4,C=(d+x)/4,I=(g+m)/4;return S>v&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=E/n,s=C/n):v>R?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=I/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=I/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-f)/b,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Mn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(s,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Ko.subVectors(this.max,ks),Hr.subVectors(e.a,ks),Wr.subVectors(e.b,ks),Xr.subVectors(e.c,ks),Oi.subVectors(Wr,Hr),ki.subVectors(Xr,Wr),lr.subVectors(Hr,Xr);let t=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-lr.z,lr.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,lr.z,0,-lr.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-lr.y,lr.x,0];return!Sc(t,Hr,Wr,Xr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Hr,Wr,Xr,Ko))?!1:(jo.crossVectors(Oi,ki),t=[jo.x,jo.y,jo.z],Sc(t,Hr,Wr,Xr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,$o=new qn,Hr=new k,Wr=new k,Xr=new k,Oi=new k,ki=new k,lr=new k,ks=new k,Ko=new k,jo=new k,cr=new k;function Sc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cr.fromArray(i,s);let o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),f=n.dot(cr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var _p=new qn,zs=new k,wc=new k,Yn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_p.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(wc)),this.expandByPoint(zs.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new k,Tc=new k,Qo=new k,zi=new k,Ac=new k,ea=new k,Ec=new k,hs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tc.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Tc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=zi.dot(this.direction),l=-zi.dot(Qo),c=zi.lengthSq(),f=Math.abs(1-a*a),d,u,h,g;if(f>0)if(d=a*l-o,u=a*o-l,g=s*f,d>=0)if(u>=-g)if(u<=g){let x=1/f;d*=x,u*=x,h=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),h=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Tc).addScaledVector(Qo,u),h}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),r=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,r,s){Ac.subVectors(t,e),ea.subVectors(n,e),Ec.crossVectors(Ac,ea);let a=this.direction.dot(Ec),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(ea.crossVectors(zi,ea));if(l<0)return null;let c=o*this.direction.dot(Ac.cross(zi));if(c<0||l+c>a)return null;let f=-o*zi.dot(Ec);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,r,s,a,o,l,c,f,d,u,h,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,d,u,h,g,x,m)}set(e,t,n,r,s,a,o,l,c,f,d,u,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=u,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,h=a*d,g=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,h=l*d,g=c*f,x=c*d;t[0]=u+x*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=h*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,h=l*d,g=c*f,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,h=a*d,g=o*f,x=o*d;t[0]=l*f,t[4]=g*c-h,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,h=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-u*d,t[8]=g*d+h,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,h=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+x,t[5]=a*f,t[9]=h*d-g,t[2]=g*d-h,t[6]=o*f,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){let r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Vi.crossVectors(n,Nn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Vi.crossVectors(n,Nn)),Vi.normalize(),ta.crossVectors(Nn,Vi),r[0]=Vi.x,r[4]=ta.x,r[8]=Nn.x,r[1]=Vi.y,r[5]=ta.y,r[9]=Nn.y,r[2]=Vi.z,r[6]=ta.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],S=n[7],v=n[11],R=n[15],E=r[0],C=r[4],I=r[8],M=r[12],T=r[1],N=r[5],W=r[9],Y=r[13],$=r[2],ne=r[6],J=r[10],ce=r[14],q=r[3],re=r[7],ye=r[11],ae=r[15];return s[0]=a*E+o*T+l*$+c*q,s[4]=a*C+o*N+l*ne+c*re,s[8]=a*I+o*W+l*J+c*ye,s[12]=a*M+o*Y+l*ce+c*ae,s[1]=f*E+d*T+u*$+h*q,s[5]=f*C+d*N+u*ne+h*re,s[9]=f*I+d*W+u*J+h*ye,s[13]=f*M+d*Y+u*ce+h*ae,s[2]=g*E+x*T+m*$+p*q,s[6]=g*C+x*N+m*ne+p*re,s[10]=g*I+x*W+m*J+p*ye,s[14]=g*M+x*Y+m*ce+p*ae,s[3]=b*E+S*T+v*$+R*q,s[7]=b*C+S*N+v*ne+R*re,s[11]=b*I+S*W+v*J+R*ye,s[15]=b*M+S*Y+v*ce+R*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*o*u+n*c*u+r*o*h-n*l*h)+x*(+t*l*h-t*c*u+s*a*u-r*a*h+r*c*f-s*l*f)+m*(+t*c*d-t*o*h-s*a*d+n*a*h+s*o*f-n*c*f)+p*(-r*o*f-t*l*d+t*o*u+r*a*d-n*a*u+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=d*m*c-x*u*c+x*l*h-o*m*h-d*l*p+o*u*p,S=g*u*c-f*m*c-g*l*h+a*m*h+f*l*p-a*u*p,v=f*x*c-g*d*c+g*o*h-a*x*h-f*o*p+a*d*p,R=g*d*l-f*x*l-g*o*u+a*x*u+f*o*m-a*d*m,E=t*b+n*S+r*v+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=b*C,e[1]=(x*u*s-d*m*s-x*r*h+n*m*h+d*r*p-n*u*p)*C,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*C,e[3]=(d*l*s-o*u*s-d*r*c+n*u*c+o*r*h-n*l*h)*C,e[4]=S*C,e[5]=(f*m*s-g*u*s+g*r*h-t*m*h-f*r*p+t*u*p)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*C,e[7]=(a*u*s-f*l*s+f*r*c-t*u*c-a*r*h+t*l*h)*C,e[8]=v*C,e[9]=(g*d*s-f*x*s-g*n*h+t*x*h+f*n*p-t*d*p)*C,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*C,e[11]=(f*o*s-a*d*s-f*n*c+t*d*c+a*n*h-t*o*h)*C,e[12]=R*C,e[13]=(f*x*r-g*d*r+g*n*u-t*x*u-f*n*m+t*d*m)*C,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*C,e[15]=(a*d*r-f*o*r+f*n*l-t*d*l-a*n*u+t*o*u)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,d=o+o,u=s*c,h=s*f,g=s*d,x=a*f,m=a*d,p=o*d,b=l*c,S=l*f,v=l*d,R=n.x,E=n.y,C=n.z;return r[0]=(1-(x+p))*R,r[1]=(h+v)*R,r[2]=(g-S)*R,r[3]=0,r[4]=(h-v)*E,r[5]=(1-(u+p))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(g+S)*C,r[9]=(m-b)*C,r[10]=(1-(u+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=qr.set(r[0],r[1],r[2]).length(),a=qr.set(r[4],r[5],r[6]).length(),o=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let c=1/s,f=1/a,d=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=f,Qn.elements[5]*=f,Qn.elements[6]*=f,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ti,l=!1){let c=this.elements,f=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),h=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===ti)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===js)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ti,l=!1){let c=this.elements,f=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),h=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===ti)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===js)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qr=new k,Qn=new nt,vp=new k(0,0,0),yp=new k(1,1,1),Vi=new k,ta=new k,Nn=new k,fu=new nt,du=new Bn,ii=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],d=r[2],u=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,pu=new k,Yr=new Bn,Ai=new nt,na=new k,Vs=new k,bp=new k,Sp=new Bn,mu=new k(1,0,0),gu=new k(0,1,0),xu=new k(0,0,1),_u={type:"added"},wp={type:"removed"},Zr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Qt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ii,n=new Bn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new it}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?na.copy(e):na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Vs,na,this.up):Ai.lookAt(na,Vs,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(Ai),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Qt.DEFAULT_UP=new k(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new k,Ei=new k,Rc=new k,Ci=new k,Jr=new k,$r=new k,vu=new k,Ic=new k,Pc=new k,Lc=new k,Dc=new Ot,Uc=new Ot,Nc=new Ot,Wi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),Ei.subVectors(n,t),Rc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ei),l=ei.dot(Rc),c=Ei.dot(Ei),f=Ei.dot(Rc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,h=(c*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dc,s.x),a.addScaledVector(Uc,s.y),a.addScaledVector(Nc,s.z),a}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),Ei.subVectors(e,t),ei.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ei.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Jr.subVectors(r,n),$r.subVectors(s,n),Ic.subVectors(e,n);let l=Jr.dot(Ic),c=$r.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Pc.subVectors(e,r);let f=Jr.dot(Pc),d=$r.dot(Pc);if(f>=0&&d<=f)return t.copy(r);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Jr,a);Lc.subVectors(e,s);let h=Jr.dot(Lc),g=$r.dot(Lc);if(g>=0&&h<=g)return t.copy(s);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($r,o);let m=f*g-h*d;if(m<=0&&d-f>=0&&h-g>=0)return vu.subVectors(s,r),o=(d-f)/(d-f+(h-g)),t.copy(r).addScaledVector(vu,o);let p=1/(m+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(Jr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=gh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fc(a,s,e+1/3),this.g=Fc(a,s,e),this.b=Fc(a,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return pt.workingToColorSpace(yn.copy(this),e),Math.round(ot(yn.r*255,0,255))*65536+Math.round(ot(yn.g*255,0,255))*256+Math.round(ot(yn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,s=yn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=jt){pt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ia);let n=Ys(Gi.h,ia.h,t),r=Ys(Gi.s,ia.s,t),s=Ys(Gi.l,ia.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new rt;rt.NAMES=Tf;var Tp=0,pi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=dr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Sa,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new k,ra=new Ve,Ap=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}};var to=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=0,Xn=new nt,Bc=new Qt,Kr=new k,Fn=new qn,Gs=new qn,un=new k,Et=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?no:to)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Fn.min,Gs.min),Fn.expandByPoint(un),un.addVectors(Fn.max,Gs.max),Fn.expandByPoint(un)):(Fn.expandByPoint(Gs.min),Fn.expandByPoint(Gs.max))}Fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(e,c),un.add(Kr)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let c=new k,f=new k,d=new k,u=new Ve,h=new Ve,g=new Ve,x=new k,m=new k;function p(I,M,T){c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),u.fromBufferAttribute(s,I),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,T),f.sub(c),d.sub(c),h.sub(u),g.sub(u);let N=1/(h.x*g.y-g.x*h.y);isFinite(N)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(N),m.copy(d).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(N),o[I].add(x),o[M].add(x),o[T].add(x),l[I].add(m),l[M].add(m),l[T].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,M=b.length;I<M;++I){let T=b[I],N=T.start,W=T.count;for(let Y=N,$=N+W;Y<$;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let S=new k,v=new k,R=new k,E=new k;function C(I){R.fromBufferAttribute(r,I),E.copy(R);let M=o[I];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(E,M);let N=v.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,N)}for(let I=0,M=b.length;I<M;++I){let T=b[I],N=T.start,W=T.count;for(let Y=N,$=N+W;Y<$;Y+=3)C(e.getX(Y+0)),C(e.getX(Y+1)),C(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,f=new k,d=new k;if(e)for(let u=0,h=e.count;u<h;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),h=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let p=0;p<f;p++)u[g++]=c[h++]}return new Lt(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],h=e(u,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let h=c[d];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],d=s[c];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new nt,hr=new hs,sa=new Yn,Mu=new k,oa=new k,aa=new k,la=new k,Oc=new k,ca=new k,bu=new k,ha=new k,Ht=class extends Qt{constructor(e=new Et,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],d=s[l];f!==0&&(Oc.fromBufferAttribute(d,e),a?ca.addScaledVector(Oc,f):ca.addScaledVector(Oc.sub(t),f))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),hr.copy(e.ray).recast(e.near),!(sa.containsPoint(hr.origin)===!1&&(hr.intersectSphere(sa,Mu)===null||hr.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(s).invert(),hr.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=b,R=S;v<R;v+=3){let E=o.getX(v),C=o.getX(v+1),I=o.getX(v+2);r=ua(this,p,e,n,c,f,d,E,C,I),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);r=ua(this,a,e,n,c,f,d,b,S,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=b,R=S;v<R;v+=3){let E=v,C=v+1,I=v+2;r=ua(this,p,e,n,c,f,d,E,C,I),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let b=m,S=m+1,v=m+2;r=ua(this,a,e,n,c,f,d,b,S,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Cp(i,e,t,n,r,s,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ii,o),l===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,oa),i.getVertexPosition(l,aa),i.getVertexPosition(c,la);let f=Cp(i,e,t,n,oa,aa,la,bu);if(f){let d=new k;Wi.getBarycoord(bu,oa,aa,la,d),r&&(f.uv=Wi.getInterpolatedAttribute(r,o,l,c,d,new Ve)),s&&(f.uv1=Wi.getInterpolatedAttribute(s,o,l,c,d,new Ve)),a&&(f.normal=Wi.getInterpolatedAttribute(a,o,l,c,d,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Wi.getNormal(oa,aa,la,u.normal),f.face=u,f.barycoord=d}return f}var Yi=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function g(x,m,p,b,S,v,R,E,C,I,M){let T=v/C,N=R/I,W=v/2,Y=R/2,$=E/2,ne=C+1,J=I+1,ce=0,q=0,re=new k;for(let ye=0;ye<J;ye++){let ae=ye*N-Y;for(let Se=0;Se<ne;Se++){let qe=Se*T-W;re[x]=qe*b,re[m]=ae*S,re[p]=$,c.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=E>0?1:-1,f.push(re.x,re.y,re.z),d.push(Se/C),d.push(1-ye/I),ce+=1}}for(let ye=0;ye<I;ye++)for(let ae=0;ae<C;ae++){let Se=u+ae+ne*ye,qe=u+ae+ne*(ye+1),je=u+(ae+1)+ne*(ye+1),Te=u+(ae+1)+ne*ye;l.push(Se,qe,Te),l.push(qe,je,Te),q+=6}o.addGroup(h,q,M),h+=q,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let r in n)e[r]=n[r]}return e}function Rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Af={clone:Sr,merge:bn},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},io=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new k,Su=new Ve,wu=new Ve,sn=class extends io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Su,wu),t.subVectors(wu,Su)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Qr=1,Ra=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(jr,Qr,e,t);r.layers=this.layers,this.add(r);let s=new sn(jr,Qr,e,t);s.layers=this.layers,this.add(s);let a=new sn(jr,Qr,e,t);a.layers=this.layers,this.add(a);let o=new sn(jr,Qr,e,t);o.layers=this.layers,this.add(o);let l=new sn(jr,Qr,e,t);l.layers=this.layers,this.add(l);let c=new sn(jr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,u,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Mn{constructor(e=[],t=yr,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Yi(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Di});s.uniforms.tEquirect.value=t;let a=new Ht(r,s),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=ni),new Ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},di=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&u>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pa=class extends Mn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=In,f=In,d,u){super(null,a,o,l,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends Lt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new nt,Tu=new nt,fa=[],Au=new qn,Dp=new nt,Hs=new Ht,Ws=new Yn,gr=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Au.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Ws.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,es),Tu.multiplyMatrices(n,es),Hs.matrixWorld=Tu,Hs.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){let l=fa[a];l.instanceId=s,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(r*this.count),r,this.count,ul,oi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kc=new k,Up=new k,Np=new it,fi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kc.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Np.getNormalMatrix(e),r=this.coplanarPoint(kc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new Yn,Fp=new Ve(.5,.5),da=new k,Ji=class{constructor(e=new fi,t=new fi,n=new fi,r=new fi,s=new fi,a=new fi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],d=s[5],u=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],b=s[12],S=s[13],v=s[14],R=s[15];if(r[0].setComponents(c-a,h-f,p-g,R-b).normalize(),r[1].setComponents(c+a,h+f,p+g,R+b).normalize(),r[2].setComponents(c+o,h+d,p+x,R+S).normalize(),r[3].setComponents(c-o,h-d,p-x,R-S).normalize(),n)r[4].setComponents(l,u,m,v).normalize(),r[5].setComponents(c-l,h-u,p-m,R-v).normalize();else if(r[4].setComponents(c-l,h-u,p-m,R-v).normalize(),t===ti)r[5].setComponents(c+l,h+u,p+m,R+v).normalize();else if(t===js)r[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Fp.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new k,Da=new k,Eu=new nt,Xs=new hs,pa=new Yn,zc=new k,Cu=new k,Ua=class extends Qt{constructor(e=new Et,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)La.fromBufferAttribute(t,r-1),Da.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=La.distanceTo(Da);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Eu.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Eu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=c){let p=f.getX(x),b=f.getX(x+1),S=ma(this,e,Xs,l,p,b,x);S&&t.push(S)}if(this.isLineLoop){let x=f.getX(g-1),m=f.getX(h),p=ma(this,e,Xs,l,x,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=c){let p=ma(this,e,Xs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ma(this,e,Xs,l,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ma(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(La.fromBufferAttribute(o,r),Da.fromBufferAttribute(o,s),t.distanceSqToSegment(La,Da,zc,Cu)>n)return;zc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zc);if(!(c<e.near||c>e.far))return{distance:c,point:Cu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ru=new k,Iu=new k,oo=class extends Ua{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ru.fromBufferAttribute(t,r),Iu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ru.distanceTo(Iu);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pu=new nt,$c=new hs,ga=new Yn,xa=new k,ao=class extends Qt{constructor(e=new Et,t=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;Pu.copy(r).invert(),$c.copy(e.ray).applyMatrix4(Pu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=u,x=h;g<x;g++){let m=c.getX(g);xa.fromBufferAttribute(d,m),Lu(xa,m,l,r,e,t,this)}}else{let u=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let g=u,x=h;g<x;g++)xa.fromBufferAttribute(d,g),Lu(xa,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Lu(i,e,t,n,r,s,a){let o=$c.distanceSqToPoint(i);if(o<t){let l=new k;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Li=class extends Mn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends Mn{constructor(e,t,n=Qi,r,s,a,o=In,l=In,c,f=ss,d=1){if(f!==ss&&f!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},co=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ms=class i extends Et{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],u=[],h=[],g=0,x=[],m=n/2,p=0;b(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function b(){let v=new k,R=new k,E=0,C=(t-e)/n;for(let I=0;I<=s;I++){let M=[],T=I/s,N=T*(t-e)+e;for(let W=0;W<=r;W++){let Y=W/r,$=Y*l+o,ne=Math.sin($),J=Math.cos($);R.x=N*ne,R.y=-T*n+m,R.z=N*J,d.push(R.x,R.y,R.z),v.set(ne,C,J).normalize(),u.push(v.x,v.y,v.z),h.push(Y,1-T),M.push(g++)}x.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let T=x[M][I],N=x[M+1][I],W=x[M+1][I+1],Y=x[M][I+1];(e>0||M!==0)&&(f.push(T,N,Y),E+=3),(t>0||M!==s-1)&&(f.push(N,W,Y),E+=3)}c.addGroup(p,E,0),p+=E}function S(v){let R=g,E=new Ve,C=new k,I=0,M=v===!0?e:t,T=v===!0?1:-1;for(let W=1;W<=r;W++)d.push(0,m*T,0),u.push(0,T,0),h.push(.5,.5),g++;let N=g;for(let W=0;W<=r;W++){let $=W/r*l+o,ne=Math.cos($),J=Math.sin($);C.x=M*J,C.y=m*T,C.z=M*ne,d.push(C.x,C.y,C.z),u.push(0,T,0),E.x=ne*.5+.5,E.y=J*.5*T+.5,h.push(E.x,E.y),g++}for(let W=0;W<r;W++){let Y=R+W,$=N+W;v===!0?f.push($,$+1,Y):f.push($+1,$,Y),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class i extends ms{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class i extends Et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),f(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let S=new k,v=new k,R=new k;for(let E=0;E<t.length;E+=3)h(t[E+0],S),h(t[E+1],v),h(t[E+2],R),l(S,v,R,b)}function l(b,S,v,R){let E=R+1,C=[];for(let I=0;I<=E;I++){C[I]=[];let M=b.clone().lerp(v,I/E),T=S.clone().lerp(v,I/E),N=E-I;for(let W=0;W<=N;W++)W===0&&I===E?C[I][W]=M:C[I][W]=M.clone().lerp(T,W/N)}for(let I=0;I<E;I++)for(let M=0;M<2*(E-I)-1;M++){let T=Math.floor(M/2);M%2===0?(u(C[I][T+1]),u(C[I+1][T]),u(C[I][T])):(u(C[I][T+1]),u(C[I+1][T+1]),u(C[I+1][T]))}}function c(b){let S=new k;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(b),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function f(){let b=new k;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];let v=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;a.push(v,1-R)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let S=a[b+0],v=a[b+2],R=a[b+4],E=Math.max(S,v,R),C=Math.min(S,v,R);E>.9&&C<.1&&(S<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function h(b,S){let v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){let b=new k,S=new k,v=new k,R=new k,E=new Ve,C=new Ve,I=new Ve;for(let M=0,T=0;M<s.length;M+=9,T+=6){b.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),E.set(a[T+0],a[T+1]),C.set(a[T+2],a[T+3]),I.set(a[T+4],a[T+5]),R.copy(b).add(S).add(v).divideScalar(3);let N=m(R);x(E,T+0,b,N),x(C,T+2,S,N),x(I,T+4,v,N)}}function x(b,S,v,R){R<0&&b.x===1&&(a[S]=b.x-1),v.x===0&&v.z===0&&(a[S]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},uo=class i extends Na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let f=n[r],u=n[r+1]-f,h=(a-f)/u;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ve:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],a=[],o=new k,l=new nt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new k)}s[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ot(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ot(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends Zn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ve){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*f-h*d+this.aX,c=u*d+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends fo{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,d){let u=(a-s)/c-(o-s)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,h*=f,r(a,o,u,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var _a=new k,Vc=new vh,Gc=new vh,Hc=new vh,ri=class extends Zn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(_a.subVectors(r[0],r[1]).add(r[0]),c=_a);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(_a.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(f),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vc.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,x,m),Gc.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,x,m),Hc.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),Gc.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),Hc.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return n.set(Vc.calc(l),Gc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Bp(i,e){let t=1-i;return t*t*e}function Op(i,e){return 2*(1-i)*i*e}function kp(i,e){return i*i*e}function Zs(i,e,t,n){return Bp(i,e)+Op(i,t)+kp(i,n)}function zp(i,e){let t=1-i;return t*t*t*e}function Vp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Hp(i,e){return i*i*i*e}function Js(i,e,t,n,r){return zp(i,e)+Vp(i,t)+Gp(i,n)+Hp(i,r)}var Ba=class extends Zn{constructor(e=new Ve,t=new Ve,n=new Ve,r=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ve){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,r.x,s.x,a.x,o.x),Js(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Zn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,r.x,s.x,a.x,o.x),Js(e,r.y,s.y,a.y,o.y),Js(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Zn{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Zn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Zn{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Zs(e,r.x,s.x,a.x),Zs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Zn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Zs(e,r.x,s.x,a.x),Zs(e,r.y,s.y,a.y),Zs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Du(o,l.x,c.x,f.x,d.x),Du(o,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ve().fromArray(r))}return this}},Wp=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:ri,CubicBezierCurve:Ba,CubicBezierCurve3:Oa,EllipseCurve:fo,LineCurve:ka,LineCurve3:za,QuadraticBezierCurve:Va,QuadraticBezierCurve3:po,SplineCurve:Ga});var mo=class i extends Et{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],f=1/t,d=new k,u=new Ve,h=new k,g=new k,x=new k,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let b=0;b<=t;b++){let S=n+b*f*r,v=Math.sin(S),R=Math.cos(S);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*R,a.push(d.x,d.y,d.z),u.x=b/t,u.y=E/(e.length-1),o.push(u.x,u.y);let C=l[3*E+0]*v,I=l[3*E+1],M=l[3*E+0]*R;c.push(C,I,M)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let v=S+b*e.length,R=v,E=v+e.length,C=v+e.length+1,I=v+1;s.push(R,E,I),s.push(C,I,E)}this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Wt=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,d=e/o,u=t/l,h=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let b=p*u-a;for(let S=0;S<c;S++){let v=S*d-s;g.push(v,-b,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let S=b+c*p,v=b+c*(p+1),R=b+1+c*(p+1),E=b+1+c*p;h.push(S,v,E),h.push(v,R,E)}this.setIndex(h),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},go=class i extends Et{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/r,h=new k,g=new Ve;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*a;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,f.push(g.x,g.y)}d+=u}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,S=b,v=b+n+1,R=b+n+2,E=b+1;o.push(S,v,E),o.push(v,R,E)}}this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var mi=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new k,u=new k,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let E=R/t;d.x=-e*Math.cos(r+E*s)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(r+E*s)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(E+v,1-S),b.push(c++)}f.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let S=f[p][b+1],v=f[p][b],R=f[p+1][b],E=f[p+1][b+1];(p!==0||a>0)&&h.push(S,v,E),(p!==n-1||l<Math.PI)&&h.push(v,R,E)}this.setIndex(h),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class i extends Et{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],f=new k,d=new k,u=new k;for(let h=0;h<=n;h++)for(let g=0;g<=r;g++){let x=g/r*s,m=h/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(d,f).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,b=(r+1)*h+g;a.push(x,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xo=class i extends Et{constructor(e=new po(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Ve,f=new k,d=[],u=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),b(),p()}function m(S){f=e.getPointAt(S/t,f);let v=a.normals[S],R=a.binormals[S];for(let E=0;E<=r;E++){let C=E/r*Math.PI*2,I=Math.sin(C),M=-Math.cos(C);l.x=M*v.x+I*R.x,l.y=M*v.y+I*R.y,l.z=M*v.z+I*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let v=1;v<=r;v++){let R=(r+1)*(S-1)+(v-1),E=(r+1)*S+(v-1),C=(r+1)*S+v,I=(r+1)*(S-1)+v;g.push(R,E,I),g.push(E,C,I)}}function b(){for(let S=0;S<=t;S++)for(let v=0;v<=r;v++)c.x=S/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xr=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_r=class extends xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gs=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends vr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:s=e,o=2*t-n;break;case Yc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,l=2*n-t;break;case Yc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let R=0;R!==o;++R)s[R]=p*a[f+R]+b*a[c+R]+S*a[l+R]+v*a[d+R];return s}},Xa=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(r-t),d=1-f;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*f;return s}},qa=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Xp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ya,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,u=d-n,h=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let h=0;h!==n;++h)t[u+h]=t[d+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ta;var $i=class extends zn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=$s;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Ya.prototype.ValueTypeName="color";var Za=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Za.prototype.ValueTypeName="number";var Ja=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},_o=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends zn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=$s;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName="vector";var Ma={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ka=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ef=new Ka,xs=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts=new WeakMap,ja=class extends xs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ma.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=ts.get(a);d===void 0&&(d=[],ts.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=as("img");function l(){f(),t&&t(this);let d=ts.get(this)||[];for(let u=0;u<d.length;u++){let h=d[u];h.onLoad&&h.onLoad(this)}ts.delete(this),s.manager.itemEnd(e)}function c(d){f(),r&&r(d),Ma.remove(`image:${e}`);let u=ts.get(this)||[];for(let h=0;h<u.length;h++){let g=u[h];g.onError&&g.onError(d)}ts.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ma.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var vo=class extends xs{constructor(e){super(e)}load(e,t,n,r){let s=new Mn,a=new ja(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},yo=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mo=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wc=new nt,Uu=new k,Nu=new k,Kc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bo=class extends io{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends Kc{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yh="\\[\\]\\.:\\/",qp=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",Yp="[^"+yh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),jp=new RegExp("^"+Zp+Jp+$p+Kp+"$"),Qp=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let r=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Qp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Qc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);function bh(i,e,t,n){let r=e0(n);switch(t){case ch:return i*e;case ul:return i*e/r.components*r.byteLength;case fl:return i*e/r.components*r.byteLength;case uh:return i*e*2/r.components*r.byteLength;case dl:return i*e*2/r.components*r.byteLength;case hh:return i*e*3/r.components*r.byteLength;case Jn:return i*e*4/r.components*r.byteLength;case pl:return i*e*4/r.components*r.byteLength;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(i){switch(i){case si:case sh:return{byteLength:1,components:1};case ys:case oh:case Ms:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Qi:case ll:case oi:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function a0(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((h,g)=>h.start-g.start);let u=0;for(let h=1;h<d.length;h++){let g=d[u],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let h=0,g=d.length;h<g;h++){let x=d[h];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,P0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,D0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,om=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,am=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ag=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:E0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:F0,emissivemap_pars_fragment:B0,colorspace_fragment:O0,colorspace_pars_fragment:k0,envmap_fragment:z0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:em,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:$0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:rm,lights_physical_fragment:sm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:lm,lights_fragment_end:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:ym,morphcolor_vertex:Mm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:wm,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Em,normal_pars_vertex:Cm,normal_vertex:Rm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Um,opaque_fragment:Nm,packing:Fm,premultiplied_alpha_fragment:Bm,project_vertex:Om,dithering_fragment:km,dithering_pars_fragment:zm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:Jm,skinnormal_vertex:$m,specularmap_fragment:Km,specularmap_pars_fragment:jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:eg,transmission_fragment:tg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:rg,uv_vertex:sg,worldpos_vertex:og,background_vert:ag,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distanceRGBA_vert:mg,distanceRGBA_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Eg,meshnormal_frag:Cg,meshphong_vert:Rg,meshphong_frag:Ig,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ug,points_vert:Ng,points_frag:Fg,shadow_vert:Bg,shadow_frag:Og,sprite_vert:kg,sprite_frag:zg},Ie={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},_i={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Wl={r:0,b:0,g:0},wr=new ii,Vg=new nt;function Gg(i,e,t,n,r,s,a){let o=new rt(0),l=s===!0?0:1,c,f,d=null,u=0,h=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,R=g(S);R===null?p(o,l):R&&R.isColor&&(p(R,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===To)?(f===void 0&&(f=new Ht(new Yi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Sr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(wr)),f.material.toneMapped=pt.getTransfer(R.colorSpace)!==wt,(d!==R||u!==R.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,d=R,u=R.version,h=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ht(new Wt(2,2),new kn({name:"BackgroundMaterial",uniforms:Sr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pt.getTransfer(R.colorSpace)!==wt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Wl,_h(i)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,v,a)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:x,addToRenderList:m,dispose:b}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(T,N,W,Y,$){let ne=!1,J=d(Y,W,N);s!==J&&(s=J,c(s.object)),ne=h(T,Y,W,$),ne&&g(T,Y,W,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,v(T,N,W,Y),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function f(T){return i.deleteVertexArray(T)}function d(T,N,W){let Y=W.wireframe===!0,$=n[T.id];$===void 0&&($={},n[T.id]=$);let ne=$[N.id];ne===void 0&&(ne={},$[N.id]=ne);let J=ne[Y];return J===void 0&&(J=u(l()),ne[Y]=J),J}function u(T){let N=[],W=[],Y=[];for(let $=0;$<t;$++)N[$]=0,W[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:Y,object:T,attributes:{},index:null}}function h(T,N,W,Y){let $=s.attributes,ne=N.attributes,J=0,ce=W.getAttributes();for(let q in ce)if(ce[q].location>=0){let ye=$[q],ae=ne[q];if(ae===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),ye===void 0||ye.attribute!==ae||ae&&ye.data!==ae.data)return!0;J++}return s.attributesNum!==J||s.index!==Y}function g(T,N,W,Y){let $={},ne=N.attributes,J=0,ce=W.getAttributes();for(let q in ce)if(ce[q].location>=0){let ye=ne[q];ye===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor));let ae={};ae.attribute=ye,ye&&ye.data&&(ae.data=ye.data),$[q]=ae,J++}s.attributes=$,s.attributesNum=J,s.index=Y}function x(){let T=s.newAttributes;for(let N=0,W=T.length;N<W;N++)T[N]=0}function m(T){p(T,0)}function p(T,N){let W=s.newAttributes,Y=s.enabledAttributes,$=s.attributeDivisors;W[T]=1,Y[T]===0&&(i.enableVertexAttribArray(T),Y[T]=1),$[T]!==N&&(i.vertexAttribDivisor(T,N),$[T]=N)}function b(){let T=s.newAttributes,N=s.enabledAttributes;for(let W=0,Y=N.length;W<Y;W++)N[W]!==T[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function S(T,N,W,Y,$,ne,J){J===!0?i.vertexAttribIPointer(T,N,W,$,ne):i.vertexAttribPointer(T,N,W,Y,$,ne)}function v(T,N,W,Y){x();let $=Y.attributes,ne=W.getAttributes(),J=N.defaultAttributeValues;for(let ce in ne){let q=ne[ce];if(q.location>=0){let re=$[ce];if(re===void 0&&(ce==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),ce==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),re!==void 0){let ye=re.normalized,ae=re.itemSize,Se=e.get(re);if(Se===void 0)continue;let qe=Se.buffer,je=Se.type,Te=Se.bytesPerElement,Q=je===i.INT||je===i.UNSIGNED_INT||re.gpuType===ll;if(re.isInterleavedBufferAttribute){let ee=re.data,_e=ee.stride,Ae=re.offset;if(ee.isInstancedInterleavedBuffer){for(let Re=0;Re<q.locationSize;Re++)p(q.location+Re,ee.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Re=0;Re<q.locationSize;Re++)m(q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Re=0;Re<q.locationSize;Re++)S(q.location+Re,ae/q.locationSize,je,ye,_e*Te,(Ae+ae/q.locationSize*Re)*Te,Q)}else{if(re.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)p(q.location+ee,re.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<q.locationSize;ee++)m(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ee=0;ee<q.locationSize;ee++)S(q.location+ee,ae/q.locationSize,je,ye,ae*Te,ae/q.locationSize*ee*Te,Q)}}else if(J!==void 0){let ye=J[ce];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(q.location,ye);break;case 3:i.vertexAttrib3fv(q.location,ye);break;case 4:i.vertexAttrib4fv(q.location,ye);break;default:i.vertexAttrib1fv(q.location,ye)}}}}b()}function R(){I();for(let T in n){let N=n[T];for(let W in N){let Y=N[W];for(let $ in Y)f(Y[$].object),delete Y[$];delete N[W]}delete n[T]}}function E(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let W in N){let Y=N[W];for(let $ in Y)f(Y[$].object),delete Y[$];delete N[W]}delete n[T.id]}function C(T){for(let N in n){let W=n[N];if(W[T.id]===void 0)continue;let Y=W[T.id];for(let $ in Y)f(Y[$].object),delete Y[$];delete W[T.id]}}function I(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Wg(i,e,t){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let h=0;for(let g=0;g<d;g++)h+=f[g];t.update(h,n,1)}function l(c,f,d,u){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],f[g],u[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x]*u[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Jn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==oi&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function qg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new fi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let h=d.length!==0||u||n!==0||r;return r=u,n=d.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,h){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{let b=s?0:n,S=b*4,v=p.clippingState||null;l.value=v,v=f(g,u,S,h);for(let R=0;R!==S;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,h,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=h+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=h;S!==x;++S,v+=4)a.copy(d[S]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Yg(i){let e=new WeakMap;function t(a,o){return o===br?a.mapping=yr:o===al&&(a.mapping=Mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===br||o===al)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ia(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var As=4,Cf=[.125,.215,.35,.446,.526,.582],Er=20,Sh=new bo,Rf=new rt,wh=null,Th=0,Ah=0,Eh=!1,Ar=(1+Math.sqrt(5))/2,Ts=1/Ar,If=[new k(-Ar,Ts,0),new k(Ar,Ts,0),new k(-Ts,0,Ar),new k(Ts,0,Ar),new k(0,Ar,-Ts),new k(0,Ar,Ts),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Zg=new k,Yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Zg}=s;wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wh,Th,Ah),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ms,format:Jn,colorSpace:mr,depthBuffer:!1},r=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jg(s)),this._blurMaterial=$g(s,e,t)}return r}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Sh)}_sceneToCubeUV(e,t,n,r,s){let l=new sn(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Rf),d.toneMapping=Ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let x=new Pt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new Ht(new Yi,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Rf),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[S],s.y,s.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[S]));let R=this._cubeSize;Xl(r,v*R,S>2?R:0,R,R),d.setRenderTarget(r),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===yr||e.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Xl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=If[(r-s-1)%If.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Ht(this._lodPlanes[r],c),u=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Er-1),x=s/g,m=isFinite(s)?1+Math.floor(f*x):Er;m>Er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let p=[],b=0;for(let C=0;C<Er;++C){let I=C/x,M=Math.exp(-I*I/2);p.push(M),C===0?b+=M:C<m&&(b+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let v=this._sizeLods[r],R=3*v*(r>S-As?r-S+As:0),E=4*(this._cubeSize-v);Xl(t,R,E,3*v,2*v),l.setRenderTarget(t),l.render(d,Sh)}};function Jg(i){let e=[],t=[],n=[],r=i,s=i-As+1+Cf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-As?l=Cf[a-i+As-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*h),S=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let E=0;E<h;E++){let C=E%3*2/3-1,I=E>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(M,x*g*E),S.set(u,m*g*E);let T=[E,E,E,E,E,E];v.set(T,p*g*E)}let R=new Et;R.setAttribute("position",new Lt(b,x)),R.setAttribute("uv",new Lt(S,m)),R.setAttribute("faceIndex",new Lt(v,p)),e.push(R),r>As&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(i,e,t){let n=new On(i,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function $g(i,e,t){let n=new Float32Array(Er),r=new k(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Lf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Df(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Bh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===br||l===al,f=l===yr||l===Mr;if(c||f){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Yl(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let h=o.image;return c&&h&&h.height>0||f&&h&&r(h)?(t===null&&(t=new Yl(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Qg(i,e,t,n){let r={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let h=s.get(u);h&&(e.remove(h),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let h in u)e.update(u[h],i.ARRAY_BUFFER)}function c(d){let u=[],h=d.index,g=d.attributes.position,x=0;if(h!==null){let b=h.array;x=h.version;for(let S=0,v=b.length;S<v;S+=3){let R=b[S+0],E=b[S+1],C=b[S+2];u.push(R,E,E,C,C,R)}}else if(g!==void 0){let b=g.array;x=g.version;for(let S=0,v=b.length/3-1;S<v;S+=3){let R=S+0,E=S+1,C=S+2;u.push(R,E,E,C,C,R)}}else return;let m=new(xh(u)?no:to)(u,1);m.version=x;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function f(d){let u=s.get(d);if(u){let h=d.index;h!==null&&u.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function ex(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,s,u*a),t.update(h,n,1)}function c(u,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,u*a,g),t.update(h,n,g))}function f(u,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function d(u,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,u,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=h[b]*x[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function tx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function nx(i,e,t){let n=new WeakMap,r=new Ot;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==d){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*R*4*d),C=new Qs(E,v,R,d);C.type=oi,C.needsUpdate=!0;let I=S*4;for(let T=0;T<d;T++){let N=m[T],W=p[T],Y=b[T],$=v*R*4*T;for(let ne=0;ne<N.count;ne++){let J=ne*I;h===!0&&(r.fromBufferAttribute(N,ne),E[$+J+0]=r.x,E[$+J+1]=r.y,E[$+J+2]=r.z,E[$+J+3]=0),g===!0&&(r.fromBufferAttribute(W,ne),E[$+J+4]=r.x,E[$+J+5]=r.y,E[$+J+6]=r.z,E[$+J+7]=0),x===!0&&(r.fromBufferAttribute(Y,ne),E[$+J+8]=r.x,E[$+J+9]=r.y,E[$+J+10]=r.z,E[$+J+11]=Y.itemSize===4?r.w:1)}}u={count:d,texture:C,size:new Ve(v,R)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function ix(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var jf=new Mn,Uf=new lo(1,1),Qf=new Qs,ed=new Ca,td=new ro,Nf=[],Ff=[],Bf=new Float32Array(16),Of=new Float32Array(9),kf=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Nf[r];if(s===void 0&&(s=new Float32Array(r),Nf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),an(t,n)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),an(t,n)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),an(t,n)}}function ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function vx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=dh,s=Uf):s=jf,t.setTexture2D(e||s,r)}function yx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ed,r)}function Mx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||td,r)}function bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Qf,r)}function Sx(i){switch(i){case 5126:return rx;case 35664:return sx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Tx(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ex(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Cx(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rx(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ix(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Px(i,e){i.uniform1iv(this.addr,e)}function Lx(i,e){i.uniform2iv(this.addr,e)}function Dx(i,e){i.uniform3iv(this.addr,e)}function Ux(i,e){i.uniform4iv(this.addr,e)}function Nx(i,e){i.uniform1uiv(this.addr,e)}function Fx(i,e){i.uniform2uiv(this.addr,e)}function Bx(i,e){i.uniform3uiv(this.addr,e)}function Ox(i,e){i.uniform4uiv(this.addr,e)}function kx(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||jf,s[a])}function zx(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ed,s[a])}function Vx(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||td,s[a])}function Gx(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Qf,s[a])}function Hx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Ex;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Bx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function zf(i,e){i.seq.push(e),i.map[e.id]=e}function Wx(i,e,t){let n=i.name,r=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),a=Ch.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zf(t,c===void 0?new Rh(o,i,e):new Ih(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ph(o),zf(t,d)),t=d}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Wx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xx=37297,qx=0;function Yx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gf=new it;function Zx(i){pt._getMatrix(Gf,pt.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Yx(i.getShaderSource(e),o)}else return s}function Jx(i,e){let t=Zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $x(i,e){let t;switch(e){case of:t="Linear";break;case af:t="Reinhard";break;case lf:t="Cineon";break;case cf:t="ACESFilmic";break;case uf:t="AgX";break;case ff:t="Neutral";break;case hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new k;function Kx(){pt.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Qx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Po(i){return i!==""}function Wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(t1,i1)}var n1=new Map;function i1(i,e){let t=at[e];if(t===void 0){let n=n1.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(r1,s1)}function s1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function o1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===So?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function a1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case Mr:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function c1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ih:e="ENVMAP_BLENDING_MULTIPLY";break;case rf:e="ENVMAP_BLENDING_MIX";break;case sf:e="ENVMAP_BLENDING_ADD";break}return e}function h1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function u1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=o1(t),c=a1(t),f=l1(t),d=c1(t),u=h1(t),h=jx(t),g=Qx(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(m=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?at.tonemapping_pars_fragment:"",t.toneMapping!==Ui?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=Lh(a),a=Wf(a,t),a=Xf(a,t),o=Lh(o),o=Wf(o,t),o=Xf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+a,v=b+p+o,R=Vf(r,r.VERTEX_SHADER,S),E=Vf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,R),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(N){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(x)||"",Y=r.getShaderInfoLog(R)||"",$=r.getShaderInfoLog(E)||"",ne=W.trim(),J=Y.trim(),ce=$.trim(),q=!0,re=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,E);else{let ye=Hf(r,R,"vertex"),ae=Hf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ne+`
`+ye+`
`+ae)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(J===""||ce==="")&&(re=!1);re&&(N.diagnostics={runnable:q,programLog:ne,vertexShader:{log:J,prefix:m},fragmentShader:{log:ce,prefix:p}})}r.deleteShader(R),r.deleteShader(E),I=new Es(r,x),M=e1(r,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,Xx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var f1=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}};function d1(i,e,t,n,r,s,a){let o=new eo,l=new Dh,c=new Set,f=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,T,N,W,Y){let $=W.fog,ne=Y.geometry,J=M.isMeshStandardMaterial?W.environment:null,ce=(M.isMeshStandardMaterial?t:e).get(M.envMap||J),q=ce&&ce.mapping===To?ce.image.height:null,re=g[M.type];M.precision!==null&&(h=r.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let ye=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ae=ye!==void 0?ye.length:0,Se=0;ne.morphAttributes.position!==void 0&&(Se=1),ne.morphAttributes.normal!==void 0&&(Se=2),ne.morphAttributes.color!==void 0&&(Se=3);let qe,je,Te,Q;if(re){let ct=_i[re];qe=ct.vertexShader,je=ct.fragmentShader}else qe=M.vertexShader,je=M.fragmentShader,l.update(M),Te=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let ee=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ae=Y.isInstancedMesh===!0,Re=Y.isBatchedMesh===!0,Qe=!!M.map,vt=!!M.matcap,U=!!ce,tt=!!M.aoMap,he=!!M.lightMap,P=!!M.bumpMap,w=!!M.normalMap,O=!!M.displacementMap,L=!!M.emissiveMap,te=!!M.metalnessMap,Ne=!!M.roughnessMap,F=M.anisotropy>0,y=M.clearcoat>0,_=M.dispersion>0,B=M.iridescence>0,G=M.sheen>0,se=M.transmission>0,Z=F&&!!M.anisotropyMap,pe=y&&!!M.clearcoatMap,fe=y&&!!M.clearcoatNormalMap,Ce=y&&!!M.clearcoatRoughnessMap,Fe=B&&!!M.iridescenceMap,ge=B&&!!M.iridescenceThicknessMap,be=G&&!!M.sheenColorMap,ze=G&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,we=!!M.specularColorMap,Ke=!!M.specularIntensityMap,V=se&&!!M.transmissionMap,me=se&&!!M.thicknessMap,Me=!!M.gradientMap,De=!!M.alphaMap,de=M.alphaTest>0,le=!!M.alphaHash,Le=!!M.extensions,$e=Ui;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&($e=i.toneMapping);let dt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:qe,fragmentShader:je,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Re,batchingColor:Re&&Y._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&Y.instanceColor!==null,instancingMorph:Ae&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:mr,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:vt,envMap:U,envMapMode:U&&ce.mapping,envMapCubeUVHeight:q,aoMap:tt,lightMap:he,bumpMap:P,normalMap:w,displacementMap:u&&O,emissiveMap:L,normalMapObjectSpace:w&&M.normalMapType===mf,normalMapTangentSpace:w&&M.normalMapType===fh,metalnessMap:te,roughnessMap:Ne,anisotropy:F,anisotropyMap:Z,clearcoat:y,clearcoatMap:pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:B,iridescenceMap:Fe,iridescenceThicknessMap:ge,sheen:G,sheenColorMap:be,sheenRoughnessMap:ze,specularMap:Oe,specularColorMap:we,specularIntensityMap:Ke,transmission:se,transmissionMap:V,thicknessMap:me,gradientMap:Me,opaque:M.transparent===!1&&M.blending===dr&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:de,alphaHash:le,combine:M.combine,mapUv:Qe&&x(M.map.channel),aoMapUv:tt&&x(M.aoMap.channel),lightMapUv:he&&x(M.lightMap.channel),bumpMapUv:P&&x(M.bumpMap.channel),normalMapUv:w&&x(M.normalMap.channel),displacementMapUv:O&&x(M.displacementMap.channel),emissiveMapUv:L&&x(M.emissiveMap.channel),metalnessMapUv:te&&x(M.metalnessMap.channel),roughnessMapUv:Ne&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:pe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(M.sheenRoughnessMap.channel),specularMapUv:Oe&&x(M.specularMap.channel),specularColorMapUv:we&&x(M.specularColorMap.channel),specularIntensityMapUv:Ke&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:me&&x(M.thicknessMap.channel),alphaMapUv:De&&x(M.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(w||F),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ne.attributes.uv&&(Qe||De),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:Y.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Se,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&pt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:L&&M.emissiveMap.isVideoTexture===!0&&pt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)T.push(N),T.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(b(T,M),S(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function b(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function S(M,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let T=g[M.type],N;if(T){let W=_i[T];N=Af.clone(W.uniforms)}else N=M.uniforms;return N}function R(M,T){let N;for(let W=0,Y=f.length;W<Y;W++){let $=f[W];if($.cacheKey===T){N=$,++N.usedTimes;break}}return N===void 0&&(N=new u1(i,T,M,s),f.push(N)),N}function E(M){if(--M.usedTimes===0){let T=f.indexOf(M);f[T]=f[f.length-1],f.pop(),M.destroy()}}function C(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:f,dispose:I}}function p1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function m1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,u,h,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:h,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function o(d,u,h,g,x,m){let p=a(d,u,h,g,x,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(d,u,h,g,x,m){let p=a(d,u,h,g,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||m1),n.length>1&&n.sort(u||Zf),r.length>1&&r.sort(u||Zf)}function f(){for(let d=e,u=i.length;d<u;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function g1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Jf,i.set(n,[a])):r>=s.length?(a=new Jf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function x1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new rt};break;case"SpotLight":t={position:new k,direction:new k,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function _1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v1=0;function y1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M1(i){let e=new x1,t=_1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new nt,a=new nt;function o(c){let f=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,b=0,S=0,v=0,R=0,E=0,C=0;c.sort(y1);for(let M=0,T=c.length;M<T;M++){let N=c[M],W=N.color,Y=N.intensity,$=N.distance,ne=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=W.r*Y,d+=W.g*Y,u+=W.b*Y;else if(N.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(N.sh.coefficients[J],Y);C++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ce=N.shadow,q=t.get(N);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,n.directionalShadow[h]=q,n.directionalShadowMap[h]=ne,n.directionalShadowMatrix[h]=N.shadow.matrix,b++}n.directional[h]=J,h++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(W).multiplyScalar(Y),J.distance=$,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[x]=J;let ce=N.shadow;if(N.map&&(n.spotLightMap[R]=N.map,R++,ce.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=ce.matrix,N.castShadow){let q=t.get(N);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=ne,v++}x++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(W).multiplyScalar(Y),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=J,m++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let ce=N.shadow,q=t.get(N);q.shadowIntensity=ce.intensity,q.shadowBias=ce.bias,q.shadowNormalBias=ce.normalBias,q.shadowRadius=ce.radius,q.shadowMapSize=ce.mapSize,q.shadowCameraNear=ce.camera.near,q.shadowCameraFar=ce.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=J,g++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(Y),J.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==h||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.directionalLength=h,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=C,n.version=v1++)}function l(c,f){let d=0,u=0,h=0,g=0,x=0,m=f.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(S.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function $f(i){let e=new M1(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function b1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new $f(i),e.set(r,[o])):s>=a.length?(o=new $f(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function T1(i,e,t){let n=new Ji,r=new Ve,s=new Ve,a=new Ot,o=new gs({depthPacking:Hl}),l=new Ha,c={},f=t.maxTextureSize,d={[Ii]:pn,[pn]:Ii,[_t]:_t},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:S1,fragmentShader:w1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let p=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Di),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Y=p!==xi&&this.type===xi,$=p===xi&&this.type!==xi;for(let ne=0,J=E.length;ne<J;ne++){let ce=E[ne],q=ce.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let re=q.getFrameExtents();if(r.multiply(re),s.copy(q.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,q.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,q.mapSize.y=s.y)),q.map===null||Y===!0||$===!0){let ae=this.type!==xi?{minFilter:In,magFilter:In}:{};q.map!==null&&q.map.dispose(),q.map=new On(r.x,r.y,ae),q.map.texture.name=ce.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ye=q.getViewportCount();for(let ae=0;ae<ye;ae++){let Se=q.getViewport(ae);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),W.viewport(a),q.updateMatrices(ce,ae),n=q.getFrustum(),v(C,I,q.camera,ce,this.type)}q.isPointLightShadow!==!0&&this.type===xi&&b(q,I),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,N)};function b(E,C){let I=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new On(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,I,h,x,null)}function S(E,C,I,M){let T=null,N=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)T=N;else if(T=I.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let W=T.uuid,Y=C.uuid,$=c[W];$===void 0&&($={},c[W]=$);let ne=$[Y];ne===void 0&&(ne=T.clone(),$[Y]=ne,C.addEventListener("dispose",R)),T=ne}if(T.visible=C.visible,T.wireframe=C.wireframe,M===xi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=i.properties.get(T);W.light=I}return T}function v(E,C,I,M,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===xi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let Y=e.update(E),$=E.material;if(Array.isArray($)){let ne=Y.groups;for(let J=0,ce=ne.length;J<ce;J++){let q=ne[J],re=$[q.materialIndex];if(re&&re.visible){let ye=S(E,re,M,T);E.onBeforeShadow(i,E,C,I,Y,ye,q),i.renderBufferDirect(I,null,Y,ye,E,q),E.onAfterShadow(i,E,C,I,Y,ye,q)}}}else if($.visible){let ne=S(E,$,M,T);E.onBeforeShadow(i,E,C,I,Y,ne,null),i.renderBufferDirect(I,null,Y,ne,E,null),E.onAfterShadow(i,E,C,I,Y,ne,null)}}let W=E.children;for(let Y=0,$=W.length;Y<$;Y++)v(W[Y],C,I,M,T)}function R(E){E.target.removeEventListener("dispose",R);for(let I in c){let M=c[I],T=E.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var A1={[el]:tl,[nl]:sl,[il]:ol,[pr]:rl,[tl]:el,[sl]:nl,[ol]:il,[rl]:pr};function E1(i,e){function t(){let V=!1,me=new Ot,Me=null,De=new Ot(0,0,0,0);return{setMask:function(de){Me!==de&&!V&&(i.colorMask(de,de,de,de),Me=de)},setLocked:function(de){V=de},setClear:function(de,le,Le,$e,dt){dt===!0&&(de*=$e,le*=$e,Le*=$e),me.set(de,le,Le,$e),De.equals(me)===!1&&(i.clearColor(de,le,Le,$e),De.copy(me))},reset:function(){V=!1,Me=null,De.set(-1,0,0,0)}}}function n(){let V=!1,me=!1,Me=null,De=null,de=null;return{setReversed:function(le){if(me!==le){let Le=e.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),me=le;let $e=de;de=null,this.setClear($e)}},getReversed:function(){return me},setTest:function(le){le?ee(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(le){Me!==le&&!V&&(i.depthMask(le),Me=le)},setFunc:function(le){if(me&&(le=A1[le]),De!==le){switch(le){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=le}},setLocked:function(le){V=le},setClear:function(le){de!==le&&(me&&(le=1-le),i.clearDepth(le),de=le)},reset:function(){V=!1,Me=null,De=null,de=null,me=!1}}}function r(){let V=!1,me=null,Me=null,De=null,de=null,le=null,Le=null,$e=null,dt=null;return{setTest:function(ct){V||(ct?ee(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(ct){me!==ct&&!V&&(i.stencilMask(ct),me=ct)},setFunc:function(ct,_n,Ln){(Me!==ct||De!==_n||de!==Ln)&&(i.stencilFunc(ct,_n,Ln),Me=ct,De=_n,de=Ln)},setOp:function(ct,_n,Ln){(le!==ct||Le!==_n||$e!==Ln)&&(i.stencilOp(ct,_n,Ln),le=ct,Le=_n,$e=Ln)},setLocked:function(ct){V=ct},setClear:function(ct){dt!==ct&&(i.clearStencil(ct),dt=ct)},reset:function(){V=!1,me=null,Me=null,De=null,de=null,le=null,Le=null,$e=null,dt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,h=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,R=null,E=null,C=new rt(0,0,0),I=0,M=!1,T=null,N=null,W=null,Y=null,$=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ce=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(q)[1]),J=ce>=1):q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),J=ce>=2);let re=null,ye={},ae=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),qe=new Ot().fromArray(ae),je=new Ot().fromArray(Se);function Te(V,me,Me,De){let de=new Uint8Array(4),le=i.createTexture();i.bindTexture(V,le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Me;Le++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}let Q={};Q[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(pr),P(!1),w(eh),ee(i.CULL_FACE),tt(Di);function ee(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function _e(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function Ae(V,me){return d[V]!==me?(i.bindFramebuffer(V,me),d[V]=me,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Re(V,me){let Me=h,De=!1;if(V){Me=u.get(me),Me===void 0&&(Me=[],u.set(me,Me));let de=V.textures;if(Me.length!==de.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Le=de.length;le<Le;le++)Me[le]=i.COLOR_ATTACHMENT0+le;Me.length=de.length,De=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,De=!0);De&&i.drawBuffers(Me)}function Qe(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let vt={[qi]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};vt[Gu]=i.MIN,vt[Hu]=i.MAX;let U={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(V,me,Me,De,de,le,Le,$e,dt,ct){if(V===Di){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),V!==ku){if(V!==m||ct!==M){if((p!==qi||v!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,v=qi),ct)switch(V){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,S=null,R=null,E=null,C.set(0,0,0),I=0,m=V,M=ct}return}de=de||me,le=le||Me,Le=Le||De,(me!==p||de!==v)&&(i.blendEquationSeparate(vt[me],vt[de]),p=me,v=de),(Me!==b||De!==S||le!==R||Le!==E)&&(i.blendFuncSeparate(U[Me],U[De],U[le],U[Le]),b=Me,S=De,R=le,E=Le),($e.equals(C)===!1||dt!==I)&&(i.blendColor($e.r,$e.g,$e.b,dt),C.copy($e),I=dt),m=V,M=!1}function he(V,me){V.side===_t?_e(i.CULL_FACE):ee(i.CULL_FACE);let Me=V.side===pn;me&&(Me=!Me),P(Me),V.blending===dr&&V.transparent===!1?tt(Di):tt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let De=V.stencilWrite;o.setTest(De),De&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),L(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function P(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function w(V){V!==Fu?(ee(i.CULL_FACE),V!==N&&(V===eh?i.cullFace(i.BACK):V===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),N=V}function O(V){V!==W&&(J&&i.lineWidth(V),W=V)}function L(V,me,Me){V?(ee(i.POLYGON_OFFSET_FILL),(Y!==me||$!==Me)&&(i.polygonOffset(me,Me),Y=me,$=Me)):_e(i.POLYGON_OFFSET_FILL)}function te(V){V?ee(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ne(V){V===void 0&&(V=i.TEXTURE0+ne-1),re!==V&&(i.activeTexture(V),re=V)}function F(V,me,Me){Me===void 0&&(re===null?Me=i.TEXTURE0+ne-1:Me=re);let De=ye[Me];De===void 0&&(De={type:void 0,texture:void 0},ye[Me]=De),(De.type!==V||De.texture!==me)&&(re!==Me&&(i.activeTexture(Me),re=Me),i.bindTexture(V,me||Q[V]),De.type=V,De.texture=me)}function y(){let V=ye[re];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(V){qe.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),qe.copy(V))}function ze(V){je.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),je.copy(V))}function Oe(V,me){let Me=c.get(me);Me===void 0&&(Me=new WeakMap,c.set(me,Me));let De=Me.get(V);De===void 0&&(De=i.getUniformBlockIndex(me,V.name),Me.set(V,De))}function we(V,me){let De=c.get(me).get(V);l.get(me)!==De&&(i.uniformBlockBinding(me,De,V.__bindingPointIndex),l.set(me,De))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},re=null,ye={},d={},u=new WeakMap,h=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,R=null,E=null,C=new rt(0,0,0),I=0,M=!1,T=null,N=null,W=null,Y=null,$=null,qe.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:_e,bindFramebuffer:Ae,drawBuffers:Re,useProgram:Qe,setBlending:tt,setMaterial:he,setFlipSided:P,setCullFace:w,setLineWidth:O,setPolygonOffset:L,setScissorTest:te,activeTexture:Ne,bindTexture:F,unbindTexture:y,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:Fe,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:we,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:G,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:pe,scissor:be,viewport:ze,reset:Ke}}function C1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,f=new WeakMap,d,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return h?new OffscreenCanvas(y,_):as("canvas")}function x(y,_,B){let G=1,se=F(y);if((se.width>B||se.height>B)&&(G=B/Math.max(se.width,se.height)),G<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let Z=Math.floor(G*se.width),pe=Math.floor(G*se.height);d===void 0&&(d=g(Z,pe));let fe=_?g(Z,pe):d;return fe.width=Z,fe.height=pe,fe.getContext("2d").drawImage(y,0,0,Z,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+pe+")."),fe}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(y,_,B,G,se=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Z=_;if(_===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),_===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),_===i.RGBA){let pe=se?Ks:pt.getTransfer(G);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=pe===wt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(y,_){let B;return y?_===null||_===Qi||_===bs?B=i.DEPTH24_STENCIL8:_===oi?B=i.DEPTH32F_STENCIL8:_===ys&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qi||_===bs?B=i.DEPTH_COMPONENT24:_===oi?B=i.DEPTH_COMPONENT32F:_===ys&&(B=i.DEPTH_COMPONENT16),B}function R(y,_){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==In&&y.minFilter!==ni?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function E(y){let _=y.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&f.delete(_)}function C(y){let _=y.target;_.removeEventListener("dispose",C),T(_)}function I(y){let _=n.get(y);if(_.__webglInit===void 0)return;let B=y.source,G=u.get(B);if(G){let se=G[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(y),Object.keys(G).length===0&&u.delete(B)}n.remove(y)}function M(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let B=y.source,G=u.get(B);delete G[_.__cacheKey],a.memory.textures--}function T(y){let _=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let se=0;se<_.__webglFramebuffer[G].length;se++)i.deleteFramebuffer(_.__webglFramebuffer[G][se]);else i.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)i.deleteFramebuffer(_.__webglFramebuffer[G]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=y.textures;for(let G=0,se=B.length;G<se;G++){let Z=n.get(B[G]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[G])}n.remove(y)}let N=0;function W(){N=0}function Y(){let y=N;return y>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),N+=1,y}function $(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function ne(y,_){let B=n.get(y);if(y.isVideoTexture&&te(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&B.__version!==y.version){let G=y.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(B,y,_);return}}else y.isExternalTexture&&(B.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function J(y,_){let B=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){Q(B,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function ce(y,_){let B=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){Q(B,y,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function q(y,_){let B=n.get(y);if(y.version>0&&B.__version!==y.version){ee(B,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let re={[rs]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},ye={[In]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[vs]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},ae={[gf]:i.NEVER,[bf]:i.ALWAYS,[xf]:i.LESS,[dh]:i.LEQUAL,[_f]:i.EQUAL,[Mf]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function Se(y,_){if(_.type===oi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ni||_.magFilter===vs||_.magFilter===Ao||_.magFilter===ji||_.minFilter===ni||_.minFilter===vs||_.minFilter===Ao||_.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,re[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,re[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,re[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ye[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ye[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===In||_.minFilter!==Ao&&_.minFilter!==ji||_.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qe(y,_){let B=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",E));let G=_.source,se=u.get(G);se===void 0&&(se={},u.set(G,se));let Z=$(_);if(Z!==y.__cacheKey){se[Z]===void 0&&(se[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[Z].usedTimes++;let pe=se[y.__cacheKey];pe!==void 0&&(se[y.__cacheKey].usedTimes--,pe.usedTimes===0&&M(_)),y.__cacheKey=Z,y.__webglTexture=se[Z].texture}return B}function je(y,_,B){return Math.floor(Math.floor(y/B)/_)}function Te(y,_,B,G){let Z=y.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,G,_.data);else{Z.sort((ge,be)=>ge.start-be.start);let pe=0;for(let ge=1;ge<Z.length;ge++){let be=Z[pe],ze=Z[ge],Oe=be.start+be.count,we=je(ze.start,_.width,4),Ke=je(be.start,_.width,4);ze.start<=Oe+1&&we===Ke&&je(ze.start+ze.count-1,_.width,4)===we?be.count=Math.max(be.count,ze.start+ze.count-be.start):(++pe,Z[pe]=ze)}Z.length=pe+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ge=0,be=Z.length;ge<be;ge++){let ze=Z[ge],Oe=Math.floor(ze.start/4),we=Math.ceil(ze.count/4),Ke=Oe%_.width,V=Math.floor(Oe/_.width),me=we,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ke,V,me,Me,B,G,_.data)}y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Q(y,_,B){let G=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=i.TEXTURE_3D);let se=qe(y,_),Z=_.source;t.bindTexture(G,y.__webglTexture,i.TEXTURE0+B);let pe=n.get(Z);if(Z.version!==pe.__version||se===!0){t.activeTexture(i.TEXTURE0+B);let fe=pt.getPrimaries(pt.workingColorSpace),Ce=_.colorSpace===ai?null:pt.getPrimaries(_.colorSpace),Fe=_.colorSpace===ai||fe===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ge=x(_.image,!1,r.maxTextureSize);ge=Ne(_,ge);let be=s.convert(_.format,_.colorSpace),ze=s.convert(_.type),Oe=S(_.internalFormat,be,ze,_.colorSpace,_.isVideoTexture);Se(G,_);let we,Ke=_.mipmaps,V=_.isVideoTexture!==!0,me=pe.__version===void 0||se===!0,Me=Z.dataReady,De=R(_,ge);if(_.isDepthTexture)Oe=v(_.format===Ss,_.type),me&&(V?t.texStorage2D(i.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,be,ze,null));else if(_.isDataTexture)if(Ke.length>0){V&&me&&t.texStorage2D(i.TEXTURE_2D,De,Oe,Ke[0].width,Ke[0].height);for(let de=0,le=Ke.length;de<le;de++)we=Ke[de],V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,be,ze,we.data):t.texImage2D(i.TEXTURE_2D,de,Oe,we.width,we.height,0,be,ze,we.data);_.generateMipmaps=!1}else V?(me&&t.texStorage2D(i.TEXTURE_2D,De,Oe,ge.width,ge.height),Me&&Te(_,ge,be,ze)):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,be,ze,ge.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){V&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Oe,Ke[0].width,Ke[0].height,ge.depth);for(let de=0,le=Ke.length;de<le;de++)if(we=Ke[de],_.format!==Jn)if(be!==null)if(V){if(Me)if(_.layerUpdates.size>0){let Le=bh(we.width,we.height,_.format,_.type);for(let $e of _.layerUpdates){let dt=we.data.subarray($e*Le/we.data.BYTES_PER_ELEMENT,($e+1)*Le/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,$e,we.width,we.height,1,be,dt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,ge.depth,be,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Oe,we.width,we.height,ge.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,ge.depth,be,ze,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Oe,we.width,we.height,ge.depth,0,be,ze,we.data)}else{V&&me&&t.texStorage2D(i.TEXTURE_2D,De,Oe,Ke[0].width,Ke[0].height);for(let de=0,le=Ke.length;de<le;de++)we=Ke[de],_.format!==Jn?be!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,be,we.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,be,ze,we.data):t.texImage2D(i.TEXTURE_2D,de,Oe,we.width,we.height,0,be,ze,we.data)}else if(_.isDataArrayTexture)if(V){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Oe,ge.width,ge.height,ge.depth),Me)if(_.layerUpdates.size>0){let de=bh(ge.width,ge.height,_.format,_.type);for(let le of _.layerUpdates){let Le=ge.data.subarray(le*de/ge.data.BYTES_PER_ELEMENT,(le+1)*de/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ge.width,ge.height,1,be,ze,Le)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,be,ze,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,be,ze,ge.data);else if(_.isData3DTexture)V?(me&&t.texStorage3D(i.TEXTURE_3D,De,Oe,ge.width,ge.height,ge.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,be,ze,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,be,ze,ge.data);else if(_.isFramebufferTexture){if(me)if(V)t.texStorage2D(i.TEXTURE_2D,De,Oe,ge.width,ge.height);else{let de=ge.width,le=ge.height;for(let Le=0;Le<De;Le++)t.texImage2D(i.TEXTURE_2D,Le,Oe,de,le,0,be,ze,null),de>>=1,le>>=1}}else if(Ke.length>0){if(V&&me){let de=F(Ke[0]);t.texStorage2D(i.TEXTURE_2D,De,Oe,de.width,de.height)}for(let de=0,le=Ke.length;de<le;de++)we=Ke[de],V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,be,ze,we):t.texImage2D(i.TEXTURE_2D,de,Oe,be,ze,we);_.generateMipmaps=!1}else if(V){if(me){let de=F(ge);t.texStorage2D(i.TEXTURE_2D,De,Oe,de.width,de.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,ze,ge)}else t.texImage2D(i.TEXTURE_2D,0,Oe,be,ze,ge);m(_)&&p(G),pe.__version=Z.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ee(y,_,B){if(_.image.length!==6)return;let G=qe(y,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+B);let Z=n.get(se);if(se.version!==Z.__version||G===!0){t.activeTexture(i.TEXTURE0+B);let pe=pt.getPrimaries(pt.workingColorSpace),fe=_.colorSpace===ai?null:pt.getPrimaries(_.colorSpace),Ce=_.colorSpace===ai||pe===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Fe=_.isCompressedTexture||_.image[0].isCompressedTexture,ge=_.image[0]&&_.image[0].isDataTexture,be=[];for(let le=0;le<6;le++)!Fe&&!ge?be[le]=x(_.image[le],!0,r.maxCubemapSize):be[le]=ge?_.image[le].image:_.image[le],be[le]=Ne(_,be[le]);let ze=be[0],Oe=s.convert(_.format,_.colorSpace),we=s.convert(_.type),Ke=S(_.internalFormat,Oe,we,_.colorSpace),V=_.isVideoTexture!==!0,me=Z.__version===void 0||G===!0,Me=se.dataReady,De=R(_,ze);Se(i.TEXTURE_CUBE_MAP,_);let de;if(Fe){V&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ke,ze.width,ze.height);for(let le=0;le<6;le++){de=be[le].mipmaps;for(let Le=0;Le<de.length;Le++){let $e=de[Le];_.format!==Jn?Oe!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,$e.width,$e.height,Oe,we,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Ke,$e.width,$e.height,0,Oe,we,$e.data)}}}else{if(de=_.mipmaps,V&&me){de.length>0&&De++;let le=F(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ke,le.width,le.height)}for(let le=0;le<6;le++)if(ge){V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,be[le].width,be[le].height,Oe,we,be[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ke,be[le].width,be[le].height,0,Oe,we,be[le].data);for(let Le=0;Le<de.length;Le++){let dt=de[Le].image[le].image;V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,dt.width,dt.height,Oe,we,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Ke,dt.width,dt.height,0,Oe,we,dt.data)}}else{V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe,we,be[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ke,Oe,we,be[le]);for(let Le=0;Le<de.length;Le++){let $e=de[Le];V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Oe,we,$e.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Ke,Oe,we,$e.image[le])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),Z.__version=se.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function _e(y,_,B,G,se,Z){let pe=s.convert(B.format,B.colorSpace),fe=s.convert(B.type),Ce=S(B.internalFormat,pe,fe,B.colorSpace),Fe=n.get(_),ge=n.get(B);if(ge.__renderTarget=_,!Fe.__hasExternalTextures){let be=Math.max(1,_.width>>Z),ze=Math.max(1,_.height>>Z);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Ce,be,ze,_.depth,0,pe,fe,null):t.texImage2D(se,Z,Ce,be,ze,0,pe,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),L(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,se,ge.__webglTexture,0,O(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,se,ge.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(y,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let G=_.depthTexture,se=G&&G.isDepthTexture?G.type:null,Z=v(_.stencilBuffer,se),pe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=O(_);L(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Z,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,y)}else{let G=_.textures;for(let se=0;se<G.length;se++){let Z=G[se],pe=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),Ce=S(Z.internalFormat,pe,fe,Z.colorSpace),Fe=O(_);B&&L(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ce,_.width,_.height):L(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(_.depthTexture);G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ne(_.depthTexture,0);let se=G.__webglTexture,Z=O(_);if(_.depthTexture.format===ss)L(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(_.depthTexture.format===Ss)L(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Qe(y){let _=n.get(y),B=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let G=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",se)};G.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=G}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let G=y.texture.mipmaps;G&&G.length>0?Re(_.__webglFramebuffer[0],y):Re(_.__webglFramebuffer,y)}else if(B){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=i.createRenderbuffer(),Ae(_.__webglDepthbuffer[G],y,!1);else{let se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Z)}}else{let G=y.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ae(_.__webglDepthbuffer,y,!1);else{let se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(y,_,B){let G=n.get(y);_!==void 0&&_e(G.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Qe(y)}function U(y){let _=y.texture,B=n.get(y),G=n.get(_);y.addEventListener("dispose",C);let se=y.textures,Z=y.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(pe||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=_.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)B.__webglFramebuffer[fe][Ce]=i.createFramebuffer()}else B.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<_.mipmaps.length;fe++)B.__webglFramebuffer[fe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(pe)for(let fe=0,Ce=se.length;fe<Ce;fe++){let Fe=n.get(se[fe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&L(y)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let Ce=se[fe];B.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);let Fe=s.convert(Ce.format,Ce.colorSpace),ge=s.convert(Ce.type),be=S(Ce.internalFormat,Fe,ge,Ce.colorSpace,y.isXRRenderTarget===!0),ze=O(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,be,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(B.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Se(i.TEXTURE_CUBE_MAP,_);for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)_e(B.__webglFramebuffer[fe][Ce],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else _e(B.__webglFramebuffer[fe],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let fe=0,Ce=se.length;fe<Ce;fe++){let Fe=se[fe],ge=n.get(Fe),be=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(be=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ge.__webglTexture),Se(be,Fe),_e(B.__webglFramebuffer,y,Fe,i.COLOR_ATTACHMENT0+fe,be,0),m(Fe)&&p(be)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(fe=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,G.__webglTexture),Se(fe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)_e(B.__webglFramebuffer[Ce],y,_,i.COLOR_ATTACHMENT0,fe,Ce);else _e(B.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,fe,0);m(_)&&p(fe),t.unbindTexture()}y.depthBuffer&&Qe(y)}function tt(y){let _=y.textures;for(let B=0,G=_.length;B<G;B++){let se=_[B];if(m(se)){let Z=b(y),pe=n.get(se).__webglTexture;t.bindTexture(Z,pe),p(Z),t.unbindTexture()}}}let he=[],P=[];function w(y){if(y.samples>0){if(L(y)===!1){let _=y.textures,B=y.width,G=y.height,se=i.COLOR_BUFFER_BIT,Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(y),fe=_.length>1;if(fe)for(let Fe=0;Fe<_.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let Ce=y.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Fe=0;Fe<_.length;Fe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Fe]);let ge=n.get(_[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,B,G,0,0,B,G,se,i.NEAREST),l===!0&&(he.length=0,P.length=0,he.push(i.COLOR_ATTACHMENT0+Fe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(he.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Fe=0;Fe<_.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Fe]);let ge=n.get(_[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function O(y){return Math.min(r.maxSamples,y.samples)}function L(y){let _=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function te(y){let _=a.render.frame;f.get(y)!==_&&(f.set(y,_),y.update())}function Ne(y,_){let B=y.colorSpace,G=y.format,se=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||B!==mr&&B!==ai&&(pt.getTransfer(B)===wt?(G!==Jn||se!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function F(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=J,this.setTexture3D=ce,this.setTextureCube=q,this.rebindTextures=vt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=w,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=L}function R1(i,e){function t(n,r=ai){let s,a=pt.getTransfer(r);if(n===si)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===oh)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Jn)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===Io)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===_l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ml)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vl||n===yl)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Bl||n===Ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fl)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===zl||n===Vl||n===Gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===kl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Pi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Nh,p={},b=t.getContextAttributes(),S=null,v=null,R=[],E=[],C=new Ve,I=null,M=new sn;M.viewport=new Ot;let T=new sn;T.viewport=new Ot;let N=[M,T],W=new Qa,Y=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=R[Q];return ee===void 0&&(ee=new us,R[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=R[Q];return ee===void 0&&(ee=new us,R[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=R[Q];return ee===void 0&&(ee=new us,R[Q]=ee),ee.getHandSpace()};function ne(Q){let ee=E.indexOf(Q.inputSource);if(ee===-1)return;let _e=R[ee];_e!==void 0&&(_e.update(Q.inputSource,Q.frame,c||a),_e.dispatchEvent({type:Q.type,data:Q.inputSource}))}function J(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<R.length;Q++){let ee=E[Q];ee!==null&&(E[Q]=null,R[Q].disconnect(ee))}Y=null,$=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(S),h=null,u=null,d=null,r=null,v=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=b.stencil?Ss:ss,Ae=b.stencil?bs:Qi);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Qe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new On(u.textureWidth,u.textureHeight,{format:Jn,type:si,depthTexture:new lo(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new On(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(Q){for(let ee=0;ee<Q.removed.length;ee++){let _e=Q.removed[ee],Ae=E.indexOf(_e);Ae>=0&&(E[Ae]=null,R[Ae].disconnect(_e))}for(let ee=0;ee<Q.added.length;ee++){let _e=Q.added[ee],Ae=E.indexOf(_e);if(Ae===-1){for(let Qe=0;Qe<R.length;Qe++)if(Qe>=E.length){E.push(_e),Ae=Qe;break}else if(E[Qe]===null){E[Qe]=_e,Ae=Qe;break}if(Ae===-1)break}let Re=R[Ae];Re&&Re.connect(_e)}}let q=new k,re=new k;function ye(Q,ee,_e){q.setFromMatrixPosition(ee.matrixWorld),re.setFromMatrixPosition(_e.matrixWorld);let Ae=q.distanceTo(re),Re=ee.projectionMatrix.elements,Qe=_e.projectionMatrix.elements,vt=Re[14]/(Re[10]-1),U=Re[14]/(Re[10]+1),tt=(Re[9]+1)/Re[5],he=(Re[9]-1)/Re[5],P=(Re[8]-1)/Re[0],w=(Qe[8]+1)/Qe[0],O=vt*P,L=vt*w,te=Ae/(-P+w),Ne=te*-P;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ne),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let F=vt+te,y=U+te,_=O-Ne,B=L+(Ae-Ne),G=tt*U/y*F,se=he*U/y*F;Q.projectionMatrix.makePerspective(_,B,G,se,F,y),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ae(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ee=Q.near,_e=Q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),W.near=T.near=M.near=ee,W.far=T.far=M.far=_e,(Y!==W.near||$!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),Y=W.near,$=W.far),W.layers.mask=Q.layers.mask|6,M.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;let Ae=Q.parent,Re=W.cameras;ae(W,Ae);for(let Qe=0;Qe<Re.length;Qe++)ae(Re[Qe],Ae);Re.length===2?ye(W,M,T):W.projectionMatrix.copy(M.projectionMatrix),Se(Q,W,Ae)};function Se(Q,ee,_e){_e===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(_e.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=os*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(Q){return p[Q]};let qe=null;function je(Q,ee){if(f=ee.getViewerPose(c||a),g=ee,f!==null){let _e=f.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Ae=!1;_e.length!==W.cameras.length&&(W.cameras.length=0,Ae=!0);for(let U=0;U<_e.length;U++){let tt=_e[U],he=null;if(h!==null)he=h.getViewport(tt);else{let w=d.getViewSubImage(u,tt);he=w.viewport,U===0&&(e.setRenderTargetTextures(v,w.colorTexture,w.depthStencilTexture),e.setRenderTarget(v))}let P=N[U];P===void 0&&(P=new sn,P.layers.enable(U),P.viewport=new Ot,N[U]=P),P.matrix.fromArray(tt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(tt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(he.x,he.y,he.width,he.height),U===0&&(W.matrix.copy(P.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ae===!0&&W.cameras.push(P)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(_e[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<_e.length;U++){let tt=_e[U].camera;if(tt){let he=p[tt];he||(he=new co,p[tt]=he);let P=d.getCameraImage(tt);he.sourceTexture=P}}}}for(let _e=0;_e<R.length;_e++){let Ae=E[_e],Re=R[_e];Ae!==null&&Re!==void 0&&Re.update(Ae,ee,c||a)}qe&&qe(Q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Te=new Kf;Te.setAnimationLoop(je),this.setAnimationLoop=function(Q){qe=Q},this.dispose=function(){}}},Tr=new ii,L1=new nt;function D1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,Tr.copy(v),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Tr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function U1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let v=S.program;n.uniformBlockBinding(b,v)}function c(b,S){let v=r[b.id];v===void 0&&(g(b),v=f(b),r[b.id]=v,b.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(b,R);let E=e.render.frame;s[b.id]!==E&&(u(b),s[b.id]=E)}function f(b){let S=d();b.__bindingPointIndex=S;let v=i.createBuffer(),R=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let S=r[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,C=v.length;E<C;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,T=I.length;M<T;M++){let N=I[M];if(h(N,E,M,R)===!0){let W=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],$=0;for(let ne=0;ne<Y.length;ne++){let J=Y[ne],ce=x(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,W+$,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,$),$+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,v,R){let E=b.value,C=S+"_"+v;if(R[C]===void 0)return typeof E=="number"||typeof E=="boolean"?R[C]=E:R[C]=E.clone(),!0;{let I=R[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(b){let S=b.uniforms,v=0,R=16;for(let C=0,I=S.length;C<I;C++){let M=Array.isArray(S[C])?S[C]:[S[C]];for(let T=0,N=M.length;T<N;T++){let W=M[T],Y=Array.isArray(W.value)?W.value:[W.value];for(let $=0,ne=Y.length;$<ne;$++){let J=Y[$],ce=x(J),q=v%R,re=q%ce.boundary,ye=q+re;v+=re,ye!==0&&R-ye<ce.storage&&(v+=R-ye),W.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=ce.storage}}}let E=v%R;return E>0&&(v+=R-E),b.__size=v,b.__cache={},this}function x(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Zl=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=jt;let E=0,C=0,I=null,M=-1,T=null,N=new Ot,W=new Ot,Y=null,$=new rt(0),ne=0,J=t.width,ce=t.height,q=1,re=null,ye=null,ae=new Ot(0,0,J,ce),Se=new Ot(0,0,J,ce),qe=!1,je=new Ji,Te=!1,Q=!1,ee=new nt,_e=new k,Ae=new Ot,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function vt(){return I===null?q:1}let U=n;function tt(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){let H="webgl2";if(U=tt(H,A),U===null)throw tt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let he,P,w,O,L,te,Ne,F,y,_,B,G,se,Z,pe,fe,Ce,Fe,ge,be,ze,Oe,we,Ke;function V(){he=new jg(U),he.init(),Oe=new R1(U,he),P=new Xg(U,he,e,Oe),w=new E1(U,he),P.reversedDepthBuffer&&u&&w.buffers.depth.setReversed(!0),O=new tx(U),L=new p1,te=new C1(U,he,w,L,P,Oe,O),Ne=new Yg(v),F=new Kg(v),y=new a0(U),we=new Hg(U,y),_=new Qg(U,y,O,we),B=new ix(U,_,y,O),ge=new nx(U,P,te),fe=new qg(L),G=new d1(v,Ne,F,he,P,we,fe),se=new D1(v,L),Z=new g1,pe=new b1(he),Fe=new Gg(v,Ne,F,w,B,h,l),Ce=new T1(v,B,P),Ke=new U1(U,O,P,w),be=new Wg(U,he,O),ze=new ex(U,he,O),O.programs=G.programs,v.capabilities=P,v.extensions=he,v.properties=L,v.renderLists=Z,v.shadowMap=Ce,v.state=w,v.info=O}V();let me=new Fh(v,U);this.xr=me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(J,ce,!1))},this.getSize=function(A){return A.set(J,ce)},this.setSize=function(A,H,K=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,ce=H,t.width=Math.floor(A*q),t.height=Math.floor(H*q),K===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(J*q,ce*q).floor()},this.setDrawingBufferSize=function(A,H,K){J=A,ce=H,q=K,t.width=Math.floor(A*K),t.height=Math.floor(H*K),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,H,K,j){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,H,K,j),w.viewport(N.copy(ae).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,H,K,j){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,H,K,j),w.scissor(W.copy(Se).multiplyScalar(q).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){w.setScissorTest(qe=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,K=!0){let j=0;if(A){let X=!1;if(I!==null){let xe=I.texture.format;X=xe===pl||xe===dl||xe===fl}if(X){let xe=I.texture.type,Pe=xe===si||xe===Qi||xe===ys||xe===bs||xe===cl||xe===hl,ke=Fe.getClearColor(),Ue=Fe.getClearAlpha(),Ze=ke.r,Be=ke.g,He=ke.b;Pe?(g[0]=Ze,g[1]=Be,g[2]=He,g[3]=Ue,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ze,x[1]=Be,x[2]=He,x[3]=Ue,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Fe.dispose(),Z.dispose(),pe.dispose(),L.dispose(),Ne.dispose(),F.dispose(),B.dispose(),we.dispose(),Ke.dispose(),G.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ln),me.removeEventListener("sessionend",D),z.stop()};function Me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=O.autoReset,H=Ce.enabled,K=Ce.autoUpdate,j=Ce.needsUpdate,X=Ce.type;V(),O.autoReset=A,Ce.enabled=H,Ce.autoUpdate=K,Ce.needsUpdate=j,Ce.type=X}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let H=A.target;H.removeEventListener("dispose",le),Le(H)}function Le(A){$e(A),L.remove(A)}function $e(A){let H=L.get(A).programs;H!==void 0&&(H.forEach(function(K){G.releaseProgram(K)}),A.isShaderMaterial&&G.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,K,j,X,xe){H===null&&(H=Re);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,ke=St(A,H,K,j,X);w.setMaterial(j,Pe);let Ue=K.index,Ze=1;if(j.wireframe===!0){if(Ue=_.getWireframeAttribute(K),Ue===void 0)return;Ze=2}let Be=K.drawRange,He=K.attributes.position,st=Be.start*Ze,At=(Be.start+Be.count)*Ze;xe!==null&&(st=Math.max(st,xe.start*Ze),At=Math.min(At,(xe.start+xe.count)*Ze)),Ue!==null?(st=Math.max(st,0),At=Math.min(At,Ue.count)):He!=null&&(st=Math.max(st,0),At=Math.min(At,He.count));let Zt=At-st;if(Zt<0||Zt===1/0)return;we.setup(X,j,ke,K,Ue);let Ft,It=be;if(Ue!==null&&(Ft=y.get(Ue),It=ze,It.setIndex(Ft)),X.isMesh)j.wireframe===!0?(w.setLineWidth(j.wireframeLinewidth*vt()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(X.isLine){let Je=j.linewidth;Je===void 0&&(Je=1),w.setLineWidth(Je*vt()),X.isLineSegments?It.setMode(U.LINES):X.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else X.isPoints?It.setMode(U.POINTS):X.isSprite&&It.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))It.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Je=X._multiDrawStarts,Vt=X._multiDrawCounts,xt=X._multiDrawCount,Dn=Ue?y.get(Ue).bytesPerElement:1,zr=L.get(j).currentProgram.getUniforms();for(let Un=0;Un<xt;Un++)zr.setValue(U,"_gl_DrawID",Un),It.render(Je[Un]/Dn,Vt[Un])}else if(X.isInstancedMesh)It.renderInstances(st,Zt,X.count);else if(K.isInstancedBufferGeometry){let Je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,Je);It.renderInstances(st,Zt,Vt)}else It.render(st,Zt)};function dt(A,H,K){A.transparent===!0&&A.side===_t&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,rn(A,H,K),A.side=Ii,A.needsUpdate=!0,rn(A,H,K),A.side=_t):rn(A,H,K)}this.compile=function(A,H,K=null){K===null&&(K=A),p=pe.get(K),p.init(H),S.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let ke=xe[Pe];dt(ke,K,X),j.add(ke)}else dt(xe,K,X),j.add(xe)}),p=S.pop(),j},this.compileAsync=function(A,H,K=null){let j=this.compile(A,H,K);return new Promise(X=>{function xe(){if(j.forEach(function(Pe){L.get(Pe).currentProgram.isReady()&&j.delete(Pe)}),j.size===0){X(A);return}setTimeout(xe,10)}he.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ct=null;function _n(A){ct&&ct(A)}function Ln(){z.stop()}function D(){z.start()}let z=new Kf;z.setAnimationLoop(_n),typeof self<"u"&&z.setContext(self),this.setAnimationLoop=function(A){ct=A,me.setAnimationLoop(A),A===null?z.stop():z.start()},me.addEventListener("sessionstart",Ln),me.addEventListener("sessionend",D),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,I),p=pe.get(A,S.length),p.init(H),S.push(p),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),je.setFromProjectionMatrix(ee,ti,H.reversedDepth),Q=this.localClippingEnabled,Te=fe.init(this.clippingPlanes,Q),m=Z.get(A,b.length),m.init(),b.push(m),me.enabled===!0&&me.isPresenting===!0){let xe=v.xr.getDepthSensingMesh();xe!==null&&oe(xe,H,-1/0,v.sortObjects)}oe(A,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(re,ye),Qe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Qe&&Fe.addToRenderList(m,A),this.info.render.frame++,Te===!0&&fe.beginShadows();let K=p.state.shadowsArray;Ce.render(K,A,H),Te===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(p.setupLights(),H.isArrayCamera){let xe=H.cameras;if(X.length>0)for(let Pe=0,ke=xe.length;Pe<ke;Pe++){let Ue=xe[Pe];Ye(j,X,A,Ue)}Qe&&Fe.render(A);for(let Pe=0,ke=xe.length;Pe<ke;Pe++){let Ue=xe[Pe];ve(m,A,Ue,Ue.viewport)}}else X.length>0&&Ye(j,X,A,H),Qe&&Fe.render(A),ve(m,A,H);I!==null&&C===0&&(te.updateMultisampleRenderTarget(I),te.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(v,A,H),we.resetDefaultState(),M=-1,T=null,S.pop(),S.length>0?(p=S[S.length-1],Te===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function oe(A,H,K,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||je.intersectsSprite(A)){j&&Ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let Pe=B.update(A),ke=A.material;ke.visible&&m.push(A,Pe,ke,K,Ae.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||je.intersectsObject(A))){let Pe=B.update(A),ke=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ae.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ae.copy(Pe.boundingSphere.center)),Ae.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(ke)){let Ue=Pe.groups;for(let Ze=0,Be=Ue.length;Ze<Be;Ze++){let He=Ue[Ze],st=ke[He.materialIndex];st&&st.visible&&m.push(A,Pe,st,K,Ae.z,He)}}else ke.visible&&m.push(A,Pe,ke,K,Ae.z,null)}}let xe=A.children;for(let Pe=0,ke=xe.length;Pe<ke;Pe++)oe(xe[Pe],H,K,j)}function ve(A,H,K,j){let X=A.opaque,xe=A.transmissive,Pe=A.transparent;p.setupLightsView(K),Te===!0&&fe.setGlobalState(v.clippingPlanes,K),j&&w.viewport(N.copy(j)),X.length>0&&Mt(X,H,K),xe.length>0&&Mt(xe,H,K),Pe.length>0&&Mt(Pe,H,K),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ye(A,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new On(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Ms:si,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let xe=p.state.transmissionRenderTarget[j.id],Pe=j.viewport||N;xe.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(xe),v.getClearColor($),ne=v.getClearAlpha(),ne<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&Fe.render(K);let Be=v.toneMapping;v.toneMapping=Ui;let He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Te===!0&&fe.setGlobalState(v.clippingPlanes,j),Mt(A,K,j),te.updateMultisampleRenderTarget(xe),te.updateRenderTargetMipmap(xe),he.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let At=0,Zt=H.length;At<Zt;At++){let Ft=H[At],It=Ft.object,Je=Ft.geometry,Vt=Ft.material,xt=Ft.group;if(Vt.side===_t&&It.layers.test(j.layers)){let Dn=Vt.side;Vt.side=pn,Vt.needsUpdate=!0,Xt(It,K,j,Je,Vt,xt),Vt.side=Dn,Vt.needsUpdate=!0,st=!0}}st===!0&&(te.updateMultisampleRenderTarget(xe),te.updateRenderTargetMipmap(xe))}v.setRenderTarget(ke,Ue,Ze),v.setClearColor($,ne),He!==void 0&&(j.viewport=He),v.toneMapping=Be}function Mt(A,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let X=0,xe=A.length;X<xe;X++){let Pe=A[X],ke=Pe.object,Ue=Pe.geometry,Ze=Pe.group,Be=Pe.material;Be.allowOverride===!0&&j!==null&&(Be=j),ke.layers.test(K.layers)&&Xt(ke,H,K,Ue,Be,Ze)}}function Xt(A,H,K,j,X,xe){A.onBeforeRender(v,H,K,j,X,xe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,H,K,j,A,xe),X.transparent===!0&&X.side===_t&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,v.renderBufferDirect(K,H,j,X,A,xe),X.side=Ii,X.needsUpdate=!0,v.renderBufferDirect(K,H,j,X,A,xe),X.side=_t):v.renderBufferDirect(K,H,j,X,A,xe),A.onAfterRender(v,H,K,j,X,xe)}function rn(A,H,K){H.isScene!==!0&&(H=Re);let j=L.get(A),X=p.state.lights,xe=p.state.shadowsArray,Pe=X.state.version,ke=G.getParameters(A,X.state,xe,H,K),Ue=G.getProgramCacheKey(ke),Ze=j.programs;j.environment=A.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(A.isMeshStandardMaterial?F:Ne).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",le),Ze=new Map,j.programs=Ze);let Be=Ze.get(Ue);if(Be!==void 0){if(j.currentProgram===Be&&j.lightsStateVersion===Pe)return bt(A,ke),Be}else ke.uniforms=G.getUniforms(A),A.onBeforeCompile(ke,v),Be=G.acquireProgram(ke,Ue),Ze.set(Ue,Be),j.uniforms=ke.uniforms;let He=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=fe.uniform),bt(A,ke),j.needsLights=Yt(A),j.lightsStateVersion=Pe,j.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.lightProbe.value=X.state.probe,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.directionalShadowMap.value=X.state.directionalShadowMap,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotShadowMap.value=X.state.spotShadowMap,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMap.value=X.state.pointShadowMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Be,j.uniformsList=null,Be}function ui(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Es.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function bt(A,H){let K=L.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function St(A,H,K,j,X){H.isScene!==!0&&(H=Re),te.resetTextureUnits();let xe=H.fog,Pe=j.isMeshStandardMaterial?H.environment:null,ke=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:mr,Ue=(j.isMeshStandardMaterial?F:Ne).get(j.envMap||Pe),Ze=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Be=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),He=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,At=!!K.morphAttributes.color,Zt=Ui;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Zt=v.toneMapping);let Ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=Ft!==void 0?Ft.length:0,Je=L.get(j),Vt=p.state.lights;if(Te===!0&&(Q===!0||A!==T)){let wn=A===T&&j.id===M;fe.setState(j,A,wn)}let xt=!1;j.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Vt.state.version||Je.outputColorSpace!==ke||X.isBatchedMesh&&Je.batching===!1||!X.isBatchedMesh&&Je.batching===!0||X.isBatchedMesh&&Je.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Je.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Je.instancing===!1||!X.isInstancedMesh&&Je.instancing===!0||X.isSkinnedMesh&&Je.skinning===!1||!X.isSkinnedMesh&&Je.skinning===!0||X.isInstancedMesh&&Je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Je.instancingMorph===!1&&X.morphTexture!==null||Je.envMap!==Ue||j.fog===!0&&Je.fog!==xe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==fe.numPlanes||Je.numIntersection!==fe.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==Be||Je.morphTargets!==He||Je.morphNormals!==st||Je.morphColors!==At||Je.toneMapping!==Zt||Je.morphTargetsCount!==It)&&(xt=!0):(xt=!0,Je.__version=j.version);let Dn=Je.currentProgram;xt===!0&&(Dn=rn(j,H,X));let zr=!1,Un=!1,Ns=!1,Gt=Dn.getUniforms(),Hn=Je.uniforms;if(w.useProgram(Dn.program)&&(zr=!0,Un=!0,Ns=!0),j.id!==M&&(M=j.id,Un=!0),zr||T!==A){w.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Gt.setValue(U,"projectionMatrix",A.projectionMatrix),Gt.setValue(U,"viewMatrix",A.matrixWorldInverse);let Rn=Gt.map.cameraPosition;Rn!==void 0&&Rn.setValue(U,_e.setFromMatrixPosition(A.matrixWorld)),P.logarithmicDepthBuffer&&Gt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Gt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,Un=!0,Ns=!0)}if(X.isSkinnedMesh){Gt.setOptional(U,X,"bindMatrix"),Gt.setOptional(U,X,"bindMatrixInverse");let wn=X.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Gt.setValue(U,"boneTexture",wn.boneTexture,te))}X.isBatchedMesh&&(Gt.setOptional(U,X,"batchingTexture"),Gt.setValue(U,"batchingTexture",X._matricesTexture,te),Gt.setOptional(U,X,"batchingIdTexture"),Gt.setValue(U,"batchingIdTexture",X._indirectTexture,te),Gt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Gt.setValue(U,"batchingColorTexture",X._colorsTexture,te));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ge.update(X,K,Dn),(Un||Je.receiveShadow!==X.receiveShadow)&&(Je.receiveShadow=X.receiveShadow,Gt.setValue(U,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Hn.envMap.value=Ue,Hn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Hn.envMapIntensity.value=H.environmentIntensity),Un&&(Gt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&qt(Hn,Ns),xe&&j.fog===!0&&se.refreshFogUniforms(Hn,xe),se.refreshMaterialUniforms(Hn,j,q,ce,p.state.transmissionRenderTarget[A.id]),Es.upload(U,ui(Je),Hn,te)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Es.upload(U,ui(Je),Hn,te),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Gt.setValue(U,"center",X.center),Gt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Gt.setValue(U,"normalMatrix",X.normalMatrix),Gt.setValue(U,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let wn=j.uniformsGroups;for(let Rn=0,dc=wn.length;Rn<dc;Rn++){let ar=wn[Rn];Ke.update(ar,Dn),Ke.bind(ar,Dn)}}return Dn}function qt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Yt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,H,K){let j=L.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),L.get(A.texture).__webglTexture=H,L.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let K=L.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let hn=U.createFramebuffer();this.setRenderTarget=function(A,H=0,K=0){I=A,E=H,C=K;let j=!0,X=null,xe=!1,Pe=!1;if(A){let Ue=L.get(A);if(Ue.__useDefaultFramebuffer!==void 0)w.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ue.__webglFramebuffer===void 0)te.setupRenderTarget(A);else if(Ue.__hasExternalTextures)te.rebindTextures(A,L.get(A.texture).__webglTexture,L.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ue.__boundDepthTexture!==He){if(He!==null&&L.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(A)}}let Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let Be=L.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?X=Be[H][K]:X=Be[H],xe=!0):A.samples>0&&te.useMultisampledRTT(A)===!1?X=L.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?X=Be[K]:X=Be,N.copy(A.viewport),W.copy(A.scissor),Y=A.scissorTest}else N.copy(ae).multiplyScalar(q).floor(),W.copy(Se).multiplyScalar(q).floor(),Y=qe;if(K!==0&&(X=hn),w.bindFramebuffer(U.FRAMEBUFFER,X)&&j&&w.drawBuffers(A,X),w.viewport(N),w.scissor(W),w.setScissorTest(Y),xe){let Ue=L.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ue.__webglTexture,K)}else if(Pe){let Ue=H;for(let Ze=0;Ze<A.textures.length;Ze++){let Be=L.get(A.textures[Ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ze,Be.__webglTexture,K,Ue)}}else if(A!==null&&K!==0){let Ue=L.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(A,H,K,j,X,xe,Pe,ke=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){w.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let Ze=A.textures[ke],Be=Ze.format,He=Ze.type;if(!P.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&K>=0&&K<=A.height-X&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(H,K,j,X,Oe.convert(Be),Oe.convert(He),xe))}finally{let Ze=I!==null?L.get(I).__webglFramebuffer:null;w.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,j,X,xe,Pe,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(H>=0&&H<=A.width-j&&K>=0&&K<=A.height-X){w.bindFramebuffer(U.FRAMEBUFFER,Ue);let Ze=A.textures[ke],Be=Ze.format,He=Ze.type;if(!P.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(H,K,j,X,Oe.convert(Be),Oe.convert(He),0);let At=I!==null?L.get(I).__webglFramebuffer:null;w.bindFramebuffer(U.FRAMEBUFFER,At);let Zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wf(U,Zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(st),U.deleteSync(Zt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,K=0){let j=Math.pow(2,-K),X=Math.floor(A.image.width*j),xe=Math.floor(A.image.height*j),Pe=H!==null?H.x:0,ke=H!==null?H.y:0;te.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Pe,ke,X,xe),w.unbindTexture()};let Cn=U.createFramebuffer(),or=U.createFramebuffer();this.copyTextureToTexture=function(A,H,K=null,j=null,X=0,xe=null){xe===null&&(X!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=X,X=0):xe=0);let Pe,ke,Ue,Ze,Be,He,st,At,Zt,Ft=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(K!==null)Pe=K.max.x-K.min.x,ke=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,Be=K.min.y,He=K.isBox3?K.min.z:0;else{let Wn=Math.pow(2,-X);Pe=Math.floor(Ft.width*Wn),ke=Math.floor(Ft.height*Wn),A.isDataArrayTexture?Ue=Ft.depth:A.isData3DTexture?Ue=Math.floor(Ft.depth*Wn):Ue=1,Ze=0,Be=0,He=0}j!==null?(st=j.x,At=j.y,Zt=j.z):(st=0,At=0,Zt=0);let It=Oe.convert(H.format),Je=Oe.convert(H.type),Vt;H.isData3DTexture?(te.setTexture3D(H,0),Vt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),Vt=U.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let xt=U.getParameter(U.UNPACK_ROW_LENGTH),Dn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zr=U.getParameter(U.UNPACK_SKIP_PIXELS),Un=U.getParameter(U.UNPACK_SKIP_ROWS),Ns=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ft.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,He);let Gt=A.isDataArrayTexture||A.isData3DTexture,Hn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Wn=L.get(A),wn=L.get(H),Rn=L.get(Wn.__renderTarget),dc=L.get(wn.__renderTarget);w.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let ar=0;ar<Ue;ar++)Gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,L.get(A).__webglTexture,X,He+ar),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,L.get(H).__webglTexture,xe,Zt+ar)),U.blitFramebuffer(Ze,Be,Pe,ke,st,At,Pe,ke,U.DEPTH_BUFFER_BIT,U.NEAREST);w.bindFramebuffer(U.READ_FRAMEBUFFER,null),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||L.has(A)){let Wn=L.get(A),wn=L.get(H);w.bindFramebuffer(U.READ_FRAMEBUFFER,Cn),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,or);for(let Rn=0;Rn<Ue;Rn++)Gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,X,He+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,X),Hn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,xe,Zt+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,xe),X!==0?U.blitFramebuffer(Ze,Be,Pe,ke,st,At,Pe,ke,U.COLOR_BUFFER_BIT,U.NEAREST):Hn?U.copyTexSubImage3D(Vt,xe,st,At,Zt+Rn,Ze,Be,Pe,ke):U.copyTexSubImage2D(Vt,xe,st,At,Ze,Be,Pe,ke);w.bindFramebuffer(U.READ_FRAMEBUFFER,null),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Vt,xe,st,At,Zt,Pe,ke,Ue,It,Je,Ft.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,xe,st,At,Zt,Pe,ke,Ue,It,Ft.data):U.texSubImage3D(Vt,xe,st,At,Zt,Pe,ke,Ue,It,Je,Ft):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,st,At,Pe,ke,It,Je,Ft.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,st,At,Ft.width,Ft.height,It,Ft.data):U.texSubImage2D(U.TEXTURE_2D,xe,st,At,Pe,ke,It,Je,Ft);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Un),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ns),xe===0&&H.generateMipmaps&&U.generateMipmap(Vt),w.unbindTexture()},this.initRenderTarget=function(A){L.get(A).__webglFramebuffer===void 0&&te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?te.setTextureCube(A,0):A.isData3DTexture?te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?te.setTexture2DArray(A,0):te.setTexture2D(A,0),w.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,w.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var nd=["fork","shock","frontHeight","rearHeight","lift","steering","lat","slip","posture","compression","v","roll"];function id(i){let e=i.previousPose??(i.previousPose={});for(let t of nd)e[t]=i[t]??0}function rd(i,e,t){let n=e.previousPose;for(let r of nd){let s=e[r]??0;i[r]=n&&t<1?$n.lerp(n[r],s,t):s}return i.lean=$n.lerp(e.prevLean,e.lean,t),i.impact=e.impact,i.brake=e.brake,i}function $l(){return{p:new k,q:new Bn,x:new k,y:new k,f:new k}}function Kl(i,e,t){let n=e.sample(t),r=e.sample(t+1),s=t-Math.floor(t);return i.p.copy(n.p).lerp(r.p,s),i.q.copy(n.q).slerp(r.q,s),i.x.set(1,0,0).applyQuaternion(i.q),i.y.set(0,1,0).applyQuaternion(i.q),i.f.set(0,0,-1).applyQuaternion(i.q),i}function sd(i,e,t){let n=new et(t.flat(),3);e.setAttribute("trajectory",n);let r={value:0},s={value:0};return i.onBeforeCompile=a=>{a.uniforms.sprayTime=r,a.uniforms.sprayReach=s,a.vertexShader=`attribute vec3 trajectory;uniform float sprayTime,sprayReach;
`+a.vertexShader.replace("#include <begin_vertex>",`
     float f=fract(trajectory.x+sprayTime);
     vec3 transformed=vec3(trajectory.y*(.16+f*.76),.034+sin(f*3.14159265)*trajectory.z,.78+f*sprayReach);
    `)},(a,o)=>{r.value=a*.054%1,s.value=Math.min(2.7,o*.058)}}function od(i){let e=i.geometry,t=e.attributes.position,n=[];for(let s=0;s<t.count;s+=2){let a=Math.max(12,-t.getZ(s)*1.76+.55);n.push(t.getY(s),a,t.getY(s),a)}e.setAttribute("rainAnchor",new et(n,2));let r={value:0};return i.material.onBeforeCompile=s=>{s.uniforms.rainShift=r,s.vertexShader=`attribute vec2 rainAnchor;uniform float rainShift;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float period=rainAnchor.y;
   float phase=rainAnchor.x/12.+.5;
   float y=mod(phase*period-rainShift,period)-.5*period;
   transformed.y=y+(position.y-rainAnchor.x);
  `)},i.frustumCulled=!1,(s,a)=>{r.value=a?0:s*.21}}var ft=[["Pipit 350","Single",145,1360,31,9500,110,150,"#e8e0cd","#ec4021","Light & agile"],["Wattle 500","Parallel twin",166,1390,46,9200,120,160,"#f5bb24","#272930","Smooth & balanced"],["Coronet 750","Triple",181,1420,96,12800,120,180,"#007b80","#ff701c","All-round sport"],["Needle 400","Inline four",160,1370,57,14800,110,160,"#65bdf4","#ffffff","High revs"],["Bracken 650","V-twin",177,1410,61,9800,120,160,"#506b39","#dc8336","Strong engine braking"],["Cinder 880","Parallel twin",191,1445,86,10200,120,180,"#343842","#ff4822","Wide bars & torque"],["Mica 600","Inline four",172,1385,93,14500,120,180,"#c3ccd7","#343996","Precise high-rev sport"],["Tallow 820","Triple",188,1435,104,11800,120,180,"#e4a025","#34475e","Broad climbing torque"],["Gale 950","V-twin",195,1455,112,10800,120,190,"#8d193c","#d8a658","Strong corner exits"],["Flint 690","Single",154,1430,55,8500,120,160,"#ebece5","#fc5819","Long travel \u2022 quick steering"],["Ravel 1000","Inline four",198,1465,149,13500,120,200,"#12245c","#47bada","Stable at speed"],["Diadem V4","V4",190,1440,157,14200,120,200,"#94182b","#ffc369","Close ratios \u2022 rapid drive"]].map(([i,e,t,n,r,s,a,o,l,c,f],d)=>({name:i,engine:e,mass:t,base:n/1e3,kw:r,rpm:s,front:a,rear:o,paint:l,accent:c,trait:f,id:"B"+String(d+1).padStart(2,"0"),rearCamera:[2,6,7,8,10,11].includes(d),max:[47,54,72,59,61,66,71,74,76,56,86,89][d],cyl:[1,2,3,4,2,2,4,3,2,1,4,4][d]})),Cr=[["Saltfern Head",1260,11.6,"Day","Coastal bends","bay",[[0,0,0],[0,0,-90],[-50,3,-156],[-122,7,-198],[-150,8,-264],[-103,6,-318],[-10,5,-309],[54,4,-244],[140,9,-210],[200,10,-114],[177,6,-33],[87,2,34],[18,0,55],[0,0,30]]],["Glasswing Climb",1480,10.4,"Day","Mountain hairpins","alps",[[0,0,0],[0,0,-95],[62,10,-158],[166,18,-210],[178,20,-263],[117,24,-296],[10,28,-224],[-77,27,-205],[-123,24,-253],[-185,19,-230],[-211,15,-130],[-161,10,-57],[-99,6,-91],[-56,5,-63],[-87,2,32],[-32,0,77],[0,0,44]]],["Ironbark Flats",1640,13,"Dusk","Salt pan sprint","mesa",[[0,0,0],[0,0,-210],[0,0,-412],[30,1,-482],[124,3,-512],[211,6,-457],[250,8,-301],[179,5,-213],[209,3,-118],[318,6,-49],[309,7,45],[239,4,84],[142,1,44],[54,0,87],[0,0,50]]],["Lumen Yard",1790,11,"Night","Railway arches","night",[[0,0,0],[0,0,-112],[59,1,-173],[161,3,-185],[206,5,-247],[290,5,-266],[361,2,-193],[329,0,-113],[231,1,-63],[238,2,7],[374,2,94],[337,2,185],[195,1,155],[132,1,72],[48,0,117],[0,0,66]]],["Windlass Sound",1730,12,"Day","Tidal barrage","horizons",[[0,0,0],[0,0,-165],[0,0,-328],[37,2,-412],[126,5,-453],[231,12,-412],[222,17,-308],[166,15,-245],[212,10,-172],[331,6,-183],[390,4,-102],[353,3,23],[233,0,62],[105,0,14],[39,0,65],[0,0,42]]],["Bellbird Hollow",1910,10.8,"Day","Wooded descent","horizons",[[0,0,0],[0,0,-116],[-71,8,-209],[-152,15,-237],[-191,26,-326],[-140,34,-385],[-34,35,-340],[76,30,-405],[166,26,-368],[119,22,-279],[178,16,-199],[270,10,-111],[206,6,-20],[98,3,-83],[65,1,-29],[116,0,64],[36,0,97],[0,0,42]]],["Ochre Works",2030,12.6,"Dusk","Quarry esses","horizons",[[0,0,0],[0,0,-167],[0,1,-317],[-47,3,-386],[-198,5,-369],[-287,4,-431],[-394,9,-397],[-337,11,-275],[-378,15,-194],[-294,12,-133],[-265,8,-18],[-159,4,20],[-203,2,123],[-124,1,207],[-23,0,148],[0,0,53]]],["Lantern Reach",2100,12,"Night","Festival riverfront","horizons",[[0,0,0],[0,0,-117],[42,0,-215],[145,1,-271],[169,2,-357],[115,3,-400],[42,2,-350],[-65,0,-371],[-167,0,-277],[-135,1,-155],[-215,0,-61],[-163,0,50],[-64,1,83],[-13,1,178],[98,0,188],[144,0,89],[75,0,36],[18,0,75],[0,0,46]]],["Pearlcut Cove",1950,11.8,"Day","Limestone tunnel","expanse",[[0,0,0],[0,1,-110],[25,6,-176],[130,9,-239],[142,7,-317],[85,4,-372],[119,3,-462],[261,2,-474],[352,10,-396],[314,16,-299],[227,17,-209],[266,11,-117],[393,8,-96],[410,5,-4],[318,4,22],[227,3,-55],[115,3,-23],[109,1,93],[27,0,98],[0,0,42]]],["Maple Kilns",2160,11.6,"Day","Pottery village","expanse",[[0,0,0],[0,3,-95],[-67,10,-179],[0,18,-275],[82,25,-240],[170,30,-336],[291,35,-348],[323,37,-257],[192,34,-169],[166,29,-93],[245,19,-38],[360,14,-104],[443,11,-35],[397,6,112],[273,5,155],[228,2,68],[139,2,23],[94,0,139],[15,0,111],[0,0,40]]],["Solar Basin",2290,13.6,"Dusk","Solar straight","expanse",[[0,0,0],[0,0,-210],[0,0,-445],[0,0,-560],[0,0,-605],[14,0,-642],[38,0,-661],[144,2,-683],[213,4,-604],[200,9,-446],[311,12,-343],[312,9,-211],[234,6,-149],[146,5,-202],[92,4,-127],[188,3,-32],[255,0,78],[178,0,146],[34,0,103],[0,0,38]]],["Stormglass Port",2460,12.4,"Night","Ferry terminal","expanse",[[0,0,0],[0,0,-116],[74,1,-238],[226,1,-291],[270,3,-411],[186,2,-473],[69,0,-417],[-33,0,-510],[-142,0,-435],[-106,2,-309],[-207,4,-200],[-331,1,-229],[-383,0,-104],[-279,0,-35],[-133,1,-92],[-83,2,9],[-167,3,133],[-92,0,229],[19,0,162],[0,0,66]]]].map(([i,e,t,n,r,s,a],o)=>({code:"T"+String(o+1).padStart(2,"0"),service:[486,218,1680,336][o-8],name:i,length:e,width:t,time:n,tag:r,sky:s,points:a})),en=["Out of the Paddock","Find the Exit","Kiln Clock","First Rostrum","Keep It Tidy","Four Good Corners","Dustless Duel","Last Train"].map((i,e)=>({name:i,track:e%4,laps:1+(e>>2),skill:e<4?"Novice":"Sport",weather:"Dry",time:Cr[e%4].time,goal:["Finish one lap","1 clean exit","Finish in 65 s or less","Finish in the top 3","2 strikes or fewer","4 clean exits","Finish in the top 2","Win the race"][e],hint:["Brake by the ochre tower","Stand the bike up after the cistern","Tuck along the kiln straight","Pass beyond the second arch","Watch the outside of the right bend","Accelerate as you straighten","Pass on the salt pan","Attack the platform straight"][e],prize:["Sunseed rim tape","Fernline tank pad","Clay stripe","Signal red gloves","Shell white boots","Blackened alloy rims","Ember heel guards","Railway blue suit"][e],...[{},{exits:1},{limit:65e3},{place:3},{hits:2},{exits:4},{place:2},{place:1}][e]})),N1=[["First Shower","Rain","Day",1,"No barrier strikes","Brake early above the surf","Rainleaf fairing",{hits:0}],["Glass in the Cloud","Fog","Day",2,"Lap under 58 s","Use the cistern as a braking marker","Cloud silver levers",{fast:58e3}],["Red Air","Dust","Dusk",2,"155 km/h in trap","Tuck on the kiln straight","Ember copper heel guards",{peak:155,loan:2}],["Signals in the Rain","Rain","Night",2,"Top 3 \u2022 4 exits","Stand up beyond the lit arches","Rainstroke wheel stripe",{place:3,exits:4}],["Low Sun Run","Dry","Dusk",3,"Finish within 145 s","Check the tower split","Saffron tail stripe",{limit:145e3}],["Downhill Rhythm","Rain","Day",3,"6 exits \u2022 \u22644 hits","Ease on power after the glasshouse","Fern green jacket",{exits:6,hits:4}],["Kiln Pursuit","Dust","Day",3,"Top 2 \u2022 lap under 54 s","Use the sweeper split","Fired copper exhaust shield",{place:2,fast:54e3}],["Roundhouse Gold","Rain","Night",3,"Win \u2022 6 exits \u2022 \u22643 hits","Pass on the platform straight","Roundhouse helmet",{place:1,exits:6,hits:3}],["Across the Lock","Dry","Day",2,"Top 3 \u2022 trap 170 km/h","Tuck across the barrage","Lockgate fork decals",{place:3,peak:170,loan:6}],["Valley Discipline","Dry","Day",2,"At most 1 strike","Tightening bend at the tower","Blue gum knee sliders",{hits:1}],["Quarry Pair","Dry","Dusk",2,"Top 2 \u2022 6 exits","Pass beyond the conveyor","Quarry ochre rims",{place:2,exits:6}],["After the Lanterns","Dry","Night",2,"Top 3 \u2022 lap under 68 s","Brake before leaving the tunnel","Paper lantern livery",{place:3,fast:68e3}],["Barrage Rain","Rain","Dusk",3,"2 exits every lap","Follow the yellow boards","Tidal teal gloves",{each:2}],["Bells in the Mist","Fog","Day",3,"Top 2 \u2022 \u22643 strikes","Watch the downhill left","Silver bell tank trim",{place:2,hits:3}],["Three Turns Ahead","Dust","Day",3,"\u2264204 s \u2022 8 exits","Watch your cumulative splits","Sandglass race boots",{limit:204e3,exits:8}],["River Lights","Rain","Night",3,"Win \u2022 8 exits \u2022 \u22643 hits","Straighten for both river exits","Festival gold helmet",{place:1,exits:8,hits:3}],["Through the Cut","Dry","Day",2,"Top 3 \u2022 4 exits","Look beyond the blind right","Pearl edge fairing",{place:3,exits:4}],["Clay and Leaves","Dry","Day",2,"Lap under 72 s \u2022 \u22642 strikes","Crest at the pottery sheds","Russet seat stitching",{fast:72e3,hits:2,loan:10}],["Chasing the Sun","Dry","Dusk",2,"205 km/h in trap \u2022 Top 2","Brake after the speed trap","Sunfoil wheel finish",{place:2,peak:205,loan:10}],["Ferry Sprint","Dry","Night",2,"Top 2 \u2022 3 exits every lap","Stand up after the final S","Ferry white race suit",{place:2,each:3}],["Rain on Limestone","Rain","Day",3,"Top 3 \u2022 No strikes","Grip changes outside the tunnel","Seaspray tank graphic",{place:3,hits:0}],["Village Pursuit","Fog","Day",3,"Top 2 \u2022 Lap under 70 s","Watch the ridge before the late apex","Kiln smoke visor trim",{place:2,fast:7e4,loan:10}],["Three Lines in Red","Dust","Day",3,"\u2264220 s \u2022 3 exits every lap","Keep three clean exits on each lap","Basalt carbon cowl",{limit:22e4,each:3,loan:2}],["The Motacorn Crown","Rain","Night",3,"Win \u2022 10 exits \u2022 \u22642 strikes","Straighten between the last two gates","Crownline champion livery",{place:1,exits:10,hits:2,loan:11}]];for(let[i,[e,t,n,r,s,a,o,l]]of N1.entries())en.push({name:e,weather:t,time:n,laps:r,goal:s,hint:a,prize:o,...l,skill:i%8<4?"Sport":"Ace",track:i%4+4*Math.floor(i/8)});var Dt=(i,e,t)=>Math.max(e,Math.min(t,i)),ln=1/60;function cd(i){let e=Cr[i],t=e.length,n=new ri(e.points.map(h=>new k(...h)),!0);n.arcLengthDivisions=6e3;let r=t/n.getLength(),s=h=>(h%t+t)%t;function a(h){return n.getPointAt(s(h)/t).multiplyScalar(r)}function o(h,g=1){return a(h+g).sub(a(h-g)).normalize()}let l=Array.from({length:t},(h,g)=>{let x=a(g),m=o(g),p=new k(-m.z,0,m.x).normalize(),b=o(g+6,5).sub(o(g-6,5)).dot(p)/12,S=Dt(b*4,-.11,.11)*Dt(Math.min(g,t-g)/35,0,1);p.applyAxisAngle(m,S);let v=p.clone().cross(m).normalize(),R=new Bn().setFromRotationMatrix(new nt().makeBasis(p,v,m.clone().negate()));return{p:x,f:m,x:p,y:v,q:R,k:b,bank:S}});function c(h){let g=s(h),x=Math.floor(g),m=l[x],p=l[(x+1)%t],b=g-x;return{...m,p:m.p.clone().lerp(p.p,b),q:m.q.clone().slerp(p.q,b)}}let f=h=>l[Math.floor(s(h))],d=Array.from({length:4},(h,g)=>{let x=i===10&&g===0?566:Math.round(t*(g+.1)/4),m=i===10&&g===0?800:Math.round(t*(g+.96)/4),p=x;for(let S=x;S<m-26;S++)Math.abs(f(S).k)>Math.abs(f(p).k)&&(p=S);let b=p+12;for(;b<m&&Math.abs(f(b).k)>Math.abs(f(p).k)*.65;)b++;return i===10&&g===0&&(b=704),{entry:p-22,apex:p,out:b}});return{...e,id:i,at:c,sample:f,zones:d,samples:l,trap:i===10?[405,525]:i===2?[215,317]:i===4?[195,277]:null}}function Oh(i,e){if(!e.done||e.lap!==i.laps||e.sectors!==i.laps*4)return"Complete all sectors";let t=[];return i.exits&&e.exits<i.exits&&t.push("Clean exits "+e.exits+" / "+i.exits),i.each&&(e.byLap?.length!==i.laps||e.byLap.some(n=>n<i.each))&&t.push("Need "+i.each+" clean exits on every lap"),i.hits!=null&&e.hits>i.hits&&t.push(e.hits+" strikes (limit "+i.hits+")"),i.limit&&e.ms>i.limit&&t.push("Over by "+((e.ms-i.limit)/1e3).toFixed(3)+" s"),i.fast&&!(e.fastest<i.fast)&&t.push("Need a valid lap under "+i.fast/1e3+" s"),i.peak&&!(e.peak>=i.peak)&&t.push("Trap speed below "+i.peak+" km/h"),i.place&&e.place>i.place&&t.push("Finished P"+e.place+" \u2022 need P"+i.place+" or better"),t.join(" / ")}function hd(i,e,t,n,r=!0){if(!r||!n.done||n.unranked||n.endurance&&!Vr(n)||e>=en.length||e>=0&&(e>i.won||Oh(en[e],n)))return!1;let s=e===i.won;return s&&i.won++,i.best[t]=Math.min(i.best[t]||1/0,n.ms),s}function ud(i,e){let t=e.twin?[-1.6,1.6]:[-.9,1.9,-2.3,.3],n=e.twin?[0,0]:[0,4,8,12],r=t.map((o,l)=>({i:l,b:l?e.twin?e.second:[1,0,2][l-1]:e.bike,human:!l||!!e.twin,unranked:!!(e.twin||e.practice),invalidLaps:[],byLap:[],peak:0,fastest:1/0,draft:0,grip:1,penalty:0,invalid:!1,compression:0,posture:0,d:n[l],x:t[l],v:0,lean:0,roll:0,prevD:n[l],prevX:t[l],prevLean:0,lat:0,sectors:0,lap:0,hits:0,exits:0,lapExits:0,last:0,times:[],gear:1,rpm:1400,place:e.twin?1:4-l,done:!1,ms:0,clean:!0,contact:!1,rail:!1,turn:0,fork:0,shock:0,forkRate:0,shockRate:0,lift:0,slip:0,steering:0,impact:{left:0,right:0,nose:0,tail:0},damage:0,checkpoint:0,fade:0,warning:0,frontHeight:0,rearHeight:0,frontUse:0,rearUse:0}));for(let o of r)tu(o,e),o.endurance=!!e.endurance,o.unranked||(o.unranked=!!e.drill||!!e.trial);(e.trial||e.drill)&&(r.length=1),e.drill&&(r[0].d=r[0].prevD=i.service-99);let s=e.practice,a=i.zones[e.zone||0];return s&&(r.length=1,r[0].d=r[0].prevD=Math.max(0,a.entry-110)),{track:i,config:{...e},riders:r,p:r[0],ticks:0,sky:Os(e.weather,0,e.seed),practiceEnd:s?a.out+12:null}}function F1(i,e,t){let{track:n,config:r}=i,s=n.length;if(e.d<=t||e.done)return;let a=e.lap*s,o=t-a,l=e.d-a;n.trap&&l>=n.trap[0]&&l<=n.trap[1]&&(e.peak=Math.max(e.peak,e.v*3.6)),o<(n.id===0?63:n.zones[0].out)&&l>=(n.id===0?63:n.zones[0].out)&&(e.split=Math.round(i.ticks*1e3/60)+e.penalty,e.splitUntil=i.ticks+105);for(let f of n.zones)o<f.entry&&l>=f.entry&&(e.clean=!0),(e.contact||e.rail||e.off)&&(e.clean=!1),o<f.apex&&l>=f.apex&&(e.entryLean=e.lean),o<f.out&&l>=f.out&&e.clean&&e.v>=35/3.6&&(Math.abs(e.lean)<.17454||Math.abs(e.entryLean)>Math.abs(e.lean)||Math.abs(e.prevLean)>Math.abs(e.lean))&&!e.gates?.has(f)&&((e.gates??(e.gates=new Set)).add(f),e.exits++,e.lapExits++,e.flash=i.ticks+70);if(r.practice){e.d>=i.practiceEnd&&(e.done=!0,e.ms=Math.round(i.ticks*1e3/60));return}let c=(e.sectors+1)*s/4;if(t<c&&e.d>=c&&(e.sectors++,e.checkpoint=c,e.sectors%4===0)){e.lap++,e.gates?.clear(),e.byLap.push(e.lapExits),e.lapExits=0;let f=e.penalty+Math.round((i.ticks-(e.d-c)/(e.d-t))*1e3/60);e.times.push(f-e.last),e.invalidLaps.push(e.invalid),e.invalid||(e.fastest=Math.min(e.fastest,f-e.last)),e.invalid=!1,e.last=f,e.lap===r.laps&&(r.endurance&&!Vr(e)&&(e.unranked=!0),e.done=!0,e.ms=f,e.d=c)}}var yi=(i,e,t)=>i+Dt(e-i,-t,t);function B1(i,e){return e.some(t=>t!==i&&!t.done&&t.v>14&&t.d-i.d>2.4&&t.d-i.d<19&&Math.abs(i.x-t.x)<.83)}function O1(i,e,t,n,r){if(Math.abs(r)>.028)return null;for(let s of e.x>0?[-1,1]:[1,-1]){let a=e.x+s*2;if(!(Math.abs(a)>n-.65)&&!t.some(o=>o!==i&&o!==e&&!o.done&&o.d>i.d-4&&o.d<e.d+7&&o.x>=Math.min(a,i.x)-1.23&&o.x<=Math.max(a,i.x)+1.23))return a}return null}function kh(i,e=i.p){if(e.done||i.config.practice||i.config.drill)return!1;e.service.phase!=="track"&&(e.service.phase="track",e.service.remaining=0,e.service.waiting=!1);let t=Math.min(e.checkpoint,e.d),n=[0,-1.4,1.4,-2.8,2.8].find(r=>!i.riders.some(s=>s!==e&&!s.done&&Math.abs(s.d-t)<6&&Math.abs(s.x-r)<1.04));return n===void 0?!1:(e.penalty+=3e3,e.recoveryTime=i.ticks+140,Object.assign(e,{previousPose:void 0,d:t,prevD:t,slip:0,fork:0,shock:0,forkRate:0,shockRate:0,lift:0,steering:0,warning:0,fade:0,frontHeight:0,rearHeight:0,off:!1,brake:!1,posture:0,x:n,prevX:n,line:n,lat:0,turn:0,lean:0,prevLean:0,v:0,gear:1,rpm:1400,rail:!1,contact:!1,clean:!1,invalid:!0}),!0)}function Lo(i,e,t){i.impact[e]=Dt(i.impact[e]+t,0,1),i.damage=Math.min(1,Object.values(i.impact).reduce((n,r)=>n+r,0)*.65)}function ad(i,e,t,n,r){let s=e+"Rate";i[s]+=ln*((t-i[e])*n*n-1.64*n*i[s]),i[e]=Dt(i[e]+ln*i[s],-.026,r)}function ld(i,e,t,n){let r=i.sample(t),s=r.p.x-e.p.x,a=r.p.y-e.p.y,o=r.p.z-e.p.z;return s*e.y.x+a*e.y.y+o*e.y.z+Dt((Math.abs(n)-i.width/2)*.105,0,.052)}function jl(i){return i.config.twin?i.riders.every(e=>e.done):i.p.done}function fd(i,e={},t={}){if(jl(i))return;i.ticks++;let{riders:n,track:r,config:s}=i,a=i.sky=Os(s.weather,i.ticks,s.seed);for(let o of n){if(o.done)continue;id(o);let l=Qh(o,r,a,s.weather);if(iu(i,o))continue;if(o.fade>0){--o.fade===0&&kh(i,o);continue}let{i:c,d:f,x:d,v:u}=o,h=ft[o.b],g=r.sample(f),x=r.width/2+.35,m=c?t:e,p=r.width/2,b=[d+h.base*.5*o.lat/Math.max(u,3),d-h.base*.5*o.lat/Math.max(u,3)];o.kerb=b.some(ee=>Math.abs(ee)>p-.31),o.off=Math.abs(d)>p+.22;let S=l*(o.kerb?.88-.22*o.water:1);o.grip=S,o.draft=yi(o.draft,B1(o,n)?1:0,ln*3),o.prevD=f,o.prevX=d,o.prevLean=o.lean,o.contact=!1;let v=(m.right?1:0)-(m.left?1:0),R=m.go?1:s.cruise?.44:0,E=m.brake?1:0,C=h.max;for(let ee=0;ee<=(s.weather==="Fog"?98:148);ee+=6)C=Math.min(C,Math.sqrt(13.8*S/(Math.abs(r.sample(f+ee).k)+3e-4)+ee*15*S));if(o.warn=u>C*.93,o.human)(s.assists?.[c]??s.assist)&&u>C&&(E=Math.max(E,Dt((u-C)*.34,0,1)));else{let ee=({Novice:.66,Sport:.815,Ace:.96}[s.skill]||.8)+[0,-.028,.012,.036][c],_e=n.find(Re=>Re!==o&&!Re.done&&Re.d>f&&Re.d<f+17&&Math.abs(Re.x-d)<1.55),Ae=[0,2.2,-2.3,0][c]+Math.sin(f/50+c)*.45;if(c===3&&s.skill==="Novice"&&(Ae+=1.34),o.yielding=!1,_e){let Re=O1(o,_e,n,x,r.sample(f+14).k);Re==null?(o.yielding=!0,Ae=d,C=Math.min(C,Math.max(2,_e.v+(_e.d-f-6)*.56))):Ae=Re}v=Dt((Ae-d)*.64,-1,1),R=u<C*ee?ee:0,E=u>C*ee+1?.75:0}if(s.endurance&&!o.service.visits&&(s.drill||o.service.lap===o.lap&&o.lap>=2&&o.lap<=4)){let ee=r.service-42-f%r.length;if(ee>0&&ee<170){let _e=Math.sqrt(277.7777777777778+ee*13*S);u>_e&&(R=0,E=Math.max(E,Dt((u-_e)*.75,0,1)))}}o.brake=E>0,o.tuck=(o.human?!!m.tuck:u>27)&&!E&&u>12&&Math.abs(o.lean)<.5,o.posture=yi(o.posture,o.tuck?1:0,ln*4);let I=Dt(E*.23-R*.12,-.13,.25),M=g.k*u*u,T=Math.abs(M-9.81*Math.sin(g.bank)),N=(ee,_e)=>Math.hypot(T/(16.7*S),_e/(16.7*S*ee)),W=(6.9+h.kw/30)*R*Math.max(0,1-(u/h.max)**2);o.frontUse=N(.51+I,E*9.8),o.rearUse=N(.49-I,E?E*3.2:W*.74);let Y=E?0:Math.max(0,o.rearUse-.94)*Math.min(1,Math.abs(o.lean)*1.7)*R,$=s.traction!==!1;o.slip=yi(o.slip,Dt(Y*($?.33:1),0,.76),ln*(Y>o.slip?1.86:1.29)),o.slip>.081&&(o.warning=i.ticks+33);let ne=Math.min(1,1/Math.max(o.frontUse,o.rearUse,1)),J=1-Math.min(.44,($?.72:.42)*o.slip),ce=[2.8,2,1.8,1.6,3.3,2.6,1.75,2.2,3.25,3.4,2.2,2.7][o.b]*(.68+.44*o.rpm/h.rpm),q=E?-13*(1-Dt((o.brakeTemp-515)/940,0,.2))*S*E*ne*(1-.28*Math.abs(Math.sin(o.lean))):R*J*(o.b===11&&o.shift>i.ticks?.26:1)*((6.9+h.kw/30)*(256/(h.mass+75))**.3*(o.b===6?.86+.2*o.rpm/h.rpm:1))*(1-(u/(h.max*(1+o.posture*.055+o.draft*.035)))**2)-(R?.26:ce)-g.f.y*8-o.damage*.52*Math.min(1,u/40);o.v=Dt(u+q*ln,0,h.max*1.07);let re=o.b===9,ye=h.base*.5;o.frontHeight=ld(r,g,f+ye,b[0]),o.rearHeight=ld(r,g,f-ye,b[1]),ad(o,"fork",o.frontHeight-q*(re?.006:.0038),re?15:21,re?.098:.075),ad(o,"shock",o.rearHeight+q*.0026,17,.068),o.steering=yi(o.steering,Dt(Math.atan(h.base*g.k)+v*.16/(1+u*.16),-.21,.21),ln*1.8),o.lift=yi(o.lift,Math.max(0,q-9.2)*Math.min(1,u/6)*Math.max(0,1-u/33)*($?.009:.023),ln*.18),o.turn=yi(o.turn,v,.062*S),o.compression=yi(o.compression,Dt(q/10,0,1),ln*5);let ae=Math.sign(M)*Math.max(0,Math.abs(M)-15.4*S);v&&(o.line=Dt(d+o.lat*.16,-p+.65,p-.65));let Se=o.turn*Math.min(6.8,u*.49)*Math.sqrt(S)-Dt(ae*.52,-9,9)-Math.sign(o.lean)*o.slip*1.72-(!o.human||!(s.assists?.[c]??s.assist)||v?0:(d-(o.line??(s.twin?c?1.6:-1.6:0)))*.38);if(o.lat=yi(o.lat,Se,ln*17*S),o.x+=o.lat*ln,o.lean=yi(o.lean,Dt((Math.atan2(M+6.5*o.turn*Math.min(u/10,1),9.81)-g.bank)*Math.min(1,u/4),-1.03,1.03),ln*(o.b===9?3.4:o.b===10?2.36:o.b===7?2.49:o.b===6?3.08:2.85)*Math.sqrt(S)),Math.abs(o.x)>=x){if(!o.rail){if(o.hits++,Lo(o,o.x<0?"left":"right",.21+Math.abs(o.lat)*.067+u*.005),!s.practice&&o.human&&(u>25&&Math.abs(o.lat)>4.25||u>49)){o.fade=33,o.v=0,o.clean=!1,o.prevD=o.d;continue}o.v*=.68}o.rail=!0,o.lat=0,o.x=Dt(o.x,-x,x),o.v=Math.max(0,o.v-.18)}else Math.abs(o.x)<x-.22&&(o.rail=!1);o.d+=o.v*ln/(1-Dt(o.x*g.k,-.17,.17)),o.roll+=Math.hypot(o.v,o.lat)*ln/.306;let qe=o.b===11?[2.69,1.94,1.52,1.29,1.12,1]:[2.82,2.08,1.66,1.36,1.15,1],je=o.v*60/(2*Math.PI*.306),Te=h.rpm*2*Math.PI*.306/(60*h.max),Q=()=>Math.max(1400+R*1350*Math.max(0,1-o.v/6),je*Te*qe[o.gear-1]);Q()>h.rpm*.98&&o.gear<6&&(o.gear++,o.shift=i.ticks+5),Q()<h.rpm*.6&&o.gear>1&&o.gear--,o.rpm=yi(o.rpm,Q(),ln*24500)}for(let o of n)for(let l of n)if(o.i<l.i&&o.service.phase==="track"&&l.service.phase==="track"&&!(o.protectedUntil>i.ticks||l.protectedUntil>i.ticks)&&!o.fade&&!l.fade&&!o.done&&!l.done&&Math.abs(o.d-l.d)<1.9&&Math.abs(o.x-l.x)<.92){if(!o.touching?.has(l.i)){let h=Math.abs(o.v-l.v);if(Math.abs(o.d-l.d)>1.12&&h>3){let g=o.d>l.d?o:l;Lo(g===o?l:o,"nose",.18+h*.016),Lo(g,"tail",.11+h*.012)}else Math.abs(o.lat-l.lat)>1.8&&(Lo(o,o.x<l.x?"right":"left",.12),Lo(l,l.x<o.x?"right":"left",.12))}(o.nextTouch??(o.nextTouch=new Set)).add(l.i),o.contact=l.contact=!0;let c=o.x>l.x?1:-1,f=(.93-Math.abs(o.x-l.x))*.5*c;o.x+=f,l.x-=f;let d=o.d<l.d?o:l,u=d===o?l:o;d.v=Math.min(d.v,u.v*.98)}for(let o of n)o.touching=o.nextTouch,o.nextTouch=null,o.fade||F1(i,o,o.prevD);for(let o of n)o.place=1+n.filter(l=>l!==o&&(l.done?!o.done||l.ms<o.ms:l.d>o.d)).length}function Mi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Et,c=0;for(let f=0;f<i.length;++f){let d=i[f],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0,d=[];for(let u=0;u<i.length;++u){let h=i[u].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+f);f+=i[u].attributes.position.count}l.setIndex(d)}for(let f in s){let d=dd(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let h=[];for(let x=0;x<a[f].length;++x)h.push(a[f][x][u]);let g=dd(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function dd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new Lt(a,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,h=f.count;u<h;u++)for(let g=0;g<t;g++){let x=f.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}function k1(i){if(!i||i.type!=="MeshStandardMaterial"||i.map||i.emissiveMap||i.emissive.getHex()!==0||i.transparent||i.alphaTest||i.side!==_t||!i.depthWrite||i.vertexColors||i.flatShading||i.normalMap||i.envMap||i.roughnessMap||i.metalnessMap||i.alphaMap||i.aoMap||i.bumpMap||i.polygonOffset||i.wireframe||i.displacementMap)return null;if(!Object.hasOwn(i,"onBeforeCompile"))return"plain";let e=i.customProgramCacheKey();return/^moto-finish-[012]$/.test(e)?e:null}function pd(i,e,t){e&&(i.uniforms.rigMatrices={value:e},i.vertexShader=`attribute float rigIndex;
 uniform mat4 rigMatrices[${e.length}];
 `+i.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 transformed=(rigMatrices[int(rigIndex)]*vec4(transformed,1.)).xyz;`),t||(i.vertexShader=i.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
 mat3 rAxes=mat3(rigMatrices[int(rigIndex)]);
 objectNormal=mat3(cross(rAxes[1],rAxes[2]),cross(rAxes[2],rAxes[0]),cross(rAxes[0],rAxes[1]))*objectNormal;`))),!t&&(i.vertexShader=`attribute vec2 surfaceRM; varying vec2 vSurfaceRM;
`+i.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vSurfaceRM=surfaceRM;`),i.fragmentShader=`varying vec2 vSurfaceRM;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=vSurfaceRM.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=vSurfaceRM.y;`))}function z1(i,e,t,n){let r=[],s=[],a=t[0].material,o=new nt;for(let h of t){let g=h.material,x=h.geometry,m=new Et;m.setAttribute("position",x.attributes.position),m.setAttribute("normal",x.attributes.normal),m.setIndex(x.index);let p=m.attributes.position.count,b=new Float32Array(p*3),S=new Float32Array(p*2);for(let v=0;v<p;v++)g.color.toArray(b,3*v),S[2*v]=g.roughness,S[2*v+1]=g.metalness;if(m.setAttribute("color",new Lt(b,3)),m.setAttribute("surfaceRM",new Lt(S,2)),n){h.updateMatrix();let R=n.arms.some(E=>Object.values(E).includes(h))||!h.matrix.equals(o)?h:h.parent;s.includes(R)||s.push(R),m.setAttribute("rigIndex",new Lt(new Uint8Array(p).fill(s.indexOf(R)),1))}r.push(m)}if(s.length>40)return;let l=Mi(r);if(!l)return;let c=n?s.map(()=>new nt):null,f=a.clone();f.color.setHex(16777215),f.vertexColors=!0;let d="motacorn-physical-"+e+"-"+s.length;f.customProgramCacheKey=()=>d,f.onBeforeCompile=(h,g)=>{a.onBeforeCompile(h,g),pd(h,c,!1)};let u=new Ht(l,f);if(u.name=d,n){let h=new gs({depthPacking:Hl});h.customProgramCacheKey=()=>d+"-depth",h.onBeforeCompile=p=>pd(p,c,!0),u.customDepthMaterial=h,u.castShadow=!0;let g=new nt,x=!0,m=()=>{if(x){g.copy(i.matrixWorld).invert();for(let p=0;p<s.length;p++)c[p].multiplyMatrices(g,s[p].matrixWorld);x=!1}};u.onBeforeRender=u.onBeforeShadow=m,u.frustumCulled=!1,u.userData.invalidate=()=>{x=!0}}for(let h of t)s.includes(h)?h.visible=!1:h.removeFromParent(),h.geometry.dispose();return i.add(u),u}function Ql(i,e=null,t=[]){let n=new Map,r=[];i.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||!s.visible||!s.geometry.index||!s.geometry.attributes.normal||s.receiveShadow||t.includes(s.material)||s.children.length||!e&&(s.parent!==i||s.position.lengthSq()||s.quaternion.w!==1||s.scale.x!==1||s.scale.y!==1||s.scale.z!==1))return;let a=k1(s.material);a&&(n.has(a)||n.set(a,[]),n.get(a).push(s))});for(let[s,a]of n){if(a.length<2)continue;let o=z1(i,s,a,e);o&&r.push(o)}if(e&&r.length){let s=e.update;e.update=function(a,o){s.call(this,a,o);for(let l of r)l.userData.invalidate()}}return r}function md(i,e,t=!1){let n=[],r=[],s=[],a=u=>{let h=r.indexOf(u);return h!==-1?h:(r.push(u),r.length-1)};if(i.lean.traverse(u=>{if(!u.isMesh)return;let h=u.material,g=u.geometry,x=i.arms.some(E=>Object.values(E).includes(u)),m=a(x?u:u.parent);if(x||(u.updateMatrix(),g.applyMatrix4(u.matrix)),t&&!x&&h!==i.lamp){let E=h.color.getHex();if((E===10857648||E===4540753||E===1316892)&&u.parent===i.body){let C=g.attributes.position,I=g.index?.array;if(I){let M=[];for(let T=0;T<I.length;T+=3){let N=I[T];(C.getZ(N)>.15||C.getY(N)>.75||Math.abs(C.getX(N))>.19)&&M.push(I[T],I[T+1],I[T+2])}M.length&&g.setIndex(M)}}}let p=g.attributes.position.count;g.index||g.setIndex(Array.from({length:p},(E,C)=>C));for(let E of Object.keys(g.attributes))E!=="normal"&&E!=="position"&&g.deleteAttribute(E);let b=h.color.clone().convertLinearToSRGB(),S=new Uint8Array(p*4),v=new Uint8Array(p),R=h===i.lamp?255:h.isMeshBasicMaterial?254:Math.round(210*(1-(h.roughness??.5)));for(let E=0;E<p;E++)S.set([b.r*255,b.g*255,b.b*255,R],E*4),v[E]=m;g.setAttribute("coat",new Lt(S,4,!0)),g.setAttribute("jointId",new Lt(v,1)),n.push(g),s.push(u)}),r.length>48)throw Error("Rider joint limit exceeded");let o=Mi(n);for(let u of s)u.visible=!1,r.includes(u)||u.removeFromParent(),u.geometry.dispose(),u.material.dispose();let l=Array.from({length:48},(u,h)=>r[h]?.matrixWorld||new nt),c=new nt,f=new kn({uniforms:{pose:{value:l},clipFromWorld:{value:c},sun:{value:e?.76:1},braking:{value:0},wear:i.wear},side:_t,vertexShader:`
 attribute vec4 coat;attribute float jointId;uniform mat4 pose[48]; uniform mat4 clipFromWorld;
 uniform float braking;uniform float sun;uniform vec4 wear;
 varying vec3 rgb;
 void main(){
  mat4 part=pose[int(jointId)];
  vec4 wp=part*vec4(position,1.0);
  mat3 axes=mat3(part);
  vec3 N=normalize(axes*(normal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]))));
  vec3 V=normalize(cameraPosition-wp.xyz);
  vec3 R=reflect(-V,N);
  float sky=smoothstep(-.3,.6,R.y);
  float edge=1.-abs(dot(N,V));
  float soft=.54+.27*N.y+.32*max(dot(N,vec3(-.5,.75,.43)),0.);
  float strip=1.-smoothstep(.025,.16,abs(R.y-.29));
  float spec=max(dot(R,vec3(-.58,.67,.463)),0.);
  float lustre=coat.a;
  rgb=coat.rgb*(soft*sun+.12+sky*.23*lustre)
      +vec3(.75,.86,1.)*(.105*sky+.32*strip+.5*pow(spec,18.)+.235*edge*edge)*lustre;
  float rim=max(0.,dot(N,vec3(.82,.26,-.5)));
  rgb+=vec3(1.,.69,.35)*rim*rim*edge*.23*lustre;
  if(lustre>.995)rgb=coat.rgb;
  if(lustre>.999)rgb=mix(coat.rgb,vec3(1.,.45,.2),braking);
  float scrape=position.x<0.?wear.x:wear.y;
  if(abs(position.x)>.14 && position.y>.4 && position.y<.89 && abs(position.z)<.58)
    rgb=mix(rgb,vec3(.64,.62,.6),scrape*.37);
  gl_Position=clipFromWorld*wp;
 }`,fragmentShader:"varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}"});t&&(f.vertexShader=f.vertexShader.replace("float spec=max(dot(R,vec3(-.58,.67,.463)),0.);","float spec=0.;").replace(".5*pow(spec,18.)","0."));let d=new Ht(o,f);return o.boundingSphere=new Yn(new k(0,.58,0),1.95),d.frustumCulled=!0,d.onBeforeRender=(u,h,g)=>{g&&c.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),f.uniforms.braking.value=i.lamp.color.g>.06?1:0},i.root.add(d),i.skin=d,i}function zh(i){let e=Math.ceil(i.length/12),t=i.length/e,n=[],r=new Map;function s(d,u){let h=(Math.round(d/5)+4096)*8192+Math.round(u/5);if(r.has(h))return r.get(h);let g=1/0,x=0;for(let m=0;m<e;m++){let p=i.samples[Math.floor(m*t)].p,b=(p.x-d)**2+(p.z-u)**2;b<g&&(g=b,x=m)}return r.set(h,x),x}function a(d){let u=d.geometry,h=u.attributes.position.array,g=u.index?.array;if(!h||d.isInstancedMesh)return;let x=g?.length??h.length/3;if(x<72)return;let m=Array.from({length:e},()=>[]);for(let v=0;v<x;v+=3){let R=g?g[v]:v,E=g?g[v+1]:v+1,C=g?g[v+2]:v+2,I=(h[3*R]+h[3*E]+h[3*C])/3,M=(h[3*R+2]+h[3*E+2]+h[3*C+2])/3;m[s(I,M)].push(R,E,C)}let p=[0],b=[];for(let v=0;v<e*2;v++){for(let R of m[v%e])b.push(R);p.push(b.length)}u.setIndex(b);let S=m.map(v=>{if(!v.length)return null;let R=new qn,E=new k;for(let C of v)R.expandByPoint(E.fromArray(h,C*3));return R.expandByScalar(.02)});n.push({o:d,g:u,offset:p,bounds:S}),o=-1}let o=-1,l=-1;function c(d,u,h){let g=(Math.floor((d-u)/t)%e+e)%e,x=g+Math.min(e,Math.ceil((h+u)/t)+1);if(!(g===o&&x===l)){o=g,l=x;for(let{o:m,g:p,offset:b}of n)p.setDrawRange(b[g],b[x]-b[g]),m.visible=b[x]!==b[g]}}function f(d){if(!(o<0))for(let{o:u,g:h,offset:g,bounds:x}of n){let m=o,p=l;for(;m<p;){let v=x[m%e];if(v&&d.intersectsBox(v))break;m++}for(;p>m;){let v=x[(p-1)%e];if(v&&d.intersectsBox(v))break;p--}let b=g[m],S=g[p]-b;(h.drawRange.start!==b||h.drawRange.count!==S)&&h.setDrawRange(b,S),u.visible=S!==0}}return{include:a,follow:c,clip:f}}function ec(i,e,t){let n=new Pt({vertexColors:!0,side:_t}),r=[];for(let s of[...i.children]){if(!s.isMesh||s.material.map||s.material.transparent)continue;let a=s.material,o=s.geometry,l=o.attributes.normal,c=e?.54:t?.82:1,f=a.color,d=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let h=a.isMeshBasicMaterial?1:Math.max(.18,.68+.28*l.getY(u)+.19*l.getZ(u)-.19*l.getX(u))*c;d[u*3]=f.r*h,d[u*3+1]=f.g*h,d[u*3+2]=f.b*h}o.setAttribute("color",new Lt(d,3)),o.deleteAttribute("normal"),o.deleteAttribute("uv"),o.index||o.setIndex(Array.from({length:l.count},(u,h)=>h)),r.push(o),i.remove(s)}r.length&&i.add(new Ht(Mi(r),n))}function gd(i,e){let t=i.at(e);return t.f=new k(0,0,-1).applyQuaternion(t.q),t.x=new k(1,0,0).applyQuaternion(t.q),t.y=new k(0,1,0).applyQuaternion(t.q),t}var xd=Object.freeze({radius:3.25,size:256});function _d(i){let e=document.createElement("canvas");e.width=448,e.height=168;let t=e.getContext("2d"),n=new Li(e);n.colorSpace=jt;let r=new Ht(new Wt(.296,.111),new Pt({map:n,toneMapped:!1}));r.position.set(0,.064,-.037),r.rotation.x=-.32,i.add(r);let s="";function a(o,l,c,f,d){t.fillStyle=d,t.font="bold "+f+"px monospace",t.fillText(o,l,c)}return o=>{let l=ft[o.b],c=Math.round(o.v*3.6),f=Math.round(o.rpm/100)*100,d=[o.b,o.gear,c,f].join("/");if(d===s)return;s=d;let u=["#ffcf8b","#b2dec8","#46f3d2","#efe146","#c8e9d6","#f47b41","#31ccff","#e3f1ff","#ee9561","#ff984b","#6da9ff","#ed405f"][o.b],h=Math.min(1,o.rpm/l.rpm),g=o.b%3;t.fillStyle="#091016",t.fillRect(0,0,448,168),t.fillStyle=u,t.fillRect(0,0,448,4);let x="#ff6449";if(g===0){for(let m=0;m<=32;m++){let p=2.53+m*.135;t.beginPath(),t.strokeStyle=m/32>h?"#37515a":m>27?x:u,t.lineWidth=m%4?5:8,t.moveTo(92+62*Math.cos(p),89+62*Math.sin(p)),t.lineTo(92+74*Math.cos(p),89+74*Math.sin(p)),t.stroke()}a(o.gear,73,109,62,"white"),a(c,188,114,88,u),a("KM/H",371,112,23,"white"),a(l.id+" / "+f+" RPM",208,150,21,"#c2d2df")}else{let m=g===1?24:34;for(let b=0;b<m;b++){let S=g===1?15+b*.89:30;t.fillStyle=b/m>h?"#2a3a43":b/m>.85?x:u,t.fillRect(13+b*(421/m),47-S,421/m-3,S)}let p=g===1?0:329;t.fillStyle=u,t.fillRect(12+p,57,94,98),a(o.gear,35+p,135,77,"#0c1517"),a(c,g===1?122:17,131,84,"white"),a("KM/H",g===1?294:187,131,26,u),a(l.id+"   "+f+" RPM",g===1?133:17,156,20,"#c0d7e3")}n.needsUpdate=!0}}function vd(i,e){let t=[];for(let s=0;s<e.length;s+=16){let a=Math.min(e.length,s+16),o=1/0,l=-1/0,c=1/0,f=-1/0;for(let d=s;d<a;d++){let u=e[d].elements;o=Math.min(o,u[12]),l=Math.max(l,u[12]),c=Math.min(c,u[14]),f=Math.max(f,u[14])}t.push({a:s,end:a,x0:o,x1:l,z0:c,z1:f})}let r=new Int32Array(e.length).fill(-1);return(s,a)=>{let o=0,l=1/0,c=-1,f=a*a;for(let u of t){let h=Math.max(0,u.x0-s.x,s.x-u.x1),g=Math.max(0,u.z0-s.z,s.z-u.z1);if(!(h*h+g*g>=f))for(let x=u.a;x<u.end;x++){let m=e[x].elements;(m[12]-s.x)**2+(m[14]-s.z)**2>=f||(r[o]!==x&&(i.setMatrixAt(o,e[x]),r[o]=x,l=Math.min(l,o),c=o),o++)}}if(i.count=o,i.visible=o>0,c<0)return;let d=i.instanceMatrix;d.updateRanges.length>=6?(d.clearUpdateRanges(),d.addUpdateRange(0,d.array.length)):d.addUpdateRange(l*16,(c+1-l)*16),d.needsUpdate=!0}}function yd(i,e,t,n){let r=new Pt({map:i,opacity:t,transparent:!0,depthWrite:!1}),s=new Wt(80,12),a=e.flatMap((l,c)=>[l.x,l.y,l.z,c]);s.setAttribute("anchor",new Zi(new Float32Array(a),4)),r.onBeforeCompile=l=>{l.uniforms.motionClock=n,l.vertexShader=`attribute vec4 anchor;uniform float motionClock;
`+l.vertexShader.replace("#include <project_vertex>",`
    vec3 centre=anchor.xyz;
    centre.x+=sin(motionClock*.11+anchor.w)*10.;
    vec4 mvPosition=viewMatrix*vec4(centre,1.);
    mvPosition.xy+=position.xy;
    gl_Position=projectionMatrix*mvPosition;
   `)};let o=new gr(s,r,e.length);return o.frustumCulled=!1,o.renderOrder=-1,o}function Md(i,e){i.onBeforeCompile=t=>{t.uniforms.motionClock=e,t.vertexShader=`uniform float motionClock;
`+t.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float u=position.x+1.65;
    transformed.z=u*.095*sin(4.*u-motionClock*3.6);
   `)}}var gt=(...i)=>new k(...i),Ct=Math.PI;function Ut(i,e=0,t=0,n=0){let r=new di;return r.lod=i.lod||0,i.add(r),r.position.set(e,t,n),r}function Rt(i,e,t,n=0,r=0,s=0){let a=new Ht(e,t);return a.lod=i.lod||0,i.add(a),a.position.set(n,r,s),a}var We=(i,e=.5,t=.32)=>new xr({color:i,metalness:e,roughness:t,side:_t}),zt=i=>new Pt({color:i,side:_t}),kt=(i,e,t,n,r,s,a,o)=>Rt(i,new Yi(s,a,o),e,t,n,r),Xe=(i,e,t,n,r,s,a,o)=>{let l=Rt(i,new mi(1,s<.005?5:[22,12,5,5][i.lod||0],s<.005?3:[14,8,3,3][i.lod||0]),e,t,n,r);return l.scale.set(s,a,o),l};function ue(i,e,t,n,r,s=r,a=12){let o=gt(...t),l=gt(...n),c=l.clone().sub(o),f=Rt(i,new ms(s,r,c.length(),Math.min(a,[32,9,4,3][i.lod||0]),1,i.lod>=2&&r<.088),e,...o.lerp(l,.5).toArray());return f.quaternion.setFromUnitVectors(gt(0,1,0),c.normalize()),f}var mt=(i,e,t,...n)=>Rt(i,new xo(new ri(n.map(r=>gt(...r))),[16,10,4,3][i.lod||0],t,[8,6,3,3][i.lod||0]),e),Ni=(i,e,t,n,r,s,a,o=0,l=Ct*2)=>{let c=Rt(i,new gi(s,a,[10,7,3,3][i.lod||0],[48,32,11,9][i.lod||0],l),e,t,n,r);return c.rotation.set(o,Ct/2,0),c};function Jt(i){let e=new Map,t=i.children.every(n=>!n.isMesh||n.geometry.index);for(let n of[...i.children]){if(!n.isMesh)continue;if(i.lod>=2){let s=n.geometry,a=s.parameters||{},o=i.lod===3?.014:.012;if(s.type==="SphereGeometry"&&Math.max(n.scale.x,n.scale.y,n.scale.z)<.041||s.type==="TubeGeometry"&&a.radius<o||s.type==="CylinderGeometry"&&Math.max(a.radiusTop,a.radiusBottom)<o||s.type==="TorusGeometry"&&a.radius<.15||s.type==="BoxGeometry"&&Math.max(a.width,a.height,a.depth)<.064){i.remove(n),s.dispose();continue}}n.updateMatrix();let r=!t&&n.geometry.index?n.geometry.toNonIndexed():n.geometry;n.material.map||r.deleteAttribute("uv"),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(r.applyMatrix4(n.matrix)),i.remove(n)}for(let[n,r]of e)Rt(i,Mi(r),n)}function tn(i,e,t,n=.73){let r=[],s=[],a=[32,22,10,8][i.lod||0],o=h=>new ri(h,!1,"catmullrom",.34),l=o(t.map(([h,g,x])=>gt(h,g,x))),c=o(t.map(h=>gt(h[3],0,0))),f=h=>Math.sign(h)*Math.abs(h)**n,d=(t.length-1)*[5,3,1,1][i.lod||0];for(let h=0;h<=d;h++){let{x:g,y:x,z:m}=l.getPoint(h/d),p=c.getPoint(h/d).x;for(let b=0;b<a;b++){let S=b*2*Ct/a;if(r.push(p*f(Math.cos(S)),(m+x)/2+(m-x)*.5*f(Math.sin(S)),g),h){let v=(h-1)*a+b,R=(h-1)*a+(b+1)%a;s.push(v,R,v+a,R,R+a,v+a)}}}let u=new Et;u.setAttribute("position",new et(r,3)),u.setIndex(s),u.computeVertexNormals(),Rt(i,u,e)}function nn(i,e,t,n){let r=new Et().setFromPoints(n.map(([a,o,l])=>gt(t*a,o,l))),s=[];for(let a=2;a<n.length;a++)s.push(a%2?a-1:a-2,a%2?a-2:a-1,a);r.setIndex(s),r.computeVertexNormals(),Rt(i,r,e)}function Do(i,e){i.customProgramCacheKey=()=>"moto-finish-"+e,i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 materialPoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
materialPoint=position;`),t.fragmentShader=`varying vec3 materialPoint;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 vec2 fibre=vec2(materialPoint.z+.4*materialPoint.y,materialPoint.x+.73*materialPoint.y)*240.;
 float atten=1.-smoothstep(.4,2.,length(fwidth(fibre)));
 float grain=fract(sin(dot(floor(fibre),vec2(74.71,19.43)))*4324.17)-.5;
 float mark=${e===0?"sin(fibre.x*2.7)*.45+grain*.38":e===1?"sin(fibre.x*1.7)*sin(fibre.y*1.7)*.5":"grain"};
 roughnessFactor=clamp(roughnessFactor+mark*atten*.27,.11,.98);
 diffuseColor.rgb*=1.+mark*atten*.38;
 `)}}function tc(i,e={},t=!0,n=!0,r=0){let s=ft[i],a=Object.assign(new di,{lod:r}),o=Ut(a),l=Ut(o),c=s.base/2,f=e.part===32?475710:e.part===9?1336401:e.part===20?12135706:e.paint||s.paint,d=n?new _r({color:f,metalness:.56,roughness:.265,clearcoat:.92,clearcoatRoughness:.16,side:_t}):We(f,.52,.24),u=We(e.part===25?14412532:[20,32].includes(e.part)?16366683:e.part===3?"#d76d47":s.accent,.32,.24),h=We(1316892,.25,.45),g=We(1447449,.03,.72),x=We(10857648,.8,.24),m=We(4540753,.81,.29),p=We(13998902,.72,.23),b=e.part===6?h:We(e.part===27?15840307:e.part===19?12217896:e.rim||(i===8?10906428:3421756),.74,.26),S=We(1055011,.65,.105),v=zt(16722209),R=We(2237224,.05,.7),E={value:new Ot};d.onBeforeCompile=P=>{P.uniforms.abrasion=E,P.vertexShader=`varying vec3 panelCoord;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panelCoord=position;`),P.fragmentShader=`varying vec3 panelCoord; uniform vec4 abrasion;
`+P.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 pt=panelCoord;
 float side=pt.x<0.?abrasion.x:abrasion.y;
 float edge=smoothstep(.105,.175,abs(pt.x))*(1.-smoothstep(.26,.5,abs(pt.z+.34)));
 float amt=max(edge*side,max(abrasion.z*smoothstep(.55,.82,-pt.z),abrasion.w*smoothstep(.34,.7,pt.z)));
 float groove=pt.y+.29*pt.z;
 float grit=fract(sin(dot(floor(vec2(groove*470.,pt.z*190.)),vec2(12.98,44.31)))*44123.);
 float fleck=step(.77,grit)*step(.4,fract(groove*28.));
 float crack=1.-smoothstep(.001,.003,abs(pt.z+.32+.13*(pt.y-.65)+.006*sin(pt.y*95.)+.015*cos(pt.y*52.)));
 float leading=1.-smoothstep(.018,.078,abs(groove-.55+.012*sin(17.*pt.z)));
 float trailing=1.-smoothstep(.01,.043,abs(groove-.33-.014*cos(22.*pt.z)));
 float rub=smoothstep(.05,.78,amt)*(.24+.42*fleck+.34*grit)*(.11+.76*leading+.67*trailing+.49*max(abrasion.z,abrasion.w));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.57,.51),rub);
 diffuseColor.rgb*=1.-.88*crack*smoothstep(.35,.8,amt);
 `)};let C=[1,4,5,9].includes(i),I=i===9?1.074:i===11?.888:C?.986:.917,M=i===7?.028:0,T=i===11||i===9||i===6||i===0||i===3,N=[],W=Ut(l,0,0,-.435),Y=Ut(o),$=Ut(o),ne=Ut(o,0,0,-c);ne.add(Y),Y.position.z=c;let J=Ut(W,0,0,.435);for(let P of[-1,1]){let w=P===1,O=P*c,L=Ut(o,0,.306,O);N.push(L);let te=(w?s.rear:s.front)/2e3,Ne=Rt(L,new gi(.259,.047,[16,12,8,6][r],[60,40,26,22][r]),g);if(n){let F=g.clone();F.onBeforeCompile=y=>{y.vertexShader=`varying vec3 tread;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
tread=position;`),y.fragmentShader=`varying vec3 tread;
`+y.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float radius=length(tread.yz);
        float shoulder=abs(tread.x)/${te.toFixed(4)};
        float groove=atan(tread.z,tread.y)*4.4563384+0.82*shoulder+0.35*step(0.,tread.x);
        float aa=min(.49,fwidth(groove));
        float cut=1.-smoothstep(.033,.064+aa,abs(fract(groove)-.5));
        float pattern=cut*smoothstep(.14,.24,shoulder)*smoothstep(.266,.28,radius)*(1.-smoothstep(.14,.45,aa));
        diffuseColor.rgb*=1.-pattern*.86;
        diffuseColor.rgb*=1.+.34*smoothstep(.299,.306,radius);
        `)},Ne.material=F}Ne.rotation.y=Ct/2,Ne.scale.z=te/.047;for(let F of[-1,1]){let y=F*te*.76;if(Ni(L,b,y,0,0,.215,.011),(r<2||[1,12].includes(e.part)||i===3||i===6)&&Ni(L,e.part===12?zt(8641791):e.part===1?p:u,y+F*.009,0,0,.219,.0035),n&&Ni(L,g,F*te*.946,0,0,.269,.0025),F===1&&(w||i===0||i===9))continue;let _=w?.117:.155,B=F*(w?.096:.061);Ni(L,x,B,0,0,_-.016,.016).scale.z=.18,Ni(L,m,B,0,0,_-.039,.01);for(let G=0;G<6;G++){let se=G*Ct/3;if(ue(L,m,[B,0,0],[B,Math.cos(se)*(_-.03),Math.sin(se)*(_-.03)],.011),n)for(let Z=0;Z<6;Z++){let pe=se+Z*Ct/18;Xe(L,h,B+F*.003,Math.cos(pe)*(_-.014),Math.sin(pe)*(_-.014),.0016,.003,.003)}}}for(let F=0;F<5+i%3;F++){let y=F*2*Ct/(5+i%3),_=[0,.13*Math.cos(y),.13*Math.sin(y)];if(ue(L,b,[0,0,0],_,.021,.014),r>=2)ue(L,b,_,[0,.212*Math.cos(y),.212*Math.sin(y)],.014);else for(let B of[-1,1])ue(L,b,_,[0,.212*Math.cos(y+B*.21),.212*Math.sin(y+B*.21)],.014,.01)}if(ue(L,x,[-.115,0,0],[.115,0,0],.029),n){if(w){Ni(L,p,-.12,0,0,.094,.007).scale.z=.37;for(let F=0;F<32;F++){let y=F*Ct/16;kt(L,m,-.119,.101*Math.cos(y),.101*Math.sin(y),.009,.012,.008).rotation.x=y}}for(let F of[-1,1])for(let y=0;y<6;y++){let _=y*Ct/3,B=w?.066:.089;ue(L,p,[F*.065,B*Math.sin(_),B*Math.cos(_)],[F*(w?.099:.069),B*Math.sin(_),B*Math.cos(_)],.006,.006,6)}}Jt(L)}for(let P of[-1,1]){let w=P*.116;ue($,x,[w,.3,c],[w,.444,.115],.035,.067,6),ue($,m,[w,.319,c],[w,.442,.117],.014,.039,6),ue(Y,x,[w,.306,-c],[w,.75,-.53],.019),ue(l,p,[w,.55,-c+.095],[w,.961,-.428],.028),ue(Y,h,[w,.31,-c],[w,.415,-c+.036],.033),Xe(Y,i===11?u:p,P*.075,.342,-c+.133,.023,.065,.032),mt(l,h,.008,[w,.38,-c+.15],[w*1.3,.53,-.61],[w,.766,-.439],[P*.265,I,-.396]);let O=i===4?u:m;if(ue(l,O,[P*.155,.45,.15],[P*.128,.836,-.398],.041,.055,6),ue(l,O,[P*.155,.452,.15],[P*.125,.78,.548],.025),ue(l,O,[P*.125,.78,.548],[P*.138,.68,-.096],.018),i===4)for(let L=0;L<3;L++)ue(l,u,[P*.18,.48+L*.082,.115-L*.17],[P*.18,.66,.13-L*.13],.015);ue(l,x,[P*.167,.407,.11],[P*.171,.49,.257],.016),ue(l,m,[P*.16,.414,.175],[P*.275,.414,.175],.014),Xe(l,h,P*.159,.412,0,.047,.119,.13),Ni(l,m,P*.2,.412,0,.078,.008),ue(J,h,[P*.07,.918,-.46],[P*.25,I,-.354],.016),ue(J,g,[P*.224,I,-.37],[P*.343,I,-.343],.021),ue(J,x,[P*.216,I,-.408],[P*.343,I-.01,-.411],.006),[7,11].includes(e.part)&&Xe(l,e.part===11?We(13069634):u,P*.189,.477-M,.238,.015,.064,.053)}ue(Y,m,[-.103,.306,-c],[.103,.306,-c],.018),ue($,m,[-.107,.306,c],[.107,.306,c],.019),Ni($,m,-.115,.306,c,.102,.008);for(let P of[-1,1])ue($,h,[-.115,.306+.1*P,c],[-.115,.423+P*.045,.08],.007);kt(l,m,0,.492,-.06,.302,.35,.39);for(let P=0;P<9;P++)kt(l,x,0,.468+P*.022,-.19,.33,.009,.182);for(let P=0;P<s.cyl;P++){let w=(P-(s.cyl-1)/2)*.058;mt(l,x,.024,[w,.534,-.28],[w,.38,-.399],[w,.21,-.28],[w,.18,.049],[.14,.24,.21])}for(let P of[-1,1])if(ue(l,h,[P*.108,.48,.152],[P*.097,.743,.435],.051),ue(l,m,[P*.11,.465,.136],[P*.132,.747,.281],.025),r<2)for(let w=0;w<7;w++)Ni(l,p,P*.125,.536+w*.021,.195+w*.012,.031,.006).rotation.set(1.1,0,0);let ce=(P,w)=>{ue(l,m,[.19,P,.12],[.215,P+.108,w],.038,.064),ue(l,x,[.193,P+.012,.17],[.214,P+.1,w-.031],.046,.066),ue(l,h,[.215,P+.105,w],[.217,P+.11,w+.012],.047)};if(i!==11&&ce(i===10?.199:i===3||i===6?.405:.249,i===5?.42:.565),i===2||i===8){ue(l,m,[-.134,.2,-.056],[-.22,.32,.396],.026,.064),ue(l,x,[-.143,.211,-.032],[-.22,.31,.374],.03,.054),ue(l,h,[-.22,.32,.39],[-.225,.325,.402],.042);for(let P=0;P<4;P++)ue(l,p,[-.158-P*.014,.235+P*.019,.054+P*.07],[-.16-P*.014,.237+P*.019,.058+P*.07],.041+P*.004)}i===4&&ce(.406,.633),tn(i===9?l:Y,d,[[i===9?-.972:-.956,i===9?.728:.51,i===9?.756:.529,.015],[-.838,i===9?.741:.594,i===9?.784:.647,.072],[-c,i===9?.727:.617,i===9?.768:.661,.084],[-.52,.52,.591,.088],[-.463,.436,.49,.072]],.9),tn(l,d,[[-.421,.67,.84,.047],[-.307,.602,.971,.189],[-.095,.674,1.025,.215],[.066,.656,.918,.166],[.146,.754,.807,.1]],.81),Xe(l,m,0,1.022,-.132,.063,.007,.063),tn(l,R,[[.024,.765,.808,.069],[.14,.758,.808,.154],[.317,.774,i===9?.875:.826,i===9?.111:.164],[.48,.821,.907,.131],[.59,.89,.91,.045]]);let q=T?.794:C?.839:.902;if(tn(l,d,[[.165,.714,.764,.037],[.362,.718,.811,.153],[.541,.774,.939,.169],[q-.1,.876,.979,.131],[q,.933,.961,.017]]),tn(l,h,[[.32,.699,.732,.061],[.54,.743,.807,.158],[q-.044,.879,.944,.111],[q,.926,.951,.024]]),Xe(l,v,0,.903,q-.026,.119,.019,.034),e.part===2&&Xe(l,u,0,1.016,-.05,.061,.015,.126),C)if(i===9){tn(l,u,[[-.4,.323,.356,.091],[-.213,.18,.295,.196],[.102,.19,.251,.149]]);for(let P of[-1,1])nn(l,d,P,[[.201,.826,-.457],[.197,.701,-.457],[.221,.91,-.285],[.214,.568,-.285],[.224,.935,-.124],[.221,.731,-.124],[.165,.844,.012],[.165,.781,.012]]),nn(l,u,P,[[.212,.785,-.451],[.207,.734,-.451],[.233,.837,-.286],[.229,.712,-.286],[.23,.791,-.125],[.23,.773,-.125]])}else{tn(l,d,[[-.733,.689,.732,.067],[-.633,.664,.863,.177],[-.484,.678,.927,.17],[-.419,.78,.89,.107]]),kt(l,S,0,.77,-.707,.225,.092,.062),tn(l,u,[[-.387,.25,.364,.125],[-.237,.14,.298,.209],[.121,.183,.207,.153]]);for(let P of[-1,1])Xe(l,u,P*.187,.719,-.27,.042,.11,.15)}else{tn(l,d,[[-.924,.789,.813,.097],[-.815,.729,.89,.198],[-.609,.674,.95,.26],[-.454,.596,.939,.253],[-.285,.52,.854,.213],[-.134,.603,.755,.153]]),tn(l,i===7?new _r({color:8827324,roughness:.1,opacity:.51,transparent:!0,side:_t,depthWrite:!1}):S,[[-.824,.873,.899,.094],[-.731,.853,.974,.154],[-.554,.892,1.069,.167],[-.431,.943,i===7?1.159:1.093,.153],[-.413,i===7?1.155:1.083,i===7?1.171:1.092,.141]],.86);let P=zt(13760511);tn(l,h,[[-.936,.784,.814,.063],[-.91,.77,.822,.084],[-.852,.742,.812,.102]],.43);for(let w of[-1,1]){mt(l,h,.006,[w*.151,.961,-.645],[w*.167,1.004,-.534],[w*.14,i===7?1.152:1.081,-.417]),nn(l,h,w,[[.064,.83,-.927],[.076,.772,-.925],[.138,.855,-.891],[.155,.766,-.887],[.203,.858,-.811],[.216,.781,-.811],[.236,.848,-.739],[.236,.816,-.739],[.25,.873,-.657],[.25,.859,-.657]]),mt(l,P,.006,[w*.078,.797,-.932],[w*.145,.801,-.897],[w*.212,.822,-.818],[w*.239,.841,-.736]),mt(l,u,.007,[w*.071,.838,-.914],[w*.14,.869,-.882],[w*.202,.88,-.8],[w*.248,.904,-.657]),nn(l,u,w,[[.249,.806,-.698],[.25,.781,-.697],[.269,.865,-.588],[.267,.76,-.587],[.27,.793,-.477],[.266,.749,-.478],[.241,.718,-.389],[.241,.708,-.389]]);for(let O=0;O<3;O++)ue(l,m,[w*(.014+O*.019),.784,-.936],[w*(.014+O*.019),.814,-.936],.002)}tn(l,d,[[-.429,.364,.717,.181],[-.359,.206,.777,.243],[-.205,.153,.756,.247],[-.059,.156,.593,.182],[.137,.17,.205,.134]]);for(let w of[-1,1]){nn(l,u,w,[[.205,.846,-.818],[.205,.832,-.818],[.267,.788,-.6],[.267,.75,-.6],[.259,.726,-.425],[.259,.674,-.425],[.258,.72,-.24],[.258,.676,-.24],[.221,.75,-.07],[.221,.739,-.07]]),nn(l,d,w,[[.246,.66,-.396],[.227,.334,-.396],[.256,.698,-.306],[.245,.209,-.306],[.253,.647,-.176],[.228,.163,-.176],[.214,.522,-.092],[.208,.166,-.092],[.195,.273,.038],[.182,.172,.038]]),nn(l,h,w,[[.257,.622,-.353],[.257,.612,-.353],[.263,.643,-.298],[.263,.408,-.298],[.259,.657,-.211],[.259,.574,-.211],[.247,.663,-.138],[.247,.644,-.138]]),nn(l,h,w,[[.245,.251,-.326],[.245,.221,-.326],[.254,.244,-.214],[.253,.157,-.214],[.218,.23,-.074],[.217,.158,-.074],[.19,.205,.15],[.184,.164,.15]]),nn(l,u,w,[[.252,.265,-.306],[.252,.253,-.306],[.253,.275,-.214],[.253,.245,-.214],[.222,.235,-.074],[.221,.224,-.074],[.192,.212,.08],[.191,.208,.08]]);for(let O=0;O<3;O++)ue(l,m,[w*.265,.477+O*.051,-.299],[w*.265,.514+O*.039,-.258],.005);for(let[O,L,te]of[[.267,.73,-.55],[.259,.654,-.349],[.256,.295,-.26],[.216,.232,-.07]])Xe(l,x,w*O,L,te,.005,.007,.007);for(let O=0;O<6;O++){let L=O*Ct/3;Xe(l,x,w*.208,.412+.061*Math.sin(L),.061*Math.cos(L),.006,.007,.007)}ue(l,x,[w*.169,.499,.09],[w*.185,.43,.169],.011),ue(l,m,[w*.201,.406,.208],[w*.191,.52,.273],.013)}}for(let P of[-1,1])nn(l,u,P,[[.164,.76,.362],[.164,.747,.362],[.177,.841,.542],[.177,.799,.542],[.138,.946,q-.1],[.138,.909,q-.1],[.059,.953,q-.019],[.059,.944,q-.019]]);let re=We(2107180,.54,.36),ye=We(i===6?2237551:i===7?3425874:1449251,.52,.28);if(n){for(let P=0;P<12;P++){let w=.124+P*.049;ue(l,m,[-.121,.462-P*.004,w],[-.121,.462-P*.004,w+.035],.009),ue(l,x,[-.127,.463-P*.004,w],[-.113,.463-P*.004,w],.005)}for(let P=0;P<12;P++)kt(l,m,0,.43+P*.016,-.407,.284,.009,.018);for(let P=0;P<18;P++){let w=Math.PI*P/9;ue(l,x,[-.119,.306+.084*Math.sin(w),c+.084*Math.cos(w)],[-.125,.306+.084*Math.sin(w),c+.084*Math.cos(w)],.006)}}for(let P of[-1,1]){let w=P;if(mt(l,v,.009,[w*.029,.918,q-.006],[w*.109,.907,q-.058],[w*.127,.894,q-.13]),!C){nn(l,ye,w,[[.247,.365,-.355],[.245,.216,-.355],[.258,.317,-.233],[.254,.152,-.233],[.234,.272,-.09],[.232,.151,-.09],[.199,.244,.053],[.179,.164,.053],[.156,.206,.157],[.154,.181,.157]]),mt(l,u,.005,[w*.249,.363,-.354],[w*.259,.318,-.233],[w*.236,.272,-.09],[w*.199,.245,.05]),mt(l,re,.006,[w*.239,.704,-.717],[w*.259,.669,-.539],[w*.239,.628,-.392]);for(let O=0;O<3;O++)nn(l,ye,w,[[.264,.59-O*.046,-.389],[.264,.581-O*.046,-.389],[.267,.569-O*.046,-.319],[.267,.546-O*.046,-.319]]);i===8&&nn(l,re,w,[[.21,.753,-.772],[.213,.728,-.769],[.383,.664,-.565],[.38,.648,-.565],[.244,.666,-.449],[.241,.644,-.449]])}if((i===7||i===8)&&mt(l,x,.027,[w*.18,.39,.14],[w*.202,.662,-.144],[w*.14,.804,-.391]),e.part===17&&ue(l,zt(5503455),[w*.116,.576,-c+.107],[w*.116,.621,-c+.127],.031),e.part===15&&ue(l,We(12808004,.8,.24),[w*.205,.289,.298],[w*.22,.339,.448],.06),e.part===10&&ue(l,x,[w*.224,I,-.416],[w*.349,I,-.414],.011),e.part===13&&mt(l,zt(16750375),.012,[w*.16,.818,.531],[w*.145,.888,q-.12],[w*.067,.94,q-.02]),e.part===22&&mt(l,x,.011,[w*.068,.982,-.297],[w*.132,.959,-.123],[w*.084,.898,.074]),n){for(let O=0;O<8;O++){let L=O*Ct/4;ue(l,x,[w*.193,.406+.088*Math.sin(L),.09*Math.cos(L)],[w*.211,.406+.088*Math.sin(L),.09*Math.cos(L)],.005,.006,6)}for(let O=0;O<9;O++)ue(l,m,[w*(.192+O*.009),.413-M,.177],[w*(.197+O*.009),.413-M,.177],.017);mt(l,h,.006,[w*.277,I,-.349],[w*.187,.868,-.321],[w*.158,.696,-.365],[w*.142,.42,-.559])}}if(i===9&&(tn(l,d,[[-.68,.804,.987,.098],[-.644,.769,1.093,.153],[-.542,.781,1.064,.161],[-.496,.8,.961,.112]],.42),kt(l,h,0,.927,-.673,.19,.112,.024),kt(l,zt(16777178),0,.934,-.687,.144,.044,.008)),i===10){kt(l,re,0,.885,.851,.231,.083,.085);for(let P=-4;P<=4;P++)kt(l,m,P*.022,.887,.896,.005,.054,.012)}for(let P of[-1,1]){let w=P*.128;if(i===9&&(ue(Y,u,[w,.309,-c],[w,.648,-.602],.034,.042,8),ue(l,u,[P*.159,.431,.125],[P*.151,.795,-.361],.03),ue(l,u,[P*.159,.431,.125],[P*.155,.772,.034],.023),ue($,h,[w,.317,c],[w,.503,.164],.025),kt(J,u,P*.302,I,-.43,.161,.064,.031)),i===10){for(let O of[.697,.751])nn(l,re,P,[[.202,O,-.786],[.212,O-.018,-.782],[.377,O-.042,-.65],[.371,O-.063,-.656],[.365,O-.047,-.58],[.338,O-.064,-.58],[.233,O,-.472],[.235,O-.011,-.47]]);ue($,x,[w,.314,c],[w,.57,.143],.027,.046,8),ue($,x,[w,.394,.463],[w,.491,.385],.021),mt(l,m,.038,[P*.145,.54,.224],[P*.197,.721,-.08],[P*.163,.853,-.361])}if(i===11){nn(l,re,P,[[.246,.868,-.681],[.244,.812,-.685],[.275,.841,-.576],[.272,.682,-.572],[.279,.763,-.405],[.269,.581,-.414],[.236,.65,-.292],[.227,.587,-.302]]);for(let O=0;O<4;O++)ue(l,m,[P*.274,.718+O*.029,-.571],[P*.28,.671+O*.024,-.451],.005);ue($,re,[w,.307,c],[w,.414,.108],.042,.082,7),ue(l,re,[w,.447,.28],[w,.755,.5],.038),mt(l,m,.032,[w,.226,.138],[w,.383,.293],[w,.655,.407],[P*.069,.726,.589]),ue(l,x,[P*.073,.724,.493],[P*.075,.806,.808],.049,.063),ue(l,h,[P*.075,.807,.809],[P*.075,.81,.823],.052);for(let O=0;O<6;O++)ue(l,p,[P*.075,.749+O*.008,.609+O*.03],[P*.075,.75+O*.008,.616+O*.03],.059)}if(i>=9)for(let O=0;O<3;O++)Xe(Y,i===9?m:i===10?u:p,P*.093,.315+O*.026,-c+.136,.018,.019,.022);if(n){for(let O=0;O<6;O++)ue(l,x,[P*.186,.421+O*.027,.148],[P*.193,.424+O*.027,.199],.004);mt(l,u,.005,[P*.151,.821,.357],[P*.164,.915,.558],[P*.11,.96,q-.088])}}if(n){Do(R,2),Do(x,0),Do(re,1),Do(m,0);let P=e.part===26?We(12012070):m;for(let w=0;w<8;w++){let O=w*Ct/4,L=.051*Math.cos(O),te=-.132+.051*Math.sin(O);ue(l,h,[L,1.027,te],[L,1.03,te],.0055,.0055,6),ue(l,x,[L,1.03,te],[L,1.031,te],.0033,.0033,6)}Xe(l,h,0,1.029,-.132,.039,.002,.039),Xe(l,x,0,1.031,-.132,.036,.002,.036),kt(l,m,0,1.034,-.135,.013,.003,.033);for(let w of[-1,1]){for(let O=0;O<2;O++)mt(J,O?m:h,.004,[w*(.215+O*.018),I-.007,-.364],[w*.2,I-.045,-.48-O*.026],[w*.095,.772,-.538],[w*.116,.559,-.59]);for(let O=0;O<16;O++){let L=.17+O*.009;ue(l,P,[w*(i===9?.13:.149),.804+O*9e-4,L],[w*(i===9?.13:.149),.804+O*9e-4,L+.0058],.0028)}for(let[O,L,te]of[[.163,.846,.527],[.205,.848,-.103],[.187,.819,-.3]])ue(l,h,[w*(O-.012),L,te],[w*O,L,te],.009),ue(l,x,[w*O,L,te],[w*(O+.002),L,te],.006,.006,6)}}if(e.part===26&&mt(l,We(13525814),.004,[-.13,.809,.228],[0,.811,.24],[.13,.809,.228]),e.part===31&&tn(l,re,[[.384,.795,.839,.145],[.52,.867,.965,.166],[q-.09,.94,.993,.115],[q,.94,.969,.024]]),e.part===25||e.part===32||e.part===29)for(let P of[-1,1]){let w=e.part===29?We(5363683):u;mt(l,w,.009,[P*.101,.918,.074],[P*.191,.936,-.089],[P*.178,.89,-.258],[P*.14,.855,-.34]),e.part!==29&&mt(l,w,.008,[P*.145,.786,.369],[P*.169,.862,.54],[P*.132,.92,q-.11],[P*.021,.951,q])}if(Jt(J),Jt($),Jt(Y),n){tn(l,re,[[q-.245,.795,.832,.084],[q-.15,.82,.884,.116],[q-.044,.876,.896,.09],[q-.022,.891,.9,.045]]);for(let P of[-1,1]){for(let w=0;w<6;w++){let O=.018+w*.013;Xe(l,v,P*O,.914-O*.078,q+.006-O*.27,.0055,.01,.007)}for(let w=0;w<3;w++){let O=.074+w*.049;ue(l,m,[P*.19,.417+w*.023,O],[P*.201,.417+w*.023,O],.016,.016,8),ue(l,x,[P*.201,.417+w*.023,O],[P*.204,.417+w*.023,O],.008,.008,6)}C||(nn(l,u,P,[[.258,.33,-.324],[.258,.313,-.324],[.26,.308,-.251],[.26,.276,-.251],[.25,.295,-.178],[.25,.267,-.178],[.222,.318,-.088],[.222,.309,-.088]]),nn(l,x,P,[[.258,.306,-.324],[.258,.3,-.324],[.26,.268,-.251],[.26,.26,-.251],[.25,.26,-.178],[.25,.254,-.178]]))}}if(Jt(l),n&&!C&&typeof document<"u"){let P=document.createElement("canvas");P.width=384,P.height=256;let w=P.getContext("2d");w.transform(1,0,-.2,1,44,0),w.fillStyle="#0b131d",w.fillRect(28,9,318,230),w.fillStyle="#"+u.color.getHexString(),w.fillRect(28,9,17,230),w.fillStyle="#f5f7fa",w.textAlign="center",w.font="900 202px sans-serif",w.fillText(String(i+1).padStart(2,"0"),194,174,282),w.font="900 38px sans-serif",w.fillText("MOTACORN",195,218,276);let O=new Li(P);O.colorSpace=jt,O.anisotropy=4;let L=new xr({map:O,roughness:.32,alphaTest:.4});for(let te of[-1,1])Rt(l,new Wt(.145,.095),L,te*.259,.386,-.229).rotation.set(0,te*Ct/2,-te*.014,"ZYX")}let ae,Se,qe=[];if(t){let P=We(e.part===28?16250606:e.part===14?1466439:e.part===8?2514889:e.suit||1647662,.08,.54);n&&Do(P,2),ae=Ut(o,0,.895,.24),Xe(ae,P,0,.02,.014,.171,.125,.194),Xe(ae,P,0,.206,-.209,.197,.148,.325).rotation.x=.66,Xe(ae,h,0,.299,-.14,.12,.058,.212).rotation.x=.68;for(let F=0;F<3;F++)ue(ae,F===0?u:x,[-.075,.297+F*.033,-.047-F*.042],[.075,.297+F*.033,-.047-F*.042],.008);for(let F=0;F<4;F++)Xe(ae,h,0,.079+F*.014,.134-F*.009,.092,.01,.021);for(let F of[-1,1]){let Fe=function(V,me){if(n){let De=[];for(let de=0;de<me.length;de++){let[le,Le]=me[de];if(De.push([le,Le]),de===2){let[$e,dt]=me[de+1];for(let ct=1;ct<10;ct++){let _n=ct/10;De.push([le+($e-le)*_n,Le+(dt-Le)*_n+(ct%2?.004:-7e-4)*Math.sin(_n*Ct)])}}}me=De}let Me=me.map(([De,de])=>new Ve(de,De-.5));return Rt(y,new mo(Me,[22,12,6,5][r]),V)};Xe(ae,d,.136*F,.297,-.328,.103,.106,.127),mt(ae,u,.015,[F*.158,.09,.04],[F*.181,.23,-.074],[F*.205,.324,-.237],[F*.157,.389,-.32]);let y=Ut(o),_=e.part===23?We(13866567):e.part===5?We(15593974):h,B=Ut(y),G=e.part===21?We(427654):e.part===4?We(13773097):h;Xe(B,G,0,0,0,.061,.049,.059);for(let V=0;V<4;V++)Xe(B,m,(V-1.5)*.02,.033,-.024,.011,.018,.023);n&&(Xe(B,re,0,.043,.004,.048,.014,.032),Xe(B,u,F*.043,.025,.017,.012,.013,.032),Xe(B,G,-F*.049,-.021,-.003,.025,.026,.042)),Jt(B);let se=Ut(y),Z=Ut(y);Xe(se,P,0,0,0,.092,.095,.094),Xe(se,e.part===18?We(3247578):re,F*.062,0,-.028,.039,.066,.061),Xe(se,u,F*.086,-.018,-.026,.016,.032,.044),Jt(se),Xe(Z,h,0,0,0,.071,.07,.07),Xe(Z,u,F*.049,.001,-.01,.028,.05,.054);for(let V=0;V<3;V++)Xe(Z,m,F*.072,.016*V-.016,-.014,.007,.004,.028);Jt(Z);let pe=Ut(y),fe=gt(F*.222,.476-M,.205);if(Xe(pe,_,F*.225,.456-M,.149,.068,.059,.133),Xe(pe,re,F*.228,.419-M,.146,.071,.022,.131),Xe(pe,u,F*.268,.473-M,.192,.018,.033,.055),Xe(pe,m,F*.243,.46-M,.058,.052,.034,.055),n){for(let V=0;V<3;V++)Xe(pe,re,F*.227,.498+V*.007-M,.119+V*.02,.057,.011,.012);Xe(pe,re,F*.282,.459-M,.218,.018,.043,.047),Xe(pe,x,F*.299,.459-M,.218,.006,.019,.02)}Jt(pe);let Ce=(V,me,Me)=>ue(y,V,[0,0,0],[0,1,0],me,Me,14),ge=Fe(P,[[0,.081],[.22,.092],[.48,.089],[.8,.073],[1,.068]]),be=Fe(P,[[0,.066],[.24,.075],[.49,.064],[.78,.05],[1,.044]]),ze=Fe(P,[[0,.108],[.21,.119],[.56,.109],[.83,.09],[1,.082]]),Oe=Fe(_,[[0,.056],[.19,.061],[.38,.072],[.68,.089],[.83,.086],[1,.074]]),we=Ce(u,.069,.067),Ke=Ce(u,.012,.011);qe.push({s:F,upper:ge,sleeve:be,thigh:ze,shin:Oe,ankle:fe,shoe:pe,knee:se,elbow:Z,hand:B,cuff:we,stripe:Ke,armStripe:Ce(u,.01,.008),band:Ce(x,.078,.077)}),mt(ae,x,.005,[F*.136,.139,.036],[F*.142,.255,-.086],[F*.127,.345,-.19]),Xe(ae,h,F*.177,.31,-.31,.072,.074,.082)}ue(ae,P,[0,.3,-.313],[0,.446,-.432],.123,.091),Se=Ut(ae,0,.449,-.46);let w=e.part===24?p:e.part===16?We(12726323):d,O=n?new _r({color:1255736,metalness:.74,roughness:.13,clearcoat:1,clearcoatRoughness:.065,iridescence:.57,iridescenceIOR:1.45,side:_t}):We(1125178,.73,.09),L=[[-.192,-.108,-.055,.045],[-.156,-.125,.082,.09],[-.089,-.133,.137,.133],[.013,-.118,.159,.145],[.096,-.094,.13,.121],[.164,-.052,.072,.06],[.175,-.022,.038,.004]];tn(Se,w,L,.82);let te=new ri(L.map(([F,y,_])=>gt(F,y,_)),!1,"catmullrom",.34),Ne=new ri(L.map(F=>gt(F[3],0,0)),!1,"catmullrom",.34);tn(Se,O,[[-.201,-.045,.044,.007],[-.19,-.051,.062,.072],[-.145,-.048,.074,.115],[-.092,-.037,.073,.139],[-.024,-.01,.042,.149],[.01,.001,.022,.138]],.77),tn(Se,w,[[-.209,-.109,-.069,.019],[-.196,-.128,-.05,.071],[-.141,-.137,-.044,.115],[-.08,-.126,-.023,.136],[.018,-.091,-.032,.126]]),kt(Se,re,0,-.091,-.206,.071,.026,.008);for(let F of[-1,1])mt(Se,u,.006,[0,-.119,-.207],[F*.074,-.123,-.192],[F*.113,-.093,-.149],[F*.139,-.058,-.057]),mt(Se,h,.006,[F*.072,.129,-.071],[F*.091,.128,-.018],[F*.112,.092,.049]),mt(Se,x,.002,[0,.063,-.189],[F*.09,.068,-.168],[F*.132,.065,-.101]);Xe(Se,u,0,.123,.014,.039,.04,.117),Xe(Se,h,0,-.098,.065,.102,.083,.094);for(let F of[-1,1])mt(Se,u,.009,[F*.024,.143,-.058],[F*.096,.092,.055],[F*.068,.003,.153],[F*.01,-.038,.174]),Xe(Se,h,F*.14,0,.009,.009,.03,.03);Xe(Se,h,0,-.077,.125,.084,.018,.035);for(let F of[-1,1])mt(Se,h,.007,[F*.114,-.016,.105],[F*.078,-.04,.141],[0,-.045,.168]),mt(Se,u,.005,[F*.118,.038,.092],[F*.092,.078,.116],[F*.042,.134,.075]),Xe(Se,x,F*.144,0,.006,.009,.014,.014);Xe(Se,re,0,.032,.164,.083,.015,.026);for(let F of[-1,1]){for(let y=0;y<6;y++)mt(ae,h,.005,[F*.081,.095+y*.014,.109-y*.012],[F*.134,.119+y*.014,.048-y*.012],[F*.159,.12+y*.014,.008-y*.012]);mt(ae,x,.004,[F*.077,.316,-.062],[F*.086,.39,-.16],[F*.099,.434,-.237])}if(n){let F=We(14935515,.32,.3);for(let y of[-1,1]){Xe(ae,re,y*.207,.327,-.327,.045,.074,.094).rotation.x=.47,mt(ae,F,.005,[y*.217,.358,-.39],[y*.247,.347,-.334],[y*.245,.303,-.27]),mt(ae,u,.005,[y*.085,.184,.043],[y*.121,.273,-.055],[y*.154,.363,-.183],[y*.134,.406,-.276]);for(let _=0;_<4;_++)Xe(Se,re,y*(.027+.014*_),.06,.143-.004*_,.004,.012,.012);mt(Se,e.part===30?We(10727620):F,.003,[y*.03,.141,-.059],[y*.09,.116,.01],[y*.118,.049,.086],[y*.088,-.005,.145]),Xe(Se,h,y*.035,.148,-.043,.015,.011,.04),e.part===30&&mt(Se,We(10727620),.005,[0,-.048,-.197],[y*.08,-.052,-.163],[y*.137,-.036,-.058])}Xe(Se,u,0,.042,.154,.074,.007,.018);for(let y=0;y<4;y++)Xe(ae,y===0?u:re,0,.16+y*.03,.077-y*.029,.075,.013,.023)}for(let F of[-1,1]){let y=[],_=[],B=r<2?25:6;for(let G=0;G<=B;G++){let se=G/B,Z=(1.55+3.57*se)/6,{x:pe,y:fe,z:Ce}=te.getPoint(Z),Fe=Ne.getPoint(Z).x,ge=(ze,Oe)=>[(Fe+Oe)*Math.pow(Math.cos(ze),.82),(fe+Ce)/2+((Ce-fe)/2+Oe)*Math.pow(Math.sin(ze),.82),pe],be=1.02-.57*se;y.push(ge(be,.003),ge(be+.23-.14*se,.003)),_.push(ge(be-.08,.003),ge(be,.003))}if(nn(Se,u,F,y),nn(Se,re,F,_),n){Xe(Se,re,F*.065,.142,.016,.017,.011,.058).rotation.z=-F*.43,Xe(Se,m,F*.058,.151,.002,.005,.004,.037).rotation.z=-F*.43;for(let G=0;G<5;G++)Xe(ae,h,F*.158,.032+G*.012,.034-G*.011,.019,.008,.067).rotation.x=.25;Xe(ae,re,F*.173,.372,-.315,.065,.036,.08).rotation.z=-F*.48,Xe(ae,u,F*.192,.386,-.31,.033,.009,.048).rotation.z=-F*.48}}tn(Se,re,[[.09,.105,.112,.104],[.15,.071,.081,.096],[.191,.06,.069,.067]]),Xe(ae,P,0,.108,-.043,.172,.135,.191).rotation.x=.57,tn(ae,P,[[-.34,.39,.412,.031],[-.26,.366,.451,.092],[-.185,.339,.428,.105],[-.083,.261,.326,.094],[.004,.218,.249,.056]]);for(let F of[-1,1])if(nn(ae,u,F,[[.018,.416,-.336],[.035,.416,-.336],[.054,.452,-.267],[.082,.438,-.267],[.069,.421,-.181],[.099,.404,-.181],[.077,.325,-.084],[.092,.318,-.084],[.048,.246,.003],[.056,.24,.003]]),n){for(let _=0;_<5;_++){let B=_*.014;ue(ae,re,[F*.034,.43-B,-.198+B],[F*.058,.427-B,-.198+B],.0035)}let y=qe.find(_=>_.s===F).knee;Xe(y,m,F*.088,.006,-.03,.014,.049,.05),Xe(y,u,F*.098,.006,-.035,.009,.043,.039);for(let _=-1;_<=1;_++)ue(y,h,[F*.107,_*.013,-.055],[F*.107,_*.013,-.023],.0021)}Jt(ae),Jt(Se)}Jt(o);let je=gt(0,1,0),Te=gt(),Q=new nt,ee=gt(),_e=gt(),Ae=gt(),Re=gt(),Qe=gt(),vt=gt(),U=gt(),tt=gt();function he(P,w,O){let L=Te.copy(O).sub(w);P.position.copy(w).lerp(O,.5),P.scale.y=L.length(),P.quaternion.setFromUnitVectors(je,L.normalize())}return{root:a,lean:o,body:l,wheels:N,wear:E,bars:W,grips:J,torso:ae,arms:qe,lamp:v,update(P,w){o.rotation.z=-P.lean;let O=P.lift||0,L=(P.frontHeight||0)+O,te=P.rearHeight||0,Ne=P.shock||0,F=Math.hypot(.047*Math.cos(P.lean),s.rear*5e-4*Math.sin(P.lean))-.047*Math.cos(P.lean);o.position.y=F,l.position.y=(L+te-P.fork-Ne)*.5,l.rotation.x=(L-te-P.fork+Ne)/s.base;let y=-(P.steering||0);W.rotation.y=y,ne.rotation.y=y,ne.position.y=L,$.rotation.x=Ne/(c-.115),$.position.y=te+$.rotation.x*c,N[0].position.y=.306+L+(Math.hypot(.047*Math.cos(P.lean),s.front*5e-4*Math.sin(P.lean))-Math.hypot(.047*Math.cos(P.lean),s.rear*5e-4*Math.sin(P.lean)))/Math.cos(P.lean),N[1].position.y=.306+te,N[0].rotation.order="YXZ",N[0].rotation.y=y,P.impact&&E.value.set(P.impact.left,P.impact.right,P.impact.nose,P.impact.tail);for(let _ of N)_.rotation.x=-w;if(v.color.set(P.brake?16741458:15537428),ae){let _=$n.clamp((P.fork||0)*10,0,1),B=P.posture||0,G=P.lean,se=P.compression||0;ae.rotation.x=(i===9?.305:i===11?-.067:C?.19:i===7?.09:.022)+-B*(i===9?.24:.167)+P.fork*1.3,ae.rotation.z=-G*(.115+.083*B),ae.position.set(G*(.108+.035*B),.898+l.position.y-Math.abs(G)*.018,.246-B*.044-P.fork*.65+se*.019+_*.014),Se.rotation.x=-ae.rotation.x*.88+(P.calm?0:Math.sin(w*.32)*.012+Ne*.44),Se.rotation.z=G*.62;let Z=P.calm?0:$n.clamp((P.approach||0)*(P.v||0)*.32,-.19,.19);Se.rotation.y=-G*.36-(P.steering||0)*.35-Z,Se.rotation.x+=se*.042,ae.rotation.x+=se*.065,ae.rotation.y=-.075*G,ae.updateMatrix(),l.updateMatrix(),W.updateMatrix(),J.updateMatrix(),Q.copy(l.matrix).multiply(W.matrix).multiply(J.matrix);for(let pe of qe){let fe=pe.s,Ce=Math.max(0,fe*G);ee.set(fe*.185,.293,-.324).applyMatrix4(ae.matrix),_e.set(fe*.281,I+.016,-.35).applyMatrix4(Q),Ae.copy(ee).lerp(_e,.5).add(tt.set(fe*(.072+.074*Ce+.021*_),-.099+.026*B+.027*_,.055)),pe.hand.position.copy(_e),pe.elbow.position.copy(Ae),he(pe.upper,ee,Ae),he(pe.sleeve,Ae,_e),he(pe.armStripe,vt.copy(ee).add(tt.set(fe*.095,0,0)),U.copy(Ae).add(tt.set(fe*.077,0,0))),he(pe.band,vt.copy(ee).lerp(Ae,.76),U.copy(ee).lerp(Ae,.8)),he(pe.cuff,vt.copy(Ae).lerp(_e,.41),U.copy(Ae).lerp(_e,.49)),Re.set(fe*.095,.004,-.008).applyMatrix4(ae.matrix),Qe.set(fe*(.266+.133*Ce),.62-.079*Ce-se*.009,-.086+Ce*.048),pe.knee.position.copy(Qe),he(pe.thigh,Re,Qe),pe.shoe.position.copy(l.position),pe.shoe.rotation.x=l.rotation.x,he(pe.shin,vt.copy(pe.ankle).applyMatrix4(l.matrix),Qe),he(pe.stripe,vt.copy(Re).add(tt.set(fe*.103,.012,.014)),U.copy(Qe).add(tt.set(fe*.078,.022,.034)))}}}}}function bd(i,e,t){for(let n=0;n<i.length;n+=3){let r=i.samples[n].p;if((r.x-e.x)**2+(r.z-e.z)**2<(i.width/2+1.3+t)**2)return!1}return!0}function Sd({scene:i,scenery:e,t,night:n,dusk:r,block:s,span:a,place:o,sign:l,textMat:c,trees:f,rand:d,iron:u,pearl:h,wall:g,amber:x,navy:m,warm:p,cyan:b,led:S,canvas:v,quality:R,endurance:E}){let C=t.width/2,I=t.id,M=I%4,T=t.length,N=We(6374446,0,.93),W=R==="Low"||R==="Performance",Y=n?.45:r?.78:1,$=[],ne=[],J=[],ce=Ut(i),q=f[1].clone();q.color.set(I===9?16740901:M===2?14271097:10999425).multiplyScalar(Y);let re=q.clone();re.color.multiplyScalar(1.6);let ye=f[0].clone();I===9&&ye.color.set(14966296).multiplyScalar(Y);let ae={value:0};if(!W)for(let w of[q,re,ye])w.onBeforeCompile=O=>{O.uniforms.windSec=ae,O.vertexShader=`uniform float windSec;
`+O.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 #ifdef USE_INSTANCING
 float gust=sin(instanceMatrix[3].x*.48+windSec*1.83+instanceMatrix[3].z*.2);
 transformed.x+=gust*(position.y+.5)*.027;
 #endif
 `)};let Se=[],qe=NaN;function je(w,O,L){if(!L.length){w.dispose();return}O.transparent&&(O.forceSinglePass=!0);let te=new gr(w,O,L.length);Se.push(vd(te,L)),te.instanceMatrix.setUsage(ph),te.frustumCulled=!1,i.add(te)}let Te=new Qt;function Q(w,O,L,te,Ne=0,F=0,y=0){Te.rotation.set(y,F,Ne,"YXZ"),Te.position.copy(O),Te.scale.set(L,te,1),Te.updateMatrix(),w.push(Te.matrix.clone())}let ee=[],_e=[],Ae=[];for(let w=5;w<T;w+=W?19:13)for(let O of[-1,1]){let L=w+O*91,te=d(L),Ne=M===2;if(M===0&&O<0&&w<T*.56||I===4&&w<349||I===8&&w<378||I===10&&w<565||I===11&&O<0||Math.abs(w-t.service)<47)continue;let F=O*(C+4.8+te*2.3),y=o(w,F,-.46);if(!bd(t,y,3.3))continue;let _=(Ne?1.42:M===3?3.05:4.54)+te*2.6,B=t.sample(w).x;ne.push(y);let G=y.clone().add(gt(te-.5,_,0));ue(ce,N,y.toArray(),G.toArray(),.162,.058,6);for(let Z=0;Z<(W?2:4);Z++){let pe=Z*2.4+w,fe=G.clone().add(gt(Math.sin(pe)*1.03,-Z*.34,Math.cos(pe)*1.03));ue(ce,N,y.clone().lerp(G,.43+.08*Z).toArray(),fe.toArray(),.068,.019,5);for(let Ce=0;Ce<2;Ce++)Q(Z===0?_e:ee,fe,2.65+te*.47,Ne?1.5:2.69,.19*Math.sin(pe),pe+Ce*1.57)}Q(J,o(w,F,-.29),5.7,4.4,0,w,-Ct/2);for(let Z=0;Z<3;Z++)Q(_e,o(w+Z*1.7,O*(C+2.44),.23),1.48,.82+te*.6,.12,w+Z);let se=o(w,O*(C+13+te*3),_*.83-1);if(bd(t,se,5.7))for(let Z=0;Z<2;Z++)Q(Ae,se,9.7,1.94*_,0,Z*1.57+w)}Jt(ce);let Re=v(64,64,w=>{let O=w.createRadialGradient(32,32,0,32,32,32);O.addColorStop(0,"#101609df"),O.addColorStop(1,"#10160900"),w.fillStyle=O,w.fillRect(0,0,64,64)});je(new Wt,new Pt({map:Re,transparent:!0,depthWrite:!1,side:_t}),J);for(let[w,O]of[[_e,re],[ee,q],[Ae,ye]])je(new Wt,O,w);let Qe=new Pt({map:Re,transparent:!0,opacity:n?.12:.34,depthWrite:!1}),vt=[];for(let w=8;w<T;w+=31)if(!(M===0&&w<396||M===2||M===3))for(let O=0;O<5;O++){let L=t.sample(w+O);Te.position.copy(o(w+O,C-1-O*.62,.018)),Te.quaternion.copy(L.q),Te.rotateX(-Ct/2),Te.rotateZ(.57),Te.scale.set(4.2,2.75,1),Te.updateMatrix(),vt.push(Te.matrix.clone())}if(je(new Wt,Qe,vt),(n||M===3)&&!W){let w=v(128,128,F=>{let y=F.createRadialGradient(64,64,0,64,64,64);for(let[_,B]of[[0,1],[.07,.69],[.22,.28],[.58,.07],[1,0]])y.addColorStop(_,"rgba(255,215,162,"+B+")");F.fillStyle=y,F.fillRect(0,0,128,128)}),O=new Pt({map:w,transparent:!0,blending:wo,side:_t,depthWrite:!1,opacity:.68}),L=O.clone();L.opacity=.21;let te=[],Ne=[];for(let F=0;F<T;F+=32)for(let y of[-1,1])E&&y>0&&Math.abs(t.service-F)<44||(Te.position.copy(o(F-.18,C*y,6.09)),Te.quaternion.copy(t.sample(F).q),Te.scale.set(3.6,3.1,1),Te.updateMatrix(),te.push(Te.matrix.clone()),Te.position.copy(o(F,(C-1.6)*y,.034)),Te.rotateX(-Ct/2),Te.scale.set(8.1,12.7,1),Te.updateMatrix(),Ne.push(Te.matrix.clone()));je(new Wt,O,te),je(new Wt,L,Ne)}let U=We(2436400,.61,.48);for(let w=7;w<T;w+=43)for(let O of[-1,1]){s(w,O*(C-.56),.008,.33,.012,1.22,U);for(let L=-4;L<=4;L++)s(w+L*.124,O*(C-.56),.018,.336,.012,.028,u)}let tt=[c("100","#f2ead9","#0b1a28"),c("50","#f2ead9","#0b1a28")];for(let w of t.zones)for(let O=0;O<2;O++){let L=w.apex-100+O*50,te=(t.sample(w.apex).k<0?1:-1)*(C+.51);s(L,te,1.3,.083,2.6,.083,u),l(L,te,2.15,1.64,.78,tt[O])}let he=c("MOTACORN","#0a777b");Md(he,ae);for(let w of[33,61,91,Math.round(T*.53),Math.round(T*.53)+39]){let O=C+1.72;s(w,O,2.4,.078,5.2,.078,u);let L=Rt(i,new Wt(3.3,1,10,1),he,...o(w,O+1.65,4.44).toArray());L.quaternion.copy(t.sample(w).q),L.geometry.computeBoundingSphere(),L.geometry.boundingSphere.radius+=.32}let P=v(256,64,w=>{w.scale(4,1);let O=w.createRadialGradient(32,32,0,32,32,32);O.addColorStop(0,"#f3fcffab"),O.addColorStop(1,"#f3fcff00"),w.fillStyle=O,w.fillRect(0,0,64,64)});if(M===1||M===3){let w=Array.from({length:12},(O,L)=>o(L*147,(-1)**L*(C+32),M===1?12:1));i.add(yd(P,w,M===1?.51:.23,ae))}else P.dispose();if(I===4)for(let w of[104,183,262]){let O=Ut(i,...o(w,-C-4.7,0).toArray());kt(O,m,0,-.2,-2,1,3,4);for(let L=0;L<6;L++)kt(O,x,.53,.95,-L*.71,.09,.29,.15);Jt(O),$.push(L=>{O.quaternion.copy(t.sample(w).q),O.rotateY(.5+.44*Math.sin(L*.32+w))})}if(I===7||I===11){let w=zt(16161091);for(let O=4;O<T;O+=13)s(O,-C-.94,1,.26,.36,.24,w);$.push(O=>w.color.setHSL(.078,.96,.59+.11*Math.sin(O*2.14)))}if(I===8){let w=We(14538434,.04,.91);w.map=g.map,w.emissive.setHex(3681826);for(let L=6;L<371;L+=8)for(let te=0;te<3;te++){let Ne=Rt(e,new uo(1,R==="High"?1:0),w,...o(L,C+7+te,1+te*3).toArray()),F=Ne.geometry,y=F.attributes.position,_=F.attributes.uv;for(let B=0;B<y.count;B++){let G=y.getX(B),se=y.getY(B),Z=y.getZ(B),pe=.063*Math.sin(11*se+Z*4+L)+.047*Math.cos(G*12+Z*8+te);y.setXYZ(B,G*(1+pe),se+pe*.52,Z*(1+pe)),_.setXY(B,(G+.77*Z)*1.12,se*.89+te*.16+G*.034)}F.computeVertexNormals(),Ne.scale.set(4.82+d(L+te)*.58,3.13+d(L+te),7.4),Ne.rotation.y=L*.17}let O=c("PEARLCUT   /   150 m","#f7f1d5","#152f37");l(125,C-.8,3,4.8,1.02,O);for(let L=275;L<=362;L+=4){s(L,0,6.5,2*C+5,2.7,4.4,w);for(let te of[-1,1])s(L,te*(C+1.65),2.75,1.24,5.5,4.36,g),s(L,te*(C-.12),4.97,.244,.18,4.3,p),L%12===11&&s(L,te*(C+.91),1.98,.11,3.21,.34,x)}}if(I===9&&!W){let w=f[1].clone(),O=f[0].clone();w.color.setHex(16677425),O.color.setHex(16499548);for(let L=0;L<60;L++){let te=9+L*5.6,Ne=L%2?1:-1,F=4+d(L+95)*5;l(te,Ne*(C+8+d(L)*4),F*.47,F*.97,F,L%3?w:O).rotateY((d(L+82)-.5)*.8)}}if(I===9){let w=We(10701609,.05,.78),O=We(14060644,0,.75);O.map=g.map;for(let L of[63,119,171,213,245,695,747]){let te=-(C+10.7);s(L,te,3.1,10,7.2,12,O);for(let F of[-1,1])s(L,te+F*2.88,7.63,6.7,.32,13,u).rotateZ(-F*.35);for(let F=-1;F<=1;F++)s(L+F*3.2,te+5.08,3.16,.17,2.31,1.87,m),s(L+F*3.2,te+5.22,3.16,.1,2.43,.12,h),s(L-6.08,te+F*2.74,3.6,1.81,2.45,.19,m),s(L-6.2,te+F*2.74,3.6,.11,2.45,.13,h),s(L-6.2,te+F*2.74,3.6,1.81,.11,.13,h);let Ne=o(L,te-2,0);ue(e,w,Ne.toArray(),Ne.clone().add(gt(0,15,0)).toArray(),1.56,.74);for(let F of[8,11,14])s(L,te-2,F,2.2,.32,2.2,h)}l(677,-C+.13,2.71,3.88,1.03,c("CREST","#edab43","#0b1b27"));for(let L=0;L<480;L++)s(d(L)*T,(L%2?1:-1)*(C-.84*d(L+1)),.021,.082,.007,.18,L%3?w:x).rotateY(L)}if(I===10){let w=We(1194085,.69,.23),O=We(11449529,.8,.27);for(let L=8;L<=536;L+=11)for(let te of[-1,1])for(let Ne=0;Ne<2;Ne++){let F=te*(C+5+Ne*8);s(L,F,1.3,.24,3,.24,u),s(L,F,2.51,6.8,.18,9.97,w).rotateZ(.34);for(let _=-3;_<=3;_++)s(L,F+_*.91,2.63+_*.321,.03,.023,10,O);for(let _=-4;_<=4;_+=2)s(L+_,F,2.63,6.87,.02,.043,O).rotateZ(.34)}l(547,C-.4,3.05,4,1,c("BRAKE","#ffbb38","#102138")),s(t.service,C+16,5,12,10,26,m),s(t.service,C+16,8,13,.74,27,p)}if(I===11){for(let L=26;L<226;L+=6)s(L,C+11,4.6,9,10,6.42,m),s(L,C+6.41,5,.22,8.33,.26,h),s(L,C+6.26,7.42,.21,.16,6.31,p),s(L,C+10,9.5,15.5,.74,6.7,h),s(L,C+2.23,9.11,.29,.11,6.78,b);let w=v(512,512,L=>{let te=L.createLinearGradient(0,0,0,512);te.addColorStop(0,"#15324a"),te.addColorStop(.42,"#305977"),te.addColorStop(.48,"#102132"),te.addColorStop(1,"#0b1726"),L.fillStyle=te,L.fillRect(0,0,512,512);for(let Ne=0;Ne<3;Ne++)for(let F=0;F<6;F++){let y=F*85,_=Ne*170;if(d(F+Ne*4)>.43){L.fillStyle=d(F*Ne+52)>.55?"#e895465c":"#b8ddf449",L.fillRect(y,_+10,85,152),L.fillStyle="#ffdc9c",L.fillRect(y+4,_+21,77,4),L.fillStyle="#071925c9";for(let B=0;B<3;B++)L.fillRect(y+B*29,_+145-d(B+F)*32,22,48)}L.fillStyle="#101621",L.fillRect(y,_,5,172),L.fillRect(y,_,86,9),L.fillStyle="#7890a5",L.fillRect(y+5,_+10,1,150)}}),O=new Pt({map:w,side:_t});for(let L=26;L<226;L+=6)l(L,C+6.45,4.77,6.36,7.79,O).rotateY(-Ct/2),W||(s(L,C+6.16,3.65,.66,.22,6.31,u),s(L,C+6.03,3.54,.12,.07,5.76,p),s(L,C+5.98,8.26,.14,.17,6.25,b));s(82,C+.6,6,12.4,.32,.38,u),l(82,C-.75,6,9.7,1.89,c("STORMGLASS   /   FERRY")).translateZ(.21);for(let L=0;L<T;L+=24)s(L,-C-3.44,1,.37,2.21,.51,u),a([L,-C-3.41,1.9],[L+12,-C-3.41,.79],.054,x),a([L+12,-C-3.41,.79],[L+24,-C-3.41,1.9],.054,x);for(let L=1860;L<2020;L+=3)s(L,-C-1,1.16,.25,1.04,3.03,L%2?h:m)}if(I===9&&l(1120,-C-.35,2.2,3.1,.85,c("RIDGE","#d78637","#101c20")),t.service&&E){let w=t.service,O=C+3.7,L=We(5002846,.09,.82);for(let F=-43;F<=43;F++){let y=w+F;if(s(y,C+3.2,-.083,6.3,.173,1.55,L),s(y,C+6.26,.42,.22,.86,1.52,Math.abs(F)%6<3?h:m),Math.abs(F)<12&&s(y,C+1.12,.37,.26,.74,1.31,m),F%3===0&&s(y,C+1.17,.023,.14,.022,1.58,h),Math.abs(F)<=3)for(let _ of[-1,1])s(y,O+_*1.28,.033,.123,.04,1.31,S)}for(let F of[-3,3])s(w+F,O,.036,2.7,.043,.14,S);let te=We(2105896,.02,.84),Ne=We(874593,.22,.41);for(let F of[-8,0,7]){let y=w+F,_=O+1.99;s(y,_,.63,.73,1.12,1.54,Ne),s(y,_,1.21,.79,.06,1.59,u);for(let B=0;B<6;B++)s(y,_-.37,.34+B*.15,.03,.019,1.27,h);for(let B of[-.55,.55])s(y+B,_,.12,.72,.2,.16,te);for(let B=0;B<3;B++){let G=Rt(e,new gi(.235,.08,9,24),te,...o(y+1.58,_,.12+B*.183).toArray());G.quaternion.copy(t.sample(y+1.58).q),G.rotateX(Ct/2)}}for(let F=-11;F<=11;F++)s(w+F,C+1.12,.735,.31,.09,1.22,F%2?h:x),F%2===0&&s(w+F,C+1.32,.48,.04,.14,.64,b);for(let F=-9;F<=9;F+=6)s(w+F,C+6.05,1.97,.19,3.94,.19,u),s(w+F,O,4.03,5.1,.23,6.15,m),s(w+F,O,3.87,4.2,.08,.18,b),s(w+F,O+1.89,3.48,.3,.8,.41,u);l(w-12,O,3.91,5.3,.88,c("MOTACORN   /   PIT","#084552","#72ffdf")),l(w-47,C+.18,2.09,3.25,.89,c("PIT  \u2192  60","#ffcc52","#092027")),l(w+6,O,2.91,3.72,.8,c("STOP   BOX","#c4391e")),l(w+19,C+5.64,2,2.14,.72,c("MERGE"))}else if(t.service){for(let w=-32;w<=32;w+=2)s(t.service+w,C+3.71,.04,5.1,.16,2.22,u),s(t.service+w,C+6.23,.44,.17,.9,2.21,h),w%6===0&&s(t.service+w,C+1.5,.83,.25,.42,.37,x);l(t.service-24,C+3.9,2.45,4.24,.9,c("SERVICE   /   CLOSED"))}return{plants:ne,update(w,O,L=0){let te=Math.floor(L/18);if(te!==qe){qe=te;let F=t.sample(L).p,y=R==="High"?360:R==="Performance"?96:R==="Low"?128:172;for(let _ of Se)_(F,y)}let Ne=O?0:w;ae.value=Ne;for(let F of $)F(Ne)}}}function wd(i,e){let t=Object.assign(Ut(i),{lod:3}),n=zt(1251617),r=zt(e),s=zt(5858409);for(let a of[-.71,.71]){let o=Rt(t,new gi(.247,.066,4,11),n,0,.306,a);o.rotation.y=Math.PI/2,ue(t,s,[0,.306,a],[0,.6,a*.53],.075)}ue(t,r,[0,.44,-.13],[0,.86,-.45],.19,.235,6),ue(t,r,[0,.67,-.25],[0,.9,.74],.215,.077,6);for(let a of[-1,1])ue(t,n,[.15*a,1.13,-.18],[.29*a,.91,-.39],.082,.053),ue(t,n,[.11*a,.86,.22],[.25*a,.59,-.08],.105,.085),ue(t,n,[.25*a,.59,-.08],[.22*a,.46,.21],.085,.055);return ue(t,s,[.18,.4,.26],[.22,.58,.75],.052,.07),ue(t,n,[0,1.34,-.2],[0,1.38,-.2],.167,.16,7),ue(t,n,[0,.81,.24],[0,1.18,-.13],.21),Rt(t,new mi(.162,8,5),r,0,1.36,-.2),kt(t,zt(15806756),0,.896,.715,.19,.068,.077),Jt(t),t}function Td(i,e,t,n,r,s){let{cockpit:a,lamps:o,racers:l,dome:c,rain:f}=s,d=e.config.quality==="High"&&!e.config.twin,u=d?new On(384,216):null,h=d&&e.config.rearCamera?new On(288,96):null,g=new sn,x=new sn(56,3,.12,360),m={value:0},p={value:e.track.id===8?1:0},b={value:0},S={value:new nt},v={value:0},R=h?Rt(a,new Wt(.238,.074),new Pt({map:h.texture,toneMapped:!1}),0,.208,-.081):null;if(R&&(R.geometry.scale(-1,1,1),R.material.side=_t),n.onBeforeCompile=J=>{Object.assign(J.uniforms,{coatWet:b,dryLine:m,tunnel:p,projection:S,nearWet:v,coastSky:{value:r},roadView:{value:u?.texture||r}}),J.vertexShader=`varying vec4 groundPoint;uniform mat4 projection;
`+J.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 groundPoint=projection*modelMatrix*vec4(position,1.);`),J.fragmentShader=`uniform sampler2D coastSky; uniform sampler2D roadView; uniform float dryLine;uniform float tunnel;uniform float coatWet;uniform float nearWet;varying vec4 groundPoint;
`+J.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float xRoad=abs(vMapUv.x-1.);
 float lane=1.-smoothstep(.035,.142,abs(xRoad-.29));
 float roughGrain=texture2D(map,vMapUv*vec2(.67,2.79)).r;
 float seam=abs(fract(vMapUv.y*.219+floor(vMapUv.x*.99)*.19)-.5);
 float joint=1.-smoothstep(.001,.004,seam);
 float repair=smoothstep(.8,.817,fract(vMapUv.y*.108))*step(.49,xRoad)*step(xRoad,.82);
 roughnessFactor=clamp(roughnessFactor+.07*roughGrain-.079*lane+.07*repair,.15,.96);
 diffuseColor.rgb*=1.-.14*lane-.28*joint-.19*repair;
 `).replace("#include <opaque_fragment>",`
 float metres=vMapUv.y*6.;
 float cover=1.-tunnel*smoothstep(269.,289.,metres)*(1.-smoothstep(353.,378.,metres));
 float damp=coatWet*cover*(1.-.8*dryLine*(1.-smoothstep(.1,.4,xRoad)));
 if(damp>0.0){
 vec3 baseLit=outgoingLight;
 vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 vec2 uv=equirectUv(ray);
 vec2 ripple=vec2(.023,.053)*(roughGrain-.19);
 vec3 env=texture2D(coastSky,uv+ripple).rgb;
 if(nearWet>.5&&groundPoint.w>0.){
 vec2 localUV=groundPoint.xy/groundPoint.w*.5+.5+ripple;
 float edge=max(abs(localUV.x-.5),abs(localUV.y-.5));
 float blend=(1.-smoothstep(.403,.5,edge))*(1.-smoothstep(22.,70.,groundPoint.w));
 env=mix(env,texture2D(roadView,localUV).rgb,blend);
 }
 float fresnel=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.); fresnel*=fresnel;
 float streak=max(0.,1.-abs(xRoad-.84)*5.); streak*=streak;streak*=streak;
 float pools=max(0.,cos(vMapUv.y*1.178));pools*=pools;pools=pools*pools*pools;
 outgoingLight=mix(outgoingLight*.72,env,.09+.47*fresnel+.07*lane)+vec3(1.,.72,.39)*streak*pools*(.12+roughGrain);
 outgoingLight=mix(baseLit,outgoingLight,damp);
 }
 #include <opaque_fragment>`)},d||(n.onBeforeCompile=J=>{Object.assign(J.uniforms,{coatWet:b,dryLine:m,tunnel:p,coastSky:{value:r}}),J.vertexShader=`varying vec3 vista;
`+J.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vista=reflect(position-cameraPosition,normal);
        `),J.fragmentShader=`varying vec3 vista;uniform float coatWet,dryLine,tunnel;uniform sampler2D coastSky;
`+J.fragmentShader.replace("#include <colorspace_fragment>","").replace("#include <color_fragment>",`
          #include <color_fragment>
          float norm=abs(vMapUv.x-1.);
          float metres=vMapUv.y*6.;
          float cover=1.-tunnel*smoothstep(269.,289.,metres)*(1.-smoothstep(353.,378.,metres));
          float wet=cover*coatWet*(1.-.8*dryLine*(1.-smoothstep(.1,.4,norm)));
          float rubber=1.-smoothstep(.045,.24,abs(norm-.29));
          float grit=diffuseColor.r-.41;
          diffuseColor.rgb*=1.-.12*rubber;
          if(wet>.005){
            vec3 dir=normalize(vista);
            // Match the horizon while keeping vertical ripples on the road.
            vec2 uv=vec2(atan(dir.z,dir.x)*.15915494+.5,.5+dir.y*.329)+grit*vec2(.019,.046);
            vec3 reflection=texture2D(coastSky,uv).rgb;
            float fresnel=.74-.62*abs(dir.y);
            float spark=max(0.,1.-abs(norm-.83)*5.);
            float glint=max(0.,1.-abs(fract(metres*.03125)-.5)*6.);
            float flare=spark*glint;
            vec3 wetRoad=diffuseColor.rgb*.59+reflection*reflection*fresnel+vec3(.33,.24,.16)*flare*flare;
            diffuseColor.rgb=mix(diffuseColor.rgb,wetRoad,wet);
          }
        `)}),e.config.quality==="Performance"){let J=e.track.width/2;n.onBeforeCompile=ce=>{Object.assign(ce.uniforms,{coatWet:b,dryLine:m,tunnel:p,coastSky:{value:r}}),ce.vertexShader=`varying vec3 reflectAxis;
`+ce.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        reflectAxis=reflect(position-cameraPosition,normal);
      `),ce.fragmentShader=`varying vec3 reflectAxis;uniform float coatWet,dryLine,tunnel;uniform sampler2D coastSky;
`+ce.fragmentShader.replace("#include <colorspace_fragment>","").replace("#include <color_fragment>",`
        #include <color_fragment>
        float norm=abs(vMapUv.x-1.);
        float edge=norm*${(J+1.2).toFixed(3)}-${J.toFixed(3)};
        float d=vMapUv.y*6.;
        float damp=coatWet*(1.-tunnel*smoothstep(269.,289.,d)*(1.-smoothstep(353.,378.,d)));
        float line=1.-smoothstep(.07,.33,abs(norm-.235));
        damp*=1.-dryLine*line*.83;
        float rough=diffuseColor.r-.42;
        diffuseColor.rgb*=1.-line*.11;
        if(edge>=0.)diffuseColor.rgb=edge>.56?vec3(.29,.29,.3):mix(vec3(.83,.18,.1),vec3(.9),step(.5,fract(d*.125)));
        else if(abs(edge+.24)<.067)diffuseColor.rgb=vec3(.9);
        if(damp>.005){
          vec3 dir=normalize(reflectAxis);
          vec2 uv=vec2(atan(dir.z,dir.x)*.15915494+.5,.5+dir.y*.329)+rough*vec2(.023,.061);
          vec3 c=texture2D(coastSky,uv).rgb;
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.62+c*c*(.65-.46*abs(dir.y)),damp);
        }
      `)}}let E=-20,C=-20,I=null,M=$l(),T=gt(),N=gt(),W=gt(),Y=[],$=[a,...o,f];function ne(J,ce,q=e.p.d){let re=e.ticks,ye=!!(u&&b.value),ae=!!(h&&a.visible);if(ye||(v.value=0,E=-20),ae||(C=-20),!ye&&!ae)return;let Se=I!==a.visible;I=a.visible;let qe=ye&&(Se||re<E||re-E>=2),je=ae&&(Se||re<C||re-C>=2||!qe&&ye&&E!==re&&re-C>=1);if(!qe&&!je)return;qe&&(E=re),je&&(C=re);let Te=J.getRenderTarget(),Q=Kl(M,e.track,q);Y.length=0;for(let Ae of $)Ae.visible&&(Y.push(Ae),Ae.visible=!1);let ee=W.copy(c.position),_e=J.shadowMap.autoUpdate;J.shadowMap.autoUpdate=!1;try{if(qe){let Ae=Q.y,Re=Q.p;g.copy(ce),g.position.addScaledVector(Ae,-2*T.copy(ce.position).sub(Re).dot(Ae)),g.up.copy(ce.up).reflect(Ae),g.lookAt(N.copy(g.position).add(ce.getWorldDirection(T).reflect(Ae))),g.updateMatrixWorld(),S.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),c.position.copy(g.position),J.setRenderTarget(u),t.visible=!1,J.render(i,g),t.visible=!0,v.value=1}je&&(x.position.copy(l[0].root.position).addScaledVector(Q.f,-.98).addScaledVector(Q.y,1.06),x.up.copy(Q.y),x.lookAt(N.copy(x.position).addScaledVector(Q.f,-12).addScaledVector(Q.y,-.7)),c.position.copy(x.position),J.setRenderTarget(h),J.render(i,x))}finally{J.shadowMap.autoUpdate=_e,J.setRenderTarget(Te),t.visible=!0,c.position.copy(ee),Y.forEach(Ae=>Ae.visible=!0)}}return{coatWet:b,dryLine:m,prepass:ne,dispose(){u?.dispose(),h?.dispose()}}}function nc(i){i.userData.release?.();let e=new Set([i.environment]);i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.isLight&&t.shadow?.dispose(),t.material&&(e.add(t.material.map),e.add(t.customDepthMaterial),e.add(t.material),e.add(t.geometry))}),e.forEach(t=>t?.dispose())}function Rr(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new Li(n);return r.colorSpace=jt,r}function Ad(i,e=1){i.add(new Mo(16515071,11641497,1.24*e));let t=new _s(16773593,2.23*e);t.position.set(-5,9,-3),i.add(t);let n=new _s(13102335,1.35*e);return n.position.set(4,3,5),i.add(n),t}function Ed(i,e=!1){let t=Rr(128,128,s=>{let a=s.createRadialGradient(64,64,3,64,64,64);a.addColorStop(0,"rgba(0,0,0,.96)"),a.addColorStop(.53,"rgba(0,0,0,.65)"),a.addColorStop(1,"transparent"),s.fillStyle=a,s.fillRect(0,0,128,128)}),n=new Pt({map:t,transparent:!0,opacity:.8,depthWrite:!1}),r=[];for(let s of e?[0]:[0,-.71,.71])r.push(new Wt(s?.29:1.14,s?.44:2.52).rotateX(-Ct/2).translate(0,.018,s));Rt(i,Mi(r),n)}function Cd(){let i=new fs;i.environment=Rr(1024,512,r=>{r.fillStyle="#1e2e37",r.fillRect(0,0,1024,512);for(let s=0;s<7;s++)r.fillStyle=s%2?"#e8ffff":"#a9c1c5",r.fillRect(s*155,40,114,93),r.fillRect(s*155,166,101,8),r.fillStyle="#ffffff",r.fillRect(s*155,210,30,42);r.fillStyle="#686865",r.fillRect(0,265,1024,247)}),i.environment.mapping=br,i.environmentIntensity=1.65,Ad(i);let e=Ut(i);Ed(Ut(i));let t=Rt(i,new go(1.15,1.156,120),zt(5407617));t.rotation.x=-Ct/2;for(let r=0;r<72;r++){let s=r*Ct/36,a=kt(e,t.material,1.12*Math.sin(s),.001,1.12*Math.cos(s),.006,.002,r%6?.017:.05);a.rotation.y=s}Jt(e);let n;return{s:i,set(r,s,a=!1,o=null){n&&(i.remove(n.root),nc(n.root)),n=tc(r,s,a),n.update({lean:0,fork:0,posture:0,impact:o},0),i.add(n.root)},view(r,s,a=1,o=.202){r.fov=30,r.updateProjectionMatrix();let l=Math.max(n.torso?3.76:2.96,5.18/r.aspect)/a;r.position.set(l*Math.sin(s),.59+l*o,-l*Math.cos(s)),r.lookAt(0,n.torso?.797:.56,0)}}}function li(i,e="#082c34",t="#f6ffff"){return new Pt({map:Rr(512,96,n=>{n.fillStyle=e,n.fillRect(0,0,512,96),n.fillStyle=t,n.font="italic 900 56px sans-serif",n.textAlign="center",n.fillText(i,256,68,480)}),side:_t})}async function Rd(i,e){let t=new fs,n=i.track,r=n.id,s=r%4,a=n.length,o=n.width/2,l=i.config.time==="Night",c=i.config.time==="Dusk",f=i.config.quality==="Performance",d=[n.sky,"track","stone","ground",["palm","fir","yucca","plane"][s],["bush","plane","juniper","bush"][s],["villa","lodge","workshop","warehouse"][s]],u=new vo,h=await Promise.allSettled(d.map(async D=>{let z=await u.loadAsync(Zo("art/gp-"+D+".webp"));return z.colorSpace=jt,z.wrapS=z.wrapT=rs,z.anisotropy=i.config.quality==="High"?4:1,z}));if(h.some(D=>D.status==="rejected")){for(let D of h)D.value?.dispose();throw Error("Missing circuit artwork")}let[g,x,m,p,b,S,v]=h.map(D=>D.value),R=i.config.quality==="Low"||f?.5:1,E=Rr(3072*R,1536*R,D=>{D.scale(R,R);let z=D.createLinearGradient(0,300,0,1e3);z.addColorStop(0,l?"#030615":c?"#473553":"#207cc8"),z.addColorStop(.71,l?"#233252":c?"#ffa056":"#8acbe3"),z.addColorStop(1,"#283540"),D.fillStyle=z,D.fillRect(0,0,3072,1536);let oe=r>=4?402:545,ve=768-oe*(r>=4?(r>=8?[.774,.88,.845,.779]:[.847,.89,.88,.812])[s]:[.625,.7,.705,.64][s]);for(let Mt=0;Mt<2;Mt++)D.save(),Mt&&(D.translate(3072,0),D.scale(-1,1)),l&&s!==3&&(D.filter="brightness(35%) saturate(80%)"),c&&s!==2&&(D.filter="sepia(46%) brightness(89%)"),r===10?D.drawImage(g.image,0,630,g.image.width,269,0,ve,1536,oe):r>=4?D.drawImage(g.image,0,[2,316,630,943][s],g.image.width,306,0,ve,1536,oe):D.drawImage(g.image,0,ve,1536,oe),D.restore();let Ye=D.createLinearGradient(0,ve,0,ve+89);Ye.addColorStop(0,l?"#030615":c?"#473553":"#207cc8"),Ye.addColorStop(1,"transparent"),D.fillStyle=Ye,D.fillRect(0,ve,3072,89)});g.dispose();let C=Rt(t,new mi(700,i.config.quality==="High"?42:21,i.config.quality==="High"?22:10),new Pt({side:pn,map:E,fog:!1,depthWrite:!1}));C.renderOrder=2;let I=i.config.quality!=="High"||i.config.twin;I&&(E.colorSpace=x.colorSpace=ai,E.minFilter=x.minFilter=vs,C.material.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <colorspace_fragment>","")}),I||(t.environment=Rr(512,256,D=>{D.drawImage(E.image,0,0,512,256),D.fillStyle="#494846",D.fillRect(0,132,512,124),D.fillStyle="white",D.fillRect(0,124,512,2)}),t.environment.mapping=br,t.environmentIntensity=l?1.38:1);let M=Ad(t,l?.62:c?.82:1),T=i.config.quality||"Balanced",N=T==="High"&&!i.config.twin,W=gt(-14,c?10:24,11);if(N){let{radius:D,size:z}=xd;M.castShadow=!0,M.shadow.mapSize.set(z,z),Object.assign(M.shadow.camera,{left:-D,right:D,top:D,bottom:-D,near:.5,far:72}),M.shadow.camera.updateProjectionMatrix(),M.shadow.bias=-43e-5,M.shadow.normalBias=.019,t.add(M.target)}let Y=Ut(t),$=zh(n),ne=Ut(t),J=zh(n),ce=I?zt(16777215):We(16777215,.03,.84);ce.map=x;let q=new Pt({color:[9279862,6129469,14652765,4737104][s],side:_t,map:p}),re=I?zt(s===3?7828354:12699853):We(s===3?7168881:12699853,.12,.65);re.map=m;let ye=new Map;function ae(D,z,oe,ve,Ye,Mt=1,Xt=7,rn=0){let ui=[],bt=[],St=[],qt=I&&a%4===0?4:2;for(let hn=0;hn<=a;hn+=qt){let{p:Cn,x:or,y:A}=n.sample(hn);for(let[K,j,X]of[[D,oe,0],[z,ve,Mt]])ui.push(...Cn.clone().addScaledVector(or,K).addScaledVector(A,j).toArray()),bt.push(X,hn/Xt);let H=i.config.endurance&&D>=o-.31&&D<o+1.4&&z<=o+1.2&&Math.abs(n.service-hn+1)<44;if(hn&&!H&&(!rn||Math.floor((hn-1)/4)%2===rn-1)){let K=2*hn/qt;St.push(K-2,K-1,K,K-1,K+1,K)}}let Yt=new Et;if(Yt.setAttribute("position",new et(ui,3)),Yt.setAttribute("uv",new et(bt,2)),Yt.setIndex(St),Yt.computeVertexNormals(),Ye===ce){let hn=Rt(t,Yt,Ye);return $.include(hn),hn}ye.has(Ye)||ye.set(Ye,[]),ye.get(Ye).push(Yt)}let Se=f?ae(-o-1.2,o+1.2,0,0,ce,2,6):ae(-o,o,0,0,ce,2,6);Se.receiveShadow=N;let qe=I?zt(l?12239050:16776175):We(16776175,0),je=I?zt(l?12007720:14829610):We(14829610,.1),Te=We(4870229),Q=zt(4717280),ee=zt(16768920),_e=We(15238194),Ae=I?zt(l?14081535:16777215):We(16777215,.09);Ae.map=v,l&&!I&&(Ae.emissiveMap=v,Ae.emissive.setHex(12563368));for(let D of[-1,1]){if(f){ae(D*(o+1),D*(o+1),-.1,.64,re,1,3),ae(D*(o+1),D*(o+18),-.16,-1.46,q,3,7);continue}ae(D*(o-.31),D*(o-.18),.012,.012,qe),ae(D*o,D*(o+.52),0,.055,je,1,2,1),ae(D*o,D*(o+.52),0,.055,qe,1,2,2);let oe=r===4||s===0&&D<0?4:19;ae(D*(o+.5),D*(o+oe),0,-1.38,q,3),ae(D*(o+oe),D*(o+oe+12),-1.38,-24,r===5?q:re,6),ae(D*(o+1),D*(o+1),-.08,.62,re,1,3),ae(D*(o+1),D*(o+1.18),.625,.625,qe)}for(let[D,z]of ye){let oe=Rt(t,Mi(z),D);$.include(oe),z.forEach(ve=>ve.dispose())}ye.clear();let Re=li("MOTACORN   //   RACING"),Qe=li("M O T A C O R N","#061b22","#70f7e4"),vt=[b,S].map(D=>new Pt({map:D,alphaTest:.54,side:_t,color:l?5727869:c?15318428:16777215})),U=D=>{let z=Math.sin(D*778.54)*3356.25;return z-Math.floor(z)};function tt(D,z,oe=0){let ve=n.sample(D);return ve.p.clone().addScaledVector(ve.x,z).addScaledVector(ve.y,oe)}function he(D,z,oe,ve,Ye,Mt,Xt){let rn=kt(Math.max(ve,Ye,Mt)<1.4||f&&Math.min(ve,Ye,Mt)<.16&&Math.max(ve,Ye,Mt)<5?ne:Y,Xt,...tt(D,z,oe).toArray(),ve,Ye,Mt);return rn.quaternion.copy(n.sample(D).q),rn}function P(D,z,oe,ve,Ye,Mt){let Xt=Rt(Y,new Wt(ve,Ye),Mt,...tt(D,z,oe).toArray());return Xt.quaternion.copy(n.sample(D).q),Xt}for(let D=0;D<a;D+=8)for(let z of[-1,1]){if(i.config.endurance&&z>0&&Math.abs(n.service-D)<44)continue;let oe=D+100*z;if(he(D,(o+1.02)*z,.71,.13,.15,.24,D%24?ee:Q),D%32===0&&(he(D,(o+1.24)*z,.45,.16,.87,.16,Te),(s===3||l)&&(he(D,(o+1.25)*z,3.15,.12,6.3,.12,Te),he(D,(o+.4)*z,6.22,1.94,.12,.21,Te),he(D,o*z,6.12,.89,.1,.31,ee))),D%48===0&&P(D,z*(o+.945),.34,3.12,.56,Re).rotateY(-z*Ct/2),!(n.service&&Math.abs(n.service-D)<44)&&!(r===11&&(z<0||D<248)||r===10&&D<560||r===8&&D<380||r===9&&D<295)&&!(r===4&&D<345)){if(s===0&&z<0&&D<a*.48){D%16===0&&P(D,-o-3,.47,2.1,1.57,vt[1]);continue}if((s===3||D%112===0)&&D%24===0){let ve=(s===3?8:5)+U(oe)*5;if(he(D,z*(o+14),ve/2-1,9,ve,16,Ae),!f&&(he(D,z*(o+14),ve-1,9.52,.31,16.55,Te),he(D+2,z*(o+14),ve-.24,3,1.23,4.9,re),s===3)){he(D,z*(o+9.27),ve-1.42,.28,.105,16,ee);for(let Ye=-6;Ye<=6;Ye+=4)he(D+Ye,z*(o+9.4),ve*.5-1,.3,ve,.26,Te)}}else if(D%24===0){let ve=U(oe)>.58,Ye=ve?1.45+U(oe+4):4+U(oe+4)*6,Mt=z*(o+(ve?2.8:5)+U(oe+9)*4);for(let Xt=0;Xt<2;Xt++)P(D,Mt,Ye/2-.15,Ye*.95,Ye,vt[+ve]).rotateY(Xt*Ct/2+.34)}}}for(let[D,z]of n.zones.entries()){let oe=li("EXIT  0"+(D+1),"#06574d");for(let ve of[-1,1])he(z.out,ve*(o+.6),1.62,.14,3.26,.16,Q),P(z.out,ve*(o-.39),3.06,2.78,.65,oe),P(z.entry-14,ve*(o+.12),1.52,1.8,.82,li(n.sample(z.apex).k<0?"<<<":">>>","#db5614"))}for(let D of[-1,1])he(0,D*(o+.37),3,.31,6,.31,Te);he(0,0,5.83,n.width+1.2,1.68,.38,Te),P(0,0,5.83,8.23,1.52,Qe).translateZ(.21);for(let D=0;D<32;D++)he(D%2*.39,-o+(D+.5)*n.width/32,.017,n.width/32,.02,.39,qe);for(let D of[0,4,8,12])he(D,[-.9,1.9,-2.3,.3][D/4],.014,1.36,.017,.13,qe);if(r===0){for(let D=0;D<a;D+=17)P(D,o+10,2.52,9,7,vt[1]).rotateY(-1.15);he(63,-o-4,3.4,3,7,3,_e),he(63,-o-4,7.14,4.6,1.4,4.8,Ae),he(63,-o-4,8.1,5.2,.48,5.4,_e);for(let D of[1.6,4.1,6.15])he(63,-o-4,D,3.15,.33,3.15,qe);he(63,-o-4,9.46,.085,3,.085,Te),he(63,-o-3.3,10.4,1.43,.84,.085,_e)}if(r===1){he(74,15,3.6,11,7.5,22,We(6919060));for(let z=64;z<86;z+=3)he(z,9.43,3.6,.21,7.2,.17,qe);let D=tt(n.zones[0].apex,-13);ue(Y,re,D.toArray(),D.clone().add(gt(0,7,0)).toArray(),4)}if(r===2)for(let D of[0,1]){let z=tt(413+D*13,o+12);ue(Y,_e,z.toArray(),z.clone().add(gt(0,19,0)).toArray(),4,1.25)}if(r===3)for(let D of[68,118,412,885]){for(let z of[-1,1])he(D,z*(o+1),2.8,1.3,5.6,3,re);he(D,0,6.35,o*2+4,1.73,3,re),he(D,0,5.44,o*2,.1,2.76,ee)}let w=zt(16760899),O=zt(16737355),L=We(1525591),te=We(15327174),Ne=(D,z,oe,ve)=>ue(Y,ve,tt(...D).toArray(),tt(...z).toArray(),oe,oe,I?4:8);if(n.trap)for(let[D,z]of n.trap.entries())for(let oe of[-1,1])he(z,oe*(o+.32),2,.15,4,.15,w),P(z,oe*(o-.49),3.66,3.61,.86,li(D?"SPEED \u2022 END":"SPEED TRAP","#ed7a26","#151d28"));if(r===4){let D=We(1140855,.51,.26);for(let z of[-1,1]){for(let oe=4;oe<332;oe+=8)he(oe,z*(o+5.8),-.29,9.27,.1,8.4,D);for(let oe=0;oe<28;oe++){let ve=307+oe*1.5;Ne([ve,z*(o+2.4),-.3],[ve+.67,z*(o+2+U(oe)),.71+U(oe+1)],.054,L)}}for(let z of[-1,1]){for(let oe=12;oe<346;oe+=7)he(oe,(o+1.21)*z,.88,.24,.18,7.15,L);for(let oe of[64,143,222,301]){he(oe,z*(o+2.6),4.5,2.85,16,3.6,te),he(oe,z*(o+2.6),12.2,3.08,.81,4.02,L),he(oe,z*(o+2.6),12.81,2.91,.28,3.59,w);for(let ve of[-1,1])for(let Ye=1;Ye<5;Ye++)Ne([oe,z*(o+1.84),11.4],[oe+ve*Ye*9,z*(o+1.5),1],.061,te);he(oe,z*(o+5.3),3,3.6,6.5,4.4,L),he(oe,z*(o+4.9),6.3,5,.19,4.7,Q)}}for(let z of[64,222])he(z,0,10,2*o+4,.7,1.3,L),he(z,0,9.5,2*o+4,.19,.99,w);for(let z of[294,318,344])P(z,o,2.52,3.43,.95,li("RIGHT   >>>","#ffdb4e","#0b1728"))}if(r===5){for(let D of[90,312,875]){let z=o+6;he(D,z,6,4.2,14,4.2,re),he(D,z,13.1,5,.56,5,te);for(let ve of[-1,1])for(let Ye of[-1,1])he(D+ve*1.67,z+Ye*1.67,14.9,.24,3.6,.24,Te);Ne([D,z,14],[D,z,15.3],.78,_e);let oe=Rt(Y,new ho(4,5,4),L,...tt(D,z,19).toArray());oe.rotation.y=Ct/4}for(let D of[240,266,291])P(D,-o,2.34,3.52,1.04,li("TIGHTENS","#fcee9b","#102425"))}if(r===6){for(let D of[52,219,744]){for(let z of[-1,1])for(let oe of[-2,2])he(D+oe,z*(o+1.5),5,.42,11,.46,_e);for(let z of[8,10.1])he(D,0,z,2*o+7,.29,4.8,Te);for(let z=-o-2;z<o+2;z+=2.5)Ne([D+2,z,8],[D+2,z+2.5,10],.16,_e);P(D+2.55,0,9,6.05,1.23,li("OCHRE   WORKS","#d78823","#172531"))}for(let D=44;D<420;D+=18)he(D,-o-6,6,.37,12,.5,_e),he(D,-o-6,11.5,3,1.65,18.2,Te)}if(r===7){let D=[O,ee,w];for(let z=26;z<a;z+=53)if(!(z>340&&z<465)){for(let oe of[-1,1])he(z,oe*(o+.77),3.98,.145,8.18,.145,L);for(let oe=-4;oe<=4;oe++){let ve=oe*(o+.77)/4,Ye=6.1+.12*oe*oe;oe<4&&Ne([z,ve,Ye],[z,ve+(o+.77)/4,6.1+.12*(oe+1)**2],.027,Te);let Mt=Rt(Y,new mi(.334,10,8),D[Math.abs(z+oe)%3],...tt(z,ve,Ye-.38).toArray());Mt.scale.y=1.26,he(z,ve,Ye-.789,.28,.084,.28,L)}}for(let z of[302,325,450,476])for(let oe of[-1,1])he(z,oe*(o+.67),2.4,.13,4.8,.15,L),P(z,oe*(o+.4),3.5,1.4,2.1,li("FESTIVAL","#982741","#ffd195"));for(let z=364;z<=410;z+=5){he(z,0,5.44,n.width+4,1.4,5.3,re);for(let oe of[-1,1])he(z,oe*(o+1.23),2.56,.55,5.06,5.1,L),he(z,oe*(o-.28),4.6,.22,.15,5.15,Q)}for(let z of[405,425,444])P(z,o-.2,2.34,3.32,.88,li("HAIRPIN","#ffda4b","#0b1728"))}let F=Sd({scene:t,scenery:Y,t:n,night:l,dusk:c,block:he,span:Ne,place:tt,sign:P,textMat:li,trees:vt,rand:U,iron:Te,pearl:te,wall:re,amber:_e,navy:L,warm:ee,cyan:Q,led:w,canvas:Rr,quality:T,endurance:i.config.endurance}),y=zt(l?10807551:16775629);for(let D=14;D<a;D+=18){if(Math.abs(D-n.service)<46)continue;let z=n.sample(D);if(Math.abs(z.k)<.006)continue;let oe=-Math.sign(z.k);he(D,oe*(o+.95),.93,.105,.68,.12,Te),he(D,oe*(o+.95),1.18,.12,.16,.15,y)}if(f)for(let D of[...ne.children,...Y.children]){let z=D.geometry;if(z?.type!=="BoxGeometry"||D.material.map)continue;let{width:oe,height:ve,depth:Ye}=z.parameters,Mt=z.index.array,Xt=[];if(oe<.18&&ve<.18&&Ye<.28)Xt=[2,4,5];else if(Math.min(oe,ve,Ye)*12<Math.max(oe,ve,Ye))Xt=oe<=ve&&oe<=Ye?[0,1]:ve<=Ye?[2,3]:[4,5];else if(ve>2&&oe<.5&&Ye<.5)Xt=[0,1,4,5];else continue;z.setIndex(Xt.flatMap(rn=>Array.from(Mt.slice(rn*6,rn*6+6))))}Jt(ne),I?ec(ne,l,c):Ql(ne,null,[je,qe]);for(let D of ne.children)J.include(D);Jt(Y),I?ec(Y,l,c):Ql(Y,null,[je,qe]);for(let D of Y.children)$.include(D);for(let D of t.children)if(!(D===Y||D===ne)&&D.isGroup)for(let z of D.children)z.isMesh&&z.geometry.attributes.position.count>700&&z.position.lengthSq()===0&&$.include(z);for(let D of[Y,ne])D.updateMatrixWorld(!0),D.traverse(z=>{z.matrixAutoUpdate=!1,z.matrixWorldAutoUpdate=!1});let _=new Ji,B=new nt;t.onBeforeRender=(D,z,oe)=>{_.setFromProjectionMatrix(B.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse)),$.clip(_),J.clip(_)};let G=Ut(t),se=We(10266281,.85,.24),Z=We(1120542,.24,.45),pe=We(13536825,.74,.25),fe=We(e.part===4?13383713:1581349,.15,.53);for(let D of[-1,1]){let z=D*.204;ue(G,Z,[z,.02,0],[D*.47,.095,.041],.041,.036),ue(G,se,[z,.01,0],[D*.12,-.05,0],.055,.034),ue(G,se,[z,-.07,0],[z,.052,-.051],.061),ue(G,pe,[z,.05,-.051],[z,.064,-.058],.038),ue(G,Z,[z,.06,-.058],[z,.074,-.062],.014,.017,6),ue(G,se,[D*.278,.127,0],[D*.475,.139,.019],.008),ue(G,Z,[D*.288,.048,.024],[D*.305,.128,-.013],.042),ue(G,fe,[D*.445,-.02,.23],[D*.381,.128,.038],.066,.057),ue(G,Te,[D*.413,.051,.132],[D*.405,.068,.116],.068,.065),ue(G,We(e.paint||ft[i.p.b].paint),[D*.421,.029,.161],[D*.418,.038,.148],.069,.068);for(let oe=0;oe<4;oe++){let ve=D*(.337+oe*.027);ue(G,fe,[ve,.119,.072],[ve,.132,-.001],.018),ue(G,Te,[ve,.134,.06],[ve,.145,.037],.015)}ue(G,Z,[D*.281,.058,0],[D*.132,.151,-.148],.008)}if(ue(G,Te,[.296,.085,-.048],[.296,.162,-.06],.032),ue(G,We(15125394,.1),[.296,.157,-.06],[.296,.215,-.071],.039),ue(G,Z,[.296,.21,-.071],[.296,.223,-.073],.043),kt(G,Z,0,.044,-.094,.344,.211,.081).rotation.x=-.32,kt(G,Te,0,.152,-.141,.339,.014,.044),i.config.rearCamera&&N){kt(G,Z,0,.208,-.096,.257,.093,.022);for(let D of[-1,1])ue(G,Te,[D*.088,.168,-.099],[D*.106,.152,-.133],.008)}let Ce=We(ft[i.p.b].accent);for(let D of[-1,1]){kt(G,Ce,D*.162,.068,-.061,.008,.106,.012);for(let z=0;z<4;z++)ue(G,Te,[D*(.35+.021*z),.122,.084],[D*(.35+.021*z),.149,.074],.009)}let Fe=Array.from({length:13},(D,z)=>kt(t,(z<9?Q:ee).clone(),0,0,0,.017,.006,.005));Jt(G);let ge=_d(G),be=i.riders.map((D,z)=>{let oe=tc(D.b,z&&i.config.twin?i.config.kit2:z?{paint:["","#d76218","#205dde","#c63140"][z]}:e,!0,!I&&z===0,z&&!i.config.twin||T==="Low"||f?3:I?2:1);return I||z?md(oe,l,f):Ql(oe.lean,oe),N&&!z&&oe.root.traverse(ve=>{ve.isMesh&&(ve.castShadow=!0)}),z&&!i.config.twin&&(oe.simple=wd(oe.root,["",14115352,2121182,12988736][z]),ec(oe.simple,!1,!1),oe.simple.visible=!1),oe.skin&&(oe.skin.renderOrder=-2),Ed(oe.root,f),t.add(oe.root),oe}),ze;if(i.ghost){ze=tc(i.p.b,{paint:4980706},!0,!1,3);let D=new Pt({color:7143406,transparent:!0,opacity:.22,depthWrite:!0});ze.root.traverse(z=>{z.isMesh&&(z.material.dispose(),z.material=D)}),t.add(ze.root)}let Oe=T==="Low"||f?null:Rr(32,32,D=>{let z=D.createRadialGradient(16,16,0,16,16,16);z.addColorStop(0,"#ffffffff"),z.addColorStop(.46,"#fafaff94"),z.addColorStop(1,"#ffffff00"),D.fillStyle=z,D.fillRect(0,0,32,32)}),we=T==="Low"||f?[]:be.map((D,z)=>{let oe=new Et;oe.setAttribute("position",new Lt(new Float32Array(252),3));let ve=new ao(oe,new ps({map:Oe,color:14544383,size:.091,transparent:!0,opacity:.28,depthWrite:!1}));return ve.frustumCulled=!1,t.add(ve),ve}),Ke=Array.from({length:84},(D,z)=>[U(z+51),U(z*3+6)-.5,U(z+7)*.59]),V=we.map(D=>sd(D.material,D.geometry,Ke)),me=be.map(()=>({})),Me=be.map($l),De=gt(),de=new Et,le=[];for(let D=0;D<(f?112:I?210:500);D++){let z=U(D+5)*16-8,oe=U(D+12)*12-6,ve=U(D+56)*-13;le.push(z,oe,ve,z+.025,oe-.19,ve+.06)}de.setAttribute("position",new et(le,3));let Le=new oo(de,new ds({color:13756927,transparent:!0,opacity:.47})),$e=od(Le);t.add(Le);let dt=Td(t,i,Se,ce,E,{cockpit:G,lamps:Fe,racers:be,dome:C,rain:Le});t.userData.release=dt.dispose;let ct=dt.coatWet,_n=0;function Ln(D){let z=D==="Rain",oe=D==="Fog",ve=D==="Dust";Le.visible=z,ct.value=+z,je.roughness=qe.roughness=z?.15:.57,ce.roughness=z?.22:.85,ce.metalness=z?.36:.02,t.fog=new so(ve?13014121:l?2171966:12570588,oe?.016:ve?.009:z?.006:.0026),C.material.color.set(z?10400201:oe?12502477:ve?14592631:16777215),C.material.fog=oe||ve,C.material.needsUpdate=!0}return Ln(i.config.weather),{scene:t,weather:Ln,prepass(D,z){dt.prepass(D,z,_n)},plants:F.plants,draw(D,z,oe,ve,Ye=0){F.update((i.ticks+oe)/60,ve,i.riders[Ye].d),J.follow(i.riders[Ye].d,I?12:26,f?40:I?60:158);let Mt=i.riders[Ye];$.follow(Mt.d,I?16:178,I?f?115:T==="Low"?137:166:400);let Xt=i.sky,rn=Xt.water,ui=Xt.rain*mc(n,Mt.d);if(ct.value=rn,dt.dryLine.value=Xt.drying,Le.visible=ui>.01,Le.material.opacity=.49*ui,i.config.weather==="Rain"||i.config.weather==="Showers"){ce.roughness=.85-.63*rn,ce.metalness=.02+.34*rn,je.roughness=qe.roughness=.57-.42*rn;let bt=ui*(I?.57:1);C.material.color.setRGB(1-.64*bt,1-.55*bt,1-.41*bt),t.fog.density=.0026+.0034*ui}if(ze){let bt=Jo(i.ghost,i.ticks);if(ze.root.visible=!!bt&&Math.abs(bt.d-Mt.d)>.46,ze.root.visible){let St=gd(n,bt.d);ze.root.position.copy(St.p).addScaledVector(St.x,bt.x),ze.root.quaternion.copy(St.q),ze.update({...bt,fork:0,calm:!0},bt.d/.306)}}for(let[bt,St]of be.entries()){let qt=i.riders[bt],Yt=rd(me[bt],qt,oe),hn=$n.lerp(qt.prevD,qt.d,oe),Cn=Kl(Me[bt],n,hn),or=$n.lerp(qt.prevX,qt.x,oe),A=Yt.lean,H=Yt.roll;St.root.position.copy(Cn.p).addScaledVector(Cn.x,or),N&&bt===0&&(M.target.position.copy(St.root.position),M.position.copy(St.root.position).add(W)),St.root.quaternion.copy(Cn.q),St.root.rotateY(-Yt.lat*.019-Math.sign(A)*Yt.slip*.32);let K=qt.d-Mt.d,j=K-Math.round(K/a)*a;if(I&&bt!==Ye&&(j<-10||j>159)){St.root.visible=!1,we[bt]&&(we[bt].visible=!1);continue}if(St.simple&&(St.simple.visible=Math.abs(j)>(f?4:I?7:23),St.lean.visible=!St.simple.visible,St.skin&&(St.skin.visible=St.lean.visible),St.simple.rotation.z=-A),St.lean.visible){let Be=hn+Math.min(32,Yt.v*.55),He=Be-Math.floor(Be);Yt.approach=.5*$n.lerp(n.sample(Be-3).k+n.sample(Be+3).k,n.sample(Be-2).k+n.sample(Be+4).k,He),Yt.calm=ve,St.update(Yt,H)}if(St.root.visible=bt!==Ye?!qt.done&&!qt.fade:z<2,we[bt]){let Be=we[bt];Be.visible=!ve&&qt.water>.05&&qt.v>7&&St.root.visible&&Math.abs(Mt.d-qt.d)<50,Be.visible&&(Be.position.copy(St.root.position),Be.quaternion.copy(Cn.q),Be.material.opacity=Math.min(.245,qt.v*.0075)*qt.water,V[bt](i.ticks+oe,qt.v))}if(bt!==Ye)continue;_n=hn;let X=D.aspect<.86,xe=z>1,Pe=xe?z===3?.08:-.78:z===0?X?4.37:3.91:5.15,ke=xe?z===3?1.366:1.04:z===0?1.62:2.15;z===3&&(ke+=Yt.shock*.49-Yt.fork*.34-Yt.posture*.117+(ve?0:Math.sin(H*.5)*.006)),D.fov=(X?74:60)+(ve?0:Yt.v*.1),D.updateProjectionMatrix(),D.position.copy(St.root.position).addScaledVector(Cn.f,-Pe).addScaledVector(Cn.y,ke).addScaledVector(Cn.x,z===1?1.65*(1-2*$n.smoothstep(or,o-3.5,o-.6)):xe?A*.52:0);let Ue=hn+(xe?10:8),Ze=De.copy(n.sample(Ue).p).lerp(n.sample(Ue+1).p,Ue-Math.floor(Ue)).addScaledVector(Cn.x,or*.85).addScaledVector(Cn.y,xe?1.12:.41);D.up.copy(Cn.y),D.lookAt(Ze),ve||D.rotateZ(-A*(z===3?.53:.073)),G.visible=z===3;for(let Be of Fe)Be.visible=G.visible;if(G.visible){ge(qt),G.position.copy(D.position),G.quaternion.copy(D.quaternion);let Be=Math.tan(D.fov*Ct/360);G.translateZ(-.78),G.translateY(-.78*Be+.039),G.scale.setScalar(Math.min(1.16,D.aspect*Be*1.23)),G.rotateZ(ve?0:-A*.08),G.rotateY(-Yt.steering*.51),G.updateMatrixWorld(),Fe.forEach((He,st)=>{He.position.set((st-6)*.023,.14,-.079).applyMatrix4(G.matrixWorld),He.quaternion.copy(G.quaternion),He.scale.copy(G.scale),He.material.color.set(qt.rpm/ft[qt.b].rpm*13>st?st<9?4717280:16749388:4674138)})}C.position.copy(D.position),Le.position.copy(D.position),Le.quaternion.copy(D.quaternion),$e(i.ticks+oe,ve)}}}}var Uo=i=>document.getElementById(i);function Id(i,e,t,n){let r=[0,1].map(d=>{let u=i[d]||{};return{bike:Number.isInteger(u.bike)&&ft[u.bike]?u.bike:6+d,view:e.includes(u.view)?u.view:e[0],left:u.left===!0,assist:u.assist!==!1,last:Number.isFinite(u.last)&&u.last>0?u.last:null}}),s=document.createElement("div");s.id="duo",Uo("play").append(s);function a(d){let u=r[d];u.view=e[(e.indexOf(u.view)+1)%e.length],t()}r.forEach((d,u)=>{let h=document.createElement("section");h.className="half",h.innerHTML='<div class="team"><b id="race'+u+'"></b><button id="lens'+u+'"></button><button class="halt" aria-label="Pause both">\u2161</button></div><div class="duoDial"><i id="bar'+u+'"></i><span id="velocity'+u+'"></span></div><strong class="cue" id="cue'+u+'"></strong><div class="controls">'+Uo("pad").innerHTML.replaceAll("data-key","data-drive")+"</div>",h.dataset.player=u,s.append(h),Uo("lens"+u).onclick=()=>a(u),h.querySelector(".halt").onclick=n});let o=[-1/0,-1/0],l=[];function c(d,u){let h=Uo(d);h.textContent!==u&&(h.textContent=u)}function f(d,u,h,g,x,m,p){let b=innerWidth>=innerHeight,S=b?Math.ceil(innerWidth/2):innerWidth,v=b?innerHeight:Math.ceil(innerHeight/2);d.setScissorTest(!0),u.aspect=S/v,r.forEach((R,E)=>{let C=b&&E?innerWidth-S:0,I=!b&&!E?innerHeight-v:0;d.setScissor(C,I,S,v),d.setViewport(C,I,S,v),g.draw(u,e.indexOf(R.view),x,m,E),d.render(g.scene,u);let M=h.riders[E];!M.done&&!M.fade&&p===0&&h.ticks>=o[E]&&h.ticks-o[E]<3&&l[E]===R.view||(o[E]=h.ticks,l[E]=R.view,s.children[E].querySelector(".controls").classList.toggle("flip",R.left),c("race"+E,"R"+(E+1)+"  \u2022  P"+M.place+"  \u2022  Lap "+Math.min(M.lap+1,h.config.laps)+"/"+h.config.laps),c("lens"+E,R.view),c("velocity"+E,Math.round(M.v*3.6)+" km/h   G"+M.gear+"  \u2022  "+Math.round(M.damage*100)+"% wear"),Uo("bar"+E).style.width=Math.min(100,M.rpm/ft[M.b].rpm*100)+"%",s.children[E].style.background="rgba(0,0,0,"+(M.fade?Math.min(.96,(34-M.fade)/14):0)+")",c("cue"+E,M.fade?"Recovering":M.recoveryTime>h.ticks?"Checkpoint +3 s":M.warning>h.ticks?"Grip":M.done?"Finished  \u2022  P"+M.place:p>0?"\u{1F534} ".repeat(Math.ceil(p)):h.ticks<45?"GO":M.contact?"Contact":M.warn&&h.config.guide?"BRAKE":M.draft>.8?"Slipstream":""))}),d.setScissorTest(!1),d.setViewport(0,0,innerWidth,innerHeight),u.aspect=innerWidth/innerHeight}return{riders:r,cycle:a,render:f}}var ie=i=>document.getElementById(i),mn=(i,e)=>ie(i).onclick=e,hi=["Follow","Trackside","Fairing","Visor"],kd=["Dry","Rain","Fog","Dust","Showers"],hc=["Day","Dusk","Night"],zd=["Novice","Sport","Ace"],cn=i=>Math.floor(i/6e4)+":"+(i%6e4/1e3).toFixed(3).padStart(6,"0");function uc(i){try{return JSON.parse(localStorage.getItem("motacorn."+i+".v1"))||{}}catch{return{}}}var An=uc("profile"),Vh=uc("settings"),ht={won:Number.isInteger(An.won)?Dt(An.won,0,en.length):0,best:{...An.best},timesV2:{...An.timesV2},winner:Number.isInteger(An.winner)&&ft[An.winner]?An.winner:void 0,looks:{...An.looks}};for(let[i,e]of Object.entries(ht.timesV2))(!/^[ A-Za-z0-9•.]+$/.test(i)||!Number.isFinite(e)||e<=0)&&delete ht.timesV2[i];var Vd=["Low","Balanced","High","Performance"],$h={quality:Math.min(innerWidth,innerHeight)<600?"Low":innerWidth>=1200&&!matchMedia("(pointer: coarse)").matches?"Performance":"Balanced",traction:!0,telemetry:!1,native:!1,view:"Follow",weather:"Dry",time:"Circuit",skill:"Novice",volume:35,guide:!0,assist:!0,cruise:!1,stable:matchMedia("(prefers-reduced-motion:reduce)").matches,left:!1},Ge={...$h};for(let[i,e]of Object.entries($h)){let t={view:hi,quality:Vd,weather:kd,time:["Circuit",...hc],skill:zd}[i];(t?t.includes(Vh[i]):typeof Vh[i]==typeof e)&&(Ge[i]=Vh[i])}Ge.volume=Dt(Ge.volume,0,100);for(let i of Object.keys(ht.best))(!/^(L\d{1,2}|Open[ A-Za-z0-9•]+)$/.test(i)||!Number.isFinite(ht.best[i])||ht.best[i]<=0)&&delete ht.best[i];var En=Number.isInteger(An.bike)&&ft[An.bike]?An.bike:2,Ls=Number.isInteger(An.track)&&Cr[An.track]?An.track:0,Tt=-1,Br=An.who===2?2:1,Dr=-1.029,Ur=1,Ds=.202,Gh=0,Oo=!1,Hh=!1,$t="",tr="Auto",Ho=3,Wh=!1,ac="Auto",Us=1,Gn=[],ci=0,nr=!1,Is=1,Nr=0,Gd,ic=["Auto",...Fs];function V1(){dn("More ways to ride",'<button class="pick" data-action="endurance">Endurance Run<span>Six laps \u2022 One service visit \u2022 Four circuits</span></button><button class="pick" data-action="trial">Time Trial<span>Standing start \u2022 One lap \u2022 Chase your clean best</span></button>'+ut("close","Back"))}function G1(i){$t=i,yt=!1,Tt=-1,$t==="endurance"&&Ls<8&&(Ls=8),Nt.close(),xn(!1)}function Hd(i){return i==="Showers"?"Shower at "+Bs(Us)+" s \u2022 Drying from "+(Bs(Us)+45)+" s":i+" \u2022 "+Si(i)+" tyres advised"}var Pd=["After lap 2","After lap 3","After lap 4","No booking"];function Ld(i=!1){let e=en[Tt],t=e?.weather??Ge.weather,n=$t==="endurance",r=i?Ee.p.service:null,s=r?r.lap:Ho;dn(i?"Service call":"Tyres & forecast","<p>"+Hd(t)+(t==="Showers"?" \u2022 Mixed tyres advised":"")+"</p>"+(i?"":Bi("compound","Starting tyres",ic,tr))+(!i&&!e&&t==="Showers"?Bi("pattern","Weather seed",["1","2","3","4"],String(Us)):"")+(n?"<p>Book one stop after lap 2, 3 or 4. The limiter holds 60 km/h and the crew stops you in the box. Tyres take 4 s. Optional repairs add 3 s.</p>"+Bi("stops","Service window",Pd,Pd[s===null?3:s-2])+Bi("fresh","New tyres",ic,r?r.tyre:ac)+'<label>Repair fairings<input type="checkbox" id="fix" '+((r?r.repair:Wh)?"checked":"")+"></label>":"")+'<button class="primary" id="confirmPlan">Confirm</button>'),ie("pattern")&&(ie("pattern").onchange=()=>{let a=Bs(+ie("pattern").value+1);Nt.querySelector("p").textContent="Shower at "+a+" s \u2022 Drying from "+(a+45)+" s \u2022 Mixed tyres advised"}),mn("confirmPlan",()=>{let a=n&&+ie("stops").value!=3?+ie("stops").value+2:null;if(i){if(a!==null&&(a<Ee.p.lap||a===Ee.p.lap&&Ee.p.d%Ee.track.length>Ee.track.service-42)){Nt.querySelector("p").textContent="Entry already passed. Choose a later stop.";return}return nu(Ee.p,a,Fs[+ie("fresh").value-1]||Si(t),ie("fix").checked),cc("resume")}tr=ic[ie("compound").value],ie("pattern")&&(Us=+ie("pattern").value+1),n&&(Ho=a,ac=ic[ie("fresh").value],Wh=ie("fix").checked),Nt.close(),xn(!1)})}function Wd(){dn("Motacorn honours",'<p class="champion">CROWN SERIES   /   32 OF 32<br>'+ft[ht.winner??En].name+" \u2022 Crownline champion</p>"+ut("finale","Race the finale again")+ut("log","All results & kit")+en.map((i,e)=>'<button class="pick" data-action="revisit'+e+'">'+Lr(e)+"  "+i.name+"<span>"+cn(ht.timesV2["L"+e]||ht.best["L"+e]||0)+" \u2022 "+i.prize+"</span></button>").join("")+ut("paddock","Paddock"),lt==="home")}function H1(){if(Gn.length<2)return;Gd=Nt.innerHTML,Nt.close(),lt="film",nr=!0,Is=1,Nr=0,ie("play").classList.add("watch"),ie("film").hidden=!1,ci=Gn[0].tick;let i=ie("timeline");i.min=ci,i.max=Gn.at(-1).tick,ie("rate").textContent="1\xD7",ie("lens").textContent=hi[0],ie("run").textContent="Pause",sr=performance.now()}function W1(){mn("run",()=>{ci>=Gn.at(-1).tick&&(ci=Gn[0].tick),nr=!nr,ie("run").textContent=nr?"Pause":"Play"}),mn("lens",()=>{Nr=(Nr+1)%5,ie("lens").textContent=hi[Nr]||"Fly-by"}),mn("rate",()=>{Is=Is===2?.25:Is*2,ie("rate").textContent=Is+"\xD7"}),ie("timeline").oninput=()=>{nr=!1,ie("run").textContent="Play",ci=+ie("timeline").value},mn("exitFilm",()=>{xc(Ee,Gn,Gn.at(-1).tick),lt="finish",ie("play").classList.remove("watch"),ie("film").hidden=!0,Nt.innerHTML=Gd,Nt.showModal(),Nt.scrollTop=0})}function X1(i){let e=Gn.at(-1).tick;if(nr&&(ci=Math.min(e,ci+Math.min(250,i-sr)*.06*Is)),sr=i,ci>=e&&(nr=!1,ie("run").textContent="Play"),ie("timeline").value=ci,ie("stamp").textContent=cn(Math.round(ci*1e3/60)),xc(Ee,Gn,ci),Sn.draw(gn,Nr===4?0:Nr,1,Ge.stable),Nr===4){let t=Ee.p,n=Ee.track.at(t.d),r=Ee.track.at(t.d+3.5);gn.position.copy(r.p).addScaledVector(r.x,t.x+2.4).addScaledVector(r.y,1.05),gn.lookAt(n.p.clone().addScaledVector(n.x,t.x).addScaledVector(n.y,.78)),gn.fov=gn.aspect<1?83:39,gn.updateProjectionMatrix()}Sn.prepass(Vn,gn),Vn.render(Sn.scene,gn)}var yt=!1,ko=!1,zo={},sc={},Pn=Id(uc("twin"),hi,ir,bi),Lr=i=>String(i+1).padStart(2,"0");function ir(){try{localStorage.setItem("motacorn.profile.v1",JSON.stringify({...ht,bike:En,track:Ls,who:Br})),localStorage.setItem("motacorn.twin.v1",JSON.stringify(Pn.riders)),localStorage.setItem("motacorn.settings.v1",JSON.stringify(Ge))}catch{ie("warn").textContent="Storage unavailable \u2022 This session only",ie("warn").hidden=!1}}var Xd=()=>Br+"-"+En,Or=(i=Br,e=En)=>{let t=ht.looks[i+"-"+e]||{};return{paint:/^#[0-9a-f]{6}$/i.test(t.paint)?t.paint:void 0,suit:/^#[0-9a-f]{6}$/i.test(t.suit)?t.suit:void 0,rim:/^#[0-9a-f]{6}$/i.test(t.rim)?t.rim:void 0,part:Number.isInteger(t.part)&&t.part>=0&&t.part<=ht.won?t.part:0}},Vn,Wo,Sn,Ee,gn,Ir,Fr=!0,No=0,sr=0,Fi=0,lt="home",Ps={},rr,er=!1,Nt=ie("panel"),Fo=0,Pr=0,lc=0,Yo=pc(Ge.quality,Ge.native),qd=0,Dd=0,Ud=0,Nd=0;function kr(){let i=lt==="home"?ie("turn").getBoundingClientRect():{width:innerWidth,height:innerHeight,left:0,top:0},e=Math.max(1,i.width),t=Math.max(1,i.height);qd=e*t*Math.min(1.65,devicePixelRatio)**2,ie("world").style.left=i.left+scrollX+"px",ie("world").style.top=i.top+scrollY+"px";let n=lt==="home"?Math.min(Math.max(devicePixelRatio,1.6),1.65,Math.sqrt(18e5/(e*t))):Yo.scale(e,t,devicePixelRatio);(e!==Dd||t!==Ud||n!==Nd)&&(Vn.setDrawingBufferSize(e,t,n),Dd=e,Ud=t,Nd=n),ie("world").style.width=lt==="home"?e+"px":"100vw",ie("world").style.height=lt==="home"?t+"px":"100dvh",gn.aspect=e/t,Fr=!0}var ut=(i,e)=>'<button data-action="'+i+'">'+e+"</button>";function dn(i,e,t=!0){Nt.innerHTML=(t?'<button class="close" data-action="close" aria-label="Close">\xD7</button>':"")+"<h2>"+i+"</h2>"+e,Nt.open||Nt.showModal(),Nt.scrollTop=0}function Bi(i,e,t,n){return"<label>"+e+'<select id="'+i+'">'+t.map((r,s)=>'<option value="'+s+'" '+(r===n?"selected":"")+">"+r+"</option>").join("")+"</select></label>"}function Yd(){let i=ft.map(e=>e.name);dn("Twin Grid","<p>Two riders on one screen \u2022 Two laps</p>"+Pn.riders.map((e,t)=>"<h3>Rider "+(t+1)+" \u2022 "+(t?"WASD / F tuck / V view":"Arrows / Space tuck / C view")+"</h3>"+Bi("mount"+t,"Bike",i,i[e.bike])+Bi("camera"+t,"Camera",hi,e.view)+'<label>Leathers<input type="color" id="leather'+t+'"></label><label>Left-handed pad<input id="hand'+t+'" type="checkbox" '+(e.left?"checked":"")+'></label><label>Corner assist<input id="assist'+t+'" type="checkbox" '+(e.assist?"checked":"")+"></label>"+(e.last?"<small>Last finish \u2022 "+cn(e.last)+"</small>":"")).join("")+'<p>Each rider uses their saved Fit Kit for the selected bike. Touch controls work on both halves.</p><button class="primary" id="ready">Save grid</button>'),Pn.riders.forEach((e,t)=>{let n=()=>{ie("leather"+t).value=Or(t+1,+ie("mount"+t).value).suit||(t?"#ac351d":"#19242e")};ie("mount"+t).onchange=n,n()}),mn("ready",()=>{Pn.riders.forEach((e,t)=>{e.bike=+ie("mount"+t).value,e.view=hi[ie("camera"+t).value],e.left=ie("hand"+t).checked,e.assist=ie("assist"+t).checked,ht.looks[t+1+"-"+e.bike]={...Or(t+1,e.bike),suit:ie("leather"+t).value}}),Nt.close(),xn()})}function Fd(){let i=lt==="pause",e=[["view","Camera",hi],["quality","Graphics",Vd],["weather","Weather",kd],["time","Light",["Circuit",...hc]],["skill","Rivals",zd]].filter(([t])=>(!yt||!["view","skill"].includes(t))&&(!i||t==="view"||t==="weather"&&Tt<0&&!$t&&!yt));dn("Ride Setup",e.map(([t,n,r])=>Bi("set"+t,n,r,Ge[t])).join("")+'<label>Engine & wind<input type="range" min="0" max="100" id="volume" value="'+Ge.volume+'"></label>'+Object.entries({assist:"Corner assist",guide:"Brake Guide",cruise:"Automatic cruise",stable:"Calm motion",traction:"Traction control",telemetry:"Show FPS, suspension and grip",native:"Lock resolution to viewport",left:"Left-handed controls"}).filter(([t])=>(!i||t!=="native")&&(!yt||["guide","stable","traction","native"].includes(t))).map(([t,n])=>"<label>"+n+'<input type="checkbox" id="set'+t+'" '+(Ge[t]?"checked":"")+"></label>").join("")+(i?"":"<p>Performance targets 60 FPS. Lock resolution for one 3D pixel per viewport pixel. This disables adaptive scaling and can slow the game. High adds local wet reflections and a rear display on equipped bikes in solo Visor view.</p>")+(Tt>=0?"<p>Crown Series sets its own weather, light and rival skill.</p>":i?"<p>Changing weather makes this a practice time.</p>":"")+'<button id="apply" class="primary">Apply</button>'+ut("reset","Restore defaults")),mn("apply",()=>{for(let[t,,n]of e)Ge[t]=n[ie("set"+t).value];for(let t of["assist","guide","cruise","stable","left","traction","telemetry","native"])ie("set"+t)&&(Ge[t]=ie("set"+t).checked);Ge.volume=Number(ie("volume").value),i&&Ge.volume&&!rr&&Kh(),Ge.volume||Xo(),i?(Ee.config.trial&&(Ee.config.assist!==Ge.assist||Ee.config.traction!==Ge.traction||Ee.config.cruise!==Ge.cruise)&&(er=!0),Tt<0&&!$t&&!yt&&Ge.weather!==Ee.config.weather&&(er=!0,Sn.weather(Ge.weather),Ee.config.weather=Ge.weather),Object.assign(Ee.config,{assist:Ge.assist,cruise:!yt&&Ge.cruise,guide:Ge.guide,traction:Ge.traction,stable:Ge.stable}),ie("pad").classList.toggle("flip",Ge.left),bi()):(Nt.close(),xn(!1)),ir()})}function Xh(i,e,t,n,r){return'<button class="route" data-action="'+r+'" style="--photo:url('+Zo("art/motacorn-t"+(i+1)+".webp")+')"><span><small>'+e+"</small><b>"+t+"</b>"+n+"</span><i>\u203A</i></button>"}function xn(i=!0){let e=ft[En],t=en[Tt],n=t?.track??Ls,r=Cr[n];ie("bikeName").textContent=e.name,ie("spec").textContent=Z1(e),ie("bikeTag").textContent=e.id+"   /   "+e.engine+"   /   "+e.kw+" kW",ie("open").classList.toggle("active",!t&&!yt&&!$t),ie("twin").classList.toggle("active",yt),ie("practice").hidden=yt,ie("riderToggle").classList.toggle("active",ko),ie("riderToggle").setAttribute("aria-pressed",String(ko)),ie("series").classList.toggle("active",!!t),ie("course").innerHTML=t?Xh(n,"Level "+Lr(Tt)+" \u2022 "+r.name,t.name,t.goal,"levels"):Xh(n,"Route Atlas  /  "+Lr(n),r.name,r.tag+"  \u2022  "+(r.length/1e3).toFixed(2)+" km","tracks"),ie("meta").innerHTML=t?"<span>"+t.laps+" lap"+(t.laps===1?"":"s")+" \u2022 "+t.weather+" \u2022 "+t.time+" \u2022 "+t.skill+"<br><small>"+t.hint+"</small></span>"+(t.loan!=null?ut("loan","Free loan \u2022 B"+Lr(t.loan)):""):[["Weather",Ge.weather],["Light",hc.includes(Ge.time)?Ge.time:r.time],["Rivals",Ge.skill]].map(([a,o])=>ut("setup","<small>"+a+"</small>"+o)).join(""),ie("launch").textContent=t?"Start Level "+Lr(Tt)+"   \u2192":"Start ride   \u2192",yt&&(ie("meta").innerHTML=ut("grid","<small>Choose riders</small>"+Pn.riders.map(a=>ft[a.bike].name).join(" / "))+ut("setup","<small>Weather</small>"+Ge.weather),ie("launch").textContent="Start Twin Grid   \u2192");let s=t?.weather??Ge.weather;ie("forecast").hidden=yt,ie("forecast").textContent=(s==="Showers"?Hd(s):"Tyres  /  "+s+" conditions")+"  \u2022  "+(tr==="Auto"?"Auto "+Si(s):tr)+"  \u203A",ie("more").classList.toggle("active",!!$t),ie("more").textContent=$t==="endurance"?"Enduro \u25BE":$t?"Trial \u25BE":"More +",ie("practice").textContent=$t==="endurance"?"Pit drill":"Practise",$t==="endurance"?(ie("launch").textContent="Endurance Run  \u2022  6 laps   \u2192",ie("forecast").textContent=(Ho?"Stop after lap "+Ho:"Book service")+" \u2022 "+(tr==="Auto"?Si(s):tr)+" tyres  \u203A"):$t==="trial"&&(ie("launch").textContent="Time Trial  \u2022  1 lap   \u2192"),i&&Wo.set(En,Or(),ko),kr(),ir()}function qh(){let i=Or(),e=ft[En];dn("Fit Kit",Bi("rider","Rider",["One","Two"],Br===1?"One":"Two")+["paint","suit","rim"].map((t,n)=>"<label>"+["Body paint","Leathers","Rims"][n]+'<input type="color" id="'+t+'" value="'+(/^#[0-9a-f]{6}$/i.test(i[t])?i[t]:[e.paint,"#19242e","#34363c"][n])+'"></label>').join("")+Bi("part","Award",["Standard",...en.slice(0,ht.won).map(t=>t.prize)],en[i.part-1]?.prize||"Standard")+'<p>Each rider keeps a separate look for every bike. Awards change appearance only.</p><button class="primary" id="wear">Apply kit</button>'+ut("factory","Reset this bike")),ie("rider").onchange=()=>{Br=Number(ie("rider").value)+1,xn(),qh()},mn("wear",()=>{ht.looks[Xd()]={paint:ie("paint").value,suit:ie("suit").value,rim:ie("rim").value,part:+ie("part").value},Nt.close(),xn()})}function Bd(i=!1){dn(i?"Crown Series":"Bike Bench",(i?en:ft).map((t,n)=>'<button class="pick '+(n===(i?Tt:En)?"on":"")+'" data-action="'+(i?"level":"bike")+n+'" '+(i&&n>ht.won?"disabled":"")+">"+(i?n<ht.won?"\u2713 ":n>ht.won?"Locked \u2022 ":"":"B")+Lr(n)+"   "+t.name+"<span>"+(i?Cr[t.track].name+" \u2022 "+t.goal:t.engine+" \u2022 "+t.mass+" kg \u2022 "+t.kw+" kW \u2022 "+t.trait)+"</span></button>").join(""))}function q1(){dn("Ride Log",(ht.won===32?ut("honours","Champion honours"):"")+"<p>"+ht.won+" of 32 complete \u2022 Saved in this browser</p>"+en.map((i,e)=>"<p>"+(e<ht.won?"\u2713 ":"")+i.name+" \u2014 "+(ht.best["L"+e]?cn(ht.best["L"+e])+"<br><small>"+i.prize+"</small>":"\u2014")+"</p>").join("")+Object.entries(ht.timesV2).filter(([i])=>!i.startsWith("L")).map(([i,e])=>"<p>"+i+" \u2022 "+cn(e)+"</p>").join("")+Object.keys(ht.best).filter(i=>i.startsWith("Open")).map(i=>"<p>"+i+" \u2022 "+cn(ht.best[i])+"</p>").join("")+(lt==="finish"?ut("paddock","Paddock"):""),lt!=="finish")}function Y1(){dn("How to ride","<p>Hold GO or \u2191 to accelerate. Steer with \u2039 \u203A or the left and right arrows. Brake with \u2193. Hold Space to tuck on a straight. Corner assist helps follow the road. Steer around rivals and ease off before a turn.</p><p>For a clean exit, stay on track from the orange chevrons to the turquoise gate. Avoid contact and straighten from the apex at 35 km/h or more. Each gate counts once per lap.</p><p>P pauses, C changes camera and M mutes sound. Open Ride lasts two laps. Practise repeats the first sector without changing records. Use a slipstream on the straight and brake before wet kerbs. Twin Grid uses arrows and Space for Rider 1, WASD and F for Rider 2. C and V switch cameras. Crown Series has 32 rounds. Each first win unlocks a cosmetic award. Tap the tyre strip to choose a compound. Under More, choose Endurance Run for service stops or Time Trial for a clean ghost. After a solo race, watch the replay and switch between five cameras.</p>"+ut("close","Got it"))}function Z1(i){return i.mass+" kg  \u2022  "+Math.round(i.base*1e3)+" mm  \u2022  "+i.rpm.toLocaleString("en-AU")+" rpm"+(i.rearCamera?"  \u2022  Rear camera":"")}function Yh(i=!1){if(Oo){Oo=!1,ie("home").classList.remove("gallery","inspecting"),Ur=1,Ds=.202,Dr=-1.029,Hh?(Hh=!1,lt="pause",ie("play").hidden=!1,ie("home").hidden=!0,kr(),fc(1),bi()):xn();return}if(Oo=!0,Hh=i,lt="home",Nt.close(),ie("home").classList.add("gallery"),ie("home").classList.toggle("inspecting",i),ie("home").hidden=!1,ie("play").hidden=!0,scrollTo(0,0),ie("return").textContent=i?"Back to race":"Paddock",Dr=-1.17,Ur=1.03,Ds=.13,i){let e=Ee.p,t=ft[e.b];ie("bikeTag").textContent="RACE INSPECTION   /   "+t.id,ie("bikeName").textContent=t.name,ie("spec").textContent=Object.entries(e.impact).map(([n,r])=>n+" "+Math.round(r*100)+"%").join("   \u2022   "),Wo.set(e.b,Or(Br,e.b),!1,e.impact),Dr=e.impact.right>e.impact.left?Math.PI/2:-Math.PI/2,Ur=1.28}kr()}function cc(i){if(i==="modes")return V1();if(["endurance","trial"].includes(i))return G1(i);if(i==="strategy")return Ld();if(i==="call")return bi(),Ld(!0);if(i==="film")return H1();if(i==="honours"&&ht.won===32)return Wd();if(i==="finale"||i.startsWith("revisit")){if(ht.won!==32)return;Tt=i==="finale"?31:+i.slice(7),yt=!1,$t="",oc();return}if(i==="inspect")return Yh(!0);if(i==="walk")return Yh();if(i.startsWith("side")){Dr=[0,-Math.PI/2,Math.PI,Math.PI/2,-.89][+i.slice(4)],Ds=.108,Ur=1,Fr=!0;return}if(i==="closer"||i==="wider"){Ur=Dt(Ur+(i==="closer"?.22:-.22),.73,1.95),Fr=!0;return}if(i==="close")return lt==="pause"?bi():Nt.close();if(i==="help")return Y1();if(i==="setup")return Fd();if(i==="reset"){let e=Ge;Ge={...$h},Fd(),Ge=e;return}if(i==="kit")return qh();if(i==="factory"){delete ht.looks[Xd()],xn(),qh();return}if(i==="bikes")return Bd();if(i==="levels")return Bd(!0);if(i==="tracks")return dn("Route Atlas",Cr.map((e,t)=>$t==="endurance"&&t<8?"":Xh(t,e.tag,e.name,(e.length/1e3).toFixed(2)+" km \u2022 "+e.time,"track"+t)).join(""));if(i==="log")return q1();if(i==="rotate"){Dr+=Math.PI/2,Fr=!0;return}if(i==="recover")return kh(Ee),cc("resume");if(i==="resume"){lt="race",Nt.close(),sr=performance.now(),Pr=0,Yo.reset(.3);return}if(i==="paddock")return oc();if(i==="grid")return Yd();if(i==="again")return Rs(sc);if(i==="loan")return Rs({loan:!0});if(i==="practice"&&$t==="endurance")return Rs({drill:!0});if(i==="practice")return Rs({practice:!0,loan:lt!=="home"&&sc.loan});if(i==="retryRace")return Rs({loan:sc.loan});if(i==="nextRound"&&Tt+1<en.length){Tt++,oc();return}if(i.startsWith("level"))Tt=+i.slice(5);else if(i.startsWith("bike"))En=+i.slice(4);else if(i.startsWith("track"))Ls=+i.slice(5);else return;Nt.close(),xn()}function oc(){Nt.close(),Sn&&nc(Sn.scene),Sn=Ee=null,lt="home",ie("play").hidden=!0,ie("home").hidden=!1,xn()}function bi(){["race","pause"].includes(lt)&&(lt="pause",qo(),Xo(),dn("Paused","<p>"+Ee.track.name+" \u2022 "+(yt?Pn.riders.map(i=>ft[i.bike].name).join(" / "):ft[Ee.p.b].name)+'</p><button data-action="resume" class="primary">Resume</button>'+ut("setup","Ride Setup")+(yt?"":ut("inspect","Inspect bike \u2022 "+Math.round(Ee.p.damage*100)+"% wear"))+(!yt&&!Ee.config.practice&&!Ee.config.drill&&Ee.ticks?ut("recover","Recover bike \u2022 +3 s \u2022 Lap invalid"):"")+ut("again","Restart")+ut("paddock","Paddock"),!1))}function Kh(){if(Ge.volume)try{if(rr){rr.ctx.resume();return}let i=new AudioContext,e=i.createGain(),t=i.createBiquadFilter();t.type="lowpass",t.frequency.value=890,t.connect(e),e.gain.value=0,e.connect(i.destination);let n=[1,2,3].map((l,c)=>{let f=i.createOscillator(),d=i.createGain();return d.gain.value=[.37,.17,.12][c],f.type=["sawtooth","triangle","sine"][c],f.connect(d),d.connect(t),f.start(),f}),r=i.createBuffer(1,i.sampleRate,i.sampleRate),s=r.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;let a=i.createBufferSource(),o=i.createGain();a.buffer=r,a.loop=!0,a.connect(o),o.connect(e),a.start(),rr={ctx:i,mix:e,voices:n,wind:o,filter:t}}catch{}}function Xo(){rr&&(rr.mix.gain.value=0)}var Zh=-1,J1=[2,1.48,2,2.5,1.52,1.44,2.05,1.62,1.32,1.16,2.22,1.53];function $1(i){if(!rr||!Ge.volume)return;let{ctx:e,mix:t,voices:n,wind:r,filter:s}=rr,a=e.currentTime,o=i.rpm/120*ft[i.b].cyl*(i.b===7?.84:i.b===8?.89:1);n.forEach((l,c)=>l.frequency.setTargetAtTime(o*(c===0?1:c===1?J1[i.b]:3.02),a,.034)),s.frequency.value=220+i.b*49+o*2+(i.b===10?i.posture*470:0),r.gain.value=.0016*i.v+Ee.sky.rain*.045,t.gain.value=(i.b===11?.86+.14*Math.sin(a*o*1.57):1)*Ge.volume*(i.shift>Ee.ticks?45e-5:Ps.go?.0028:.00165)}async function Rs(i={}){if(sc=i,lt==="load")return;Kh(),qo(),er=!1,lt="load",dn("Preparing the grid","<p>Loading the circuit and motorcycles\u2026</p>",!1),Sn&&(nc(Sn.scene),Sn=null);let e=en[Tt],t=cd(e?.track??Ls),n={...Ge,bike:En,time:hc.includes(Ge.time)?Ge.time:t.time,laps:2,...e,twin:yt,practice:!!i.practice,zone:0,...i.loan&&e?.loan!=null?{bike:e.loan}:{},...yt?{bike:Pn.riders[0].bike,second:Pn.riders[1].bike,kit2:Or(2,Pn.riders[1].bike),assists:Pn.riders.map(r=>r.assist),cruise:!1}:{}};if(n.seed=n.weather==="Showers"?Us:1,n.tyre=tr==="Auto"?Si(n.weather):tr,$t==="endurance"&&Object.assign(n,{endurance:!0,drill:!!i.drill,laps:6,stopLap:i.drill?2:Ho,repair:Wh,nextTyre:ac==="Auto"?Si(n.weather):ac}),$t==="trial"&&!i.practice&&Object.assign(n,{trial:!0,laps:1}),n.rearCamera=ft[n.bike].rearCamera,Ee=ud(t,n),Gn=[],yt||gc(Ee,Gn),n.trial){let r=uc("ghost."+_c(Ee));ou(r,t.length)&&(Ee.ghost=r)}try{Sn=await Rd(Ee,Or(yt?1:Br,n.bike))}catch(r){console.warn(r),oc(),dn("Could not load the circuit","<p>Check your connection and retry.</p>"+ut("again","Retry"));return}Nt.close(),scrollTo(0,0),ie("home").hidden=!0,Vn.shadowMap.enabled=Ge.quality==="High"&&!yt,Vn.shadowMap.type=So,ie("play").classList.toggle("dual",yt),ie("play").hidden=!1,lt="race",Yo=pc(Ge.quality,Ge.native),Fo=Pr=lc=0,Zh=-1,Go=Vo=-1/0,ie("pad").classList.toggle("flip",Ge.left),kr(),Fi=3,sr=performance.now(),No=0,j1(t),jh(Vn,Sn.scene,gn),fc(0),sr=performance.now()}function K1(){qo(),Xo(),lt="finish";let i=Ee.p,e=en[Tt],t=e?Oh(e,i):Ee.config.endurance&&!Vr(i)?"No completed stop in the service window":"",n=e?"L"+Tt:[$t==="endurance"?"Endurance":$t==="trial"?"Trial":"Open",Ee.config.tyre,...Ee.config.weather==="Showers"?["Seed "+Us]:[],Ee.track.name,Ee.config.weather,Ee.config.time,Ee.config.trial?"Solo":Ee.config.skill,...Ee.config.trial?[Ee.config.assist?"Assist":"Manual",Ee.config.traction?"TC":"TC off",Ee.config.cruise?"Cruise":"Throttle"]:[],ft[En].name].join(" \u2022 ");if(yt){let[s,a]=Ee.riders,o=Ee.riders.map((l,c)=>(Pn.riders[c].last=l.ms,"<h3>Rider "+(c+1)+" \u2022 "+ft[l.b].name+"</h3><p>"+cn(l.ms)+" \u2022 "+l.exits+" exits \u2022 "+l.hits+" strikes</p><small>"+l.times.map(cn).join(" / ")+"</small>")).join("");return ir(),dn(s.ms===a.ms?"Dead heat":"Rider "+(s.ms<a.ms?1:2)+" wins",o+"<p>Twin Grid \u2022 Solo times unchanged</p>"+ut("again","Rematch")+ut("paddock","Paddock"),!1)}if(Ee.config.drill)return dn("Service practice","<p>"+i.compound+" tyres \u2022 "+(i.service.visits?i.service.repair?"7 s with repairs":"4 s stop":"Stop missed")+" \u2022 No records</p>"+ut("again","Repeat drill")+ut("paddock","Paddock"),!1);if(Ee.config.trial){let s=er?null:su(Ee,Gn),a=er?"Assists changed \u2022 Unranked trial":s?"Best "+cn(Ee.ghost?.ms??i.ms):"Contact with a barrier or recovery \u2022 Try a clean lap";if(s&&(!Ee.ghost||s.ms<Ee.ghost.ms)){try{localStorage.setItem("motacorn.ghost."+_c(Ee)+".v1",JSON.stringify(s)),a="Personal best \u2022 Ghost saved"}catch{a="Personal best \u2022 Storage unavailable"}ht.timesV2[n]=Math.min(ht.timesV2[n]||1/0,i.ms),ir()}return dn("Time Trial","<p>"+cn(i.ms)+" \u2022 "+a+"</p>"+ut("film","Replay")+ut("again","Chase ghost")+ut("paddock","Paddock"),!1)}if(Ee.config.practice)return dn("Line School \u2022 Practice","<p>"+Ee.track.name+" \u2022 "+cn(i.ms)+"</p><p>"+(i.exits?"Clean exit":"Try easing off before the bend")+" \u2022 No rewards or records</p>"+ut("again","Practise again")+ut("retryRace",e?"Retry level":"Full ride")+ut("paddock","Paddock"),!1);let r=e?hd(ht,Tt,n,i,!er&&!t):!1;!er&&!t&&!i.unranked&&(ht.timesV2[n]=Math.min(ht.timesV2[n]||1/0,i.ms),Tt===31&&(ht.winner=i.b)),ir(),dn(t?"Try again":e?Tt===en.length-1?"Motacorn champion":"Level complete":"Parc Ferm\xE9","<small>"+(e?"Level "+Lr(Tt)+" \u2022 "+e.name+"<br>"+e.goal+"<br>":"")+Ee.track.name+" \u2022 P"+i.place+" / 4</small><p>"+cn(i.ms)+" \u2022 "+i.exits+" clean exits \u2022 "+i.hits+" strikes</p>"+(e?.peak?"<p>Trap \u2022 "+(Math.floor(i.peak*10)/10).toFixed(1)+" km/h</p>":"")+i.times.map((s,a)=>'<p class="'+(i.byLap[a]<e?.each?"amber":"")+'">Lap '+(a+1)+" \u2014 "+cn(s)+" \u2022 "+i.byLap[a]+" exits"+(e?.fast&&s===i.fastest&&s<e.fast?" \u2022 Qualifying lap":"")+(i.invalidLaps[a]?" \u2022 Recovery +3 s":"")+(i.byLap[a]<e?.each?" \u2022 Missed":"")+(Tt===22?" \u2022 \u03A3 "+cn(i.times.slice(0,a+1).reduce((o,l)=>o+l,0)):"")+"</p>").join("")+(t?"<p>"+t+"</p>":er?"<p>Weather changed \u2022 Unranked practice</p>":"<p>Best "+cn(ht.timesV2[n])+"</p>")+(Tt===31&&!t?"<p>"+ft[i.b].name+" \u2022 32 of 32</p>"+ut("honours","Champion honours"):"")+(Ee.config.endurance&&Vr(i)?"<p>Serviced after lap "+i.service.completedLap+" \u2022 "+i.compound+" tyres</p>":"")+ut("film","Watch replay")+(r?"<p>Unlocked "+e.prize+"</p>":"")+(!t&&e&&Tt<en.length-1?ut("nextRound","Next round"):"")+(t?ut("practice","Practise sector"):"")+ut("again","Ride again")+ut("paddock","Paddock"),!1)}var Vo=-1/0,Od=-1,rc,Bo,Jh,Go=-1/0;function fn(i,e){let t=ie(i);t.textContent!==String(e)&&(t.textContent=e)}function j1(i){let e=i.samples.map(c=>c.p.x),t=i.samples.map(c=>c.p.z),n=Math.min(...e),r=Math.min(...t),s=Math.max(...e)-n,a=Math.max(...t)-r,o=Math.min(207/s,133/a);Jh=c=>[120+(c.x-n-s/2)*o,80+(c.z-r-a/2)*o],Vo=Go=-1/0,rc=new Path2D;for(let c=0;c<i.samples.length;c+=4)rc.lineTo(...Jh(i.samples[c].p));rc.closePath(),Bo=document.createElement("canvas"),Bo.width=240,Bo.height=160;let l=Bo.getContext("2d",{willReadFrequently:!0});l.strokeStyle="#cbdfe3",l.lineWidth=6,l.stroke(rc)}function fc(i,e=null){let{track:t,p:n,riders:r,config:s,ticks:a}=Ee,o=en[Tt],l=Math.max(0,hi.indexOf(Ge.view));if(!ie("service").hidden&&!s.endurance&&(ie("service").hidden=!0),yt)return Pn.render(Vn,gn,Ee,Sn,i,Ge.stable,Fi);if(Sn.draw(gn,l,i,Ge.stable),e&&(e.poseEnd=performance.now()),Sn.prepass(Vn,gn),e&&(e.auxEnd=performance.now()),Vn.render(Sn.scene,gn),e&&(e.renderEnd=performance.now(),e.draws=Vn.info.render.calls,e.triangles=Vn.info.render.triangles),!n.done&&lt==="race"&&Fi===0&&a>45&&a>=Vo&&a-Vo<3&&Od===l)return;if(Vo=a,Od=l,fn("rank","P"+n.place+" / 4"),fn("lap","LAP "+Math.min(s.laps,n.lap+1)+"/"+s.laps),fn("clock",cn(n.done?n.ms:Math.round(a*1e3/60)+n.penalty).slice(0,-1)),fn("goal",s.practice?"Line School \u2022 Clean exit":o?o.goal+(o.exits?" \u2022 "+n.exits+"/"+o.exits:o.each?" \u2022 "+n.lapExits+"/"+o.each:""):t.name),s.trial){fn("rank","Trial");let g=Jo(Ee.ghost,a);fn("goal",Ee.ghost?"Best "+cn(Ee.ghost.ms)+(g?" \u2022 "+(Math.round(n.d-g.d)>=0?"+":"")+Math.round(n.d-g.d)+" m":""):"Set a clean lap to save a ghost")}if(s.endurance){let g=n.service;s.drill&&(fn("rank","Solo"),fn("lap","Drill")),ie("service").hidden=!!(s.drill||g.visits||g.phase!=="track"||n.lap>4||n.lap===4&&n.d%t.length>=t.service-42),fn("goal",s.drill?"Service practice":g.visits?"Stop complete \u2022 "+n.compound:n.lap>4||n.lap===4&&n.d%t.length>=t.service-42?"Stop missed \u2022 Unranked":g.lap&&g.lap>=n.lap&&(g.lap>n.lap||n.d%t.length<t.service-42)?g.lap===n.lap?"Entry in "+Math.max(0,Math.round(t.service-42-n.d%t.length))+" m":"Pit after lap "+g.lap:"Book after lap "+Math.max(2,n.lap+(n.d%t.length>=t.service-42?1:0))+"\u20134")}fn("view",hi[l]),s.practice&&(fn("rank","Solo"),fn("lap","Sector 1"));let c=o?.peak?"Trap "+(Math.floor(n.peak*10)/10).toFixed(1):o?.fast?"Best "+(isFinite(n.fastest)?cn(n.fastest):"\u2014"):Ee.sky.phase;fn("context",(n.invalid?"Recovered +3 s":c)+"  /  Lap exits "+n.lapExits+"  /  "+n.hits+" hits");let f=n.d-n.lap*t.length,d=n.kerb&&n.water>.35?"Wet paint":Tt===8&&f>48&&f<112?"Brake early":o?.peak&&f>t.trap[0]-42&&f<t.trap[1]?"Speed trap":n.splitUntil>a&&[12,14,22].includes(Tt)?"Split "+cn(n.split):n.draft>.78?"Slipstream":"",u=Fi>0?"\u{1F534}  ".repeat(Math.ceil(Fi)).trim():a<45?"GO":n.rail?"Barrier":n.contact?"Contact":n.flash>a?"Clean exit +1":d&&d!=="Slipstream"?d:n.warn&&Ge.guide?"BRAKE":d;if(ie("fade").style.opacity=n.fade?String(Math.min(.98,(34-n.fade)/14)):0,n.fade?u="Recovering":n.recoveryTime>a?u="Checkpoint  \u2022  +3 s":n.warning>a&&!n.rail&&(u=s.traction?"Grip \u2022 TC":"Rear slip"),s.endurance&&n.service.phase!=="track"){let g=n.service;u=g.phase==="box"?"Service \u2022 "+(g.remaining/60).toFixed(1)+" s":g.waiting?"Hold \u2022 Traffic":g.phase==="entry"?"Limiter \u2022 60 km/h":"Merge"}if(fn("signal",u),fn("damage","Wear "+Math.round(n.damage*100)+"%  \u2022  "+n.compound+" "+Math.round(n.tyreTemp)+"\xB0  \u2022  Brake "+Math.round(n.brakeTemp)+"\xB0"),ie("damage").style.setProperty("--wear",Math.round(n.damage*100)+"%"),ie("data").hidden===Ge.telemetry&&(ie("data").hidden=!Ge.telemetry),Ge.telemetry&&fn("data",(lc?lc+" FPS  \u2022  ":"")+"Lean "+Math.round(n.lean*180/Math.PI)+"\xB0  \u2022  Slip "+Math.round(n.slip*100)+`%
Fork `+Math.round(n.fork*1e3)+" mm  \u2022  Rear "+Math.round(n.shock*1e3)+" mm"),fn("speed",Math.round(n.v*3.6)),fn("gear","G"+n.gear),ie("rev").style.transform="scaleX("+Math.min(1,n.rpm/ft[n.b].rpm)+")",ie("visor").hidden===(l===3)&&(ie("visor").hidden=l!==3),l===3){let g=ft[n.b],x=ie("cluster");if(x.className!=="cluster"+n.b&&(x.className="cluster"+n.b,x.style.setProperty("--trim",g.accent)),ie("cluster").textContent=g.id+"   /   "+n.gear+"   \u2022   "+Math.round(n.rpm/100)*100+" RPM",ie("beads").hidden=Ee.sky.rain<.06||n.water<.025,!ie("beads").hidden)for(let m=0,p=ie("beads").children;m<p.length;m++){let b=p[m],S=Ge.stable?0:n.roll*(4e-4+9e-5*(m%7))%1;b.style.transform="translate("+(m%2?1:-1)*S*41+"px,"+-S*89+"px)",b.style.opacity=String((1-S)*(Ge.stable?.66:1-Math.min(.54,n.v*.009)))}}if(a>=Go&&a-Go<5)return;Go=a;let h=ie("map").getContext("2d",{willReadFrequently:!0});h.clearRect(0,0,240,160),h.drawImage(Bo,0,0);for(let g of[...r].reverse())h.fillStyle=g.i?"#fa894d":"#40ffce",h.beginPath(),h.arc(...Jh(t.sample(g.d).p),g.i?5:9,0,Math.PI*2),h.fill()}function Zd(i){if(requestAnimationFrame(Zd),lt==="film")return X1(i);if(lt==="home"&&Fr&&(Wo.view(gn,Dr,Ur,Ds),Vn.render(Wo.s,gn),Fr=!1),lt!=="race")return;let e=window.__motacornTiming;e&&(e.begin=performance.now()),Pr?++Fo&&i-Pr>=1e3&&(lc=Math.round(Fo*1e3/(i-Pr)),Fo=0,Pr=i):(Pr=i,Fo=0);let t=Dt((i-sr)*.001,0,.25);if(sr=i,Yo.sample(t,qd,Fi>0)&&kr(),Fi>0)Fi=Math.max(0,Fi-t);else{for(No+=t;No>=ln&&!jl(Ee);)fd(Ee,Ps,zo),!yt&&!Ee.config.practice&&gc(Ee,Gn),No-=ln;Ee.ticks!==Zh&&(Zh=Ee.ticks,$1(Ee.p))}e&&(e.simEnd=performance.now()),fc(Math.min(1,No/ln),e),e&&(e.end=performance.now(),e.tick=Ee.ticks,e.distance=Ee.p.d),jl(Ee)&&K1()}function qo(){Ps={},zo={},document.querySelectorAll(".held").forEach(i=>i.classList.remove("held")),Ir=null}function Q1(){let i=ie("world").getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance",stencil:!1});if(ie("world").addEventListener("webglcontextlost",r=>{r.preventDefault(),qo(),Xo(),lt="lost",Nt.close(),ie("play").hidden=!0,ie("home").hidden=!0,ie("world").hidden=!0,ie("fallback").hidden=!1,ie("loading").textContent="3D graphics interrupted. Reload to return to the paddock."}),!i){ie("loading").textContent="3D graphics unavailable. Open Motacorn in a browser with WebGL 2 enabled.";return}Vn=new Zl({canvas:ie("world"),context:i,alpha:!0,antialias:!1}),gn=new sn(40,1,.035,850),Wo=Cd();for(let r=0;r<67;r++){let s=document.createElement("i"),a=r*37.7%100,o=r*23.84%99;s.style.cssText="left:"+a+"%;top:"+o+"%;width:"+(3+r%8)+"px;height:"+(4+r%9)+"px",ie("beads").append(s)}ie("fallback").hidden=!0,ie("home").hidden=!1,document.addEventListener("click",r=>{let s=r.target.closest("[data-action]");s&&cc(s.dataset.action)}),Nt.oncancel=r=>{r.preventDefault(),lt==="home"?Nt.close():lt==="pause"&&bi()},mn("prev",()=>{En=(En+ft.length-1)%ft.length,xn()}),mn("next",()=>{En=(En+1)%ft.length,xn()}),mn("riderToggle",()=>{ko=!ko,xn()}),W1(),mn("twin",()=>{$t="",Tt=-1,yt=!0,xn(!1),Yd()}),mn("open",()=>{$t="",yt=!1,Tt=-1,xn(!1)}),mn("series",()=>{$t="",yt=!1,Tt=Math.min(ht.won,en.length-1),xn(!1),ht.won===en.length&&Wd()}),mn("launch",()=>Rs()),mn("pause",bi);let e=()=>{Ge.view=hi[(hi.indexOf(Ge.view)+1)%4],ir()};mn("view",e),ie("turn").onpointerdown=r=>{Gh=r.clientY,Ir=r.clientX,r.target.setPointerCapture(r.pointerId)},ie("turn").onpointermove=r=>{Ir!=null&&(Oo&&(Ds=Dt(Ds+(r.clientY-Gh)*.002,-.08,.68),Gh=r.clientY),Dr+=(r.clientX-Ir)*.013,Ir=r.clientX,Fr=!0)},ie("turn").onlostpointercapture=()=>Ir=null;for(let r of document.querySelectorAll("[data-key],[data-drive]")){let s=r.dataset.key||r.dataset.drive,a=()=>r.closest("[data-player]")?.dataset.player==="1"?zo:Ps;r.onpointerdown=o=>{o.preventDefault(),r.setPointerCapture(o.pointerId),a()[s]=!0,r.classList.add("held")},r.onlostpointercapture=r.onpointercancel=r.onpointerup=()=>{a()[s]=!1,r.classList.remove("held")},r.oncontextmenu=o=>o.preventDefault()}let t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"go",ArrowDown:"brake",Space:"tuck"},n={KeyA:"left",KeyD:"right",KeyW:"go",KeyS:"brake",KeyF:"tuck"};window.onkeydown=r=>{if(lt==="film"&&r.code==="Escape")return ie("exitFilm").click();if(Oo&&r.code==="Escape"&&!Nt.open)return Yh();if(r.code==="KeyP"&&!r.repeat&&["pause","race"].includes(lt)){lt==="pause"?cc("resume"):bi();return}lt==="race"&&(t[r.code]&&(Ps[t[r.code]]=!0,r.preventDefault()),yt&&n[r.code]&&(zo[n[r.code]]=!0,r.preventDefault()),r.code==="KeyC"&&!r.repeat&&(yt?Pn.cycle(0):e()),yt&&r.code==="KeyV"&&!r.repeat&&Pn.cycle(1),r.code==="KeyM"&&!r.repeat&&(Ge.volume=Ge.volume?0:35,Ge.volume?lt==="race"&&Kh():Xo(),ir()))},window.onkeyup=r=>{n[r.code]&&(zo[n[r.code]]=!1),t[r.code]&&(Ps[t[r.code]]=!1)},window.onblur=()=>{qo(),lt==="race"&&bi()},document.onvisibilitychange=()=>{document.hidden&&lt==="race"&&bi(),document.hidden&&lt==="film"&&nr&&ie("run").click()},window.onresize=()=>{Yo.reset(.5),kr(),lt==="pause"&&fc(1)},new ResizeObserver(()=>{lt==="home"&&kr()}).observe(ie("turn")),xn(),requestAnimationFrame(Zd)}Q1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
