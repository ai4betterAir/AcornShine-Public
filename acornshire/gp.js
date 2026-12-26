(()=>{var vl=["cards","runs"];function Go(i,t){return new Promise((e,n)=>{let s=indexedDB.open("shire.gp.replays",1);s.onupgradeneeded=()=>vl.forEach(r=>s.result.createObjectStore(r)),s.onerror=()=>n(s.error),s.onsuccess=()=>{let r=s.result,o=r.transaction(vl,i),a=t(...vl.map(l=>o.objectStore(l)));o.oncomplete=()=>{r.close(),e(a.result)},o.onabort=()=>{r.close(),n(o.error)}}})}async function _u(i,t){let e=new Blob([JSON.stringify(t)],{type:"application/json"}),n=typeof CompressionStream=="function"&&typeof DecompressionStream=="function",s=n?await new Response(e.stream().pipeThrough(new CompressionStream("gzip"))).blob():e;return Go("readwrite",(r,o)=>(r.put({...i,bytes:s.size},i.id),o.put({data:s,zipped:n},i.id)))}async function Mu(i){let{data:t,zipped:e}=await Go("readonly",(s,r)=>r.get(i)),n=e?t.stream().pipeThrough(new DecompressionStream("gzip")):t.stream();return new Response(n).json()}function bu(i){return Go("readwrite",(t,e)=>(t.delete(i),e.delete(i)))}var Su=()=>Go("readonly",i=>i.getAll()),wu="shire.gp.career.1";function Tu(){let i={starts:0,wins:0,podiums:0,metres:0,stops:0,drift:0,speed:0};try{let t=JSON.parse(localStorage.getItem(wu));for(let e in i)Number.isFinite(t?.[e])&&t[e]>=0&&(i[e]=t[e])}catch{}return i}function Op(i,t,e){return{starts:i.starts+1,wins:i.wins+ +(e===1),podiums:i.podiums+ +(e<=3),metres:i.metres+t.d,stops:i.stops+(t.pit?.stops||0),drift:Math.max(i.drift,t.gear.best),speed:Math.max(i.speed,t.peak)}}function Eu(i,t){try{localStorage.setItem(wu,JSON.stringify(Op(Tu(),i,t)))}catch{}}function Au(i,t){let e=Tu(),n=i.endurance.reduce((a,l)=>a+l,0),s=[["Finishes",e.starts],["Wins",e.wins],["Podiums",e.podiums],["Distance",(e.metres/1e3).toFixed(1)+" km"],["Best drift",Math.floor(e.drift)+" m"],["Pit stops",e.stops]],r=[["First win",e.wins>0],["100 km",e.metres>=1e5],["Cup winner",i.completed>=32],["Endurance",t]],o='<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M10 4h20v7q0 11-8 14v6l7 2v3H11v-3l7-2v-6q-8-3-8-14Z"/><path fill="none" stroke="currentColor" stroke-width="3" d="M11 8H4q0 11 11 11M29 8h7q0 11-11 11"/><path fill="#192f48" d="m20 8 1.65 3.3 3.6.55-2.62 2.54.62 3.61L20 16.3 16.75 18l.62-3.61-2.62-2.54 3.6-.55Z"/></svg>';return'<div class="scoreLine">Cup '+i.completed+"/32 &nbsp; \xB7 &nbsp; Endurance "+n+'/40</div><div class="cups">'+r.map(([a,l])=>'<div class="'+(l?"earned":"locked")+'" aria-label="'+a+(l?" earned":" locked")+'">'+o+a+"</div>").join("")+'</div><div class="career">'+s.map(([a,l])=>"<div><b>"+l+"</b>"+a+"</div>").join("")+'</div><small>Solo totals since this update \xB7 saved on this browser</small><h3>Saved replays</h3><div id="savedFilms">Loading\u2026</div>'}function Cu(i){if(!i.startsWith("data:image/webp;"))throw Error("WebP encoding unavailable");let t=Uint8Array.from(atob(i.split(",")[1]),n=>n.charCodeAt(0)),e=new DataView(t.buffer);for(let n=12;n+8<=t.length;){let s=e.getUint32(n+4,!0);if(e.getUint32(n)===1448097824&&s>=10&&n+8+s<=t.length)return t.subarray(n+8,n+8+s);n+=8+s+s%2}throw Error("Expected a lossy WebP frame")}function yl(i){let t=[i&255];for(;i=Math.floor(i/256);)t.unshift(i&255);return Uint8Array.from(t)}function _n(i,...t){let e=new Blob(t),n=e.size,s=1;for(;n>=2**(7*s)-1;)s++;return new Blob([yl(i),yl(n+2**(7*s)),e])}var yn=(i,t)=>_n(i,yl(t));function Ru(i,t,e,n){if(!i.length||n*i.length>32e3)throw Error("Invalid clip length");let s=new ArrayBuffer(8);new DataView(s).setFloat64(0,n*i.length);let r=_n(440786851,yn(17030,1),yn(17143,1),yn(17138,4),yn(17139,8),_n(17026,"webm"),yn(17031,2),yn(17029,2)),o=_n(357149030,yn(2807729,1e6),_n(19840,"Coastline GP"),_n(22337,"Coastline GP"),_n(17545,s)),a=_n(374648427,_n(174,yn(215,1),yn(29637,1),yn(131,1),_n(134,"V_VP8"),yn(2352003,n*1e6),_n(224,yn(176,t),yn(186,e)))),l=i.map((u,d)=>{let p=d*n;return _n(163,new Uint8Array([129,p>>8,p&255,128]),u)}),c=_n(524531317,yn(231,0),...l);return new Blob([r,_n(408125543,o,a,c)],{type:"video/webm"})}function Iu(i,t,e,n,s,r){let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1,willReadFrequently:!0}),l=!1,c,u=[],d=0,p=50,f=!!a&&o.toDataURL("image/webp",.84).startsWith("data:image/webp;");t.disabled=!f,t.textContent=f?"Video":"No video",t.title=f?"Export up to 30 seconds. Stop to download.":"Video needs a browser with WebP canvas export";function g(){if(l){clearTimeout(c),l=!1,t.textContent="Video";try{if(u.length<2){e("Play a longer clip to save video");return}let m=Ru(u,o.width,o.height,p),h=document.createElement("a");h.href=URL.createObjectURL(m),h.download="Coastline-GP-"+Date.now()+".webm",h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),6e4),e("Video ready \xB7 "+(u.length*p/1e3).toFixed(1)+" s")}finally{u=[],r()}}}function x(){if(!l)return;let m=performance.now();try{let h=n(u.length?p/1e3:0),{width:_,height:M}=o,y=Math.min(_/i.width,M/i.height),v=i.width*y,b=i.height*y;a.fillStyle="#081320",a.fillRect(0,0,_,M),a.drawImage(i,(_-v)/2,(M-b)/2,v,b);let w=Cu(o.toDataURL("image/webp",.84));if(u.push(w),d+=w.length,t.textContent="\u25A0 Stop \xB7 "+(u.length*p/1e3).toFixed(1)+" s",h||u.length*p>=3e4||d>56e6)return g();c=setTimeout(x,Math.max(0,p-(performance.now()-m)))}catch{l=!1,u=[],r(),t.textContent="Video",e("Video unavailable in this browser")}}return t.onclick=()=>{if(l)return g();s();let m=Math.min(1,1024/Math.max(i.width,i.height));o.width=Math.max(2,2*Math.round(i.width*m/2)),o.height=Math.max(2,2*Math.round(i.height*m/2)),d=0,l=!0,e("Exporting \xB7 Stop to download"),x()},{stop:g,get active(){return l}}}function _l(i=3600,t=[]){let e=t,n=.08;function s(o,a,l,c,u=!1){let d=e[e.length-1];d&&o-d.t<n&&!u||(d?.t===o&&e.pop(),e.length>=i&&(e=e.filter((p,f)=>!(f%2)),n*=2),e.push({t:o,weather:l,time:c,players:a.map(({splits:p,lapBoosts:f,kit:g,...x})=>({...x,gear:{...x.gear,strikes:[...x.gear.strikes],panels:[...x.gear.panels]},tyres:{...x.tyres},suspension:{...x.suspension,stroke:[...x.suspension.stroke],velocity:void 0,road:[...x.suspension.road]},pit:x.pit&&{...x.pit}}))}))}function r(o){let a=0,l=e.length-1;for(;l-a>1;){let g=l+a>>1;e[g].t<=o?a=g:l=g}let c=e[a],u=e[l];if(o<=c.t)return c;if(o>=u.t)return u;let d=(o-c.t)/(u.t-c.t),p=(g,x)=>g+d*(x-g),f=c.players.map((g,x)=>{let m=u.players[x],h={...g,suspension:{...g.suspension},gear:{...g.gear}};for(let _ of["x","d","v","dx","turn","throttle","slip"])h[_]=p(g[_],m[_]);for(let _ of["roll","pitch","heave","yaw"])h.suspension[_]=p(g.suspension[_],m.suspension[_]);h.suspension.road=g.suspension.road.map((_,M)=>p(_,m.suspension.road[M]));for(let _ of["yaw","rearSlipDistance"])h.gear[_]=p(g.gear[_],m.gear[_]);return h});return{...c,t:o,players:f}}return{capture:s,read:r,get frames(){return e},get duration(){return e[e.length-1]?.t||0},get size(){return e.length}}}function Pu(i,t,e,n,s,r,o){let a=W=>document.getElementById(W),l=i.duration,c=Math.max(0,l-8),u=["Cinema","Chase","Front","High"],d=0,p=c,f=0,g=.5,x=!1,m=!1,h,_,M=a("scrub"),y=a("playFilm"),v=a("filmCam"),b=a("filmSpeed");a("replay").hidden=!1,M.max=l;let w=a("orbit"),E=a("elevation"),S=a("distance"),T,I=W=>{clearTimeout(T),a("filmMessage").textContent=W,T=setTimeout(()=>a("filmMessage").textContent="",3200)},C=a("keepFilm");C.disabled=!r,C.textContent=r?"Save replay":"Saved",C.onclick=async()=>{C.disabled=!0,C.textContent="Saving\u2026";let W=C.onclick;try{await r(),C.onclick===W&&(C.textContent="Saved",I("Saved in My races"))}catch{C.onclick===W&&(C.disabled=!1,C.textContent="Retry save",I("Check free space and browser storage"))}},a("results").textContent=o?"My races":"Results";let F=Iu(a("road"),a("video"),I,W=>(p=Math.min(l,p+g*W),R(),p>=l),()=>{L(!1),p>=l-.25&&(p=0),a("filmTools").inert=!0,a("filmDriver").disabled=!0},()=>{a("filmTools").inert=!1,a("filmDriver").disabled=!1});function R(){let W=n?Math.max(0,Math.min(1,(p-c)/8)):0,st=m?[+w.value,+E.value,+S.value]:[[.46+2.15*W*W*(3-2*W),1.67+.87*Math.cos(W*Math.PI),6.32],[.04,2.49,7.34],[2.83,1.31,6.72],[.31,5.27,5.35]][f],[dt,Et,Lt]=st,qt=i.read(p);return t(qt,{yaw:dt,y:Et,range:Lt,time:p,focus:d}),a("filmDriver").textContent="Car "+(d+1)+" / "+qt.players.length,M.value=p,a("filmTime").textContent=s(p)+" / "+s(l),a("filmSpeedo").textContent=Math.round(qt.players[d].v*3.6)+" km/h",b.textContent=g+"\xD7",v.textContent=u[f],st}function L(W){W||F.stop(),cancelAnimationFrame(h),x=W,_=performance.now(),y.textContent=W?"Pause":"Play",W&&(h=requestAnimationFrame(D))}function D(W){p=Math.min(l,p+g*Math.max(0,W-_)/1e3),_=W,R(),p>=l?L(!1):h=requestAnimationFrame(D)}function B(W){if(W){L(!1);let st=R();w.value=st[0],E.value=st[1],S.value=st[2]}m=W,a("clipTools").hidden=W,a("photoTools").hidden=!W,a("filmTools").hidden=W,a("filmLabel").textContent=W?"PHOTO MODE":"RACE REPLAY",R()}function N(){if(F.active){L(!1);return}clearTimeout(T),a("filmMessage").textContent="",L(!1),a("replay").hidden=!0,removeEventListener("keydown",Z);for(let W of a("replay").querySelectorAll("input,button"))W.onclick=W.oninput=null;e()}function Z(W){W.code==="Escape"&&(W.preventDefault(),m?B(!1):N())}addEventListener("keydown",Z),a("results").onclick=N,a("filmDriver").onclick=()=>{d=(d+1)%i.read(0).players.length,R()},y.onclick=()=>{p>=l&&(p=0),L(!x)},M.oninput=()=>{L(!1),p=+M.value,R()},b.onclick=()=>{g=g===2?.25:g*2,R()},v.onclick=()=>{f=(f+1)%u.length,R()},a("whole").onclick=()=>{p=0,g=1,f=1,R(),L(!0)},a("finale").onclick=()=>{p=c,g=.5,f=0,R(),L(!0)},a("photo").onclick=()=>B(!0),a("backFilm").onclick=()=>B(!1);for(let W of[w,E,S])W.oninput=R;return a("saveShot").onclick=()=>{R(),a("road").toBlob(W=>{if(!W)return;let st=document.createElement("a");st.download="Coastline-GP-"+Math.round(p*1e3)+".png",st.href=URL.createObjectURL(W),st.click(),setTimeout(()=>URL.revokeObjectURL(st.href),3e4)},"image/png")},B(!1),L(n),R}var Ho=[{track:0,title:"Beacon relay",laps:4,place:3,weather:"Clear",front:"Rain",time:"Day",finish:"Sunset"},{track:9,title:"Autumn ascent",laps:4,place:3,weather:"Mist",front:"Clear",time:"Day",finish:"Sunset"},{track:10,title:"Redgum marathon",laps:5,place:2,weather:"Clear",front:"Dust",time:"Sunset",finish:"Night"},{track:11,title:"Harbour six",laps:6,place:1,weather:"Clear",front:"Rain",time:"Sunset",finish:"Night"}].map((i,t)=>({...i,id:-2-t,goal:(i.place===1?"Win":i.place===2?"Top two":"Podium")+" \xB7 1 pit stop"})),Er=i=>Ho[-2-i],Du=i=>[0,10,7,5,3][i]||0;function Lu(i,t,e,n){if(!Er(t)||!n.done||!n.pit?.stops)return!1;let s=-t-2;return i[s]=Math.max(i[s],Du(e)),e<=Er(t).place}function Wo(i){return Ho.every((t,e)=>i[e]>=Du(t.place))}var ss=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Xo(i,t,e){let n=i.front==="Rain",s=ss((t-14)/14)*(1-ss((t-i.laps*21)/22)),r={},o=e[i.weather],a=e[i.front];for(let c in o)r[c]=o[c]+(a[c]-o[c])*s;r.rain=n?s:0,r.dust=i.front==="Dust"?s:0;let l=ss(t/(i.laps*29));return{mix:s,road:r,sun:l,rain:r.rain,weather:s>.5?i.front:i.weather,time:l>.63?i.finish:i.time,event:i}}function Ml(){return{stops:0,phase:"road",remaining:0,target:0,wear:0,tyre:"Road",choice:"Auto",exit:0}}function bl(i,t,e,n=0){let s=i.pit;if(!s||s.phase!=="road"||i.done)return!1;let r=t*(Math.floor((i.d+165+n*8)/t)+1);return r>=e?!1:(s.target=r-29-n*8,s.line=r,s.slot=n,s.phase="booked",!0)}function Uu(i,t,e){let n=i.pit;if(!n||i.done)return!1;if(n.exit=Math.max(0,n.exit-e),n.phase==="road"||n.phase==="booked"){if(n.wear=Math.min(1,n.wear+i.v*e*(1+.9*i.slip+(i.brake?.45:0))/12500),n.phase==="road"||n.target-i.d>126)return!1;n.phase="in",n.v=i.v,n.x=i.x,n.distance=n.target-i.d,n.line=n.target+29+n.slot*8,n.entry=i.d,n.approach=Math.min(66,n.distance-28),n.duration=2*n.approach/(Math.max(14,i.v)+14),n.clock=0,i.accel=0,i.boost=i.hit=i.turn=i.dx=i.slip=i.contact=0,i.gear.yaw=i.gear.rate=i.gear.pressure=i.gear.chain=0,i.gear.sliding=!1}if(n.phase==="in"){if(n.clock+=e,i.throttle=0,i.brake=!0,n.clock<n.duration){let a=n.clock/n.duration;return i.v=Math.max(n.v,14)*(1-a)+14*a,i.d=n.entry+n.clock*(Math.max(n.v,14)+i.v)*.5,i.x=n.x+(4.64-n.x)*ss((i.d-n.entry)/n.approach),!0}i.x=4.64;let s=(n.distance-n.approach-14)/14,r=n.clock-n.duration,o=Math.min(2,Math.max(0,r-s));return i.v=14-7*o,i.d=n.entry+n.approach+14*Math.min(s,r)+o*(14-3.5*o),o>=2&&(i.d=n.target,n.phase="service",n.remaining=5,n.fit=n.choice==="Auto"?t.rain>.35||t.grip<=.75?"Wet":"Road":n.choice),!0}return n.phase==="out"?(i.v=Math.min(14,i.v+8*e),i.d+=i.v*e,i.x=4.64-2.82*ss((i.d-n.line+17)/13),i.throttle=.5,i.d>=n.line-4&&(n.phase="road",n.exit=2),!0):(n.remaining=Math.max(0,n.remaining-e),n.remaining||(n.phase="out",n.exit=2,n.stops++,n.wear=0,n.tyre=n.fit,i.gear.damage=0,i.gear.panels.fill(0),i.gear.strikes.fill(0),i.gear.shock=0,i.tyres.temperature=55,i.tyres.rotor=75,i.tyres.fade=0,i.tyres.ratio=1,i.brake=!1,i.accel=0),!0)}function Nu(i,t){let e=i.pit;if(!e)return 1;let n=t.rain??(t.grip<=.75?1:0);return(1-.165*e.wear**1.6)*(e.tyre==="Wet"?.93+.185*n:1-.038*n)}function Fu(i,t){let e=t-i.d%t;if(e>112||e<7||i.d<0)return;let n=5.8-4.57*ss((112-e)/26)*ss((e-7)/10);i.x>n&&(i.x=n,i.dx=Math.min(0,i.dx))}var Sl=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};function Bu(i,t){let e=.51*Math.sin(.168*t+Math.sin(i*.83))+.32*Math.cos(i*2.18-t*.24)+.17*Math.sin(i*4.7+t*.42)+.21*Sl((Math.abs(i)-3.5)/1.9);return Sl((e-.23)/.66)}function Ou(i,t,e=1/0){let n=t.rain??(t.grip<.75?1:0);if(!n||i.v<26)return 0;let s=e===1/0?i.d:(i.d%e+e)%e;return .5*(Bu(i.x-.81,s)+Bu(i.x+.81,s))*n*Sl((i.v-26)/29)*(i.pit?.tyre==="Wet"?.36:1)}var kp=new Set([2,5,8,11]),zp=new Set([1,4,7,10]);function ku(){return{temperature:46,plane:0,rotor:40,grip:1,fade:0,water:0,downforce:0,ratio:1,shift:0}}var Ar=(i,t,e)=>Math.max(t,Math.min(e,i));function zu(i,t,e,n,s,r){let o=i.tyres,a=kp.has(i.car),l=zp.has(i.car),c=t.rain!=null?t.rain>.4:t.grip<.75,u=t.dust!=null?t.dust>.55:t.grip>.8&&t.grip<.85,d=i.v,p=d*d,f=Math.min(1.4,Math.abs(e*p+1.5*i.dx)/25),g=i.brake?Math.min(1,d/15):0,x=(g*.84+f*.78+Math.min(1,i.slip)*2.2+.29*i.throttle)*Math.min(1,d/19),m=c?15:u?31:21,h=(.013+26e-5*d)*(c?1.8:1);o.temperature=Ar(o.temperature+n*(x*2.37-(o.temperature-m)*h),m,127),o.rotor=Ar(o.rotor+n*(g*d*3.2-(o.rotor-m)*(.059+d*.002)*(c?1.37:1)),m,821),o.fade=Ar((o.rotor-(a?520:382))/790,0,.24);let _=a?74:l?54:64,M=Ar(Math.abs(o.temperature-_)-13,0,69)*.0019;o.downforce=p*(a?3e-5:l?6e-6:16e-6),o.water=c?Ar((d-23)/42,0,1)*(Math.abs(i.x)>5.12?.138:.043)*(l?.65:1):0,o.grip=1-M-o.water+o.downforce+(u&&l?.042:0);let y=Ou(i,t,r);o.plane+=(y-o.plane)*(1-Math.exp(-n*(y>o.plane?12:4.2))),o.grip*=Nu(i,t)*(1-o.plane*.34);let v=[.205,.352,.51,.68,.843,1.12].findIndex(w=>d<=s*w),b=v<0?6:v+1;o.shift=Math.max(0,o.shift-n),b>o.ratio&&i.throttle>.4&&(o.shift=a?.046:.092),o.ratio=b}var _i=(i,t,e)=>Math.min(e,Math.max(t,i));function Vu(){return{yaw:0,rate:0,pressure:0,sliding:!1,chain:0,best:0,damage:0,shock:0,zone:0,panels:[0,0,0,0],strikes:[0,0,0,0],heat:0,rearSlipDistance:0}}function Gu(i,t,e,n,s,r){let o=i.gear;o.shock=Math.max(0,o.shock-s*2.2);let a=_i((i.v-9)/14,0,1),l=t.drift&&!i.brake&&!i.hit?a:0;o.pressure+=(l-o.pressure)*(1-Math.exp(-s*(l?11:5.8*n))),o.pressure<.001&&(o.pressure=0);let c=_i(i.turn+e*i.v*i.v*.023,-1,1),u=c*o.yaw<0,d=u?0:_i(c*o.pressure*(.44+.13/n)*2.78/r,-.62,.62),p=6.7*n+(u?5:0);return o.rate+=((d-o.yaw)*p*p-1.64*p*o.rate)*s,o.yaw=_i(o.yaw+o.rate*s,-.64,.64),Math.abs(o.rate)+Math.abs(o.yaw)<1e-4&&!o.pressure&&(o.yaw=o.rate=0),o.sliding=Math.abs(o.yaw)>.115&&i.v>11&&!i.hit&&!i.contact,o.sliding?(o.chain+=i.v*s,o.best=Math.max(o.best,o.chain)):o.chain=0,o.heat+=s*((i.brake?1.15:0)+o.pressure*.68-o.heat*.63),o.heat=_i(o.heat,0,1),o.rearSlipDistance+=i.v*s*o.pressure*(t.gas?-.48:.84),Math.max(o.pressure*.73,Math.abs(o.yaw)*1.48)}function qo(i,t,e,n){if(!i.gear||e<=1.5||i.done)return;let s=i.gear,r=_i((e-1.5)*.052,.05,.68);s.shock=Math.min(1,r*1.8),s.zone=t;let o=Number.isFinite(n)?_i(n,t<2?-.83:-1.16,t<2?.83:1.16):t<2?_i(i.dx*.095+Math.sin(i.d*.47)*.31,-.83,.83):_i(i.dx*.073+Math.cos(i.d*.23)*.65,-1.16,1.16);s.strikes[t]+=(o-s.strikes[t])*r/(s.panels[t]+r),s.panels[t]+=r*(1-s.panels[t]),s.damage=Math.min(1,s.panels.reduce((a,l)=>a+l,0)*.7),s.rate*=.35,s.yaw*=.68,s.chain=0,s.sliding=!1}var Cr=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88],[2.79,.97,13.6,1485,4.78],[2.64,.96,11.4,1700,4.38],[2.94,1.03,18.6,1025,4.99]],An=(i,t,e)=>Math.min(e,Math.max(t,i));function Hu(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],yaw:0,yawRate:0}}function Wu(i,t,e,n=0){let[s,r,o]=Cr[i.car],a=i.suspension,l=i.v,c=An(i.accel,-22,21),u=An(t*l*l+1.3*i.dx,-32,32),d=13/o,p=An(n*l*l,-6,6),f=0,g=0,x=0,m=0;for(let h=0;h<4;h++){let _=h%2?1:-1,M=h<2?-1:1,y=i.d-M*s/2,v=An((Math.abs(i.x+_*r)-6.17)*5,0,1),b=.003*Math.sin(y*1.14+_)+v*(.058+.025*Math.cos(Math.PI*y));a.road[h]=b;let E=b+d*(_*u*.00155-M*c*.0022-p*.004)-a.stroke[h],S=a.velocity[h],T=Math.max(0,Math.abs(a.stroke[h])-.077),I=S>0,C=o*o*(E-Math.sign(a.stroke[h])*T*1.85)-(I?1.31:1.57)*o*S;a.velocity[h]+=C*e;let F=a.stroke[h]=An(a.stroke[h]+a.velocity[h]*e,-.107,.122);g+=_*F,x-=M*F,f+=F,m+=Math.max(0,F-b-.024)}a.roll=g/(4*r),a.pitch=x/(2*s),a.heave=f/4,a.load=An(1+p*.019-m*.46-.35*Math.abs(a.roll),.79,1.09),a.yawRate+=(-97*a.yaw-13*a.yawRate)*e,a.yaw=An(a.yaw+a.yawRate*e,-.115,.115)}function Xu(i,t,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.done||o.done)continue;let a=o.d-r.d-Math.round((o.d-r.d)/t)*t;if(Math.abs(a)>5.8)continue;let l=o.x-r.x,c=Cr[r.car],u=Cr[o.car],d=c[1]+u[1]+.13,p=(c[4]+u[4])*.5,f=d-Math.abs(l),g=p-Math.abs(a),x=Math.sign(l)||1,m=Math.sign(a)||1,h=(r.v-o.v)*m;if(f<=0||g+Math.max(0,h*e)<=0)continue;let _=u[3]/(c[3]+u[3]),M=1-_,y=g>f,v;if(y){let b=Math.max(0,(r.dx-o.dx)*x),w=b*1.18;r.dx-=x*w*_,o.dx+=x*w*M;let E=Math.min(.32,f+.012);r.x=An(r.x-x*E*_,-5.8,5.8),o.x=An(o.x+x*E*M,-5.8,5.8);let S=Math.min(1.8,b*.28);r.v=Math.max(0,r.v-S*_),o.v=Math.max(0,o.v-S*M),v=b}else{if(h<=0)continue;let b=h*1.14;r.v=An(r.v-m*b*_,0,65),o.v=An(o.v+m*b*M,0,65);let w=An(l*h*.17,-3.8,3.8);r.dx-=w*_,o.dx+=w*M,v=h}if(v>1.1)for(let b of[r,o]){if(b.contact<=0){b.contacts++;let E=b===r?1:-1;qo(b,y?x*E>0?3:2:m*E>0?0:1,v,(y?-a:l)*E*.5)}b.contact=.39;let w=An(v*.135,0,1.65);b.suspension.yawRate+=(b===r?-1:1)*x*m*w,v>5&&(b.boost=0)}}}var Mn=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]},{name:"Chalkwater Run",scene:"chalk",biome:0,expanse:!0,length:1880,tag:"Sea arches and sailboats",gaps:[[40,287],[807,955],[1492,1646]],points:[[0,0,0],[0,0,-163],[68,1,-242],[187,2,-220],[256,6,-145],[354,8,-155],[475,3,-239],[579,1,-212],[602,0,-110],[487,2,-20],[427,6,89],[331,8,100],[230,3,32],[117,1,90],[21,0,72]]},{name:"Emberleaf Ridge",scene:"ember",biome:1,expanse:!0,length:2090,tag:"Autumn climbs and timber spans",gaps:[[321,448],[1120,1230],[1694,1804]],points:[[0,4,0],[0,9,-187],[61,20,-270],[148,25,-222],[189,22,-102],[254,17,-62],[330,16,-115],[396,24,-270],[491,29,-283],[562,23,-180],[533,17,-48],[577,13,68],[484,8,173],[350,4,152],[229,2,80],[95,1,149],[11,3,96]]},{name:"Redgum Range",scene:"redgum",biome:2,expanse:!0,length:2210,tag:"Radio dishes and fast sweepers",gaps:[[485,607],[1296,1406]],points:[[0,1,0],[0,2,-230],[89,3,-336],[237,10,-322],[327,13,-224],[425,5,-239],[564,3,-339],[692,6,-250],[661,10,-102],[522,5,-28],[524,3,105],[414,7,185],[293,9,109],[195,5,50],[83,3,114],[11,2,71]]},{name:"Docklight GP",scene:"dock",biome:3,expanse:!0,length:2380,tag:"Freight cranes and floodlights",gaps:[[57,268],[891,1026],[1728,1962]],points:[[0,0,0],[0,0,-219],[79,1,-309],[259,1,-324],[351,3,-207],[473,2,-186],[579,1,-284],[732,0,-272],[797,0,-149],[744,2,-35],[601,2,-9],[539,3,71],[419,2,169],[263,0,150],[144,0,226],[34,0,176]]}],wl=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white","Burnished brass","Obsidian"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora","Sunflare","Diamond twin"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon","Apricot","Arctic"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten","Split eight","Fan sixteen"]],qu={9:["Roof panel","Obsidian","Body colour","Champagne"],10:["Expedition","Roof lights","Twin rails","Smooth"],11:["Engine cover","Louvres","Painted vents","Glass"],6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function Zo(i){return qu[i]?[...wl,qu[i]]:wl}var Vp=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8],[0,10],[3,7],[5,5],[1,9],[0,11],[3,8],[5,6],[1,10]],ci=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3},{track:8,title:"Cliff sprint",weather:"Clear",time:"Day",laps:2,goal:"Podium \xB7 4 boosts",place:3,boosts:4},{track:9,title:"Copper leaves",weather:"Clear",time:"Day",laps:2,goal:"Lap under 55 s \xB7 max 2 hits",fast:55,hits:2},{track:10,title:"Signal chase",weather:"Clear",time:"Sunset",laps:2,goal:"Reach 210 km/h \xB7 top two",peak:210,place:2},{track:11,title:"Freight lights",weather:"Clear",time:"Night",laps:2,goal:"Top two \xB7 3 boosts per lap",place:2,each:3},{track:8,title:"Rising tide",weather:"Rain",time:"Day",laps:3,goal:"Podium \xB7 no rail hits",place:3,hits:0},{track:9,title:"Ridge pursuit",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 lap under 53 s",place:2,fast:53},{track:10,title:"Red horizon",weather:"Dust",time:"Day",laps:3,goal:"Beat 160 s \xB7 3 boosts per lap",limit:160,each:3},{track:11,title:"Docklight crown",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 10 boosts \xB7 max 2 hits",place:1,boosts:10,hits:2}];function Yu(i,t,e){return t.done>0&&(!i.each||t.lapBoosts?.length===i.laps&&t.lapBoosts.every(n=>n>=i.each))&&e<=(i.place??4)&&t.done<=(i.limit??1/0)&&t.boosts>=(i.boosts??0)&&t.hits<=(i.hits??1/0)&&(!i.fast||t.fastest<i.fast)&&(!i.peak||t.peak>=i.peak)}function Rr(i,t){if(i===6||t<2||i===0&&t===4)return 0;if(i===5&&t<4)return t===2?2:5;let e=Vp.findIndex(([n,s])=>i===n&&t===s);return e<0?i===1?3:6:e+1}function Zu(i){let t=[];return wl.forEach(([e,...n],s)=>n.forEach((r,o)=>{i>0&&Rr(s,o)===i&&t.push(e.toLowerCase()+" \xB7 "+r)})),t.join(" and ")}function Tl(i,t,e){let n=[];return i.each&&n.push(t.lapBoosts.some(s=>s<i.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+i.each),i.place&&n.push(i.place===1?"Win":"Top "+i.place),i.boosts&&n.push("Boosts "+t.boosts+"/"+i.boosts),i.hits===0?n.push(t.hits?"Rail touched":"Keep clear of rails"):i.hits!=null&&n.push("Hits "+t.hits+"/"+i.hits),i.peak&&n.push("Peak "+t.peak+"/"+i.peak+" km/h"),i.fast&&n.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+i.fast+" s"),i.limit&&n.push(Math.max(0,i.limit-Math.max(0,e)).toFixed(1)+" s left"),n.join(" \xB7 ")||i.goal}function El(i,t,e,n){return n>=0?"cup-"+n:i+"-"+t+(e==="Clear"?"":"-"+e)}function $u(i){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(i)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=ci.length&&(t.completed=e.completed),t.endurance=Array.from({length:4},(r,o)=>[3,5,7,10].includes(e.endurance?.[o])?e.endurance[o]:0);for(let[r,o]of Object.entries(e.times||{}))/^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(r)&&Number.isFinite(o)&&o>0&&(t.times[r]=o);let n=r=>Number.isInteger(r)&&r>=0&&r<Yo.length;function s(r,o){return{color:n(r?.color)?r.color:Yo[o],kit:Zo(o).map((a,l)=>{let c=r?.kit?.[l];return Number.isInteger(c)&&c>=0&&c<a.length-1&&Rr(l,c)<=t.completed?c:0})}}for(let r=0;r<2;r++){let o=e.drivers?.[r],a=n(o?.car)?o.car:r,l={};for(let c=0;c<Yo.length;c++)c!==a&&o?.setups?.[c]&&(l[c]=s(o.setups[c],c));t.drivers.push({car:a,...s(o,a),setups:l})}return t}var Yo=[0,1,2,5,3,4,6,7,8,9,10,11];function Al(i){return{color:Yo[i],kit:Zo(i).map(()=>0)}}function Ju(i,t){i.car!==t&&(i.setups[i.car]={color:i.color,kit:i.kit},Object.assign(i,{car:t},i.setups[t]??Al(t)),delete i.setups[t])}var qe=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95},{name:"Brisa GT",type:"Grand tourer",max:58,acc:10.8,grip:1.06},{name:"Torren RX",type:"All-terrain rally",max:52,acc:13.6,grip:1.19},{name:"Velune X",type:"Ground-effect racer",max:63,acc:9.6,grip:.96}],li=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5","#c42367","#ffda31","#a694ff"],zt=1200,qn=zt*2,Vi=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],Ku=Vi;function Ir(i,t=2){zt=Mn[i].length,qn=zt*t,Vi=i===0?Ku:Ku.map(([e,n],s)=>[Math.round((e+s*4)*zt/1200),n*(i%2?-1:1)])}var tn=(i,t,e)=>Math.max(t,Math.min(e,i));function Ps(i,t,e){return{car:i,color:t,x:e?2.6:-2.6,d:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:Hu(),gear:Vu(),tyres:ku(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var rs={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},Cl=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function ju(i,t="Club"){return i<0?{Rookie:-10,Club:0,Expert:7}[t]??0:i<8?-8+i*1.3:i<16?-4+(i-8)*1.35:i<24?1.6+(i-16)*.65:2.4+(i-24)*.56}function Qu(i,t){return t.grip*i.suspension.load*i.tyres.grip*(1+(qe[i.car].grip-1)*.55)*(Math.abs(i.x)>5.19?.8:1)}function t0(i,t,e){return Math.sqrt(31*Qu(i,e)/Math.max(.001,Math.abs(t)))}function Rl(i,t,e,n=1){let s=72,r=0,o=0,a=Math.min(t.sight,14+i.v*1.72*n);for(let l=0;l<=a;l+=9){let c=e(i.d+l),u=t0(i,c,t),d=Math.sqrt(u*u+28*t.stop*Math.max(0,l-i.v*.19));d<s&&(s=d,r=c,o=l)}return{speed:s,curve:r,distance:o}}function Gp(i,t){if(i.v<16)return 0;let e=0;for(let n of t){let s=n.d-i.d;n.done||s<4.6||s>22||(e=Math.max(e,(1-Math.abs(n.x-i.x)/1.65)*(1-(s-4.6)/17.4)))}return e}function Hp(i,t,e,n,s,r=rs.Clear,o=0,a=0){if(i.done)return;zu(i,r,e,n,qe[i.car].max,zt);let l=qe[i.car],c=i.v,u=Qu(i,r);i.draft=a,i.contact=Math.max(0,i.contact-n),i.boost=Math.max(0,i.boost-n),i.hit=Math.max(0,i.hit-n),i.brake=!!t.brake,i.brake&&(i.boost=0);let d=t.steer??+!!t.right-+!!t.left;i.turn+=(d-i.turn)*(1-Math.exp(-n*(12-c*.085)*r.grip));let p=Gu(i,t,e,u,n,Cr[i.car][0]);i.gear.pressure>.1&&(i.boost=0);let f=t0(i,e,r),g=c/f,x=tn(.59*g*g+.18*Math.abs(i.turn),0,.93),m=Math.sqrt(1-x*x),h=i.boost?65:l.max*r.pace*(t.gas?1:.6),_=t.gas||i.boost?1:.59;i.throttle=i.brake?0:i.throttle+(_-i.throttle)*(1-Math.exp(-n*10));let M=.34+c*c*.00131*(1-.55*a),y=l.acc*i.throttle*(i.tyres.shift>0?.48:1)*(1-.16*c/l.max)+(i.boost?11:0)+a*1.55,v=Math.min(y,(i.boost?24:14)*r.drive*m),b=(1-.32*i.tyres.plane)*20.5*r.stop*(1-i.tyres.fade)*(.42+.58*m),w=tn((g-1)*1.4,0,1),E=Math.abs(i.x)>5.19,S=(i.brake?-b:c>h+.01?-4.8:v)-M-o*9.81-w*9-p*(t.gas?9:15)-Math.max(0,i.gear.damage-.48)*c*.058-(E?2.65:0);i.v=tn(c+(i.hit>0?Math.min(-3,S):S)*n,0,Math.max(c,h)),i.accel=(i.v-c)/n,i.slip=Math.max(w,p),i.peak=Math.max(i.peak,Math.round(i.v*3.6));let T=tn(-e*c*c*(.063+.039*w)/u,-8,8),I=(1-.39*w)*(i.brake?.81:1),C=Math.abs(d)<.01?tn(i.x*(c<35?.89:.43),-4,4):0,F=(i.turn*9.9*u*I-C)*Math.min(1,i.v/7)+T;if(i.dx+=(F*(1-p*.63)+3.1*i.gear.yaw-i.dx)*(1-Math.exp(-n*7.8*u*(1-p*.74))),i.x+=i.dx*n,Math.abs(i.x)>5.8){if(!i.hit){let D=Math.abs(i.dx);i.v*=tn(.965-.049*D-.25*D/Math.max(12,c),.49,.935),i.suspension.yawRate+=Math.sign(i.x)*Math.min(1.8,D*.28),qo(i,i.x>0?3:2,D+c*.115,Math.max(-1.13,Math.min(1.13,i.gear.yaw*Math.sign(i.x)*4-.45))),i.hits++,i.hit=.29+.06*Math.min(9,D)}i.x=Math.sign(i.x)*5.64,i.dx=-Math.sign(i.x)*Math.min(4,1.9+Math.abs(i.dx)*.22),i.boost=0}let R=i.d;i.d+=n*(i.v+c)*.5;for(let[D,B]of Vi){let N=D+Math.floor(R/zt)*zt;R<N&&i.d>=N&&Math.abs(B-i.x)<1.85&&(!i.brake&&!t.drift&&(i.boost=2.15),i.boosts++)}let L=(i.splits.length+1)*zt;if(i.d>=L){let D=s-(i.d-L)/Math.max(.1,(c+i.v)*.5),B=D-i.last;i.splits.push(B),i.lapBoosts.push(i.boosts-i.lastBoosts),i.lastBoosts=i.boosts,i.fastest=Math.min(i.fastest,B),i.last=D,i.d>=qn&&(i.done=D,i.d=qn,i.v=0)}}function Wp(i,t,e,n=0,s=rs.Clear,r=()=>e,o=[]){let a=Cl[t],l=Rl(i,s,r,a.vision),c=(i.d%zt+zt)%zt,u=Vi.findIndex(([w])=>w>c),d=u<0?0:u,p=Vi[d][0]-c+(u<0?zt:0),f=tn(r(i.d+9)*115,-2.65,2.65),g=a.line*.58+f;l.distance>30&&(g=a.line*.42-Math.sign(l.curve)*2.3),p<62&&(a.pads.includes(d)||n>2&&t===0)&&l.speed>24&&(g=Vi[d][1]);let x=zt>=1880&&o.length?qe[o[0].car].max:65,m=Math.min(a.pace+n,qe[i.car].max,x-1)*s.pace,h=null,_=1/0;for(let w of o){if(w===i||w.done)continue;let E=w.d-i.d;E>0&&E<_&&E<22&&Math.abs(w.x-i.x)<2.45&&(h=w,_=E)}if(h&&i.d>=i.passUntil&&(i.v>h.v-.8||_<10)){let w=[h.x-2.93,h.x+2.93].filter(E=>Math.abs(E)<4.83&&!o.some(S=>S!==i&&!S.done&&Math.abs(S.d-i.d)<13&&Math.abs(E-S.x)<2.32));w.length?(i.passLane=w.sort((E,S)=>Math.abs(g-E)-Math.abs(g-S))[0],i.passUntil=i.d+Math.max(25,i.v*1.24)):m=Math.min(m,Math.max(0,h.v+(_-8)*.73))}i.d<i.passUntil&&(g=i.passLane);for(let w of o)w===i||w.done||Math.abs(w.d-i.d)>5.3||Math.abs(w.x-g)>2.42||(g=tn(w.x+(i.x>=w.x?2.55:-2.55),-4.85,4.85));let M=g-i.x-i.dx*.23+e*i.v*i.v*.016/s.grip,y=l.speed*(a.attack+.17+n*.026),v=Math.min(m,y),b=i.v>y+2.1||h&&_<7&&i.v>m+2;return{steer:tn(M*.56,-1,1),gas:!b&&i.v<v,brake:b}}function e0(i,t,e,n,s,r,o,a,l=!1){let c=l?i.slice(0,1):i,u=c.map((f,g)=>t[g]||Wp(f,g-1,e(f.d),a,o,e,i)),d=c.map(f=>Uu(f,o,s));l||Xu(d.some(Boolean)?c.filter((f,g)=>!d[g]):c,zt,s);let p=c.map(f=>l?0:Gp(f,i));c.forEach((f,g)=>{d[g]||(Hp(f,u[g],e(f.d),s,r,o,n(f.d),p[g]),f.pit&&Fu(f,zt),Wu(f,e(f.d),s,(n(f.d+2)-n(f.d-2))/4))})}var Pr=["Chase","Cinematic","Bonnet","Cockpit"];function Dr(i,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},n;try{n=JSON.parse(i)}catch{return e}if(!n)return e;for(let[s,r]of Object.entries({camera:Pr,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night","Day to night"],motion:[!0,!1]}))r.includes(n[s])&&(e[s]=n[s]);return Number.isInteger(n.volume)&&(e.volume=tn(n.volume,0,100)),e}var Xp=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31],[725,7650,8,1.07],[920,7180,5,.94],[1080,9480,10,1.24]];function Il(i){let[t,e,n,s]=Xp[i.car],r=i.v/qe[i.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(d=>r<d),l=a<0?5:a,c=tn(r/o[l],0,1),u=Math.round(t+(e-t)*c);return{rpm:u,gear:l+1,rev:c,frequency:u*n/120,edge:s}}function n0(){let i,t,e=[],n,s;function r(){i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination);let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;function c(d,p,f){let g=i.createBiquadFilter(),x=i.createGain();return g.type=p,g.frequency.value=f,x.gain.value=0,d.connect(g).connect(x).connect(t),d.start(),{source:d,level:x.gain,hz:g.frequency}}let u=d=>{let p=i.createBufferSource();return p.buffer=a,p.loop=!0,c(p,"bandpass",d)};n=u(3100),e=[0,1].map(()=>{let d=i.createOscillator(),p=i.createOscillator();return d.setPeriodicWave(i.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),p.type="triangle",{high:c(d,"lowpass",800),low:c(p,"lowpass",360),tyre:u(1600)}})}function o(a,l,c=.045){a.setTargetAtTime(l,i.currentTime,c)}return{start(a){if(clearTimeout(s),!!a)try{i||r(),i.state==="suspended"&&i.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(s),s=setTimeout(()=>i.suspend().catch(()=>{}),320))},update(a,l,c){if(!t)return;let u=document.hidden||!document.hasFocus()?0:c.volume;o(t.gain,u/(l.length===2?160:100),.025),o(n.level,(c.front?.rain??+(c.weather==="Rain"))*.068),e.forEach(({high:d,low:p,tyre:f},g)=>{let x=l[g],m=a[g];if(!x||m.done){for(let v of[d,p,f])o(v.level,0);return}let{frequency:h,edge:_,rev:M}=Il(m),y=m.brake?.13:m.boost?1.1:x.gas?1:.55;o(d.source.frequency,h),o(p.source.frequency,h*.5),o(d.hz,200+M*1150+y*_*1650),o(d.level,.042+y*(.07+.09*M)),o(p.level,.12*_+.085*y),o(f.hz,m.gear?.sliding?1350+M*870:m.brake?1170+M*470:m.boost?2700:630),o(f.level,Math.min(1,m.v/11)*(m.gear?.sliding?.22+.23*Math.abs(m.gear.yaw):m.brake?.31:m.hit?.27:m.boost?.18:.03+Math.abs(m.turn)*.08+m.slip*.13))})}}}var D0=0,uh=1,L0=2;var bo=1,U0=2,ui=3,Ri=0,on=1,ie=2,Ui=0,us=1,Ni=2,fh=3,dh=4,N0=5,$i=100,F0=101,B0=102,O0=103,k0=104,z0=200,V0=201,G0=202,H0=203,ba=204,Sa=205,W0=206,X0=207,q0=208,Y0=209,Z0=210,$0=211,J0=212,K0=213,j0=214,Qa=0,tc=1,ec=2,fs=3,nc=4,ic=5,sc=6,rc=7,oc=0,Q0=1,tf=2,Fi=0,ef=1,nf=2,sf=3,rf=4,of=5,af=6,cf=7;var ph=300,vs=301,ys=302,hr=303,ac=304,So=306,In=1e3,Zi=1001,Ks=1002,hn=1003,lf=1004;var wo=1005;var sn=1006,cc=1007;var fi=1008;var ti=1009,mh=1010,gh=1011,ur=1012,lc=1013,ts=1014,ei=1015,fr=1016,hc=1017,uc=1018,dr=1020,xh=35902,vh=35899,yh=1021,_h=1022,Vn=1023,js=1026,pr=1027,fc=1028,dc=1029,Mh=1030,pc=1031;var mc=1033,To=33776,Eo=33777,Ao=33778,Co=33779,gc=35840,xc=35841,vc=35842,yc=35843,_c=36196,Mc=37492,bc=37496,Sc=37808,wc=37809,Tc=37810,Ec=37811,Ac=37812,Cc=37813,Rc=37814,Ic=37815,Pc=37816,Dc=37817,Lc=37818,Uc=37819,Nc=37820,Fc=37821,Bc=36492,Oc=36494,kc=36495,zc=36283,Vc=36284,Gc=36285,Hc=36286;var Yr=2300,wa=2301,_a=2302,sh=2400,rh=2401,oh=2402;var hf=3200,uf=3201;var Wc=0,ff=1,Bi="",ye="srgb",ds="srgb-linear",Zr="linear",_e="srgb";var hs=7680;var ah=519,df=512,pf=513,mf=514,bh=515,gf=516,xf=517,vf=518,yf=519,Ta=35044,Ro=35048;var Sh="300 es",Kn=2e3,$r=2001;var Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=1234567,Hr=Math.PI/180,Qs=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function qp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yp(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function Zp(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function $p(i,t=1){return t-Math.abs(wh(i,t*2)-t)}function Jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qp(i,t){return i+Math.random()*(t-i)}function tm(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(i0=i);let t=i0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(i){return i*Hr}function im(i){return i*Qs}function sm(i){return(i&i-1)===0&&i!==0}function rm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function am(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dn={DEG2RAD:Hr,RAD2DEG:Qs,generateUUID:Ai,clamp:se,euclideanModulo:wh,mapLinear:qp,inverseLerp:Yp,lerp:Wr,damp:Zp,pingpong:$p,smoothstep:Jp,smootherstep:Kp,randInt:jp,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:om,setQuaternionFromProperEuler:am,normalize:ve,denormalize:Jn},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==p||c!==f||u!==g){let m=1-a,h=l*p+c*f+u*g+d*x,_=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){let v=Math.sqrt(M),b=Math.atan2(v,h*_);m=Math.sin(m*b)/v,a=Math.sin(a*b)/v}let y=a*_;if(l=l*m+p*y,c=c*m+f*y,u=u*m+g*y,d=d*m+x*y,m===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*d+l*f-c*p,t[e+1]=l*g+u*p+c*d-a*f,t[e+2]=c*g+u*f+a*p-l*d,t[e+3]=u*g-a*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"YZX":this._x=p*u*d+c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d-p*f*g;break;case"XZY":this._x=p*u*d-c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(s0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(s0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new k,s0=new pn,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],f=n[5],g=n[8],x=s[0],m=s[3],h=s[6],_=s[1],M=s[4],y=s[7],v=s[2],b=s[5],w=s[8];return r[0]=o*x+a*_+l*v,r[3]=o*m+a*M+l*b,r[6]=o*h+a*y+l*w,r[1]=c*x+u*_+d*v,r[4]=c*m+u*M+d*b,r[7]=c*h+u*y+d*w,r[2]=p*x+f*_+g*v,r[5]=p*m+f*M+g*b,r[8]=p*h+f*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,p=a*l-u*r,f=c*r-o*l,g=e*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new ne;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=tr("canvas");return i.style.display="block",i}var r0={};function er(i){i in r0||(r0[i]=!0,console.warn(i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var o0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}var he=cm();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=tr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,Ul=new k,rn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=sn,o=fi,a=Vn,l=ti,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ai(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ks:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ks:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ph;rn.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,v=(h+1)/2,b=(u+p)/4,w=(d+x)/4,E=(g+m)/4;return M>y&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=w/n):y>v?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(p-u)/_,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Jo.subVectors(this.max,Lr),Ls.subVectors(t.a,Lr),Us.subVectors(t.b,Lr),Ns.subVectors(t.c,Lr),Gi.subVectors(Us,Ls),Hi.subVectors(Ns,Us),os.subVectors(Ls,Ns);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-os.z,os.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,os.z,0,-os.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-os.y,os.x,0];return!Nl(e,Ls,Us,Ns,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,Ls,Us,Ns,Jo))?!1:(Ko.crossVectors(Gi,Hi),e=[Ko.x,Ko.y,Ko.z],Nl(e,Ls,Us,Ns,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new k,new k,new k,new k,new k,new k,new k,new k],Yn=new k,$o=new Bn,Ls=new k,Us=new k,Ns=new k,Gi=new k,Hi=new k,os=new k,Lr=new k,Jo=new k,Ko=new k,as=new k;function Nl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),u=n.dot(as);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var um=new Bn,Ur=new k,Fl=new k,Pi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Fl)),this.expandByPoint(Ur.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bi=new k,Bl=new k,jo=new k,Wi=new k,Ol=new k,Qo=new k,kl=new k,ps=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bl.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Wi.dot(this.direction),l=-Wi.dot(jo),c=Wi.lengthSq(),u=Math.abs(1-o*o),d,p,f,g;if(u>0)if(d=o*l-a,p=o*a-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bl).addScaledVector(jo,p),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){Ol.subVectors(e,t),Qo.subVectors(n,t),kl.crossVectors(Ol,Qo);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(Qo.crossVectors(Wi,Qo));if(l<0)return null;let c=a*this.direction.dot(Ol.cross(Wi));if(c<0||l+c>o)return null;let u=-a*Wi.dot(kl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,u,d,p,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,p,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,u,d,p,f,g,x,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,f=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,f=l*d,g=c*u,x=c*d;e[0]=p+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,f=l*d,g=c*u,x=c*d;e[0]=p-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,f=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-p*d,e[8]=g*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+x,e[5]=o*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,dm)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Xi.crossVectors(n,Cn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Xi.crossVectors(n,Cn)),Xi.normalize(),ta.crossVectors(Cn,Xi),s[0]=Xi.x,s[4]=ta.x,s[8]=Cn.x,s[1]=Xi.y,s[5]=ta.y,s[9]=Cn.y,s[2]=Xi.z,s[6]=ta.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],h=n[14],_=n[3],M=n[7],y=n[11],v=n[15],b=s[0],w=s[4],E=s[8],S=s[12],T=s[1],I=s[5],C=s[9],F=s[13],R=s[2],L=s[6],D=s[10],B=s[14],N=s[3],Z=s[7],W=s[11],st=s[15];return r[0]=o*b+a*T+l*R+c*N,r[4]=o*w+a*I+l*L+c*Z,r[8]=o*E+a*C+l*D+c*W,r[12]=o*S+a*F+l*B+c*st,r[1]=u*b+d*T+p*R+f*N,r[5]=u*w+d*I+p*L+f*Z,r[9]=u*E+d*C+p*D+f*W,r[13]=u*S+d*F+p*B+f*st,r[2]=g*b+x*T+m*R+h*N,r[6]=g*w+x*I+m*L+h*Z,r[10]=g*E+x*C+m*D+h*W,r[14]=g*S+x*F+m*B+h*st,r[3]=_*b+M*T+y*R+v*N,r[7]=_*w+M*I+y*L+v*Z,r[11]=_*E+M*C+y*D+v*W,r[15]=_*S+M*F+y*B+v*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],h=t[15];return g*(+r*l*d-s*c*d-r*a*p+n*c*p+s*a*f-n*l*f)+x*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*u-r*l*u)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+h*(-s*a*u-e*l*d+e*a*p+s*o*d-n*o*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],h=t[15],_=d*m*c-x*p*c+x*l*f-a*m*f-d*l*h+a*p*h,M=g*p*c-u*m*c-g*l*f+o*m*f+u*l*h-o*p*h,y=u*x*c-g*d*c+g*a*f-o*x*f-u*a*h+o*d*h,v=g*d*l-u*x*l-g*a*p+o*x*p+u*a*m-o*d*m,b=e*_+n*M+s*y+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=_*w,t[1]=(x*p*r-d*m*r-x*s*f+n*m*f+d*s*h-n*p*h)*w,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*h+n*l*h)*w,t[3]=(d*l*r-a*p*r-d*s*c+n*p*c+a*s*f-n*l*f)*w,t[4]=M*w,t[5]=(u*m*r-g*p*r+g*s*f-e*m*f-u*s*h+e*p*h)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*h-e*l*h)*w,t[7]=(o*p*r-u*l*r+u*s*c-e*p*c-o*s*f+e*l*f)*w,t[8]=y*w,t[9]=(g*d*r-u*x*r-g*n*f+e*x*f+u*n*h-e*d*h)*w,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*h+e*a*h)*w,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*f-e*a*f)*w,t[12]=v*w,t[13]=(u*x*s-g*d*s+g*n*p-e*x*p-u*n*m+e*d*m)*w,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*w,t[15]=(o*d*s-u*a*s+u*n*l-e*d*l-o*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,p=r*c,f=r*u,g=r*d,x=o*u,m=o*d,h=a*d,_=l*c,M=l*u,y=l*d,v=n.x,b=n.y,w=n.z;return s[0]=(1-(x+h))*v,s[1]=(f+y)*v,s[2]=(g-M)*v,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(p+h))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+M)*w,s[9]=(m-_)*w,s[10]=(1-(p+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,u=1/o,d=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Kn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$r)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Kn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===$r)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fs=new k,Zn=new re,fm=new k(0,0,0),dm=new k(1,1,1),Xi=new k,ta=new k,Cn=new k,c0=new re,l0=new pn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return c0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return l0.setFromEuler(this),this.setFromQuaternion(l0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,h0=new k,Bs=new pn,Si=new re,ea=new k,Nr=new k,mm=new k,gm=new pn,u0=new k(1,0,0),f0=new k(0,1,0),d0=new k(0,0,1),p0={type:"added"},xm={type:"removed"},Os={type:"childadded",child:null},zl={type:"childremoved",child:null},Ue=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new On,n=new pn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ne}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(u0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(d0,t)}translateOnAxis(t,e){return h0.copy(t).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(u0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(d0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Nr,ea,this.up):Si.lookAt(ea,Nr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Si),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(p0),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(p0),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new k(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new k,wi=new k,Vl=new k,Ti=new k,ks=new k,zs=new k,m0=new k,Gl=new k,Hl=new k,Wl=new k,Xl=new de,ql=new de,Yl=new de,Ei=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),wi.subVectors(n,e),Vl.subVectors(t,e);let o=$n.dot($n),a=$n.dot(wi),l=$n.dot(Vl),c=wi.dot(wi),u=wi.dot(Vl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),Yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),wi.subVectors(t,e),$n.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),zs.subVectors(r,n),Gl.subVectors(t,n);let l=ks.dot(Gl),c=zs.dot(Gl);if(l<=0&&c<=0)return e.copy(n);Hl.subVectors(t,s);let u=ks.dot(Hl),d=zs.dot(Hl);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ks,o);Wl.subVectors(t,r);let f=ks.dot(Wl),g=zs.dot(Wl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zs,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return m0.subVectors(r,s),a=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(m0,a);let h=1/(m+x+p);return o=x*h,a=p*h,e.copy(n).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=wh(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return he.workingToColorSpace(ln.copy(this),t),Math.round(se(ln.r*255,0,255))*65536+Math.round(se(ln.g*255,0,255))*256+Math.round(se(ln.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=ye){he.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(na);let n=Wr(qi.h,na.h,e),s=Wr(qi.s,na.s,e),r=Wr(qi.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new It;It.NAMES=bf;var vm=0,jn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=us,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Sa,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},te=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new k,ia=new Dt,ym=0,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}};var jr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=0,Fn=new re,$l=new Ue,Vs=new k,Rn=new Bn,Fr=new Bn,en=new k,ce=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,Fr.min),Rn.expandByPoint(en),en.addVectors(Rn.max,Fr.max),Rn.expandByPoint(en)):(Rn.expandByPoint(Fr.min),Rn.expandByPoint(Fr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),en.add(Vs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new k,l[E]=new k;let c=new k,u=new k,d=new k,p=new Dt,f=new Dt,g=new Dt,x=new k,m=new k;function h(E,S,T){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,T),p.fromBufferAttribute(r,E),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,T),u.sub(c),d.sub(c),f.sub(p),g.sub(p);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[E].add(x),a[S].add(x),a[T].add(x),l[E].add(m),l[S].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,S=_.length;E<S;++E){let T=_[E],I=T.start,C=T.count;for(let F=I,R=I+C;F<R;F+=3)h(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new k,y=new k,v=new k,b=new k;function w(E){v.fromBufferAttribute(s,E),b.copy(v);let S=a[E];M.copy(S),M.sub(v.multiplyScalar(v.dot(S))).normalize(),y.crossVectors(b,S);let I=y.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,I)}for(let E=0,S=_.length;E<S;++E){let T=_[E],I=T.start,C=T.count;for(let F=I,R=I+C;F<R;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let h=0;h<u;h++)p[g++]=c[f++]}return new Xe(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},g0=new re,cs=new ps,sa=new Pi,x0=new k,ra=new k,oa=new k,aa=new k,Jl=new k,ca=new k,v0=new k,la=new k,ze=class extends Ue{constructor(t=new ce,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Jl.fromBufferAttribute(d,t),o?ca.addScaledVector(Jl,u):ca.addScaledVector(Jl.sub(e),u))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(sa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(sa,x0)===null||cs.origin.distanceToSquared(x0)>(t.far-t.near)**2))&&(g0.copy(r).invert(),cs.copy(t.ray).applyMatrix4(g0),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],h=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,v=M;y<v;y+=3){let b=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=ha(this,h,t,n,c,u,d,b,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,h=x;m<h;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=ha(this,o,t,n,c,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],h=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,v=M;y<v;y+=3){let b=y,w=y+1,E=y+2;s=ha(this,h,t,n,c,u,d,b,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,h=x;m<h;m+=3){let _=m,M=m+1,y=m+2;s=ha(this,o,t,n,c,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mm(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ha(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ra),i.getVertexPosition(l,oa),i.getVertexPosition(c,aa);let u=Mm(i,t,e,n,ra,oa,aa,v0);if(u){let d=new k;Ei.getBarycoord(v0,ra,oa,aa,d),s&&(u.uv=Ei.getInterpolatedAttribute(s,a,l,c,d,new Dt)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,a,l,c,d,new Dt)),o&&(u.normal=Ei.getInterpolatedAttribute(o,a,l,c,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};Ei.getNormal(ra,oa,aa,p.normal),u.face=p,u.barycoord=d}return u}var kn=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function g(x,m,h,_,M,y,v,b,w,E,S){let T=y/w,I=v/E,C=y/2,F=v/2,R=b/2,L=w+1,D=E+1,B=0,N=0,Z=new k;for(let W=0;W<D;W++){let st=W*I-F;for(let dt=0;dt<L;dt++){let Et=dt*T-C;Z[x]=Et*_,Z[m]=st*M,Z[h]=R,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[h]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(dt/w),d.push(1-W/E),B+=1}}for(let W=0;W<E;W++)for(let st=0;st<w;st++){let dt=p+st+L*W,Et=p+st+L*(W+1),Lt=p+(st+1)+L*(W+1),qt=p+(st+1)+L*W;l.push(dt,Et,qt),l.push(Et,Lt,qt),N+=6}a.addGroup(f,N,S),f+=N,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Sf={clone:_s,merge:un},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},to=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new k,y0=new Dt,_0=new Dt,We=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,y0,_0),e.subVectors(_0,y0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Hs=1,Ra=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Gs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new We(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new We(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new We(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new We(Gs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new We(Gs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends rn{constructor(t=[],e=vs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ia=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ui});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=sn),new Ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$t=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},no=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Di=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new k,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rr=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Br=new k,Xs=new k,qs=new k,Ys=new Dt,Or=new Dt,wf=new re,ua=new k,kr=new k,fa=new k,M0=new Dt,Kl=new Dt,b0=new Dt,so=class extends Ue{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new sr(n,3,0,!1)),Ws.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;da(ua.set(-.5,-.5,0),qs,o,Xs,s,r),da(kr.set(.5,-.5,0),qs,o,Xs,s,r),da(fa.set(.5,.5,0),qs,o,Xs,s,r),M0.set(0,0),Kl.set(1,0),b0.set(1,1);let a=t.ray.intersectTriangle(ua,kr,fa,!1,Br);if(a===null&&(da(kr.set(-.5,.5,0),qs,o,Xs,s,r),Kl.set(0,1),a=t.ray.intersectTriangle(ua,fa,kr,!1,Br),a===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:Ei.getInterpolation(Br,ua,kr,fa,M0,Kl,b0,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function da(i,t,e,n,s,r){Ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Or.x=r*Ys.x-s*Ys.y,Or.y=s*Ys.x+r*Ys.y):Or.copy(Ys),i.copy(t),i.x+=Or.x,i.y+=Or.y,i.applyMatrix4(wf)}var or=class extends rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,u=hn,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new re,S0=new re,pa=[],w0=new Bn,Em=new re,zr=new ze,Vr=new Pi,nn=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),w0.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(w0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Vr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),S0.multiplyMatrices(n,Zs),zr.matrixWorld=S0,zr.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,fc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new k,Am=new k,Cm=new ne,hi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cm.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Pi,Rm=new Dt(.5,.5),ma=new k,ar=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],h=r[11],_=r[12],M=r[13],y=r[14],v=r[15];if(s[0].setComponents(c-o,f-u,h-g,v-_).normalize(),s[1].setComponents(c+o,f+u,h+g,v+_).normalize(),s[2].setComponents(c+a,f+d,h+x,v+M).normalize(),s[3].setComponents(c-a,f-d,h-x,v-M).normalize(),n)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,f-p,h-m,v-y).normalize();else if(s[4].setComponents(c-l,f-p,h-m,v-y).normalize(),e===Kn)s[5].setComponents(c+l,f+p,h+m,v+y).normalize();else if(e===$r)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Rm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cr=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pa=new k,Da=new k,T0=new re,Gr=new ps,ga=new Pi,Ql=new k,E0=new k,La=class extends Ue{constructor(t=new ce,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s-1),Da.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pa.distanceTo(Da);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;T0.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(T0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let h=u.getX(x),_=u.getX(x+1),M=xa(this,t,Gr,l,h,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),h=xa(this,t,Gr,l,x,m,g-1);h&&e.push(h)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let h=xa(this,t,Gr,l,x,x+1,x);h&&e.push(h)}if(this.isLineLoop){let x=xa(this,t,Gr,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),Da.fromBufferAttribute(a,r),e.distanceSqToSegment(Pa,Da,Ql,E0)>n)return;Ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ql);if(!(c<t.near||c>t.far))return{distance:c,point:E0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var A0=new k,C0=new k,ro=class extends La{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)A0.fromBufferAttribute(e,s),C0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+A0.distanceTo(C0);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oo=class extends rn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=hn,this.minFilter=hn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ve=class extends rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ao=class extends rn{constructor(t,e,n=ts,s,r,o,a=hn,l=hn,c,u=js,d=1){if(u!==js&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},co=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Sn=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],f=[],g=0,x=[],m=n/2,h=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(f,2));function _(){let y=new k,v=new k,b=0,w=(e-t)/n;for(let E=0;E<=r;E++){let S=[],T=E/r,I=T*(e-t)+t;for(let C=0;C<=s;C++){let F=C/s,R=F*l+a,L=Math.sin(R),D=Math.cos(R);v.x=I*L,v.y=-T*n+m,v.z=I*D,d.push(v.x,v.y,v.z),y.set(L,w,D).normalize(),p.push(y.x,y.y,y.z),f.push(F,1-T),S.push(g++)}x.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let T=x[S][E],I=x[S+1][E],C=x[S+1][E+1],F=x[S][E+1];(t>0||S!==0)&&(u.push(T,I,F),b+=3),(e>0||S!==r-1)&&(u.push(I,C,F),b+=3)}c.addGroup(h,b,0),h+=b}function M(y){let v=g,b=new Dt,w=new k,E=0,S=y===!0?t:e,T=y===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*T,0),p.push(0,T,0),f.push(.5,.5),g++;let I=g;for(let C=0;C<=s;C++){let R=C/s*l+a,L=Math.cos(R),D=Math.sin(R);w.x=S*D,w.y=m*T,w.z=S*L,d.push(w.x,w.y,w.z),p.push(0,T,0),b.x=L*.5+.5,b.y=D*.5*T+.5,f.push(b.x,b.y),g++}for(let C=0;C<s;C++){let F=v+C,R=I+C;y===!0?u.push(R,R+1,F):u.push(R+1,R,F),E+=3}c.addGroup(h,E,y===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lo=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new k,y=new k,v=new k;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],v),l(M,y,v,_)}function l(_,M,y,v){let b=v+1,w=[];for(let E=0;E<=b;E++){w[E]=[];let S=_.clone().lerp(y,E/b),T=M.clone().lerp(y,E/b),I=b-E;for(let C=0;C<=I;C++)C===0&&E===b?w[E][C]=S:w[E][C]=S.clone().lerp(T,C/I)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){let T=Math.floor(S/2);S%2===0?(p(w[E][T+1]),p(w[E+1][T]),p(w[E][T])):(p(w[E][T+1]),p(w[E+1][T+1]),p(w[E+1][T]))}}function c(_){let M=new k;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new k;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,v=h(_)/Math.PI+.5;o.push(y,1-v)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],v=o[_+4],b=Math.max(M,y,v),w=Math.min(M,y,v);b>.9&&w<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new k,M=new k,y=new k,v=new k,b=new Dt,w=new Dt,E=new Dt;for(let S=0,T=0;S<r.length;S+=9,T+=6){_.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),b.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),v.copy(_).add(M).add(y).divideScalar(3);let I=m(v);x(b,T+0,_,I),x(w,T+2,M,I),x(E,T+4,y,I)}}function x(_,M,y,v){v<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=v/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ho=class i extends lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new re;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},uo=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*d+this.aX,c=p*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ua=class extends uo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var va=new k,th=new Ah,eh=new Ah,nh=new Ah,Ki=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),th.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,x,m),eh.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,x,m),nh.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),eh.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),nh.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(th.calc(l),eh.calc(l),nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function R0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Im(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Dm(i,t){return i*i*t}function Xr(i,t,e,n){return Im(i,t)+Pm(i,e)+Dm(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Um(i,t){let e=1-i;return 3*e*e*i*t}function Nm(i,t){return 3*(1-i)*i*i*t}function Fm(i,t){return i*i*i*t}function qr(i,t,e,n,s){return Lm(i,t)+Um(i,e)+Nm(i,n)+Fm(i,s)}var Na=class extends zn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends zn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends zn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends zn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends zn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends zn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(R0(a,l.x,c.x,u.x,d.x),R0(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Bm=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Ki,CubicBezierCurve:Na,CubicBezierCurve3:Fa,EllipseCurve:uo,LineCurve:Ba,LineCurve3:Oa,QuadraticBezierCurve:ka,QuadraticBezierCurve3:fo,SplineCurve:za});var po=class i extends lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},mo=class i extends ce{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,d=new k,p=new Dt,f=new k,g=new k,x=new k,m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,f.x=h*1,f.y=-m,f.z=h*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,f.x=h*1,f.y=-m,f.z=h*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let M=n+_*u*s,y=Math.sin(M),v=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*v,o.push(d.x,d.y,d.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);let w=l[3*b+0]*y,E=l[3*b+1],S=l[3*b+0]*v;c.push(w,E,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,v=y,b=y+t.length,w=y+t.length+1,E=y+1;r.push(v,b,E),r.push(w,E,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pe=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,f=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let _=h*p-o;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){let M=_+c*h,y=_+c*(h+1),v=_+1+c*(h+1),b=_+1+c*h;f.push(M,y,b),f.push(y,v,b)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qn=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new k,p=new k,f=[],g=[],x=[],m=[];for(let h=0;h<=n;h++){let _=[],M=h/n,y=0;h===0&&o===0?y=.5/e:h===n&&l===Math.PI&&(y=-.5/e);for(let v=0;v<=e;v++){let b=v/e;d.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(b+y,1-M),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){let M=u[h][_+1],y=u[h][_],v=u[h+1][_],b=u[h+1][_+1];(h!==0||o>0)&&f.push(M,y,b),(h!==n-1||l<Math.PI)&&f.push(y,v,b)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Le=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new k,d=new k,p=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(x,m,_),o.push(m,h,_)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var go=class i extends ce{constructor(t=new fo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Dt,u=new k,d=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),h()}function m(M){u=t.getPointAt(M/e,u);let y=o.normals[M],v=o.binormals[M];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,E=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+E*v.x,l.y=S*y.y+E*v.y,l.z=S*y.z+E*v.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let v=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),w=(s+1)*M+y,E=(s+1)*(M-1)+y;g.push(v,b,E),g.push(b,w,E)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ge=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xo=class extends Ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Je=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Va=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ya(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*n-e;break;case oh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,h=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let v=0;v!==a;++v)r[v]=h*o[u+v]+_*o[c+v]+M*o[l+v]+y*o[d+v];return r}},Wa=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},Xa=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Om(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=wa;var ji=class extends Pn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Yr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Yr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="vector";var Ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tf=new Ja,lr=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=new WeakMap,Ka=class extends lr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ma.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=$s.get(o);d===void 0&&(d=[],$s.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=tr("img");function l(){u(),e&&e(this);let d=$s.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onLoad&&f.onLoad(this)}$s.delete(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),Ma.remove(`image:${t}`);let p=$s.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(d)}$s.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ma.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var yo=class extends lr{constructor(t){super(t)}load(t,e,n,s){let r=new rn,o=new Ka(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_o=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gs=class extends _o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ih=new re,I0=new k,P0=new k,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;I0.setFromMatrixPosition(t.matrixWorld),e.position.copy(I0),P0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(P0),e.updateMatrixWorld(),ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xs=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends ch{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends _o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mo=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ja=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ch="\\[\\]\\.:\\/",km=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",zm="[^"+Ch.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Xm=new RegExp("^"+Vm+Gm+Hm+Wm+"$"),qm=["material","materials","bones","map"],hh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(km,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=hh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);function Ih(i,t,e,n){let s=Ym(n);switch(e){case yh:return i*t;case fc:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case Mh:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case yc:return Math.max(i,16)*Math.max(t,8)/4;case gc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Oc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case ti:case mh:return{byteLength:1,components:1};case ur:case gh:case fr:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ts:case lc:case ei:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function $f(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a1=`#ifdef USE_BATCHING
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
#endif`,c1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,S1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`struct PhysicalMaterial {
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
}`,j1=`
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qm,alphahash_pars_fragment:t1,alphamap_fragment:e1,alphamap_pars_fragment:n1,alphatest_fragment:i1,alphatest_pars_fragment:s1,aomap_fragment:r1,aomap_pars_fragment:o1,batching_pars_vertex:a1,batching_vertex:c1,begin_vertex:l1,beginnormal_vertex:h1,bsdfs:u1,iridescence_fragment:f1,bumpmap_pars_fragment:d1,clipping_planes_fragment:p1,clipping_planes_pars_fragment:m1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:x1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:_1,color_vertex:M1,common:b1,cube_uv_reflection_fragment:S1,defaultnormal_vertex:w1,displacementmap_pars_vertex:T1,displacementmap_vertex:E1,emissivemap_fragment:A1,emissivemap_pars_fragment:C1,colorspace_fragment:R1,colorspace_pars_fragment:I1,envmap_fragment:P1,envmap_common_pars_fragment:D1,envmap_pars_fragment:L1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:X1,envmap_vertex:N1,fog_vertex:F1,fog_pars_vertex:B1,fog_fragment:O1,fog_pars_fragment:k1,gradientmap_pars_fragment:z1,lightmap_pars_fragment:V1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:H1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:Y1,lights_phong_fragment:Z1,lights_phong_pars_fragment:$1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:j1,lights_fragment_maps:Q1,lights_fragment_end:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:cg,metalnessmap_fragment:lg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Eg,packing:Ag,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:Fg,shadowmask_pars_fragment:Bg,skinbase_vertex:Og,skinning_pars_vertex:kg,skinning_vertex:zg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:$g,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distanceRGBA_vert:ox,distanceRGBA_frag:ax,equirect_vert:cx,equirect_frag:lx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:fx,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ex,points_frag:Ax,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Ix,sprite_frag:Px},Rt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},di={basic:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new It(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new It(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:un([Rt.common,Rt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:un([Rt.lights,Rt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};di.physical={uniforms:un([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Xc={r:0,b:0,g:0},Ms=new On,Dx=new re;function Lx(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,d=null,p=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,v=g(M);v===null?h(a,l):v&&v.isColor&&(h(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===So)?(u===void 0&&(u=new ze(new kn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:_s(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(Ms)),u.material.toneMapped=he.getTransfer(v.colorSpace)!==_e,(d!==v||p!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=v,p=v.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ze(new pe(2,2),new $e({name:"BackgroundMaterial",uniforms:_s(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,p=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,y){M.getRGB(Xc,Eh(i)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:x,addToRenderList:m,dispose:_}}function Ux(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(T,I,C,F,R){let L=!1,D=d(F,C,I);r!==D&&(r=D,c(r.object)),L=f(T,F,C,R),L&&g(T,F,C,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(T,I,C,F),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,I,C){let F=C.wireframe===!0,R=n[T.id];R===void 0&&(R={},n[T.id]=R);let L=R[I.id];L===void 0&&(L={},R[I.id]=L);let D=L[F];return D===void 0&&(D=p(l()),L[F]=D),D}function p(T){let I=[],C=[],F=[];for(let R=0;R<e;R++)I[R]=0,C[R]=0,F[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:F,object:T,attributes:{},index:null}}function f(T,I,C,F){let R=r.attributes,L=I.attributes,D=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let W=R[N],st=L[N];if(st===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(st=T.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function g(T,I,C,F){let R={},L=I.attributes,D=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let W=L[N];W===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(W=T.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),R[N]=st,D++}r.attributes=R,r.attributesNum=D,r.index=F}function x(){let T=r.newAttributes;for(let I=0,C=T.length;I<C;I++)T[I]=0}function m(T){h(T,0)}function h(T,I){let C=r.newAttributes,F=r.enabledAttributes,R=r.attributeDivisors;C[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),R[T]!==I&&(i.vertexAttribDivisor(T,I),R[T]=I)}function _(){let T=r.newAttributes,I=r.enabledAttributes;for(let C=0,F=I.length;C<F;C++)I[C]!==T[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function M(T,I,C,F,R,L,D){D===!0?i.vertexAttribIPointer(T,I,C,R,L):i.vertexAttribPointer(T,I,C,F,R,L)}function y(T,I,C,F){x();let R=F.attributes,L=C.getAttributes(),D=I.defaultAttributeValues;for(let B in L){let N=L[B];if(N.location>=0){let Z=R[B];if(Z===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let W=Z.normalized,st=Z.itemSize,dt=t.get(Z);if(dt===void 0)continue;let Et=dt.buffer,Lt=dt.type,qt=dt.bytesPerElement,H=Lt===i.INT||Lt===i.UNSIGNED_INT||Z.gpuType===lc;if(Z.isInterleavedBufferAttribute){let ot=Z.data,At=ot.stride,xt=Z.offset;if(ot.isInstancedInterleavedBuffer){for(let Mt=0;Mt<N.locationSize;Mt++)h(N.location+Mt,ot.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<N.locationSize;Mt++)m(N.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Mt=0;Mt<N.locationSize;Mt++)M(N.location+Mt,st/N.locationSize,Lt,W,At*qt,(xt+st/N.locationSize*Mt)*qt,H)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<N.locationSize;ot++)h(N.location+ot,Z.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<N.locationSize;ot++)m(N.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let ot=0;ot<N.locationSize;ot++)M(N.location+ot,st/N.locationSize,Lt,W,st*qt,st/N.locationSize*ot*qt,H)}}else if(D!==void 0){let W=D[B];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}_()}function v(){E();for(let T in n){let I=n[T];for(let C in I){let F=I[C];for(let R in F)u(F[R].object),delete F[R];delete I[C]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let C in I){let F=I[C];for(let R in F)u(F[R].object),delete F[R];delete I[C]}delete n[T.id]}function w(T){for(let I in n){let C=n[I];if(C[T.id]===void 0)continue;let F=C[T.id];for(let R in F)u(F[R].object),delete F[R];delete C[T.id]}}function E(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Nx(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function l(c,u,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ti&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ei&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:v,maxSamples:b}}function Bx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,y=h.clippingState||null;l.value=y,y=u(g,p,M,f);for(let v=0;v!==M;++v)y[v]=e[v];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=f+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ox(i){let t=new WeakMap;function e(o,a){return a===hr?o.mapping=vs:a===ac&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hr||a===ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ia(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var gr=4,Ef=[.125,.215,.35,.446,.526,.582],ws=20,Ph=new xs,Af=new It,Dh=null,Lh=0,Uh=0,Nh=!1,Ss=(1+Math.sqrt(5))/2,mr=1/Ss,Cf=[new k(-Ss,mr,0),new k(Ss,mr,0),new k(-mr,0,Ss),new k(mr,0,Ss),new k(0,Ss,-mr),new k(0,Ss,mr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],kx=new k,Zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=kx}=r;Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dh,Lh,Uh),this._renderer.xr.enabled=Nh,t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:fr,format:Vn,colorSpace:ds,depthBuffer:!1},s=Rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zx(r)),this._blurMaterial=Vx(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,Ph)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Af),d.toneMapping=Fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new te({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new ze(new kn,x),h=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,h=!0):(x.color.copy(Af),h=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let v=this._cubeSize;qc(s,y*v,M>2?v:0,v,v),d.setRenderTarget(s),h&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ph)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cf[(s-r-1)%Cf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ze(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ws-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ws;m>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let h=[],_=0;for(let w=0;w<ws;++w){let E=w/x,S=Math.exp(-E*E/2);h.push(S),w===0?_+=S:w<m&&(_+=2*S)}for(let w=0;w<h.length;w++)h[w]=h[w]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let y=this._sizeLods[s],v=3*y*(s>M-gr?s-M+gr:0),b=4*(this._cubeSize-y);qc(e,v,b,3*y,2*y),l.setRenderTarget(e),l.render(d,Ph)}};function zx(i){let t=[],e=[],n=[],s=i,r=i-gr+1+Ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-gr?l=Ef[o-i+gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,h=1,_=new Float32Array(x*g*f),M=new Float32Array(m*g*f),y=new Float32Array(h*g*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,E=b>2?0:-1,S=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(S,x*g*b),M.set(p,m*g*b);let T=[b,b,b,b,b,b];y.set(T,h*g*b)}let v=new ce;v.setAttribute("position",new Xe(_,x)),v.setAttribute("uv",new Xe(M,m)),v.setAttribute("faceIndex",new Xe(y,h)),t.push(v),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rf(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vx(i,t,e){let n=new Float32Array(ws),s=new k(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function If(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Pf(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function Gx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hr||l===ac,u=l===vs||l===ys;if(c||u){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Zc(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Zc(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(d){let p=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let M=0,y=_.length;M<y;M+=3){let v=_[M+0],b=_[M+1],w=_[M+2];p.push(v,b,b,w,w,v)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let v=M+0,b=M+1,w=M+2;p.push(v,b,b,w,w,v)}}else return;let m=new(Th(p)?Qr:jr)(p,1);m.version=x;let h=r.get(d);h&&t.remove(h),r.set(d,m)}function u(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Xx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function u(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];e.update(m,n,1)}function d(p,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/o,f[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,g);let h=0;for(let _=0;_<g;_++)h+=f[_]*x[_];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,v=1;y>t.maxTextureSize&&(v=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*v*4*d),w=new Jr(b,y,v,d);w.type=ei,w.needsUpdate=!0;let E=M*4;for(let T=0;T<d;T++){let I=m[T],C=h[T],F=_[T],R=y*v*4*T;for(let L=0;L<I.count;L++){let D=L*E;f===!0&&(s.fromBufferAttribute(I,L),b[R+D+0]=s.x,b[R+D+1]=s.y,b[R+D+2]=s.z,b[R+D+3]=0),g===!0&&(s.fromBufferAttribute(C,L),b[R+D+4]=s.x,b[R+D+5]=s.y,b[R+D+6]=s.z,b[R+D+7]=0),x===!0&&(s.fromBufferAttribute(F,L),b[R+D+8]=s.x,b[R+D+9]=s.y,b[R+D+10]=s.z,b[R+D+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new Dt(y,v)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Zx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Jf=new rn,Df=new ao(1,1),Kf=new Jr,jf=new Ca,Qf=new eo,Lf=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Bf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),je(e,n)}}function t2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),je(e,n)}}function e2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),je(e,n)}}function n2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function o2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function l2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function h2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Df.compareFunction=bh,r=Df):r=Jf,e.setTexture2D(t||r,s)}function u2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jf,s)}function f2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qf,s)}function d2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kf,s)}function p2(i){switch(i){case 5126:return $x;case 35664:return Jx;case 35665:return Kx;case 35666:return jx;case 35674:return Qx;case 35675:return t2;case 35676:return e2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return c2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return d2}}function m2(i,t){i.uniform1fv(this.addr,t)}function g2(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function x2(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function v2(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function y2(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _2(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M2(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b2(i,t){i.uniform1iv(this.addr,t)}function S2(i,t){i.uniform2iv(this.addr,t)}function w2(i,t){i.uniform3iv(this.addr,t)}function T2(i,t){i.uniform4iv(this.addr,t)}function E2(i,t){i.uniform1uiv(this.addr,t)}function A2(i,t){i.uniform2uiv(this.addr,t)}function C2(i,t){i.uniform3uiv(this.addr,t)}function R2(i,t){i.uniform4uiv(this.addr,t)}function I2(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jf,r[o])}function P2(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jf,r[o])}function D2(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qf,r[o])}function L2(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kf,r[o])}function U2(i){switch(i){case 5126:return m2;case 35664:return g2;case 35665:return x2;case 35666:return v2;case 35674:return y2;case 35675:return _2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return w2;case 35669:case 35673:return T2;case 5125:return E2;case 36294:return A2;case 36295:return C2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return L2}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p2(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U2(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function N2(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(e,c===void 0?new Bh(a,i,t):new Oh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new kh(a),Of(e,d)),e=d}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);N2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F2=37297,B2=0;function O2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zf=new ne;function k2(i){he._getMatrix(zf,he.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O2(i.getShaderSource(t),a)}else return r}function z2(i,t){let e=k2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V2(i,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case sf:e="Cineon";break;case rf:e="ACESFilmic";break;case af:e="AgX";break;case cf:e="Neutral";break;case of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yc=new k;function G2(){he.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),t=Yc.y.toFixed(4),e=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function W2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(q2,Z2)}var Y2=new Map;function Z2(i,t){let e=oe[t];if(e===void 0){let n=Y2.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zh(e)}var $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace($2,J2)}function J2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===U0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function j2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case ys:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ys&&(t="ENVMAP_MODE_REFRACTION"),t}function tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oc:t="ENVMAP_BLENDING_MULTIPLY";break;case Q0:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function ev(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K2(e),c=j2(e),u=Q2(e),d=tv(e),p=ev(e),f=H2(e),g=W2(r),x=s.createProgram(),m,h,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Io).join(`
`),h.length>0&&(h+=`
`)):(m=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),h=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Fi?V2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,z2("linearToOutputTexel",e.outputColorSpace),G2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=zh(o),o=Gf(o,e),o=Hf(o,e),a=zh(a),a=Gf(a,e),a=Hf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=_+m+o,y=_+h+a,v=kf(s,s.VERTEX_SHADER,M),b=kf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,v),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",L=C.trim(),D=F.trim(),B=R.trim(),N=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,b);else{let W=Vf(s,v,"vertex"),st=Vf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+W+`
`+st)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||B==="")&&(Z=!1);Z&&(I.diagnostics={runnable:N,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:h}})}s.deleteShader(v),s.deleteShader(b),E=new xr(s,x),S=X2(s,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,F2)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=b,this}var iv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(i,t,e,n,s,r,o){let a=new Kr,l=new Vh,c=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,T,I,C,F){let R=C.fog,L=F.geometry,D=S.isMeshStandardMaterial?C.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),N=B&&B.mapping===So?B.image.height:null,Z=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=W!==void 0?W.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let Et,Lt,qt,H;if(Z){let ge=di[Z];Et=ge.vertexShader,Lt=ge.fragmentShader}else Et=S.vertexShader,Lt=S.fragmentShader,l.update(S),qt=l.getVertexShaderID(S),H=l.getFragmentShaderID(S);let ot=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),xt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,Wt=!!S.map,me=!!S.matcap,O=!!B,z=!!S.aoMap,lt=!!S.lightMap,at=!!S.bumpMap,rt=!!S.normalMap,St=!!S.displacementMap,tt=!!S.emissiveMap,ct=!!S.metalnessMap,wt=!!S.roughnessMap,bt=S.anisotropy>0,P=S.clearcoat>0,A=S.dispersion>0,G=S.iridescence>0,$=S.sheen>0,et=S.transmission>0,K=bt&&!!S.anisotropyMap,pt=P&&!!S.clearcoatMap,it=P&&!!S.clearcoatNormalMap,vt=P&&!!S.clearcoatRoughnessMap,Ct=G&&!!S.iridescenceMap,nt=G&&!!S.iridescenceThicknessMap,ft=$&&!!S.sheenColorMap,Ot=$&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,ut=!!S.specularColorMap,Ut=!!S.specularIntensityMap,V=et&&!!S.transmissionMap,gt=et&&!!S.thicknessMap,Tt=!!S.gradientMap,kt=!!S.alphaMap,yt=S.alphaTest>0,ht=!!S.alphaHash,Ht=!!S.extensions,ee=Fi;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Re={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:Lt,defines:S.defines,customVertexShaderID:qt,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:xt,instancingColor:xt&&F.instanceColor!==null,instancingMorph:xt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:me,envMap:O,envMapMode:O&&B.mapping,envMapCubeUVHeight:N,aoMap:z,lightMap:lt,bumpMap:at,normalMap:rt,displacementMap:p&&St,emissiveMap:tt,normalMapObjectSpace:rt&&S.normalMapType===ff,normalMapTangentSpace:rt&&S.normalMapType===Wc,metalnessMap:ct,roughnessMap:wt,anisotropy:bt,anisotropyMap:K,clearcoat:P,clearcoatMap:pt,clearcoatNormalMap:it,clearcoatRoughnessMap:vt,dispersion:A,iridescence:G,iridescenceMap:Ct,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:ft,sheenRoughnessMap:Ot,specularMap:Nt,specularColorMap:ut,specularIntensityMap:Ut,transmission:et,transmissionMap:V,thicknessMap:gt,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:kt,alphaTest:yt,alphaHash:ht,combine:S.combine,mapUv:Wt&&x(S.map.channel),aoMapUv:z&&x(S.aoMap.channel),lightMapUv:lt&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:rt&&x(S.normalMap.channel),displacementMapUv:St&&x(S.displacementMap.channel),emissiveMapUv:tt&&x(S.emissiveMap.channel),metalnessMapUv:ct&&x(S.metalnessMap.channel),roughnessMapUv:wt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(S.sheenRoughnessMap.channel),specularMapUv:Nt&&x(S.specularMap.channel),specularColorMapUv:ut&&x(S.specularColorMap.channel),specularIntensityMapUv:Ut&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:kt&&x(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(rt||bt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Wt||kt),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ie,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)T.push(I),T.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(T,S),M(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function _(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function M(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let T=g[S.type],I;if(T){let C=di[T];I=Sf.clone(C.uniforms)}else I=S.uniforms;return I}function v(S,T){let I;for(let C=0,F=u.length;C<F;C++){let R=u[C];if(R.cacheKey===T){I=R,++I.usedTimes;break}}return I===void 0&&(I=new nv(i,T,S,r),u.push(I)),I}function b(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:E}}function rv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,f,g,x,m){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=m),t++,h}function a(d,p,f,g,x,m){let h=o(d,p,f,g,x,m);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):e.push(h)}function l(d,p,f,g,x,m){let h=o(d,p,f,g,x,m);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,p){e.length>1&&e.sort(d||ov),n.length>1&&n.sort(p||qf),s.length>1&&s.sort(p||qf)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function av(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new It};break;case"SpotLight":e={position:new k,direction:new k,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new cv,e=lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new re,o=new re;function a(c){let u=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,h=0,_=0,M=0,y=0,v=0,b=0,w=0;c.sort(uv);for(let S=0,T=c.length;S<T;S++){let I=c[S],C=I.color,F=I.intensity,R=I.distance,L=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=C.r*F,d+=C.g*F,p+=C.b*F;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],F);w++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,N=e.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=D,f++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(C).multiplyScalar(F),D.distance=R,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[x]=D;let B=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,B.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=B.matrix,I.castShadow){let N=e.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=L,y++}x++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(C).multiplyScalar(F),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=D,m++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let B=I.shadow,N=e.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=D,g++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(F),D.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[h]=D,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==h||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==y||E.numSpotMaps!==v||E.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=h,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=y,E.numSpotMaps=v,E.numLightProbes=w,n.version=hv++)}function l(c,u){let d=0,p=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,_=c.length;h<_;h++){let M=c[h];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let t=new fv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zf(i),t.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(i,t,e){let n=new ar,s=new Dt,r=new Dt,o=new de,a=new Va({depthPacking:uf}),l=new Ga,c={},u=e.maxTextureSize,d={[Ri]:on,[on]:Ri,[ie]:ie},p=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let h=this.type;this.render=function(b,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ui),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=h!==ui&&this.type===ui,R=h===ui&&this.type!==ui;for(let L=0,D=b.length;L<D;L++){let B=b[L],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Z=N.getFrameExtents();if(s.multiply(Z),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,N.mapSize.y=r.y)),N.map===null||F===!0||R===!0){let st=this.type!==ui?{minFilter:hn,magFilter:hn}:{};N.map!==null&&N.map.dispose(),N.map=new bn(s.x,s.y,st),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let W=N.getViewportCount();for(let st=0;st<W;st++){let dt=N.getViewport(st);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),C.viewport(o),N.updateMatrices(B,st),n=N.getFrustum(),y(w,E,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===ui&&_(N,E),N.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,I)};function _(b,w){let E=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,E,p,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,E,f,x,null)}function M(b,w,E,S){let T=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=T.uuid,F=w.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let L=R[F];L===void 0&&(L=T.clone(),R[F]=L,w.addEventListener("dispose",v)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,S===ui?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:d[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=E}return T}function y(b,w,E,S,T){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===ui)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=t.update(b),R=b.material;if(Array.isArray(R)){let L=F.groups;for(let D=0,B=L.length;D<B;D++){let N=L[D],Z=R[N.materialIndex];if(Z&&Z.visible){let W=M(b,Z,S,T);b.onBeforeShadow(i,b,w,E,F,W,N),i.renderBufferDirect(E,null,F,W,b,N),b.onAfterShadow(i,b,w,E,F,W,N)}}}else if(R.visible){let L=M(b,R,S,T);b.onBeforeShadow(i,b,w,E,F,L,null),i.renderBufferDirect(E,null,F,L,b,null),b.onAfterShadow(i,b,w,E,F,L,null)}}let C=b.children;for(let F=0,R=C.length;F<R;F++)y(C[F],w,E,S,T)}function v(b){b.target.removeEventListener("dispose",v);for(let E in c){let S=c[E],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var xv={[Qa]:tc,[ec]:sc,[nc]:rc,[fs]:ic,[tc]:Qa,[sc]:ec,[rc]:nc,[ic]:fs};function vv(i,t){function e(){let V=!1,gt=new de,Tt=null,kt=new de(0,0,0,0);return{setMask:function(yt){Tt!==yt&&!V&&(i.colorMask(yt,yt,yt,yt),Tt=yt)},setLocked:function(yt){V=yt},setClear:function(yt,ht,Ht,ee,Re){Re===!0&&(yt*=ee,ht*=ee,Ht*=ee),gt.set(yt,ht,Ht,ee),kt.equals(gt)===!1&&(i.clearColor(yt,ht,Ht,ee),kt.copy(gt))},reset:function(){V=!1,Tt=null,kt.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,Tt=null,kt=null,yt=null;return{setReversed:function(ht){if(gt!==ht){let Ht=t.get("EXT_clip_control");ht?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),gt=ht;let ee=yt;yt=null,this.setClear(ee)}},getReversed:function(){return gt},setTest:function(ht){ht?ot(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ht){Tt!==ht&&!V&&(i.depthMask(ht),Tt=ht)},setFunc:function(ht){if(gt&&(ht=xv[ht]),kt!==ht){switch(ht){case Qa:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=ht}},setLocked:function(ht){V=ht},setClear:function(ht){yt!==ht&&(gt&&(ht=1-ht),i.clearDepth(ht),yt=ht)},reset:function(){V=!1,Tt=null,kt=null,yt=null,gt=!1}}}function s(){let V=!1,gt=null,Tt=null,kt=null,yt=null,ht=null,Ht=null,ee=null,Re=null;return{setTest:function(ge){V||(ge?ot(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ge){gt!==ge&&!V&&(i.stencilMask(ge),gt=ge)},setFunc:function(ge,yi,ai){(Tt!==ge||kt!==yi||yt!==ai)&&(i.stencilFunc(ge,yi,ai),Tt=ge,kt=yi,yt=ai)},setOp:function(ge,yi,ai){(ht!==ge||Ht!==yi||ee!==ai)&&(i.stencilOp(ge,yi,ai),ht=ge,Ht=yi,ee=ai)},setLocked:function(ge){V=ge},setClear:function(ge){Re!==ge&&(i.clearStencil(ge),Re=ge)},reset:function(){V=!1,gt=null,Tt=null,kt=null,yt=null,ht=null,Ht=null,ee=null,Re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},p=new WeakMap,f=[],g=null,x=!1,m=null,h=null,_=null,M=null,y=null,v=null,b=null,w=new It(0,0,0),E=0,S=!1,T=null,I=null,C=null,F=null,R=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=B>=2);let Z=null,W={},st=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Et=new de().fromArray(st),Lt=new de().fromArray(dt);function qt(V,gt,Tt,kt){let yt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(V,ht),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Tt;Ht++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(gt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return ht}let H={};H[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(fs),at(!1),rt(uh),ot(i.CULL_FACE),z(Ui);function ot(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function At(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function xt(V,gt){return d[V]!==gt?(i.bindFramebuffer(V,gt),d[V]=gt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=gt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Mt(V,gt){let Tt=f,kt=!1;if(V){Tt=p.get(gt),Tt===void 0&&(Tt=[],p.set(gt,Tt));let yt=V.textures;if(Tt.length!==yt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ht=yt.length;ht<Ht;ht++)Tt[ht]=i.COLOR_ATTACHMENT0+ht;Tt.length=yt.length,kt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Tt)}function Wt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let me={[$i]:i.FUNC_ADD,[F0]:i.FUNC_SUBTRACT,[B0]:i.FUNC_REVERSE_SUBTRACT};me[O0]=i.MIN,me[k0]=i.MAX;let O={[z0]:i.ZERO,[V0]:i.ONE,[G0]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[Z0]:i.SRC_ALPHA_SATURATE,[q0]:i.DST_COLOR,[W0]:i.DST_ALPHA,[H0]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[Y0]:i.ONE_MINUS_DST_COLOR,[X0]:i.ONE_MINUS_DST_ALPHA,[$0]:i.CONSTANT_COLOR,[J0]:i.ONE_MINUS_CONSTANT_COLOR,[K0]:i.CONSTANT_ALPHA,[j0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(V,gt,Tt,kt,yt,ht,Ht,ee,Re,ge){if(V===Ui){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),V!==N0){if(V!==m||ge!==S){if((h!==$i||y!==$i)&&(i.blendEquation(i.FUNC_ADD),h=$i,y=$i),ge)switch(V){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,M=null,v=null,b=null,w.set(0,0,0),E=0,m=V,S=ge}return}yt=yt||gt,ht=ht||Tt,Ht=Ht||kt,(gt!==h||yt!==y)&&(i.blendEquationSeparate(me[gt],me[yt]),h=gt,y=yt),(Tt!==_||kt!==M||ht!==v||Ht!==b)&&(i.blendFuncSeparate(O[Tt],O[kt],O[ht],O[Ht]),_=Tt,M=kt,v=ht,b=Ht),(ee.equals(w)===!1||Re!==E)&&(i.blendColor(ee.r,ee.g,ee.b,Re),w.copy(ee),E=Re),m=V,S=!1}function lt(V,gt){V.side===ie?At(i.CULL_FACE):ot(i.CULL_FACE);let Tt=V.side===on;gt&&(Tt=!Tt),at(Tt),V.blending===us&&V.transparent===!1?z(Ui):z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let kt=V.stencilWrite;a.setTest(kt),kt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function rt(V){V!==D0?(ot(i.CULL_FACE),V!==I&&(V===uh?i.cullFace(i.BACK):V===L0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=V}function St(V){V!==C&&(D&&i.lineWidth(V),C=V)}function tt(V,gt,Tt){V?(ot(i.POLYGON_OFFSET_FILL),(F!==gt||R!==Tt)&&(i.polygonOffset(gt,Tt),F=gt,R=Tt)):At(i.POLYGON_OFFSET_FILL)}function ct(V){V?ot(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function wt(V){V===void 0&&(V=i.TEXTURE0+L-1),Z!==V&&(i.activeTexture(V),Z=V)}function bt(V,gt,Tt){Tt===void 0&&(Z===null?Tt=i.TEXTURE0+L-1:Tt=Z);let kt=W[Tt];kt===void 0&&(kt={type:void 0,texture:void 0},W[Tt]=kt),(kt.type!==V||kt.texture!==gt)&&(Z!==Tt&&(i.activeTexture(Tt),Z=Tt),i.bindTexture(V,gt||H[V]),kt.type=V,kt.texture=gt)}function P(){let V=W[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(V){Et.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Et.copy(V))}function Ot(V){Lt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Lt.copy(V))}function Nt(V,gt){let Tt=c.get(gt);Tt===void 0&&(Tt=new WeakMap,c.set(gt,Tt));let kt=Tt.get(V);kt===void 0&&(kt=i.getUniformBlockIndex(gt,V.name),Tt.set(V,kt))}function ut(V,gt){let kt=c.get(gt).get(V);l.get(gt)!==kt&&(i.uniformBlockBinding(gt,kt,V.__bindingPointIndex),l.set(gt,kt))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,W={},d={},p=new WeakMap,f=[],g=null,x=!1,m=null,h=null,_=null,M=null,y=null,v=null,b=null,w=new It(0,0,0),E=0,S=!1,T=null,I=null,C=null,F=null,R=null,Et.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:At,bindFramebuffer:xt,drawBuffers:Mt,useProgram:Wt,setBlending:z,setMaterial:lt,setFlipSided:at,setCullFace:rt,setLineWidth:St,setPolygonOffset:tt,setScissorTest:ct,activeTexture:wt,bindTexture:bt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:Ct,texImage3D:nt,updateUBOMapping:Nt,uniformBlockBinding:ut,texStorage2D:it,texStorage3D:vt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:K,compressedTexSubImage3D:pt,scissor:ft,viewport:Ot,reset:Ut}}function yv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return f?new OffscreenCanvas(P,A):tr("canvas")}function x(P,A,G){let $=1,et=bt(P);if((et.width>G||et.height>G)&&($=G/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor($*et.width),pt=Math.floor($*et.height);d===void 0&&(d=g(K,pt));let it=A?g(K,pt):d;return it.width=K,it.height=pt,it.getContext("2d").drawImage(P,0,0,K,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+pt+")."),it}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function h(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,A,G,$,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=A;if(A===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),A===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),A===i.RGBA){let pt=et?Zr:he.getTransfer($);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=pt===_e?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(P,A){let G;return P?A===null||A===ts||A===dr?G=i.DEPTH24_STENCIL8:A===ei?G=i.DEPTH32F_STENCIL8:A===ur&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===dr?G=i.DEPTH_COMPONENT24:A===ei?G=i.DEPTH_COMPONENT32F:A===ur&&(G=i.DEPTH_COMPONENT16),G}function v(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==sn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function b(P){let A=P.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&u.delete(A)}function w(P){let A=P.target;A.removeEventListener("dispose",w),T(A)}function E(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,$=p.get(G);if($){let et=$[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys($).length===0&&p.delete(G)}n.remove(P)}function S(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let G=P.source,$=p.get(G);delete $[A.__cacheKey],o.memory.textures--}function T(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let et=0;et<A.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[$][et]);else i.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)i.deleteFramebuffer(A.__webglFramebuffer[$]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=P.textures;for(let $=0,et=G.length;$<et;$++){let K=n.get(G[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(P)}let I=0;function C(){I=0}function F(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function R(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function L(P,A){let G=n.get(P);if(P.isVideoTexture&&ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function D(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){H(G,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function B(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){H(G,P,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function N(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){ot(G,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Z={[In]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},W={[hn]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[cc]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},st={[df]:i.NEVER,[yf]:i.ALWAYS,[pf]:i.LESS,[bh]:i.LEQUAL,[mf]:i.EQUAL,[vf]:i.GEQUAL,[gf]:i.GREATER,[xf]:i.NOTEQUAL};function dt(P,A){if(A.type===ei&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===sn||A.magFilter===cc||A.magFilter===wo||A.magFilter===fi||A.minFilter===sn||A.minFilter===cc||A.minFilter===wo||A.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,W[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,W[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,st[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hn||A.minFilter!==wo&&A.minFilter!==fi||A.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Et(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",b));let $=A.source,et=p.get($);et===void 0&&(et={},p.set($,et));let K=R(A);if(K!==P.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[K].usedTimes++;let pt=et[P.__cacheKey];pt!==void 0&&(et[P.__cacheKey].usedTimes--,pt.usedTimes===0&&S(A)),P.__cacheKey=K,P.__webglTexture=et[K].texture}return G}function Lt(P,A,G){return Math.floor(Math.floor(P/G)/A)}function qt(P,A,G,$){let K=P.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,$,A.data);else{K.sort((nt,ft)=>nt.start-ft.start);let pt=0;for(let nt=1;nt<K.length;nt++){let ft=K[pt],Ot=K[nt],Nt=ft.start+ft.count,ut=Lt(Ot.start,A.width,4),Ut=Lt(ft.start,A.width,4);Ot.start<=Nt+1&&ut===Ut&&Lt(Ot.start+Ot.count-1,A.width,4)===ut?ft.count=Math.max(ft.count,Ot.start+Ot.count-ft.start):(++pt,K[pt]=Ot)}K.length=pt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),vt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let nt=0,ft=K.length;nt<ft;nt++){let Ot=K[nt],Nt=Math.floor(Ot.start/4),ut=Math.ceil(Ot.count/4),Ut=Nt%A.width,V=Math.floor(Nt/A.width),gt=ut,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Ut,V,gt,Tt,G,$,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function H(P,A,G){let $=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=i.TEXTURE_3D);let et=Et(P,A),K=A.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+G);let pt=n.get(K);if(K.version!==pt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let it=he.getPrimaries(he.workingColorSpace),vt=A.colorSpace===Bi?null:he.getPrimaries(A.colorSpace),Ct=A.colorSpace===Bi||it===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let nt=x(A.image,!1,s.maxTextureSize);nt=wt(A,nt);let ft=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),Nt=M(A.internalFormat,ft,Ot,A.colorSpace,A.isVideoTexture);dt($,A);let ut,Ut=A.mipmaps,V=A.isVideoTexture!==!0,gt=pt.__version===void 0||et===!0,Tt=K.dataReady,kt=v(A,nt);if(A.isDepthTexture)Nt=y(A.format===pr,A.type),gt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,ft,Ot,null));else if(A.isDataTexture)if(Ut.length>0){V&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,Nt,Ut[0].width,Ut[0].height);for(let yt=0,ht=Ut.length;yt<ht;yt++)ut=Ut[yt],V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ut.width,ut.height,ft,Ot,ut.data):e.texImage2D(i.TEXTURE_2D,yt,Nt,ut.width,ut.height,0,ft,Ot,ut.data);A.generateMipmaps=!1}else V?(gt&&e.texStorage2D(i.TEXTURE_2D,kt,Nt,nt.width,nt.height),Tt&&qt(A,nt,ft,Ot)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,ft,Ot,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Nt,Ut[0].width,Ut[0].height,nt.depth);for(let yt=0,ht=Ut.length;yt<ht;yt++)if(ut=Ut[yt],A.format!==Vn)if(ft!==null)if(V){if(Tt)if(A.layerUpdates.size>0){let Ht=Ih(ut.width,ut.height,A.format,A.type);for(let ee of A.layerUpdates){let Re=ut.data.subarray(ee*Ht/ut.data.BYTES_PER_ELEMENT,(ee+1)*Ht/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,ee,ut.width,ut.height,1,ft,Re)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ut.width,ut.height,nt.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Nt,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ut.width,ut.height,nt.depth,ft,Ot,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Nt,ut.width,ut.height,nt.depth,0,ft,Ot,ut.data)}else{V&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,Nt,Ut[0].width,Ut[0].height);for(let yt=0,ht=Ut.length;yt<ht;yt++)ut=Ut[yt],A.format!==Vn?ft!==null?V?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Nt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ut.width,ut.height,ft,Ot,ut.data):e.texImage2D(i.TEXTURE_2D,yt,Nt,ut.width,ut.height,0,ft,Ot,ut.data)}else if(A.isDataArrayTexture)if(V){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Nt,nt.width,nt.height,nt.depth),Tt)if(A.layerUpdates.size>0){let yt=Ih(nt.width,nt.height,A.format,A.type);for(let ht of A.layerUpdates){let Ht=nt.data.subarray(ht*yt/nt.data.BYTES_PER_ELEMENT,(ht+1)*yt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,nt.width,nt.height,1,ft,Ot,Ht)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Ot,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,ft,Ot,nt.data);else if(A.isData3DTexture)V?(gt&&e.texStorage3D(i.TEXTURE_3D,kt,Nt,nt.width,nt.height,nt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Ot,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,ft,Ot,nt.data);else if(A.isFramebufferTexture){if(gt)if(V)e.texStorage2D(i.TEXTURE_2D,kt,Nt,nt.width,nt.height);else{let yt=nt.width,ht=nt.height;for(let Ht=0;Ht<kt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Nt,yt,ht,0,ft,Ot,null),yt>>=1,ht>>=1}}else if(Ut.length>0){if(V&&gt){let yt=bt(Ut[0]);e.texStorage2D(i.TEXTURE_2D,kt,Nt,yt.width,yt.height)}for(let yt=0,ht=Ut.length;yt<ht;yt++)ut=Ut[yt],V?Tt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ft,Ot,ut):e.texImage2D(i.TEXTURE_2D,yt,Nt,ft,Ot,ut);A.generateMipmaps=!1}else if(V){if(gt){let yt=bt(nt);e.texStorage2D(i.TEXTURE_2D,kt,Nt,yt.width,yt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ot,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,ft,Ot,nt);m(A)&&h($),pt.__version=K.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ot(P,A,G){if(A.image.length!==6)return;let $=Et(P,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let K=n.get(et);if(et.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let pt=he.getPrimaries(he.workingColorSpace),it=A.colorSpace===Bi?null:he.getPrimaries(A.colorSpace),vt=A.colorSpace===Bi||pt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let ht=0;ht<6;ht++)!Ct&&!nt?ft[ht]=x(A.image[ht],!0,s.maxCubemapSize):ft[ht]=nt?A.image[ht].image:A.image[ht],ft[ht]=wt(A,ft[ht]);let Ot=ft[0],Nt=r.convert(A.format,A.colorSpace),ut=r.convert(A.type),Ut=M(A.internalFormat,Nt,ut,A.colorSpace),V=A.isVideoTexture!==!0,gt=K.__version===void 0||$===!0,Tt=et.dataReady,kt=v(A,Ot);dt(i.TEXTURE_CUBE_MAP,A);let yt;if(Ct){V&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ut,Ot.width,Ot.height);for(let ht=0;ht<6;ht++){yt=ft[ht].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let ee=yt[Ht];A.format!==Vn?Nt!==null?V?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ee.width,ee.height,Nt,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,Ut,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,0,0,ee.width,ee.height,Nt,ut,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht,Ut,ee.width,ee.height,0,Nt,ut,ee.data)}}}else{if(yt=A.mipmaps,V&&gt){yt.length>0&&kt++;let ht=bt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ut,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(nt){V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ft[ht].width,ft[ht].height,Nt,ut,ft[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ut,ft[ht].width,ft[ht].height,0,Nt,ut,ft[ht].data);for(let Ht=0;Ht<yt.length;Ht++){let Re=yt[Ht].image[ht].image;V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,Re.width,Re.height,Nt,ut,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,Ut,Re.width,Re.height,0,Nt,ut,Re.data)}}else{V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Nt,ut,ft[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ut,Nt,ut,ft[ht]);for(let Ht=0;Ht<yt.length;Ht++){let ee=yt[Ht];V?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,0,0,Nt,ut,ee.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ht+1,Ut,Nt,ut,ee.image[ht])}}}m(A)&&h(i.TEXTURE_CUBE_MAP),K.__version=et.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function At(P,A,G,$,et,K){let pt=r.convert(G.format,G.colorSpace),it=r.convert(G.type),vt=M(G.internalFormat,pt,it,G.colorSpace),Ct=n.get(A),nt=n.get(G);if(nt.__renderTarget=A,!Ct.__hasExternalTextures){let ft=Math.max(1,A.width>>K),Ot=Math.max(1,A.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,vt,ft,Ot,A.depth,0,pt,it,null):e.texImage2D(et,K,vt,ft,Ot,0,pt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,nt.__webglTexture,0,St(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let $=A.depthTexture,et=$&&$.isDepthTexture?$.type:null,K=y(A.stencilBuffer,et),pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=St(A);tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,K,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,P)}else{let $=A.textures;for(let et=0;et<$.length;et++){let K=$[et],pt=r.convert(K.format,K.colorSpace),it=r.convert(K.type),vt=M(K.internalFormat,pt,it,K.colorSpace),Ct=St(A);G&&tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,vt,A.width,A.height):tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let et=$.__webglTexture,K=St(A);if(A.depthTexture.format===js)tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(A.depthTexture.format===pr)tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Wt(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=$}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?Mt(A.__webglFramebuffer[0],P):Mt(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=i.createRenderbuffer(),xt(A.__webglDepthbuffer[$],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),xt(A.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,A,G){let $=n.get(P);A!==void 0&&At($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Wt(P)}function O(P){let A=P.texture,G=n.get(P),$=n.get(A);P.addEventListener("dispose",w);let et=P.textures,K=P.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=A.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[it]=[];for(let vt=0;vt<A.mipmaps.length;vt++)G.__webglFramebuffer[it][vt]=i.createFramebuffer()}else G.__webglFramebuffer[it]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)G.__webglFramebuffer[it]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let it=0,vt=et.length;it<vt;it++){let Ct=n.get(et[it]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let it=0;it<et.length;it++){let vt=et[it];G.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[it]);let Ct=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),ft=M(vt.internalFormat,Ct,nt,vt.colorSpace,P.isXRRenderTarget===!0),Ot=St(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ft,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,G.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),dt(i.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)At(G.__webglFramebuffer[it][vt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt);else At(G.__webglFramebuffer[it],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(A)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let it=0,vt=et.length;it<vt;it++){let Ct=et[it],nt=n.get(Ct),ft=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),dt(ft,Ct),At(G.__webglFramebuffer,P,Ct,i.COLOR_ATTACHMENT0+it,ft,0),m(Ct)&&h(ft)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,$.__webglTexture),dt(it,A),A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)At(G.__webglFramebuffer[vt],P,A,i.COLOR_ATTACHMENT0,it,vt);else At(G.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,it,0);m(A)&&h(it),e.unbindTexture()}P.depthBuffer&&Wt(P)}function z(P){let A=P.textures;for(let G=0,$=A.length;G<$;G++){let et=A[G];if(m(et)){let K=_(P),pt=n.get(et).__webglTexture;e.bindTexture(K,pt),h(K),e.unbindTexture()}}}let lt=[],at=[];function rt(P){if(P.samples>0){if(tt(P)===!1){let A=P.textures,G=P.width,$=P.height,et=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(P),it=A.length>1;if(it)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let vt=P.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Ct]);let nt=n.get(A[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,et,i.NEAREST),l===!0&&(lt.length=0,at.length=0,lt.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(lt.push(K),at.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Ct]);let nt=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function St(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function wt(P,A){let G=P.colorSpace,$=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ds&&G!==Bi&&(he.getTransfer(G)===_e?($!==Vn||et!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=me,this.setupRenderTarget=O,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=tt}function _v(i,t){function e(n,s=Bi){let r,o=he.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===_h)return i.RGB;if(n===Vn)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===To||n===Eo||n===Ao||n===Co)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===Mc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===Oc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Vc||n===Gc||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Mv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Hh,h={},_=e.getContextAttributes(),M=null,y=null,v=[],b=[],w=new Dt,E=null,S=new We;S.viewport=new de;let T=new We;T.viewport=new de;let I=[S,T],C=new ja,F=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ot=v[H];return ot===void 0&&(ot=new ir,v[H]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(H){let ot=v[H];return ot===void 0&&(ot=new ir,v[H]=ot),ot.getGripSpace()},this.getHand=function(H){let ot=v[H];return ot===void 0&&(ot=new ir,v[H]=ot),ot.getHandSpace()};function L(H){let ot=b.indexOf(H.inputSource);if(ot===-1)return;let At=v[ot];At!==void 0&&(At.update(H.inputSource,H.frame,c||o),At.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let H=0;H<v.length;H++){let ot=b[H];ot!==null&&(b[H]=null,v[H].disconnect(ot))}F=null,R=null,m.reset();for(let H in h)delete h[H];t.setRenderTarget(M),f=null,p=null,d=null,s=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,xt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?pr:js,xt=_.stencil?dr:ts);let Wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new bn(p.textureWidth,p.textureHeight,{format:Vn,type:ti,depthTexture:new ao(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(H){for(let ot=0;ot<H.removed.length;ot++){let At=H.removed[ot],xt=b.indexOf(At);xt>=0&&(b[xt]=null,v[xt].disconnect(At))}for(let ot=0;ot<H.added.length;ot++){let At=H.added[ot],xt=b.indexOf(At);if(xt===-1){for(let Wt=0;Wt<v.length;Wt++)if(Wt>=b.length){b.push(At),xt=Wt;break}else if(b[Wt]===null){b[Wt]=At,xt=Wt;break}if(xt===-1)break}let Mt=v[xt];Mt&&Mt.connect(At)}}let N=new k,Z=new k;function W(H,ot,At){N.setFromMatrixPosition(ot.matrixWorld),Z.setFromMatrixPosition(At.matrixWorld);let xt=N.distanceTo(Z),Mt=ot.projectionMatrix.elements,Wt=At.projectionMatrix.elements,me=Mt[14]/(Mt[10]-1),O=Mt[14]/(Mt[10]+1),z=(Mt[9]+1)/Mt[5],lt=(Mt[9]-1)/Mt[5],at=(Mt[8]-1)/Mt[0],rt=(Wt[8]+1)/Wt[0],St=me*at,tt=me*rt,ct=xt/(-at+rt),wt=ct*-at;if(ot.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(wt),H.translateZ(ct),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Mt[10]===-1)H.projectionMatrix.copy(ot.projectionMatrix),H.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let bt=me+ct,P=O+ct,A=St-wt,G=tt+(xt-wt),$=z*O/P*bt,et=lt*O/P*bt;H.projectionMatrix.makePerspective(A,G,$,et,bt,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function st(H,ot){ot===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ot.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ot=H.near,At=H.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(At=m.depthFar)),C.near=T.near=S.near=ot,C.far=T.far=S.far=At,(F!==C.near||R!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,R=C.far),C.layers.mask=H.layers.mask|6,S.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let xt=H.parent,Mt=C.cameras;st(C,xt);for(let Wt=0;Wt<Mt.length;Wt++)st(Mt[Wt],xt);Mt.length===2?W(C,S,T):C.projectionMatrix.copy(S.projectionMatrix),dt(H,C,xt)};function dt(H,ot,At){At===null?H.matrix.copy(ot.matrixWorld):(H.matrix.copy(At.matrixWorld),H.matrix.invert(),H.matrix.multiply(ot.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ot.projectionMatrix),H.projectionMatrixInverse.copy(ot.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Qs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return h[H]};let Et=null;function Lt(H,ot){if(u=ot.getViewerPose(c||o),g=ot,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let xt=!1;At.length!==C.cameras.length&&(C.cameras.length=0,xt=!0);for(let O=0;O<At.length;O++){let z=At[O],lt=null;if(f!==null)lt=f.getViewport(z);else{let rt=d.getViewSubImage(p,z);lt=rt.viewport,O===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let at=I[O];at===void 0&&(at=new We,at.layers.enable(O),at.viewport=new de,I[O]=at),at.matrix.fromArray(z.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(z.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(lt.x,lt.y,lt.width,lt.height),O===0&&(C.matrix.copy(at.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xt===!0&&C.cameras.push(at)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let O=d.getDepthInformation(At[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let O=0;O<At.length;O++){let z=At[O].camera;if(z){let lt=h[z];lt||(lt=new co,h[z]=lt);let at=d.getCameraImage(z);lt.sourceTexture=at}}}}for(let At=0;At<v.length;At++){let xt=b[At],Mt=v[At];xt!==null&&Mt!==void 0&&Mt.update(xt,ot,c||o)}Et&&Et(H,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let qt=new $f;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(H){Et=H},this.dispose=function(){}}},bs=new On,Sv=new re;function wv(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Eh(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,M,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,y)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,_,M):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===on&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===on&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let _=t.get(h),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(bs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=M*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,_){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",m));let v=M.program;n.updateUBOMapping(_,v);let b=t.render.frame;r[_.id]!==b&&(p(_),r[_.id]=b)}function u(_){let M=d();_.__bindingPointIndex=M;let y=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let M=s[_.id],y=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,w=y.length;b<w;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,T=E.length;S<T;S++){let I=E[S];if(f(I,b,S,v)===!0){let C=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],R=0;for(let L=0;L<F.length;L++){let D=F[L],B=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,C+R,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,y,v){let b=_.value,w=M+"_"+y;if(v[w]===void 0)return typeof b=="number"||typeof b=="boolean"?v[w]=b:v[w]=b.clone(),!0;{let E=v[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return v[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(_){let M=_.uniforms,y=0,v=16;for(let w=0,E=M.length;w<E;w++){let S=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,I=S.length;T<I;T++){let C=S[T],F=Array.isArray(C.value)?C.value:[C.value];for(let R=0,L=F.length;R<L;R++){let D=F[R],B=x(D),N=y%v,Z=N%B.boundary,W=N+Z;y+=Z,W!==0&&v-W<B.storage&&(y+=v-W),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=B.storage}}}let b=y%v;return b>0&&(y+=v-b),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var $c=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,v=!1;this._outputColorSpace=ye;let b=0,w=0,E=null,S=-1,T=null,I=new de,C=new de,F=null,R=new It(0),L=0,D=e.width,B=e.height,N=1,Z=null,W=null,st=new de(0,0,D,B),dt=new de(0,0,D,B),Et=!1,Lt=new ar,qt=!1,H=!1,ot=new re,At=new k,xt=new de,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function me(){return E===null?N:1}let O=n;function z(U,X){return e.getContext(U,X)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let X="webgl2";if(O=z(X,U),O===null)throw z(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let lt,at,rt,St,tt,ct,wt,bt,P,A,G,$,et,K,pt,it,vt,Ct,nt,ft,Ot,Nt,ut,Ut;function V(){lt=new Hx(O),lt.init(),Nt=new _v(O,lt),at=new Fx(O,lt,t,Nt),rt=new vv(O,lt),at.reversedDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),St=new qx(O),tt=new rv,ct=new yv(O,lt,rt,tt,at,Nt,St),wt=new Ox(y),bt=new Gx(y),P=new jm(O),ut=new Ux(O,P),A=new Wx(O,P,St,ut),G=new Zx(O,A,P,St),nt=new Yx(O,at,ct),it=new Bx(tt),$=new sv(y,wt,bt,lt,at,ut,it),et=new wv(y,tt),K=new av,pt=new dv(lt),Ct=new Lx(y,wt,bt,rt,G,f,l),vt=new gv(y,G,at),Ut=new Tv(O,St,at,rt),ft=new Nx(O,lt,St),Ot=new Xx(O,lt,St),St.programs=$.programs,y.capabilities=at,y.extensions=lt,y.properties=tt,y.renderLists=K,y.shadowMap=vt,y.state=rt,y.info=St}V();let gt=new Wh(y,O);this.xr=gt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=lt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=lt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(D,B,!1))},this.getSize=function(U){return U.set(D,B)},this.setSize=function(U,X,j=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,B=X,e.width=Math.floor(U*N),e.height=Math.floor(X*N),j===!0&&(e.style.width=U+"px",e.style.height=X+"px"),this.setViewport(0,0,U,X)},this.getDrawingBufferSize=function(U){return U.set(D*N,B*N).floor()},this.setDrawingBufferSize=function(U,X,j){D=U,B=X,N=j,e.width=Math.floor(U*j),e.height=Math.floor(X*j),this.setViewport(0,0,U,X)},this.getCurrentViewport=function(U){return U.copy(I)},this.getViewport=function(U){return U.copy(st)},this.setViewport=function(U,X,j,Q){U.isVector4?st.set(U.x,U.y,U.z,U.w):st.set(U,X,j,Q),rt.viewport(I.copy(st).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(dt)},this.setScissor=function(U,X,j,Q){U.isVector4?dt.set(U.x,U.y,U.z,U.w):dt.set(U,X,j,Q),rt.scissor(C.copy(dt).multiplyScalar(N).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(U){rt.setScissorTest(Et=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){W=U},this.getClearColor=function(U){return U.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(U=!0,X=!0,j=!0){let Q=0;if(U){let Y=!1;if(E!==null){let _t=E.texture.format;Y=_t===mc||_t===pc||_t===dc}if(Y){let _t=E.texture.type,Pt=_t===ti||_t===ts||_t===ur||_t===dr||_t===hc||_t===uc,Gt=Ct.getClearColor(),Ft=Ct.getClearAlpha(),Kt=Gt.r,Qt=Gt.g,Yt=Gt.b;Pt?(g[0]=Kt,g[1]=Qt,g[2]=Yt,g[3]=Ft,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Kt,x[1]=Qt,x[2]=Yt,x[3]=Ft,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}X&&(Q|=O.DEPTH_BUFFER_BIT),j&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ct.dispose(),K.dispose(),pt.dispose(),tt.dispose(),wt.dispose(),bt.dispose(),G.dispose(),ut.dispose(),Ut.dispose(),$.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ai),gt.removeEventListener("sessionend",pu),ns.stop()};function Tt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let U=St.autoReset,X=vt.enabled,j=vt.autoUpdate,Q=vt.needsUpdate,Y=vt.type;V(),St.autoReset=U,vt.enabled=X,vt.autoUpdate=j,vt.needsUpdate=Q,vt.type=Y}function yt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ht(U){let X=U.target;X.removeEventListener("dispose",ht),Ht(X)}function Ht(U){ee(U),tt.remove(U)}function ee(U){let X=tt.get(U).programs;X!==void 0&&(X.forEach(function(j){$.releaseProgram(j)}),U.isShaderMaterial&&$.releaseShaderCache(U))}this.renderBufferDirect=function(U,X,j,Q,Y,_t){X===null&&(X=Mt);let Pt=Y.isMesh&&Y.matrixWorld.determinant()<0,Gt=Dp(U,X,j,Q,Y);rt.setMaterial(Q,Pt);let Ft=j.index,Kt=1;if(Q.wireframe===!0){if(Ft=A.getWireframeAttribute(j),Ft===void 0)return;Kt=2}let Qt=j.drawRange,Yt=j.attributes.position,le=Qt.start*Kt,be=(Qt.start+Qt.count)*Kt;_t!==null&&(le=Math.max(le,_t.start*Kt),be=Math.min(be,(_t.start+_t.count)*Kt)),Ft!==null?(le=Math.max(le,0),be=Math.min(be,Ft.count)):Yt!=null&&(le=Math.max(le,0),be=Math.min(be,Yt.count));let He=be-le;if(He<0||He===1/0)return;ut.setup(Y,Q,Gt,j,Ft);let Pe,Ee=ft;if(Ft!==null&&(Pe=P.get(Ft),Ee=Ot,Ee.setIndex(Pe)),Y.isMesh)Q.wireframe===!0?(rt.setLineWidth(Q.wireframeLinewidth*me()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(Y.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),rt.setLineWidth(Zt*me()),Y.isLineSegments?Ee.setMode(O.LINES):Y.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else Y.isPoints?Ee.setMode(O.POINTS):Y.isSprite&&Ee.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Zt=Y._multiDrawStarts,Oe=Y._multiDrawCounts,ue=Y._multiDrawCount,Tn=Ft?P.get(Ft).bytesPerElement:1,Is=tt.get(Q).currentProgram.getUniforms();for(let En=0;En<ue;En++)Is.setValue(O,"_gl_DrawID",En),Ee.render(Zt[En]/Tn,Oe[En])}else if(Y.isInstancedMesh)Ee.renderInstances(le,He,Y.count);else if(j.isInstancedBufferGeometry){let Zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Oe=Math.min(j.instanceCount,Zt);Ee.renderInstances(le,He,Oe)}else Ee.render(le,He)};function Re(U,X,j){U.transparent===!0&&U.side===ie&&U.forceSinglePass===!1?(U.side=on,U.needsUpdate=!0,Vo(U,X,j),U.side=Ri,U.needsUpdate=!0,Vo(U,X,j),U.side=ie):Vo(U,X,j)}this.compile=function(U,X,j=null){j===null&&(j=U),h=pt.get(j),h.init(X),M.push(h),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(h.pushLight(Y),Y.castShadow&&h.pushShadow(Y))}),U!==j&&U.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(h.pushLight(Y),Y.castShadow&&h.pushShadow(Y))}),h.setupLights();let Q=new Set;return U.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){let Gt=_t[Pt];Re(Gt,j,Y),Q.add(Gt)}else Re(_t,j,Y),Q.add(_t)}),h=M.pop(),Q},this.compileAsync=function(U,X,j=null){let Q=this.compile(U,X,j);return new Promise(Y=>{function _t(){if(Q.forEach(function(Pt){tt.get(Pt).currentProgram.isReady()&&Q.delete(Pt)}),Q.size===0){Y(U);return}setTimeout(_t,10)}lt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ge=null;function yi(U){ge&&ge(U)}function ai(){ns.stop()}function pu(){ns.start()}let ns=new $f;ns.setAnimationLoop(yi),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(U){ge=U,gt.setAnimationLoop(U),U===null?ns.stop():ns.start()},gt.addEventListener("sessionstart",ai),gt.addEventListener("sessionend",pu),this.render=function(U,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(X),X=gt.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,X,E),h=pt.get(U,M.length),h.init(X),M.push(h),ot.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Lt.setFromProjectionMatrix(ot,Kn,X.reversedDepth),H=this.localClippingEnabled,qt=it.init(this.clippingPlanes,H),m=K.get(U,_.length),m.init(),_.push(m),gt.enabled===!0&&gt.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&gl(_t,X,-1/0,y.sortObjects)}gl(U,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,W),Wt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Wt&&Ct.addToRenderList(m,U),this.info.render.frame++,qt===!0&&it.beginShadows();let j=h.state.shadowsArray;vt.render(j,U,X),qt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Y=m.transmissive;if(h.setupLights(),X.isArrayCamera){let _t=X.cameras;if(Y.length>0)for(let Pt=0,Gt=_t.length;Pt<Gt;Pt++){let Ft=_t[Pt];gu(Q,Y,U,Ft)}Wt&&Ct.render(U);for(let Pt=0,Gt=_t.length;Pt<Gt;Pt++){let Ft=_t[Pt];mu(m,U,Ft,Ft.viewport)}}else Y.length>0&&gu(Q,Y,U,X),Wt&&Ct.render(U),mu(m,U,X);E!==null&&w===0&&(ct.updateMultisampleRenderTarget(E),ct.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(y,U,X),ut.resetDefaultState(),S=-1,T=null,M.pop(),M.length>0?(h=M[M.length-1],qt===!0&&it.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function gl(U,X,j,Q){if(U.visible===!1)return;if(U.layers.test(X.layers)){if(U.isGroup)j=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(X);else if(U.isLight)h.pushLight(U),U.castShadow&&h.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Lt.intersectsSprite(U)){Q&&xt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ot);let Pt=G.update(U),Gt=U.material;Gt.visible&&m.push(U,Pt,Gt,j,xt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Lt.intersectsObject(U))){let Pt=G.update(U),Gt=U.material;if(Q&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),xt.copy(U.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),xt.copy(Pt.boundingSphere.center)),xt.applyMatrix4(U.matrixWorld).applyMatrix4(ot)),Array.isArray(Gt)){let Ft=Pt.groups;for(let Kt=0,Qt=Ft.length;Kt<Qt;Kt++){let Yt=Ft[Kt],le=Gt[Yt.materialIndex];le&&le.visible&&m.push(U,Pt,le,j,xt.z,Yt)}}else Gt.visible&&m.push(U,Pt,Gt,j,xt.z,null)}}let _t=U.children;for(let Pt=0,Gt=_t.length;Pt<Gt;Pt++)gl(_t[Pt],X,j,Q)}function mu(U,X,j,Q){let Y=U.opaque,_t=U.transmissive,Pt=U.transparent;h.setupLightsView(j),qt===!0&&it.setGlobalState(y.clippingPlanes,j),Q&&rt.viewport(I.copy(Q)),Y.length>0&&zo(Y,X,j),_t.length>0&&zo(_t,X,j),Pt.length>0&&zo(Pt,X,j),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function gu(U,X,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new bn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?fr:ti,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let _t=h.state.transmissionRenderTarget[Q.id],Pt=Q.viewport||I;_t.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget(),Ft=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(R),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&Ct.render(j);let Qt=y.toneMapping;y.toneMapping=Fi;let Yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),qt===!0&&it.setGlobalState(y.clippingPlanes,Q),zo(U,j,Q),ct.updateMultisampleRenderTarget(_t),ct.updateRenderTargetMipmap(_t),lt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,He=X.length;be<He;be++){let Pe=X[be],Ee=Pe.object,Zt=Pe.geometry,Oe=Pe.material,ue=Pe.group;if(Oe.side===ie&&Ee.layers.test(Q.layers)){let Tn=Oe.side;Oe.side=on,Oe.needsUpdate=!0,xu(Ee,j,Q,Zt,Oe,ue),Oe.side=Tn,Oe.needsUpdate=!0,le=!0}}le===!0&&(ct.updateMultisampleRenderTarget(_t),ct.updateRenderTargetMipmap(_t))}y.setRenderTarget(Gt,Ft,Kt),y.setClearColor(R,L),Yt!==void 0&&(Q.viewport=Yt),y.toneMapping=Qt}function zo(U,X,j){let Q=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,_t=U.length;Y<_t;Y++){let Pt=U[Y],Gt=Pt.object,Ft=Pt.geometry,Kt=Pt.group,Qt=Pt.material;Qt.allowOverride===!0&&Q!==null&&(Qt=Q),Gt.layers.test(j.layers)&&xu(Gt,X,j,Ft,Qt,Kt)}}function xu(U,X,j,Q,Y,_t){U.onBeforeRender(y,X,j,Q,Y,_t),U.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Y.onBeforeRender(y,X,j,Q,U,_t),Y.transparent===!0&&Y.side===ie&&Y.forceSinglePass===!1?(Y.side=on,Y.needsUpdate=!0,y.renderBufferDirect(j,X,Q,Y,U,_t),Y.side=Ri,Y.needsUpdate=!0,y.renderBufferDirect(j,X,Q,Y,U,_t),Y.side=ie):y.renderBufferDirect(j,X,Q,Y,U,_t),U.onAfterRender(y,X,j,Q,Y,_t)}function Vo(U,X,j){X.isScene!==!0&&(X=Mt);let Q=tt.get(U),Y=h.state.lights,_t=h.state.shadowsArray,Pt=Y.state.version,Gt=$.getParameters(U,Y.state,_t,X,j),Ft=$.getProgramCacheKey(Gt),Kt=Q.programs;Q.environment=U.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(U.isMeshStandardMaterial?bt:wt).get(U.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&U.envMap===null?X.environmentRotation:U.envMapRotation,Kt===void 0&&(U.addEventListener("dispose",ht),Kt=new Map,Q.programs=Kt);let Qt=Kt.get(Ft);if(Qt!==void 0){if(Q.currentProgram===Qt&&Q.lightsStateVersion===Pt)return yu(U,Gt),Qt}else Gt.uniforms=$.getUniforms(U),U.onBeforeCompile(Gt,y),Qt=$.acquireProgram(Gt,Ft),Kt.set(Ft,Qt),Q.uniforms=Gt.uniforms;let Yt=Q.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Yt.clippingPlanes=it.uniform),yu(U,Gt),Q.needsLights=Up(U),Q.lightsStateVersion=Pt,Q.needsLights&&(Yt.ambientLightColor.value=Y.state.ambient,Yt.lightProbe.value=Y.state.probe,Yt.directionalLights.value=Y.state.directional,Yt.directionalLightShadows.value=Y.state.directionalShadow,Yt.spotLights.value=Y.state.spot,Yt.spotLightShadows.value=Y.state.spotShadow,Yt.rectAreaLights.value=Y.state.rectArea,Yt.ltc_1.value=Y.state.rectAreaLTC1,Yt.ltc_2.value=Y.state.rectAreaLTC2,Yt.pointLights.value=Y.state.point,Yt.pointLightShadows.value=Y.state.pointShadow,Yt.hemisphereLights.value=Y.state.hemi,Yt.directionalShadowMap.value=Y.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Yt.spotShadowMap.value=Y.state.spotShadowMap,Yt.spotLightMatrix.value=Y.state.spotLightMatrix,Yt.spotLightMap.value=Y.state.spotLightMap,Yt.pointShadowMap.value=Y.state.pointShadowMap,Yt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=Qt,Q.uniformsList=null,Qt}function vu(U){if(U.uniformsList===null){let X=U.currentProgram.getUniforms();U.uniformsList=xr.seqWithValue(X.seq,U.uniforms)}return U.uniformsList}function yu(U,X){let j=tt.get(U);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Dp(U,X,j,Q,Y){X.isScene!==!0&&(X=Mt),ct.resetTextureUnits();let _t=X.fog,Pt=Q.isMeshStandardMaterial?X.environment:null,Gt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ds,Ft=(Q.isMeshStandardMaterial?bt:wt).get(Q.envMap||Pt),Kt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Yt=!!j.morphAttributes.position,le=!!j.morphAttributes.normal,be=!!j.morphAttributes.color,He=Fi;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(He=y.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,Zt=tt.get(Q),Oe=h.state.lights;if(qt===!0&&(H===!0||U!==T)){let fn=U===T&&Q.id===S;it.setState(Q,U,fn)}let ue=!1;Q.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Oe.state.version||Zt.outputColorSpace!==Gt||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isBatchedMesh&&Zt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Zt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Zt.instancingMorph===!1&&Y.morphTexture!==null||Zt.envMap!==Ft||Q.fog===!0&&Zt.fog!==_t||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==it.numPlanes||Zt.numIntersection!==it.numIntersection)||Zt.vertexAlphas!==Kt||Zt.vertexTangents!==Qt||Zt.morphTargets!==Yt||Zt.morphNormals!==le||Zt.morphColors!==be||Zt.toneMapping!==He||Zt.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,Zt.__version=Q.version);let Tn=Zt.currentProgram;ue===!0&&(Tn=Vo(Q,X,Y));let Is=!1,En=!1,Tr=!1,ke=Tn.getUniforms(),Un=Zt.uniforms;if(rt.useProgram(Tn.program)&&(Is=!0,En=!0,Tr=!0),Q.id!==S&&(S=Q.id,En=!0),Is||T!==U){rt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ke.setValue(O,"projectionMatrix",U.projectionMatrix),ke.setValue(O,"viewMatrix",U.matrixWorldInverse);let vn=ke.map.cameraPosition;vn!==void 0&&vn.setValue(O,At.setFromMatrixPosition(U.matrixWorld)),at.logarithmicDepthBuffer&&ke.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ke.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),T!==U&&(T=U,En=!0,Tr=!0)}if(Y.isSkinnedMesh){ke.setOptional(O,Y,"bindMatrix"),ke.setOptional(O,Y,"bindMatrixInverse");let fn=Y.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),ke.setValue(O,"boneTexture",fn.boneTexture,ct))}Y.isBatchedMesh&&(ke.setOptional(O,Y,"batchingTexture"),ke.setValue(O,"batchingTexture",Y._matricesTexture,ct),ke.setOptional(O,Y,"batchingIdTexture"),ke.setValue(O,"batchingIdTexture",Y._indirectTexture,ct),ke.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ke.setValue(O,"batchingColorTexture",Y._colorsTexture,ct));let Nn=j.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&nt.update(Y,j,Tn),(En||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,ke.setValue(O,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Un.envMap.value=Ft,Un.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(Un.envMapIntensity.value=X.environmentIntensity),En&&(ke.setValue(O,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&Lp(Un,Tr),_t&&Q.fog===!0&&et.refreshFogUniforms(Un,_t),et.refreshMaterialUniforms(Un,Q,N,B,h.state.transmissionRenderTarget[U.id]),xr.upload(O,vu(Zt),Un,ct)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xr.upload(O,vu(Zt),Un,ct),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ke.setValue(O,"center",Y.center),ke.setValue(O,"modelViewMatrix",Y.modelViewMatrix),ke.setValue(O,"normalMatrix",Y.normalMatrix),ke.setValue(O,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let fn=Q.uniformsGroups;for(let vn=0,xl=fn.length;vn<xl;vn++){let is=fn[vn];Ut.update(is,Tn),Ut.bind(is,Tn)}}return Tn}function Lp(U,X){U.ambientLightColor.needsUpdate=X,U.lightProbe.needsUpdate=X,U.directionalLights.needsUpdate=X,U.directionalLightShadows.needsUpdate=X,U.pointLights.needsUpdate=X,U.pointLightShadows.needsUpdate=X,U.spotLights.needsUpdate=X,U.spotLightShadows.needsUpdate=X,U.rectAreaLights.needsUpdate=X,U.hemisphereLights.needsUpdate=X}function Up(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,X,j){let Q=tt.get(U);Q.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),tt.get(U.texture).__webglTexture=X,tt.get(U.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,X){let j=tt.get(U);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let Np=O.createFramebuffer();this.setRenderTarget=function(U,X=0,j=0){E=U,b=X,w=j;let Q=!0,Y=null,_t=!1,Pt=!1;if(U){let Ft=tt.get(U);if(Ft.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Ft.__webglFramebuffer===void 0)ct.setupRenderTarget(U);else if(Ft.__hasExternalTextures)ct.rebindTextures(U,tt.get(U.texture).__webglTexture,tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Yt=U.depthTexture;if(Ft.__boundDepthTexture!==Yt){if(Yt!==null&&tt.has(Yt)&&(U.width!==Yt.image.width||U.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(U)}}let Kt=U.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Pt=!0);let Qt=tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?Y=Qt[X][j]:Y=Qt[X],_t=!0):U.samples>0&&ct.useMultisampledRTT(U)===!1?Y=tt.get(U).__webglMultisampledFramebuffer:Array.isArray(Qt)?Y=Qt[j]:Y=Qt,I.copy(U.viewport),C.copy(U.scissor),F=U.scissorTest}else I.copy(st).multiplyScalar(N).floor(),C.copy(dt).multiplyScalar(N).floor(),F=Et;if(j!==0&&(Y=Np),rt.bindFramebuffer(O.FRAMEBUFFER,Y)&&Q&&rt.drawBuffers(U,Y),rt.viewport(I),rt.scissor(C),rt.setScissorTest(F),_t){let Ft=tt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ft.__webglTexture,j)}else if(Pt){let Ft=X;for(let Kt=0;Kt<U.textures.length;Kt++){let Qt=tt.get(U.textures[Kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,j,Ft)}}else if(U!==null&&j!==0){let Ft=tt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(U,X,j,Q,Y,_t,Pt,Gt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft){rt.bindFramebuffer(O.FRAMEBUFFER,Ft);try{let Kt=U.textures[Gt],Qt=Kt.format,Yt=Kt.type;if(!at.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=U.width-Q&&j>=0&&j<=U.height-Y&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Gt),O.readPixels(X,j,Q,Y,Nt.convert(Qt),Nt.convert(Yt),_t))}finally{let Kt=E!==null?tt.get(E).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(U,X,j,Q,Y,_t,Pt,Gt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft)if(X>=0&&X<=U.width-Q&&j>=0&&j<=U.height-Y){rt.bindFramebuffer(O.FRAMEBUFFER,Ft);let Kt=U.textures[Gt],Qt=Kt.format,Yt=Kt.type;if(!at.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Gt),O.readPixels(X,j,Q,Y,Nt.convert(Qt),Nt.convert(Yt),0);let be=E!==null?tt.get(E).__webglFramebuffer:null;rt.bindFramebuffer(O.FRAMEBUFFER,be);let He=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mf(O,He,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.deleteBuffer(le),O.deleteSync(He),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,X=null,j=0){let Q=Math.pow(2,-j),Y=Math.floor(U.image.width*Q),_t=Math.floor(U.image.height*Q),Pt=X!==null?X.x:0,Gt=X!==null?X.y:0;ct.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Pt,Gt,Y,_t),rt.unbindTexture()};let Fp=O.createFramebuffer(),Bp=O.createFramebuffer();this.copyTextureToTexture=function(U,X,j=null,Q=null,Y=0,_t=null){_t===null&&(Y!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Y,Y=0):_t=0);let Pt,Gt,Ft,Kt,Qt,Yt,le,be,He,Pe=U.isCompressedTexture?U.mipmaps[_t]:U.image;if(j!==null)Pt=j.max.x-j.min.x,Gt=j.max.y-j.min.y,Ft=j.isBox3?j.max.z-j.min.z:1,Kt=j.min.x,Qt=j.min.y,Yt=j.isBox3?j.min.z:0;else{let Nn=Math.pow(2,-Y);Pt=Math.floor(Pe.width*Nn),Gt=Math.floor(Pe.height*Nn),U.isDataArrayTexture?Ft=Pe.depth:U.isData3DTexture?Ft=Math.floor(Pe.depth*Nn):Ft=1,Kt=0,Qt=0,Yt=0}Q!==null?(le=Q.x,be=Q.y,He=Q.z):(le=0,be=0,He=0);let Ee=Nt.convert(X.format),Zt=Nt.convert(X.type),Oe;X.isData3DTexture?(ct.setTexture3D(X,0),Oe=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ct.setTexture2DArray(X,0),Oe=O.TEXTURE_2D_ARRAY):(ct.setTexture2D(X,0),Oe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let ue=O.getParameter(O.UNPACK_ROW_LENGTH),Tn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=O.getParameter(O.UNPACK_SKIP_PIXELS),En=O.getParameter(O.UNPACK_SKIP_ROWS),Tr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Yt);let ke=U.isDataArrayTexture||U.isData3DTexture,Un=X.isDataArrayTexture||X.isData3DTexture;if(U.isDepthTexture){let Nn=tt.get(U),fn=tt.get(X),vn=tt.get(Nn.__renderTarget),xl=tt.get(fn.__renderTarget);rt.bindFramebuffer(O.READ_FRAMEBUFFER,vn.__webglFramebuffer),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let is=0;is<Ft;is++)ke&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tt.get(U).__webglTexture,Y,Yt+is),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tt.get(X).__webglTexture,_t,He+is)),O.blitFramebuffer(Kt,Qt,Pt,Gt,le,be,Pt,Gt,O.DEPTH_BUFFER_BIT,O.NEAREST);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||U.isRenderTargetTexture||tt.has(U)){let Nn=tt.get(U),fn=tt.get(X);rt.bindFramebuffer(O.READ_FRAMEBUFFER,Fp),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bp);for(let vn=0;vn<Ft;vn++)ke?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nn.__webglTexture,Y,Yt+vn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nn.__webglTexture,Y),Un?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,_t,He+vn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,_t),Y!==0?O.blitFramebuffer(Kt,Qt,Pt,Gt,le,be,Pt,Gt,O.COLOR_BUFFER_BIT,O.NEAREST):Un?O.copyTexSubImage3D(Oe,_t,le,be,He+vn,Kt,Qt,Pt,Gt):O.copyTexSubImage2D(Oe,_t,le,be,Kt,Qt,Pt,Gt);rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Un?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(Oe,_t,le,be,He,Pt,Gt,Ft,Ee,Zt,Pe.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,_t,le,be,He,Pt,Gt,Ft,Ee,Pe.data):O.texSubImage3D(Oe,_t,le,be,He,Pt,Gt,Ft,Ee,Zt,Pe):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,le,be,Pt,Gt,Ee,Zt,Pe.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,le,be,Pe.width,Pe.height,Ee,Pe.data):O.texSubImage2D(O.TEXTURE_2D,_t,le,be,Pt,Gt,Ee,Zt,Pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),O.pixelStorei(O.UNPACK_SKIP_ROWS,En),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Tr),_t===0&&X.generateMipmaps&&O.generateMipmap(Oe),rt.unbindTexture()},this.initRenderTarget=function(U){tt.get(U).__webglFramebuffer===void 0&&ct.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ct.setTextureCube(U,0):U.isData3DTexture?ct.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ct.setTexture2DArray(U,0):ct.setTexture2D(U,0),rt.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,rt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function td(i,t,e,n){let s=document.createElement("canvas");s.width=4096,s.height=128;let r=s.getContext("2d"),o=t[["plane","fir","juniper","plane"][i]].image;for(let[l,c,u,d,p]of e){let f=p==="palm"?t.palm.image:o,g=c<0?64:128,x=2.25*d*s.width/n,m=Math.min(62,4.35*u);for(let h of[-1,0,1]){let _=(l/n+h)*s.width-.5*x;_>=s.width||_+x<=0||r.drawImage(f,_,g-m,x,m)}}let a=new Ve(s);return a.wrapS=In,a.colorSpace=ye,a}function ed({time:i,front:t},e,n){let s=r=>r==="Sunset"?.5:r==="Night"||r==="Circuit"&&n===3?1:0;return t?Dn.lerp(s(t.event.time),s(t.event.finish),e):i==="Day to night"?e:s(i)}function nd(i,t,e){let n=Math.min(1,e*2);return i.copy(t).applyAxisAngle(new k(0,1,0),.79*e),i.y*=1-.79*n*n+.41*Math.max(0,2*e-1),i}var id=`
 vec3 ray=vec3(dot(r,trackSide),r.y,dot(r,trackForward));
 float travel=(9.7-sign(ray.x)*trackPose.x)/max(abs(ray.x),.1);
 float rayHeight=chassis.y+travel*ray.y;
 float alongTrack=trackPose.y+travel*ray.z-chassis.z;
 vec2 beltUV=vec2(alongTrack*trackPose.z,(ray.x<0.?.5:0.)+clamp(rayHeight*.024,.004,.491));
 vec4 bank=texture2D(treesByTrack,beltUV);
 float rimFade=smoothstep(.13,.48,abs(ray.x))*(1.-smoothstep(17.,20.,rayHeight));
 float treeMix=bank.a*rimFade*smoothstep(-.15,.6,rayHeight);
 reflected=mix(reflected,skyGrade(bank.rgb)*.71,treeMix);
 float beamHeight=chassis.y+.765*travel*ray.y;
 float barrier=(1.-smoothstep(.13,.29,abs(beamHeight-.53)))*rimFade;
 reflected=mix(reflected,skyGrade(vec3(.35,.39,.42))*(.74+.23*cos(beamHeight*38.)),barrier);
 float shineDot=max(dot(r,solarDir),0.);
 reflected+=solarRGB*(pow(shineDot,310.)*3.8+.31*pow(shineDot,24.))*(1.-treeMix);
 reflected*=1.-.8*trackPose.w;
`;function sd(i){let n=new Uint8Array(262144),s=new Float32Array(256*256),r=73531+i*407,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=(c,u)=>(c&255)+256*(u&255);for(let c=0;c<256*256;c++)s[c]=o()*.23;for(let c=0;c<6800;c++){let u=Math.floor(o()*256),d=Math.floor(o()*256),p=.67+o()**2*[2.2,2.7,3,1.75][i],f=.42+o()*.58,g=Math.ceil(p);for(let x=-g;x<=g;x++)for(let m=-g;m<=g;m++){let h=a(u+m,d+x),_=(x*x+m*m)/(p*p);s[h]=Math.max(s[h],f*Math.min(1,(1-_)*1.5))}}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let d=a(u,c),p=s[d],f=(u+c)%2?127.49999:127.50001;n[d*4]=Math.round(f+120*(s[a(u-1,c)]-s[a(u+1,c)])),n[d*4+1]=Math.round(f+120*(s[a(u,c-1)]-s[a(u,c+1)])),n[d*4+2]=196-112*p+45*o(),n[d*4+3]=54+158*p+35*o()}let l=new or(n,256,256);return l.wrapS=l.wrapT=In,l.generateMipmaps=!0,l.magFilter=sn,l.minFilter=fi,l.anisotropy=4,l.needsUpdate=!0,l}var rd=`
  vec4 chips=texture2D(aggregateMap,vMapUv);
  vec4 chipsWide=texture2D(aggregateMap,vec2(x*.67,d*.5));
  vec4 mineral=mix(chips,chipsWide,.37);
  float closeUp=1.-smoothstep(.025,.19,fwidth(d));
  // Tar-sealed repairs have shallower pores and reflect at grazing angles.
  float wandering=.11*sin(d*1.09)+.039*cos(d*3.7)+.12*(scuff-.08);
  float jointDist=abs(x-2.73-wandering);
  float joint=(1.-smoothstep(.009,.022+fwidth(x),jointDist))*smoothstep(.32,.8,sin(.057*d))*closeUp;
  float puddle=wet*smoothstep(.23,.89,.51*sin(.168*d+sin(x*.83))+.32*cos(x*2.18-d*.24)+.17*sin(x*4.7+d*.42)+.21*smoothstep(3.5,5.4,abs(x)));
  float filmDepth=clamp(.18*wet+.73*puddle+.21*wet*tyre,0.,1.);
  float wearStrip=abs(abs(x)-5.42+.04*sin(d*.45));
  float seam=(1.-smoothstep(.009,.028+fwidth(x),wearStrip))*smoothstep(.019,.097,scuff)*closeUp;
  float debris=smoothstep(4.6,6.7,abs(x))*smoothstep(.57,.73,chipsWide.a)*closeUp;
  diffuseColor.rgb*=1.+(mineral.a-.5)*.63+.21*debris-.41*joint-.31*seam;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.76,.79),filmDepth);
  diffuseColor.rgb*=1.-.14*tyre*(1.-paint);
`,od=`
 vec3 dpX=-dFdx(vViewPosition),dpY=-dFdy(vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 cx=cross(dpY,normal),cy=cross(normal,dpX);
 vec3 across=cx*du.x+cy*dv.x,forwardRoad=cx*du.y+cy*dv.y;
 float invScale=inversesqrt(max(1.e-12,max(dot(across,across),dot(forwardRoad,forwardRoad))));
 vec2 pitch=(mineral.xy-.5)*(.68-.32*polish)*(1.-.89*filmDepth);
 normal=normalize(normal+(across*pitch.x+forwardRoad*pitch.y)*invScale);
`;var Po=new k;function Gn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Po.copy(t),Po[n]=0,Po.normalize();let c=.5*o/(o+a),u=1-Po.angleTo(i)/l;return Math.sign(Po[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Kc=class i extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new k,m=.5/o;for(let h=0,_=0;h<d.length;h+=3,_+=2)switch(l.fromArray(d,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[h+0]=u.x*Math.sign(l.x)+c.x*r,d[h+1]=u.y*Math.sign(l.y)+c.y*r,d[h+2]=u.z*Math.sign(l.z)+c.z*r,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/g)){case 0:x.set(1,0,0),f[_+0]=Gn(x,c,"z","y",r,n),f[_+1]=1-Gn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Gn(x,c,"z","y",r,n),f[_+1]=1-Gn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Gn(x,c,"x","z",r,t),f[_+1]=Gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Gn(x,c,"x","z",r,t),f[_+1]=1-Gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Gn(x,c,"x","y",r,t),f[_+1]=1-Gn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Gn(x,c,"x","y",r,t),f[_+1]=1-Gn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function jc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ce,c=0;for(let u=0;u<i.length;++u){let d=i[u],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(d)}for(let u in r){let d=ad(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][p]);let g=ad(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ad(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Xe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<e;g++){let x=u.getComponent(p,g);a.setComponent(p+d,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var mt=(...i)=>new k(...i);function Xt(i,t,e,n=0,s=0,r=0){let o=new ze(t,e);return o.position.set(n,s,r),i.add(o),o}function q(i,t,e,n,s,r,o,a,l=0){return Xt(i,l?new Kc(r,o,a,2,l):new kn(r,o,a),t,e,n,s)}function Se(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)Xt(i,jc(n),e)}function Jt(i,t,e,n,s,r=8,o=s){let a=e.clone().lerp(n,.5),l=Xt(i,new Sn(o,s,e.distanceTo(n),r),t,...a.toArray());return l.quaternion.setFromUnitVectors(mt(0,1,0),n.clone().sub(e).normalize()),l}function Vt(i,t,e,n=!1){let s=new ce,r=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let l=1;l<r;l++){let c=a*r+l;o.push(c-r-1,c-r,c,c-r-1,c,c-1)}if(n)for(let a of[0,(e.length-1)*r])for(let l=1;l<r-1;l++)o.push(a,a+l,a+l+1);return s.setAttribute("position",new jt(e.flat(2),3)),s.setIndex(o),s.computeVertexNormals(),Xt(i,s,t)}function Ce(i,t=4){let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((o,a)=>{let l=i[Math.max(n-1,0)][a],c=i[n+1][a],u=i[Math.min(n+2,i.length-1)][a];return o+.5*r*(c-l+r*(2*l-5*o+4*c-u+r*(3*(o-c)+u-l)))}))}return[...e,i.at(-1)]}function es(i,t,e,n,s=12){let r=new Ki(e.map(o=>mt(...o)));Xt(i,new go(r,s,n,6,!1),t)}function ni(i){return[...i.slice(1).reverse().map(([t,e,n])=>[-t,e,n]),...i]}function cd(i,t,e=[]){let n=new $t,s=new $t,r=[2,5,8,11].includes(i),o=[1,4,7,10].includes(i),a=(y,v=.58,b=.09)=>new Ge({color:y,roughness:v,metalness:b}),l=a(i===3?[11822901,4729116,15850412][e[6]||0]:[11363392,2839417,5718834,0,8870209,2505802,7813941,4611673,3167329,8992840,7426361,5458805][i]),c=a(1448997),u=a(2698808,.82),d=a(856602),p=a(15589565),f=a(t,.3,.43),g=a(12569039,.25,.74),x=new te({color:7600109}),m=new te({color:16756278}),h=(...y)=>q(n,...y),_=(y,v,b,w,E,S,T)=>Xt(y,new Le(S,T,7,32),v,b,w,E);h(d,0,.038,0,1.51,.066,1.58,.025);for(let y of[-1,1]){let v=y*.387;h(c,v,.139,.23,.56,.153,.576,.061),h(l,v,.23,.184,.508,.125,.526,.059).rotation.x=.11,h(c,v,.539,.44,.515,.776,.124,.057).rotation.x=.153,h(l,v,.546,.364,.44,.608,.124,.061).rotation.x=.153,h(l,v,.923,.478,.319,.226,.149,.06).rotation.x=.155,h(d,v,.792,.467,.202,.071,.091,.02);for(let b of[-1,1]){let w=v+b*.218;h(u,w,.573,.302,.12,.574,.212,.058).rotation.x=.15,h(u,w,.268,.165,.125,.176,.54,.054),h(p,v+b*.154,.536,.292,.005,.48,.006).rotation.x=.15,h(p,v+b*.144,.264,.139,.005,.016,.39).rotation.x=.11,h(g,v+.084*b,.819,.479,.018,.122,.021),h(d,v+b*.084,.71,.328,.098,.052,.05,.019),(r||o)&&(h(f,v+b*.091,.508,.265,.05,.42,.017,.006).rotation.x=.17,h(g,v+b*.091,.59,.269,.063,.054,.02,.007))}for(let b=0;b<7;b++){let w=.368+b*.044;h(l,v,w,.299+(w-.54)*.15,.29,.039,.026,.008)}h(f,v,.916,.396,.122,.021,.009),h(c,y*.744,.35,.014,.065,.61,1.48,.032),h(l,y*.704,.48,.033,.036,.19,1.08,.015),h(g,y*.682,.532,-.054,.024,.021,.17),h(u,y*.669,.379,.031,.111,.073,.606,.032),h(f,y*.695,.611,0,.023,.013,1.21),h(m,y*.175,.328,.249,.025,.047,.073)}h(c,0,.235,-.032,.217,.317,1.18,.056),h(l,0,.402,.223,.191,.092,.382,.036),h(g,0,.394,-.137,.155,.016,.245,.008),h(d,0,.406,-.144,.111,.018,.185,.008),h(g,0,.467,-.115,.018,.14,.023),h(c,0,.53,-.115,.064,.056,.078,.022),h(g,.083,.448,.001,.019,.023,.207,.009).rotation.x=-.17,h(u,-.401,.079,-.434,.574,.015,.61,.006),h(d,-.401,.085,-.438,.554,.017,.591,.006);for(let y=-8;y<=8;y++)h(u,-.4+y*.03,.096,-.432,.011,.007,.526);h(g,-.628,.173,-.604,.092,.193,.019,.009).rotation.x=-.28;for(let y=-2;y<=2;y++)h(d,-.628,.171+y*.026,-.588-y*.007,.073,.013,.008).rotation.x=-.28;h(x,-.4,.43,-.701,.49,.007,.008);let M=[-.47,-.308].map((y,v)=>{let b=new $t;b.position.set(y,.328,-.655),n.add(b),q(b,c,0,-.061,0,.021,.154,.022),q(b,g,0,-.15,.02,v?.069:.103,v?.154:.11,.025,.01);for(let w=-2;w<=2;w++)q(b,d,0,-.15+w*.018,.034,v?.048:.082,.006,.004);for(let w of[-1,1])for(let E of[-1,1])q(b,u,w*(v?.023:.039),-.15+E*(v?.065:.044),.034,.007,.007,.004);return Se(b),b});h(c,0,.641,-.605,1.39,.24,.304,.068),h(u,0,.763,-.637,1.41,.132,.296,.052),h(f,0,.634,-.446,1.345,.018,.011),h(d,0,.661,-.433,.278,.163,.032,.014);for(let y=0;y<11;y++)h(y>8?m:x,(y-5)*.02,.654,-.415,.013,.046+.036*Math.sin(.76*y),.005);for(let y=0;y<3;y++)_(n,g,-.072+y*.072,.545,-.419,.023,.006);for(let y of[-1,1]){h(d,y*.598,.681,-.448,.15,.067,.03,.014);for(let v=-1;v<2;v++)h(g,y*.598,.68+.016*v,-.429,.136,.004,.005);_(n,g,-.386+y*.079,.714,-.432,.065,.006),_(n,x,-.386+y*.079,.714,-.426,.05,.002);for(let v=0;v<15;v++){let b=.68+v*.35;h(p,-.386+y*.079+.056*Math.sin(b),.714-.056*Math.cos(b),-.42,.002,.008,.004).rotation.z=b}h(m,-.386+y*.079,.721,-.42,.004,.055,.005).rotation.z=-.62}_(n,m,-.245,.619,-.429,.019,.003),h(d,-.245,.619,-.431,.024,.024,.009,.004),h(m,-.245,.619,-.424,.016,.004,.003);for(let y=0;y<4;y++)h(g,.315+y*.043,.597,-.442,.03,.017,.022,.004);Jt(n,u,mt(-.386,.6,-.49),mt(-.386,.685,-.244),.051),s.position.set(-.386,.69,-.24),s.rotation.x=-.22,n.add(s),_(s,u,0,0,0,.173,.022),_(s,p,0,0,.018,.17,.002);for(let y of[0,Math.PI,Math.PI*1.5]){let v=Math.cos(y),b=Math.sin(y);q(s,g,v*.098,b*.098,0,.138,.031,.024,.009).rotation.z=y}q(s,u,0,0,.017,.131,.102,.048,.022),q(s,f,0,.17,0,.019,.044,.047,.006),q(s,f,0,.004,.042,.044,.014,.005);for(let y of[-1,1])for(let v=-1;v<=1;v++)q(s,d,y*(.089+.016*v),0,.016,.011,.014,.008);return Se(s),Se(n),n.name="Passenger cell",n.scale.set(r?.77:1,[.965,1.126,.86,.93,1.235,.805,1.012,1.161,.821,1.035,1.248,.848][i],.92),n.position.y=[.221,.29,.18,.185,.383,.176,.215,.294,.166,.222,.35,.164][i],{root:n,move(y){s.rotation.z=-y.turn*1.28,M[0].rotation.x=y.brake?.36:.06,M[1].rotation.x=.07+y.throttle*.34}}}function ld(i,t,e,n){let s=new Di,r=new We(46,n,.015,22),o=t.cabin.clone();if(o.visible=!0,o.position.set(0,0,0),o.scale.set(1,1,1),s.background=new It(858409),e===0){let f=new ze(new Sn(1.31,1.38,.086,64),new Ge({color:1452608,roughness:.4}));f.position.y=-.048,s.add(f);let g=new ze(new Le(1.318,.007,5,80),new te({color:5226414}));g.rotation.x=Math.PI/2,g.position.y=-.02,s.add(g)}let a=new Li(16772567,3.3);a.position.set(2,4,-2);let l=new Li(12376575,2.2);l.position.set(-2,2,3),s.add(o,a,l,new gs(15398399,8951726,1.45));let[c,u,d]=[[[1.74,2.7,-1.18],[0,.45,0],43],[[.06,1.09,-.524],[0,.626,.377],87],[[-.38,.262,-.031],[-.443,.19,-.62],43],[[-.246,.985,.241],[-.188,.656,-.385],76]][e],p=mt(...u);r.position.set(...c),e===0&&r.position.sub(p).multiplyScalar(Math.max(1,1.04/n)).add(p),r.fov=e===0?d:Math.min(139,2*Dn.radToDeg(Math.atan(Math.tan(Dn.degToRad(d/2))*Math.max(1,1/n)))),r.updateProjectionMatrix(),r.lookAt(p),i.setScissorTest(!1),i.setViewport(0,0,innerWidth,innerHeight),i.render(s,r);for(let f of s.children)f.isMesh&&(f.geometry.dispose(),f.material.dispose())}var hd={alps:[158,292],mesa:[165,313],redgum:[172,342]};function qh(i,t){let e=hd[i.scene];if(!e)return 0;let n=t%i.length;return Math.max(0,Math.min(1,(n-e[0])/16,(e[1]-n)/16))}function ud(i,t,e,n){let s=new $t,r=new $t;i.add(s,r);let o=(v,b=!1)=>b?new te({color:v}):new Je({color:v,side:ie}),a=o(1255741),l=o(360072),c=o(2181472),u=o(6583685),d=o(7897994),p=o(12895422),f=o(16251103,!0),g=o(16758825,!0),x=o(4653028,!0),m=o(15284274,!0);function h(v,b,w,E,S,T,I,C){let F=q(v,b,...t(w,E,S).toArray(),T,I,C);return F.quaternion.copy(e(w).q),F}function _(v,b,w,E,S,T,I,C){let F=document.createElement("canvas");F.width=512,F.height=128;let R=F.getContext("2d");R.fillStyle="#0a2031",R.fillRect(0,0,512,128),R.fillStyle="#ffca32",R.fillRect(0,116,512,12),R.font="900 italic 75px Arial",R.textAlign="center",R.fillText(T,256,88,488);let L=new Ve(F);L.colorSpace=ye;let D=Xt(v,new pe(I,C),new te({map:L,side:ie}),...t(b,w,E).toArray());D.quaternion.copy(e(b).q),D.rotateY(S)}for(let v=-82;v<-17;v++)h(s,l,v+.5,4.62,.015,3.73,.021,1.12),h(s,f,v+.5,2.42,.032,.104,.029,1.15),h(s,v%6<-2?a:p,v+.5,2.71,.24,.29,.47,1.14),h(s,v%4?u:x,v+.5,2.71,.494,.31,.043,1.15),v%4===0&&h(s,f,v,6.24,.049,.133,.021,2.2);for(let v=-106;v<-82;v+=4)h(s,g,v,2.54,.043,.18,.05,2);for(let v of[-93,-71,-58,-22])for(let b of[-1,1])h(s,f,v,4.67+b*.4,.063,.19,.04,1.36).rotateY(b*.72);for(let v=0;v<7;v++){let b=-74+v*8;h(r,a,b,9.28,.33,3.77,2.78,7.88),h(r,u,b,9.28,3.3,3.72,3.4,7.9),h(r,c,b,7.38,4.47,.18,1.26,7.7),h(r,a,b,8.2,5.26,3.23,.22,8.04),h(r,p,b,7.15,3.72,.58,.34,7.91),h(r,v%2?l:a,b,7.28,3.04,.26,.98,7.78);for(let w=-3;w<=3;w++)h(r,p,b+w,7.24,4.51,.09,1.23,.074),h(r,u,b+w,7.34,1.41,.14,2.1,.915);h(r,x,b,7.17,2.42,.14,.06,6.97),h(r,a,b-3.64,7.16,1.2,.32,2.6,.48),h(r,g,b-3.64,6.97,.66,.071,.94,.45)}Se(r),Se(s);for(let v=0;v<7;v++)_(r,-74+v*8,7.125,3.02,-Math.PI/2,"BOX  0"+(7-v),3.46,.79);for(let[v,b]of[[-82,"PIT   50"],[-17,"EXIT \u2196"]])h(s,a,v,6.62,2.26,.18,4.58,.19),h(s,a,v,4.72,4.5,4.1,.23,.35),_(s,v,4.65,3.93,0,b,3.48,.95);let M=n.scene==="redgum"?n.gaps:n.scene==="dock"?n.gaps.slice(1,2):[];for(let[v,b]of M){let w=new $t,E=n.scene==="redgum"?o(10962466):l;i.add(w);let S=Math.ceil((b-v)/9),T=(b-v)/S;for(let I=0;I<=S;I++){let C=v+I*T;h(w,E,C,0,7.23,16.5,.52,.46);for(let F of[-1,1]){let R=F*7.94;if(h(w,E,C,R,3.15,.47,8.25,.51),h(w,u,C,R,.28,.62,1.63,.71),h(w,x,C,R*.86,6.92,.73,.11,.36),I===S)continue;let L=(D,B,N,Z)=>Jt(w,D,t(C,R,B),t(C+T,R,N),Z);L(u,.69,.69,.18),L(E,7.19,7.19,.31),L(E,I%2?.5:7.2,I%2?7.2:.5,.24),Jt(w,u,t(C,R,7.21),t(C+T,-R,7.21),.091)}}Se(w)}let y=hd[n.scene];if(y){let v=new $t;i.add(v);let[b,w]=y;for(let E=b;E<w;E+=2){for(let S of[-1,1])h(v,d,E,S*7.99,2.46,.89,5.64,2.68),h(v,a,E,S*7.5,1.47,.16,.69,2.72),h(v,E%8===0?g:p,E,S*7.39,1.59,.09,.13,2.76),h(v,d,E,S*6.75,5.47,2.94,.66,2.72).rotateZ(-S*.68),E%8===0&&(h(v,f,E,S*4.95,6.04,.39,.18,3.42),h(v,u,E,S*7.44,3.21,.14,2.68,.28));h(v,a,E,0,6.42,11.96,.64,2.85)}for(let E of[b-1,w-1]){h(v,d,E,0,7.35,18.5,1.98,1);for(let S of[-1,1])h(v,p,E,S*8.36,3.5,1.4,7,1.05)}for(let E of[-1,1])h(v,x,b-1.63,E*4.86,6.92,1.19,.24,.08);Se(v),_(v,b-1.64,0,7.25,0,n.name.toUpperCase(),7.24,1.33)}return v=>{s.visible=v}}function fd(i,t,e){let n=new $t,s=new $t;i.add(n),n.add(s),n.visible=!1,n.position.copy(t),n.quaternion.copy(e);let r=h=>new Ge({color:h,roughness:.39,metalness:.34}),o=r(1713200),a=r(12504019),l=r(16756248),c=new te({color:6356939}),u=r(1119003);for(let h of[-1,1]){q(n,l,h*1.57,.035,0,.095,.03,6.5),q(n,l,0,.035,h*3.22,3.24,.03,.105);for(let _=0;_<7;_++)q(n,o,h*1.57,.055,_*.92-2.8,.102,.025,.41).rotation.y=.12;for(let _ of[-1.32,1.32])q(s,o,h*1.05,.087,_,.7,.16,.32,.03),q(s,l,h*.83,.2,_,.3,.36,.23,.03),q(s,a,h*.83,.4,_,.17,.19,.14,.01)}for(let h of[-2.8,2.8])q(n,l,1.84,1.61,h,.12,3.28,.12),q(n,o,1.84,.47,h,.25,.88,.25,.05),q(n,c,1.84,2.07,h,.14,.8,.14),q(n,o,.37,3.24,h,3.14,.16,.18),q(n,c,.37,3.14,h,2.96,.04,.14),Jt(n,a,mt(1.84,2.52,h),mt(.89,3.24,h),.044);q(n,o,1.84,3.24,0,.19,.22,5.6),q(n,l,1.84,3.38,0,.14,.09,5.6);for(let h=0;h<3;h++)Xt(n,new Le(.29,.121,9,32),u,1.9,.17+h*.245,-1.92).rotation.x=1.571;q(n,o,1.88,.63,1.74,.52,1.25,1.35,.04);for(let h=0;h<5;h++)q(n,l,1.608,.27+h*.203,1.74,.04,.176,1.25),q(n,a,1.58,.302+h*.203,1.74,.04,.022,.8);q(n,o,2.04,1.31,0,.12,2.6,5.56);for(let h=-8;h<=8;h++)q(n,a,1.964,1.29,h*.31,.042,2.51,.028);q(n,l,1.924,.61,0,.072,.117,5.58),q(n,l,1.926,2.26,0,.072,.117,5.58),q(n,o,1.89,2.81,0,.17,.74,5.58);for(let h of[-1,1])for(let _=0;_<3;_++)q(n,l,1.78,2.81,h*(1.81+_*.29),.06,.45,.14).rotation.x=-.32;let d=[];for(let h of[-1.4,1.4]){q(n,o,0,3.28,h,3.62,.15,.19),q(n,c,0,3.195,h,3.06,.024,.06);for(let _ of[-1,1]){let M=new $t;n.add(M);let y=new $t;n.add(y),y.position.set(_*1.55,3.1,h),Jt(y,l,mt(0,0,-.146),mt(0,0,.146),.147,16),Jt(y,o,mt(0,0,-.158),mt(0,0,.158),.074,16);let v=q(n,u,0,0,0,.039,1,.039);q(M,l,0,0,0,.32,.152,.186,.031),q(M,o,.058,-.111,0,.085,.239,.111,.02).rotation.z=.18,Jt(M,a,mt(-.246,0,0),mt(-.114,0,0),.057,12),q(M,c,0,.034,.095,.159,.021,.006),Se(M),Se(y),d.push({gun:M,reel:y,cord:v,side:_,z:h})}}let p=new te({color:16728865});q(n,o,0,3.04,-2.79,1.35,.27,.25);for(let h of[-.45,-.15,.15,.45])Jt(n,p,mt(h,3.04,-2.69),mt(h,3.04,-2.61),.093,14);Se(n),Se(s);let f=document.createElement("canvas");f.width=768,f.height=128;let g=f.getContext("2d");g.fillStyle="#102338",g.fillRect(0,0,768,128),g.fillStyle="#ffcd43",g.font="italic 900 78px Arial",g.textAlign="center",g.fillText("COASTLINE GP",384,94);let x=new Ve(f);x.colorSpace=ye;let m=Xt(n,new pe(3.42,.57),new te({map:x}),1.79,2.8,0);return m.rotation.y=-Math.PI/2,(h,_)=>{let M=h.pit;n.visible=!_&&!!M&&(M.phase==="in"||M.phase==="service"||M.exit>0||M.phase==="booked"&&M.target-h.d<250);let y=M?.phase==="service"?M.remaining:0,v=Ev(y);p.color.set(M?.phase==="service"&&y<.63?4325267:16728865);for(let{gun:b,reel:w,cord:E,side:S,z:T}of d){let I=S*(1.56+.19*Math.sin(v*3.14)-v*.218);b.position.set(I,2.67-2.04*v,T),b.scale.x=S,b.rotation.x=v*Math.sin(y*37)*.16,w.position.x=I,w.rotation.z=v*12,E.position.set(I,(3.1+b.position.y)/2,T),E.scale.y=3.1-b.position.y}s.visible=M?.phase==="service",s.scale.y=s.visible?.23+.77*dd(M.remaining):1}}function Ev(i){let t=Math.min(1,Math.max(0,(5-i)*1.05),Math.max(0,(i-.29)*1.28));return t*t*(3-2*t)*(1-.37*Math.max(0,1-Math.abs(i-2.65)/1.28))}var dd=i=>Math.min(1,(5-i)*1.6,i*1.65);function pd(i,t){var n;let e=t.pit?.phase==="service"?t.pit.remaining:0;e&&(i.root.position.y+=dd(e)*.25);for(let s of i.wheels){let r=(n=s.userData).mount??(n.mount=s.position.x),o=Math.max(0,1-Math.abs(e-2.65)/1.4);s.position.x=r+Math.sign(r)*.62*Math.sin(o*1.57),s.visible=!(e>2.41&&e<2.86)}}function md(i,t){let n=new Xe(new Float32Array(17280),3).setUsage(Ro),s=new ce;s.setAttribute("position",n);let r=new te({color:1249562,transparent:!0,opacity:.49,depthWrite:!1,side:ie,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),o=new ze(s,r);o.frustumCulled=!1,o.renderOrder=2,i.add(o);let a,l,c;function u(){a=l=0,c=[],s.setDrawRange(0,0)}u();function d(p,f,g){let x=a;p.forEach((m,h)=>{if(m.done||m.v<7||!m.gear.sliding&&!(m.brake&&m.slip>.1)&&m.slip<.42){c[h]=null;return}let _=f[h].wheels.find(E=>E.position.z>0).position,M=-m.gear.yaw-m.dx*.019,y=m.x+Math.sin(M)*_.z,v=m.d-_.z*Math.cos(M),b=[-1,1].map(E=>{let S=E*Math.abs(_.x),T=y+S*Math.cos(M),I=v+S*Math.sin(M);return[t(I,T-.119,.029),t(I,T+.119,.029)]}),w=c[h];if(w&&m.d-w.d<21)for(let E=0;E<2;E++){let[S,T]=w.strip[E],[I,C]=b[E],F=a*6;for(let R of[S,T,I,T,C,I])n.setXYZ(F++,R.x,R.y,R.z);a=(a+1)%960,l=Math.min(960,l+1)}c[h]={d:m.d,strip:b}}),x!==a&&(n.needsUpdate=!0,s.setDrawRange(0,l*6)),r.opacity=g==="Rain"?.21:.48}return{update:d,reset:u}}function gd(i,t,e,n,s,r,o,a,l,c){let u=o(1779249),d=o(15785919),p=o(7684395),f=s*.5,g=(x,m,h,_,M,y,v)=>q(i,v,x,m,f+h,_,M,y);for(let x of[-1,1]){let m=x*(e/2-.16);g(m,n*.49,.17,.12,n,.17,u);for(let h of[r*.44,r+.48,n-.63])g(m,h,.16,.24,.07,.26,d);g(x*e*.47,r*.45,.55,.34,.64,.49,t<2?d:u),g(x*e*.47,r*.45,.813,.25,.49,.066,a)}if(t<2){let x=t?p:o(c?.scene==="span"?2066585:4157796);for(let m of[-1,0,1]){let h=m*e*.311,_=r+.5*(n*.86-r),M=n*.86-r;g(h,_,.067,e*.157,M,.11,o(t?3490384:3495271));for(let y of[-1,0,1])g(h+y*e*.079,_,.14,.086,M,.12,d);g(h,_+.24,.14,e*.158,.084,.12,d);for(let y of[-1,1])g(h+y*e*.108,_,.14,e*.046,M*.94,.14,x);g(h,r+.78,1.36,e*.136,.26,.36,o(10765874)),g(h,r+.97,1.36,e*.139,.19,.38,o(4481581));for(let y of[-1,0,1])g(h+y*e*.039,r+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let m of[-1,1]){let h=n+(t?.246:.111)*e;q(i,u,0,h,m*s*.24,.31,.23,s*.6+.99)}}else{q(i,o(6648186),-.18*e,n+.78,-.4,e*.37,1.39,s*.51);for(let x=0;x<4;x++)q(i,u,-e*.18,n+.39+x*.237,s*.255-.35,e*.32,.12,.16);for(let x of[-1,1]){let m=e*.274*x;g(m,r+.78,.05,e*.362,1.39,.18,u);for(let h=-2;h<=2;h++)g(m+h*e*.069,r+.78,.184,e*.058,1.08,.1,t===3&&h!==x?a:o(5398121))}if(t===3){let x=c?.scene==="prism"?l:a;for(let m of[-1,1])g(m*e*.491,n*.67,.234,.13,n*.61,.14,x);g(0,n-.46,.22,e,.09,.16,x)}else for(let x=-2;x<=2;x++)g(x*e*.185,r-.43,.74,e*.165,.51,1.43,o(x%2?12074265:15583867))}}function xd(i,t,e,n,s,r){let o=[];for(let u=0;u<e;u+=4){let d=Math.abs(s(u));d>.013&&d>=Math.abs(s(u-4))&&d>Math.abs(s(u+4))&&o.push(u)}let a=[];for(let u of o.sort((d,p)=>Math.abs(s(p))-Math.abs(s(d))))a.every(d=>Math.min(Math.abs(u-d),e-Math.abs(u-d))>172)&&a.push(u);let l=r(1778480),c=r(7831431);for(let u of[50,100]){if(!a.length)continue;let d=document.createElement("canvas");d.width=256,d.height=144;let p=d.getContext("2d");p.fillStyle="#f5f3ec",p.fillRect(0,0,256,144),p.fillStyle=u===50?"#ef5125":"#207bd0",p.fillRect(0,0,256,17),p.fillStyle="#11203b",p.textAlign="center",p.font="900 119px Arial",p.fillText(String(u),128,123);let f=new Ve(d);f.colorSpace=ye,f.anisotropy=4;let g=new nn(new pe(1.74,.98),new te({map:f}),a.length),x=new Ue;for(let[m,h]of a.entries()){let _=h-u,M=-Math.sign(s(h)),y=n(_,M*8.38,2.57),v=n(_-9).sub(n(_)).normalize();x.position.copy(y),x.rotation.y=Math.atan2(v.x,v.z)-M*.19,x.updateMatrix(),g.setMatrixAt(m,x.matrix);let b=q(i,l,...y.toArray(),1.86,1.11,.12);b.quaternion.copy(x.quaternion),b.translateZ(-.084),Jt(i,c,n(_,M*8.38,-.12),y,.069)}t.add(g)}}function vd(i,t,e,n){let s=new We,r=new bn(1,1);s.layers.set(2);let o=new re,a=new k,l=new k,c=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:r.texture},mirrorGain:{value:0}},u=new It,d=0;return{dispose(){r.dispose()},render(p,f,g,x,m,h,_,M=!1){let y=g.weather==="Rain";if(!((y||h)&&!m&&g.quality!=="Economy"&&_>.81)){c.mirrorGain.value=0;return}if(!M&&!x&&g.quality!=="High"&&c.mirrorGain.value>0&&++d%2)return;let b=g.quality==="High"?768:384;r.setSize(b,Math.min(592,Math.round(b/p.aspect)));let w=n(f.d),E=n(f.d+1).sub(w);a.crossVectors(n(f.d,1).sub(w),E).normalize(),p.updateMatrixWorld(),s.position.copy(p.position).sub(w).reflect(a).add(w),p.getWorldDirection(l).reflect(a),s.up.set(0,1,0).applyQuaternion(p.quaternion).reflect(a),s.lookAt(l.add(s.position)),s.projectionMatrix.copy(p.projectionMatrix),s.projectionMatrixInverse.copy(p.projectionMatrixInverse),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let S=i.getRenderTarget(),T=i.getClearAlpha();i.getClearColor(u),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(S),i.setClearColor(u,T),c.mirrorGain.value=y?.61:.27}}}function yd(i,t){Object.assign(i.uniforms,t.userData.mirror),i.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);`),i.fragmentShader=`uniform float mirrorGain;uniform sampler2D mirrorFrame;varying vec4 mirrorCoord;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
    if(mirrorGain>0. && mirrorCoord.w>.1){
     vec2 q=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     q+=((grain.rg-.075)*vec2(.012,.052)+(mineral.xy-.5)*vec2(.009,.035))*(1.-filmDepth*.81);
     vec2 bounds=smoothstep(vec2(.0),vec2(.026),min(q,1.-q));
     vec4 echo=texture2D(mirrorFrame,q);
     float weight=mirrorGain*bounds.x*bounds.y*clamp(.37+3.*(grain.r-.061)+1.4*cloudy+.61*filmDepth,.18,1.);
     outgoingLight=outgoingLight*(1.-echo.a*weight)+echo.rgb*weight;
    }
    #include <opaque_fragment>`)}function yr(i,t){Object.assign(i.uniforms,t.userData.atmosphere),i.fragmentShader=`
 uniform vec3 skyTint, haze, solarDir, solarRGB;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+i.fragmentShader}function Md(i,t,e,n,s){var h;let r=e.material.map,o=i.children.find(_=>_.isHemisphereLight),a={color:t.color.clone(),fog:i.fog.color.clone(),density:i.fog.density},l=r.userData.atmosphere={skyTint:{value:new It},solarDir:{value:new k},solarRGB:{value:new It},haze:{value:new It},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0},skyTime:{value:0}};i.userData.skyLight=l,e.material.onBeforeCompile=_=>{yr(_,r),_.vertexShader=`varying vec3 skyRay;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
skyRay=position;`),_.fragmentShader=`varying vec3 skyRay;
`+_.fragmentShader,_.fragmentShader=`
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    `+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 cloudUV=vec2(cos(vMapUv.x*6.283),sin(vMapUv.x*6.283))*2.1/max(.085,vMapUv.y-.49);
        cloudUV+=vec2(.073,.017)*skyTime;
        float vapor=skyMist(cloudUV)*.57+skyMist(cloudUV*2.4)*.29+skyMist(cloudUV*5.1)*.14;
        float band=smoothstep(.572,.68,vMapUv.y)*smoothstep(.14,.54,outgoingLight.b+.28*amber);
        outgoingLight=skyGrade(mix(outgoingLight,vec3(.94,.94,.95),band*.43*smoothstep(.46,.82,vapor)));
        vec3 toward=normalize(skyRay);
        float disk=distance(toward,solarDir);
        float bloom=1.-.8*smoothstep(.46,.79,vapor)*band;
        float horizon=exp(-abs(toward.y)*7.);
        outgoingLight=mix(outgoingLight,haze,.13*horizon*(1.-veil));
        outgoingLight+=solarRGB*bloom*(.39*exp(-disk*3.7)+1.83*exp(-disk*21.)+3.1*(1.-smoothstep(.016,.021,disk)));
        outgoingLight+=vec3(1.,.39,.092)*horizon*amber*.27*exp(-disk*1.8);
        #include <opaque_fragment>`)};let c;function u(){return[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].map(_=>_.clone()).concat([t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value])}let d=(_,M,y)=>_.map((v,b)=>b<6?v.clone().lerp(M[b],y):v+(M[b]-v)*y);function p(_){[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].forEach((M,y)=>M.copy(_[y])),[t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value]=_.slice(6)}let f,g,x,m;return(h=i.userData).lamps??(h.lamps={value:0}),function _({time:M,weather:y,front:v},b=0,w=0){if(!v&&M==="Day to night"){x!==y&&(x=y,m=["Day","Sunset","Night"].map(qt=>{let H=_({time:qt,weather:y},b);return[u(),H]})),c=null,l.skyTime.value=b;let N=w<.5?0:1,Z=2*w-N,W=Z*Z*(3-2*Z),[st,dt]=m[N],[Et,Lt]=m[N+1];return p(d(st,Et,W)),dt+(Lt-dt)*W}if(v){let{event:N,mix:Z,sun:W}=v;f!==N&&(f=N,g=[N.time,N.finish].flatMap(Et=>[N.weather,N.front].map(Lt=>{let qt=_({time:Et,weather:Lt},b);return[u(),qt]}))),c=null,l.skyTime.value=b;let st=Et=>d(g[Et][0],g[Et+1][0],Z);p(d(st(0),st(2),W));let dt=Et=>g[Et][1]*(1-Z)+g[Et+1][1]*Z;return dt(0)*(1-W)+dt(2)*W}l.skyTime.value=b;let E=n===3,S=M==="Night"||M==="Circuit"&&E,T=y==="Rain",I=y==="Dust",C=y==="Mist",F=M==="Sunset",R=S?1:T?.68:F||C?.39:0,L=M+y;if(L===c)return R;c=L,l.wet.value=+T,l.amber.value=F?E?.94:.54:0,l.daylight.value=E&&!S?1:0,l.veil.value=C?.91:I?.48:T?.39:0;let D=l.skyTint.value;D.set(S?E?16777215:4347788:F?16159352:16777215),T&&D.multiplyScalar(.64),E&&!S&&D.multiplyScalar(2.15),t.color.copy(a.color),M!=="Circuit"&&t.color.set(S?10337535:F?16755561:16774367),(T||C)&&t.color.lerp(new It(13822463),.72),t.intensity=(S?1.22:F?3.09:3.44)*(T?.49:C?.61:1),o.color.set(S?9018108:F?16762010:15070463),o.groundColor.set(S?5584995:13350560),o.intensity=S?E?1.22:.82:T?1.84:1.22,i.environmentIntensity=S?E?1.04:.51:T?1.05:1.59;let B=i.fog;return B.color.copy(a.fog),M!=="Circuit"&&B.color.set(S?1648975:F?16358518:12048098),(I||C||T)&&B.color.set(I?13998436:C?14016491:8821933).multiplyScalar(S?.115:1),l.haze.value.copy(B.color),B.density=C?.019:I?.0105:T?.008:a.density,s.roughness=T?.28:E&&S?.42:.81,R}}function _d(i,t){let e=new Mo,n=new pe(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=new Float32Array(i*4);for(let a=0;a<s.length;a++)s[a]=Math.random();e.setAttribute("seed",new Ji(s,4));let r=new $e({transparent:!0,depthWrite:!1,side:ie,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new It},opacity:{value:0}},vertexShader:`
   attribute vec4 seed;
   uniform float seconds,speed;
   varying vec2 uvp;varying float fade;
   void main(){
     uvp=position.xy*2.;
     ${t?`
     float z=1.+mod(31.*seed.z-seconds*4.,31.);
     float x=(seed.x-.5)*46.;
     float y=mod(seed.y*18.-seconds*(10.+6.*seed.w),18.)-9.;
     vec4 v=vec4(x+.075*y,y,-z,1.);
     v.xy+=vec2(position.x*(.009+z*.0009)+position.y*(.039+x*.015*speed),position.y*(.24+seed.w*.36));
     fade=(.32+.68*seed.w)*smoothstep(1.,4.,z);
     `:`
     float t=fract(seed.x+seconds*(1.09+.57*seed.z));
     vec3 local=vec3((seed.y<.5?-1.:1.)*(.9+t*(seed.z-.18)*1.4),.13+t*(.18+seed.w*.89),1.53+t*(2.+speed*7.4));
     local.x+=.65*t*sin(t*6.+seed.w*19.);local.y+=.63*t*t; vec4 v=modelViewMatrix*vec4(local,1.);
     v.xy+=position.xy*(.24+t*1.38)*(.55+seed.z);
     fade=smoothstep(0.,.15,t)*(1.-t);
     `}
     gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
    uniform vec3 tint;uniform float opacity;
    varying vec2 uvp; varying float fade;
    void main(){
     float k=max(0.,1.-dot(uvp,uvp));
     gl_FragColor=vec4(tint,k*k*fade*opacity);
     #include <colorspace_fragment>
    }`}),o=new ze(e,r);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function bd(i,t){let e=_d(4100,!0),n=Array.from({length:4},()=>_d(108,!1));i.add(e,...n);let s=new Float32Array(144),r=new ce,o=new Xe(s,3);r.setAttribute("position",o);let a=new ro(r,new cr({color:16765817,transparent:!0,depthWrite:!1,blending:Ni}));return a.frustumCulled=!1,i.add(a),(l,c,u,d,p,f,g)=>{let x=u.weather==="Rain",m=u.weather==="Dust",h=g.gear.shock;if(a.visible=!d&&u.motion&&h>.025&&u.camera!=="Cockpit",a.visible){let v=g.gear.zone,b=c[l.indexOf(g)].root;a.position.copy(b.position),a.quaternion.copy(b.quaternion),a.material.opacity=Math.min(1,h*2.8);for(let w=0;w<24;w++){let E=w*2.4,S=(p*4+w*.618)%1;for(let T=0;T<2;T++){let I=S+.07*T,C=v<2?.76*Math.sin(E):v===3?1.09:-1.09;o.setXYZ(2*w+T,C+I*.85*Math.cos(E),Math.max(.1,.34+I*(1.2+Math.sin(E))-1.6*I*I),(v===0?-2.1:v===1?2.1:0)+I*(2.72+.88*Math.sin(E)))}}o.needsUpdate=!0}let _={Economy:.32,Balanced:.68,High:1,Auto:.78}[u.quality],M=(v,b,w,E,S)=>{v.geometry.instanceCount=Math.round(b*_);let T=v.material.uniforms;T.seconds.value=p,T.speed.value=w,T.tint.value.set(E),T.opacity.value=S},y=u.front?.rain??Number(x);e.visible=y>.015,e.visible&&M(e,4100*y,g.v/65,14808319,(f?.49:.68)*Math.sqrt(y)),n.forEach((v,b)=>{let w=l[b],E=w&&!x&&!m&&(w.gear.sliding||w.slip>.41||w.tyres.rotor>460&&w.brake),S=w?.gear.shock||0;v.visible=!!w&&!d&&c[b].root.visible&&w.v>4&&(S>.18||E||x||m||Math.abs(w.x)>5.21||t===2&&w.brake),v.visible&&(v.position.copy(c[b].root.position),v.quaternion.copy(c[b].root.quaternion),M(v,108,w.v/65,S>.18?16757850:E?13159377:x?14478079:t===2||m?14129504:13218188,(E?Math.min(.49,.09+w.slip*.29+Math.abs(w.gear.yaw)):Math.min(.27,w.v*.005))*(f?.69:1)))})}}function Sd(i){let t={clock:{value:0},wetness:{value:0},a:{value:1},blade:{value:0},pivot:{value:0},radius:{value:1}},e=new $e({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
 uniform float clock,wetness,a,blade,pivot,radius;
 float hash(vec2 uv){return fract(sin(dot(uv,vec2(13.57,68.33)))*17734.25);}
 float drops(vec2 uv,float freq){
  vec2 v=uv*freq;
  float n=hash(vec2(floor(v.x),.227));
  v.y+=clock*(.15+n*n*1.52);v.x+=.025*sin(v.y*2.5+n*7.);
  vec2 id=floor(v);
  float r=hash(id);
  vec2 q=fract(v)-.28-.44*vec2(r,hash(id+1.));
  q.y*=.75;
  float norm=length(q)/(.07+r*.101);
  return (.62*exp(-abs(norm-.82)*10.)+.9*exp(-dot(q-.047,q-.047)*630.)) * smoothstep(.48,.97,r);
 }
 void main(){
  vec2 p=vec2((st.x*2.-1.)*a,st.y*2.-1.);
  if(p.y<-.43)discard;
  vec2 v=p-vec2(pivot,-.614);
  float theta=atan(v.y,v.x);
  float cleared=1.;
  if(blade>.0&&theta>.061&&theta<1.821&&length(v)<radius){
    float sweep=acos(clamp(1.-(theta-.061)/.88,-1.,1.));
    float age=min(mod(clock*5.3-sweep,6.283),mod(clock*5.3+sweep,6.283));
    cleared=smoothstep(.25,4.4,age);
  }
  float alpha=(drops(p,18.)+.7*drops(p*1.07+.235,33.))*wetness*cleared;
  gl_FragColor=vec4(.78,.91,1.,min(.7,alpha*.63)*smoothstep(-.43,-.27,p.y));
 }`}),n=Xt(i,new pe(2,2),e,0,0,-1.02);return n.renderOrder=95,(s,r,o,a,l)=>{let c=r.front?.rain??+(r.weather==="Rain");n.visible=s.car!==3&&c>.015,n.scale.set(a*1.02,1.02,1),t.a.value=a,t.wetness.value=c,t.clock.value=o,t.blade.value=l.visible?1:0,t.pivot.value=l.position.x,t.radius.value=l.scale.x*1.086}}function wd(i){let t=document.createElement("canvas");t.width=1440,t.height=450;let e=t.getContext("2d");e.scale(1.5,1.5);let n=new Ve(t);n.colorSpace=ye,n.minFilter=sn,n.generateMipmaps=!1;let s=Xt(i,new pe(.78,.244),new te({map:n,fog:!1}),0,-.517,-.853),r=["#ff6847","#62ccff","#f6c643","#f8af7c","#ffb849","#4fffff","#ff7840","#b0fa7a","#5af8e1","#ff86ad","#ffdb47","#cbb8ff"];function o(c,u,d,p,f="#f5f9ff"){e.font="bold "+p+"px Arial",e.fillStyle=f,e.fillText(d,c,u)}function a(c,u,d,p,f){e.save(),e.translate(c,150);let g=h=>(.76+1.48*h)*Math.PI;function x(h,_,M,y=0,v=1){e.strokeStyle=M,e.lineWidth=_,e.beginPath(),e.arc(0,0,h,g(y),g(v)),e.stroke()}x(127,4,"#5a6974"),x(118,9,"#273746"),x(118,9,f,0,Math.min(1,u)),x(125,7,"#ff4930",.84,1);let m=d===10?50:40;for(let h=0;h<=m;h++){let _=g(h/m),M=Math.cos(_),y=Math.sin(_);e.lineWidth=h%5?2:5,e.strokeStyle=h>m*.84?"#ff6657":"#dcf5ff",e.beginPath(),e.moveTo(110*M,110*y),e.lineTo((h%5?103:95)*M,(h%5?103:95)*y),e.stroke(),h%5||o(77*M,77*y+8,Math.round(d*h/m*10)/10,21)}o(0,95,p,21,"#93adbe"),e.rotate(g(Math.min(1,u))),e.fillStyle="#ff4b27",e.beginPath(),e.moveTo(-19,-6),e.lineTo(111,0),e.lineTo(-19,6),e.fill(),e.fillStyle="#9aaab3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.restore()}let l;return(c,u,d,p,f)=>{s.scale.setScalar(u);let g=Math.round(c.v*3.6),x=r[c.car],m=[g,Math.floor(c.tyres.temperature),Math.floor(c.tyres.rotor),Math.round(c.gear.damage*100),Math.round(c.tyres.plane*10),Math.round(c.throttle*10),c.pit?.tyre,c.car,p,Math.round(d/50),c.brake,c.gear.sliding,c.boost>0].join("-");if(m===l)return;l=m;let h=e.createLinearGradient(0,0,0,300);h.addColorStop(0,"#233344"),h.addColorStop(.55,"#08121e"),h.addColorStop(1,"#03060b"),e.fillStyle=h,e.fillRect(0,0,960,300),e.textAlign="center";let _=[2,5,8,11].includes(c.car),M=[1,4,7,10].includes(c.car);if(_){for(let[v,b,w,E]of[[153,d,f,"ENGINE RPM"],[807,Math.floor(c.tyres.temperature)+"\xB0",c.tyres.temperature/125,"TYRE TEMP"]]){o(v,79,E,30,x),o(v,166,b,64);for(let S=0;S<16;S++)e.fillStyle=S<w*16?S>13?"#ff6040":x:"#223f52",e.fillRect(v-111+S*14,200,10,32)}o(801,271,"BRAKES "+Math.round(c.tyres.rotor)+"\xB0",23),o(153,271,"BODY "+Math.round(100-100*c.gear.damage)+"%",23)}else a(158,d/1e4,10,"RPM \xD7 1000",x),M?(o(802,65,"TYRES",27,x),o(802,132,Math.floor(c.tyres.temperature)+"\xB0C",53),o(802,191,"BRAKES",27,x),o(802,252,Math.floor(c.tyres.rotor)+"\xB0C",53)):a(802,g/240,240,"KM/H",x);for(let v of[307,647]){let b=v===307?Number(c.brake):c.throttle;e.fillStyle="#192f46",e.fillRect(v,98,10,106),e.fillStyle=v===307?"#f85342":x,e.fillRect(v,204-106*b,10,106*b)}let y=c.tyres.plane>.15?"AQUAPLANING":c.tyres.rotor>500?"BRAKE TEMP":c.gear.damage>.58?"BODY DAMAGE":"";o(480,48,y||qe[c.car].name.toUpperCase(),30,y?"#ff9b54":x),c.pit&&o(568,274,c.pit.tyre.toUpperCase(),19,x);for(let v=0;v<24;v++)e.fillStyle=v>f*24?"#2e4053":v>19?"#ff4932":v>15?"#ffc400":x,e.fillRect(312+v*14,63,11,12);o(438,191,g,127),o(591,183,p,86,x),o(435,229,"KM/H",26),o(589,224,"GEAR",23),o(c.pit?427:480,275,c.gear.sliding?"DRIFT":c.brake?"BRAKE":c.boost?"BOOST":d+" RPM",26,c.brake?"#ff7c44":x),n.needsUpdate=!0}}function Td(i){let t=new We(27,4,.16,360),e=new bn(352,88),n=new $t;i.add(n),n.position.set(.16,.77,-.977);let s=new te({color:658451,fog:!1});q(n,s,0,.15,-.021,.06,.21,.065),q(n,s,0,0,0,.68,.195,.051,.022);let r=new pe(.626,.156),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setX(l,1-o.getX(l));let a=new te({map:e.texture,fog:!1});return Xt(n,r,a,0,0,.029),{render(l,c,u,d,p){if(n.visible=p,!p)return;t.position.copy(d(u.d-1.6,u.x,1.48)),t.lookAt(d(u.d-15,u.x*.94,1.03));let f=l.getRenderTarget();i.visible=!1,l.setRenderTarget(e),l.render(c,t),l.setRenderTarget(f),i.visible=!0},dispose(){e.dispose()}}}function Ed(i){let t=new $t,e=new $t,n=new $t;i.add(t),t.add(e,n);let s=v=>new te({color:v,fog:!1}),r=new Ge({color:1581872,roughness:.67,fog:!1}),o=s(3423824),a=new Ge({color:9740461,metalness:.73,roughness:.28,fog:!1}),l=s(16767298),c=s(263954),u=s(16777215),d=[-1,1].map(v=>{let b=new $t;return t.add(b),q(b,r,0,0,0,.133,2.6,.12,.035),q(b,o,-v*.069,0,0,.012,2.6,.04),b.rotation.z=v*.25,b}),p=q(t,r,0,.97,-1,8,.16,.08,.035);q(n,r,0,-.88,-1.03,9,.56,.26,.097),q(n,o,0,-.647,-.924,9,.029,.03),q(n,u,0,-.712,-.9,9,.018,.04),q(n,c,0,-.614,-.992,.93,.32,.19,.09),q(n,o,0,-.609,-.924,.806,.266,.097,.044);for(let v of[-1,1]){q(n,c,.83*v,-.74,-.898,.49,.135,.06,.029);for(let b=0;b<4;b++)q(n,o,.83*v,-.697-.026*b,-.864,.446,.012,.011);q(n,a,.856*v,-.735,-.858,.046,.055,.012)}for(let v of[-1,1]){for(let b=0;b<31;b++)q(n,a,v*(.49+b*.026),-.677,-.888,.016,.003,.004);q(n,a,v*.321,-.77,-.825,.103,.237,.032,.015).rotation.z=v*.29,q(n,c,v*.321,-.748,-.8,.046,.008,.003),v>0&&q(n,c,v*.321,-.748,-.8,.008,.046,.003)}q(n,c,0,-.539,-.921,.871,.322,.105,.046),q(n,a,0,-.541,-.872,.809,.273,.015,.007);let f=new Ge({color:1645603,roughness:.74});for(let v of[-1,1]){for(let b=0;b<22;b++)q(n,l,v*(.49+.031*b),-.675,-.915,.018,.0024,.003);for(let b=0;b<5;b++){let w=v*(.56+b*.051);q(n,f,w,-.838,-.841,.043,.044,.018,.005),q(n,b===0?l:a,w,-.835,-.83,.019,.004,.003)}q(n,a,v*.337,-.683,-.784,.063,.167,.027,.012).rotation.z=-v*.21,q(n,u,v*.337,-.676,-.768,.031,.006,.006),v>0&&q(n,u,.337,-.676,-.768,.006,.031,.006)}let g=[];for(let v of[-1,1]){let b=new $t;t.add(b),g.push(b),b.position.set(v*.652,-.715,-.829),Xt(b,new Sn(.076,.076,.018,32),c).rotation.x=Math.PI/2,Xt(b,new Le(.078,.007,6,32),a,0,0,.011);for(let w=0;w<11;w++){let E=6.283*w/11;q(b,o,.041*Math.cos(E),.041*Math.sin(E),.012,.068,.008,.01).rotation.z=E+.43}Xt(b,new Le(.016,.005,5,20),l,0,0,.02),Se(b)}Se(n);let x=(v,b,w,E)=>Xt(e,new Le(b,w,12,72),v,0,0,E);x(c,.344,.051,0),x(o,.343,.041,.012),x(r,.342,.039,.018),x(a,.307,.004,.026),q(e,l,0,.341,.017,.026,.088,.092,.009);for(let v of[-1,1]){q(e,o,v*.18,.019,0,.306,.109,.044,.018).rotation.z=v*.11,q(e,a,v*.186,.057,.024,.29,.013,.01).rotation.z=v*.11;for(let b=0;b<3;b++)q(e,b?c:u,v*(.151+b*.044),.011,.028,.031,.034,.012,.005)}q(e,c,0,0,.029,.27,.19,.053,.042),q(e,r,0,0,.063,.237,.155,.032,.036);for(let v of[-1,1])q(e,l,v*.023,0,.081,.022,.078,.007).rotation.z=-.38;for(let v=0;v<80;v++){let b=Math.PI*v/40;q(e,l,.312*Math.cos(b),.312*Math.sin(b),.047,.011,.002,.003).rotation.z=b+1.57}Se(e);let m=Sd(t),h=wd(t),_=Td(t),M=new $t;return t.add(M),q(M,c,.294,0,0,.59,.018,.016),q(M,c,.767,.024,0,.63,.027,.017,.004).rotation.z=.116,q(M,o,.764,.029,.011,.56,.006,.008).rotation.z=.116,Se(M),Object.assign((v,b,w,E)=>{if(t.visible=b,!b)return;let S=Math.tan(i.fov*Math.PI/360),T=i.aspect;t.scale.set(S,S,1);let I=Math.min(1,T*1.67),C=[1,4,7,10].includes(v.car),F=[0,3,6,9].includes(v.car);g.forEach(B=>B.visible=F||C),f.color.set(C?2831928:F?4797480:790811),e.scale.setScalar(I*(C?1.045:1)),e.position.set(0,-.559-.381*I,-.738),e.scale.y*=[2,5,8,11].includes(v.car)?.85:1,e.rotation.x=-.17,M.visible=w.weather==="Rain"&&w.motion&&v.car!==3,M.position.set(-Math.min(.39,T*.52),-.614,-1.01),M.rotation.z=.061+.88*(1-Math.cos(E*5.3)),M.scale.setScalar(Math.min(1,T*1.37)),m(v,w,E,T,M),l.color.set([15189146,7585791,16173927,16755312,16742473,5832687,13471350,13690286,9893628,16746157,16766276,13217791][v.car]),r.color.set(v.car===3?[7487527,2497819,9131833][v.kit?.[6]||0]:[3352609,1648963,1710882,7487527,3288363,1316897,4466475,2108456,1385523,4794170,3026999,2367036][v.car]),e.rotation.z=-v.turn*1.17+v.gear.yaw*1.52,u.color.set(li[v.color]),p.visible=v.car!==3,d.forEach((B,N)=>{B.visible=T>1&&v.car!==3,B.position.set((N?1:-1)*(T-.019),0,-1)});let{rpm:R,gear:L,rev:D}=Il(v);h(v,Math.min(1,T*1.98),R,L,D)},{mirror:_})}function Ad(i,t,e,n,s,r,o){let a=i.aspect,l=t.car===4,c=e.camera==="Cinematic",u=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let x=e.camera==="Cockpit",m=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04,1.17,1.54,1.03][t.car],h=t.x-(x?.27:0);i.fov=tn(64/a,62,83)+u*4,i.position.copy(n(t.d+(x?.22:t.car===1?.91:1.11),h,m+(x?.04:.08))),i.lookAt(n(t.d+10,h*.89+t.dx*.065+t.gear.yaw*5.2,m-.93)),r.valid=!1;return}let d=tn((1.2-a)*2.6,0,2.2)+(l?.65:0);if(i.fov=tn(Math.max(c?41:45,63/a)+u*(c?9:6.5),41,84),!c){i.position.copy(n(t.d-7.15-d,t.x*.94,2.38+d*.38)),i.lookAt(n(t.d+8,t.x*.8,.34)),r.valid=!1;return}let p=r.valid?1-Math.exp(-o*6.5):1,f=e.motion?Math.sin(t.d*.009+.54):.66,g=tn(t.x*.85+f*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);r.x+=(g-r.x)*p,r.roll+=((e.motion?tn(s(t.d+3)*u*2.3-t.turn*.029,-.072,.072):0)-r.roll)*p,r.valid=!0,i.position.copy(n(t.d-6.68-d,r.x,(l?2.08:1.49)+d*.49+Math.abs(f)*.52)),i.lookAt(n(t.d+1.7,t.x+(t.x-r.x)*.27,.77+(l?.28:0))),i.rotateZ(r.roll)}function Cd(i){let t=new Di,e=new xs(-1,1,1,-1,0,1),n={frame:{value:null},force:{value:0}},s=Xt(t,new pe(2,2),new $e({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),r=new Dt;return{draw(o,a,l,c,u,d){if(!d.motion||d.quality==="Economy"||u.v<=31)return;let p=i.getPixelRatio(),f=Math.floor(l*p),g=Math.floor(c*p),x=n.frame.value;(!x||x.image.width!==f||x.image.height!==g)&&(x?.dispose(),x=n.frame.value=new oo(f,g),x.minFilter=x.magFilter=sn),n.force.value=(u.v-31)*52e-5,i.copyFramebufferToTexture(x,r.set(Math.floor(o*p),Math.floor(a*p))),i.render(t,e)},dispose(){n.frame.value?.dispose(),s.geometry.dispose(),s.material.dispose()}}}function Rd(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=4096;let r=s.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s.width,s.height);let o=2301+i,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;r.fillStyle="#161616";for(let[c,u,d,p]of t){let f=e(c),g=e(c,1).sub(f),x=e(c+1).sub(f).normalize(),m=n.clone().multiplyScalar(-d/n.y),h=u+m.dot(g),_=c+m.dot(x);if(!(Math.abs(h)>7+p))for(let M=0;M<32;M++){let y=a()*6.283,v=p*Math.sqrt(a()),b=h+Math.cos(y)*v,w=_+Math.sin(y)*v;if(!(Math.abs(b)>8))for(let E=0;E<65;E++){let S=b+(a()+a()-1)*1.65,I=1-(w+(a()+a()-1)*1.75+zt)%zt/zt;r.globalAlpha=.18+a()*.42,r.beginPath(),r.ellipse((S/14+.5)*s.width,I*s.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),r.fill()}}}let l=new Ve(s);return l.wrapT=In,l}function Id(i,t,e,n,s,r){e.forEach((o,a)=>{let l=i[a];if(!l||!t[a].root.visible||r){o.set(100,0,0,0);return}let c=s(l.d),u=s(l.d,1).sub(c),d=s(l.d+1).sub(c).normalize(),p=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98,1.16,1.5,1.01][l.car]+(l.suspension?.heave??0);o.set(l.x,l.d,-n.dot(u)*p/n.y,-n.dot(d)*p/n.y)})}function Pd(i,t,e){i.uniforms.aggregateMap={value:t.userData.aggregate},i.uniforms.footprints={value:t.userData.shadows},i.uniforms.canopy={value:t.userData.canopy},i.uniforms.breeze=t.userData.clock,i.fragmentShader=`
    uniform vec4 footprints[4];
    uniform sampler2D canopy, aggregateMap;
    uniform float breeze;
    float softBody(vec2 p,vec2 size,float feather){
      vec2 q=abs(p)-size+.29;
      return 1.-smoothstep(.25-feather,.32+feather,length(max(q,vec2(0.))));
    }
    `+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float polish=clamp(rubber+.09+striping+joint*.74+.29*paint,0.,1.);
      float roughStone=roughnessFactor+.08-.26*polish+(grain.r-.075)*.72+(mineral.b-.66)*.34;
      roughnessFactor=clamp(mix(roughStone,.1,filmDepth),.098,.96);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${od}
    `).replace("#include <opaque_fragment>",`
      float shade=1.-.29*smoothstep(5.15,7.,abs(x));
      float wash=.2+.8*clamp(solarRGB.r,0.,1.);
      // Keep the soft contact patch when the direct sun is obscured.
      float skyFacing=clamp(dot(normalize(vViewPosition),normal),.0,1.);
      float grazing=pow(1.-skyFacing,4.);
      vec3 roadRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float solarTrace=pow(max(.0,dot(roadRay,solarDir)),mix(22.,110.,filmDepth));
      outgoingLight+=solarRGB*solarTrace*(.012+.21*filmDepth)*grazing;
      outgoingLight+=skyGrade(vec3(.5,.59,.74))*.057*grazing*(1.-.66*wet);
      for(int i=0;i<4;i++){
        vec4 car=footprints[i];
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${zt.toFixed(1)})-12.);
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),wash*max(.36*soft,${e===3?".34":".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${zt.toFixed(1)})).r;
      float noon=smoothstep(.22,.52,solarDir.y);
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),mix(1.,leaf,noon));
      outgoingLight*=mix(vec3(1.),foliage,wash*${e===3?".23":".92"})*shade;
      #include <opaque_fragment>`)}function Qc(i,t,e=!1){let n=new Ge({color:i,side:ie,metalness:e?.73:.04,roughness:e?.33:.69});return n.onBeforeCompile=s=>{s.uniforms.grit={value:t},s.vertexShader=`varying vec3 worldPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},n}function Ts(i,t,e,n,s){var l;Se(e);let r=e.children.map(({geometry:c,material:u})=>{let d=new nn(c,u,n);return d.name=t,d.instanceMatrix.setUsage(Ro),d.frustumCulled=!1,i.add(d),d}),o=new Ue,a=c=>{for(let u=0;u<n;u++){s(o,c,u),o.updateMatrix();for(let d of r)d.setMatrixAt(u,o.matrix)}for(let u of r)u.instanceMatrix.needsUpdate=!0};((l=i.userData).machines??(l.machines=[])).push(a),a(0)}function tl(i,t,e){let n=new $t,s=e(12239558),r=e(13056793),o=e(1584965);Jt(n,e(2568512),mt(0,0,0),mt(0,-1.78,0),.083),q(n,s,0,-.07,0,1.38,.27,.26),q(n,r,0,-3.48,0,3.08,.76,2.36,.16),q(n,o,0,-2.52,0,3.04,1.31,2.28,.12),q(n,s,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])q(n,s,a*.713,-2.57,0,.084,1.38,2.32),q(n,r,a*1.45,-2.57,0,.088,1.38,2.31),q(n,s,0,-3.22,a*1.18,2.99,.06,.048);Ts(i,"Cable car",n,t.length,(a,l,c)=>{let{at:u,heading:d}=t[c],p=l*.111+Math.floor(c/2)*.91+c%2*Math.PI,f=.5+.465*Math.cos(p);a.position.copy(u(f)),a.rotation.set(.022*Math.sin(p*3),d,.013*Math.sin(p*2),"YXZ")})}function Dd(i,t,e,n,s){let r=new $t;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,l=(u,d)=>[u*Math.cos(a)-d*Math.sin(a),u*Math.sin(a)+d*Math.cos(a),d*.45],c=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([u,d])=>[l(u,-d),l(u,d)]);Vt(r,e,c.slice(0,-1)),Vt(r,n,c.slice(-2))}Xt(r,new Qn(1.41,12,8),s),Ts(i,"Rotor",r,t.length,(o,a,l)=>{o.position.copy(t[l]),o.rotation.z=l*2.431-a*(1.04+.055*Math.sin(l*4))})}function Ld(i,t,e,n,s,r,o,a){let l=new $t,c=new $t,u=f=>f*Math.PI/16,d=(f,g)=>mt(28*Math.cos(u(f)),28*Math.sin(u(f)),g);for(let f of[-1,1])for(let g=0;g<32;g++)Jt(l,f>0?s:n,d(g,2*f),d(g+1,2*f),.25),Jt(l,r,mt(),d(g,f*2),.067),Jt(l,e,d(g,f*2),d(g+1,-f*2),.105);Xt(l,new Qn(2.8,16,8),a),q(c,o,0,-.65,0,2.64,2.89,3.6,.34),q(c,n,0,-.36,0,2.68,1.18,3.67,.113),q(c,s,0,-1.71,0,2.64,.17,3.63);for(let f of[-.62,.62])q(c,o,f,-.36,0,.091,1.32,3.69);let p=f=>f*Math.PI/73;Ts(i,"Wheel rim",l,t.length,(f,g,x)=>{f.position.copy(t[x]),f.rotation.z=p(g)}),Ts(i,"Observation pod",c,t.length*32,(f,g,x)=>{let m=u(x%32)+p(g);f.position.set(28*Math.cos(m),28*Math.sin(m),0).add(t[Math.floor(x/32)])})}function Ud(i,t,e,n,s,r,o,a){let l=n(16249564),c=n(1663643),u=n(3159881);if(t==="chalk"){for(let f of[72,824,1508]){let g=f===72?8:5;for(let x=0;x<=g;x++){let m=f+x*21;for(let h of[-1,1]){s(m,h*9.3,-1,1.65,18,2.2,l);for(let _ of[1.2,4.85,5.36])s(m,h*9.3,_,1.93,.24,2.6,c)}for(let h=0;h<18;h++){let _=(M,y)=>e(m,9.26*Math.cos(M*Math.PI/18),5.37+y*Math.sin(M*Math.PI/18));r(l,_(h,7.46),_(h+1,7.46),.81),r(c,_(h,6.68),_(h+1,6.68),.123)}if(x<g)for(let h of[-1,1])r(l,e(m,h*9.3,7.31),e(m+21,h*9.3,7.31),.52),r(c,e(m,h*9.3,7.89),e(m+21,h*9.3,7.89),.084)}}let d=new $t;q(d,l,0,.32,0,3.25,1.6,11,.71),q(d,c,0,.76,0,3.34,.25,10.4,.1),Jt(d,u,mt(),mt(0,16,0),.081);for(let f of[-1,1]){let g=[];for(let x=0;x<=10;x++){let m=x/10;g.push([[0,2+13*m,f*.36],[.86*Math.sin(Math.PI*m),2+12.94*m,f*(.36+5.32*(1-m))]])}Vt(d,f===1?l:c,g)}let p=[113,162,219,251,842,903,1516,1577].map((f,g)=>{let x=e(f,23+10*(g%3));return x.y=-4.67,x});Ts(i,"Regatta",d,p.length,(f,g,x)=>{f.position.copy(p[x]),f.position.y+=Math.sin(x+1.5*g)*.18,f.rotation.set(.02*Math.sin(g+x),x*1.59+g*.013,.068*Math.sin(1.6*g+x))})}if(t==="ember"){let d=n(9191970),p=n(12282168),f=a(16764024);for(let g of[91,678,1368]){for(let x=0;x<=12;x++){let m=g+x*9;s(m,0,7.04,19,.39,.54,d);for(let h of[-1,1])s(m,9*h,2,.66,11,.64,d),r(p,e(m,9*h,4.03),e(m,4.46*h,7.1),.23),r(p,e(m,9*h,7.25),e(m,0,10.72),.37),x<12&&(r(d,e(m,h*9,1.1),e(m+9,h*9,6.89),.214),r(d,e(m,h*9,6.89),e(m+9,h*9,1.1),.21),s(m+4.5,h*9,1.08,.4,.68,9.15,p)),x%2===0&&s(m,4.85*h,6.68,1.21,.153,.49,f)}for(let x of[-1,1])o(u,g,g+108,0,10.76,x*10,7.1)}}if(t==="redgum"){let d=new $t,p=n(12668199),f=[];for(let g=0;g<24;g++){let x=[];for(let _=0;_<=10;_++){let M=1.11*_,y=v=>[M*Math.cos(v*Math.PI/12),M*M*.029,M*Math.sin(v*Math.PI/12)];x.push([y(g),y(g+1)])}Vt(d,l,x);let m=g*Math.PI/12,h=mt(11*Math.cos(m),3.54,11*Math.sin(m));Jt(d,u,mt(0,-1.17,0),h,.088),g%8===0&&Jt(d,u,h,mt(0,8.53,0),.093)}q(d,p,0,8.62,0,1.32,1.72,1.32);for(let[g,x]of[146,224,352,894,972,1378,1832,1921].entries()){let m=g%2?32:25,h=e(x,m,12.8);f.push(h),r(l,e(x,m,-10),h,2.26,1.14),s(x,m,9.82,5.3,1.73,5.3,p)}Ts(i,"Dish",d,f.length,(g,x,m)=>{g.position.copy(f[m]),g.rotation.set(.66+Math.sin(m+x*.14)*.21,m*1.61+.35*Math.sin(.2*x),0,"YXZ")})}if(t==="dock"){let d=n(13659172),p=a(16756274),f=a(1894141),g=[n(3303812),n(11093049),n(2256231),n(14916150),n(10399408)];for(let x of[68,875,1736])for(let m=0;m<4;m++){let h=x+46*m;for(let _ of[-1,1]){let M=(y,v)=>e(h,y*_,v);r(d,M(10,-10),M(11,22),.96),r(d,M(11,27),M(32,16),.26),r(d,M(11,27),M(1,16),.21),s(h,_*10.6,26.98,1.53,2.04,1.95,p),s(h,_*10.6,20.39,1.46,12.85,1.61,d);for(let y=0;y<6;y++)r(d,M(y*5,13.6+y%2*2.4),M((y+1)*5,16-y%2*2.4),.26);s(h,_*10.12,6.57,.19,11.76,.22,f)}for(let _ of[13.5,16.02])s(h,0,_,66,.73,1.98,d);s(h,0,13.03,20,.18,1.28,p);for(let _=0;_<3;_++){let M=h+_*14;for(let y=0;y<2+(_+m)%3;y++){s(M,13,1.41+y*2.73,3.25,2.62,13.73,g[(m+_*2+y)%5]);for(let v=0;v<8;v++)s(M-5.87+v*1.66,11.37,1.41+y*2.73,.074,2.54,.09,u)}s(M,13,-2.45,4,5.08,14.1,u)}}}}function Nd(i,t,e,n){let s=n(16117472),r=n(4739169),o=n(1384493),a=n(12209449),l=n(359560),c=m=>new te({color:m,side:ie}),u=c(16774868),d=c(6155775),p=c(16733337),f=(m,h,_,M,y=M)=>Jt(i,m,h,_,M,8,y);function g(m,h,_,M,y,v,b){let w=e(m+1).sub(e(m-1)).normalize(),E=q(i,b,...e(m,h,_).toArray(),M,y,v);return E.rotation.order="YXZ",E.rotation.y=Math.atan2(-w.x,-w.z),E.rotation.x=Math.asin(w.y),E}function x(m,h,_,M,y,v,b){let w=[];for(let E=h;E<=_;E+=2)w.push([e(E,M,y).toArray(),e(E,v,b).toArray()]);Vt(i,m,w)}if(Ud(i,t,e,n,g,f,x,c),t==="span"){for(let m of[84,174,970,1060]){for(let h of[-1,1]){let _=(y,v)=>e(m,h*y,v),M=_(8.75,38);f(s,_(9,-9),M,1.33,.54),f(l,_(9.73,1),_(9.12,39),.54,.18),f(a,_(8.75,37.6),_(8.75,39.1),.6);for(let y of[-1,1])for(let v=0;v<9;v++){let b=e(m+y*(12+3.88*v),h*8.24,.64);f(s,_(8.75,23+1.72*v),b,.076),f(l,b,b.clone().add(mt(0,1,0)),.17)}}for(let h of[16,31])g(m,0,h,18,1.3,1.56,s),g(m,0,h,17,.69,1.63,l)}for(let m of[42,926])for(let h of[-1,1])x(l,m,m+180,8.1*h,.1,8.1*h,1),x(s,m,m+180,8*h,.94,8.2*h,.94);for(let[m,h]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let _=e(h,32+m%3*9);_.y=-4.9;let M=(v,b,w)=>_.clone().add(mt(v,b,w)),y=12+m%4*2;f(o,_,M(0,y,0),.09),Vt(i,s,[[-5,-4,-1,4,7].map(v=>M(v,.03,0).toArray()),[-5,-4,-1,4,7].map(v=>M(v,1.25,Math.sin(v)*.17).toArray())]);for(let v of[-1,1]){let b=[];for(let w=0;w<=9;w++){let E=w/9;b.push([M(.16*v,1.9+E*(y-2.4),0).toArray(),M((.16+(1-E)*5.6)*v,2.6+E*(y-3.1),1.4*(1-E)).toArray()])}Vt(i,v===1?s:[l,a,n(16759364)][m%3],b)}}}if(t==="cedar"){for(let[h,_]of[[112,190],[608,716],[1268,1364]]){for(let M of[-1,1])x(r,h,_,8.9*M,7.65,2*M,7.65),x(s,h,_,8.9*M,8.23,8.9*M,7.65),x(o,h,_,8.54*M,.65,8.54*M,1.14),x(u,h,_,6.44*M,7.56,6.69*M,7.56);for(let M=h;M<=_;M+=6){g(M,0,7.24,18,.8,1.02,r),g(M,0,6.84,16,.14,1.2,a);for(let y of[-1,1])g(M,8.52*y,3.56,.87,7.64,1.04,s),g(M,8.52*y,1.26,1,2.56,1.13,r),f(r,e(M,8.52*y,4.33),e(M,5.22*y,7.29),.31),g(M,y*8.03,1.52,.13,.43,.94,u)}}let m=[];for(let h of[62,394,865,1452]){let _=e(h,-48,13),M=e(h,43,33);for(let y of[_,M]){let v=y.clone();v.y=-7,f(r,v,y,1.4,.43),q(i,r,...y.toArray(),4.5,.69,4.5)}for(let y of[-1,1]){let v=b=>_.clone().lerp(M,b).add(mt(0,-4*Math.sin(Math.PI*b),y*1.95));for(let b=0;b<12;b++)f(o,v(b/12),v((b+1)/12),.058);m.push({at:v,heading:Math.atan2(_.z-M.z,M.x-_.x)})}}tl(i,m,n)}if(t==="sunstone"){let m=n(1592947),h=n(16757539);for(let M of[32,844,1462])for(let y=0;y<6;y++){let v=M+16*y;for(let b of[-1,1]){let E=e(v,b*18).clone();E.y=-7,f(r,E,e(v,b*18,11),.52),f(r,e(v,b*18,7.6),e(v,b*10,10.6),.25),g(v,b*14.4,10.74,11,.4,16.1,s).rotateZ(-b*.063),g(v,b*8.93,11.03,.19,.69,16.12,y%2?a:o),g(v,b*14,.52,10,2.02,16,r),g(v,b*8.95,1.24,.28,.86,16,o),g(v,b*8.81,1.68,.27,.094,16,u);for(let S=-6;S<=6;S+=3)g(v+S,b*8.71,.99,.13,1.27,.099,s);for(let S=-6;S<=6;S+=4)g(v+S,b*8.77,1.93,.066,.296,2.59,y%2?s:h).rotateX(.15);for(let S of[-1,1])f(s,e(v+S*7.21,b*8.61,2.43),e(v+S*7.21,b*8.61,4.01),.061);for(let S of[3.4,3.96])f(r,e(v-7.95,b*8.61,S),e(v+7.95,b*8.61,S),.041);for(let S=0;S<5;S++)g(v+S*3-6,b*9.2,10.66,.44,.12,1.94,u);g(v,b*8.9,2.36,.25,1.22,15.95,y%2?m:h);for(let S=0;S<7;S++)g(v,b*(10+S*1.31),3.16+S*.66,1.37,.64,15.94,(y+S)%4?m:h),g(v,b*(9.38+S*1.31),3.37+S*.66,.14,.15,16,s)}}let _=[];for(let M of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let y=e(M,42,46+8*Math.sin(M)),v=y.clone();v.y=-7,f(s,v,y,1.71,.92);let b=y.clone().add(mt(0,0,2.61));f(r,y,b,1.62,1.14),_.push(b)}Dd(i,_,s,a,r)}if(t==="prism"){for(let[h,_]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let M of[-1,1])x(o,h,_,M*9,1,M*9,7.6),x(r,h,_,M*9,7.6,M*5.3,10.8),x(M===1?p:d,h,_,M*8.57,1.14,M*8.57,1.32);for(let M=h;M<=_;M+=6){let y=(M-h)%24===0?p:d;for(let v of[-1,1]){let b=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([w,E])=>e(M,v*w,E));for(let w=1;w<b.length;w++){let E=b[w-1],S=b[w];f(o,E,S,.36),f(y,E.clone().add(mt(0,-.15,.32)),S.clone().add(mt(0,-.15,.32)),.157),f(y,E.clone().add(mt(0,-.15,-.32)),S.clone().add(mt(0,-.15,-.32)),.157)}}}}let m=[250,1218].map(h=>e(h,-51,28));for(let h of m)for(let _ of[-1,1])for(let M of[-1,1])f(r,h.clone().add(mt(12*M,-39,_*7)),h,1.62,.86);Ld(i,m,r,d,p,s,o,u);for(let h=18;h<2040;h+=24)g(h,-8.6,3.3,.19,6.68,.19,r),g(h,-8.6,4.79,.29,3.81,.28,h%48===18?p:d)}}var Av={chalk:[[52,277],[805,950],[1492,1634]],ember:[[80,209],[668,797],[1357,1488]],redgum:[[482,610],[1293,1409]],dock:[[48,259],[856,1061],[1718,1921]],span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function Hn(i,t,e=0){return i&&t>i.length-89-e&&t<i.length-14+e||["alps","mesa","redgum"].includes(i?.scene)&&t>=150-e&&t<=346+e?!0:Av[i?.scene]?.some(([n,s])=>t>=n-e&&t<=s+e)}function Fd(i,t,e,n,s,r){let o=new Set;for(let u of r)u.traverse(d=>{d.material&&o.add(d.material)});let a={value:new de},l={value:new de},c={value:0};for(let u of i.children){if(!u.isMesh)continue;let d=u.material,p=d===t,f=d===e,g=d===n,x=o.has(d)?u.material=d.clone():d,m=x.onBeforeCompile,h=x.customProgramCacheKey();x.customProgramCacheKey=()=>h+"-panels-"+[p,f,g].join("-"),x.onBeforeCompile=function(_,M){m.call(this,_,M),_.uniforms.dents=l,_.uniforms.strikes=a,_.uniforms.roadFilm=c,_.vertexShader=`varying vec3 panelXYZ; varying float bruise; uniform vec4 dents, strikes;
`+_.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       panelXYZ=position;
       float endDent=(position.z>0.?dents.y:dents.x)*smoothstep(1.51,2.22,abs(position.z));
       float sideDent=(position.x>0.?dents.w:dents.z)*smoothstep(.72,1.,abs(position.x))*(1.-smoothstep(.62,1.41,abs(position.z)));
       float offsetX=position.x-(position.z>0.?strikes.y:strikes.x);
       float offsetZ=position.z-(position.x>0.?strikes.w:strikes.z);
       float localEnd=exp(-offsetX*offsetX*4.);
       float localSide=exp(-offsetZ*offsetZ*2.4);
       sideDent*=.6+localSide*.74;
       endDent*=.63+localEnd*.71;
       float buckle=sin(position.y*39.+offsetX*12.+offsetZ*7.);
       transformed.z-=sign(position.z)*endDent*localEnd*(.048+.037*buckle);
       transformed.x-=sign(position.x)*sideDent*localSide*(.036+.022*buckle);
       float fold=1.-smoothstep(.61,1.24,position.y);
       float crumple=sin(36.*position.y+7.*position.x)*sin(position.z*16.+position.x*3.);
       transformed.y+=endDent*endDent*(.051+.044*crumple)*smoothstep(.43,.8,position.y);
       transformed.x-=sign(position.x)*sideDent*sideDent*.045*crumple;
       float crease=.72+.25*cos(position.y*23.+position.x*4.+position.z*6.);
       transformed.x-=sign(position.x)*sideDent*.142*fold*crease;
       transformed.z-=sign(position.z)*endDent*.245*fold*crease;
       transformed.y+=.041*fold*(sideDent+endDent)*sin(12.*position.x+position.z*5.);
       bruise=max(endDent,sideDent)*fold;
     `),_.fragmentShader=`varying vec3 panelXYZ; varying float bruise; uniform float roadFilm;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${g?`
        vec2 weave = vec2(along+pc.y,along-pc.y)*156.;
        outgoingLight*=.76+.27*smoothstep(-.4,.5,sin(weave.x)*sin(weave.y));
       `:""}
       ${p||f?`
        float droplets=wet*smoothstep(.90,.99,grit)*smoothstep(.38,.84,pc.y);
        outgoingLight+=droplets*(.06+.22*angle);
        float film=roadFilm*(1.-smoothstep(.12,.74,pc.y+.11*grit));
        outgoingLight=mix(outgoingLight,vec3(.19,.116,.065)*(.65+grit),film*.48);
       `:""}
       ${p?`
        // Narrow bonnet shut lines and a sill crease follow the actual body.
        float lineDist=abs(abs(pc.x)-.57+.09*(pc.z+1.1));
        float bonnet=(1.-smoothstep(.002,.009,lineDist))*smoothstep(.51,.74,pc.y)*smoothstep(.71,.97,-pc.z);
        outgoingLight*=1.-.73*bonnet;
        float door=abs(abs(pc.z-.024)-(.693+.09*pc.y));
        float shut=(1.-smoothstep(.002,.011,door))*smoothstep(.84,.96,abs(pc.x))*smoothstep(.20,.28,pc.y);
        outgoingLight*=1.-.77*shut;
        outgoingLight+=vec3(.035,.039,.044)*grit*pow(angle,2.);
        float creaseUV=abs(pc.y-.385-.035*pc.z);
        outgoingLight+=vec3(.044)*exp(-creaseUV*90.)*smoothstep(.87,.94,abs(pc.x));
       `:""}
       ${f?`
        vec2 hit=vec2(along+.26,pc.y-.84);
        float splitLine=abs(sin(atan(hit.y,hit.x)*6.+sin(length(hit)*36.)*.22+grit*.13));
        float fracture=(1.-smoothstep(.015,.063,splitLine))*(1.-smoothstep(.09,.38,length(hit)));
        outgoingLight+=vec3(.74,.88,.95)*fracture*smoothstep(.07,.26,bruise);
       `:""}
       if(bruise>.008){
          float gouge=smoothstep(.11,.58,bruise);
          float foldLight=.65+.35*cos(32.*pc.y+10.*along+6.*bruise);
          outgoingLight*=1.-.48*foldLight*gouge;
          float scars=abs(fract((pc.y+.18*along+.02*sin(along*15.))*18.)-.5);
          outgoingLight+=vec3(.23,.21,.19)*gouge*(1.-smoothstep(.0,.05,scars))*smoothstep(.16,.72,grit);
          float scrape=pc.y+.086*along+.009*sin(along*12.);
          float breakup=.65+.25*sin(along*8.4+pc.y*7.)+.16*cos(along*13.4-pc.y*16.);
          float spot=1.-smoothstep(.04,.95,abs(along+.42-.33*sin(pc.y*8.)));
          float band=breakup*(1.-smoothstep(.004,.142,abs(scrape-.52)+grit*.042))*(.25+.75*spot);
          float flake=smoothstep(.42,.68,bruise)*smoothstep(.5,.89,grit)*band;
          outgoingLight=mix(outgoingLight,vec3(.022,.024,.033),flake);
          float scratch=pow(abs(sin(scrape*128.+.73*grit)),9.);
          float wear=clamp(bruise*3.4,0.,1.);
          outgoingLight*=1.-wear*(.2+.52*band);
          outgoingLight=mix(outgoingLight,vec3(.46,.43,.41),wear*band*(scratch+.32*grit));
       }
       #include <opaque_fragment>
     `)}}return(u,d)=>{a.value.fromArray(u.gear.strikes),l.value.fromArray(u.gear.panels),c.value=Math.min(1,Math.max(0,u.d)/(d==="Dust"?300:3100)),s.emissive.setRGB(.87,.075,.005).multiplyScalar(Math.max(0,u.tyres.rotor-185)/360)}}function Bd(i,t,e,n){let s=[1,.58,1.34,.89,.42,1.26,.93,.61,1.32,1.04,.72,1.17][t];for(let r of i)for(let o of[-1,1]){let a=g=>r[16+o*g],l=a(0)[2],c=Math.max(0,Math.min(1,(-l-.99)*4,(l-i[0][16][2])*2.6)),u=Math.max(0,1-(l/.97)**2),d=Math.exp(-(((l-e[1])/(n*1.34))**2)),p=Math.exp(-(((l-e[0])/(n*1.18))**2));a(10)[0]+=o*.009*u,a(11)[0]-=o*.008*u,a(12)[0]-=o*.023*u*s,a(13)[0]-=o*.037*u*s,a(13)[1]+=u*(.026+.035*l)*s,a(14)[0]+=o*.011*u;let f=(.029*d+.023*p)*s;for(let[g,x]of[[5,.41],[6,1],[7,.82],[8,.27]])a(g)[1]+=x*f;a(2)[1]-=.022*s*c,a(3)[1]+=.009*c,a(4)[1]+=.016*s*c}return i.map(r=>{let o=r.slice(16),a=Ce([r[15],...o.slice(0,15)],2).slice(2);return ni([...a,...o.slice(15)])})}function Od({body:i,index:t,lip:e,trim:n,disc:s,brass:r,black:o,enamel:a},l,c,u,d,p,f){let g=c[0][0],x=c.at(-1)[0],m=[2,5,8,11].includes(t),h=(_,M,y)=>{let v=E=>{let S=17;for(;S<22&&E[S][0]<Math.abs(_);)S++;let T=E[S-1],I=E[S];return T[1]+(I[1]-T[1])*(Math.abs(_)-T[0])/(I[0]-T[0])},b=Math.max(1,c.findIndex(E=>E[0]>=M)),w=(M-c[b-1][0])/(c[b][0]-c[b-1][0]);return[_,v(l[b-1])*(1-w)+v(l[b])*w+y,f(_,M)]};for(let _ of[-1,1]){let M=u[0]-.063,y=m?.403:.322,v=m?.178:.127,b=(I,C,F)=>{let R=.257+.086*I+t%3*.019;return h(_*(R+C*v*(.79+.21*I)),M+y*(I-.5),F)},w=Array.from({length:14},(I,C)=>{let F=C/13,R=.5*Math.min(1,.76+Math.min(F,1-F)*4);return[-R,0,R].map(L=>b(F,L,.009))});Vt(i,o,w);for(let I of[0,2])es(i,e,w.map(C=>C[I]),.008);let E=m?6:4;for(let I=0;I<E;I++){let C=(I+.65)/E,F=[-.44,0,.44].map(R=>[b(C-.043,R,.01),b(C+.015,R,.024),b(C+.03,R,.022),b(C+.035,R,.01)]);Vt(i,n,F,!0),es(i,s,F.map(R=>R[1]),.0027,4)}let S=c.filter(([I])=>I>u[0]+d+.1&&I<u[1]-d-.1).map(([I,C])=>{let F=Math.max(0,(I-.37)*1.87),R=p-.042+.012*Math.cos(I*3),L=C+(m?.084:.055)+.028*F;return[[_*(C-.082),p+.035,I],[_*L,R+.05+.13*F*F,I],[_*(L+.008),R+.016,I],[_*(L-.018),R,I],[_*(C-.1),R,I]]});Vt(i,e,S,!0),es(i,m?s:a,S.map(I=>I[1]),.008,22);let T=Array.from({length:22},(I,C)=>{let F=C/21,R=F*c[0][1]*1.035,L=f(R,g)-.088+.079*F**6,D=p-.029+.041*F**6;return[[_*R,D+.03,L+.19],[_*R,D+.033,L+.025],[_*R,D+.022,L],[_*R,D,L+.005],[_*R,D-.006,L+.15]]});Vt(i,e,T,!0),es(i,s,T.map(I=>I[2]),.0036,22);for(let I=0;I<4;I++){let C=_*(.79+.024*I);if(Math.abs(C)>c.at(-1)[1]-.02)continue;let F=q(i,r,C,p+.11+.005*I,f(C,x)+.021,.02,.018,.008);F.rotation.y=.24*C}}for(let _=-1;_<=1;_++){let M=h(_*.033,g+.131,.008),y=h(_*.033+.016,g+.193,.008);es(i,_?s:r,[M,y],.011,3)}}var kd={9:{base:.149,track:.969,radius:.368,axles:[-1.4,1.39],flare:[1.105,1.128],body:[[-2.44,.803,.572,.524],[-2.21,.982,.674,.704],[-1.78,1.044,.748,.829],[-1.39,1.074,.774,.89],[-.83,.98,.82,.849],[-.05,.951,.835,.842],[.88,1.017,.87,.95],[1.38,1.088,.916,1.057],[1.92,1.044,.959,.965],[2.334,.949,.921,.836]],cabin:[[-.868,.793,.806,.842,.597],[-.521,.825,.809,1.06,.633],[-.158,.853,.822,1.298,.662],[.247,.864,.834,1.392,.683],[.774,.869,.86,1.35,.661],[1.282,.851,.888,1.167,.629],[1.817,.787,.93,.973,.49]],optics:{head:[.67,.494,-2.441,.79,.27],tail:[.67,.69,2.348,.8,.36],pipe:[.663,.279,2.438,.47,.33]}},10:{base:.275,track:.971,radius:.429,axles:[-1.35,1.29],flare:[1.119,1.125],body:[[-2.217,.883,.922,.866],[-1.996,1.039,1.004,.978],[-1.352,1.083,1.092,1.117],[-.918,1.015,1.104,1.093],[-.384,.988,1.102,1.081],[.518,1.004,1.13,1.107],[1.308,1.088,1.155,1.16],[1.931,1.064,1.164,1.1],[2.163,.944,1.168,1.08]],cabin:[[-1.011,.863,1.032,1.13,.737],[-.827,.873,1.05,1.386,.744],[-.557,.904,1.071,1.678,.79],[-.292,.911,1.086,1.749,.79],[.528,.917,1.103,1.774,.784],[1.238,.92,1.126,1.737,.791],[1.623,.91,1.118,1.644,.776],[2.07,.877,1.108,1.124,.76]],optics:{head:[.691,.726,-2.226,.64,.49],tail:[.75,.954,2.174,.63,.375],pipe:[.714,.381,2.26,.42,.39]}},11:{base:.098,track:1.016,radius:.36,axles:[-1.52,1.42],flare:[1.156,1.166],body:[[-2.53,.737,.287,.381],[-2.315,.999,.361,.57],[-1.935,1.093,.444,.763],[-1.537,1.116,.473,.873],[-1.048,1.064,.532,.793],[-.685,.983,.612,.63],[-.103,.866,.633,.59],[.594,.934,.707,.644],[1.221,1.095,.786,.931],[1.63,1.136,.801,.976],[2.104,1.083,.818,.855],[2.463,.998,.819,.772]],cabin:[[-1.39,.569,.476,.511,.31],[-1.11,.701,.519,.744,.402],[-.736,.747,.568,.989,.491],[-.273,.751,.594,1.144,.553],[.29,.718,.666,1.183,.532],[.748,.623,.699,1.074,.427],[1.476,.453,.76,.822,.268]],optics:{head:[.739,.331,-2.526,.73,.249],tail:[.724,.644,2.494,.89,.241],pipe:[.33,.345,2.537,.46,.29]}}};function zd({index:i,kit:t,b:e,line:n,tube:s,trace:r,front:o,rear:a,black:l,chrome:c,led:u,red:d,lip:p,enamel:f,glass:g,mat:x},m){let h=i===9,_=i===10,M=(y,v,b=.083)=>r(m,a,v,[[0,y],[.385,y+.013],[.64,y+.047],[.88,y+.025]],.014,b);if(h){M(.714,d);for(let[y,v,b]of[[.115,l,.045],[.097,d,.071],[.064,p,.09]]){let w=m*.696;s(v,[w,.64,a-.09],[w,.64,a+b-.048],y,32)}for(let y=0;y<7;y++)e(c,m*(.084+y*.048),.349,o-.048,.012,.201,.014);for(let y of[.437,.515])r(m,o,u,[[.429,y],[.599,y+.035],[.817,y+.08]],.015,.07);for(let y=0;y<3;y++)e(p,m*1.012,.642,-.944+.083*y,.022,.147,.036,.006).rotation.x=.37;e(c,m*.98,.281,.069,.043,.027,1.802),m===1&&e(d,0,.989,1.853,.529,.017,.051,.006)}else if(_){let y=x(11250337,.47,.49);for(let v of[.548,.79]){let b=o+.14*v*v;for(let[w,E,S]of[[c,.112,.057],[l,.099,.068],[u,.084,.079]])s(w,[v*m,.714,b],[v*m,.714,b-S],E,20)}for(let v=0;v<4;v++)e(p,m*(.066+v*.092),.656,o-.027,.067,.27,.047,.017);for(let v of[o,a]){e(y,m*.377,.32,v+Math.sign(v)*.043,.727,.142,.117,.04);for(let b=0;b<3;b++)e(l,m*(.16+b*.17),.304,v+Math.sign(v)*.106,.092,.082,.02)}for(let v of[.585,.794]){e(l,m*v,.92,a+.009-v*v*.12,.21,.308,.106,.037);for(let b=0;b<3;b++)e(d,m*v,.829+b*.093,a+.077-v*v*.12,.17,.048,.023,.01)}for(let v of[-.866,1.789])e(p,m*1.005,.307,v,.21,.343,.04);if(t[6]!==2&&(e(p,m*.639,1.799,.442,.068,.077,1.66,.023),!t[6])){e(l,m*.341,1.825,-.343,.696,.16,.204,.033);for(let v=0;v<6;v++)e(u,m*(.067+v*.11),1.828,-.452,.088,.098,.025,.012)}e(p,m*.425,1.711,1.542,.87,.077,.36,.029)}else{for(let y of[.292,.348])r(m,o,u,[[.441,y-.045],[.631,y],[.846,y+.08]],.012,.076);for(let y=0;y<7;y++){let v=.45+y*.073;r(m,a,d,[[v,.535+y*.012],[v+.059,.708+y*.002]],.023,.084)}M(.718,d,.088),n(p,[[m*.92,.72,.4],[m*.909,.964,.996],[m*.863,.94,1.63],[m*.825,.829,2.056]],.062);for(let y=0;y<3;y++)e(p,m*(.81+y*.091),.197,a-.155,.021,.177,.445).rotation.x=-.146;if(t[6]===2)e(g,m*.271,.813,1.729,.536,.024,.564,.009);else for(let y=0;y<6;y++)e(t[6]?f:p,m*.267,.85-y*.004,1.351+y*.132,.473,.04,.104,.009).rotation.x=.24}}var el={...kd,6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function Vd({body:i,index:t,glass:e,enamel:n,trim:s,lip:r,black:o,chrome:a,kit:l,b:c,line:u,tube:d,lamps:p,facet:f,trace:g,front:x,rear:m,zAt:h,base:_,red:M,led:y,mat:v}){let b=el[t],w=t===7||t===10,E=t===8||t===11,S=t===6,T=t===9?[r,n,v(12559731)][l[6]||0]:S?[n,r,v(16772551)][l[6]||0]:E?r:n,I=Ce(b.cabin,6).map(([N,Z,W,st,dt])=>ni([[0,st],[.64*dt,st-.008],[.92*dt,st-.036],[dt,st-.082],[(Z+dt)/2,W+(st-W)*.45],[Z,W]].map(([Et,Lt])=>[Et,Lt,N+Et*Et*(N<0?.16:-.09)]))),C=14,F=w?30:24;Vt(i,e,I.slice(0,C+1)),Vt(i,e,I.slice(F)),Vt(i,T,I.slice(C,F+1).map(N=>N.slice(2,-2)));let R=b.body.at(-1)[2],L=l[2]>=2||!l[2]&&t===8,D=L?R+.37:R+.036,B=m-.122;if(L||l[2]||S)for(let N=0;N<(l[2]===3?2:1);N++){let Z=Array.from({length:29},(W,st)=>{let dt=(st-14)*(L?.074:.064),Et=D+.043*dt*dt+N*.115,Lt=B-.133*dt*dt;return[[dt,Et,Lt-.156],[dt,Et+.039,Lt-.059],[dt,Et+.064,Lt+.118],[dt,Et+.019,Lt+.128],[dt,Et,Lt-.156]]});Vt(i,r,Z,!0)}if(t===8&&l[6]!==2){let N=l[6]?n:r;for(let Z of[-1,1])Vt(i,N,Ce([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([W,st,dt])=>[[Z*.046,st,W],[Z*.015,dt,W]]))}if(t===7&&(c(r,0,1.558,1.777,1.67,.073,.399,.033),c(M,0,1.543,1.978,.71,.022,.018),l[6]===1))for(let N=0;N<7;N++)c(s,0,1.735,-.061+N*.243,1.39,.046,.083,.012);for(let N of[-1,1]){let Z=p[+(N>0)],W=I.map(H=>N<0?H.slice(0,3).reverse():H.slice(-3));Vt(i,e,W.slice(C,F+1)),u(n,W.map(H=>H[0]),E?.022:.039,36),u(a,W.map(H=>H[2]),.011,34);for(let H of w?[C,21,F]:[C,F])u(s,W[H],.031);L&&(u(r,[[N*.577,R-.074,B-.14],[N*.535,D-.11,B-.07],[N*.532,D+.02,B]],.042),c(r,N*1.029,D+.042,B-.131,.038,.219,.39,.012));let st=t===10?1.286:w?1.12:E?.839:.989;d(r,[N*.76,st-.157,-.55],[N*1.065,st,-.69],.028),c(r,N*1.068,st,-.689,.257,.121,.177,.056),c(e,N*1.068,st,-.6,.206,.079,.012,.006),c(Z,N*1.068,st,-.781,.15,.012,.01),c(r,N*.963,_+.052,0,.135,.123,1.949,.042),c(a,N*1.033,_+.054,0,.012,.019,1.934),E||c(a,N*.966,w?.887:.749,.472,.043,.047,.207,.017),t===7&&l[6]!==2&&(u(s,[[N*.673,1.569,-.29],[N*.673,1.694,-.05],[N*.673,1.707,1.223],[N*.673,1.545,1.612]],.034),l[6]===1&&c(r,N*.674,1.789,.653,.052,.136,1.59,.017));let dt=t===9?.523:t===10?.902:w?.753:E?.401:.695;f(N,x,o,[[0,_+.043,dt],[.38,_+.053,dt],[.777,_+.071,dt-.014],[.865,_+.156,dt-.062]],.026);for(let H=0;H<4;H++)g(N,x,s,[[0,_+.069+H*.039],[.311,_+.069+H*.039],[.628,_+.084+H*.036]],.01,.042);if(S){for(let H of[.515,.745])for(let[ot,At,xt]of[[.112,a,.054],[.093,o,.062],[.081,y,.07]]){let Mt=h(H,x);d(At,[N*H,.548,Mt-.036],[N*H,.548,Mt-xt],ot,28)}for(let H=0;H<5;H++)c(r,N*.415,.864+H*.003,-1.52+H*.082,.353,.021,.049,.008);if(N===1)for(let H=0;H<6;H++)c(r,0,1.324-H*.054,.849+H*.16,1.429,.028,.103,.013).rotation.x=.312}else if(t<9)for(let H of[dt-.044,dt-.113])g(N,x,y,[[.407,H-.051],[.599,H-.024],[.751,H-.011],[.814,H]],.014,.065);if(g(N,x,Z,[[.707,dt-.157],[.812,dt-.137]],.014,.059),f(N,m,o,[[0,_+.009,R-.079],[.448,_+.024,R-.081],[.839,_+.053,R-.113],[.922,_+.19,R-.157]],.039),t>=9)zd({index:t,kit:l,b:c,line:u,tube:d,trace:g,front:x,rear:m,black:o,chrome:a,led:y,red:M,lip:r,enamel:n,glass:e,mat:v},N);else if(S){for(let H of[.415,.577,.739])g(N,m,a,[[H,.55],[H+.058,.801]],.058,.061),g(N,m,M,[[H,.556],[H+.058,.795]],.046,.089);g(N,m,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(w)u(M,[[N*.803,1.43,1.899],[N*.844,1.148,2.089],[N*.854,.897,2.227],[N*.732,.813,2.259],[N*.325,.79,2.301]],.036),g(N,m,M,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),c(o,N*.99,.265,1.802,.246,.305,.053),c(a,N*.839,.367,2.213,.175,.108,.135,.023);else{for(let H of[.536,.602])g(N,m,M,[[0,H-.064],[.317,H+.012],[.721,H-.012],[.926,H+.042]],.016,.076);for(let H of[1.083,1.212,1.341,1.47,1.599])c(r,N*.689,.874+.016*Math.sin(H*5),H,.258,.046,.079,.016);f(N,x,s,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}g(N,m,Z,[[.671,R-.447],[.824,R-.421]],.014,.076);for(let H of[.331,.46,.549])c(r,H*N,_+.076,m-.035,.024,.178,.25,.01).rotation.x=-.24;let[Et,Lt,qt]=b.optics.pipe;for(let[H,ot,At]of[[a,.084,.005],[o,.071,.01]])d(H,[N*Et,Lt,qt-.225],[N*Et,Lt,qt+At],ot,24)}}var Yh={...el,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},Do=[-1,1];function Cv({body:i,glass:t,lip:e,trim:n,enamel:s,line:r,index:o,b:a,black:l,kit:c}){let u=o===1,p=Ce(u?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([h,_,M,y,v])=>{let b=h<-.23?.226:h>.678?-.113:0;return ni([[0,y],[v*.45,y-.009],[v*.805,y-.028],[v,y-.061],[v+.039,y-.108],[_-.054,M+(y-M)*.466],[_,M]].map(([w,E])=>[w,E,h+b*w*w]))}),f=u?15:19,g=u?36:30;Vt(i,t,p.slice(0,f+1)),Vt(i,t,p.slice(g)),Vt(i,e,p.slice(f,g+1).map(h=>h.slice(3,-3)));for(let h of Do){let _=p.map(M=>h===1?M.slice(-4):M.slice(0,4).reverse());if(Vt(i,t,_.slice(f,g+1)),r(e,_.slice(f,g+1).map(M=>M[0]),.021),r(n,[_[2][3],_[7][2],_[11][1],_[f][0]],u?.036:.019),Vt(i,s,_.slice(g).map(M=>M.map(([y,v,b])=>[y+h*.008,v+.008,b+.006]))),u)r(n,_[25],.042),r(s,_[34],.045),Vt(i,s,_.slice(34,g+1).map(M=>M.map(([y,v,b])=>[y+h*.007,v+.004,b])));else{let M=Ce([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);Vt(i,s,M.map(([y,v,b,w])=>[[h*(v-w),.676,y],[h*(v-.42*w),b-.012,y],[h*v,b,y],[h*(v+w),b-.029,y],[h*(v+1.23*w),.689,y]]))}}let x=u?.11:.196,m=u?1.512:1.15;if(!u||c[6]!==1){let h=Ce([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([_,M,y])=>ni([[0,m+y,_+x],[M*.862,m+y-.01,_+x],[M,m+y*.39,_+x],[M,m-.037,_+x]]));Vt(i,u&&c[6]===2?s:e,h,!0),a(l,0,m+.024,x-.3,.348,.059,.022,.011)}}function Rv({body:i,b:t,line:e,tube:n,mat:s,kit:r,black:o,trim:a,lip:l,enamel:c,chrome:u}){let d=s([11889975,3813421,14340540][r[6]||0],.61,.033),p=s([14789738,12297880,10774847][r[6]||0],.44,.12),f=s(5538192,.091,.18);Object.assign(f,{transparent:!0,opacity:.252,depthWrite:!1});let g=Array.from({length:21},(m,h)=>{let _=(h-10)/10;return[[_*.852,.792,-.872+.154*_*_],[_*.801,1.02-.027*_*_,-.626+.089*_*_],[_*.745,1.247-.048*_*_,-.375+.064*_*_]]});Vt(i,f,g),e(l,g.map(m=>m[2]),.023,24),e(a,g.map(m=>m[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let m of Do){e(a,g[m<0?0:20],.028);let h=m*.406;t(o,h,.436,.018,.651,.13,.904,.062),t(d,h,.574,.103,.574,.153,.622,.072),t(d,h,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(d,h,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let y of Do){e(d,[[h+y*.252,.621,.192],[h+y*.244,.817,.223],[h+y*.223,1.013,.292],[h+y*.115,1.082,.359]],.055),e(p,[[h+y*.195,.603,.215],[h+y*.19,.812,.236],[h+y*.178,1.013,.288],[h+y*.135,1.064,.321]],.006);for(let v=0;v<5;v++){let b=.73+v*.064;n(p,[h-.149*y,b-.057,.27+(b-.86)*.178],[h+.149*y,b+.057,.27+(b-.746)*.178],.0032,5)}}let _=Array.from({length:17},(y,v)=>[h+.226*Math.cos(v*Math.PI/16),.976+.363*Math.sin(v*Math.PI/16),.676]);e(u,[[h+.226,.749,.676],..._,[h-.226,.749,.676]],.04,28);let M=Ce([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);Vt(i,c,M.map(([y,v,b])=>ni([[0,b,y],[v*.461,b-.028,y],[v*.843,b-.088,y],[v,.768,y]]).map(([w,E,S])=>[h+w,E,S])),!0)}let x=Xt(i,new Le(.163,.019,7,32),l,.401,.871,-.345);x.rotation.x=-.287,n(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let m=0;m<3;m++){let h=m*Math.PI*2/3;n(u,[.401,.871,-.345],[.401+.16*Math.cos(h),.871+.152*Math.sin(h),-.345-.048*Math.sin(h)],.011)}}function Iv({index:i,kit:t,body:e,rear:n,lip:s,trim:r,enamel:o,line:a,b:l}){let c=t[2],u=i===1,d=i===2;if(i===3&&!c)return;let p=c!==1,f=p?(u?1.569:d?1.061:1.095)+(c===2?.06:0):u?1.058:d?.787:.875,g=n-(u&&p?.188:.139);if(p)for(let x of Do)a(s,u?[[x*.488,1.339,1.391],[x*.506,1.505,1.551],[x*.521,f+.026,g]]:[[x*.613,.689,g-.076],[x*.551,f-.121,g-.012],[x*.518,f+.021,g]],.035),(!d||c)&&(l(r,x*.997,f+.029,g,.039,c===3?.228:.155,.418,.019).rotation.x=-.137);for(let x=0;x<(c===3?2:1);x++){let m=Array.from({length:29},(h,_)=>{let M=(_-14)*(p?1:.871)/14,y=f+.109*x+(d?-.054*M**4:.024*M*M),v=g-.101*M*M;return[[M,y,v-.171],[M,y+.025,v-.119],[M,y+.048,v+.102],[M,y+.044,v+.147],[M,y+.016,v+.151],[M,y-.009,v-.124],[M,y,v-.171]]});Vt(e,d&&!c?o:s,m,!0)}}function Gd(i){if(el[i.index])return Vd(i);let{index:t,kit:e,body:n,trim:s,black:r,chrome:o,enamel:a,glass:l,lip:c,lamps:u,mat:d,b:p,tube:f,line:g,base:x}=i,m=t===1,h=t===2,_=d(m?15857919:h?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),M={...i,accent:_};t===3?Rv(M):Cv(M),Iv(M);for(let y of Do){let v=u[+(y>0)],b=m?1.061:h?.934:.945,w=m?-.564:h?-.702:-.596,E=h?.936:1.063;f(c,[y*(h?.812:.836),h?.702:b-.119,w+.07],[y*E,b,w],h?.022:.033),p(m||h?c:a,y*E,b,w,.231,.114,.168,.057),p(l,y*E,b,w+.084,.188,.077,.012,.006),p(v,y*E,b-.014,w-.084,.153,.014,.009);let S=Ce([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);Vt(n,c,S.map(([T,I,C])=>[[y*(I-.147),x+.088+C,T],[y*I,x+.044+C,T],[y*I,x-.012+C,T],[y*(I-.109),x-.01,T]])),g(m?s:_,S.map(([T,I,C])=>[y*I,x+.021+C,T]),h?.008:.013),m?Pv(M,y,v):h?Dv(M,y,v):Lv(M,y,v)}}function Pv({body:i,b:t,tube:e,line:n,facet:s,trace:r,front:o,rear:a,zAt:l,kit:c,trim:u,lip:d,black:p,chrome:f,led:g,red:x,enamel:m,accent:h,axles:_},M,y){s(M,o,p,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let w=0;w<4;w++)for(let E=0;E<8;E++){let S=(E+.52*(w%2))*.068,T=.223+w*.077;if(S>.462-w*.032||!E&&M<0&&!(w%2))continue;let I=Xt(i,new Le(.038,.0035,3,6),d,S*M,T,l(S,o)-.04);I.rotation.z=Math.PI/6}s(M,o,u,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let v=l(.732,o);for(let[w,E,S]of[[d,.136,.052],[f,.113,.063],[g,.091,.069]])e(w,[M*.732,.373,v-.018],[M*.732,.373,v-S],E,24);for(let w=-2;w<=2;w++)t(f,M*.732+w*.032,.373,v-.07,.008,.149,.006);s(M,o,p,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),r(M,o,g,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),r(M,o,y,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let w of _)t(p,M*.948,.235,w+.466,.291,.326,.042,.02).rotation.x=-.081;c[1]||Vt(i,h,Ce([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([w,E,S,T])=>[[M*E,S,w],[M*(E-.012),T,w]]));for(let w of[.451,.622])t(p,M*.944,w,-.626,.049,.102,.257,.018).rotation.x=-.21;t(d,M*.941,.834,.487,.036,.044,.187,.016);let b=[[M*.715,1.413,1.523],[M*.798,1.178,1.776],[M*.855,1.009,1.884],[M*.789,.879,1.94],[M*.805,.661,1.94]];n(p,b,.071),n(x,b.map(([w,E,S])=>[w+M*.021,E,S+.064]),.028),n(y,[[M*.759,.623,1.937],[M*.821,.623,1.937]],.018),s(M,a,d,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),r(M,a,f,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let w of[.293,.434,.569])t(u,M*w,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;M===1&&(n(u,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(p,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),Zh(i,.094*M,.311,2.067,.076,1,f,p)}function Dv({body:i,rows:t,b:e,line:n,facet:s,trace:r,front:o,rear:a,chrome:l,lip:c,black:u,trim:d,led:p,red:f,enamel:g,accent:x},m,h){function _(v,b,w){let E=Math.floor(v),S=Math.floor(b),T=b-S,I=(N,Z)=>t[N][16+Z],C=N=>I(N,S).map((Z,W)=>Z+(I(N,S+1)[W]-Z)*T),F=C(E),R=C(E+1),[L,D,B]=F.map((N,Z)=>N+(R[Z]-N)*(v-E));return[m*L,D+w,B-w*.55]}let M=Ce([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);Vt(i,u,M.map(([v,b,w])=>Array.from({length:9},(E,S)=>_(v,b+(w-b)*S/8,.01))));for(let v=0;v<3;v++)n(p,Array.from({length:9},(b,w)=>_(6+v*2.2+w*.561,4.58+v*.545+w*.095,.022)),.014);n(h,[_(10,7.2,.021),_(12,7.1,.021),_(14,6.921,.021)],.009),s(m,o,u,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),Vt(i,u,Ce([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([v,b,w,E])=>[[m*v,b,E],[m*v,w,E+.042]]));for(let v=0;v<4;v++){let b=-1.642+v*.074;e(d,m*.884,.859+.012*v,b,.168,.019,.041,.008).rotation.x=-.147}let y=Ce([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);Vt(i,u,y.map(([v,b,w,E])=>[[m*(b-.006),w,v],[m*(b+.002),E,v]])),n(g,y.map(([v,b,w,E])=>[m*(b+.005),E,v]),.018),Vt(i,g,Ce([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([v,b,w,E])=>[[m*(b-.099),w,v],[m*b,w,v],[m*(b+.006),E,v],[m*(b-.091),E+.027,v]])),s(m,a,u,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),r(m,a,f,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),r(m,a,h,[[.742,.592],[.909,.615]],.013,.062),r(m,a,c,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let v of[.212,.483,.736])e(d,m*v,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;n(x,[[m*.139,.111,-2.513],[m*.564,.109,-2.428],[m*.848,.132,-2.208]],.007),Zh(i,.111*m,.481,2.513,.093,1,l,u)}function Zh(i,t,e,n,s,r,o,a){let l=Xt(i,new Sn(s,s,.171,28,1,!0),o,t,e,n-.085);l.rotation.x=Math.PI/2,l.scale.x=r;let c=Xt(i,new Sn(s*.903,s*.91,.142,28),a,t,e,n-.08);c.rotation.x=Math.PI/2,c.scale.x=r;let u=Xt(i,new Le(s,.007,6,32),o,t,e,n);u.scale.x=r}function Lv({body:i,b:t,line:e,facet:n,trace:s,front:r,rear:o,zAt:a,black:l,lip:c,led:u,red:d,enamel:p,accent:f},g,x){let m=Ce([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);Vt(i,l,m.map(([_,M,y,v])=>[[g*_,M-v*.497,y],[g*_,M,y-.012],[g*_,M+v,y+.048]])),e(u,m.map(([_,M,y,v])=>[g*_,M-v*.283,y-.014]),.013,23),e(x,[[g*.794,.604,-2.122],[g*.886,.645,-2.082]],.011),n(g,r,l,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let _=0;_<4;_++)s(g,r,c,[[0,.174+_*.032],[.214,.174+_*.032],[.56-_*.037,.174+_*.032]],.006,.044);n(g,r,l,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let h=Ce([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);Vt(i,c,h.map(([_,M,y,v])=>[[g*M,y,_],[g*M,v,_]])),e(p,[[g*.996,.72,-.808],[g*.958,.704,-.476],[g*.944,.707,.029],[g*.98,.763,.703]],.018),n(g,o,l,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let _ of[.556,.774]){let M=Xt(i,new Le(.065,.011,7,32),d,g*_,.682,a(_,o)+.061);M.scale.set(1.441,.79,1),M.rotation.y=g*.169}s(g,o,x,[[.578,.565],[.794,.581]],.011,.046),n(g,o,c,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let _ of[.171,.359])t(l,g*_,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;Zh(i,.702*g,.259,2.158,.069,1.64,f,l)}var Uv=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],Nv=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],Fv=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],Es=2*Math.PI,pi=[-1,1];function Bv({wheels:i,root:t,index:e,tyre:n,rim:s,disc:r,lip:o,trim:a,kit:l},c,u,d,p){let f=l[5]||0,g=e===1,x=e===2;r.color.set(4475474);let m=new Ge({color:x?[16758812,13490921,15554856][l[6]||0]:e===3?13206059:u?51137:c?15110449:14096665}),h=g?.248:x?.289:c?.249:.267,_=c?.176:.147,M=new $t,y=(S,T,I,C)=>{Xt(M,new Le(T,I,6,40),S,C).rotation.y=Math.PI/2},v=(S,T,I,C)=>Jt(M,S,mt(I-C/2,0,0),mt(I+C/2,0,0),T,36),b=[[-_,h],[-_,d-.047],[-_+.012,d-.018],[-_+.036,d-.004],...[-.084,-.025,.034,.093].flatMap(S=>[[S-.007,d],[S-.004,d-.013],[S+.004,d-.013],[S+.007,d]]),[_-.028,d-.006],[_-.006,d-.031],[_+.004,d-.057],[_,h],[_-.018,h-.012]];Xt(M,new mo(b.map(([S,T])=>new Dt(T,S)),48),n).rotation.z=-Math.PI/2,y(n,h+.022,.007,_),y(o,h+.046,.003,_+.004),v(a,h,.015,.132);let w=r.clone();v(w,h*.81,.099,.021);for(let S=0;S<4;S++)y(w,h*(.54+S*.067),.0017,.11);for(let S=0;S<16;S++){let T=S*Es/16,I=q(M,o,.111,Math.cos(T)*h*.63,Math.sin(T)*h*.63,.003,.062,.005);I.rotation.x=T+.62;let C=q(M,n,_+.004,Math.cos(T)*(d-.034),Math.sin(T)*(d-.034),.004,.012,.043);C.rotation.x=T}q(M,o,_+.006,h*.93,.02,.019,.025,.012);for(let S=0;S<48;S++){let T=S*Es/48;for(let I of[-1,1]){let C=q(M,a,.059*I,(d-.001)*Math.cos(T),(d-.001)*Math.sin(T),.095,.003,.006);C.rotation.x=T,C.rotateY(I*.38)}}y(s,h,.012,_),y(r,h+.007,.0035,_+.009),y(r,h*.78,.0035,.111),y(o,h*.48,.006,.111),y(n,d-.048,.004,_+.003),y(o,h-.018,.008,_-.009);for(let S=0;S<32;S++){let T=S*Es/32,I=Math.cos(T),C=Math.sin(T);q(M,a,.112,I*h*.704,C*h*.704,.005,.012,.012);let F=T+.052;if(q(M,a,.111,Math.cos(F)*h*.605,Math.sin(F)*h*.605,.006,.011,.011),!c){let R=q(M,a,.117,I*(d-.003),C*(d-.003),.045,.003,.006);R.rotation.x=T,R.rotation.y=.38}if(c)for(let R of pi){let L=q(M,n,R*.092,I*(d-.004),C*(d-.004),.162,.029,.054);L.rotation.order="XYZ",L.rotation.x=T,L.rotation.y=R*.19}}x&&(y(m,h+.009,.004,_+.007),v(m,.046,.161,.014),v(o,.031,.171,.015));let E=[g?12:c?8:u?9:5,6,12,7,10,8,16][f];for(let S=0;S<E;S++){let T=S*Es/E;for(let I of f===1||f===3||f===4||f===6||!f&&(c||g)?[0]:pi){let C=(D,B,N)=>[N,Math.cos(B)*D,Math.sin(B)*D],F=f===6?-.24:f===5?.204:f===3?.37:f===2?.185:c?.09:.055,R=I?e===3?.017:x?.015:.012:f===3?.033:.022,L=[[.046,T,.12],[.12,T+F*.49+I*.02,_+.012],[h,T+F+I*.186,_]];Vt(M,s,L.map(([D,B,N])=>[C(D,B-R/D,N-.018),C(D,B-R/D,N),C(D,B,N+.005),C(D,B+R/D,N),C(D,B+R/D,N-.018)]))}}v(s,.067,.129,.039),v(o,.035,.153,.014);for(let S=0;S<5;S++){let T=S*Es/5;Jt(M,r,mt(.146,.05*Math.cos(T),.05*Math.sin(T)),mt(.159,.05*Math.cos(T),.05*Math.sin(T)),.008,6)}for(let S=0;S<56;S++){let T=Es*S/56;if(S%14<4)continue;let I=d-.062;q(M,a,_+.003,I*Math.cos(T),I*Math.sin(T),.003,.019,.005).rotation.x=T+.27}q(M,a,_-.005,-h+.019,0,.032,.029,.014,.004),q(M,r,_+.013,-h+.019,0,.011,.012,.013),Se(M);for(let S of pi)for(let T of p){let I=Yh[e]?.track??(c?.985:u?1.004:.959),C=M.clone();C.scale.x=S,C.position.set(S*I,d,T),C.userData.radius=d,C.userData.rotor=w,t.add(C),i.push(C),C.userData.brake=q(t,m,S*(I+.119),d,T+.164,.032,.196,.069,.015)}}function Hd(i){let{body:t,index:e,enamel:n,glass:s,trim:r,tyre:o,rim:a,disc:l,lip:c,brass:u,led:d,red:p,mat:f,kit:g}=i,x=e===4,m=e===5,[,,h,,_]=g,M=Yh[e],y=M?.body??(x?Nv:m?Fv:Uv),v=y[0][0],b=y.at(-1)[0],w=M?.radius??(x?.451:.359),E=M?.axles??(x?[-1.544,1.513]:[-1.412,1.401]),S=M?.base??(x?.325:m?.12:.148),T=f(395280,.54,.21),I=f(11384515,.21,.72),C=f(m?51914:16739850,.28,.46),F=new te({color:16749583}),R=pi.map(()=>new te({color:4462345})),L=(...z)=>q(t,...z),D=(...z)=>es(t,...z),B=(z,lt,at,rt,St=10)=>Jt(t,z,mt(...lt),mt(...at),rt,St),N=w+(x?.071:.046),Z=(z,lt)=>lt+((x?.056:.14)*Math.exp(-((lt-v)**2)*3)-.126*Math.exp(-((lt-b)**2)*3))*z*z,W=Ce(y,9),st=W.map(([z,lt,at,rt])=>{let St=Math.min(...E.map($=>Math.abs($-z))),tt=St<=N?w+Math.sqrt(N**2-St**2):S,ct=Math.max(S,tt),wt=Math.max(rt,ct+.034),bt=$=>ct+(wt-ct)*$,P=Math.exp(-St*St*6),A=lt+.04*P,G=[[0,at],[lt*.26,at-.007],[lt*.485,at-.025],[lt*.53,at-.019],[lt*.61,at+(wt-at)*.24-.014],[lt*.722,at+(wt-at)*.79],[lt*.84,wt],[lt*.905,wt-.009],[lt*.96,bt(.925)],[lt*.985,bt(.832)],[A,bt(.712)],[A-.008,bt(.66)],[A-.026,bt(.57)],[A-.043,bt(.29)],[A-.029,bt(.17)],[A-.019,ct],[lt-.127,ct+.014]];if(e===3&&z>-.875&&z<.786){let $=Math.min(1,(z+.875)*10,(.786-z)*10);for(let et=0;et<=5;et++)G[et][1]-=.39*$;G[5][0]=.754,G[6][0]=.777}if(e!==3&&z>-.94&&z<.92){let $=Math.min(1,(z+.94)*5,(.92-z)*5);for(let et=0;et<=5;et++)G[et][1]+=(S+.079-G[et][1])*$}return ni(G.map(([$,et])=>[$,et,Z($,z)]))});Vt(t,n,Bd(st,e,E,w)),Od({...i,black:T},st,W,E,w,S,Z);for(let z of[st[0],st.at(-1)]){let lt=z.slice(6,-6),at=Math.sign(lt[0][2]),rt=[0,.09,.21,.49,.73,.89,1].map((St,tt)=>lt.map(([ct,wt,bt])=>[ct,wt+(S-wt)*St,bt+at*[0,.014,.017,.001,.017,.009,0][tt]]));Vt(t,n,rt);for(let St of pi){let tt=St<0?z.slice(0,7):z.slice(-7).reverse();Vt(t,n,[tt,tt.map(()=>[tt.at(-1)[0],S,tt.at(-1)[2]])])}}L(T,0,S+.028,0,1.62,.085,e===1?3.81:4.32,.035);let dt=x?f(16118761,.23,.4):m?c:n;if(!M){let lt=Ce(x?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:m?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([St,tt,ct,wt,bt])=>{let P=St<-.27?x?.134:.217:St>.56?x?-.027:-.227:0,A=wt-ct;return ni([[0,wt],[bt*.47,wt-.008],[bt*.81,wt-.022],[bt*.954,wt-.041],[bt,wt-.057],[bt+.033,wt-.079],[bt+(tt-bt)*.57,ct+A*.568],[tt-.017,ct+.082],[tt,ct]].map(([G,$])=>[G,$,St+P*G*G]))}),at=x?10:m?18:16,rt=x?25:m?30:33;Vt(t,s,lt.slice(0,at+1)),Vt(t,dt,lt.slice(at,rt+1).map(St=>St.slice(4,-4))),Vt(t,s,lt.slice(rt));for(let St of pi){let tt=(P,A)=>St<0?P[A]:P.at(-1-A);Vt(t,s,lt.slice(at,rt+1).map(P=>St<0?P.slice(0,5):P.slice(-5)));let ct=lt.slice(at,rt+1).map(P=>tt(P,4));D(m?c:n,ct,.022),((P,A,G,$)=>{let et=lt.slice(P,A+1).map((K,pt)=>{let it=pt/(A-P)*4,vt=Math.floor(it);return mt(...tt(K,vt)).lerp(mt(...tt(K,vt+1)),it-vt).toArray()});D($,et,G)})(x?1:2,at,x?.045:.029,m?c:n);let bt=lt.slice(rt);if(Vt(t,m?c:n,bt.map((P,A)=>[tt(P,4),tt(P,3),tt(P,2),tt(P,1),tt(P,0)].map(([G,$,et],K)=>[G+St*.009,$+.004,et+K/4*.012]))),!m){let P=lt[x?16:27];D(r,[0,1,2,3,4].map(A=>tt(P,A)),x?.041:.022)}}}for(let z of pi){let lt=it=>W.reduce((vt,Ct)=>Math.abs(vt[0]-it)<Math.abs(Ct[0]-it)?vt:Ct),at=[2,5,8,11].includes(e),rt=[1,4,7,10].includes(e),St=[.45,.27,.52,.41,.17,.52,.49,.18,.55,.38,.19,.51][e],[,tt,,ct]=lt(St),wt=S+(ct-S)*.714,bt=at?c:I;if(L(T,z*tt,wt,St,.029,.053,.246,.013),L(bt,z*(tt+.02),wt+.003,St,.018,.026,.193,.009),rt&&e!==4){let[,it,,vt]=lt(.71);L(T,z*it,S+(vt-S)*.714,.71,.035,.05,.195,.012),L(I,z*(it+.02),S+(vt-S)*.714,.71,.018,.021,.156)}let P=[-.86,-.61,-.31,0,.31,.61,.86].map(it=>[z*(lt(it)[1]-.017),S+.087,it]);D(bt,P,.012);let A=at?.726:-.746,[,G,,$]=lt(A),et=S+($-S)*.52;L(c,z*(G-.024),et,A,.055,at?.245:.134,.18,.014);for(let it=-1;it<=1;it++)L(at?l:I,z*(G+.009),et+it*(at?.067:.034),A,.019,.011,.136).rotation.x=at?-.12:.08;L(F,z*(G+.006),et+.1,A,.012,.018,.081);for(let it of E){let vt=(ft,Ot)=>Array.from({length:33},(Nt,ut)=>{let Ut=Math.PI*ut/32;return[z*Ot,w+(N+ft)*Math.sin(Ut),it+(N+ft)*Math.cos(Ut)]}),Ct=M?M.flare[it<0?0:1]:x?1.162:m?it<0?1.109:1.14:it<0?1.085:1.11;Vt(t,T,[vt(.012,.76),vt(0,Ct-.02)]);let nt=[vt(-.003,Ct-.027),vt(.012,Ct),vt(x?.071:.028,Ct-.008),vt(x?.104:.046,Ct-.093)];for(let ft of nt){let[Ot,,Nt]=ft[0],ut=ft.at(-1);ft.unshift([Ot-z*.028,S,Nt+.036]),ft.push([Ot-z*.028,S,ut[2]-.036])}if(Vt(t,x?r:n,nt),x)for(let ft of[-1,1])L(T,z*1.058,.335,it+ft*.54,.206,.27,.062,.019)}if(M)continue;let K=x?1.258:m?.799:.973,pt=x?-.614:m?-.38:-.579;if(B(r,[z*(m?.625:.841),K-.093,pt+.046],[z*1.072,K,pt],.03),L(r,z*1.1,K,pt,.241,.119,.162,.055),L(x?C:m?c:n,z*1.1,K+.032,pt-.016,.245,.081,.16,.04),L(s,z*1.1,K+.003,pt+.083,.197,.075,.014,.007),L(R[z>0?1:0],z*1.105,K-.008,pt-.084,.16,.014,.01),L(c,z*(x?1.055:1.005),S+.039,0,x?.19:.119,.096,x?1.956:2.025,.03),L(m?C:x?l:n,z*(x?1.104:1.058),S+.073,0,.028,.018,1.913,.008),!m)for(let it of x?[-.135,.582]:[.413])L(c,z*(x?1.002:.975),x?1.064:.758,it,.043,.032,.141,.012)}Bv(i,x,m,w,E);let Et=(z,lt,at,rt,St=.018)=>{let tt=(wt,bt)=>[z*wt,bt,Z(wt,lt)+Math.sign(lt)*St],ct=Ce(rt,4);Vt(t,at,ct.map(([wt,bt,P])=>[tt(wt,bt),tt(wt,P)]))},Lt=(z,lt,at,rt,St,tt=.035)=>D(at,rt.map(([ct,wt])=>[z*ct,wt,Z(ct,lt)+Math.sign(lt)*tt]),St),qt={head:x?[.809,.935,-2.486,.89,.32]:m?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:x?[.887,.863,2.39,.62,.76]:m?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:x?[.799,.333,2.53,.51,.44]:m?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(z,lt){R.forEach((at,rt)=>at.color.set(z*pi[rt]>.4&&lt<.45?16753180:3741459))}};M&&(Object.assign(qt,M.optics),Gd({...i,rows:st,black:T,chrome:I,lamps:R,b:L,line:D,tube:B,facet:Et,trace:Lt,base:S,front:v,rear:b,zAt:Z,axles:E}));for(let z of pi){let lt=R[z>0?1:0];if(!M){if(x){Et(z,v,r,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let tt=0;tt<6;tt++)L(c,z*.281,.677+tt*.057,-2.538,.569,.025,.027,.008);L(T,.806*z,.89,-2.516,.405,.269,.076,.038),Lt(z,v,d,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),Lt(z,v,d,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),L(lt,.805*z,.763,-2.56,.245,.018,.014),L(r,z*.883,.843,2.36,.213,.591,.096,.044);for(let tt=0;tt<4;tt++)L(p,z*.882,.646+tt*.132,2.418,.133,.086,.02,.01);L(lt,z*.883,1.116,2.416,.146,.042,.018,.009),L(T,z*.876,1.249,1.543,.124,.126,1.573,.036),B(c,[z*.798,1.235,.913],[z*.798,1.691,.902],.057),B(c,[z*.798,1.691,.902],[z*.798,1.25,1.655],.058);for(let tt of[-2.521,2.465])L(T,z*.802,.495,tt,.513,.217,.187,.053),Xt(t,new Le(.067,.022,8,18),C,z*.574,.454,tt+Math.sign(tt)*.132);for(let tt=0;tt<4;tt++)L(F,z*(.073+tt*.149),1.842,-.686,.115,.065,.035,.014);for(let tt=0;tt<4;tt++)L(c,z*(.395+tt*.052),1.178,-1.566,.031,.025,.618,.011);D(C,[[z*.188,1.188,1.034],[z*.188,1.44,1.149],[z*.188,1.464,1.591],[z*.188,1.44,1.964],[z*.188,1.187,2.13]],.024),L(I,z*.188,1.44,1.93,.063,.028,.099,.008),L(r,z*.972,.269,2.041,.274,.295,.049,.014),B(c,[z*.805,1.637,.808],[z*.847,1.191,.803],.054);for(let tt=0;tt<3;tt++)L(c,z*.756,.516+tt*.039,-2.621,.251,.021,.023,.01)}else if(m){let tt=Ce([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);Vt(t,c,tt.map(([P,A,G,$])=>[[0,G,P],[z*A*.69,G-.005,P],[z*A,$,P]])),g[1]||D(C,tt.map(([P,A,G])=>[z*.94*A,G+.004,P]),.011,20);let ct=Ce([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);Vt(t,T,ct.map(([P,A,G])=>[[z*P,A,-2.284+.41*(P-.761)],[z*P,G,-2.202+.36*(P-.761)]]));for(let P=0;P<3;P++){let A=-2.235+P*.015;L(d,z*.867,.454+P*.078,A,.154,.022,.021,.01)}L(lt,z*.871,.406,-2.247,.134,.014,.022),Et(z,v,T,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let wt=Ce([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);Vt(t,T,wt.map(([P,A,G])=>[[z*P,A,-2.444+.498*(P-.49)],[z*P,G,-2.388+.461*(P-.49)]])),D(c,[[z*.5,.134,-2.421],[z*.824,.126,-2.292],[z*1.042,.165,-2.186],[z*1.079,.254,-1.961]],.036),D(C,[[0,.107,-2.487],[z*.642,.114,-2.413],[z*1.056,.119,-2.218],[z*1.091,.185,-1.844]],.013);for(let P=0;P<5;P++)L(c,z*.875,.871-P*.009,-1.433+P*.069,.212,.021,.034,.008);let bt=Ce([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);Vt(t,T,bt.map(([P,A,G,$])=>[[z*A,G,P],[z*(A+.019),$,P]])),D(n,bt.map(([P,A,G,$])=>[z*(A+.019),$,P]),.029),D(c,[[z*.531,1.041,.294],[z*.615,.921,.864],[z*.728,.864,1.432],[z*.841,.837,1.981]],.047),Et(z,b,T,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let P of[.577,.637])Lt(z,b,p,[[.384,P-.047],[.552,P+.021],[.78,P+.055],[.918,P+.021],[.978,P-.036]],.014,.068);Lt(z,b,lt,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let P=0;P<4;P++)L(r,z*(.191+P*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;Lt(z,b,C,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{Et(z,v,T,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let ct=0;ct<11;ct++){let wt=.13+ct*.047,bt=.177+Math.sin(ct*.3)*.074;L(c,z*wt,.185+bt/2,Z(wt,v)-.041,.011,bt,.016)}for(let ct of[.218,.267,.316,.365])Lt(z,v,c,[[.13,ct],[.368,ct],[.622,ct]],.006,.048);Et(z,v,r,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let tt=Ce([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);Vt(t,T,tt.map(([ct,wt,bt,P])=>[[z*ct,wt-P*.61,bt],[z*ct,wt,bt-.016],[z*ct,wt+P*.77,bt+.044],[z*ct,wt+P,bt+.093]]));for(let ct of[.718,.826]){let wt=ct<.8?-2.29:-2.259,bt=ct<.8?.557:.58;B(I,[z*ct,bt,wt+.052],[z*ct,bt,wt],.04,16),B(d,[z*ct,bt,wt],[z*ct,bt,wt-.004],.024,16)}D(d,tt.map(([ct,wt,bt,P])=>[z*ct,wt-P*.565,bt-.008]),.011),D(lt,[[z*.879,.548,-2.23],[z*.938,.598,-2.156],[z*.966,.67,-2.076]],.012),Et(z,b,r,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),Lt(z,b,p,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let ct=0;ct<3;ct++){let wt=.579+ct*.101;Lt(z,b,p,[[wt,.727],[wt+.032,.75],[wt+.055,.792]],.015,.047)}Lt(z,b,lt,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),Et(z,b,r,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let ct=0;ct<3;ct++)L(c,z*(.067+ct*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;D(n,[[0,1.007,2.212],[z*.445,1.005,2.187],[z*.733,.975,2.157],[z*.898,.917,2.103]],.022)}let[at,rt,St]=qt.pipe;for(let[tt,ct,wt]of[[I,x?.063:.099,.011],[T,x?.051:.082,.019]]){let bt=B(tt,[z*at,rt,St-(m?.289:.175)],[z*at,rt,St-.054+wt],ct,28);bt.scale.x=m||x?1:1.34}}if(_===1)for(let at of[v,b]){let rt=at+Math.sign(at)*(x?.195:.102),St=z*.386,tt=S+.124;B(T,[St,tt,at-.15*Math.sign(at)],[St,tt,rt],.026),Xt(t,new Le(.053,.014,6,18),u,St,tt,rt)}if(_===2)for(let at of[.142,.377]){let rt=x?.798:m?.303:.392;B(r,[z*at,rt,v+.056],[z*at,rt,v-.152],.104,20),B(d,[z*at,rt,v-.152],[z*at,rt,v-.161],.082,20)}if(_===4){for(let at of[-.75,.75])L(c,z*1.039,S+.085,at,.043,.169,.411,.018).rotation.x=at*.33;L(u,z*1.04,S+.009,0,.045,.046,1.913,.015)}if(_===5){let at=S+.108;L(r,z*.651,at,v-.008,.377,.137,.179,.04);for(let rt=-1;rt<=1;rt++)L(d,z*.651+rt*.106,at,v-.102,.083,.072,.017,.008)}if(_===3)for(let at=0;at<3;at++)L(c,z*(.977+at*.021),S+.08+at*.072,v+.316,.225,.028,.462,.012).rotation.x=-.165}if(x){L(dt,0,1.759,.069,1.681,.088,1.412,.044),L(r,0,1.828,-.594,1.311,.132,.153,.044),L(T,0,1.175,1.567,1.796,.075,1.528,.018),L(n,0,1.197,2.363,1.786,.098,.149,.032),L(r,0,1.041,2.442,.384,.084,.036,.014),L(p,0,1.687,.789,.398,.036,.051,.016),B(c,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let z=-5;z<=5;z++)L(r,z*.14,1.211,1.57,.048,.037,1.375,.012);B(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),B(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),B(T,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let z=0;z<32;z++){let lt=z*Es/32;L(o,.417*Math.cos(lt),1.333,1.586+.417*Math.sin(lt),.075,.225,.048).rotation.y=-lt}for(let z of[-2.522,2.436]){L(r,0,.493,z,1.959,.211,.157,.036),L(l,0,.391,z+Math.sign(z)*.067,.859,.209,.086,.031);for(let lt=-2;lt<=2;lt++)L(T,.123*lt,.379,z+Math.sign(z)*.114,.067,.087,.019,.007)}}else{for(let z of[v,b]){let lt=Array.from({length:37},(at,rt)=>{let St=(rt-18)*.056,tt=St*St,ct=Math.sign(z),wt=z+ct*(.072-tt*((m||e===2)&&z<0?.269:.175)-.209*tt**6),bt=S-.031+tt**3*.046;return[[St,bt,wt-ct*.325],[St,bt,wt],[St,bt+.013,wt+ct*.008],[St,bt+.045,wt],[St,bt+.056,wt-ct*.281]]});Vt(t,c,lt,!0)}if(m){for(let z=0;z<8;z++)L(c,0,.833-z*.012,1.18+z*.117,.846,.038,.087,.016).rotation.x=.196;L(T,0,.263,2.251,1.584,.261,.141,.049)}}if(!M&&(h||m)){let z=h>=2||!h&&m,lt=x?1.246:m?.827:1.006,at=lt+(z?m?.363:.265:.021),rt=b-.148;if(z)for(let St of pi)D(c,[[St*.633,lt-.165,rt+.03],[St*.587,at-.209,rt-.055],[St*.547,at,rt]],.043),L(r,St*1.04,at+.011,rt,.038,h===3?.245:.141,.396,.017).rotation.x=-.1;for(let St=0;St<(h===3?2:1);St++){let tt=Array.from({length:21},(ct,wt)=>{let bt=(wt-10)*(z?.105:.088),P=at+.043*bt*bt+.105*St,A=rt-.113*bt*bt;return[[bt,P,A-.156],[bt,P+.022,A-.112],[bt,P+.039,A+.145],[bt,P+.009,A+.158],[bt,P-.017,A-.092],[bt,P,A-.156]]});Vt(t,c,tt,!0)}}let H=e===2||m,ot=H?.32:.462,At=H?-.538:0,xt=[.537,.724,.481,.468,.831,.476,.662,.586,.321,.483,.711,.548][e],Mt=Z(At,b)+(H?.088:.037);L(c,At,xt,Mt-.038,ot+.053,.148,.102,.021),L(I,At,xt,Mt+.014,ot,.119,.006),L(T,At,xt,Mt+.019,ot-.012,.106,.006);for(let z=0;z<3;z++)L(z===2?I:u,At-.102+.026*z,xt,Mt+.026,.018,.071,.008).rotation.z=-.32;let Wt=["07","24","38","46","55","91","68","32","86","17","63","99"][e],me=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let z=0;z<2;z++){let lt=At+.004+z*.072;for(let at of me[Wt[z]]){let rt="abcdefg".indexOf(at),St=rt===0||rt===3||rt===6,tt=[0,1,1,0,-1,-1,0][rt]*.022,ct=[2,1,-1,-2,-1,1,0][rt]*.018;L(d,lt+tt+ct*.12,xt+ct,Mt+.026,St?.05:.012,St?.011:.036,.005)}}let O=y.at(-1)[2]-.055;L(c,0,O,b+.015,.352,.044,.042,.008);for(let z=-5;z<=5;z++)L(p,z*.029,O,b+.04,.025,.017,.008);return qt}function Wd(i,t,e,n,s,r=0){let o=s===1&&!r,a=r===1||!r&&[2,3,4,7,8,9,11].includes(s),l=o?"vec3(.94,.97,1.)":s===5&&!r?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)","vec3(1.,.37,.009)","vec3(.84,.97,1.)"][r];i.onBeforeCompile=c=>{yr(c,t),Object.assign(c.uniforms,e),c.uniforms.treesByTrack={value:t.userData.along},c.uniforms.scenery={value:t},c.vertexShader=`varying vec3 chassis;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
chassis=position;`),c.fragmentShader=`uniform sampler2D scenery,treesByTrack; uniform vec3 trackSide,trackForward;uniform vec4 trackPose; varying vec3 chassis;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  ${n?"":`
    float stripe=abs(chassis.x${o?"-.45":""});
    float topPanel=step(.24,chassis.y)*step(abs(chassis.x),.57);
    float width=${o?".054":s===2?".196":s===0?".208":".128"};
    ${s===5&&!r?"width=.038; stripe=abs(chassis.x+.13)+.023;":""}
    ${o?"topPanel*=step(chassis.z,-.72)*step(.661,chassis.y);":""}
    float centreBand=${o?"1.":"step(.021,stripe)"}*(1.-smoothstep(width-.003,width+.002,stripe))*topPanel;
    ${r===4?"centreBand=(1.-smoothstep(.034,.041,abs(stripe-.34)))*topPanel;":r===5?"centreBand=(1.-smoothstep(.08,.087,abs(chassis.x+.31)))*topPanel;":r===6?"centreBand=max(centreBand,(1.-smoothstep(.009,.013,abs(stripe-width-.033)))*topPanel);":""}
    ${r===7?"centreBand=step(.17,stripe)*step(stripe,.45)*mod(floor(stripe*14.)+floor(chassis.z*14.),2.)*topPanel;":r===8?"centreBand=(1.-smoothstep(.017,.021,abs(stripe-.15-.09*sin(chassis.z*2.3))))*topPanel;":""}
    ${r===9?"centreBand=(1.-smoothstep(.012,.023,abs(stripe-.27-.085*cos(1.13*chassis.z))))*topPanel;":r===10?"centreBand=(1.-smoothstep(.023,.027,abs(stripe-.35*abs(sin(1.26*chassis.z)))))*topPanel;":""}
    diffuseColor.rgb=mix(diffuseColor.rgb,${l},centreBand*${a?"0.":".96"});
    diffuseColor.rgb*=.67+.33*smoothstep(.19,.53,chassis.y);
  `}`).replace("#include <opaque_fragment>",`
  vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float angle=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
  vec2 coord=vec2(atan(r.z,-r.x)* .15915494+step(r.z,0.),asin(clamp(r.y,-1.,1.))*.31831+.5);
  vec3 sceneryColor=skyGrade(texture2D(scenery,coord,1.).rgb);
  // The broad sky reflection breaks into narrower bands towards the horizon.
  vec3 horizon=skyGrade(texture2D(scenery,vec2(coord.x,.505+.05*r.y),.46).rgb);
  sceneryColor=mix(sceneryColor,horizon,.47*(1.-smoothstep(.07,.54,abs(r.y))));
  float shine=smoothstep(-.12,.055,r.y);
  vec3 reflected=mix(vec3(.018,.021,.025),sceneryColor,shine);
 ${id}
  ${n?`
    outgoingLight=vec3(.004,.009,.017)+reflected*(.44+angle*.78); diffuseColor.a=.43+.45*angle;
    outgoingLight*=.6+.4*smoothstep(0.,.83,r.y);
    outgoingLight+=vec3(.049,.063,.078)*smoothstep(.85,.99,r.y);
    outgoingLight*=.58+.42*smoothstep(.78,1.35,chassis.y);
  `:`

    float fleck=fract(sin(dot(floor(chassis*490.),vec3(21.43,37.61,47.02)))*17453.3);
    // Body-space microflakes use a derivative fade to avoid distant sparkle.
    float detail=1.-smoothstep(.0015,.016,length(fwidth(chassis)));
    float flake2=fract(sin(dot(floor(chassis*1100.),vec3(73.2,17.28,19.68)))*27143.);
    float glint=pow(shineDot,76.)*(1.-treeMix);
    outgoingLight*=.982+.032*fleck+detail*(flake2-.5)*.056;
    outgoingLight+=solarRGB*glint*(.24+detail*.34*fleck);
    float ribbon=exp(-abs(r.y-.19-.042*sin(7.*r.x))*47.);
    outgoingLight+=ribbon*(.032+.12*angle)*skyGrade(vec3(.76,.87,.97));
    outgoingLight+=detail*pow(flake2,19.)*sceneryColor*.142;
    outgoingLight+=vec3(.078,.087,.091)*smoothstep(.976,1.,fleck)*max(r.y,0.);
    // The clear coat picks up narrow horizon highlights as the car turns.
    outgoingLight*=.56+.45*smoothstep(.19,.8,chassis.y);
    outgoingLight*=.71+.29*smoothstep(.13,.79,abs(normal.y)+.3);
    float sideStep=step(.894,abs(chassis.x));
    float doorLine=abs(abs(chassis.z+.083+(.49-chassis.y)*.13)-.766);
    ${s===4?"doorLine=min(doorLine,abs(chassis.z-.012));":""}
    float seal=sideStep*(1.-smoothstep(.002,.009,doorLine))*step(${s===4?".47":".26"},chassis.y)*step(chassis.y,${s===4?"1.18":".894"});
    outgoingLight*=1.-.89*seal;

    outgoingLight+=reflected*(.068+angle*.48)+horizon*.022;
    outgoingLight+=vec3(.13,.145,.17)*exp(-abs(r.y-.065)*65.);
    outgoingLight+=vec3(.032,.032,.034)*exp(-abs(r.y+.28)*35.);

    outgoingLight+=solarRGB*.068*smoothstep(.97,1.,r.y);
    outgoingLight*=1.-.36*trackPose.w;
  `}
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>n?"gp-glass":"gp-lacquer-"+s+"-"+r}var $h;function Ov(i){if(!$h){let s=function(r,o,a,l,c,u){n.filter="blur("+u+"px)",n.fillStyle="rgba(3,6,13,"+c+")",n.beginPath(),n.roundRect(r-a/2,o-l/2,a,l,a*.21),n.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let n=e.getContext("2d");s(128,256,148,342,.68,13),s(128,256,147,343,.91,4);for(let r of[52,204])for(let o of[149,363])s(r,o,28,46,.99,3);$h=new Ve(e)}let t=new te({map:$h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});Xt(i,new pe(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function Xd(i,t,e,n=[0,0,0,0,0,0]){let s=new $t,r=new $t,o=[];s.add(r);let[a,l,,c]=n,u=(D,B=.45,N=.12)=>new Ge({color:D,roughness:B,metalness:N,side:ie}),d=new xo({color:li[t],roughness:.185,metalness:.43,clearcoat:.96,clearcoatRoughness:.088,side:ie}),p=u(595487,.095,.54),f=u(1054241),g=u(921620,.91),x=u([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159,15314262,1513249][a],.2,.67),m=u(5727339,.5,.6),h={trackPose:{value:new de},trackSide:{value:new k},trackForward:{value:new k}};Wd(d,e,h,!1,i,l),Wd(p,e,h,!0,i),p.transparent=!0,p.depthWrite=!1,p.opacity=.39,p.forceSinglePass=!0;let _=cd(i,li[t],n);r.add(_.root),_.root.visible=i!==3;let M=u(1514529,.26,.49),y=u(14651443,.34,.45),v=new te({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239,16750960,10205439][c]}),b=new te({color:16721208});a||x.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207,14267776,2238261,14542831][i]),i===1&&!a&&(x.metalness=.21);let w=Hd({body:r,root:s,wheels:o,index:i,enamel:d,glass:p,trim:f,tyre:g,rim:x,disc:m,lip:M,brass:y,led:v,red:b,mat:u,kit:n}),[E,S,T,I,C]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1],[.663,.279,2.448,.084,1],[.714,.381,2.27,.084,1],[.33,.345,2.547,.084,1]][i];for(let D of[-1,1]){for(let[Z,W,st]of[[m,I,0],[M,I*.82,.004]])Xt(r,new Le(W,.006,6,32),Z,D*E,S,T+st).scale.x=C;let B=[.36,.43,.52,.39,.42,.46,.36,.35,.54,.34,.431,.535][i],N=i===4?.265:.142;for(let Z of[B,B+.122]){let W=q(r,M,D*Z,N,T-.395,.026,.109,.66,.01);W.rotation.x=-.13,q(r,m,D*Z,N-.011,T-.068,.028,.088,.013).rotation.x=-.13}}Se(r);let F=Fd(r,d,p,M,m,o);Ov(s),s.traverse(D=>{D.isMesh&&!D.material.transparent&&(D.receiveShadow=!0)});let R=i===11&&!n[2]?new $t:null;if(R){r.add(R),R.position.set(0,.826,2.18),q(R,M,0,.035,.123,1.873,.052,.304,.021),q(R,b,0,.045,.282,.721,.014,.012);for(let D of[-1,1])q(R,M,D*.9,.075,.12,.028,.102,.309,.01)}let L=kv(r,w,v.color);return{root:s,body:r,wheels:o,cabin:_.root,locate(D,B,N,Z){h.trackPose.value.set(D.x,D.d,1/N,Z),h.trackSide.value.copy(B.right),h.trackForward.value.copy(B.t)},red:b,finish(D,B){_.move(D),F(D,B),R&&(R.rotation.x=-Math.min(1,D.v/38)*(.135+(D.brake?.787:0)))},lightColor:v.color,glow(D,B,N,Z,W=0){L(D,B,W),w.indicate(N,Z)}}}var Jh;function kv(i,t,e){if(!Jh){let a=document.createElement("canvas");a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);for(let[u,d]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])c.addColorStop(u,"rgba(255,255,255,"+d+")");l.fillStyle=c,l.fillRect(0,0,96,96),Jh=new Ve(a)}let n=(a,l)=>new rr({map:Jh,color:a,opacity:l,transparent:!0,blending:Ni,depthWrite:!1}),s=n(e,t.strength),r=n(16717320,.47),o=n(6744831,0);for(let a of[-1,1])for(let[l,c,u,d,p,f]of[[s,...t.head],[r,...t.tail],[o,...t.pipe]]){let g=new so(l);g.position.set(c*a,u,d),g.scale.set(p,f,1),i.add(g)}return(a,l,c)=>{s.opacity=t.strength+.34*c,r.opacity=a?1:.44+.28*c,o.opacity=l>0?.96:0}}var As=[126],ii=i=>i%2?1:-1,zv=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],Vv=[[48,217],[938,1102]];function nl(i,t,e){let n=e?.scene==="span"?Vv:e?.gaps??zv[t],s=Math.min(...n.map(([r,o])=>Math.max(r-i,i-o)));return Dn.smoothstep(s,-12,29)}function Ln(i,t,e){return nl(i,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(i/zt*Math.round(zt*.0075)*2*Math.PI))}function qd(i,t,e,n,s){let r=ii(n),o=new Map;function a(u){let d=2*Math.PI*u/zt,p=Ln(u,n,s),f=nl(u,n,s),g=.68*Math.sin(39*d)+.28*Math.cos(75*d),x=(v,b)=>e(u,r*v,b),m=11.9+g,h=[e(u,-r*8.12,-.06),e(u,-r*7.34,-.016),x(7.34,-.016),x(8.12,-.06),x(m,-.21),x(m+.17,p),x(14,p-.04)],_=Oi(u,n),M=([6,10,21,0][n]+[3,6,12,0][n]*Math.sin(d*5)+(n===3?.3:2.35)*Math.sin(17*d)+1.1*Math.cos(58*d)+g)*f;for(let v=1;v<=7;v++){let b=.49*Math.sin(117*d+v)+.82*Math.sin(d*39+v*.3),w=[0,.09,.24,.29,.56,.61,.94,1][v];h.push(x(14+v*1.28+b,p-.04+w*M*(_+(1-_)*Dn.smoothstep(v,5,7))+b*.5))}let y=h.at(-1).y-e(u).y;for(let v=1;v<=4;v++){let b=y-(y+e(u).y+6)*[0,.17,.52,.79,1][v];h.push(x(22.9+v*1.14+1.04*Math.sin(d*36+v)+g,b+Math.sin(77*d+v)*.92))}if(f<1)for(let v=4;v<h.length;v++){let b=x(8.11+(v-4)*.067,-1.65);b.y=Math.min(b.y,-5.3),h[v].lerp(b,1-f)}return h}function l(u,d,p,f,g,x,m,h,_,M){o.has(u)||o.set(u,{pos:[],uv:[]});let{pos:y,uv:v}=o.get(u);for(let b of[d,p,f,p,g,f])y.push(b.x,b.y,b.z);if(M)for(let b of[d,p,f,p,g,f])v.push(b===d||b===p?x:m,b.y/M+(b===d||b===f?h:_));else v.push(x,h,x,_,m,h,x,_,m,_,m,h)}let c=a(0);for(let u=0;u<zt;u+=2){let d=a(u+2);for(let p=0;p<c.length-1;p++){if(p===1)continue;let f=p>=6&&n!==3,g=p===4||p>4&&n===3,x=g?"stone":f?n===2?"sandstone":"granite":"ground",m=f?n===2?27:13:g?4:5,h=f?(p-6)*.06:0,_=f?.06:g?.024:.73;l(x,c[p],c[p+1],d[p],d[p+1],u/m,(u+2)/m,h,h+_,f||g?m:0)}c=d}for(let[u,{pos:d,uv:p}]of o){let f=t[u];f.wrapS=f.wrapT=Ks,f.anisotropy=4;let g=new ce;g.setAttribute("position",new jt(d,3)),g.setAttribute("uv",new jt(p,2)),g.computeVertexNormals();let x=new Je({map:f,side:ie,color:u==="ground"?[12571020,12570013,16759698,7829381][n]:16777215});u==="ground"&&(x.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
       vec3 grass=texture2D(map,vMapUv).rgb;
       vec3 soil=texture2D(map,vMapUv.yx*2.7+.45).rgb;
       float dry=smoothstep(.015,.26,texture2D(map,vMapUv*.29).r);
       diffuseColor.rgb*=mix(grass,soil,.28)*mix(vec3(.76,.88,.65),vec3(1.22,1.,.88),dry);
      `)}),(u==="granite"||u==="sandstone")&&(x.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvRock=vMapUv;
        float mask=texture2D(map,uvRock*.41+.17).r;
        vec3 fine=texture2D(map,uvRock*1.13+mask*.09).rgb;
        vec3 coarse=texture2D(map,uvRock*vec2(-.61,.74)+.28).rgb;
        diffuseColor.rgb*=mix(fine,coarse,clamp(mask*2.4,.07,.77))*(.81+mask*.84);
        `)});let m=Xt(i,g,x);m.castShadow=m.receiveShadow=!0}}var Yd=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function Oi(i,t){let e=Math.min(...Yd[t].map(n=>Math.min(Math.abs(i-n),zt-Math.abs(i-n))));return Dn.smoothstep(e,10,24)}function Zd(i,t,e,n,s,r,o){let a=s(2303788),l=s(5847080),c=s(15722452),u=_=>new te({color:_,side:ie}),d=u(16186111),p=u(16762232),f=new Ge({color:3232617,roughness:.14,metalness:.66,side:ie});f.onBeforeCompile=_=>{var M;_.uniforms.dusk=(M=i.userData).lamps??(M.lamps={value:0}),_.vertexShader=`varying vec3 panePos;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panePos=position;`),_.fragmentShader=`uniform float dusk;varying vec3 panePos;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
      float blind=sin(52.*panePos.y);
      float room=step(.37,fract(sin(dot(floor(panePos.xz*.25),vec2(12.99,17.52)))*12351.));
      outgoingLight+=vec3(1.,.59,.185)*smoothstep(.15,.84,dusk)*(.17+.83*room)*(.69+.15*blind);
      #include <opaque_fragment>`)};let g=[],x=r[["villa","lodge","workshop","warehouse"][e]];x.anisotropy=8;function m(_,M,y,v,b,w=e){let E=new $t;E.position.copy(_),E.rotation.y=M,E.updateMatrix();let S=new kn(y,v,b);S.translate(0,v/2,0),S.applyMatrix4(E.matrix),g.push(S);let T=[s(10044712),s(5328716),s(7879463),a][w];if(q(E,s(7234392),0,-1.36,0,y+.3,2.76,b+.32),q(E,a,0,v,0,y+.53,.26,b+.72),w<2){let R=w===1?.46:.22,L=y/2*Math.tan(R),D=new ce().setFromPoints([mt(-y/2,v,0),mt(0,v+L,0),mt(y/2,v,0)]);D.computeVertexNormals();for(let B of[-1,1])Xt(E,D.clone(),w?l:c,0,0,B*b/2),q(E,T,B*y*.25,v+L*.5,0,(y*.5+1.2)/Math.cos(R),.32,b+1.5).rotation.z=-B*R,q(E,w?l:c,B*y*.25,v+L*.5,b/2+.76,(y*.5+1.2)/Math.cos(R),.22,.16).rotation.z=-B*R;q(E,s(7955541),-y*.29,v+L*.5,0,.92,L+1.6,.93)}let I=w===2?v*.68:v*.49,C=[c,l,a,a][w];q(E,C,0,I,b/2+.56,y+.6,.21,1.43);for(let R=0;R<=4;R++){let L=(R/4-.5)*y;q(E,C,L,I/2,b/2+1,.18,I,.18),w===3&&q(E,p,L,I*.69,b/2+1.12,.21,.47,.16)}if(w<2){for(let R=-9;R<=9;R++)q(E,C,y*R/19,I+.52,b/2+1.21,.069,1.01,.07);for(let R=-1;R<=1;R++){let L=q(E,w===0?c:l,R*y*.329,v*.88,b/2+.51,y*.276,.11,1.08);L.rotation.x=.23}}else for(let R=-2;R<=2;R++)q(E,w===3?p:a,R*y*.219,I-.25,b/2+1.17,1.28,.072,.32);if(w<2)for(let R of[.41,.97])q(E,a,0,I+R,b/2+1.23,y,.063,.07);w===3&&q(E,p,0,v-.27,b/2+.1,y,.072,.1);let F=s(8425883);for(let R of[-1,0,1]){let L=R*y*.316,D=I*.465,B=b*.5;q(E,f,L,D,B+.045,y*.256,I*.722,.076);for(let N of[-1,0,1])q(E,C,L+N*y*.128,D,B+.116,.084,I*.74,.102);for(let N of[.11,.69,.83])q(E,C,L,I*N,B+.13,y*.265,.074,.15);q(E,c,L,.12,B+.23,y*.27,.19,.48),R||q(E,F,L+.14,D,B+.207,.043,.45,.041)}for(let R of[-1,1]){q(E,F,R*(y*.5-.33),v*.498,b*.5+.244,.115,v,.126);for(let L=1;L<4;L++)q(E,C,R*(y*.5-.33),L*v*.24,b*.5+.244,.165,.078,.159);if(w>=2){q(E,F,R*y*.22,v+.49,0,1.8,.79,1.68);for(let L=0;L<6;L++)q(E,a,R*y*.22,v+.23+L*.102,.85,1.63,.048,.067)}}gd(E,w,y,v,b,I,s,p,d,o);for(let R of[...E.children])R.applyMatrix4(E.matrix),t.add(R)}for(let _ of Yd[e]){if(Hn(o,_,12))continue;let M=ii(e),y=n(_,-M).sub(n(_)),v=n(_,M*(18.25+Math.cos(_)*.68),Ln(_,e,o)-.13);if(m(v,Math.atan2(y.x,y.z),[17,13,20,21][e]+2*Math.sin(_),[8,7,6,10][e]+Math.sin(_*3),8.5+Math.sin(_*1.6)),_%3!==0){let b=n(_+3,M*23,Ln(_,e,o)+[3.7,3,1,6.7][e]);m(b,Math.atan2(y.x,y.z)+.16*Math.cos(_),[13,10,12,15][e],e===3?10+5*Math.sin(_):4.9,6.6)}}if(e===0&&o?.biome==null)for(let _ of As){let M=n(_-7,34,.33);m(M,_*.31,7.2,3.9,5)}let h=Xt(i,jc(g),e===3?new te({map:x}):new Je({map:x,emissive:2369322,emissiveMap:x}));if(h.castShadow=h.receiveShadow=!0,o?.biome!=null&&Nd(t,o.scene,n,s),e===1&&o?.biome==null){let _=[];for(let M of[115,365,739,1015,1355]){let y=n(M-27,-39,14),v=n(M+11,14,22);for(let b of[y,v])Jt(t,a,mt(b.x,-5,b.z),b,.41,8,.23),q(t,a,b.x,b.y,b.z,1,1,5);for(let b of[-2,2]){let w=y.clone().add(mt(0,0,b)),E=v.clone().add(mt(0,0,b));Jt(t,a,w,E,.048,5),_.push({at:S=>w.clone().lerp(E,S),heading:Math.atan2(w.z-E.z,E.x-w.x)})}}tl(t,_,s)}if(e===3){let _=s(5265510),M=[];for(let E=0;E<zt;E+=20){if(Hn(o,E))continue;let S=E%40===0,T=S?-7.99:8.14,I=n(E,T,-.23),C=n(E,T,S?9.3:5.2);Jt(t,_,I,C,.126,8,.081),M.push([C,S]);let F=new $t;F.position.copy(C);let R=n(E-1).sub(n(E));if(F.rotation.y=Math.atan2(R.x,R.z)+(S?.63:-.8),F.rotation.x=.37,S){q(F,a,0,0,0,1.96,1.23,.19);for(let L=-2;L<3;L++)for(let D=-1;D<2;D++)q(F,d,L*.38,D*.39,.109,.315,.323,.06)}else q(F,_,0,0,0,.62,.14,.59),q(F,p,0,-.3,0,.39,.57,.38);F.updateMatrix();for(let L of[...F.children])L.applyMatrix4(F.matrix),t.add(L)}let y=new $e({transparent:!0,depthWrite:!1,blending:Ni,vertexShader:`varying vec2 offset;varying vec3 tint;
      void main(){
        offset=uv-.5;tint=instanceColor;
        vec4 centre=viewMatrix*instanceMatrix[3];
        centre.xy+=position.xy*instanceMatrix[0].x;
        centre.z+=.57;
        gl_Position=projectionMatrix*centre;
      }`,fragmentShader:`varying vec2 offset;varying vec3 tint;
      void main(){
        float r=length(offset);
        float v=exp(-r*r*44.)*.28+exp(-r*r*210.)*.68;
        gl_FragColor=vec4(tint,v);
      }`}),v=new nn(new pe,y,M.length);M.forEach(([E,S],T)=>{v.setMatrixAt(T,new re().makeScale(S?9:5,1,1).setPosition(E)),v.setColorAt(T,new It(S?13098239:16759915))}),i.add(v);let b=n(162,0,12),w=(E,S,T=0)=>b.clone().add(mt(E,S,T));q(t,_,...b.toArray(),527,2,12);for(let E of[-5.7,5.7]){Jt(t,d,w(-263,1,E),w(263,1,E),.13);for(let S of[-72,52,180,-199]){let T=w(S,39,E*.28);Jt(t,c,w(S,0,E),T,1.71,8,.74),Jt(t,d,w(S,0,E+Math.sign(E)*1.47),T,.19,6),Jt(t,_,w(S,-31,E),w(S,-.75,E),2.12);for(let I=1;I<=8;I++)for(let C of[-1,1])Jt(t,d,w(S,21+2*I,E*.33),w(S+C*(7+7*I),1,E),.086,4)}}}}function Gv(i){let t=[],e=[],n=(o,a,l,c)=>[a*Math.cos(o)-c*Math.sin(o),l,a*Math.sin(o)+c*Math.cos(o)];function s(o,a,l,c){for(let u of[o,a,l]){t.push(...u);let d=(.39+.85*u[1])*c;e.push(d,d,d*.89)}}for(let o=0;o<(i?36:22);o++){let a=o*2.39996,l=Math.sqrt((o+.5)/(i?36:22)),c=.98-.48*l+.21*Math.sin(a*4),u=i?.075:.028,d=n(a,l*.27,0,0),p=n(a,l*.56,c*.67,u),f=n(a,l*.52,c*.71,0),g=n(a,l*.56,c*.67,-u),x=n(a,l*.94,c,0);s(d,p,f,.84),s(d,f,g,1.11),s(f,p,x,.98),s(f,x,g,1.23)}let r=new ce;return r.setAttribute("position",new jt(t,3)),r.setAttribute("color",new jt(e,3)),r.computeVertexNormals(),r}function _r(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-gust-"+e,i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.gust=t,r.vertexShader=`uniform float gust;
`+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${e<.1?"pow(clamp(position.y+.5,0.,1.),2.)":"position.y*position.y"};
   transformed.x+=${e.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `)}}function $d(i,t,e,n,s){let r=[],o=[],a=[[9020738,5797684,10008151],[10130734,7967319,11501864],[13935445,9663545,9998413],[3302994,3561539,4549462]][e];for(let l=0;l<zt;l+=2){if(Hn(n,l)||Ln(l,e,n)<.39)continue;let c=Math.sin(l*.173)+.42*Math.cos(l*3.7);if(!(c<-.67))for(let u=0;u<3;u++){let d=l*1.761+u*2.38,p=u===2,f=(p?.97:.57)+.24*c+.14*Math.sin(d),g=ii(e)*((p?9.85:8.84)+.3*Math.sin(d*3)),x=new re().makeRotationY(d);x.scale(new k(f*(p?.95:.72),f*1.32,f*.76)),x.setPosition(t(l+u*.68,g,-.11)),(p?o:r).push([x,new It(a[(l+u)%3]).multiplyScalar(.83+.21*Math.cos(d))])}}for(let l of[r,o]){if(!l.length)continue;let c=new Je({vertexColors:!0,side:ie});_r(c,s,.175);let u=new nn(Gv(l===o),c,l.length);l.forEach(([d,p],f)=>{u.setMatrixAt(f,d),u.setColorAt(f,p)}),u.name=l===o?"Roadside shrubs":"Grass",u.receiveShadow=!0,i.add(u)}}function Jd(i,t,e,n,s){let r=[],o=[],a=[[16765826,16744814,16774111],[16036163,16046712,14970171],[16113303,14981192,15188858],[12298476,7570877,8435136]][e];function l(f,g,x,m){r.push(...f,...g,...x);for(let h of[.65,1,.86])o.push(...new It(m).multiplyScalar(h).toArray())}for(let f=0;f<10;f++){let g=.75*Math.cos(2.4*f),x=.52*Math.sin(3.8*f),m=.56+.36*Math.sin(f*1.3)**2,h=[g,m,x],_=[g+.18,m*.78,x+.05];l([g-.02,0,x],[g+.025,0,x],h,5862203),l([g,m*.34,x],_,[g+.06,m*.52,x+.04],9019461);let M=(y,v,b)=>[g+Math.cos(y)*v,m+b,x+Math.sin(y)*v];for(let y=0;y<5;y++){let v=y*1.257+f;l(h,M(v,.087,.03),M(v+.91,.102,.058),a[f%3]),l(h,M(v+.91,.102,.058),M(v+.35,.069,.096),a[(f+1)%3])}}let c=new ce;c.setAttribute("position",new jt(r,3)),c.setAttribute("color",new jt(o,3)),c.computeVertexNormals();let u=new Je({side:ie,vertexColors:!0});_r(u,s,.14);let d=[];for(let f=7;f<zt-3;f+=4)if(!(Hn(n,f)||Ln(f,e,n)<.45||Math.sin(.172*f)+Math.cos(.059*f)<(e===2?.56:0)))for(let g=0;g<3;g++){let x=f*1.237+g*1.72,m=new re().makeRotationY(x);m.scale(new k(.82,1.16+.28*Math.sin(x),.76)),m.setPosition(t(f+g*1.18,ii(e)*(9.35+.64*Math.cos(x)),-.14)),d.push(m)}if(!d.length){c.dispose(),u.dispose();return}let p=new nn(c,u,d.length);p.name="Wildflowers",p.receiveShadow=!0,d.forEach((f,g)=>p.setMatrixAt(g,f)),i.add(p)}function Hv(i,t=!1){let e=[],n=[];function s(l,c,u,d,p){for(let f of[l,c,u])e.push(...f),n.push(d.r*p,d.g*p,d.b*p)}function r(l,c,u,d,p,f){s(l,c,u,p,f),s(u,d,l,p,f)}function o(l,c,u,d=0){return[c*Math.cos(l)-d*Math.sin(l),u,c*Math.sin(l)+d*Math.cos(l)]}if(t){let l=(u,d)=>{let p=u/46,f=.022-.011*p+.002*Math.cos(u*Math.PI),g=o(d*Math.PI/5,f,.847*p);return g[0]+=.06*p*p,g},c=new It(8609863);for(let u=0;u<46;u++)for(let d=0;d<10;d++)r(l(u,d),l(u,d+1),l(u+1,d+1),l(u+1,d),c,.81+.23*Math.cos(u*2.4));for(let u=0;u<19;u++){let d=u*2.39996,p=u/18,f=new It(5076772).lerp(new It(10729800),p),g=(x,m=0,h=0)=>{let _=(.27+.085*Math.sin(p*3)+.038*Math.cos(2*d))*x,M=.835+.028*p+(.255+.13*p)*x-(.49-.31*p)*x*x,y=o(d,_,M-h,m+.031*x*x*Math.sin(4*d));return y[0]+=.06,y};for(let x=0;x<20;x++){let m=x/20,h=m+.05;r(g(m,-.004),g(m,.004),g(h,.004),g(h,-.004),f,.74);let _=.063*Math.sin(.13+m*2.91)**.62;for(let M of[-1,1]){let y=_*(1+.16*Math.cos(x*2.4+M)),v=g(h+.095,M*y,.74*y),b=g(m+.058,M*y*.52,.21*y),w=.75+.29*m+.12*Math.cos(x*2.87+M);s(g(m),b,v,f,w*.86),s(g(m),v,g(h+.013),f,w)}}}}else{let l=new It([8168747,9675325,11378263,6655587][i]);for(let c=0;c<13;c++){let u=c*2.39996,d=c/13,p=(f,g=0,x=0)=>o(u,f*(.75-.44*d),(.8+.45*d)*f-(.59-.4*d)*f*f+x,g);for(let f=0;f<6;f++){let g=f/6,x=(f+1)/6,m=(i===2?.09:.023)*Math.sin(.26+2.66*g);if(r(p(g),p(g,m,-m*Math.min(.39,g*3)),p(x,m*.61,-m*.33),p(x),l,.37+g*.67),r(p(g),p(g,-m,-m*Math.min(.39,g*3)),p(x,-m*.61,-m*.33),p(x),l,.52+g*.8),!(i===2||f===0))for(let h of[-1,1]){let _=(.155+.061*Math.sin(u))*Math.sin(2.9*g),M=p(x,h*_,.074),y=p(g);s(y,p(g+.027,h*_*.5,.052),M,l,.41+.69*g),s(y,M,p(g+.143,h*_*.54,.036),l,.36+.59*g)}}}}let a=new ce;return a.setAttribute("position",new jt(e,3)),a.setAttribute("color",new jt(n,3)),a.computeVertexNormals(),a}function il(i,t,e,n,s=!1){if(!t.length)return;let r=new Je({vertexColors:!0,side:ie}),o=new nn(Hv(e,s),r,t.length);o.name=s?"Coastal palms":"Understorey",o.receiveShadow=!0,o.castShadow=s,_r(r,n,s?.012:.13),t.forEach(([a,l,c,u],d)=>{let p=new re().makeRotationY(c);p.scale(new k(l,l,l)),p.setPosition(a),o.setMatrixAt(d,p),o.setColorAt(d,u)}),i.add(o)}function sl(i,t){let e=t.userData.skyLight;e&&(i.uniforms.leafSun=e.solarDir,i.uniforms.leafColour=e.solarRGB,i.uniforms.leafDusk=t.userData.lamps,i.vertexShader=`uniform vec3 leafSun,leafColour;uniform float leafDusk; varying vec3 leafLight;
`+i.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 centre=instanceMatrix[3].xyz;
 vec3 toward=normalize(cameraPosition-centre);
 vec3 lateral=normalize(vec3(toward.z,0.,-toward.x)+vec3(.00001));
 vec3 nCrown=normalize(toward*.38+lateral*position.x*1.65+vec3(0.,position.y+.3,0.));
 float transmission=pow(max(0.,-dot(leafSun,toward)),3.)*smoothstep(-.1,.48,position.y);
 vec3 baseLight=mix(vec3(.69,.74,.79),vec3(.145,.22,.37),leafDusk);
 leafLight=baseLight+leafColour*(.55*max(0.,dot(nCrown,leafSun))+vec3(.79,.47,.13)*transmission);
 `),i.fragmentShader=`varying vec3 leafLight;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=leafLight;
#include <opaque_fragment>`))}function Kd(i,t,e,n,s,r){var F;let o=[],a=[],l=[],c=mt(0,1,0),u=ii(n),d=17475+n,p=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,f=(R,L)=>R+p()*(L-R);function g(R,L,D,B,N){R.push([new re().compose(L,B,D),N])}let x=R=>new pn().setFromAxisAngle(c,R);function m(R,L,D){let B=L.clone().sub(R);g(o,R.clone().lerp(L,.5),mt(D,B.length()+.04,D),new pn().setFromUnitVectors(c,B.normalize()),new It(5849397).multiplyScalar(f(.69,1.35)))}function h(R,L,D,B,N){for(let Z of[B,B+1.571])g(a,R,mt(L,D,1),x(Z),N)}function _(R,L,D,B){let N=e(R,L,D),Z=e(R,0,D).sub(N).normalize(),W=(dt,Et=0)=>N.clone().addScaledVector(Z,Et).addScaledVector(c,dt*B),st=new It([13886127,13885899,16766110,10060904][n]).multiplyScalar(f(.58,1.08));if(n===1){m(N,W(.91),.02*B);for(let dt=0;dt<9;dt++){let Et=R+dt*2.4,Lt=.24+.064*dt,qt=W(Lt-.045).addScaledVector(mt(Math.sin(Et),0,Math.cos(Et)),Math.min(Math.abs(L)-7.47,B*(.22-.015*dt)));m(W(Lt),qt,B*(.007-dt*44e-5)),h(qt,B*(.25-dt*.013),B*.174,Et,st.clone().multiplyScalar(.8+.042*dt))}h(W(.5),B*.57,B,p()*3,st)}else{let dt=W(.26,.48);m(N,dt,.037*B);for(let Et=0;Et<5;Et++){let Lt=Et*2.4+R,qt=mt(Math.cos(Lt),0,Math.sin(Lt)),H=W(f(.42,.54),.74).addScaledVector(qt,B*.145),ot=W(f(.54,.73),.93).addScaledVector(qt,B*.255);m(dt,H,B*.022),m(H,ot,B*.013);let At=ot.clone().addScaledVector(mt(-qt.z,.53,qt.x),B*.123);m(H,At,B*.007),h(At,B*.274,B*.192,Lt+1.23,st.clone().multiplyScalar(1.21)),h(ot,B*f(.47,.65),B*f(.42,.62),Lt,st.clone().multiplyScalar(f(.79,1.1)))}}s.push([R,L,B*.7,B*.46])}function M(R,L,D){let B=x(p()*6.28);B.multiply(new pn().setFromAxisAngle(mt(0,0,1),f(-.52,.52))),g(l,R,mt(L,D,L*f(.64,1.14)),B,new It(n===2?16763813:15064528).multiplyScalar(f(.56,1.14)))}for(let R=0;R<zt;R+=4){if(Hn(r,R))continue;let L=Ln(R,n,r);if(!(L<.37)&&(n===1?(R%24===0&&Oi(R,n)>.42&&_(R,10.9,-.46,f(9,14)),R%12===0&&Oi(R,n)>.28&&_(R,22,L+f(-2,0),f(14,21)),R%84===8&&_(R,-8.05,-.68,f(8,13))):(n===0&&R%44===8||n===2&&R%40===0||n===3&&R%40===8)&&_(R,u*f(9.85,10.7),-.25,n===2?f(6,9):f(9.8,13.8)),n!==3&&p()>.26)){let D=f(.35,1.32);M(e(R,u*(9.69+.6*p()),-.27),D,D*f(.6,1.21)),Oi(R,n)>.4&&(M(e(R+1,u*14,L-.2),f(1.62,3.12),f(.91,3.3)),M(e(R+2,u*11.68,-.36),f(.62,1.26),f(.72,1.79)))}}if(n===0&&r?.biome==null)for(let R of[...As,442,878]){let L=e(R,34);for(let D=0;D<48;D++){let B=2.4*D,N=f(7,15.8);M(mt(L.x+N*Math.cos(B),-3.85,L.z+N*.84*Math.sin(B)),f(2.7,4.4),f(2.1,4.4)+(16-N)*.47)}}function y(R,L,D){let B=new nn(L,D,R.length);R.forEach(([N,Z],W)=>{B.setMatrixAt(W,N),B.setColorAt(W,Z)}),B.castShadow=!0,B.receiveShadow=!0,i.add(B)}for(let R=6;R<zt;R+=8){if(Hn(r,R,4)||Ln(R,n,r)<.5||Oi(R,n)<.15)continue;let L=R+f(-1.4,1.4),D=e(L,u*f(8.5,9.6),.05),B=new It([9025384,9743478,12887666,8558704][n]);r?.scene==="ember"&&B.set(15505724);for(let N=0;N<3;N++){let Z=D.clone().add(mt(f(-.49,.49),f(.1,.74),f(-.62,.62)));h(Z,f(1.35,2.41),f(1.23,2.62),f(0,3.14),B.clone().multiplyScalar(f(.64,1.23)))}R%32===6&&n!==3&&Oi(R,n)>.4&&_(L,u*f(12.3,14.2),Ln(L,n,r)*.57-.5,f(5.25,8.2))}let v=new Je;v.onBeforeCompile=R=>{R.vertexShader=`varying vec3 localBark;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localBark=position;`),R.fragmentShader=`varying vec3 localBark;
`+R.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float theta=atan(localBark.x,localBark.z);
     float groove=sin(theta*27.+1.23*sin(localBark.y*15.+theta*3.));
     diffuseColor.rgb*=.86+.17*groove+.088*sin(theta*77.+localBark.y*17.)+.25*localBark.y;
   `)},y(o,new Sn(.56,1,1,9),v);let b=new pe(1,1,4,4),w=b.attributes.position;for(let R=0;R<w.count;R++){let L=w.getX(R),D=w.getY(R);w.setZ(R,.11-.48*(L*L+.67*D*D)+.036*Math.sin(31*L+8*D))}b.computeVertexNormals();let E=b.attributes.uv,S=[.315,0,.36,.315][n];for(let R=0;R<E.count;R++)E.setY(R,S+(1-S)*E.getY(R));let T=new te({map:t[["plane","fir","juniper","plane"][n]],side:ie,alphaTest:.46,alphaToCoverage:!0});T.onBeforeCompile=R=>{var L;sl(R,i),R.uniforms.evening=(L=i.userData).lamps??(L.lamps={value:0}),R.fragmentShader=`uniform float evening;
`+R.fragmentShader.replace("#include <alphatest_fragment>",`
      float feather=smoothstep(.0,.19,(vMapUv.y-${S.toFixed(3)})/(1.-${S.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${S.toFixed(3)}))/(1.-${S.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${n===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      float crown=smoothstep(.2,.92,vMapUv.y);
      diffuseColor.rgb*=.45+.67*crown;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.91,.99),evening);
      diffuseColor.rgb+=vec3(.092,.075,.018)*crown*(1.-evening)*smoothstep(.29,.62,diffuseColor.g);
      #include <alphatest_fragment>`)};let I=(F=i.userData).gust??(F.gust={value:0}),C=[];for(let R=3;R<zt;R+=5)if(!(Hn(r,R,3)||Ln(R,n,r)<.38)&&!(Math.cos(R*.29)<-.56))for(let L=0;L<3;L++){let D=R+L*.91,B=f(.62,1.37),N=new It(r?.scene==="ember"?15773535:14281663).multiplyScalar(f(.64,1.23));C.push([e(D,u*f(8.45,9.08),-.035),B,D*.37,N])}if(il(i,C,n,I),_r(T,I,.022),y(a,b,T),$d(i,e,n,r,I),Jd(i,e,n,r,I),l.length){let R=new po(1,1),L=R.attributes.position;for(let D=0;D<L.count;D++){let B=L.getX(D),N=L.getY(D),Z=L.getZ(D),W=1+.16*Math.sin(5*B+2*N)*Math.cos(Z*8);L.setXYZ(D,B*W,Math.min(.69,N*W),Z*W)}R.computeVertexNormals(),y(l,R,new Je({map:t.granite||t.sandstone}))}}async function jd(i,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][i];t?.biome!=null&&e.splice(0,i===0?2:1,t.expanse?"expanse":"horizons"),e.push("track","stone","ground");let n=new yo;return Object.fromEntries(await Promise.all(e.map(async s=>{let r=await n.loadAsync("art/gp-"+s+".webp");return r.colorSpace=ye,[s,r]})))}function Qd(i,t,e){let n=document.createElement("canvas");n.width=4096,n.height=2048;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,2048);for(let[f,g]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])r.addColorStop(f,g);s.fillStyle=e===3?"#100f39":r,s.fillRect(0,0,4096,2048);function o(f,g,x,m,h){let _=document.createElement("canvas");_.width=2144,_.height=m;let M=_.getContext("2d");e===3&&(M.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(M.filter="saturate(.81)"),M.drawImage(f,0,0,2144,m),M.filter="none",M.globalCompositeOperation="destination-in";let y=M.createLinearGradient(0,0,0,m);for(let[v,b]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])y.addColorStop(v,b);if(M.fillStyle=y,M.fillRect(0,0,2144,m),h){let v=M.createLinearGradient(0,0,2144,0);for(let[b,w]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])v.addColorStop(b,w);M.fillStyle=v,M.fillRect(0,0,2144,m)}for(let v of[-4096,0,4096])s.drawImage(_,g+v,1024-m*x)}if(t.horizons||t.expanse){let f=(t.expanse??t.horizons).image,g=document.createElement("canvas"),x=[[2,308],[316,307],[630,306],[943,308]][e];g.width=f.width,g.height=x[1];let m=g.getContext("2d");m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]);let h=t.expanse?[.832,.85,.847,.66][e]:[.847,.89,.88,.812][e],_=[389,408,423,428][e];o(g,-48,h,_,!1),m.translate(g.width,0),m.scale(-1,1),m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]),o(g,2e3,h,_,!0)}else if(e){let f=[null,t.alps,t.mesa,t.night][e].image,g=[0,.7,.706,.64][e],x=document.createElement("canvas");x.width=f.width,x.height=f.height;let m=x.getContext("2d");m.translate(f.width,0),m.scale(-1,1),m.drawImage(f,0,0);let h=[0,424,452,472][e];for(let _ of[-390,1658,3706])s.save(),s.translate(_,0),s.scale(.5,1),o(f,-48,g,h,!1),o(x,2e3,g,h,!0),s.restore();e===3&&(s.fillStyle="rgba(3,12,29,.29)",s.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new Ve(n);a.wrapS=In,a.colorSpace=ye;let l=Xt(i,new Qn(610,88,44),new te({side:on,map:a,depthWrite:!1,fog:!1}));l.renderOrder=-100;let c=document.createElement("canvas");c.width=1024,c.height=512;let u=c.getContext("2d");u.drawImage(n,0,0,1024,512);let d=u.createLinearGradient(0,260,0,512);d.addColorStop(0,"#393a41"),d.addColorStop(.21,"#202329"),d.addColorStop(1,"#14161c"),u.fillStyle=d,u.fillRect(0,260,1024,252),u.fillStyle="#fff8da",u.fillRect(0,259,1024,2);let p=new Ve(c);return p.colorSpace=ye,p.mapping=hr,i.environment=p,i.environmentIntensity=e===3?.98:1.52,l}function tp(i,t,e,n){i.wrapS=i.wrapT=In,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let s=new Ge({map:i,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:ie}),r=Array.from({length:4},()=>new de);return s.userData.shadows=r.map(()=>new de),s.userData.beams=r,s.userData.tints=r.map(()=>new It),s.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",s.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,yr(o,n),o.uniforms.harbour={value:n},o.uniforms.beams={value:r},o.uniforms.tints={value:s.userData.tints},o.fragmentShader=`uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
       // Broken highlights from the quay lamps and the lit warehouse frontage.
       float shimmer=clamp(.38+4.5*(grain.r-.065)+1.6*(cloudy-.08),.05,1.);
       if(wet>0. || ${e===3?"true":"false"}){
       float pool=puddle;
       diffuseColor.rgb*=1.-.32*pool;
       float fringe=pool*(1.-pool);
       totalEmissiveRadiance+=vec3(.06,.08,.095)*fringe;
       vec2 rainCell=vec2(x,d)*2.25;
       float splash=fract(skyTime*1.43+fract(sin(dot(floor(rainCell),vec2(23.,19.)))*372.36));
       float ring=exp(-53.*abs(length(fract(rainCell)-.5)-splash*.47))*(1.-splash);
       float ripple=(grain.g-.08)*3.5+wet*.15*sin(x*20.+d*5.);
       ripple=mix(ripple,ring*.19,pool);
       totalEmissiveRadiance+=vec3(.21,.26,.33)*pool*ring;
       vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       vec2 skyUv=vec2(fract(atan(reflected.z,-reflected.x)*.159155+1.+ripple*.008),.5+.21*abs(reflected.y)+ripple*.058);
       vec3 city=texture2D(harbour,skyUv,-1.6).rgb;
       totalEmissiveRadiance+=skyGrade(city)*(${e===3?"1.":".34"}+.22*wet)*(.19+.82*shimmer+.61*pool)*(1.-smoothstep(.09,.6,abs(reflected.y)));
       diffuseColor.rgb*=1.-wet*.42;
       }
       ${e===3?`float ripple=(grain.g-.08)*3.5;
       float span=mod(d+20.,40.)-20.;
       float ice=exp(-.013*span*span);
       float amber=exp(-.014*(abs(span)-20.)*(abs(span)-20.));
       float coldBand=abs(x+3.6+ripple+.65*sin(d*.09));
       float warmBand=abs(x-3.5+ripple*.75+.42*sin(d*.17));
       totalEmissiveRadiance+=shimmer*(
        vec3(.72,.84,1.)*ice*(.042+1.9*exp(-3.6*coldBand))+
        vec3(1.,.66,.28)*amber*(.025+1.4*exp(-3.5*warmBand)));
       `:""}
       for(int i=0;i<4;i++){
        vec4 car=beams[i];
        float ahead=mod(vMapUv.y-car.y+${zt.toFixed(1)}+30.,${zt.toFixed(1)})-30.;
        float sideway=abs(vMapUv.x-car.x);
        float cone=1.-smoothstep(.25,.92+max(0.,ahead)*.22,abs(sideway-.65));
        float light=cone*smoothstep(2.,4.,ahead)*(1.-smoothstep(5.,28.,ahead));
        float tail=(1.-smoothstep(0.,.84,abs(sideway-.68)))*smoothstep(-8.,-2.1,ahead)*(1.-smoothstep(-2.1,-1.,ahead));
        float reach=1.-smoothstep(6.,42.,ahead);
        float hot=exp(-2.2*abs(sideway-.69)/(1.+.09*max(ahead,0.)));
        float beamCore=hot*reach*smoothstep(2.1,5.7,ahead);
        float reflex=tail*(.6+.84*filmDepth)*car.w*shimmer;
        totalEmissiveRadiance+=car.z*(tints[i]*(.103*light+.19*beamCore)*(.81+.31*shimmer)+vec3(.66,.009,.002)*reflex);
       }
     `),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
  float x=vMapUv.x, d=vMapUv.y;
  vec3 grain=texture2D(map,vMapUv*vec2(.39,.37)).rgb;
  float cloudy=texture2D(map,vMapUv*.047).g;
  float striping=texture2D(map,vMapUv*vec2(.57,.019)).g;
  float pathX=x-lineX-.26*sin(d*.078);
  float groove=abs(abs(pathX)-.89);
  float tyre=1.-smoothstep(.0,.54,groove);
  float braking=1.-smoothstep(.06,.16,abs(abs(pathX+.47*sin(d*.17))-.85));
  float rubber=.26*tyre+.31*braking*smoothstep(.52,1.,sin(d*.1))+.19*(1.-smoothstep(.7,2.4,abs(pathX)));
  float edges=smoothstep(5.45,6.4,abs(x));
  float repair=texture2D(map,vec2(x*.066,d*.021)).g;
  float scuff=texture2D(map,vec2(x*.86,d*.013)).r;
  float lineWear=abs(abs(x+cloudy*.32+.16*sin(d*.28))-4.8);
  float oldJoint=(1.-smoothstep(.018,.043+fwidth(x),lineWear))*smoothstep(.048,.14,repair);
  float longSkid=(1.-smoothstep(.01,.13,abs(groove-.08)))*(.26+.17*sin(d*.16));
  float tint=.64+1.56*cloudy+1.28*striping+1.29*scuff+.19*edges-rubber*.92-oldJoint*.43-longSkid;
  tint=clamp(tint,.32,1.63);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.29,1.13,.93),smoothstep(5.95,6.85,abs(x)));
  diffuseColor.rgb*=mix(grain,vec3(.078),.17)*tint;
  float paint=1.-smoothstep(.066,.079+fwidth(x),abs(abs(x)-6.1));
  ${rd}
  paint*=1.-.78*closeUp*smoothstep(.55,.74,chips.a)*smoothstep(.07,.14,repair);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.85,.82)*(.52+3.*grain.r),paint*clamp(.49+2.8*cloudy+striping,0.,1.));
  `),yd(o,s),Pd(o,s,e)},s}function ep(i,t,e){let n=new te({color:1146780,fog:!1}),s={value:0};n.onBeforeCompile=o=>{yr(o,e),o.uniforms.waveTime=s,o.uniforms.horizonMap={value:e},o.vertexShader=`uniform float waveTime; varying vec3 coast;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coast=(modelMatrix*vec4(position,1.)).xyz;float dy=.13*sin(.17*coast.x+.20*coast.z+waveTime*1.3)+.074*cos(.35*coast.z-waveTime*1.7);transformed.z+=dy;coast.y+=dy;`),o.fragmentShader=`varying vec3 coast;uniform float waveTime;uniform sampler2D horizonMap;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=coast.xz;
   float dist=distance(coast,cameraPosition);
   float t=waveTime*.65;
   float swell=sin(.24*p.x+sin(p.y*.31+t)*1.3+t);
   float wave=sin(1.34*p.x+sin(p.y*.64+t)*2.+swell)*sin(p.y*2.84+p.x*.68-t);
   float sun=pow(max(0.,dot(normalize(coast.xz-cameraPosition.xz),vec2(-.981,.194))),22.);
   vec3 nearSea=mix(vec3(.004,.42,.42),vec3(.004,.135,.251),smoothstep(12.,98.,dist));
   diffuseColor.rgb=mix(nearSea,vec3(.045,.25,.49),smoothstep(120.,405.,dist))+
   vec3(.017*swell+.019*wave+(sun+.14)*smoothstep(.79,1.,wave)*1.25)*(1.-smoothstep(45.,160.,dist));
   ${t===3?"diffuseColor.rgb*=vec3(.15,.095,.26);diffuseColor.rgb+=vec3(.045,.014,.090)*pow(max(0.,wave),2.);":t===2?"diffuseColor.rgb=diffuseColor.rgb*vec3(.64,.55,.47)+vec3(.056,.02,.02);":t===1?"diffuseColor.rgb*=vec3(.84,.86,.82);":""}
   // The outer water samples exactly the same ray as the sky sphere.
   vec3 ray=normalize(coast-cameraPosition);
   vec2 uvSky=vec2(fract(atan(ray.z,-ray.x)*.15915494+1.),.5+asin(ray.y)*.31830989);
   vec2 ripples=vec2(.0035*wave,.012*swell+.009*wave);
   vec3 reflection=texture2D(horizonMap,vec2(uvSky.x,1.-uvSky.y)+ripples,1.).rgb;
   float grazing=pow(1.-abs(ray.y),4.);
   vec3 lit=mix(diffuseColor.rgb,reflection,.09+.54*grazing);
   float chop=sin(3.1*p.x+2.25*p.y+2.9*t+wave)*cos(6.1*p.y-2.4*t);
   lit+=vec3(.69,.88,1.)*smoothstep(.84,1.,chop)*(.12+.64*sun)*(1.-smoothstep(26.,105.,dist));
   float foam=smoothstep(.78,1.,wave)*(.11+.78*sun);
   lit+=foam*vec3(.92,.97,1.)*(1.-smoothstep(40.,115.,dist));
   float merge=smoothstep(38.,178.,dist);
   diffuseColor.rgb=skyGrade(mix(lit,texture2D(horizonMap,uvSky+ripples*.31*(1.-merge)).rgb,merge));
   `)};let r=Xt(i,new pe(1760,1760,236,236),n,155,-4.65,0);return r.rotation.x=-Math.PI/2,s}function np(i,t,e,n,s){var d;let r=[],o=(d=i.userData).gust??(d.gust={value:0}),a=new Map,l=[];function c(p,f,g,x,m=16777215){a.has(p)||a.set(p,[]),a.get(p).push([f,g,g*x,m])}let u=ii(n);for(let p=0;p<zt;p+=4){let f=Math.sin(p*71.31),g=Math.cos(p*4.34),x=Ln(p,n,s);if(Hn(s,p)||x<.42)continue;let m=Oi(p,n),h=(_,M=0)=>e(p,u*_,M);if(n===0){if(p%24===0){let _=10.6+f*2;l.push([p,u*9.85,_*.81,3.8,"palm"]),r.push([h(9.85,-.25),_,p*.87,new It(15333340).multiplyScalar(.95+.14*g)])}g>-.63&&c(f>0?"flowers":"bush",h(9.2+.67*g,-.25),1.67+.74*f,1.91),p%8===0&&c("bush",h(14,x-.58),2.57+f,1.93)}else n===1?(g>.15&&m>.72&&c("fir",h(10.3+.92*f,-.29),10+5*f,.58),p%8===0&&m>.64&&c("fir",h(14.4,x-.84),12+g*6,.64,g>.44?16757051:14544363),f>-.21&&m>.34&&c("fir",h(20,x-.3),14+6*f,.61)):n===2?(p%36===0&&m>.3&&c("juniper",h(10.86,-.13),7+f*2,1.24),g>-.83&&c("yucca",h(9.31+.71*g,-.15),1.7+.52*f,1.61),p%12===4&&c("yucca",h(14,x-.18),2+f,1.5)):p%40===28&&c("plane",h(10,.01),10.4+f*2,1.05,p%40===8?8621718:13343069)}if(n===0&&s?.biome==null)for(let p of As){let f=e(p,34,-7);for(let g=0;g<38;g++){let x=.52+.31*Math.cos(g*7.91),m=-7+(f.y+16.6)*Math.sqrt(1-x*x);c("bush",mt(f.x+17*x*Math.cos(g*2.4),m-.85,f.z+15*x*Math.sin(g*2.4)),2.5+.7*Math.sin(g),2)}}if(n===1){let p=Array.from({length:zt/3|0},(f,g)=>e(g*3));for(let f=0;f<zt;f+=4)for(let g of[0,1]){let x=Math.sin(f*33.256+g*1.82),m=e(f+g*2,26.5+4*g+1.6*x);if(p.some(_=>(m.x-_.x)**2+(m.z-_.z)**2<121))continue;m.y=g?-5.1:Math.max(-4.9,m.y-4.8);let h=(g?11:17)+4.8*x+3.2*Math.cos(f*.191);c("fir",m,h,.59,x>.77?11969113:g?7902597:10072233)}}for(let[p,f]of a){let g=t[p],x=new te({map:g,alphaTest:.42,side:ie,alphaToCoverage:!0}),m=new nn(new pe(1,1,3,3),x,f.length),h=new Ue;f.forEach(([_,M,y,v],b)=>{h.position.copy(_),h.position.y+=M/2,h.scale.set(b%2?-y:y,M,1),h.rotation.y=b*.57,h.updateMatrix(),m.setMatrixAt(b,h.matrix);let w=.77+.21*(.5+.5*Math.sin(b*47.1));m.setColorAt(b,new It(v).multiplyScalar(w))}),m.material.onBeforeCompile=_=>{sl(_,i),_.vertexShader=_.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},m.castShadow=!0,m.frustumCulled=!1,i.add(m)}return il(i,r,n,o,!0),Kd(i,t,e,n,l,s),l}function ip(i,t,e){let n=e(16644583),s=e(598851),r=e(16738099),o=e(6648701);for(let[a,l,c]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let u=t(a,l);u.y=-4.5;let d=(f,g,x)=>u.clone().add(mt(f,g,x).multiplyScalar(c)),p=new Qn(1,16,6);p.scale(4.9*c,.86*c,1.4*c),Xt(i,p,n,u.x,u.y,u.z),Jt(i,o,u,d(0,13,0),.068),Jt(i,s,d(-3.8,.67,0),d(3.8,.67,0),.13),q(i,n,...d(-1,1.03,0).toArray(),c*2.85,.55*c,1.5*c);for(let f of[-1,1]){let g=new ce().setFromPoints([d(f*.2,1.6,0),d(f*4.2,1.35,.6),d(f*.2,f>0?10:12.7,0)]);g.computeVertexNormals(),Xt(i,g,f===1?r:n)}}}function sp(i,t,e,n,s){let r=t(2305853),o=t(10786944),a=t(16381413);for(let l=0;l<32;l++){let c=l*Math.PI/16,u=Math.cos(c),d=Math.sin(c),p=mt(e+u*2.78,n+17.6,s+d*2.78);if(Jt(i,r,p,p.clone().add(mt(0,1.02,0)),.042,4),l%4===0){let g=mt(e+u*1.98,n+17.57,s+d*1.98);Jt(i,r,g,g.clone().add(mt(0,2.78,0)),.102,6)}let f=new ho(1.1+Math.sin(l*49)*.5,1);f.scale(1.53,1.49,1.2),f.rotateZ(l*51.6),Xt(i,f,t([8091500,4672588,7761249,5987929][l%4]),e+u*14.15,-3+.87*Math.sin(l*71),s+d*11.79)}for(let l of[18.15,18.61])Xt(i,new Le(2.78,.043,4,32),r,e,n+l,s).rotation.x=Math.PI/2;for(let l of[0,3.4,6.8,10.2,13.6,16.98]){let c=3.66-l*.103;if(Jt(i,l===0?o:a,mt(e,n+l,s),mt(e,n+l+.102,s),c,28),!(l>15))for(let u of[0,1,2,3]){let d=u*Math.PI/2+.6,p=q(i,r,e+Math.sin(d)*(c-.2),n+l+1.55,s+Math.cos(d)*(c-.2),.76,1.29,.227);p.rotation.y=d}}Jt(i,a,mt(e,n+22,s),mt(e,n+24.2,s),.071,6)}var Cs,Lo;function rp(i,t){Ir(i,t);let e=new Ki(Mn[i].points.map(d=>mt(...d)),!0);e.arcLengthDivisions=e.points.length*512;let n=zt/e.getLength(),s=d=>e.getPointAt((d%zt+zt)%zt/zt).multiplyScalar(n);Cs=Array.from({length:zt*2},(d,p)=>{let f=p*.5,g=s(f+.3).sub(s(f-.3)).normalize(),x=mt(-g.z,0,g.x).normalize();return{pos:s(f),t:g,right:x,up:x.clone().cross(g),q:new pn().setFromRotationMatrix(new re().makeBasis(x,x.clone().cross(g),g.clone().negate()))}});let r=Cs.map(d=>d.pos.x),o=Cs.map(d=>d.pos.z),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),u=Math.max(...o);Lo={x:(a+l)/2,z:(c+u)/2,scale:Math.min(250/(l-a),174/(u-c))}}rp(0,2);function Kh(i){return[150+(i.x-Lo.x)*Lo.scale,110+(i.z-Lo.z)*Lo.scale]}function mn(i){return Cs[(Math.floor(i*2)%Cs.length+Cs.length)%Cs.length]}function we(i,t=0,e=0){let n=mn(i);return n.pos.clone().lerp(mn(i+.5).pos,i*2-Math.floor(i*2)).addScaledVector(n.right,t).addScaledVector(n.up,e)}function op(i){return mn(i).t.y}function wn(i){let t=mn(i-4).t,e=mn(i+4).t;return(t.x*e.z-t.z*e.x)/8}function Wv(i,t,e,n,s,r,o){let a=new $t;i.add(a);let l=new Map,c=C=>(l.has(C)||l.set(C,new Je({color:C,side:ie})),l.get(C)),u=c(16776433),d=c(15743528),p=c(1254977),f=c(16760345),g=[Qc(14735304,t.track),Qc(13316129,t.track)],x=Qc(12567237,t.track,!0),m=new te({color:n===3?16764554:16729636,side:ie}),h=tp(t.track,e,n,s);t.aggregate=h.userData.aggregate=sd(n);let _=[],M=[],y=new Map;function v(C,F,R,L,D,B=0,N=B){y.has(C)||y.set(C,[]);let Z=y.get(C),W=we(F,L,B),st=we(F,D,N),dt=we(R,L,B),Et=we(R,D,N);for(let Lt of[W,st,dt,st,Et,dt])Z.push(Lt.x,Lt.y,Lt.z)}for(let C=0;C<zt;C+=2){v(h,C,C+2,-7,7),_.push(-7,C,7,C,-7,C+2,7,C,7,C+2,-7,C+2);let F=D=>3.5*Math.tanh(23*(wn(D-12)+wn(D)+wn(D+12))),R=F(C),L=F(C+2);M.push(R,R,L,R,L,L);for(let D of[-1,1]){let B=C+2,N=D===ii(n);if(D*(wn(C-8)+wn(C)+wn(C+8))>.012){let Z=g[C%4?1:0];v(Z,C,B,D*6.22,D*6.78,.012,.103),v(Z,C,B,D*6.78,D*7,.103,.018)}if(C%4===0&&Math.abs(wn(C))>.011&&v(u,C,C+.46,D*5.72,D*6.01,.012),v(c(4539459),C,B,D*7,D*7.36,0,-.02),C%24===0){v(p,C,C+1,D*7.04,D*7.32,.006);for(let Z=0;Z<10;Z++)v(x,C+Z*.1,C+Z*.1+.029,D*7.045,D*7.31,.012)}if((!N||nl(C,n,o)<.93)&&(v(c(10788233),C,B,D*8.12,D*8.12,-.06,-.85),v(c(6578006),C,B,D*8.12,D*7.7,-.85,-1.3),v(c(9012343),C,B,D*7.7,D*7.7,-1.3,-1.82),C%20===0)){let Z=we(C,D*6.3,-1.28);Jt(a,c(8617844),mt(Z.x,-5,Z.z),Z,1.08,8,1.43),q(a,c(9012343),...Z.toArray(),3.28,1.42,2.9)}if(!N&&(n===3||n===2)&&(v(c(9539206),C,B,D*7.31,D*7.52,0,.62),v(c(10722964),C,B,D*7.52,D*7.52,.62,.79),v(x,C,B,D*7.52,D*7.9,.79,.8)),n!==3||N){for(let[Z,W,st,dt]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])v(x,C,B,D*Z,D*st,W,dt);C%4===0&&q(a,c(5395286),...we(C,D*7.62,.34).toArray(),.16,.91,.16)}C%8===0&&v(m,C,C+.21,D*7.38,D*7.38,.605,.68)}}for(let C=-10;C<10;C++)for(let F=0;F<3;F++)v((C+F)%2?u:p,3+F*.6,3+(F+1)*.6,C*.6,(C+1)*.6,.033);for(let[C,F]of Vi){v(f,C-5,C+1,F-1.8,F+1.8,.05);for(let R=0;R<3;R++)for(let L of[-1,1]){let D=we(C-4+R*1.64,F+L*1.51,.091),B=we(C-3+R*1.64,F,.091);Jt(a,u,D,B,.159,5)}}for(let[C,F]of y){let R=new ce;if(R.setAttribute("position",new jt(F,3)),R.computeVertexNormals(),C===h){let L=R.attributes.normal;for(let D=0;D<L.count;D++){let B=mn(_[2*D+1]).up;L.setXYZ(D,B.x,B.y,B.z)}R.setAttribute("apex",new jt(M,1)),R.setAttribute("uv",new jt(_,2)),Xt(i,R,C).receiveShadow=!0}else Xt(a,R,C)}let b=ep(i,n,s);h.userData.clock=b,qd(i,t,we,n,o);let w=np(i,t,we,n,o);s.userData.along=t.roadside=td(n,t,w,zt),t.canopy=h.userData.canopy=Rd(n,w,we,r),Zd(i,a,n,we,c,t,o),o.scene==="bay"&&ip(a,we,c);for(let C of o.scene==="bay"?As:[]){let F=we(C,34,-7),R=new Qn(1,36,16);R.scale(17,F.y+16.6,15);let L=Xt(i,R,new Je({map:t.granite}),F.x,-7,F.z);L.receiveShadow=!0;let D=R.attributes.uv;for(let W=0;W<D.count;W++)D.setXY(W,D.getX(W)*6,D.getY(W)*3);let B=F.y+8.6,N=F.x,Z=F.z;sp(a,c,N,B,Z);for(let W=0;W<5;W++)Jt(a,u,mt(N,B+W*3.4,Z),mt(N,B+(W+1)*3.4,Z),3.6-W*.35,20,3.25-W*.35);for(let[W,st,dt,Et,Lt]of[[17,2.96,p,.67,2.96],[17.65,1.97,f,2.54,1.97],[20.2,2.8,d,2.29,0]])Jt(a,dt,mt(N,B+W,Z),mt(N,B+W+Et,Z),st,20,Lt)}for(let C=0;C<zt;C+=20){let F=wn(C);if(Math.abs(F)<.008)continue;let R=Math.sign(F),L=we(C,-R*8.24,1.42),D=new $t;D.position.copy(L),D.quaternion.copy(mn(C).q),q(D,n===2?f:u,0,0,0,1.53,1.03,.11);for(let B of[-.32,.32])for(let N of[-1,1])q(D,p,B,N*.201,.072,.65,.23,.032).rotation.z=-R*N*.76;q(D,p,0,-.94,0,.15,1,.16),D.updateMatrix();for(let B of[...D.children])B.applyMatrix4(D.matrix),a.add(B)}xd(a,i,zt,we,wn,c);let E=document.createElement("canvas");E.width=1024,E.height=128;let S=E.getContext("2d");S.fillStyle="#102140",S.fillRect(0,0,1024,128),S.fillStyle="#fff",S.textAlign="center",S.font="italic 900 94px Arial",S.fillText("COASTLINE",432,98),S.fillStyle="#ffcd34",S.fillText("GP",795,98);for(let C of[0,896])for(let F=0;F<4;F++)for(let R=0;R<4;R++)(F+R)%2&&S.fillRect(C+F*32,R*32,32,32);let T=new Ve(E);T.colorSpace=ye;let I=new $t;i.add(I),I.position.copy(we(9)),I.quaternion.copy(mn(9).q);for(let C of[-1,1])q(I,p,C*7,3.1,0,.6,6.2,.69),q(I,f,C*7,2.4,0,.72,3.8,.74);return q(I,p,0,6,0,15.1,1.96,.63),Xt(I,new pe(15,1.87),new te({map:T}),0,6,.33),Se(a),a.traverse(C=>{C.isMesh&&!C.isInstancedMesh&&(C.castShadow=!0,C.receiveShadow=!0),C.material?.isMeshBasicMaterial&&!C.material.map&&C.layers.enable(2)}),I.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),{machines:a.userData.machines??[],water:b,road:h,shadows:h.userData.shadows,beams:h.userData.beams,tints:h.userData.tints}}function Xv(i,t,e,n){let s=e.quaternion.clone().invert(),r=u=>u.clone().sub(e.position).applyQuaternion(s),o=r(i),a=r(t.clone().add(mt(0,.71,0))),l=new Bn(mt(-1.19,-.08,-2.57),mt(1.19,[4,7,10].includes(n)?1.96:1.53,2.57));if(l.containsPoint(o))return!0;let c=new ps(o,a.clone().sub(o).normalize()).intersectBox(l,mt());return!!c&&c.distanceToSquared(o)<a.distanceToSquared(o)}async function jh(i,t=0,e=2,n=null,s=Dr(null)){let r=Mn[t],o=r.biome??t,a=await jd(o,r),l=n?.renderer??new $c({canvas:i,antialias:!0,alpha:!1}),c=new Di,u=new We(54,1,.12,850);n?.dispose(),rp(t,e);let d=Qd(c,a,o);c.fog=new no([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let p=new Li([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(p.position.set(o===0?-168:495,o===2?211:301,-176),p.target.position.set(180,0,-4),c.add(p,p.target,new gs(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let xt=new Li(16775662,2.75);xt.position.set(-4,8,-4),c.add(xt)}let f=Math.min(l.capabilities.maxTextureSize,innerWidth<750?2048:3072);l.shadowMap.enabled=!0,l.shadowMap.type=bo,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,p.castShadow=!0,p.shadow.mapSize.set(f,f),Object.assign(p.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.061,p.shadow.bias=-22e-5,p.shadow.radius=1.5;let g=p.position.clone().sub(p.target.position),{machines:x,road:m,water:h,beams:_,tints:M,shadows:y}=Wv(c,a,l,o,d.material.map,g,r),v=vd(l,c,m,we);for(let xt of c.children)xt.isLight&&xt.layers.enable(2);c.add(u);let b=Ed(u),w=Cd(l),E=Md(c,p,d,o,m),S=bd(c,o),T=md(c,we),I=ud(c,we,mn,r),C=fd(c,we(-29,4.64,.012),mn(-29).q),F=g.clone(),R=-1,L,D=[],B=0;function N(xt){T.reset();for(let Mt of D)c.remove(Mt.root),Mt.root.traverse(Wt=>{Wt.isSprite&&Wt.material.dispose(),Wt.isMesh&&(Wt.geometry.dispose(),Wt.material.map&&!Wt.material.transparent&&Wt.material.map.dispose(),Wt.material.dispose())});L=xt.map(()=>({x:0,roll:0,valid:!1})),D=xt.map(Mt=>{let Wt=Xd(Mt.car,Mt.color,d.material.map,Mt.kit);return Wt.root.traverse(me=>{me.isMesh&&!me.material.transparent&&me.layers.enable(2)}),c.add(Wt.root),Wt})}let Z=0,W=0,st=1,dt=0,Et=c.getObjectByName("Understorey"),Lt=c.getObjectByName("Grass"),qt=c.getObjectByName("Wildflowers"),H;function ot(){H=s.quality,Et&&(Et.visible=H!=="Economy"&&st>.81),Lt&&(Lt.visible=H!=="Economy"&&st>.81),qt&&(qt.visible=H!=="Economy");let xt=H==="Economy"?1024:H==="Balanced"?Math.min(f,2048):f;p.shadow.mapSize.x!==xt&&(p.shadow.map?.dispose(),p.shadow.map=null,p.shadow.mapSize.set(xt,xt),l.shadowMap.needsUpdate=!0);let Mt={High:2,Auto:1.7,Economy:1,Balanced:1.35}[H],Wt=H==="High"?2304:H==="Economy"?1050:1800;l.setPixelRatio(Math.min(devicePixelRatio,Mt,Wt/innerWidth,Wt*.74/innerHeight)*(H==="Auto"?st:H==="Balanced"?.91:H==="Economy"?.79:1)),l.setSize(innerWidth,innerHeight,!1)}ot();function At(xt,Mt,Wt,me=0,O=null){if(O){if(s.motion){Z=O.time;for(let pt of x)pt(Z)}W=O.time%.9}if(!Mt&&me>0&&T.update(xt,D,s.weather),H!==s.quality&&(st=1,dt=0,ot()),!Mt&&s.motion&&me>0){Z+=me;for(let pt of x)pt(Z)}c.userData.gust.value=Z;let z=qh(r,xt[O?.focus??0].d),at=s.time==="Day to night"&&!s.front?Math.max(0,Math.min(1,xt[0].d/(2*zt))):s.front?.sun||0,rt=Math.max(.87*z,E(s,Z,at));c.userData.lamps.value=rt,I(!Mt&&!!xt[0].pit),C(xt[0],Mt);let St=H==="Economy"?12:48,tt=ed(s,at,o),ct=Math.round(tt*St)/St;ct!==R&&(R=ct,nd(g,F,ct),p.position.copy(p.target.position).add(g),l.shadowMap.needsUpdate=!0);let wt=d.material.map.userData.atmosphere;wt.solarDir.value.copy(g).normalize();let bt=(1-.92*wt.wet.value)*(1-wt.veil.value)*(1-Dn.smoothstep(tt,.51,.92));wt.solarRGB.value.copy(p.color).multiplyScalar(bt),W=(W+me)%.9,Mt?(dt=0,st!==1&&(st=1,ot())):H==="Auto"&&me>0&&(dt=Math.max(0,dt+(me>.043?1:-2)),dt>22&&st>.7&&(dt=0,st-=.16,ot()));let P=innerWidth,A=innerHeight,G=Wt&&P/A<1.38,$=Wt&&!G?P/2:P,et=G?A/2:A,K=$/et;xt.forEach((pt,it)=>{let vt=D[it];vt.root.position.copy(we(pt.d,pt.x,.035)),vt.root.quaternion.copy(mn(pt.d).q),pd(vt,pt),vt.root.rotateY(Mt?B:-pt.gear.yaw+(s.motion?pt.suspension.yaw:0)-pt.dx*.019+pt.slip*wn(pt.d)*1.1),vt.locate(pt,mn(pt.d),zt,qh(r,pt.d)),vt.finish(pt,s.weather),vt.glow(pt.brake,pt.boost,pt.turn,W,rt);let Ct=pt.suspension,nt=Mt?0:s.motion?1:.32;vt.body.rotation.z=Ct.roll*nt,vt.body.rotation.x=Ct.pitch*nt,vt.body.position.y=Ct.heave*nt,vt.red.color.set(pt.brake?16752242:16715809);for(let ft of vt.wheels){let Ot=(ft.position.z>0?2:0)+(ft.position.x>0?1:0),Nt=Ct.road[Ot],ut=Ot%2?1:-1,Ut=Ct.stroke[Ot]-Nt;ft.rotation.z=ut*(.017+.29*Ut+.055*pt.gear.panels[ut<0?2:3])*nt;let V=Math.min(1,Math.max(0,(pt.tyres.rotor-195)/320));ft.userData.rotor.emissive.setRGB(V*1.25,.105*V*V,.007*V),ft.position.y=ft.userData.radius+Nt,ft.userData.brake.position.y=ft.position.y,ft.rotation.order="YXZ",ft.rotation.y=ft.position.z<0?-pt.turn*.24+pt.gear.yaw*.61:0,ft.rotation.x=(-pt.d+(Ot>1?pt.gear.rearSlipDistance:0))/ft.userData.radius}}),l.setScissorTest(!0);for(let pt=0;pt<(Wt?2:1);pt++){let it=O?.focus??pt,vt=pt*$*(G?0:1),Ct=G&&it===0?et:0;l.setViewport(vt,Ct,$,et),l.setScissor(vt,Ct,$,et),u.aspect=K,u.clearViewOffset();let nt=xt[it],ft=D[it].root.position;if(O){u.fov=K<1?68:47;let ut=O.range*Math.max(1,Math.min(2.25,.935/K)),Ut=Math.max(-6.71-nt.x,Math.min(6.71-nt.x,ut*Math.sin(O.yaw))),V=ut*Math.cos(O.yaw),gt=Math.max(0,Math.min(ut,5.6)-Math.hypot(Ut,V)),Tt=Math.min(5.45,O.y+gt);u.position.copy(ft).add(mt(Ut,Tt,V).applyQuaternion(mn(nt.d).q)),u.lookAt(ft.clone().add(mt(0,.74,0)))}else if(Mt){let ut=(P<=740||P<A)&&A>525,Ut=ut?Math.max(1.53,1.26/K):Math.max(1.02,2.07/K),V=Math.min(1.32,Ut);u.fov=2*Dn.radToDeg(Math.atan(Math.tan(Math.PI/10)*Ut/V)),u.position.copy(ft).add(mt(4.32,nt.car===4?1.72:1.42,-5.43).applyAxisAngle(mt(0,1,0),Math.atan2(-mn(nt.d).t.x,-mn(nt.d).t.z)).multiplyScalar(V*(nt.car===4?1.09:1))),u.lookAt(ft.clone().add(mt(0,nt.car===4?.94:nt.car===5?.6:.72,0))),u.setViewOffset($,et,ut?$*.018:-$*.165,ut?et*(A<660?.242:A>960?.18:.199):0,$,et)}else if(nt.pit?.phase==="service"){let ut=K>1;u.fov=ut?48:56;let Ut=s.motion?.6*(1-nt.pit.remaining/5):.3;u.position.copy(ft).add(mt(-5.8,2.4,3.95).applyAxisAngle(mt(0,1,0),Ut).multiplyScalar(ut?1.08:Math.max(1.35,.94/K)).applyQuaternion(D[it].root.quaternion)),u.lookAt(ft.clone().add(mt(0,ut?1.13:1.5,0))),L[it].valid=!1}else Ad(u,nt,s,we,wn,L[it],me);let Ot=!O&&!Mt&&nt.pit?.phase!=="service"&&s.camera==="Cockpit";b(nt,Ot,s,Z),xt.forEach((ut,Ut)=>{let V=nt.d-ut.d;D[Ut].root.visible=it===Ut?!Ot:O?!Xv(u.position,ft,D[Ut].root,ut.car):V<-3||V>11||Math.abs(ut.x-nt.x)>2.05}),Id(xt,D,y,g,we,Mt),d.position.copy(u.position),h.value=Z,rt&&_.forEach((ut,Ut)=>{let V=xt[Ut];!V||!D[Ut].root.visible&&Ut!==it||Mt?ut.set(0,0,0,0):(ut.set(V.x,V.d,rt,V.brake?1.7:.36),M[Ut].copy(D[Ut].lightColor))}),u.updateProjectionMatrix();let Nt=s.motion?Z:0;if(!rt)for(let ut of _)ut.z=0;if(S(xt,D,s,Mt,Nt,rt===1,nt),Ot){let ut=K>1.32&&!Wt&&s.quality==="High";ut&&(D.forEach((Ut,V)=>Ut.root.visible=it!==V&&xt[V].d<nt.d),m.userData.mirror.mirrorGain.value=0),b.mirror.render(l,c,nt,we,ut),ut&&xt.forEach((Ut,V)=>{let gt=nt.d-Ut.d;D[V].root.visible=it!==V&&(gt<-3||gt>11||Math.abs(Ut.x-nt.x)>2.05)})}v.render(u,nt,s,Wt,Mt,rt>.72,st,!!O),l.render(c,u),!O&&!Mt&&!Ot&&w.draw(vt,Ct,$,et,nt,s)}}return{renderer:l,dispose(){b.mirror.dispose(),v.dispose(),w.dispose(),N([]),c.traverse(xt=>{xt.geometry?.dispose(),xt.material?.map?.dispose(),xt.material?.dispose(),xt.isInstancedMesh&&xt.dispose()}),p.shadow.dispose(),c.environment.dispose(),Object.values(a).forEach(xt=>xt.dispose()),l.renderLists.dispose()},reset:N,clearRubber:()=>T.reset(),draw:At,inspect(xt){ld(l,D[0],xt,innerWidth/innerHeight)},resize:ot,turn(xt){B=xt}}}var J=i=>document.getElementById(i),qv=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon","Berry","Solar yellow","Lavender"],ap="shire.gp.cup.1",cp,rl;try{cp=localStorage.getItem(ap),rl=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var Fe=$u(cp);!Fe.times["0-2"]&&rl>0&&Number.isFinite(rl)&&(Fe.times["0-2"]=rl);var Ze=Fe.drivers,mi=0,Ne=-1,si=!1,ol=!0,Be=()=>Er(Ne),Me=()=>Be()||ci[Ne],Wn=null,lp=()=>Wn?.road||rs[gn.weather],Mr=()=>Me()?.laps||2,ru=()=>Be()?"endurance-"+(-2-Ne):El(mi,Mr(),gn.weather,Ne),al=!1;function ou(){if(!fe)try{localStorage.setItem(ap,JSON.stringify(Fe)),ol=!0}catch{ol=!1}}function hp(){let{car:i,kit:t}=Ze[Qe];J("kitName").textContent=qe[i].name,J("fittings").replaceChildren(),Zo(i).forEach(([e,...n],s)=>{let r=document.createElement("label");r.textContent=e;let o=document.createElement("select");o.id="part"+s,n.forEach((a,l)=>{let c=Rr(s,l),u=c>Fe.completed,d=new Option(a+(u?" \xB7 Level "+c:""),String(l));d.disabled=u,o.add(d)}),o.value=String(t[s]),o.onchange=()=>{let a=Number(o.value);Rr(s,a)>Fe.completed||(t[s]=a,ou(),gi=[.8,0,Math.PI,0,0,.8,i===2?.68:.22][s],Ie.turn(gi),up())},r.append(o),J("fittings").append(r)})}function up(){let{car:i,color:t,kit:e}=Ze[Qe];Bt=[Ps(i,t,0)],Object.assign(Bt[0],{kit:e,x:0,d:-21}),Ie.reset(Bt),Ie.draw(Bt,!0,!1)}function au(){J("designs").hidden=fe||si,J("historyGP").hidden=fe||si,J("normal").hidden=si,J("custom").hidden=!si,J("modes").hidden=si||fe,J("toolbar").hidden=fe||si,J("record").hidden=si,si&&hp()}J("factory").onclick=()=>{let i=Ze[Qe];Object.assign(i,Al(i.car)),gi=0,Ie.turn(gi),hp(),vi()};J("fit").onclick=()=>{si=!0,au()};J("doneKit").onclick=()=>{si=!1,au(),gi=0,Ie.turn(0),vi()};async function Oo(i,t=-1){if(ae==="loading"||t>Fe.completed||fe)return;J("box").close(),ae="loading",J("race").hidden=!0,J("garage").hidden=!0,J("load").hidden=!1,J("loadingName").textContent="Loading "+Mn[i].name+"\u2026",Sr(),Wn=null;let e=Er(t)?.laps||ci[t]?.laps||2;try{i!==mi?Ie=await jh(J("road"),i,e,Ie,gn):Ir(i,e),Ne=t,mi=i,Me()&&(xe=!1),si=!1,Qe=0,gi=0,Ie.turn(0),au(),ae="garage",J("load").hidden=!0,J("garage").hidden=!1,vi()}catch(n){console.error(n),J("load").hidden=!0,ae="garage",xn("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>Oo(i,t)],["Reload",()=>location.reload()]])}}function fp(){let i=Fe.endurance;xn("Endurance \xB7 "+i.reduce((e,n)=>e+n,0)+"/40",(Wo(i)?"<b>Endurance champion!</b> ":"")+"Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",[["Back to Cup",()=>cu(!0)],["Garage",()=>{}]]);let t=document.createElement("div");t.className="courses events",Ho.forEach((e,n)=>{let s=Mn[e.track],r=document.createElement("button");r.id="stint"+n,r.innerHTML='<img alt="" src="art/gp-card-'+s.scene+'.webp?v=11"><div><b>'+e.title+"</b><small>"+s.name+" \xB7 "+e.laps+" laps</small><small>"+e.weather+" \u2192 "+e.front+" \u2192 "+e.weather+"</small><em>"+e.goal+"</em></div><strong>"+i[n]+" pts</strong>",r.onclick=()=>Oo(e.track,e.id),t.append(r)}),J("info").append(t)}function cu(i){xn(i?"Coastline Cup":"Quick race",i?"Win parts in 32 levels or choose Endurance below for four longer races with pit stops.":"Pick a circuit for two laps. All tracks support split screen.",[...i?[["Endurance",fp]]:[],["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(i?ci:Mn).forEach((e,n)=>{let s=i?e.track:n,r=Mn[s],o=i&&n>Fe.completed,a=i&&n<Fe.completed,l=document.createElement("button");l.id="route"+n,l.disabled=o,l.setAttribute("aria-pressed",i?Ne===n:Ne<0&&mi===s);let c=Fe.times[El(s,2,Te.weather,-1)],u=c?" \xB7 "+Xn(c):"";l.innerHTML='<img alt="" src="art/gp-card-'+r.scene+'.webp?v=11"><div><b>'+(i?n+1+". "+e.title:r.name)+"</b><small>"+(i?r.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):r.tag+" \xB7 "+(r.length*2/1e3).toFixed(1)+" km"+u)+"</small>"+(i?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",l.onclick=()=>Oo(s,i?n:-1),t.append(l)}),J("info").append(t),i){t.classList.add("events");let e=t.querySelector("#route"+Math.min(Fe.completed,ci.length-1));e.classList.add("current"),Ne<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}J("routes").onclick=()=>cu(!1);J("cup").onclick=()=>cu(!0);var Qe=0,xe=!1,Bt=[],Ie,ae="garage",an=0,br,ko,zi=0,fe=window.parent!==window&&new URLSearchParams(location.search).has("student"),dp="shire.gp.options.1",pp=matchMedia("(prefers-reduced-motion: reduce)").matches,mp;try{mp=localStorage.getItem(dp)}catch{}var Te=Dr(mp,pp),xi=n0(),gn=Object.create(Te,{weather:{get:()=>ll?.weather||Wn?.weather||(Me()?Me().weather||"Clear":Te.weather)},front:{get:()=>Wn},time:{get:()=>ll?.time||Wn?.time||(Me()?Me().time||"Circuit":Te.time)}}),Yv={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function gp(){J("roadHint").textContent=(Be()?"Endurance weather changes during the race. ":Me()?"Cup conditions are fixed. ":"")+Yv[J("weather").value]}J("weather").onchange=gp;var xp=Te.volume||35;function fl(){try{localStorage.setItem(dp,JSON.stringify(Te))}catch{}J("views").classList.toggle("cockpit",Te.camera==="Cockpit"),J("camera").querySelector("span").textContent=Te.camera,J("camera").setAttribute("aria-label","Switch camera, currently "+Te.camera)}function vp(){ae==="race"&&(Te.camera=Pr[(Pr.indexOf(Te.camera)+1)%Pr.length],fl())}function yp(i){J("lens").value=i.camera;for(let t of["quality","weather","time","volume"])J(t).value=i[t];J("skill").value=i.skill,J("skill").parentElement.hidden=!!Me()||xe||fe;for(let t of["weather","time"])J(t).disabled=!!Me(),Me()&&(J(t).value=gn[t]);gp(),J("motion").checked=i.motion,J("volume").oninput()}function _p(){!Ie||ae==="loading"||(yp(Te),J("options").showModal())}J("camera").onclick=vp;J("settings").onclick=_p;J("volume").oninput=()=>{J("soundLevel").value=+J("volume").value?J("volume").value+"%":"Muted"};J("defaults").onclick=()=>yp(Dr(null,pp));J("options").querySelector("form").onsubmit=()=>{ae==="paused"&&gn.weather!==J("weather").value&&(al=!0),Te.camera=J("lens").value,!Me()&&!xe&&!fe&&(Te.skill=J("skill").value);for(let i of["quality","weather","time"])J(i).disabled||(Te[i]=J(i).value);Te.motion=J("motion").checked,Te.volume=+J("volume").value,Te.volume&&(xp=Te.volume),fl(),ae==="garage"?vi():Ie.draw(Bt,!1,xe)};J("options").onclose=()=>{ae==="paused"&&Ep()};fl();var Zv="https://acornandshine.com",tu,Rs,ki,dl=0,lu,Mp,Fo=new Set,cl=new Map,bp=["left","right","brake","gas","drift"],eu=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space"],["KeyA","KeyD","KeyS","KeyW","KeyF"]],Xn=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+String(Math.floor(i*100)%100).padStart(2,"0");fe&&Ze.forEach((i,t)=>{i.car=t,i.color=t,i.kit.fill(0)});function Sr(){Fo.clear(),cl.clear(),document.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}function xn(i,t,e){Sr();let n=J("box");n.querySelector("h2").textContent=i,J("info").innerHTML=t,J("actions").replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,J("actions").children.length||(o.className="go"),o.onclick=()=>{n.close(),r()},J("actions").append(o)}n.open||n.showModal()}J("box").oncancel=i=>{i.preventDefault(),ae==="paused"?uu():ae==="garage"&&J("box").close()};J("help").onclick=()=>xn("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup \u2192 Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Select Interior for the seats, pedals and controls. After a local finish, select Replay &amp; photo to save a race or export a photo or video. Reopen saved races in My races. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Slow before deep puddles to avoid aquaplaning. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function vi(){zi=Fe.times[ru()]||0,J("where").textContent=Mn[mi].name.toUpperCase()+"  /  "+Mr()+(Mr()===1?" LAP":" LAPS")+"  /  "+gn.weather.toUpperCase(),J("cup").textContent="Cup "+Fe.completed+"/"+ci.length,J("cup").setAttribute("aria-pressed",!!Me()),J("routes").setAttribute("aria-pressed",!Me()),J("road").setAttribute("aria-label","3D race on "+Mn[mi].name);let{car:i,color:t}=Ze[Qe],e=qe[i];J("driver").textContent=xe?"PLAYER "+(Qe+1)+"  /  CHOOSE YOUR CAR":"CAR "+(i+1)+" / "+(fe?3:qe.length),J("name").textContent=e.name,J("type").textContent=e.type,J("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport","Touring","All-road","Race"][i]]].map(([n,s,r])=>'<div class="stat">'+n+'<i style="--n:'+100*Math.min(1,s)+'%"></i><span>'+r+"</span></div>").join(""),J("paint").replaceChildren(),li.forEach((n,s)=>{if(fe&&s>=6)return;let r=document.createElement("button");r.style.backgroundColor=n,r.setAttribute("aria-label",qv[s]),r.setAttribute("aria-pressed",t===s),r.onclick=()=>{Ze[Qe].color=s,vi(),J("paint").children[s].focus({preventScroll:!0})},J("paint").append(r)}),J("solo").setAttribute("aria-pressed",!xe),J("split").setAttribute("aria-pressed",xe),J("go").textContent=fe?"Find a racer":xe&&!Qe?"Choose Player 2\u2019s car":xe?"Start split-screen race":Me()?Be()?"Start endurance":"Start level "+(Ne+1):"Start race",J("record").textContent=xe?Qe?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":zi?"Personal best  \xB7  "+Xn(zi):(qn/1e3).toFixed(1)+" km \xB7 3 computer rivals",Be()&&(J("where").textContent=Mn[mi].name.toUpperCase()+" / "+Mr()+" LAPS / "+Be().weather.toUpperCase()+" \u2192 "+Be().front.toUpperCase()),Me()&&(J("record").textContent=Me().goal+(zi?" \xB7 Best "+Xn(zi):"")),ou(),ol||(J("record").textContent+=" \xB7 Session only"),up()}function hu(i){fe?Ze[Qe].car=i:Ju(Ze[Qe],i),gi=0,Ie.turn(0),vi()}J("prev").onclick=()=>{let i=fe?3:qe.length;hu((Ze[Qe].car+i-1)%i)};J("next").onclick=()=>hu((Ze[Qe].car+1)%(fe?3:qe.length));var nu=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"],[9,"brisa","Berry grand tourer with loop lamps and a contrast roof"],[10,"torren","Yellow all-terrain rally car with a roof light bar"],[11,"velune","Lavender ground-effect racer with an active air brake"]];function Sp(i){let[t,e,n]=nu[i];xn("Design studio",'<div class="design-tabs">'+nu.map(([s],r)=>'<button aria-pressed="'+(r===i)+'">'+qe[s].name+"</button>").join("")+'</div><img id="concept" alt="'+n+', front and rear views" src="art/gp-'+e+'.webp">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+n+"</p>",[["Choose car",()=>hu(t)],["Back",()=>{}]]),J("info").querySelectorAll("button").forEach((s,r)=>{s.onclick=()=>{Sp(r),J("info").querySelectorAll("button")[r].focus({preventScroll:!0})}})}J("designs").onclick=()=>Sp(Math.max(0,nu.findIndex(([i])=>i===Ze[Qe].car)));J("solo").onclick=()=>{xe=!1,Qe=0,vi()};J("split").onclick=()=>{xe=!0,Ne=-1,Wn=null,Ir(mi,2),Qe=0,vi()};J("go").onclick=()=>{if(fe)return Qv();if(xe&&!Qe){Qe=1,Ze[1].car===Ze[0].car&&Ze[1].color===Ze[0].color&&(Ze[1].color=(Ze[1].color+1)%li.length),vi();return}pl()};function wp(){let i=Bt[0],t=i?.pit;!t||ae!=="race"||(t.phase==="booked"?t.phase="road":bl(i,zt,qn),Bo[0](i))}function $v(i,t){let e=document.createElement("div");e.className="pitPanel",e.innerHTML='<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>',i.append(e);let n=document.createElement("div");n.className="serviceCard",n.hidden=!0,n.innerHTML="<b></b><strong></strong><i></i><span></span>",i.append(n);let[s,r,o]=e.children,a=matchMedia("(pointer:coarse)").matches?"Pit stop":"Pit \xB7 B";return s.onclick=wp,r.onclick=()=>{let l=t.pit;l.choice={Auto:"Wet",Wet:"Road",Road:"Auto"}[l.choice],Bo[0](t)},()=>{let l=t.pit,c=l.phase==="booked",u=l.phase==="service",d=l.phase==="in"||l.phase==="out",p=zt*(Math.floor((t.d+165)/zt)+1)>=qn;if(s.disabled=u||d||!c&&p,r.hidden=!c,s.textContent=d?"PIT IN":u?"SERVICE":c?"Cancel":p?"Closed":a,s.setAttribute("aria-label",c?"Cancel pit stop":"Book pit stop"),s.classList.toggle("booked",c),o.textContent=c?Math.ceil(l.target-t.d)+" m":l.tyre+" \xB7 "+Math.round(100*l.wear)+"% wear",r.textContent=l.choice+" \u21BB",n.hidden=!u,u){let[f,g,x,m]=n.children;f.textContent="PIT SERVICE  /  "+l.fit.toUpperCase(),g.textContent=l.remaining.toFixed(1)+" s",x.style.setProperty("--done",100-l.remaining*20+"%"),m.textContent=l.remaining>3.8?"Lifting car":l.remaining>2?"Changing tyres":l.remaining>.75?"Repairing panels":"Lowering car"}if(!u){let f=i.querySelector(".note");d?f.textContent=l.phase==="out"?"Pit exit \xB7 merging":"Pit entry \xB7 auto braking":l.exit>0?f.textContent="Repaired \xB7 fresh "+l.tyre.toLowerCase()+" tyres":Be()&&(f.textContent=(l.stops?"\u2713 Stop complete":c?"Pit booked":p?"Stop missed":"Book a pit stop")+" \xB7 "+(Be().place===1?"Win":"Top "+Be().place))}}}function Qh(i){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=Bt[i].pit?$v(t,Bt[i]):null,n=t.querySelector(".keys");bp.forEach((l,c)=>{let u=document.createElement("button");u.className=l,u.setAttribute("aria-label","Player "+(i+1)+" "+l),u.innerHTML=["\u2039","\u203A","Brake","GO","Drift"][c]+"<small>"+(i?["A","D","S","W","F"]:["\u2190","\u2192","\u2193","\u2191","Space"])[c]+"</small>",u.onpointerdown=d=>{d.preventDefault(),u.setPointerCapture(d.pointerId),cl.set(d.pointerId,{i,key:l}),u.classList.add("held")},u.onlostpointercapture=u.onpointerup=u.onpointercancel=d=>{cl.delete(d.pointerId),u.classList.remove("held")},u.oncontextmenu=d=>d.preventDefault(),n.append(u)}),J("views").append(t);let s=t.querySelector("canvas").getContext("2d"),r=new Path2D;for(let l=0;l<zt;l+=5){let c=we(l);r.lineTo(...Kh(c))}r.closePath();let o=new Map,a=l=>(o.has(l)||o.set(l,t.querySelector(l)),o.get(l));return l=>{let c=1+Bt.filter(g=>g.d>l.d||g.done&&(l.done?g.done<l.done:!1)).length;a("strong").textContent=(xe?"P"+(i+1)+" \xB7 ":"")+c+"/"+Bt.length,a("span").textContent="LAP "+Math.min(Mr(),1+Math.floor(l.d/zt))+"/"+Mr(),a("time").textContent=Xn(l.done||Math.max(0,an));let u=lp(),d=Rl(l,u,wn),p=l.v>d.speed*1.08+1&&!l.done,f=p?"brake":l.slip>.18?"slide":l.draft>.18?"draft":"normal";a(".telemetry").dataset.state=f,a(".telemetry b").textContent=gn.weather.toUpperCase(),a(".telemetry span").textContent=Me()?Be()?"E"+(-Ne-1):"LV "+(Ne+1):xe||fe?"DUEL":Te.skill.toUpperCase(),a(".grip i").style.width=Math.max(5,Math.round(u.grip*(1-.68*l.slip)*100))+"%",a(".telemetry small").textContent=l.done?"Finish":l.contact>0?"Contact":p?d.curve>0?"Brake  \u21B1":"\u21B0  Brake":f==="slide"?"Sliding":f==="draft"?"Slipstream":l.splits.length&&an-l.last<4?"Lap "+Xn(l.splits.at(-1)):"Grip "+Math.round(u.grip*100)+"%",a(".tyre").textContent=l.tyres.fade>.03?"Brake fade":Math.round(l.tyres.temperature)+"\xB0C tyres",a(".telemetry em").textContent=l.gear.damage>0?"Damage "+Math.ceil(l.gear.damage*100)+"%":"",l.tyres.plane>.15&&(a(".telemetry small").textContent="Aquaplaning"),l.gear.sliding&&(a(".telemetry small").textContent="Drift "+Math.floor(l.gear.chain)+" m"),a(".speed b").textContent=Math.round(l.v*3.6),a(".speed").style.setProperty("--power",l.v/65*100+"%"),a(".speed").classList.toggle("turbo",l.boost>0),a(".hud").style.setProperty("--progress",Math.max(0,l.d/qn*100)+"%"),a(".note").textContent=l.done?"Finished \xB7 "+Xn(l.done):l.hit?"Rail hit":l.gear.sliding?"Drifting \xB7 "+Math.floor(l.gear.chain)+" m":l.boost?"Turbo!":an>0&&an<4&&!Ap(i).gas?"Hold GO to speed up":Me()?Tl(Me(),l,an):"",e?.(),s.clearRect(0,0,300,220),s.lineWidth=7,s.strokeStyle="#adccdb",s.stroke(r);for(let g of[...Bt.filter(x=>x!==l),l]){let x=we(g.d,g.x);s.beginPath(),s.arc(...Kh(x),g===l?13:9,0,7),s.fillStyle=li[g.color],s.fill(),s.strokeStyle=g===l?"white":"#152337",s.lineWidth=4,s.stroke()}}}var Bo=[],ri,iu,ll,hl;async function Uo(){if(fe||ae!=="garage")return;xn("My races",Au(Fe,Wo(Fe.endurance)),[["Garage",()=>{}]]);let i=J("savedFilms");try{let t=await Su();if(!i.isConnected)return;i.textContent=t.length?"":"After a finish, open Replay & photo and select Save replay.";for(let e of t.reverse()){let n=document.createElement("div"),s=document.createElement("button"),r=document.createElement("button");s.className="watchRace";let o=document.createElement("b"),a=document.createElement("small");o.textContent="\u25B6  "+Mn[e.track].name+" \xB7 "+qe[e.car].name,a.textContent=new Date(e.id).toLocaleDateString("en-AU")+"  \xB7  "+Xn(e.duration)+"  \xB7  "+(e.bytes/1048576).toFixed(1)+" MB",s.append(o,a),s.onclick=async()=>{s.disabled=!0,o.textContent="Loading replay\u2026";try{let l=await Mu(e.id);if(!s.isConnected||!J("box").open)return;if(!l?.length||!l[0].players?.length)throw Error("Missing frames");if(await Oo(e.track,e.level),mi!==e.track||Ne!==e.level||J("box").open)return;ri=_l(3600,l),Bt=l[0].players.map((c,u)=>({...c,kit:e.kits[u]||void 0})),Ie.reset(Bt),J("garage").hidden=!0,Tp(!0)}catch{s.disabled=!1,o.textContent="Replay unavailable",J("box").open||oi()}},r.textContent="Delete",r.onclick=()=>xn("Delete replay?","This removes the saved race from this browser. Your points and trophies stay.",[["Keep",Uo],["Delete",async()=>{try{await bu(e.id),Uo()}catch{xn("Could not delete","Browser storage is unavailable.",[["Back",Uo]])}}]]),n.append(s,r),i.append(n)}}catch{i.textContent="Replay storage is unavailable in this browser."}}J("historyGP").onclick=Uo;function Tp(i=!1){Ie.clearRubber(),ae="replay",J("race").hidden=!0,iu=Pu(ri,(t,e)=>{let n=Wn;ll=t;try{Be()&&(Wn=Xo(Be(),e.time,rs)),Ie.draw(t.players,!1,!1,0,e)}finally{Wn=n,ll=null}},()=>{if(iu=null,i){oi(),Uo();return}ae="result",J("race").hidden=!1,Ie.draw(Bt,!1,xe),J("box").showModal()},Te.motion,Xn,i||hl?.saved?null:((t,e)=>async()=>{await _u(t,e),t.saved=!0})(hl,ri.frames),i)}function pl(i){Wn=Be()?Xo(Be(),0,rs):null,Sr(),al=!1,zi=Fe.times[ru()]||0,xi.start(Te.volume),ae="race",an=i?i.ms/1e3:-3,J("box").close(),J("garage").hidden=!0,J("race").hidden=!1;let t=Ze[0],e=Ze[1];if(Bt=[{...Ps(t.car,t.color,i?.slot||0),kit:t.kit}],i)Bt.push(Ps(i.car,i.color,1-i.slot));else if(xe)Bt.push({...Ps(e.car,e.color,1),kit:e.kit});else for(let n=0;n<3;n++){let s=Ps((t.car+n+1)%qe.length,(t.color+n+1)%li.length,n!==1);s.d=n===0?0:-6.4,Bt.push(s)}!xe&&!fe&&Ne<0&&(Bt[0].pit=Ml(),Bt.slice(1).forEach((n,s)=>{n.pit=Ml(),Be()&&(bl(n,zt,qn,s+1),s===1&&(n.pit.target+=zt))})),hl=null,ri=fe?null:_l(),ri?.capture(0,Bt,gn.weather,gn.time),J("views").replaceChildren(),J("views").classList.toggle("two",xe),Bo=xe?[Qh(0),Qh(1)]:[Qh(0)],Ie.reset(Bt),br=performance.now(),fu(br)}function oi(){ri=null,Wn=null,xi.quiet(),wr(),cancelAnimationFrame(ko),ae="garage",Qe=0,Sr(),J("box").close(),J("garage").hidden=!1,J("race").hidden=!0,vi(),fe&&jv()}function ml(){if(ae==="race"){if(fe){xn("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",oi],["Block racer",()=>{wr("block"),oi()}]]);return}ae="paused",cancelAnimationFrame(ko),xi.quiet(),Ep()}}function Ep(){xn("Race paused","Resume from this bend or choose a different car.",[["Resume",uu],["Settings",_p],["Restart",()=>pl()],["Garage",oi]])}function uu(){J("box").close(),xi.start(Te.volume),ae="race",br=performance.now(),fu(br)}J("pause").onclick=ml;addEventListener("blur",()=>{Sr(),fe||ml()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Sr(),fe||ml())});addEventListener("keydown",i=>{if(ae==="inspection"&&i.code==="Escape"&&J("closeStudio").click(),!J("options").open){if(ae==="race"&&!i.repeat&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&(i.code==="KeyB"&&wp(),i.code==="KeyC"&&vp(),i.code==="KeyM"&&(Te.volume=Te.volume?0:xp,Te.volume?xi.start(Te.volume):xi.quiet(),fl())),ae==="paused"&&i.code==="KeyP"){uu();return}if(ae==="race"){if(["Escape","KeyP"].includes(i.code)&&!J("box").open){i.preventDefault(),ml();return}eu.flat().includes(i.code)&&(i.preventDefault(),Fo.add(i.code))}}});addEventListener("keyup",i=>Fo.delete(i.code));function Ap(i){let t={};bp.forEach((e,n)=>t[e]=Fo.has(eu[i][n])||!xe&&Fo.has(eu[1][n]));for(let e of cl.values())e.i===i&&(t[e.key]=!0);return t}function fu(i){if(ae!=="race")return;let t=fe?Math.max(0,(i-Mp)/1e3-an):Math.min(.3,(i-br)/1e3);br=i;let e=Bo.map((s,r)=>Ap(r)),n=Math.min(t,fe?2:.3);for(;n>0;){let s=Math.min(n,.011111111111111112);n-=s,an+=s,!(an<=0)&&(Be()&&(Wn=Xo(Be(),an,rs)),e0(Bt,e,wn,op,Math.min(s,an),an,lp(),ju(Be()?16:Ne,Te.skill),fe),ri?.capture(an,Bt,gn.weather,gn.time))}if(fe&&ki){let s=Bt[1];s.d=Math.min(qn,ki.d+ki.v*Math.min(1.3,ki.age+(i-ki.at)/1e3)),s.x+=(ki.x-s.x)*Math.min(1,t*5),s.done=ki.peerTime/1e3}if(xi.update(Bt,e,gn),Ie.draw(Bt,!1,xe,t),Bo.forEach((s,r)=>s(Bt[r])),J("count").textContent=an<0?Math.ceil(-an):an<.8?"GO!":"",!fe&&Bt[0].done&&(!xe||Bt[1].done))return Jv();fe&&Bt[0].done&&!tu&&(tu=!0,Cp()),ko=requestAnimationFrame(fu)}function Jv(){ri?.capture(an,Bt,gn.weather,gn.time,!0),xi.quiet(),ae="result";let i=Bt[0].done,t=Bt.slice().sort((o,a)=>(o.done||1/0)-(a.done||1/0)||a.d-o.d);!fe&&ri&&(xe||Eu(Bt[0],t.indexOf(Bt[0])+1),hl={id:Date.now(),track:mi,level:Ne,car:Bt[0].car,duration:ri.duration,kits:Bt.map(o=>o.kit?.slice()||null)});let e=Be()?Lu(Fe.endurance,Ne,t.indexOf(Bt[0])+1,Bt[0]):Me()&&Yu(Me(),Bt[0],t.indexOf(Bt[0])+1),n=e&&Fe.completed===Ne;n&&Fe.completed++;let s=(!Be()||Bt[0].pit.stops>0)&&!al&&!xe&&(!zi||i<zi);s&&(zi=i,Fe.times[ru()]=i),ou();let r=Be()?e?Wo(Fe.endurance)?"Endurance champion!":"Round complete!":"Try again":Me()?e?Ne===ci.length-1?"Cup champion!":"Level complete!":"Try again":xe?Bt[0].done===Bt[1].done?"Dead heat!":(t[0]===Bt[0]?"Player 1":"Player 2")+" wins!":t[0]===Bt[0]?"You won!":"Race complete";xn(r,t.map((o,a)=>"<p><b>"+(a+1)+". "+(xe?"Player "+(Bt.indexOf(o)+1):o===Bt[0]?"You":Cl[Bt.indexOf(o)-1].name)+"</b> \xB7 "+qe[o.car].name+" \xB7 "+(o.done?Xn(o.done):Math.ceil(qn-o.d)+" m left")+"</p>").join("")+(xe?"":'<div class="raceStats"><span>Best lap<b>'+Xn(Bt[0].fastest)+"</b></span><span>Peak<b>"+Bt[0].peak+" km/h</b></span><span>Boosts<b>"+Bt[0].boosts+"</b></span><span>Rail hits<b>"+Bt[0].hits+"</b></span><span>Contacts<b>"+Bt[0].contacts+"</b></span></div><p>Longest drift <b>"+Math.floor(Bt[0].gear.best)+" m</b> \xB7 Damage <b>"+Math.ceil(Bt[0].gear.damage*100)+"%</b> \xB7 Repaired for next race</p>")+(al&&!xe?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(s?"<p><b>New personal best!</b></p>":"")+(Me()?"<p>"+Me().goal+(Me().boosts||Me().hits!=null||Me().fast||Me().peak?" \xB7 "+Tl(Me(),Bt[0],i):"")+"</p>":"")+(Be()?"<p>"+(Bt[0].pit.stops?Bt[0].pit.stops+" stops \xB7 "+Fe.endurance[-2-Ne]+" best points":"Pit stop missed \xB7 no points")+" \xB7 Series "+Fe.endurance.reduce((o,a)=>o+a,0)+"/40</p>":"")+(n?"<p><b>Unlocked "+Zu(Ne+1)+"</b></p>":"")+(ol?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...Be()?[["Endurance",()=>{oi(),fp()}]]:e&&Ne<ci.length-1?[["Next level",()=>Oo(ci[Ne+1].track,Ne+1)]]:[],["Race again",()=>pl()],...ri?[["Replay & photo",Tp]]:[],["Garage",oi]])}addEventListener("resize",()=>{if(Ie&&ae!=="loading"){if(Ie.resize(),ae==="replay")return iu?.();if(ae==="inspection")return du(Ip);Ie.draw(Bt,ae==="garage",xe&&ae!=="garage")}});function ul(i){return new Promise((t,e)=>{let n=new MessageChannel,s=setTimeout(()=>{n.port1.close(),e(Error("timeout"))},9e3);n.port1.onmessage=r=>{clearTimeout(s),n.port1.close(),t(r.data)},parent.postMessage({game:"coastline",req:i},Zv,[n.port2])})}function wr(i="leave"){dl++,clearTimeout(lu),Rs&&ul({op:i,id:Rs}).catch(()=>{}),Rs=null,ki=null,tu=!1}function Kv(i){xi.quiet(),ae="result",cancelAnimationFrame(ko),wr(),xn("Race unavailable",i,[["Garage",oi]])}async function jv(){J("record").textContent="Checking Play Together permissions\u2026",J("go").disabled=!0;try{let{modes:i}=await ul({op:"modes"});J("scope").replaceChildren(...i.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),J("go").disabled=!i.length,J("record").textContent=i.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{J("record").textContent="Online racing isn\u2019t available yet."}}async function Qv(){wr();let i=dl;ae="waiting",xn("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",oi]]);let t=Ze[0];await Rp({op:"join",mode:J("scope").value,car:t.car,color:t.color},i)}var su=!1;function Cp(){if(su||!Rs)return;clearTimeout(lu);let{d:i,x:t,v:e}=Bt[0];Rp(ae==="waiting"?{op:"tick",id:Rs}:{op:"tick",id:Rs,d:i,x:t,v:e},dl)}async function Rp(i,t){let e=performance.now();su=!0;let n;try{n=await ul(i)}catch{}if(t!==dl){n?.id&&i.op==="join"&&ul({op:"leave",id:n.id}).catch(()=>{});return}if(su=!1,!n||!["race","waiting"].includes(n.state))return Kv({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[n?.state]||"Connection lost. Please try again.");if(Rs=n.id,n.state==="race"){let s=performance.now();if(ki={...n,at:s},ae==="waiting"&&(Mp=(e+s)/2-n.ms,pl(n)),n.win!==null){xi.quiet(),ae="result",cancelAnimationFrame(ko),wr(),xn(n.win===0?"Dead heat!":n.win>0?"You won!":"Race complete","You \xB7 "+Xn(n.time/1e3)+"<br>Rival \xB7 "+Xn(n.peerTime/1e3),[["Garage",oi]]);return}}lu=setTimeout(Cp,n.state==="waiting"?1600:550)}addEventListener("pagehide",()=>wr());async function ty(){try{Ie=await jh(J("road"),0,2,null,gn),J("load").hidden=!0,J("garage").hidden=!1,fe&&(J("designs").hidden=!0,J("modes").hidden=!0,J("toolbar").hidden=!0,J("online").hidden=!1,J("pause").textContent="\u22EF",J("pause").setAttribute("aria-label","Race options")),oi()}catch(i){J("load").hidden=!0,console.error(i),xn("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="./"}]])}}ty();var gi=0,No,Ip=0;function du(i){Ip=i,ae="inspection",J("garage").hidden=!0,J("inspection").hidden=!1,J("inspected").textContent=qe[Bt[0].car].name,Array.from(J("presets").children).forEach((t,e)=>t.setAttribute("aria-pressed",e===i)),Ie.inspect(i)}J("insideCar").onclick=()=>du(0);Array.from(J("presets").children).forEach((i,t)=>i.onclick=()=>du(t));J("closeStudio").onclick=()=>{J("inspection").hidden=!0,ae="garage",J("garage").hidden=!1,Ie.draw(Bt,!0,!1)};function Pp(i){ae!=="garage"||!Ie||(gi=(gi+i)%(2*Math.PI),Ie.turn(gi),Ie.draw(Bt,!0,!1))}J("turnCar").onclick=()=>Pp(Math.PI/4);J("garage").addEventListener("pointerdown",i=>{i.target!==J("garage")||!i.isPrimary||(No=i.clientX,J("garage").setPointerCapture(i.pointerId))});J("garage").addEventListener("pointermove",i=>{if(No==null||!i.isPrimary||!J("garage").hasPointerCapture(i.pointerId))return;let t=i.clientX-No;No=i.clientX,Pp(t*6/Math.min(innerWidth,950))});J("garage").addEventListener("lostpointercapture",()=>{No=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
