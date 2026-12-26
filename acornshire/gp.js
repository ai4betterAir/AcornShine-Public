(()=>{function Kh(n=600){let t=new Float32Array(n),e=new Uint16Array(n),i=new Uint16Array(n),r=0,s=0;return{clear(){r=s=0},record(o,a,c){o>0&&Number.isFinite(o)&&(t[r]=o,e[r]=a,i[r]=c,r=(r+1)%n,s=Math.min(n,s+1))},result(){if(!s)return null;let o=Array.from({length:s},(l,h)=>{let u=(r-s+h+n)%n;return{ms:+t[u].toFixed(3),width:e[u],height:i[u]}}),a=o.map(l=>l.ms).sort((l,h)=>l-h),c=a.reduce((l,h)=>l+h,0);return{frames:o,duration:c,fps:1e3*s/c,p50:a[Math.ceil(s*.5)-1],p99:a[Math.ceil(s*.99)-1],p95:a[Math.ceil(s*.95)-1],longFrames:a.filter(l=>l>50).length}}}}function Qh(n,t,e,i){let r=["track,preset,camera,frame,interval_ms,buffer_width,buffer_height"];return n.frames.forEach(({ms:s,width:o,height:a},c)=>r.push([t,e,i,c+1,s,o,a].join(","))),r.join(`\r
`)+`\r
`}function tu(){let n,t,e=null,i=!1,r=0,s=!1,o=[];function a(){e&&!i&&(n.deleteQuery(e),e=null),o.length=r=0}return{clear:a,begin(c){if(!(!c?.getExtension||i)){if(c!==n){a(),n=c;let l=n.getExtension("WEBGL_debug_renderer_info");s=!!l&&/swiftshader|llvmpipe|software rasterizer/i.test(n.getParameter(l.UNMASKED_RENDERER_WEBGL)),t=!s&&n.getExtension("EXT_disjoint_timer_query_webgl2")}if(!(!t||++r%10!==1||n.isContextLost())){if(e){let l=n.getQueryParameter(e,n.QUERY_RESULT_AVAILABLE),h=n.getParameter(t.GPU_DISJOINT_EXT);if(!l&&!h)return;if(l&&!h){let u=n.getQueryParameter(e,n.QUERY_RESULT)/1e6;u>0&&Number.isFinite(u)&&(o.push(+u.toFixed(3)),o.length>60&&o.shift())}n.deleteQuery(e),e=null}n.getQuery(t.TIME_ELAPSED_EXT,n.CURRENT_QUERY)||(e=n.createQuery(),e&&(n.beginQuery(t.TIME_ELAPSED_EXT,e),i=!0))}}},end(){i&&(n.endQuery(t.TIME_ELAPSED_EXT),i=!1)},result(){return{status:s?"software":t?o.length?"sampled":"pending":"unavailable",drawMs:o.slice()}}}}var Vl=["cards","runs"];function la(n,t){return new Promise((e,i)=>{let r=indexedDB.open("shire.gp.replays",1);r.onupgradeneeded=()=>Vl.forEach(s=>r.result.createObjectStore(s)),r.onerror=()=>i(r.error),r.onsuccess=()=>{let s=r.result,o=s.transaction(Vl,n),a=t(...Vl.map(c=>o.objectStore(c)));o.oncomplete=()=>{s.close(),e(a.result)},o.onabort=()=>{s.close(),i(o.error)}}})}async function eu(n,t){let e=new Blob([JSON.stringify(t)],{type:"application/json"}),i=typeof CompressionStream=="function"&&typeof DecompressionStream=="function",r=i?await new Response(e.stream().pipeThrough(new CompressionStream("gzip"))).blob():e;return la("readwrite",(s,o)=>(s.put({...n,bytes:r.size},n.id),o.put({data:r,zipped:i},n.id)))}async function nu(n){let{data:t,zipped:e}=await la("readonly",(r,s)=>s.get(n)),i=e?t.stream().pipeThrough(new DecompressionStream("gzip")):t.stream();return new Response(i).json()}function iu(n){return la("readwrite",(t,e)=>(t.delete(n),e.delete(n)))}var ru=()=>la("readonly",n=>n.getAll()),su="shire.gp.career.1";function ou(){let n={starts:0,wins:0,podiums:0,metres:0,stops:0,drift:0,speed:0};try{let t=JSON.parse(localStorage.getItem(su));for(let e in n)Number.isFinite(t?.[e])&&t[e]>=0&&(n[e]=t[e])}catch{}return n}function D1(n,t,e){return{starts:n.starts+1,wins:n.wins+ +(e===1),podiums:n.podiums+ +(e<=3),metres:n.metres+t.d,stops:n.stops+(t.pit?.stops||0),drift:Math.max(n.drift,t.gear.best),speed:Math.max(n.speed,t.peak)}}function au(n,t){try{localStorage.setItem(su,JSON.stringify(D1(ou(),n,t)))}catch{}}function cu(n,t){let e=ou(),i=n.endurance.reduce((a,c)=>a+c,0),r=[["Finishes",e.starts],["Wins",e.wins],["Podiums",e.podiums],["Distance",(e.metres/1e3).toFixed(1)+" km"],["Best drift",Math.floor(e.drift)+" m"],["Pit stops",e.stops]],s=[["First win",e.wins>0],["100 km",e.metres>=1e5],["Cup winner",n.completed>=32],["Endurance",t]],o='<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M10 4h20v7q0 11-8 14v6l7 2v3H11v-3l7-2v-6q-8-3-8-14Z"/><path fill="none" stroke="currentColor" stroke-width="3" d="M11 8H4q0 11 11 11M29 8h7q0 11-11 11"/><path fill="#192f48" d="m20 8 1.65 3.3 3.6.55-2.62 2.54.62 3.61L20 16.3 16.75 18l.62-3.61-2.62-2.54 3.6-.55Z"/></svg>';return'<div class="scoreLine">Cup '+n.completed+"/32 &nbsp; \xB7 &nbsp; Endurance "+i+'/40</div><div class="cups">'+s.map(([a,c])=>'<div class="'+(c?"earned":"locked")+'" aria-label="'+a+(c?" earned":" locked")+'">'+o+a+"</div>").join("")+'</div><div class="career">'+r.map(([a,c])=>"<div><b>"+c+"</b>"+a+"</div>").join("")+'</div><small>Solo totals since this update \xB7 saved on this browser</small><h3>Saved replays</h3><div id="savedFilms">Loading\u2026</div>'}function Gl(n,t){let e=[],i,r,s;for(let{t:c,players:l}of n){let h=l[t];if(h){if(h.done&&(s=c),(!r||h.v>r.speed)&&(r={t:c,speed:h.v,title:"Top speed",weight:1}),i){let u=i[t],d=h.gear.damage-u.gear.damage;d>.03&&e.push({t:c,title:"Impact",weight:7+d,side:h.gear.zone===2?-1:h.gear.zone===3?1:Math.sign(h.gear.strikes[h.gear.zone])||1,zone:h.gear.zone}),h.gear.sliding&&!u.gear.sliding&&e.push({t:c,title:"Drift",weight:5}),h.pit?.phase==="service"&&u.pit?.phase!=="service"&&e.push({t:c+1.7,title:"Pit stop",weight:6}),h.boost>0&&!(u.boost>0)&&e.push({t:c,title:"Boost",weight:2});for(let f=0;f<l.length;f++){let g=l[f];f!==t&&c>1.8&&!g.done&&u.d<i[f].d&&h.d>=g.d&&h.v>g.v+.3&&e.push({t:c,title:"Overtake",other:f,weight:4})}}if(i=l,h.done)break}}r&&e.push(r);let o=s??n.at(-1)?.t??0,a=[];for(let c of e.sort((l,h)=>h.weight-l.weight))if(!(c.t>=o-1.2||c.t<.36||a.some(l=>Math.abs(l.t-c.t)<3.2))&&(a.push(c),a.length===7))break;return o>0&&a.push({t:o,title:s!=null?"Finish":"Final moments",weight:0}),a.sort((c,l)=>c.t-l.t)}function lu(n,t,e,i){let r=n.players[t],s=i?e-i.t:0;if(i?.title==="Impact"){let u=i.zone===0,d=Math.max(0,Math.min(1,(s+1.1)/2.55));return{yaw:i.side*((u?2.88:1.23)-.78*d),y:1.36-.42*d,range:6.54-1.11*d}}if(i?.title==="Pit stop")return{yaw:-1.09,y:1.18,range:6.95};let o=n.players.map((u,d)=>({i:d,gap:u.d-r.d,distance:Math.hypot(u.d-r.d,u.x-r.x)})).filter(u=>u.i!==t&&u.distance<13),a=o.find(u=>u.i===i?.other)??o.sort((u,d)=>u.distance-d.distance)[0];if(!a)return{yaw:.37*Math.cos(e*.69),y:1.19+.55*Math.sin(e*.86)**2,range:6.52};let c=n.players[a.i],l=Math.min(1,(13-a.distance)/6),h=c.x-r.x;return{yaw:.21*Math.sin(e*.58)-.22*Math.tanh(h),range:7.1+l*(Math.max(0,-a.gap)+.46*Math.abs(h)),y:1.67+l*(.22*Math.abs(a.gap)+.18*Math.abs(h)),lookX:h*.42*l,lookZ:a.gap*.28*l}}var ha=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function hu(n){if(n>=-.32||n<-3)return null;let t=n+3;if(t<1.48){let i=ha(t/1.48);return{time:t,focus:0,yaw:-2.82+.56*i,range:6.3-.98*i,y:1.24-.35*i}}let e=ha((t-1.48)/1.2);return{time:t,focus:0,yaw:-.58+.58*e,range:5.76+1.56*e,y:1.18+1.26*e}}function uu(n,t,e,i=1){let r=Math.min(1,Math.max(0,t)),s=ha((1-i)/.34);return{time:Math.max(0,n-1.14*(1-r)),focus:0,yaw:(e>0?-1:1)*(2.89-(1.83-1.46*s)*ha(r)),range:7.22-1.76*r,y:1.33-.41*r+.4*s}}function fu(n,t,e,i){let r=Math.floor(t/4),s=t%4/4,o=i.players[e],a=n.read(Math.min(n.duration,r*4+2)).players[e],c=a.x>0?-1:1;switch(r%4){case 0:return{yaw:c*(.29+.53*s),range:8.99-3.18*s,y:3.67-2.46*s};case 1:{let l=a.d-o.d;return Math.abs(l)<25?{station:a.d,side:c}:l>0?{yaw:c*2.92,y:1.08,range:7.16}:{yaw:c*.27,y:1.3,range:7.65}}case 2:return{yaw:c*(2.6-1.9*s),range:7.78,y:4.28+.88*Math.sin(s*Math.PI)};default:return{yaw:-c*(.76-.62*s),range:5.88+1.96*s,y:1.02+.78*s}}}function du(n){if(!n.startsWith("data:image/webp;"))throw Error("WebP encoding unavailable");let t=Uint8Array.from(atob(n.split(",")[1]),i=>i.charCodeAt(0)),e=new DataView(t.buffer);for(let i=12;i+8<=t.length;){let r=e.getUint32(i+4,!0);if(e.getUint32(i)===1448097824&&r>=10&&i+8+r<=t.length)return t.subarray(i+8,i+8+r);i+=8+r+r%2}throw Error("Expected a lossy WebP frame")}function Hl(n){let t=[n&255];for(;n=Math.floor(n/256);)t.unshift(n&255);return Uint8Array.from(t)}function Un(n,...t){let e=new Blob(t),i=e.size,r=1;for(;i>=2**(7*r)-1;)r++;return new Blob([Hl(n),Hl(i+2**(7*r)),e])}var Ln=(n,t)=>Un(n,Hl(t));function pu(n,t,e,i){if(!n.length||i*n.length>32e3)throw Error("Invalid clip length");let r=new ArrayBuffer(8);new DataView(r).setFloat64(0,i*n.length);let s=Un(440786851,Ln(17030,1),Ln(17143,1),Ln(17138,4),Ln(17139,8),Un(17026,"webm"),Ln(17031,2),Ln(17029,2)),o=Un(357149030,Ln(2807729,1e6),Un(19840,"Coastline GP"),Un(22337,"Coastline GP"),Un(17545,r)),a=Un(374648427,Un(174,Ln(215,1),Ln(29637,1),Ln(131,1),Un(134,"V_VP8"),Ln(2352003,i*1e6),Un(224,Ln(176,t),Ln(186,e)))),c=n.map((h,u)=>{let d=u*i;return Un(163,new Uint8Array([129,d>>8,d&255,128]),h)}),l=Un(524531317,Ln(231,0),...c);return new Blob([s,Un(408125543,o,a,l)],{type:"video/webm"})}function mu(n,t,e,i,r,s){let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1,willReadFrequently:!0}),c=!1,l,h=[],u=0,d=50,f=!!a&&o.toDataURL("image/webp",.84).startsWith("data:image/webp;");t.disabled=!f,t.textContent=f?"Video":"No video",t.title=f?"Export up to 30 seconds. Stop to download.":"Video needs a browser with WebP canvas export";function g(){if(c){clearTimeout(l),c=!1,t.textContent="Video";try{if(h.length<2){e("Play a longer clip to save video");return}let m=pu(h,o.width,o.height,d),p=document.createElement("a");p.href=URL.createObjectURL(m),p.download="Coastline-GP-"+Date.now()+".webm",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),6e4),e("Video ready \xB7 "+(h.length*d/1e3).toFixed(1)+" s")}finally{h=[],s()}}}function x(){if(!c)return;let m=performance.now();try{let p=i(h.length?d/1e3:0),{width:v,height:_}=o,y=Math.min(v/n.width,_/n.height),M=n.width*y,S=n.height*y;a.fillStyle="#081320",a.fillRect(0,0,v,_),a.drawImage(n,(v-M)/2,(_-S)/2,M,S);let w=du(o.toDataURL("image/webp",.84));if(h.push(w),u+=w.length,t.textContent="\u25A0 Stop \xB7 "+(h.length*d/1e3).toFixed(1)+" s",p||h.length*d>=3e4||u>56e6)return g();l=setTimeout(x,Math.max(0,d-(performance.now()-m)))}catch{c=!1,h=[],s(),t.textContent="Video",e("Video unavailable in this browser")}}return t.onclick=()=>{if(c)return g();r();let m=Math.min(1,1024/Math.max(n.width,n.height));o.width=Math.max(2,2*Math.round(n.width*m/2)),o.height=Math.max(2,2*Math.round(n.height*m/2)),u=0,c=!0,e("Exporting \xB7 Stop to download"),x()},{stop:g,get active(){return c}}}function Wl(n=3600,t=[]){let e=t,i=.08;function r(o,a,c,l,h=!1){let u=e[e.length-1];u&&o-u.t<i&&!h||(u?.t===o&&e.pop(),e.length>=n&&(e=e.filter((d,f)=>!(f%2)),i*=2),e.push({t:o,weather:c,time:l,players:a.map(({splits:d,lapBoosts:f,kit:g,...x})=>({...x,gear:{...x.gear,strikes:[...x.gear.strikes],crush:x.gear.crush?.map(m=>m.slice()),panels:[...x.gear.panels]},tyres:{...x.tyres,corners:x.tyres.corners?.map(m=>({...m}))},suspension:{...x.suspension,stroke:[...x.suspension.stroke],velocity:void 0,hubRate:void 0,hub:[...x.suspension.hub??x.suspension.road],road:[...x.suspension.road]},pit:x.pit&&{...x.pit}}))}))}function s(o){let a=0,c=e.length-1;for(;c-a>1;){let g=c+a>>1;e[g].t<=o?a=g:c=g}let l=e[a],h=e[c];if(o<=l.t)return l;if(o>=h.t)return h;let u=(o-l.t)/(h.t-l.t),d=(g,x)=>g+u*(x-g),f=l.players.map((g,x)=>{let m=h.players[x],p={...g,suspension:{...g.suspension},gear:{...g.gear}};for(let v of["x","d","v","dx","turn","throttle","slip"])p[v]=d(g[v],m[v]);g.soil!=null&&m.soil!=null&&(p.soil=d(g.soil,m.soil)),g.tyres.corners&&m.tyres.corners&&(p.tyres={...g.tyres,corners:g.tyres.corners.map((v,_)=>{let y=m.tyres.corners[_];return{...v,travel:d(v.travel,y.travel),load:d(v.load,y.load),slip:d(v.slip,y.slip)}})}),p.headingChange=d(g.headingChange||0,m.headingChange||0),p.suspension.stroke=g.suspension.stroke.map((v,_)=>d(v,m.suspension.stroke[_]));for(let v of["roll","pitch","heave","yaw"])p.suspension[v]=d(g.suspension[v],m.suspension[v]);p.suspension.hub=(g.suspension.hub??g.suspension.road).map((v,_)=>d(v,(m.suspension.hub??m.suspension.road)[_])),p.suspension.road=g.suspension.road.map((v,_)=>d(v,m.suspension.road[_])),p.gear.shock=d(g.gear.shock,m.gear.shock);for(let v of["yaw","rearSlipDistance"])p.gear[v]=d(g.gear[v],m.gear[v]);return p});return{...l,t:o,players:f}}return{capture:r,read:s,get frames(){return e},get duration(){return e[e.length-1]?.t||0},get size(){return e.length}}}function gu(n,t,e,i,r,s,o){let a=Q=>document.getElementById(Q),c=n.duration,l=Math.max(0,c-8),h=["Cinema","Chase","Front","High","Director","Battle","Shoreline","Waterline"],u=0,d=l,f=0,g=.5,x=!1,m=!1,p,v,_=a("moment"),y=Gl(n.frames,u),M=-1,S=null,w=()=>{S=null,a("filmLabel").textContent="RACE REPLAY"},E=a("scrub"),b=a("playFilm"),T=a("filmCam"),A=a("filmSpeed");a("replay").hidden=!1,E.max=c;let R=a("orbit"),C=a("elevation"),B=a("distance"),I,L=Q=>{clearTimeout(I),a("filmMessage").textContent=Q,I=setTimeout(()=>a("filmMessage").textContent="",3200)},F=a("keepFilm");F.disabled=!s,F.textContent=s?"Save replay":"Saved",F.onclick=async()=>{F.disabled=!0,F.textContent="Saving\u2026";let Q=F.onclick;try{await s(),F.onclick===Q&&(F.textContent="Saved",L("Saved in My races"))}catch{F.onclick===Q&&(F.disabled=!1,F.textContent="Retry save",L("Check free space and browser storage"))}},a("results").textContent=o?"My races":"Results";let P=mu(a("road"),a("video"),L,Q=>(d=Math.min(c,d+g*Q),k(),d>=c||!!(S&&d>=S.t+1.47)),()=>{V(!1),S&&(d>=S.t+1.47||d>=c-.25)?d=Math.max(0,S.t-(S.title==="Pit stop"?1.72:1.1)):d>=c-.25&&(d=0),a("filmTools").inert=!0,a("filmDriver").disabled=_.disabled=!0},()=>{a("filmTools").inert=!1,a("filmDriver").disabled=_.disabled=!1});function k(){let Q=i?Math.max(0,Math.min(1,(d-l)/8)):0,G=m?[+R.value,+C.value,+B.value]:[[.46+2.15*Q*Q*(3-2*Q),1.67+.87*Math.cos(Q*Math.PI),6.32],[.04,2.49,7.34],[2.83,1.31,6.72],[.31,5.27,5.35],[0,2.48,7.34],[0,2.48,7.34],[0,3.45,8.2],[0,3.45,8.2]][f],[Z,vt,wt]=G,Ct=n.read(d),se=f===4&&!m&&i?fu(n,d,u,Ct):f===5&&!m&&i?lu(Ct,u,d,S):{yaw:Z,y:vt,range:wt,shore:f===6&&!m,waterline:f===7&&!m};return!m&&S&&(a("filmLabel").textContent=S.title.toUpperCase()+" \xB7 "+(M+1)+"/"+y.length),t(Ct,{...se,time:d,focus:u}),a("filmDriver").textContent="Car "+(u+1)+" / "+Ct.players.length,E.value=d,a("filmTime").textContent=r(d)+" / "+r(c),a("filmSpeedo").textContent=Math.round(Ct.players[u].v*3.6)+" km/h",A.textContent=g+"\xD7",T.textContent=h[f],G}function V(Q){Q||P.stop(),cancelAnimationFrame(p),x=Q,v=performance.now(),b.textContent=Q?"Pause":"Play",Q&&(p=requestAnimationFrame(Y))}function Y(Q){let G=Math.max(0,Math.min(250,Q-v));d=Math.min(c,d+g*G/1e3),v=Q,k(),d>=c||S&&d>=S.t+1.47?V(!1):p=requestAnimationFrame(Y)}function tt(Q){if(Q){V(!1);let G=k();R.value=G[0],C.value=G[1],B.value=G[2]}m=Q,a("clipTools").hidden=Q,a("photoTools").hidden=!Q,a("filmTools").hidden=Q,a("filmLabel").textContent=Q?"PHOTO MODE":"RACE REPLAY",k()}function nt(){if(P.active){V(!1);return}clearTimeout(I),a("filmMessage").textContent="",V(!1),a("replay").hidden=!0,removeEventListener("keydown",ft);for(let Q of a("replay").querySelectorAll("input,button"))Q.onclick=Q.oninput=null;e()}function ft(Q){Q.code==="Escape"&&(Q.preventDefault(),m?tt(!1):nt())}addEventListener("keydown",ft),a("results").onclick=nt,a("filmDriver").onclick=()=>{u=(u+1)%n.read(0).players.length,y=Gl(n.frames,u),M=-1,w(),k()},_.disabled=!1,_.onclick=()=>{y.length&&(V(!1),M=(M+1)%y.length,S=y[M],d=Math.max(0,S.t-(i?S.title==="Pit stop"?1.72:1.1:0)),f=5,g=.5,k(),i&&V(!0))},b.onclick=()=>{!x&&S&&d>=S.t+1.47&&w(),d>=c&&(w(),d=0),V(!x)},E.oninput=()=>{V(!1),w(),d=+E.value,k()},A.onclick=()=>{g=g===2?.25:g*2,k()},T.onclick=()=>{w(),f=(f+1)%h.length,k()},a("whole").onclick=()=>{w(),d=0,g=1,f=1,k(),V(!0)},a("finale").onclick=()=>{w(),d=l,g=.5,f=0,k(),V(!0)},a("photo").onclick=()=>tt(!0),a("backFilm").onclick=()=>tt(!1);for(let Q of[R,C,B])Q.oninput=k;return a("saveShot").onclick=()=>{k(),a("road").toBlob(Q=>{if(!Q)return;let G=document.createElement("a");G.download="Coastline-GP-"+Math.round(d*1e3)+".png",G.href=URL.createObjectURL(Q),G.click(),setTimeout(()=>URL.revokeObjectURL(G.href),3e4)},"image/png")},tt(!1),V(i),k}var Sr=(n,t,e)=>Math.max(t,Math.min(e,n)),Xl=n=>n/Math.max(1,Math.round(n/109));function xu(n,t,e){let i=Xl(e),r=(n%e+e)%e,s=Math.floor(r/i),o=r-(s+.46)*i;if(Math.abs(o)>5)return 0;let a=t-(s%2===0?2.17:-2.17),c=Math.max(Math.abs(a)-1.31,Math.abs(o-.16*a)-3.86);return .009*Sr(.5-c*4,0,1)+.007*Math.exp(-c*c*45)}function Ni(n,t){if(!n)return 0;let e=t%2?1:-1,i=t<2?-1:1,r=t<2?0:1,s=e<0?2:3,o=n.panels[r]*Sr(.51+e*n.strikes[r]*.68,0,1),a=n.panels[s]*Sr(.59+i*n.strikes[s]*.5,0,1);return Sr(Math.max(o,a)-.17,0,.8)}function vu(n,t,e,i,r){let s=64-9*r,o=e-n.hub[t],a=n.hubRate[t],c=s*s*o,l=s*(a>0?1.12:1.39)*a,h=Sr(a+(c-l)*i,-3.2,3.2),u=n.hub[t]+i*h;return n.hub[t]=Sr(u,e-.012,e+.039),n.hubRate[t]=n.hub[t]===u?h:0,n.hub[t]}function yu(n,t,e,i){let r=n.suspension;if(!r?.velocity)return;let s=[0,2,0,1][t],o=s+(t<2?1:2),a=Sr(.5+.5*e/(t<2?.8:1),0,1),c=Math.min(1.12,i*1.88);for(let l of[s,o]){let h=c*(l===s?1-a:a);r.velocity[l]-=h,r.velocity[3-l]+=h*.46}}var Si=(n,t,e)=>Math.max(t,Math.min(e,n));function ua(n=46){return Array.from({length:4},()=>({load:1,temperature:n,wear:0,slip:0,travel:0}))}function _u(n,t,e,i,r,s,o,a,c,l){let h=n.tyres,u=h.corners??(h.corners=ua(h.temperature)),d=r>3?.64:r>2.85?.375:.49,f=Si((n.accel||0)/9.81,-1.55,1.25),g=Si((t*n.v*n.v+1.3*n.dx)/9.81,-1.75,1.75),x=Si(2*d*f/r,-.45,.38),m=Si(d*g/s,-.59,.59),p=Math.min(1,n.v/16),v=n.gear?.pressure??0,_=e.rain??+(e.grip<.75),y=1-Math.exp(-i*14),M=1-Math.exp(-i*(5+n.v*.38)),S=0,w=0,E=0,b=0;for(let T=0;T<4;T++){let A=u[T],R=T%2?1:-1,C=T<2?-1:1,B=Si(((n.suspension?.hub?.[T]??0)-(n.suspension?.road?.[T]??0))*19,0,.67),I=Math.max(.09,1+x*C-m*R*(1-.09*C)-B);A.load+=(I-A.load)*y,S+=A.load}for(let T=0;T<4;T++){let A=u[T],R=T>=2;A.load*=4/S;let C=Ni(n.gear,T),B=(n.brake?-(R?.085:.14):n.throttle*(R?.034:.009))-(R?.58*v:0);A.slip+=(Si(B*p/Math.max(.52,A.load*e.grip),-.85,.24)-A.slip)*M;let I=n.brake?Math.max(A.slip,-.22):Math.max(0,A.slip);A.travel+=i*n.v*I;let L=Math.abs(A.slip)+C*.38,F=c*(.42+.58*A.load)+(L*3.4+(n.brake&&!R?.51:0))*p;A.temperature=Si(A.temperature+i*(F-(A.temperature-o)*a),o,127);let P=n.pit?.tyre==="Wet"?(1-_)*.34:0;A.wear=Si(A.wear+n.v*i*(1+P+.9*n.slip+L*1.45+(n.brake?.28:0))*(.4+.6*A.load)/12500,0,1);let k=Si(Math.abs(A.temperature-l)-13,0,69)*.0019,V=.056*(A.load-1)**2,Y=k+V+.095*C+.16*Math.max(0,L-.23)**2;w+=A.load*(1-Y),E+=A.temperature,b+=A.wear}return h.temperature=E*.25,h.abrasion=b*.25,n.pit&&(n.pit.wear=h.abrasion),Si(w*.25,.69,1)}function Mu(n){let t=n.corners;n.corners=ua(55),n.corners.forEach((e,i)=>e.travel=t?.[i]?.travel??0),n.temperature=55,n.abrasion=n.plane=n.water=0,n.grip=1}var fa=[{track:0,title:"Beacon relay",laps:4,place:3,weather:"Clear",front:"Rain",time:"Day",finish:"Sunset"},{track:9,title:"Autumn ascent",laps:4,place:3,weather:"Mist",front:"Clear",time:"Day",finish:"Sunset"},{track:10,title:"Redgum marathon",laps:5,place:2,weather:"Clear",front:"Dust",time:"Sunset",finish:"Night"},{track:11,title:"Harbour six",laps:6,place:1,weather:"Clear",front:"Rain",time:"Sunset",finish:"Night"}].map((n,t)=>({...n,id:-2-t,goal:(n.place===1?"Win":n.place===2?"Top two":"Podium")+" \xB7 1 pit stop"})),Js=n=>fa[-2-n],bu=n=>[0,10,7,5,3][n]||0;function Su(n,t,e,i){if(!Js(t)||!i.done||!i.pit?.stops)return!1;let r=-t-2;return n[r]=Math.max(n[r],bu(e)),e<=Js(t).place}function da(n){return fa.every((t,e)=>n[e]>=bu(t.place))}var wr=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function pa(n,t,e){let i=n.front==="Rain",r=wr((t-14)/14)*(1-wr((t-n.laps*21)/22)),s={},o=e[n.weather],a=e[n.front];for(let l in o)s[l]=o[l]+(a[l]-o[l])*r;s.rain=i?r:0,s.dust=n.front==="Dust"?r:0;let c=wr(t/(n.laps*29));return{mix:r,road:s,sun:c,rain:s.rain,weather:r>.5?n.front:n.weather,time:c>.63?n.finish:n.time,event:n}}function ql(){return{stops:0,phase:"road",remaining:0,target:0,wear:0,tyre:"Road",choice:"Auto",exit:0}}function Yl(n,t,e,i=0){let r=n.pit;if(!r||r.phase!=="road"||n.done)return!1;let s=t*(Math.floor((n.d+165+i*8)/t)+1);return s>=e?!1:(r.target=s-29-i*8,r.line=s,r.slot=i,r.phase="booked",!0)}function wu(n,t,e){let i=n.pit;if(!i||n.done)return!1;if(i.exit=Math.max(0,i.exit-e),i.phase==="road"||i.phase==="booked"){if(i.phase==="road"||i.target-n.d>126)return!1;i.phase="in",i.v=n.v,i.x=n.x,i.distance=i.target-n.d,i.line=i.target+29+i.slot*8,i.entry=n.d,i.approach=Math.min(66,i.distance-28),i.duration=2*i.approach/(Math.max(14,n.v)+14),i.clock=0,n.accel=0,n.boost=n.hit=n.turn=n.dx=n.slip=n.contact=0,n.gear.yaw=n.gear.rate=n.gear.pressure=n.gear.chain=0,n.gear.sliding=!1}if(i.phase==="in"){if(i.clock+=e,n.throttle=0,n.brake=!0,i.clock<i.duration){let a=i.clock/i.duration;return n.v=Math.max(i.v,14)*(1-a)+14*a,n.d=i.entry+i.clock*(Math.max(i.v,14)+n.v)*.5,n.x=i.x+(4.64-i.x)*wr((n.d-i.entry)/i.approach),!0}n.x=4.64;let r=(i.distance-i.approach-14)/14,s=i.clock-i.duration,o=Math.min(2,Math.max(0,s-r));return n.v=14-7*o,n.d=i.entry+i.approach+14*Math.min(r,s)+o*(14-3.5*o),o>=2&&(n.d=i.target,i.phase="service",i.remaining=5,i.fit=i.choice==="Auto"?t.rain>.35||t.grip<=.75?"Wet":"Road":i.choice),!0}return i.phase==="out"?(n.v=Math.min(14,n.v+8*e),n.d+=n.v*e,n.x=4.64-2.82*wr((n.d-i.line+17)/13),n.throttle=.5,n.d>=i.line-4&&(i.phase="road",i.exit=2),!0):(i.remaining=Math.max(0,i.remaining-e),i.remaining||(i.phase="out",i.exit=2,i.stops++,i.wear=0,i.tyre=i.fit,n.soil=0,n.gear.damage=0,n.gear.panels.fill(0),n.gear.strikes.fill(0),n.gear.crush=[],n.gear.shock=0,Mu(n.tyres),n.tyres.rotor=75,n.tyres.fade=0,n.tyres.ratio=1,n.brake=!1,n.accel=0),!0)}function Tu(n,t){let e=n.pit;if(!e)return 1;let i=t.rain??(t.grip<=.75?1:0);return(1-.165*e.wear**1.6)*(e.tyre==="Wet"?.93+.185*i:1-.038*i)}function Au(n,t){let e=t-n.d%t;if(e>112||e<7||n.d<0)return;let i=5.8-4.57*wr((112-e)/26)*wr((e-7)/10);n.x>i&&(n.x=i,n.dx=Math.min(0,n.dx))}var ns=n=>globalThis.__GP_ART__?.[n]??"art/gp-"+n+".webp";function Eu(n,t,e,i){if(!(t>0))return;let r=n.soil??0,s=93e-6+.00185*i+24e-5*+!!n.gear?.sliding+38e-5*Math.max(0,Math.abs(n.x)-4.9),o=.0026*e,a=s+o;n.soil=s/a+(r-s/a)*Math.exp(-a*Math.max(0,t))}var Cu=`
 vec3 coatingP=chassis;
 vec3 coatDx=dFdx(coatingP), coatDy=dFdy(coatingP);
 float coatSize=max(length(coatDx),length(coatDy));
 float flakeFocus=1.-smoothstep(.002,.012,coatSize);
 vec3 cn=normalize(cross(coatDx,coatDy)+vec3(.000000001));
 vec3 projN=abs(cn);
 vec2 beadUV=projN.y>max(projN.x,projN.z)?coatingP.xz:
               (projN.x>projN.z?coatingP.zy:coatingP.xy);
 vec2 beading=beadUV*vec2(51.,46.);
 vec2 cellP=floor(beading);
 vec3 keyP=fract(cellP.xyx*vec3(.1043,.1632,.1719));
 keyP+=dot(keyP,keyP.yzx+25.47);
 vec3 randP=fract((keyP.xxy+keyP.yzz)*keyP.zyx);
 vec2 offsetP=fract(beading)-.5+(randP.xy-.5)*.48;
 float beadRadius=.058+.185*randP.z;
 vec2 beadCoord=offsetP/beadRadius;
 float beadMask=(1.-smoothstep(.48,1.02,dot(beadCoord,beadCoord)))*wet*flakeFocus;
 float ripple=sin(dot(coatingP,vec3(437.,719.,569.)))*cos(dot(coatingP,vec3(621.,349.,427.)));
 vec2 coatSlope=beadCoord*beadMask*.56+vec2(ripple,ripple*.61)*.009*flakeFocus;
 vec3 surfU=dFdx(-vViewPosition), surfV=dFdy(-vViewPosition);
 vec3 nU=cross(surfV,normal), nV=cross(normal,surfU);
 float faceArea=dot(surfU,nU);
 vec2 gradUV=vec2(dot(coatSlope,dFdx(beadUV)),dot(coatSlope,dFdy(beadUV)));
 normal=normalize(normal+(nU*gradUV.x+nV*gradUV.y)*sign(faceArea)/max(abs(faceArea),.00000001));
`,Ru=`
 float glisten=pow(max(0.,1.-length(beadCoord-vec2(-.28,.34))),5.);
 outgoingLight=outgoingLight*(1.-.18*beadMask)+beadMask*(.053+glisten*.84)*skyGrade(vec3(.84,.925,1.));
`,Pu=`
 float lower=1.-smoothstep(.13,.71,pc.y+.071*grit);
 float trailing=smoothstep(-1.41,-.81,pc.z)*(1.-smoothstep(-.49,.53,pc.z));
 float plume=exp(-abs(pc.y-.32-.19*(pc.z+.96))*8.)*trailing;
 float tail=smoothstep(1.46,2.15,pc.z)*smoothstep(.13,.58,abs(pc.x));
 float roadStreak=sin(61.*pc.y-14.*along+1.1*cos(along*8.));
 float scattered=smoothstep(.58,.95,grit+.12*roadStreak);
 float deposit=clamp(.62*lower+plume*.48+tail*lower*.39,0.,1.);
 float opacity=roadFilm*deposit*(.36+.43*scattered+.09*roadStreak);
 outgoingLight=mix(outgoingLight,vec3(.21,.149,.091)*(.62+.73*grit),opacity);
`,Iu=`
 vec2 cloth=vec2(along+pc.y,along-pc.y)*184.;
 float visibleTwill=1.-smoothstep(.32,1.3,length(fwidth(cloth)));
 float diagonal=mod(floor(cloth.x)+floor(cloth.y),4.);
 vec2 bundle=fract(cloth)-.5;
 float thread=mix(bundle.x,bundle.y,step(2.,diagonal));
 float rollThread=1.-4.*thread*thread;
 outgoingLight*=.81+.35*visibleTwill*(rollThread-.27);
 outgoingLight+=vec3(.008,.009,.011)*visibleTwill*rollThread;
`;var Zl=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function Du(n,t){let e=.51*Math.sin(.168*t+Math.sin(n*.83))+.32*Math.cos(n*2.18-t*.24)+.17*Math.sin(n*4.7+t*.42)+.21*Zl((Math.abs(n)-3.5)/1.9);return Zl((e-.23)/.66)}function Lu(n,t,e=1/0){let i=t.rain??(t.grip<.75?1:0);if(!i||n.v<26)return 0;let r=e===1/0?n.d:(n.d%e+e)%e;return .5*(Du(n.x-.81,r)+Du(n.x+.81,r))*i*Zl((n.v-26)/29)*(n.pit?.tyre==="Wet"?.36:1)}var L1=new Set([2,5,8,11]),U1=new Set([1,4,7,10]);function Uu(){return{temperature:46,corners:ua(),abrasion:0,plane:0,rotor:40,grip:1,fade:0,water:0,downforce:0,ratio:1,shift:0}}var $l=(n,t,e)=>Math.max(t,Math.min(e,n));function Fu(n,t,e,i,r,s,o=2.8,a=.96){let c=n.tyres,l=L1.has(n.car),h=U1.has(n.car),u=t.rain!=null?t.rain>.4:t.grip<.75,d=t.dust!=null?t.dust>.55:t.grip>.8&&t.grip<.85,f=n.v,g=f*f,x=Math.min(1.4,Math.abs(e*g+1.5*n.dx)/25),m=n.brake?Math.min(1,f/15):0,p=(m*.84+x*.78+Math.min(1,n.slip)*2.2+.29*n.throttle)*Math.min(1,f/19),v=u?15:d?31:21,_=(.013+26e-5*f)*(u?1.8:1);c.rotor=$l(c.rotor+i*(m*f*3.2-(c.rotor-v)*(.059+f*.002)*(u?1.37:1)),v,821),c.fade=$l((c.rotor-(l?520:382))/790,0,.24);let y=l?74:h?54:64,M=_u(n,e,t,i,o,a,v,_,p*2.37,y);c.downforce=g*(l?3e-5:h?6e-6:16e-6),c.water=u?$l((f-23)/42,0,1)*(Math.abs(n.x)>5.12?.138:.043)*(h?.65:1):0,c.grip=M-c.water+c.downforce+(d&&h?.042:0);let S=Lu(n,t,s);c.plane+=(S-c.plane)*(1-Math.exp(-i*(S>c.plane?12:4.2))),c.grip*=Tu(n,t)*(1-c.plane*.34);let w=[.205,.352,.51,.68,.843,1.12].findIndex(b=>f<=r*b),E=w<0?6:w+1;c.shift=Math.max(0,c.shift-i),E>c.ratio&&n.throttle>.4&&(c.shift=l?.046:.092),c.ratio=E}var Bi=(n,t,e)=>Math.min(e,Math.max(t,n));function Nu(){return{yaw:0,rate:0,pressure:0,sliding:!1,chain:0,best:0,damage:0,shock:0,zone:0,panels:[0,0,0,0],strikes:[0,0,0,0],crush:[],heat:0,rearSlipDistance:0}}function Bu(n,t,e,i,r,s){let o=n.gear;o.shock=Math.max(0,o.shock-r*2.2);let a=Bi((n.v-9)/14,0,1),c=t.drift&&!n.brake&&!n.hit?a:0;o.pressure+=(c-o.pressure)*(1-Math.exp(-r*(c?11:5.8*i))),o.pressure<.001&&(o.pressure=0);let l=Bi(n.turn+e*n.v*n.v*.023,-1,1),h=l*o.yaw<0,u=h?0:Bi(l*o.pressure*(.44+.13/i)*2.78/s,-.62,.62),d=6.7*i+(h?5:0);return o.rate+=((u-o.yaw)*d*d-1.64*d*o.rate)*r,o.yaw=Bi(o.yaw+o.rate*r,-.64,.64),Math.abs(o.rate)+Math.abs(o.yaw)<1e-4&&!o.pressure&&(o.yaw=o.rate=0),o.sliding=Math.abs(o.yaw)>.115&&n.v>11&&!n.hit&&!n.contact,o.sliding?(o.chain+=n.v*r,o.best=Math.max(o.best,o.chain)):o.chain=0,o.heat+=r*((n.brake?1.15:0)+o.pressure*.68-o.heat*.63),o.heat=Bi(o.heat,0,1),o.rearSlipDistance+=n.v*r*o.pressure*(t.gas?-.48:.84),Math.max(o.pressure*.73,Math.abs(o.yaw)*1.48)}function ma(n,t,e,i){if(!n.gear||e<=1.5||n.done)return;let r=n.gear,s=Bi((e-1.5)*.052,.05,.68);r.shock=Math.min(1,s*1.8),r.zone=t;let o=Number.isFinite(i)?Bi(i,t<2?-.83:-1.16,t<2?.83:1.16):t<2?Bi(n.dx*.095+Math.sin(n.d*.47)*.31,-.83,.83):Bi(n.dx*.073+Math.cos(n.d*.23)*.65,-1.16,1.16);yu(n,t,o,s);let a=r.crush??(r.crush=[]),c=a.find(l=>l[0]===t&&Math.abs(l[1]-o)<.26);if(c)c[1]+=(o-c[1])*s/(c[2]+s),c[2]+=s*(1-c[2]);else{let l=a.filter(h=>h[0]===t).sort((h,u)=>h[2]-u[2]);(l.length<2||l[0][2]<s)&&(l.length===2&&a.splice(a.indexOf(l[0]),1),a.push([t,o,s,.44+.19*s]))}r.strikes[t]+=(o-r.strikes[t])*s/(r.panels[t]+s),r.panels[t]+=s*(1-r.panels[t]),r.damage=Math.min(1,r.panels.reduce((l,h)=>l+h,0)*.7),r.rate*=.35,r.yaw*=.68,r.chain=0,r.sliding=!1}var Tr=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88],[2.79,.97,13.6,1485,4.78],[2.64,.96,11.4,1700,4.38],[2.94,1.03,18.6,1025,4.99]],Wn=(n,t,e)=>Math.min(e,Math.max(t,n));function ku(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],hub:[0,0,0,0],hubRate:[0,0,0,0],yaw:0,yawRate:0}}function jl(n,t,e,i=0,r=1200){if(e>1/80){let M=Math.ceil(e*90);for(let S=0;S<M;S++)jl(n,t,e/M,i,r);return}let[s,o,a]=Tr[n.car],c=n.suspension,l=n.v,h=Wn(n.accel,-22,21),u=Wn(t*l*l+1.3*n.dx,-32,32),d=13/a,f=Wn(i*l*l,-6,6),g=c.stroke[1]-c.stroke[0]-(c.hub[1]-c.hub[0]),x=c.stroke[3]-c.stroke[2]-(c.hub[3]-c.hub[2]),m=0,p=0,v=0,_=0,y=0;for(let M=0;M<4;M++){let S=M%2?1:-1,w=M<2?-1:1,E=n.d-w*s/2,b=Wn((Math.abs(n.x+S*o)-6.17)*5,0,1),T=xu(E,n.x+S*o,r)+.0015*Math.sin(3.72*E+S*.82)+.003*Math.sin(E*1.14+S)+b*(.058+.025*Math.cos(Math.PI*E));c.road[M]=T;let A=Ni(n.gear,M),R=vu(c,M,T,e,A);m+=Math.max(0,R-T-.004);let C=(M<2?g*.129:x*.092)*S,I=R-C-A*.024+d*(S*u*.00155-w*h*.0022-f*.004)-c.stroke[M],L=c.velocity[M],F=Math.max(0,Math.abs(c.stroke[M])-.077),P=L>0,k=a*a*(I-Math.sign(c.stroke[M])*F*1.85)-(P?1.31:1.57)*(1-.43*A)*a*L;c.velocity[M]+=k*e;let V=c.stroke[M]=Wn(c.stroke[M]+c.velocity[M]*e,-.107,.122);v+=S*V,_-=w*V,p+=V,y+=Math.max(0,V-T-.024)}c.roll=v/(4*o),c.pitch=_/(2*s),c.heave=p/4,c.load=Wn(1+f*.019-m*.64-y*.46-.35*Math.abs(c.roll),.79,1.09),c.yawRate+=(-97*c.yaw-13*c.yawRate)*e,c.yaw=Wn(c.yaw+c.yawRate*e,-.115,.115)}function Ou(n,t,e){for(let i=0;i<n.length;i++)for(let r=i+1;r<n.length;r++){let s=n[i],o=n[r];if(s.done||o.done)continue;let a=o.d-s.d-Math.round((o.d-s.d)/t)*t;if(Math.abs(a)>5.8)continue;let c=o.x-s.x,l=Tr[s.car],h=Tr[o.car],u=l[1]+h[1]+.13,d=(l[4]+h[4])*.5,f=u-Math.abs(c),g=d-Math.abs(a),x=Math.sign(c)||1,m=Math.sign(a)||1,p=(s.v-o.v)*m;if(f<=0||g+Math.max(0,p*e)<=0)continue;let v=h[3]/(l[3]+h[3]),_=1-v,y=g>f,M;if(y){let S=Math.max(0,(s.dx-o.dx)*x),w=S*1.18;s.dx-=x*w*v,o.dx+=x*w*_;let E=Math.min(.32,f+.012);s.x=Wn(s.x-x*E*v,-5.8,5.8),o.x=Wn(o.x+x*E*_,-5.8,5.8);let b=Math.min(1.8,S*.28);s.v=Math.max(0,s.v-b*v),o.v=Math.max(0,o.v-b*_),M=S}else{if(p<=0)continue;let S=p*1.14;s.v=Wn(s.v-m*S*v,0,65),o.v=Wn(o.v+m*S*_,0,65);let w=Wn(c*p*.17,-3.8,3.8);s.dx-=w*v,o.dx+=w*_,M=p}if(M>1.1)for(let S of[s,o]){if(S.contact<=0){S.contacts++;let b=S===s?1:-1;ma(S,y?x*b>0?3:2:m*b>0?0:1,M,(y?-a:c)*b*.5)}S.contact=.39;let w=y?x*a/d:m*c/u,E=Wn(M*.135,0,1.65);S.suspension.yawRate+=(S===s?-2*v:2*_)*w*E,M>5&&(S.boost=0)}}}var pn=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]},{name:"Chalkwater Run",scene:"chalk",biome:0,expanse:!0,length:1880,tag:"Sea arches and sailboats",gaps:[[40,287],[807,955],[1492,1646]],points:[[0,0,0],[0,0,-163],[68,1,-242],[187,2,-220],[256,6,-145],[354,8,-155],[475,3,-239],[579,1,-212],[602,0,-110],[487,2,-20],[427,6,89],[331,8,100],[230,3,32],[117,1,90],[21,0,72]]},{name:"Emberleaf Ridge",scene:"ember",biome:1,expanse:!0,length:2090,tag:"Autumn climbs and timber spans",gaps:[[321,448],[1120,1230],[1694,1804]],points:[[0,4,0],[0,9,-187],[61,20,-270],[148,25,-222],[189,22,-102],[254,17,-62],[330,16,-115],[396,24,-270],[491,29,-283],[562,23,-180],[533,17,-48],[577,13,68],[484,8,173],[350,4,152],[229,2,80],[95,1,149],[11,3,96]]},{name:"Redgum Range",scene:"redgum",biome:2,expanse:!0,length:2210,tag:"Radio dishes and fast sweepers",gaps:[[485,607],[1296,1406]],points:[[0,1,0],[0,2,-230],[89,3,-336],[237,10,-322],[327,13,-224],[425,5,-239],[564,3,-339],[692,6,-250],[661,10,-102],[522,5,-28],[524,3,105],[414,7,185],[293,9,109],[195,5,50],[83,3,114],[11,2,71]]},{name:"Docklight GP",scene:"dock",biome:3,expanse:!0,length:2380,tag:"Freight cranes and floodlights",gaps:[[57,268],[891,1026],[1728,1962]],points:[[0,0,0],[0,0,-219],[79,1,-309],[259,1,-324],[351,3,-207],[473,2,-186],[579,1,-284],[732,0,-272],[797,0,-149],[744,2,-35],[601,2,-9],[539,3,71],[419,2,169],[263,0,150],[144,0,226],[34,0,176]]}],Jl=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white","Burnished brass","Obsidian"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora","Sunflare","Diamond twin"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon","Apricot","Arctic"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten","Split eight","Fan sixteen"]],zu={9:["Roof panel","Obsidian","Body colour","Champagne"],10:["Expedition","Roof lights","Twin rails","Smooth"],11:["Engine cover","Louvres","Painted vents","Glass"],6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function xa(n){return zu[n]?[...Jl,zu[n]]:Jl}var F1=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8],[0,10],[3,7],[5,5],[1,9],[0,11],[3,8],[5,6],[1,10]],wi=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3},{track:8,title:"Cliff sprint",weather:"Clear",time:"Day",laps:2,goal:"Podium \xB7 4 boosts",place:3,boosts:4},{track:9,title:"Copper leaves",weather:"Clear",time:"Day",laps:2,goal:"Lap under 55 s \xB7 max 2 hits",fast:55,hits:2},{track:10,title:"Signal chase",weather:"Clear",time:"Sunset",laps:2,goal:"Reach 210 km/h \xB7 top two",peak:210,place:2},{track:11,title:"Freight lights",weather:"Clear",time:"Night",laps:2,goal:"Top two \xB7 3 boosts per lap",place:2,each:3},{track:8,title:"Rising tide",weather:"Rain",time:"Day",laps:3,goal:"Podium \xB7 no rail hits",place:3,hits:0},{track:9,title:"Ridge pursuit",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 lap under 53 s",place:2,fast:53},{track:10,title:"Red horizon",weather:"Dust",time:"Day",laps:3,goal:"Beat 160 s \xB7 3 boosts per lap",limit:160,each:3},{track:11,title:"Docklight crown",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 10 boosts \xB7 max 2 hits",place:1,boosts:10,hits:2}];function Vu(n,t,e){return t.done>0&&(!n.each||t.lapBoosts?.length===n.laps&&t.lapBoosts.every(i=>i>=n.each))&&e<=(n.place??4)&&t.done<=(n.limit??1/0)&&t.boosts>=(n.boosts??0)&&t.hits<=(n.hits??1/0)&&(!n.fast||t.fastest<n.fast)&&(!n.peak||t.peak>=n.peak)}function Ks(n,t){if(n===6||t<2||n===0&&t===4)return 0;if(n===5&&t<4)return t===2?2:5;let e=F1.findIndex(([i,r])=>n===i&&t===r);return e<0?n===1?3:6:e+1}function Gu(n){let t=[];return Jl.forEach(([e,...i],r)=>i.forEach((s,o)=>{n>0&&Ks(r,o)===n&&t.push(e.toLowerCase()+" \xB7 "+s)})),t.join(" and ")}function Kl(n,t,e){let i=[];return n.each&&i.push(t.lapBoosts.some(r=>r<n.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+n.each),n.place&&i.push(n.place===1?"Win":"Top "+n.place),n.boosts&&i.push("Boosts "+t.boosts+"/"+n.boosts),n.hits===0?i.push(t.hits?"Rail touched":"Keep clear of rails"):n.hits!=null&&i.push("Hits "+t.hits+"/"+n.hits),n.peak&&i.push("Peak "+t.peak+"/"+n.peak+" km/h"),n.fast&&i.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+n.fast+" s"),n.limit&&i.push(Math.max(0,n.limit-Math.max(0,e)).toFixed(1)+" s left"),i.join(" \xB7 ")||n.goal}function Ql(n,t,e,i){return i>=0?"cup-"+i:n+"-"+t+(e==="Clear"?"":"-"+e)}function Hu(n){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(n)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=wi.length&&(t.completed=e.completed),t.endurance=Array.from({length:4},(s,o)=>[3,5,7,10].includes(e.endurance?.[o])?e.endurance[o]:0);for(let[s,o]of Object.entries(e.times||{}))/^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(s)&&Number.isFinite(o)&&o>0&&(t.times[s]=o);let i=s=>Number.isInteger(s)&&s>=0&&s<ga.length;function r(s,o){return{color:i(s?.color)?s.color:ga[o],kit:xa(o).map((a,c)=>{let l=s?.kit?.[c];return Number.isInteger(l)&&l>=0&&l<a.length-1&&Ks(c,l)<=t.completed?l:0})}}for(let s=0;s<2;s++){let o=e.drivers?.[s],a=i(o?.car)?o.car:s,c={};for(let l=0;l<ga.length;l++)l!==a&&o?.setups?.[l]&&(c[l]=r(o.setups[l],l));t.drivers.push({car:a,...r(o,a),setups:c})}return t}var ga=[0,1,2,5,3,4,6,7,8,9,10,11];function t0(n){return{color:ga[n],kit:xa(n).map(()=>0)}}function Wu(n,t){n.car!==t&&(n.setups[n.car]={color:n.color,kit:n.kit},Object.assign(n,{car:t},n.setups[t]??t0(t)),delete n.setups[t])}var tn=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95},{name:"Brisa GT",type:"Grand tourer",max:58,acc:10.8,grip:1.06},{name:"Torren RX",type:"All-terrain rally",max:52,acc:13.6,grip:1.19},{name:"Velune X",type:"Ground-effect racer",max:63,acc:9.6,grip:.96}],hi=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5","#c42367","#ffda31","#a694ff"],qt=1200,ti=qt*2,sr=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],Xu=sr;function Qs(n,t=2){qt=pn[n].length,ti=qt*t,sr=n===0?Xu:Xu.map(([e,i],r)=>[Math.round((e+r*4)*qt/1200),i*(n%2?-1:1)])}var cn=(n,t,e)=>Math.max(t,Math.min(e,n));function is(n,t,e){return{car:n,color:t,x:e?2.6:-2.6,d:0,headingChange:0,soil:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:ku(),gear:Nu(),tyres:Uu(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var ki={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},e0=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function qu(n,t="Club"){return n<0?{Rookie:-10,Club:0,Expert:7}[t]??0:n<8?-8+n*1.3:n<16?-4+(n-8)*1.35:n<24?1.6+(n-16)*.65:2.4+(n-24)*.56}function Yu(n,t){return t.grip*n.suspension.load*n.tyres.grip*(1+(tn[n.car].grip-1)*.55)*(Math.abs(n.x)>5.19?.8:1)}function Zu(n,t,e){return Math.sqrt(31*Yu(n,e)/Math.max(.001,Math.abs(t)))}function n0(n,t,e,i=1){let r=72,s=0,o=0,a=Math.min(t.sight,14+n.v*1.72*i);for(let c=0;c<=a;c+=9){let l=e(n.d+c),h=Zu(n,l,t),u=Math.sqrt(h*h+28*t.stop*Math.max(0,c-n.v*.19));u<r&&(r=u,s=l,o=c)}return{speed:r,curve:s,distance:o}}function N1(n,t){if(n.v<16)return 0;let e=0;for(let i of t){let r=i.d-n.d;i.done||r<4.6||r>22||(e=Math.max(e,(1-Math.abs(i.x-n.x)/1.65)*(1-(r-4.6)/17.4)))}return e}function B1(n,t,e,i,r,s=ki.Clear,o=0,a=0){if(n.done)return;Fu(n,s,e,i,tn[n.car].max,qt,Tr[n.car][0],Tr[n.car][1]);let c=tn[n.car],l=n.v,h=Yu(n,s);n.draft=a,n.contact=Math.max(0,n.contact-i),n.boost=Math.max(0,n.boost-i),n.hit=Math.max(0,n.hit-i),n.brake=!!t.brake,n.brake&&(n.boost=0);let u=t.steer??+!!t.right-+!!t.left;n.turn+=(u-n.turn)*(1-Math.exp(-i*(12-l*.085)*s.grip));let d=Bu(n,t,e,h,i,Tr[n.car][0]);n.gear.pressure>.1&&(n.boost=0);let f=Zu(n,e,s),g=l/f,x=cn(.59*g*g+.18*Math.abs(n.turn),0,.93),m=Math.sqrt(1-x*x),p=n.boost?65:c.max*s.pace*(t.gas?1:.6),v=t.gas||n.boost?1:.59;n.throttle=n.brake?0:n.throttle+(v-n.throttle)*(1-Math.exp(-i*10));let _=.34+l*l*.00131*(1-.55*a),y=c.acc*n.throttle*(n.tyres.shift>0?.48:1)*(1-.16*l/c.max)+(n.boost?11:0)+a*1.55,M=Math.min(y,(n.boost?24:14)*s.drive*m),S=(1-.32*n.tyres.plane)*20.5*s.stop*(1-n.tyres.fade)*(.42+.58*m),w=cn((g-1)*1.4,0,1),E=Math.abs(n.x)>5.19,b=(n.brake?-S:l>p+.01?-4.8:M)-_-o*9.81-w*9-d*(t.gas?9:15)-Math.max(0,n.gear.damage-.48)*l*.058-(E?2.65:0);n.v=cn(l+(n.hit>0?Math.min(-3,b):b)*i,0,Math.max(l,p)),n.accel=(n.v-l)/i,n.slip=Math.max(w,d),n.peak=Math.max(n.peak,Math.round(n.v*3.6));let T=cn(-e*l*l*(.063+.039*w)/h,-8,8),A=(1-.39*w)*(n.brake?.81:1),R=Math.abs(u)<.01?cn(n.x*(l<35?.89:.43),-4,4):0,B=(Ni(n.gear,1)-Ni(n.gear,0))*(n.brake?.74:.38)*Math.min(1,l/23)+(n.turn*9.9*h*A-R)*Math.min(1,n.v/7)+T;if(n.dx+=(B*(1-d*.63)+3.1*n.gear.yaw-n.dx)*(1-Math.exp(-i*7.8*h*(1-d*.74))),n.x+=n.dx*i,Math.abs(n.x)>5.8){if(!n.hit){let P=Math.abs(n.dx);n.v*=cn(.965-.049*P-.25*P/Math.max(12,l),.49,.935),n.suspension.yawRate+=Math.sign(n.x)*Math.min(1.8,P*.28),ma(n,n.x>0?3:2,P+l*.115,Math.max(-1.13,Math.min(1.13,n.gear.yaw*Math.sign(n.x)*4-.45))),n.hits++,n.hit=.29+.06*Math.min(9,P)}n.x=Math.sign(n.x)*5.64,n.dx=-Math.sign(n.x)*Math.min(4,1.9+Math.abs(n.dx)*.22),n.boost=0}let I=n.d,L=i*(n.v+l)*.5;Eu(n,L,s.rain??+(s===ki.Rain),s.dust??+(s===ki.Dust)),n.d+=L,n.headingChange=(n.headingChange||0)+e*(Math.min(n.d,ti)-I);for(let[P,k]of sr){let V=P+Math.floor(I/qt)*qt;I<V&&n.d>=V&&Math.abs(k-n.x)<1.85&&(!n.brake&&!t.drift&&(n.boost=2.15),n.boosts++)}let F=(n.splits.length+1)*qt;if(n.d>=F){let P=r-(n.d-F)/Math.max(.1,(l+n.v)*.5),k=P-n.last;n.splits.push(k),n.lapBoosts.push(n.boosts-n.lastBoosts),n.lastBoosts=n.boosts,n.fastest=Math.min(n.fastest,k),n.last=P,n.d>=ti&&(n.done=P,n.d=ti,n.v=0)}}function k1(n,t,e,i=0,r=ki.Clear,s=()=>e,o=[]){let a=e0[t],c=n0(n,r,s,a.vision),l=(n.d%qt+qt)%qt,h=sr.findIndex(([w])=>w>l),u=h<0?0:h,d=sr[u][0]-l+(h<0?qt:0),f=cn(s(n.d+9)*115,-2.65,2.65),g=a.line*.58+f;c.distance>30&&(g=a.line*.42-Math.sign(c.curve)*2.3),d<62&&(a.pads.includes(u)||i>2&&t===0)&&c.speed>24&&(g=sr[u][1]);let x=qt>=1880&&o.length?tn[o[0].car].max:65,m=Math.min(a.pace+i,tn[n.car].max,x-1)*r.pace,p=null,v=1/0;for(let w of o){if(w===n||w.done)continue;let E=w.d-n.d;E>0&&E<v&&E<22&&Math.abs(w.x-n.x)<2.45&&(p=w,v=E)}if(p&&n.d>=n.passUntil&&(n.v>p.v-.8||v<10)){let w=[p.x-2.93,p.x+2.93].filter(E=>Math.abs(E)<4.83&&!o.some(b=>b!==n&&!b.done&&Math.abs(b.d-n.d)<13&&Math.abs(E-b.x)<2.32));w.length?(n.passLane=w.sort((E,b)=>Math.abs(g-E)-Math.abs(g-b))[0],n.passUntil=n.d+Math.max(25,n.v*1.24)):m=Math.min(m,Math.max(0,p.v+(v-8)*.73))}n.d<n.passUntil&&(g=n.passLane);for(let w of o)w===n||w.done||Math.abs(w.d-n.d)>5.3||Math.abs(w.x-g)>2.42||(g=cn(w.x+(n.x>=w.x?2.55:-2.55),-4.85,4.85));let _=g-n.x-n.dx*.23+e*n.v*n.v*.016/r.grip,y=c.speed*(a.attack+.17+i*.026),M=Math.min(m,y),S=n.v>y+2.1||p&&v<7&&n.v>m+2;return{steer:cn(_*.56,-1,1),gas:!S&&n.v<M,brake:S}}function $u(n,t,e,i,r,s,o,a,c=!1){let l=c?n.slice(0,1):n,h=l.map((f,g)=>t[g]||k1(f,g-1,e(f.d),a,o,e,n)),u=l.map(f=>wu(f,o,r));c||Ou(u.some(Boolean)?l.filter((f,g)=>!u[g]):l,qt,r);let d=l.map(f=>c?0:N1(f,n));l.forEach((f,g)=>{u[g]||(B1(f,h[g],e(f.d),r,s,o,i(f.d),d[g]),f.pit&&Au(f,qt),jl(f,e(f.d),r,(i(f.d+2)-i(f.d-2))/4,qt))})}var to=["Chase","Cinematic","Bonnet","Cockpit"];function eo(n,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},i;try{i=JSON.parse(n)}catch{return e}if(!i)return e;for(let[r,s]of Object.entries({camera:to,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night","Day to night"],motion:[!0,!1]}))s.includes(i[r])&&(e[r]=i[r]);return Number.isInteger(i.volume)&&(e.volume=cn(i.volume,0,100)),e}var O1=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31],[725,7650,8,1.07],[920,7180,5,.94],[1080,9480,10,1.24]];function i0(n){let[t,e,i,r]=O1[n.car],s=n.v/tn[n.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(u=>s<u),c=a<0?5:a,l=cn(s/o[c],0,1),h=Math.round(t+(e-t)*l);return{rpm:h,gear:c+1,rev:l,frequency:h*i/120,edge:r}}function ju(){let n,t,e=[],i,r;function s(){n=new AudioContext,t=n.createGain(),t.gain.value=0,t.connect(n.destination);let a=n.createBuffer(1,n.sampleRate*2,n.sampleRate),c=a.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1;function l(u,d,f){let g=n.createBiquadFilter(),x=n.createGain();return g.type=d,g.frequency.value=f,x.gain.value=0,u.connect(g).connect(x).connect(t),u.start(),{source:u,level:x.gain,hz:g.frequency}}let h=u=>{let d=n.createBufferSource();return d.buffer=a,d.loop=!0,l(d,"bandpass",u)};i=h(3100),e=[0,1].map(()=>{let u=n.createOscillator(),d=n.createOscillator();return u.setPeriodicWave(n.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),d.type="triangle",{high:l(u,"lowpass",800),low:l(d,"lowpass",360),tyre:h(1600)}})}function o(a,c,l=.045){a.setTargetAtTime(c,n.currentTime,l)}return{start(a){if(clearTimeout(r),!!a)try{n||s(),n.state==="suspended"&&n.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(r),r=setTimeout(()=>n.suspend().catch(()=>{}),320))},update(a,c,l){if(!t)return;let h=document.hidden||!document.hasFocus()?0:l.volume;o(t.gain,h/(c.length===2?160:100),.025),o(i.level,(l.front?.rain??+(l.weather==="Rain"))*.068),e.forEach(({high:u,low:d,tyre:f},g)=>{let x=c[g],m=a[g];if(!x||m.done){for(let M of[u,d,f])o(M.level,0);return}let{frequency:p,edge:v,rev:_}=i0(m),y=m.brake?.13:m.boost?1.1:x.gas?1:.55;o(u.source.frequency,p),o(d.source.frequency,p*.5),o(u.hz,200+_*1150+y*v*1650),o(u.level,.042+y*(.07+.09*_)),o(d.level,.12*v+.085*y),o(f.hz,m.gear?.sliding?1350+_*870:m.brake?1170+_*470:m.boost?2700:630),o(f.level,Math.min(1,m.v/11)*(m.gear?.sliding?.22+.23*Math.abs(m.gear.yaw):m.brake?.31:m.hit?.27:m.boost?.18:.03+Math.abs(m.turn)*.08+m.slip*.13))})}}}var Cf=0,k0=1,Rf=2;var Go=1,Pf=2,Ai=3,Yi=0,yn=1,jt=2,Ji=0,Ir=1,Ki=2,O0=3,z0=4,If=5,dr=100,Df=101,Lf=102,Uf=103,Ff=104,Nf=200,Bf=201,kf=202,Of=203,qa=204,Ya=205,zf=206,Vf=207,Gf=208,Hf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,Sc=0,wc=1,Tc=2,Dr=3,Ac=4,Ec=5,Cc=6,Rc=7,Pc=0,$f=1,jf=2,Qi=0,Jf=1,Kf=2,Qf=3,td=4,ed=5,nd=6,id=7;var V0=300,Vr=301,Gr=302,Us=303,Ic=304,Ho=306,en=1e3,fr=1001,Ss=1002,bn=1003,rd=1004;var Wo=1005;var Ie=1006,Dc=1007;var An=1008;var vi=1009,G0=1010,H0=1011,Fs=1012,Lc=1013,Ei=1014,yi=1015,Ns=1016,Uc=1017,Fc=1018,Bs=1020,W0=35902,X0=35899,q0=1021,Y0=1022,ii=1023,ws=1026,ks=1027,Nc=1028,Bc=1029,Z0=1030,kc=1031;var Oc=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,zc=35840,Vc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Zc=37809,$c=37810,jc=37811,Jc=37812,Kc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,rl=37819,sl=37820,ol=37821,al=36492,cl=36494,ll=36495,hl=36283,ul=36284,fl=36285,dl=36286;var xo=2300,Za=2301,Wa=2302,I0=2400,D0=2401,L0=2402;var sd=3200,od=3201;var pl=0,ad=1,tr="",we="srgb",Lr="srgb-linear",vo="linear",Pe="srgb";var Pr=7680;var U0=519,cd=512,ld=513,hd=514,$0=515,ud=516,fd=517,dd=518,pd=519,$a=35044,ri=35048;var j0="300 es",mi=2e3,yo=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,fo=Math.PI/180,Ts=180/Math.PI;function Xi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function J0(n,t){return(n%t+t)%t}function z1(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function V1(n,t,e){return n!==t?(e-n)/(t-n):0}function po(n,t,e){return(1-e)*n+e*t}function G1(n,t,e,i){return po(n,t,1-Math.exp(-e*i))}function H1(n,t=1){return t-Math.abs(J0(n,t*2)-t)}function W1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function X1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function q1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Y1(n,t){return n+Math.random()*(t-n)}function Z1(n){return n*(.5-Math.random())}function $1(n){n!==void 0&&(Ju=n);let t=Ju+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j1(n){return n*fo}function J1(n){return n*Ts}function K1(n){return(n&n-1)===0&&n!==0}function Q1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function tg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function eg(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Te={DEG2RAD:fo,RAD2DEG:Ts,generateUUID:Xi,clamp:ue,euclideanModulo:J0,mapLinear:z1,inverseLerp:V1,lerp:po,damp:G1,pingpong:H1,smoothstep:W1,smootherstep:X1,randInt:q1,randFloat:Y1,randFloatSpread:Z1,seededRandom:$1,degToRad:j1,radToDeg:J1,isPowerOfTwo:K1,ceilPowerOfTwo:Q1,floorPowerOfTwo:tg,setQuaternionFromProperEuler:eg,normalize:Re,denormalize:pi},Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let y=a*v;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return r0.copy(this).projectOnVector(t),this.sub(r0)}reflect(t){return this.sub(r0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},r0=new O,Ku=new De,he=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],_=r[4],y=r[7],M=r[2],S=r[5],w=r[8];return s[0]=o*x+a*v+c*M,s[3]=o*m+a*_+c*S,s[6]=o*p+a*y+c*w,s[1]=l*x+h*v+u*M,s[4]=l*m+h*_+u*S,s[7]=l*p+h*y+u*w,s[2]=d*x+f*v+g*M,s[5]=d*m+f*_+g*S,s[8]=d*p+f*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(s0.makeScale(t,e)),this}rotate(t){return this.premultiply(s0.makeRotation(-t)),this}translate(t,e){return this.premultiply(s0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},s0=new he;function K0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function As(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function md(){let n=As("canvas");return n.style.display="block",n}var Qu={};function Es(n){n in Qu||(Qu[n]=!0,console.warn(n))}function gd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var tf=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pe&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(r.r=bs(r.r),r.g=bs(r.g),r.b=bs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:vo,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),n}var Se=ng();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rs===void 0&&(rs=As("canvas")),rs.width=t.width,rs.height=t.height;let r=rs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ig=0,Cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(o0(r[o].image)):s.push(o0(r[o]))}else s=o0(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function o0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,a0=new O,vn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fr,r=fr,s=Ie,o=An,a=ii,c=vi,l=n.DEFAULT_ANISOTROPY,h=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Xi(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(a0).x}get height(){return this.source.getSize(a0).y}get depth(){return this.source.getSize(a0).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==V0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case Ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case Ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=V0;vn.DEFAULT_ANISOTROPY=1;var ge=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,M=(p+1)/2,S=(h+d)/4,w=(u+x)/4,E=(g+m)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=S/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=E/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=E/s),this.set(i,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new vn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_o=class extends vn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends vn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),ya.subVectors(this.max,no),ss.subVectors(t.a,no),os.subVectors(t.b,no),as.subVectors(t.c,no),or.subVectors(os,ss),ar.subVectors(as,os),Ar.subVectors(ss,as);let e=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Ar.z,Ar.y,or.z,0,-or.x,ar.z,0,-ar.x,Ar.z,0,-Ar.x,-or.y,or.x,0,-ar.y,ar.x,0,-Ar.y,Ar.x,0];return!c0(e,ss,os,as,ya)||(e=[1,0,0,0,1,0,0,0,1],!c0(e,ss,os,as,ya))?!1:(_a.crossVectors(or,ar),e=[_a.x,_a.y,_a.z],c0(e,ss,os,as,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new O,new O,new O,new O,new O,new O,new O,new O],ui=new O,va=new Fn,ss=new O,os=new O,as=new O,or=new O,ar=new O,Ar=new O,no=new O,ya=new O,_a=new O,Er=new O;function c0(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Er.fromArray(n,s);let a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),c=t.dot(Er),l=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sg=new Fn,io=new O,l0=new O,Sn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(io,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(l0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(l0)),this.expandByPoint(io.copy(t.center).sub(l0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zi=new O,h0=new O,Ma=new O,cr=new O,u0=new O,ba=new O,f0=new O,Ur=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){h0.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),cr.copy(this.origin).sub(h0);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=cr.dot(this.direction),c=-cr.dot(Ma),l=cr.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(h0).addScaledVector(Ma,d),f}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,r,s){u0.subVectors(e,t),ba.subVectors(i,t),f0.crossVectors(u0,ba);let o=this.direction.dot(f0),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cr.subVectors(this.origin,t);let c=a*this.direction.dot(ba.crossVectors(cr,ba));if(c<0)return null;let l=a*this.direction.dot(u0.cross(cr));if(l<0||c+l>o)return null;let h=-a*cr.dot(f0);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/cs.setFromMatrixColumn(t,0).length(),s=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(og,t,ag)}lookAt(t,e,i){let r=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),lr.crossVectors(i,Xn),lr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),lr.crossVectors(i,Xn)),lr.normalize(),Sa.crossVectors(Xn,lr),r[0]=lr.x,r[4]=Sa.x,r[8]=Xn.x,r[1]=lr.y,r[5]=Sa.y,r[9]=Xn.y,r[2]=lr.z,r[6]=Sa.z,r[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],y=i[11],M=i[15],S=r[0],w=r[4],E=r[8],b=r[12],T=r[1],A=r[5],R=r[9],C=r[13],B=r[2],I=r[6],L=r[10],F=r[14],P=r[3],k=r[7],V=r[11],Y=r[15];return s[0]=o*S+a*T+c*B+l*P,s[4]=o*w+a*A+c*I+l*k,s[8]=o*E+a*R+c*L+l*V,s[12]=o*b+a*C+c*F+l*Y,s[1]=h*S+u*T+d*B+f*P,s[5]=h*w+u*A+d*I+f*k,s[9]=h*E+u*R+d*L+f*V,s[13]=h*b+u*C+d*F+f*Y,s[2]=g*S+x*T+m*B+p*P,s[6]=g*w+x*A+m*I+p*k,s[10]=g*E+x*R+m*L+p*V,s[14]=g*b+x*C+m*F+p*Y,s[3]=v*S+_*T+y*B+M*P,s[7]=v*w+_*A+y*I+M*k,s[11]=v*E+_*R+y*L+M*V,s[15]=v*b+_*C+y*F+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+x*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,_=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,S=e*v+i*_+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*w,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*w,t[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*w,t[4]=_*w,t[5]=(h*m*s-g*d*s+g*r*f-e*m*f-h*r*p+e*d*p)*w,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*w,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*f+e*c*f)*w,t[8]=y*w,t[9]=(g*u*s-h*x*s-g*i*f+e*x*f+h*i*p-e*u*p)*w,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*f-e*a*f)*w,t[12]=M*w,t[13]=(h*x*r-g*u*r+g*i*d-e*x*d-h*i*m+e*u*m)*w,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*w,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=c*l,_=c*h,y=c*u,M=i.x,S=i.y,w=i.z;return r[0]=(1-(x+p))*M,r[1]=(f+y)*M,r[2]=(g-_)*M,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(d+p))*S,r[6]=(m+v)*S,r[7]=0,r[8]=(g+_)*w,r[9]=(m-v)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=cs.set(r[0],r[1],r[2]).length(),o=cs.set(r[4],r[5],r[6]).length(),a=cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],fi.copy(this);let l=1/s,h=1/o,u=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=mi,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===mi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===yo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=mi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===mi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===yo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new O,fi=new Qt,og=new O(0,0,0),ag=new O(1,1,1),lr=new O,Sa=new O,Xn=new O,nf=new Qt,rf=new De,wn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0,sf=new O,ls=new De,Vi=new Qt,wa=new O,ro=new O,lg=new O,hg=new De,of=new O(1,0,0),af=new O(0,1,0),cf=new O(0,0,1),lf={type:"added"},ug={type:"removed"},hs={type:"childadded",child:null},d0={type:"childremoved",child:null},qe=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new wn,i=new De,r=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new he}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ro,wa,this.up):Vi.lookAt(wa,ro,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(Vi),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ug),d0.child=t,this.dispatchEvent(d0),d0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};qe.DEFAULT_UP=new O(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new O,Gi=new O,p0=new O,Hi=new O,us=new O,fs=new O,hf=new O,m0=new O,g0=new O,x0=new O,v0=new ge,y0=new ge,_0=new ge,Wi=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),di.subVectors(t,e),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){di.subVectors(r,e),Gi.subVectors(i,e),p0.subVectors(t,e);let o=di.dot(di),a=di.dot(Gi),c=di.dot(p0),l=Gi.dot(Gi),h=Gi.dot(p0),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return v0.setScalar(0),y0.setScalar(0),_0.setScalar(0),v0.fromBufferAttribute(t,e),y0.fromBufferAttribute(t,i),_0.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(v0,s.x),o.addScaledVector(y0,s.y),o.addScaledVector(_0,s.z),o}static isFrontFacing(t,e,i,r){return di.subVectors(i,e),Gi.subVectors(t,e),di.cross(Gi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),di.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;us.subVectors(r,i),fs.subVectors(s,i),m0.subVectors(t,i);let c=us.dot(m0),l=fs.dot(m0);if(c<=0&&l<=0)return e.copy(i);g0.subVectors(t,r);let h=us.dot(g0),u=fs.dot(g0);if(h>=0&&u<=h)return e.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(us,o);x0.subVectors(t,s);let f=us.dot(x0),g=fs.dot(x0);if(g>=0&&f<=g)return e.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(fs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return hf.subVectors(s,r),a=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(hf,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function M0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Se.workingColorSpace){if(t=J0(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=M0(o,s,t+1/3),this.g=M0(o,s,t),this.b=M0(o,s,t-1/3)}return Se.colorSpaceToWorking(this,r),this}setStyle(t,e=we){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Se.workingToColorSpace(Mn.copy(this),t),Math.round(ue(Mn.r*255,0,255))*65536+Math.round(ue(Mn.g*255,0,255))*256+Math.round(ue(Mn.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Mn.copy(this),e);let i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=we){Se.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,r=Mn.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(hr),this.setHSL(hr.h+t,hr.s+e,hr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hr),t.getHSL(Ta);let i=po(hr.h,Ta.h,e),r=po(hr.s,Ta.s,e),s=po(hr.l,Ta.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new St;St.NAMES=xd;var fg=0,gi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ir,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=U0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ya&&(i.blendDst=this.blendDst),this.blendEquation!==dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==U0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yt=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new O,Aa=new Ft,dg=0,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$a,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}};var bo=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},pg=0,ei=new Qt,b0=new qe,ds=new O,qn=new Fn,so=new Fn,mn=new O,ee=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?So:bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new he().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return b0.lookAt(t),b0.updateMatrix(),this.applyMatrix4(b0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];so.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(qn.min,so.min),qn.expandByPoint(mn),mn.addVectors(qn.max,so.max),qn.expandByPoint(mn)):(qn.expandByPoint(so.min),qn.expandByPoint(so.max))}qn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)mn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(mn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)mn.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(t,l),mn.add(ds)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new O,c[E]=new O;let l=new O,h=new O,u=new O,d=new Ft,f=new Ft,g=new Ft,x=new O,m=new O;function p(E,b,T){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,E),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,T),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[E].add(x),a[b].add(x),a[T].add(x),c[E].add(m),c[b].add(m),c[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,b=v.length;E<b;++E){let T=v[E],A=T.start,R=T.count;for(let C=A,B=A+R;C<B;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new O,y=new O,M=new O,S=new O;function w(E){M.fromBufferAttribute(r,E),S.copy(M);let b=a[E];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);let A=y.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,A)}for(let E=0,b=v.length;E<b;++E){let T=v[E],A=T.start,R=T.count;for(let C=A,B=A+R;C<B;C+=3)w(t.getX(C+0)),w(t.getX(C+1)),w(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new Qt,Cr=new Ur,Ea=new Sn,ff=new O,Ca=new O,Ra=new O,Pa=new O,S0=new O,Ia=new O,df=new O,Da=new O,xe=class extends qe{constructor(t=new ee,e=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(S0.fromBufferAttribute(u,t),o?Ia.addScaledVector(S0,h):Ia.addScaledVector(S0.sub(e),h))}e.add(Ia)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Cr.copy(t.ray).recast(t.near),!(Ea.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Ea,ff)===null||Cr.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(uf.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(uf),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let S=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);r=La(this,p,t,i,l,h,u,S,w,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);r=La(this,o,t,i,l,h,u,v,_,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let S=y,w=y+1,E=y+2;r=La(this,p,t,i,l,h,u,S,w,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;r=La(this,o,t,i,l,h,u,v,_,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function mg(n,t,e,i,r,s,o,a){let c;if(t.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Yi,a),c===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Da);return l<e.near||l>e.far?null:{distance:l,point:Da.clone(),object:n}}function La(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Ca),n.getVertexPosition(c,Ra),n.getVertexPosition(l,Pa);let h=mg(n,t,e,i,Ca,Ra,Pa,df);if(h){let u=new O;Wi.getBarycoord(df,Ca,Ra,Pa,u),r&&(h.uv=Wi.getInterpolatedAttribute(r,a,c,l,u,new Ft)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,a,c,l,u,new Ft)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Wi.getNormal(Ca,Ra,Pa,d.normal),h.face=d,h.barycoord=u}return h}var Nn=class n extends ee{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(x,m,p,v,_,y,M,S,w,E,b){let T=y/w,A=M/E,R=y/2,C=M/2,B=S/2,I=w+1,L=E+1,F=0,P=0,k=new O;for(let V=0;V<L;V++){let Y=V*A-C;for(let tt=0;tt<I;tt++){let nt=tt*T-R;k[x]=nt*v,k[m]=Y*_,k[p]=B,l.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=S>0?1:-1,h.push(k.x,k.y,k.z),u.push(tt/w),u.push(1-V/E),F+=1}}for(let V=0;V<E;V++)for(let Y=0;Y<w;Y++){let tt=d+Y+I*V,nt=d+Y+I*(V+1),ft=d+(Y+1)+I*(V+1),Q=d+(Y+1)+I*V;c.push(tt,nt,Q),c.push(nt,ft,Q),P+=6}a.addGroup(f,P,b),f+=P,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=Hr(n[e]);for(let r in i)t[r]=i[r]}return t}function gg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Q0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var vd={clone:Hr,merge:En},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},wo=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ur=new O,pf=new Ft,mf=new Ft,Ye=class extends wo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ur.x,ur.y).multiplyScalar(-t/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-t/ur.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,Qa=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ye(ps,ms,t,e);r.layers=this.layers,this.add(r);let s=new Ye(ps,ms,t,e);s.layers=this.layers,this.add(s);let o=new Ye(ps,ms,t,e);o.layers=this.layers,this.add(o);let a=new Ye(ps,ms,t,e);a.layers=this.layers,this.add(a);let c=new Ye(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new Ye(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},To=class extends vn{constructor(t=[],e=Vr,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tc=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new To(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nn(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ji});s.uniforms.tEquirect.value=e;let o=new xe(r,s),a=e.minFilter;return e.minFilter===An&&(e.minFilter=Ie),new Qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Jt=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ao=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yn=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new O,Ps=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Is=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,oo=new O,xs=new O,vs=new O,ys=new Ft,ao=new Ft,yd=new Qt,Ua=new O,co=new O,Fa=new O,gf=new Ft,w0=new Ft,xf=new Ft,Co=class extends qe{constructor(t=new Is){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ps(i,3,0,!1)),gs.setAttribute("uv",new Ps(i,2,3,!1))}this.geometry=gs,this.material=t,this.center=new Ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Na(Ua.set(-.5,-.5,0),vs,o,xs,r,s),Na(co.set(.5,-.5,0),vs,o,xs,r,s),Na(Fa.set(.5,.5,0),vs,o,xs,r,s),gf.set(0,0),w0.set(1,0),xf.set(1,1);let a=t.ray.intersectTriangle(Ua,co,Fa,!1,oo);if(a===null&&(Na(co.set(-.5,.5,0),vs,o,xs,r,s),w0.set(0,1),a=t.ray.intersectTriangle(Ua,Fa,co,!1,oo),a===null))return;let c=t.ray.origin.distanceTo(oo);c<t.near||c>t.far||e.push({distance:c,point:oo.clone(),uv:Wi.getInterpolation(oo,Ua,co,Fa,gf,w0,xf,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Na(n,t,e,i,r,s){ys.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ao.x=s*ys.x-r*ys.y,ao.y=r*ys.x+s*ys.y):ao.copy(ys),n.copy(t),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(yd)}var Ba=new O,vf=new O,Fr=class extends qe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,r=e.length;i<r;i++){let s=e[i];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);let r=this.levels,s;for(s=0;s<r.length&&!(e<r[s].distance);s++);return r.splice(s,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let r=e.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,r;for(i=1,r=e.length;i<r;i++){let s=e[i].distance;if(e[i].object.visible&&(s-=s*e[i].hysteresis),t<s)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Ba.setFromMatrixPosition(this.matrixWorld);let r=t.ray.origin.distanceTo(Ba);this.getObjectForDistance(r).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ba.setFromMatrixPosition(t.matrixWorld),vf.setFromMatrixPosition(this.matrixWorld);let i=Ba.distanceTo(vf)/t.zoom;e[0].object.visible=!0;let r,s;for(r=1,s=e.length;r<s;r++){let o=e[r].distance;if(e[r].object.visible&&(o-=o*e[r].hysteresis),i>=o)e[r-1].object.visible=!1,e[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)e[r].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let i=this.levels;for(let r=0,s=i.length;r<s;r++){let o=i[r];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Tn=class extends vn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=bn,h=bn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends He{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Qt,yf=new Qt,ka=[],_f=new Fn,_g=new Qt,lo=new xe,ho=new Sn,Le=class extends xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_g)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),_f.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),ho.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),t.ray.intersectsSphere(ho)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),yf.multiplyMatrices(i,_s),lo.matrixWorld=yf,lo.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=s,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(r*this.count),r,this.count,Nc,yi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},T0=new O,Mg=new O,bg=new he,Ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=T0.subVectors(i,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(T0),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bg.getNormalMatrix(t),r=this.coplanarPoint(T0).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Sn,Sg=new Ft(.5,.5),Oa=new O,Bn=class{constructor(t=new Ti,e=new Ti,i=new Ti,r=new Ti,s=new Ti,o=new Ti){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(l-o,f-h,p-g,M-v).normalize(),r[1].setComponents(l+o,f+h,p+g,M+v).normalize(),r[2].setComponents(l+a,f+u,p+x,M+_).normalize(),r[3].setComponents(l-a,f-u,p-x,M-_).normalize(),i)r[4].setComponents(c,d,m,y).normalize(),r[5].setComponents(l-c,f-d,p-m,M-y).normalize();else if(r[4].setComponents(l-c,f-d,p-m,M-y).normalize(),e===mi)r[5].setComponents(l+c,f+d,p+m,M+y).normalize();else if(e===yo)r[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=Sg.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Oa.x=r.normal.x>0?t.max.x:t.min.x,Oa.y=r.normal.y>0?t.max.y:t.min.y,Oa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ds=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ec=new O,nc=new O,Mf=new Qt,uo=new Ur,za=new Sn,A0=new O,bf=new O,ic=class extends qe{constructor(t=new ee,e=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)ec.fromBufferAttribute(e,r-1),nc.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=ec.distanceTo(nc);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),za.radius+=s,t.ray.intersectsSphere(za)===!1)return;Mf.copy(r).invert(),uo.copy(t.ray).applyMatrix4(Mf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),_=Va(this,t,uo,c,p,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Va(this,t,uo,c,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Va(this,t,uo,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Va(this,t,uo,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Va(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(ec.fromBufferAttribute(a,r),nc.fromBufferAttribute(a,s),e.distanceSqToSegment(ec,nc,A0,bf)>i)return;A0.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(A0);if(!(l<t.near||l>t.far))return{distance:l,point:bf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Sf=new O,wf=new O,Ro=class extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Sf.fromBufferAttribute(e,r),wf.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Sf.distanceTo(wf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends vn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=bn,this.minFilter=bn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ue=class extends vn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nr=class extends vn{constructor(t,e,i=Ei,r,s,o,a=bn,c=bn,l,h=ws,u=1){if(h!==ws&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Io=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ze=class n extends ee{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function v(){let y=new O,M=new O,S=0,w=(e-t)/i;for(let E=0;E<=s;E++){let b=[],T=E/s,A=T*(e-t)+t;for(let R=0;R<=r;R++){let C=R/r,B=C*c+a,I=Math.sin(B),L=Math.cos(B);M.x=A*I,M.y=-T*i+m,M.z=A*L,u.push(M.x,M.y,M.z),y.set(I,w,L).normalize(),d.push(y.x,y.y,y.z),f.push(C,1-T),b.push(g++)}x.push(b)}for(let E=0;E<r;E++)for(let b=0;b<s;b++){let T=x[b][E],A=x[b+1][E],R=x[b+1][E+1],C=x[b][E+1];(t>0||b!==0)&&(h.push(T,A,C),S+=3),(e>0||b!==s-1)&&(h.push(A,R,C),S+=3)}l.addGroup(p,S,0),p+=S}function _(y){let M=g,S=new Ft,w=new O,E=0,b=y===!0?t:e,T=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let A=g;for(let R=0;R<=r;R++){let B=R/r*c+a,I=Math.cos(B),L=Math.sin(B);w.x=b*L,w.y=m*T,w.z=b*I,u.push(w.x,w.y,w.z),d.push(0,T,0),S.x=I*.5+.5,S.y=L*.5*T+.5,f.push(S.x,S.y),g++}for(let R=0;R<r;R++){let C=M+R,B=A+R;y===!0?h.push(B,B+1,C):h.push(B+1,B,C),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Do=class n extends ee{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new O,y=new O,M=new O;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],y),f(e[S+2],M),c(_,y,M,v)}function c(v,_,y,M){let S=M+1,w=[];for(let E=0;E<=S;E++){w[E]=[];let b=v.clone().lerp(y,E/S),T=_.clone().lerp(y,E/S),A=S-E;for(let R=0;R<=A;R++)R===0&&E===S?w[E][R]=b:w[E][R]=b.clone().lerp(T,R/A)}for(let E=0;E<S;E++)for(let b=0;b<2*(S-E)-1;b++){let T=Math.floor(b/2);b%2===0?(d(w[E][T+1]),d(w[E+1][T]),d(w[E][T])):(d(w[E][T+1]),d(w[E+1][T+1]),d(w[E+1][T]))}}function l(v){let _=new O;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let v=new O;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],S=Math.max(_,y,M),w=Math.min(_,y,M);S>.9&&w<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new O,_=new O,y=new O,M=new O,S=new Ft,w=new Ft,E=new Ft;for(let b=0,T=0;b<s.length;b+=9,T+=6){v.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),M.copy(v).add(_).add(y).divideScalar(3);let A=m(M);x(S,T+0,v,A),x(w,T+2,_,A),x(E,T+4,y,A)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Lo=class n extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ft:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new Qt;for(let f=0;f<=t;f++){let g=f/t;r[f]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ue(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Uo=class extends ni{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Uo{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Ga=new O,E0=new th,C0=new th,R0=new th,mr=class extends ni{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new O){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Ga.subVectors(r[0],r[1]).add(r[0]),l=Ga);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),E0.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),C0.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),R0.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(E0.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),C0.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),R0.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(E0.calc(c),C0.calc(c),R0.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function wg(n,t){let e=1-n;return e*e*t}function Tg(n,t){return 2*(1-n)*n*t}function Ag(n,t){return n*n*t}function mo(n,t,e,i){return wg(n,t)+Tg(n,e)+Ag(n,i)}function Eg(n,t){let e=1-n;return e*e*e*t}function Cg(n,t){let e=1-n;return 3*e*e*n*t}function Rg(n,t){return 3*(1-n)*n*n*t}function Pg(n,t){return n*n*n*t}function go(n,t,e,i,r){return Eg(n,t)+Cg(n,e)+Rg(n,i)+Pg(n,r)}var sc=class extends ni{constructor(t=new Ft,e=new Ft,i=new Ft,r=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ft){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(go(t,r.x,s.x,o.x,a.x),go(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends ni{constructor(t=new O,e=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new O){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(go(t,r.x,s.x,o.x,a.x),go(t,r.y,s.y,o.y,a.y),go(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends ni{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends ni{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends ni{constructor(t=new Ft,e=new Ft,i=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ft){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(mo(t,r.x,s.x,o.x),mo(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends ni{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(mo(t,r.x,s.x,o.x),mo(t,r.y,s.y,o.y),mo(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Tf(a,c.x,l.x,h.x,u.x),Tf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Ft().fromArray(r))}return this}},Ig=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:mr,CubicBezierCurve:sc,CubicBezierCurve3:oc,EllipseCurve:Uo,LineCurve:ac,LineCurve3:cc,QuadraticBezierCurve:lc,QuadraticBezierCurve3:Fo,SplineCurve:hc});var Br=class n extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},kr=class n extends ee{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=ue(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,d=new Ft,f=new O,g=new O,x=new O,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*r,y=Math.sin(_),M=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);let w=c[3*S+0]*y,E=c[3*S+1],b=c[3*S+0]*M;l.push(w,E,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,M=y,S=y+t.length,w=y+t.length+1,E=y+1;s.push(M,S,E),s.push(w,E,S)}this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var fe=class n extends ee{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<l;_++){let y=_*u-s;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;f.push(_,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xi=class n extends ee{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let S=M/e;u.x=-t*Math.cos(r+S*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(r+S*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],M=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&f.push(_,y,S),(p!==i-1||c<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fe=class n extends ee{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,v=(r+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var No=class n extends ee{constructor(t=new Fo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Ft,h=new O,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function x(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),v(),p()}function m(_){h=t.getPointAt(_/e,h);let y=o.normals[_],M=o.binormals[_];for(let S=0;S<=r;S++){let w=S/r*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);c.x=b*y.x+E*M.x,c.y=b*y.y+E*M.y,c.z=b*y.z+E*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=r;y++){let M=(r+1)*(_-1)+(y-1),S=(r+1)*_+(y-1),w=(r+1)*_+y,E=(r+1)*(_-1)+y;g.push(M,S,E),g.push(S,w,E)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=r;y++)l.x=_/e,l.y=y/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ig[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ne=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends Ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ye=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Or=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends Or{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I0,endingEnd:I0}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case D0:s=t,a=2*e-i;break;case L0:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case D0:o=t,c=2*i-e;break;case L0:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[u+M];return s}},pc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},mc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Dg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Wa,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Za;var gr=class extends Zn{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=xo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Zn{constructor(t,e,i,r){super(t,e,i,r)}};gc.prototype.ValueTypeName="color";var xc=class extends Zn{constructor(t,e,i,r){super(t,e,i,r)}};xc.prototype.ValueTypeName="number";var vc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)De.slerpFlat(s,0,o,l-a,o,l,c);return s}},ko=class extends Zn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Zn{constructor(t,e,i){super(t,e,i)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=xo;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Zn{constructor(t,e,i,r){super(t,e,i,r)}};yc.prototype.ValueTypeName="vector";var Xa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},_c=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new _c,Ls=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=new WeakMap,Mc=class extends Ls{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Xa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Ms.get(o);u===void 0&&(u=[],Ms.set(o,u)),u.push({onLoad:e,onError:r})}return o}let a=As("img");function c(){h(),e&&e(this);let u=Ms.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ms.delete(this),s.manager.itemEnd(t)}function l(u){h(),r&&r(u),Xa.remove(`image:${t}`);let d=Ms.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ms.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xa.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Oo=class extends Ls{constructor(t){super(t)}load(t,e,i,r){let s=new vn,o=new Mc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},zo=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zr=class extends zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},P0=new Qt,Af=new O,Ef=new O,F0=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),P0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(P0,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(P0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $i=class extends wo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},N0=class extends F0{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new N0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vo=class extends ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var eh="\\[\\]\\.:\\/",Lg=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",Ug="[^"+eh.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",nh),Ng=/(WCOD+)?/.source.replace("WCOD",Ug),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Og=new RegExp("^"+Fg+Ng+Bg+kg+"$"),zg=["material","materials","bones","map"],B0=class{constructor(t,e,i){let r=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=B0;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z3=new Float32Array(1);function ih(n,t,e,i){let r=Vg(i);switch(e){case q0:return n*t;case Nc:return n*t/r.components*r.byteLength;case Bc:return n*t/r.components*r.byteLength;case Z0:return n*t*2/r.components*r.byteLength;case kc:return n*t*2/r.components*r.byteLength;case Y0:return n*t*3/r.components*r.byteLength;case ii:return n*t*4/r.components*r.byteLength;case Oc:return n*t*4/r.components*r.byteLength;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Hc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Gc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case al:case cl:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(n){switch(n){case vi:case G0:return{byteLength:1,components:1};case Fs:case H0:case Ns:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case Ei:case Lc:case yi:return{byteLength:4,components:1};case W0:case X0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function qg(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`struct PhysicalMaterial {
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n2=`#if defined( USE_POINTS_UV )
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
#endif`,i2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c2=`#ifdef USE_MORPHTARGETS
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
#endif`,l2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m2=`#ifdef USE_NORMALMAP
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
#endif`,g2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y2=`uniform sampler2D t2D;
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,tv=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,yv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:$g,alphamap_pars_fragment:jg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:rx,bsdfs:sx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,cube_uv_reflection_fragment:xx,defaultnormal_vertex:vx,displacementmap_pars_vertex:yx,displacementmap_vertex:_x,emissivemap_fragment:Mx,emissivemap_pars_fragment:bx,colorspace_fragment:Sx,colorspace_pars_fragment:wx,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Ex,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:Ox,envmap_vertex:Rx,fog_vertex:Px,fog_pars_vertex:Ix,fog_fragment:Dx,fog_pars_fragment:Lx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Bx,lights_pars_begin:kx,lights_toon_fragment:zx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Zx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Kx,map_fragment:Qx,map_pars_fragment:t2,map_particle_fragment:e2,map_particle_pars_fragment:n2,metalnessmap_fragment:i2,metalnessmap_pars_fragment:r2,morphinstance_vertex:s2,morphcolor_vertex:o2,morphnormal_vertex:a2,morphtarget_pars_vertex:c2,morphtarget_vertex:l2,normal_fragment_begin:h2,normal_fragment_maps:u2,normal_pars_fragment:f2,normal_pars_vertex:d2,normal_vertex:p2,normalmap_pars_fragment:m2,clearcoat_normal_fragment_begin:g2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:v2,iridescence_pars_fragment:y2,opaque_fragment:_2,packing:M2,premultiplied_alpha_fragment:b2,project_vertex:S2,dithering_fragment:w2,dithering_pars_fragment:T2,roughnessmap_fragment:A2,roughnessmap_pars_fragment:E2,shadowmap_pars_fragment:C2,shadowmap_pars_vertex:R2,shadowmap_vertex:P2,shadowmask_pars_fragment:I2,skinbase_vertex:D2,skinning_pars_vertex:L2,skinning_vertex:U2,skinnormal_vertex:F2,specularmap_fragment:N2,specularmap_pars_fragment:B2,tonemapping_fragment:k2,tonemapping_pars_fragment:O2,transmission_fragment:z2,transmission_pars_fragment:V2,uv_pars_fragment:G2,uv_pars_vertex:H2,uv_vertex:W2,worldpos_vertex:X2,background_vert:q2,background_frag:Y2,backgroundCube_vert:Z2,backgroundCube_frag:$2,cube_vert:j2,cube_frag:J2,depth_vert:K2,depth_frag:Q2,distanceRGBA_vert:tv,distanceRGBA_frag:ev,equirect_vert:nv,equirect_frag:iv,linedashed_vert:rv,linedashed_frag:sv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:cv,meshlambert_frag:lv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:vv,meshtoon_frag:yv,points_vert:_v,points_frag:Mv,shadow_vert:bv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Tv},Nt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:En([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:En([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:En([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:En([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:En([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:En([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:En([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:En([Nt.lights,Nt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ml={r:0,b:0,g:0},Wr=new wn,Av=new Qt;function Ev(n,t,e,i,r,s,o){let a=new St(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Ho)?(h===void 0&&(h=new xe(new Nn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Hr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Wr.copy(y.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Wr)),h.material.toneMapped=Se.getTransfer(M.colorSpace)!==Pe,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xe(new fe(2,2),new rn({name:"BackgroundMaterial",uniforms:Hr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ml,Q0(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:v}}function Cv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,A,R,C,B){let I=!1,L=u(C,R,A);s!==L&&(s=L,l(s.object)),I=f(T,C,R,B),I&&g(T,C,R,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(T,A,R,C),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,A,R){let C=R.wireframe===!0,B=i[T.id];B===void 0&&(B={},i[T.id]=B);let I=B[A.id];I===void 0&&(I={},B[A.id]=I);let L=I[C];return L===void 0&&(L=d(c()),I[C]=L),L}function d(T){let A=[],R=[],C=[];for(let B=0;B<e;B++)A[B]=0,R[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:C,object:T,attributes:{},index:null}}function f(T,A,R,C){let B=s.attributes,I=A.attributes,L=0,F=R.getAttributes();for(let P in F)if(F[P].location>=0){let V=B[P],Y=I[P];if(Y===void 0&&(P==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),P==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;L++}return s.attributesNum!==L||s.index!==C}function g(T,A,R,C){let B={},I=A.attributes,L=0,F=R.getAttributes();for(let P in F)if(F[P].location>=0){let V=I[P];V===void 0&&(P==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),P==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),B[P]=Y,L++}s.attributes=B,s.attributesNum=L,s.index=C}function x(){let T=s.newAttributes;for(let A=0,R=T.length;A<R;A++)T[A]=0}function m(T){p(T,0)}function p(T,A){let R=s.newAttributes,C=s.enabledAttributes,B=s.attributeDivisors;R[T]=1,C[T]===0&&(n.enableVertexAttribArray(T),C[T]=1),B[T]!==A&&(n.vertexAttribDivisor(T,A),B[T]=A)}function v(){let T=s.newAttributes,A=s.enabledAttributes;for(let R=0,C=A.length;R<C;R++)A[R]!==T[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function _(T,A,R,C,B,I,L){L===!0?n.vertexAttribIPointer(T,A,R,B,I):n.vertexAttribPointer(T,A,R,C,B,I)}function y(T,A,R,C){x();let B=C.attributes,I=R.getAttributes(),L=A.defaultAttributeValues;for(let F in I){let P=I[F];if(P.location>=0){let k=B[F];if(k===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){let V=k.normalized,Y=k.itemSize,tt=t.get(k);if(tt===void 0)continue;let nt=tt.buffer,ft=tt.type,Q=tt.bytesPerElement,G=ft===n.INT||ft===n.UNSIGNED_INT||k.gpuType===Lc;if(k.isInterleavedBufferAttribute){let Z=k.data,vt=Z.stride,wt=k.offset;if(Z.isInstancedInterleavedBuffer){for(let Ct=0;Ct<P.locationSize;Ct++)p(P.location+Ct,Z.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ct=0;Ct<P.locationSize;Ct++)m(P.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ct=0;Ct<P.locationSize;Ct++)_(P.location+Ct,Y/P.locationSize,ft,V,vt*Q,(wt+Y/P.locationSize*Ct)*Q,G)}else{if(k.isInstancedBufferAttribute){for(let Z=0;Z<P.locationSize;Z++)p(P.location+Z,k.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Z=0;Z<P.locationSize;Z++)m(P.location+Z);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Z=0;Z<P.locationSize;Z++)_(P.location+Z,Y/P.locationSize,ft,V,Y*Q,Y/P.locationSize*Z*Q,G)}}else if(L!==void 0){let V=L[F];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(P.location,V);break;case 3:n.vertexAttrib3fv(P.location,V);break;case 4:n.vertexAttrib4fv(P.location,V);break;default:n.vertexAttrib1fv(P.location,V)}}}}v()}function M(){E();for(let T in i){let A=i[T];for(let R in A){let C=A[R];for(let B in C)h(C[B].object),delete C[B];delete A[R]}delete i[T]}}function S(T){if(i[T.id]===void 0)return;let A=i[T.id];for(let R in A){let C=A[R];for(let B in C)h(C[B].object),delete C[B];delete A[R]}delete i[T.id]}function w(T){for(let A in i){let R=i[A];if(R[T.id]===void 0)continue;let C=R[T.id];for(let B in C)h(C[B].object),delete C[B];delete R[T.id]}}function E(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Rv(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Pv(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==ii&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==vi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==yi&&!E)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function Iv(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Ti,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:i,_=v*4,y=p.clippingState||null;c.value=y,y=h(g,d,_,f);for(let M=0;M!==_;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Dv(n){let t=new WeakMap;function e(o,a){return a===Us?o.mapping=Vr:a===Ic&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Us||a===Ic)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var zs=4,Md=[.125,.215,.35,.446,.526,.582],Yr=20,rh=new $i,bd=new St,sh=null,oh=0,ah=0,ch=!1,qr=(1+Math.sqrt(5))/2,Os=1/qr,Sd=[new O(-qr,Os,0),new O(qr,Os,0),new O(-Os,0,qr),new O(Os,0,qr),new O(0,qr,-Os),new O(0,qr,Os),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Lv=new O,vl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Lv}=s;sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sh,oh,ah),this._renderer.xr.enabled=ch,t.scissorTest=!1,gl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:Ns,format:ii,colorSpace:Lr,depthBuffer:!1},r=wd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(s)),this._blurMaterial=Fv(s,t,e)}return r}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,rh)}_sceneToCubeUV(t,e,i,r,s){let c=new Ye(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(bd),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Yt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new xe(new Nn,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(bd),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;gl(r,y*M,_>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Vr||t.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;gl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,rh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sd[(r-s-1)%Sd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Yr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Yr;m>Yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yr}`);let p=[],v=0;for(let w=0;w<Yr;++w){let E=w/x,b=Math.exp(-E*E/2);p.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[r],M=3*y*(r>_-zs?r-_+zs:0),S=4*(this._cubeSize-y);gl(e,M,S,3*y,2*y),c.setRenderTarget(e),c.render(u,rh)}};function Uv(n){let t=[],e=[],i=[],r=n,s=n-zs+1+Md.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-zs?c=Md[o-n+zs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,E=S>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];v.set(b,x*g*S),_.set(d,m*g*S);let T=[S,S,S,S,S,S];y.set(T,p*g*S)}let M=new ee;M.setAttribute("position",new He(v,x)),M.setAttribute("uv",new He(_,m)),M.setAttribute("faceIndex",new He(y,p)),t.push(M),r>zs&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wd(n,t,e){let i=new gn(n,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Fv(n,t,e){let i=new Float32Array(Yr),r=new O(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Td(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ad(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Nv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Us||c===Ic,h=c===Vr||c===Gr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new vl(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new vl(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function kv(n,t,e,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],S=v[_+1],w=v[_+2];d.push(M,S,S,w,w,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,S=_+1,w=_+2;d.push(M,S,S,w,w,M)}}else return;let m=new(K0(d)?So:bo)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ov(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Vv(n,t,e){let i=new WeakMap,r=new ge;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*u),w=new _o(S,y,M,u);w.type=yi,w.needsUpdate=!0;let E=_*4;for(let T=0;T<u;T++){let A=m[T],R=p[T],C=v[T],B=y*M*4*T;for(let I=0;I<A.count;I++){let L=I*E;f===!0&&(r.fromBufferAttribute(A,I),S[B+L+0]=r.x,S[B+L+1]=r.y,S[B+L+2]=r.z,S[B+L+3]=0),g===!0&&(r.fromBufferAttribute(R,I),S[B+L+4]=r.x,S[B+L+5]=r.y,S[B+L+6]=r.z,S[B+L+7]=0),x===!0&&(r.fromBufferAttribute(C,I),S[B+L+8]=r.x,S[B+L+9]=r.y,S[B+L+10]=r.z,S[B+L+11]=C.itemSize===4?r.w:1)}}d={count:u,texture:w,size:new Ft(y,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Gv(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Xd=new vn,Ed=new Nr(1,1),qd=new _o,Yd=new Ka,Zd=new To,Cd=[],Rd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Dd=new Float32Array(4);function Gs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Cd[r];if(s===void 0&&(s=new Float32Array(r),Cd[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _l(n,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),hn(e,i)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Id.set(i),n.uniformMatrix3fv(this.addr,!1,Id),hn(e,i)}}function $v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),hn(e,i)}}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function ry(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ed.compareFunction=$0,s=Ed):s=Xd,e.setTexture2D(t||s,r)}function sy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Yd,r)}function oy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Zd,r)}function ay(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||qd,r)}function cy(n){switch(n){case 5126:return Hv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return $v;case 5124:case 35670:return jv;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Qv;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(n,t){n.uniform1fv(this.addr,t)}function hy(n,t){let e=Gs(t,this.size,2);n.uniform2fv(this.addr,e)}function uy(n,t){let e=Gs(t,this.size,3);n.uniform3fv(this.addr,e)}function fy(n,t){let e=Gs(t,this.size,4);n.uniform4fv(this.addr,e)}function dy(n,t){let e=Gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function py(n,t){let e=Gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function my(n,t){let e=Gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gy(n,t){n.uniform1iv(this.addr,t)}function xy(n,t){n.uniform2iv(this.addr,t)}function vy(n,t){n.uniform3iv(this.addr,t)}function yy(n,t){n.uniform4iv(this.addr,t)}function _y(n,t){n.uniform1uiv(this.addr,t)}function My(n,t){n.uniform2uiv(this.addr,t)}function by(n,t){n.uniform3uiv(this.addr,t)}function Sy(n,t){n.uniform4uiv(this.addr,t)}function wy(n,t,e){let i=this.cache,r=t.length,s=_l(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Xd,s[o])}function Ty(n,t,e){let i=this.cache,r=t.length,s=_l(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Yd,s[o])}function Ay(n,t,e){let i=this.cache,r=t.length,s=_l(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Zd,s[o])}function Ey(n,t,e){let i=this.cache,r=t.length,s=_l(e,r);ln(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||qd,s[o])}function Cy(n){switch(n){case 5126:return ly;case 35664:return hy;case 35665:return uy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return My;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ey}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Ld(n,t){n.seq.push(t),n.map[t.id]=t}function Ry(n,t,e){let i=n.name,r=i.length;for(lh.lastIndex=0;;){let s=lh.exec(i),o=lh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ld(e,l===void 0?new hh(a,n,t):new uh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new fh(a),Ld(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Ry(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ud(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Py=37297,Iy=0;function Dy(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fd=new he;function Ly(n){Se._getMatrix(Fd,Se.workingColorSpace,n);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case vo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Dy(n.getShaderSource(t),a)}else return s}function Uy(n,t){let e=Ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fy(n,t){let e;switch(t){case Jf:e="Linear";break;case Kf:e="Reinhard";break;case Qf:e="Cineon";break;case td:e="ACESFilmic";break;case nd:e="AgX";break;case id:e="Neutral";break;case ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new O;function Ny(){Se.getLuminanceCoefficients(xl);let n=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function ky(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Oy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $o(n){return n!==""}function Bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(zy,Gy)}var Vy=new Map;function Gy(n,t){let e=de[t];if(e===void 0){let i=Vy.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(n){return n.replace(Hy,Wy)}function Wy(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Go?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function qy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vr:case Gr:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(t="ENVMAP_MODE_REFRACTION"),t}function Zy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pc:t="ENVMAP_BLENDING_MULTIPLY";break;case $f:t="ENVMAP_BLENDING_MIX";break;case jf:t="ENVMAP_BLENDING_ADD";break}return t}function $y(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jy(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Xy(e),l=qy(e),h=Yy(e),u=Zy(e),d=$y(e),f=By(e),g=ky(s),x=r.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($o).join(`
`),p.length>0&&(p+=`
`)):(m=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?de.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($o).join(`
`)),o=dh(o),o=Bd(o,e),o=kd(o,e),a=dh(a),a=Bd(a,e),a=kd(a,e),o=Od(o),a=Od(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===j0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===j0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,M=Ud(r,r.VERTEX_SHADER,_),S=Ud(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,S),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(A){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(S)||"",I=R.trim(),L=C.trim(),F=B.trim(),P=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,S);else{let V=Nd(r,M,"vertex"),Y=Nd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||F==="")&&(k=!1);k&&(A.diagnostics={runnable:P,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}r.deleteShader(M),r.deleteShader(S),E=new Vs(r,x),b=Oy(r,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,Py)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Jy=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function Ky(n,t,e,i,r,s,o){let a=new Mo,c=new ph,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,T,A,R,C){let B=R.fog,I=C.geometry,L=b.isMeshStandardMaterial?R.environment:null,F=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),P=F&&F.mapping===Ho?F.image.height:null,k=g[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=V!==void 0?V.length:0,tt=0;I.morphAttributes.position!==void 0&&(tt=1),I.morphAttributes.normal!==void 0&&(tt=2),I.morphAttributes.color!==void 0&&(tt=3);let nt,ft,Q,G;if(k){let Gt=Ci[k];nt=Gt.vertexShader,ft=Gt.fragmentShader}else nt=b.vertexShader,ft=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);let Z=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),wt=C.isInstancedMesh===!0,Ct=C.isBatchedMesh===!0,se=!!b.map,Oe=!!b.matcap,H=!!F,z=!!b.aoMap,pt=!!b.lightMap,dt=!!b.bumpMap,gt=!!b.normalMap,ot=!!b.displacementMap,K=!!b.emissiveMap,at=!!b.metalnessMap,At=!!b.roughnessMap,xt=b.anisotropy>0,U=b.clearcoat>0,D=b.dispersion>0,q=b.iridescence>0,et=b.sheen>0,ut=b.transmission>0,rt=xt&&!!b.anisotropyMap,Ht=U&&!!b.clearcoatMap,mt=U&&!!b.clearcoatNormalMap,Dt=U&&!!b.clearcoatRoughnessMap,Lt=q&&!!b.iridescenceMap,Mt=q&&!!b.iridescenceThicknessMap,Tt=et&&!!b.sheenColorMap,Wt=et&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,bt=!!b.specularColorMap,Pt=!!b.specularIntensityMap,X=ut&&!!b.transmissionMap,yt=ut&&!!b.thicknessMap,Et=!!b.gradientMap,_t=!!b.alphaMap,ct=b.alphaTest>0,ht=!!b.alphaHash,Zt=!!b.extensions,ie=Qi;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ie=n.toneMapping);let kt={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ft,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&C._colorsTexture!==null,instancing:wt,instancingColor:wt&&C.instanceColor!==null,instancingMorph:wt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Lr,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:Oe,envMap:H,envMapMode:H&&F.mapping,envMapCubeUVHeight:P,aoMap:z,lightMap:pt,bumpMap:dt,normalMap:gt,displacementMap:d&&ot,emissiveMap:K,normalMapObjectSpace:gt&&b.normalMapType===ad,normalMapTangentSpace:gt&&b.normalMapType===pl,metalnessMap:at,roughnessMap:At,anisotropy:xt,anisotropyMap:rt,clearcoat:U,clearcoatMap:Ht,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:D,iridescence:q,iridescenceMap:Lt,iridescenceThicknessMap:Mt,sheen:et,sheenColorMap:Tt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:bt,specularIntensityMap:Pt,transmission:ut,transmissionMap:X,thicknessMap:yt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:_t,alphaTest:ct,alphaHash:ht,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:z&&x(b.aoMap.channel),lightMapUv:pt&&x(b.lightMap.channel),bumpMapUv:dt&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:ot&&x(b.displacementMap.channel),emissiveMapUv:K&&x(b.emissiveMap.channel),metalnessMapUv:at&&x(b.metalnessMap.channel),roughnessMapUv:At&&x(b.roughnessMap.channel),anisotropyMapUv:rt&&x(b.anisotropyMap.channel),clearcoatMapUv:Ht&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ut&&x(b.specularMap.channel),specularColorMapUv:bt&&x(b.specularColorMap.channel),specularIntensityMapUv:Pt&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:yt&&x(b.thicknessMap.channel),alphaMapUv:_t&&x(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||xt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(se||_t),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:tt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:K&&b.emissiveMap.isVideoTexture===!0&&Se.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(v(T,b),_(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function v(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function _(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let T=g[b.type],A;if(T){let R=Ci[T];A=vd.clone(R.uniforms)}else A=b.uniforms;return A}function M(b,T){let A;for(let R=0,C=h.length;R<C;R++){let B=h[R];if(B.cacheKey===T){A=B,++A.usedTimes;break}}return A===void 0&&(A=new jy(n,T,b,s),h.push(A)),A}function S(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function Qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function t_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Vd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||t_),i.length>1&&i.sort(d||Vd),r.length>1&&r.sort(d||Vd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function e_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Gd,n.set(i,[o])):r>=s.length?(o=new Gd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function n_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new St};break;case"SpotLight":e={position:new O,direction:new O,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function i_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var r_=0;function s_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function o_(n){let t=new n_,e=i_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new Qt,o=new Qt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,M=0,S=0,w=0;l.sort(s_);for(let b=0,T=l.length;b<T;b++){let A=l[b],R=A.color,C=A.intensity,B=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*C,u+=R.g*C,d+=R.b*C;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],C);w++}else if(A.isDirectionalLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let F=A.shadow,P=e.get(A);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=A.shadow.matrix,v++}i.directional[f]=L,f++}else if(A.isSpotLight){let L=t.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=B,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[x]=L;let F=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,F.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=F.matrix,A.castShadow){let P=e.get(A);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=I,y++}x++}else if(A.isRectAreaLight){let L=t.get(A);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=L,m++}else if(A.isPointLight){let L=t.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let F=A.shadow,P=e.get(A);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,P.shadowCameraNear=F.camera.near,P.shadowCameraFar=F.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=A.shadow.matrix,_++}i.point[g]=L,g++}else if(A.isHemisphereLight){let L=t.get(A);L.skyColor.copy(A.color).multiplyScalar(C),L.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=w,i.version=r_++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Hd(n){let t=new o_(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function a_(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Hd(n),t.set(r,[a])):s>=o.length?(a=new Hd(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`;function h_(n,t,e){let i=new Bn,r=new Ft,s=new Ft,o=new ge,a=new uc({depthPacking:od}),c=new fc,l={},h=e.maxTextureSize,u={[Yi]:yn,[yn]:Yi,[jt]:jt},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:c_,fragmentShader:l_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(S,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ji),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==Ai&&this.type===Ai,B=p===Ai&&this.type!==Ai;for(let I=0,L=S.length;I<L;I++){let F=S[I],P=F.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let k=P.getFrameExtents();if(r.multiply(k),s.copy(P.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/k.x),r.x=s.x*k.x,P.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/k.y),r.y=s.y*k.y,P.mapSize.y=s.y)),P.map===null||C===!0||B===!0){let Y=this.type!==Ai?{minFilter:bn,magFilter:bn}:{};P.map!==null&&P.map.dispose(),P.map=new gn(r.x,r.y,Y),P.map.texture.name=F.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let V=P.getViewportCount();for(let Y=0;Y<V;Y++){let tt=P.getViewport(Y);o.set(s.x*tt.x,s.y*tt.y,s.x*tt.z,s.y*tt.w),R.viewport(o),P.updateMatrices(F,Y),i=P.getFrustum(),y(w,E,P.camera,F,this.type)}P.isPointLightShadow!==!0&&this.type===Ai&&v(P,E),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,T,A)};function v(S,w){let E=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,E,f,x,null)}function _(S,w,E,b){let T=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=E.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=T.uuid,C=w.uuid,B=l[R];B===void 0&&(B={},l[R]=B);let I=B[C];I===void 0&&(I=T.clone(),B[C]=I,w.addEventListener("dispose",M)),T=I}if(T.visible=w.visible,T.wireframe=w.wireframe,b===Ai?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:u[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=n.properties.get(T);R.light=E}return T}function y(S,w,E,b,T){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Ai)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let C=t.update(S),B=S.material;if(Array.isArray(B)){let I=C.groups;for(let L=0,F=I.length;L<F;L++){let P=I[L],k=B[P.materialIndex];if(k&&k.visible){let V=_(S,k,b,T);S.onBeforeShadow(n,S,w,E,C,V,P),n.renderBufferDirect(E,null,C,V,S,P),S.onAfterShadow(n,S,w,E,C,V,P)}}}else if(B.visible){let I=_(S,B,b,T);S.onBeforeShadow(n,S,w,E,C,I,null),n.renderBufferDirect(E,null,C,I,S,null),S.onAfterShadow(n,S,w,E,C,I,null)}}let R=S.children;for(let C=0,B=R.length;C<B;C++)y(R[C],w,E,b,T)}function M(S){S.target.removeEventListener("dispose",M);for(let E in l){let b=l[E],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var u_={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[Dr]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:Dr};function f_(n,t){function e(){let X=!1,yt=new ge,Et=null,_t=new ge(0,0,0,0);return{setMask:function(ct){Et!==ct&&!X&&(n.colorMask(ct,ct,ct,ct),Et=ct)},setLocked:function(ct){X=ct},setClear:function(ct,ht,Zt,ie,kt){kt===!0&&(ct*=ie,ht*=ie,Zt*=ie),yt.set(ct,ht,Zt,ie),_t.equals(yt)===!1&&(n.clearColor(ct,ht,Zt,ie),_t.copy(yt))},reset:function(){X=!1,Et=null,_t.set(-1,0,0,0)}}}function i(){let X=!1,yt=!1,Et=null,_t=null,ct=null;return{setReversed:function(ht){if(yt!==ht){let Zt=t.get("EXT_clip_control");ht?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),yt=ht;let ie=ct;ct=null,this.setClear(ie)}},getReversed:function(){return yt},setTest:function(ht){ht?Z(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(ht){Et!==ht&&!X&&(n.depthMask(ht),Et=ht)},setFunc:function(ht){if(yt&&(ht=u_[ht]),_t!==ht){switch(ht){case Sc:n.depthFunc(n.NEVER);break;case wc:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Ec:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=ht}},setLocked:function(ht){X=ht},setClear:function(ht){ct!==ht&&(yt&&(ht=1-ht),n.clearDepth(ht),ct=ht)},reset:function(){X=!1,Et=null,_t=null,ct=null,yt=!1}}}function r(){let X=!1,yt=null,Et=null,_t=null,ct=null,ht=null,Zt=null,ie=null,kt=null;return{setTest:function(Gt){X||(Gt?Z(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Gt){yt!==Gt&&!X&&(n.stencilMask(Gt),yt=Gt)},setFunc:function(Gt,le,ze){(Et!==Gt||_t!==le||ct!==ze)&&(n.stencilFunc(Gt,le,ze),Et=Gt,_t=le,ct=ze)},setOp:function(Gt,le,ze){(ht!==Gt||Zt!==le||ie!==ze)&&(n.stencilOp(Gt,le,ze),ht=Gt,Zt=le,ie=ze)},setLocked:function(Gt){X=Gt},setClear:function(Gt){kt!==Gt&&(n.clearStencil(Gt),kt=Gt)},reset:function(){X=!1,yt=null,Et=null,_t=null,ct=null,ht=null,Zt=null,ie=null,kt=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,S=null,w=new St(0,0,0),E=0,b=!1,T=null,A=null,R=null,C=null,B=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(P)[1]),L=F>=1):P.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),L=F>=2);let k=null,V={},Y=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),nt=new ge().fromArray(Y),ft=new ge().fromArray(tt);function Q(X,yt,Et,_t){let ct=new Uint8Array(4),ht=n.createTexture();n.bindTexture(X,ht),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<Et;Zt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(yt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return ht}let G={};G[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Dr),dt(!1),gt(k0),Z(n.CULL_FACE),z(Ji);function Z(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function vt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function wt(X,yt){return u[X]!==yt?(n.bindFramebuffer(X,yt),u[X]=yt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=yt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ct(X,yt){let Et=f,_t=!1;if(X){Et=d.get(yt),Et===void 0&&(Et=[],d.set(yt,Et));let ct=X.textures;if(Et.length!==ct.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Zt=ct.length;ht<Zt;ht++)Et[ht]=n.COLOR_ATTACHMENT0+ht;Et.length=ct.length,_t=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,_t=!0);_t&&n.drawBuffers(Et)}function se(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let Oe={[dr]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Lf]:n.FUNC_REVERSE_SUBTRACT};Oe[Uf]=n.MIN,Oe[Ff]=n.MAX;let H={[Nf]:n.ZERO,[Bf]:n.ONE,[kf]:n.SRC_COLOR,[qa]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[Vf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function z(X,yt,Et,_t,ct,ht,Zt,ie,kt,Gt){if(X===Ji){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(Z(n.BLEND),x=!0),X!==If){if(X!==m||Gt!==b){if((p!==dr||y!==dr)&&(n.blendEquation(n.FUNC_ADD),p=dr,y=dr),Gt)switch(X){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ki:n.blendFunc(n.ONE,n.ONE);break;case O0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case z0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case O0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,_=null,M=null,S=null,w.set(0,0,0),E=0,m=X,b=Gt}return}ct=ct||yt,ht=ht||Et,Zt=Zt||_t,(yt!==p||ct!==y)&&(n.blendEquationSeparate(Oe[yt],Oe[ct]),p=yt,y=ct),(Et!==v||_t!==_||ht!==M||Zt!==S)&&(n.blendFuncSeparate(H[Et],H[_t],H[ht],H[Zt]),v=Et,_=_t,M=ht,S=Zt),(ie.equals(w)===!1||kt!==E)&&(n.blendColor(ie.r,ie.g,ie.b,kt),w.copy(ie),E=kt),m=X,b=!1}function pt(X,yt){X.side===jt?vt(n.CULL_FACE):Z(n.CULL_FACE);let Et=X.side===yn;yt&&(Et=!Et),dt(Et),X.blending===Ir&&X.transparent===!1?z(Ji):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let _t=X.stencilWrite;a.setTest(_t),_t&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),K(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(X){T!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),T=X)}function gt(X){X!==Cf?(Z(n.CULL_FACE),X!==A&&(X===k0?n.cullFace(n.BACK):X===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),A=X}function ot(X){X!==R&&(L&&n.lineWidth(X),R=X)}function K(X,yt,Et){X?(Z(n.POLYGON_OFFSET_FILL),(C!==yt||B!==Et)&&(n.polygonOffset(yt,Et),C=yt,B=Et)):vt(n.POLYGON_OFFSET_FILL)}function at(X){X?Z(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function At(X){X===void 0&&(X=n.TEXTURE0+I-1),k!==X&&(n.activeTexture(X),k=X)}function xt(X,yt,Et){Et===void 0&&(k===null?Et=n.TEXTURE0+I-1:Et=k);let _t=V[Et];_t===void 0&&(_t={type:void 0,texture:void 0},V[Et]=_t),(_t.type!==X||_t.texture!==yt)&&(k!==Et&&(n.activeTexture(Et),k=Et),n.bindTexture(X,yt||G[X]),_t.type=X,_t.texture=yt)}function U(){let X=V[k];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(X){nt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),nt.copy(X))}function Wt(X){ft.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ft.copy(X))}function Ut(X,yt){let Et=l.get(yt);Et===void 0&&(Et=new WeakMap,l.set(yt,Et));let _t=Et.get(X);_t===void 0&&(_t=n.getUniformBlockIndex(yt,X.name),Et.set(X,_t))}function bt(X,yt){let _t=l.get(yt).get(X);c.get(yt)!==_t&&(n.uniformBlockBinding(yt,_t,X.__bindingPointIndex),c.set(yt,_t))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},k=null,V={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,S=null,w=new St(0,0,0),E=0,b=!1,T=null,A=null,R=null,C=null,B=null,nt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:vt,bindFramebuffer:wt,drawBuffers:Ct,useProgram:se,setBlending:z,setMaterial:pt,setFlipSided:dt,setCullFace:gt,setLineWidth:ot,setPolygonOffset:K,setScissorTest:at,activeTexture:At,bindTexture:xt,unbindTexture:U,compressedTexImage2D:D,compressedTexImage3D:q,texImage2D:Lt,texImage3D:Mt,updateUBOMapping:Ut,uniformBlockBinding:bt,texStorage2D:mt,texStorage3D:Dt,texSubImage2D:et,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ht,scissor:Tt,viewport:Wt,reset:Pt}}function d_(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,D){return f?new OffscreenCanvas(U,D):As("canvas")}function x(U,D,q){let et=1,ut=xt(U);if((ut.width>q||ut.height>q)&&(et=q/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let rt=Math.floor(et*ut.width),Ht=Math.floor(et*ut.height);u===void 0&&(u=g(rt,Ht));let mt=D?g(rt,Ht):u;return mt.width=rt,mt.height=Ht,mt.getContext("2d").drawImage(U,0,0,rt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+Ht+")."),mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,D,q,et,ut=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let rt=D;if(D===n.RED&&(q===n.FLOAT&&(rt=n.R32F),q===n.HALF_FLOAT&&(rt=n.R16F),q===n.UNSIGNED_BYTE&&(rt=n.R8)),D===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.R8UI),q===n.UNSIGNED_SHORT&&(rt=n.R16UI),q===n.UNSIGNED_INT&&(rt=n.R32UI),q===n.BYTE&&(rt=n.R8I),q===n.SHORT&&(rt=n.R16I),q===n.INT&&(rt=n.R32I)),D===n.RG&&(q===n.FLOAT&&(rt=n.RG32F),q===n.HALF_FLOAT&&(rt=n.RG16F),q===n.UNSIGNED_BYTE&&(rt=n.RG8)),D===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RG8UI),q===n.UNSIGNED_SHORT&&(rt=n.RG16UI),q===n.UNSIGNED_INT&&(rt=n.RG32UI),q===n.BYTE&&(rt=n.RG8I),q===n.SHORT&&(rt=n.RG16I),q===n.INT&&(rt=n.RG32I)),D===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),q===n.UNSIGNED_INT&&(rt=n.RGB32UI),q===n.BYTE&&(rt=n.RGB8I),q===n.SHORT&&(rt=n.RGB16I),q===n.INT&&(rt=n.RGB32I)),D===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),q===n.UNSIGNED_INT&&(rt=n.RGBA32UI),q===n.BYTE&&(rt=n.RGBA8I),q===n.SHORT&&(rt=n.RGBA16I),q===n.INT&&(rt=n.RGBA32I)),D===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),D===n.RGBA){let Ht=ut?vo:Se.getTransfer(et);q===n.FLOAT&&(rt=n.RGBA32F),q===n.HALF_FLOAT&&(rt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(rt=Ht===Pe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(U,D){let q;return U?D===null||D===Ei||D===Bs?q=n.DEPTH24_STENCIL8:D===yi?q=n.DEPTH32F_STENCIL8:D===Fs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Ei||D===Bs?q=n.DEPTH_COMPONENT24:D===yi?q=n.DEPTH_COMPONENT32F:D===Fs&&(q=n.DEPTH_COMPONENT16),q}function M(U,D){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==Ie?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function S(U){let D=U.target;D.removeEventListener("dispose",S),E(D),D.isVideoTexture&&h.delete(D)}function w(U){let D=U.target;D.removeEventListener("dispose",w),T(D)}function E(U){let D=i.get(U);if(D.__webglInit===void 0)return;let q=U.source,et=d.get(q);if(et){let ut=et[D.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(U),Object.keys(et).length===0&&d.delete(q)}i.remove(U)}function b(U){let D=i.get(U);n.deleteTexture(D.__webglTexture);let q=U.source,et=d.get(q);delete et[D.__cacheKey],o.memory.textures--}function T(U){let D=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(D.__webglFramebuffer[et]))for(let ut=0;ut<D.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(D.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(D.__webglFramebuffer[et]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[et])}else{if(Array.isArray(D.__webglFramebuffer))for(let et=0;et<D.__webglFramebuffer.length;et++)n.deleteFramebuffer(D.__webglFramebuffer[et]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let et=0;et<D.__webglColorRenderbuffer.length;et++)D.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[et]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let q=U.textures;for(let et=0,ut=q.length;et<ut;et++){let rt=i.get(q[et]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(q[et])}i.remove(U)}let A=0;function R(){A=0}function C(){let U=A;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),A+=1,U}function B(U){let D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function I(U,D){let q=i.get(U);if(U.isVideoTexture&&at(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let et=U.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,U,D);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+D)}function L(U,D){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){G(q,U,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+D)}function F(U,D){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){G(q,U,D);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+D)}function P(U,D){let q=i.get(U);if(U.version>0&&q.__version!==U.version){Z(q,U,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+D)}let k={[en]:n.REPEAT,[fr]:n.CLAMP_TO_EDGE,[Ss]:n.MIRRORED_REPEAT},V={[bn]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[Ie]:n.LINEAR,[Dc]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},Y={[cd]:n.NEVER,[pd]:n.ALWAYS,[ld]:n.LESS,[$0]:n.LEQUAL,[hd]:n.EQUAL,[dd]:n.GEQUAL,[ud]:n.GREATER,[fd]:n.NOTEQUAL};function tt(U,D){if(D.type===yi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Ie||D.magFilter===Dc||D.magFilter===Wo||D.magFilter===An||D.minFilter===Ie||D.minFilter===Dc||D.minFilter===Wo||D.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,k[D.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,k[D.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,k[D.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,V[D.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Y[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===bn||D.minFilter!==Wo&&D.minFilter!==An||D.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function nt(U,D){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",S));let et=D.source,ut=d.get(et);ut===void 0&&(ut={},d.set(et,ut));let rt=B(D);if(rt!==U.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[rt].usedTimes++;let Ht=ut[U.__cacheKey];Ht!==void 0&&(ut[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&b(D)),U.__cacheKey=rt,U.__webglTexture=ut[rt].texture}return q}function ft(U,D,q){return Math.floor(Math.floor(U/q)/D)}function Q(U,D,q,et){let rt=U.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,q,et,D.data);else{rt.sort((Mt,Tt)=>Mt.start-Tt.start);let Ht=0;for(let Mt=1;Mt<rt.length;Mt++){let Tt=rt[Ht],Wt=rt[Mt],Ut=Tt.start+Tt.count,bt=ft(Wt.start,D.width,4),Pt=ft(Tt.start,D.width,4);Wt.start<=Ut+1&&bt===Pt&&ft(Wt.start+Wt.count-1,D.width,4)===bt?Tt.count=Math.max(Tt.count,Wt.start+Wt.count-Tt.start):(++Ht,rt[Ht]=Wt)}rt.length=Ht+1;let mt=n.getParameter(n.UNPACK_ROW_LENGTH),Dt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let Mt=0,Tt=rt.length;Mt<Tt;Mt++){let Wt=rt[Mt],Ut=Math.floor(Wt.start/4),bt=Math.ceil(Wt.count/4),Pt=Ut%D.width,X=Math.floor(Ut/D.width),yt=bt,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,Pt,X,yt,Et,q,et,D.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function G(U,D,q){let et=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(et=n.TEXTURE_3D);let ut=nt(U,D),rt=D.source;e.bindTexture(et,U.__webglTexture,n.TEXTURE0+q);let Ht=i.get(rt);if(rt.version!==Ht.__version||ut===!0){e.activeTexture(n.TEXTURE0+q);let mt=Se.getPrimaries(Se.workingColorSpace),Dt=D.colorSpace===tr?null:Se.getPrimaries(D.colorSpace),Lt=D.colorSpace===tr||mt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Mt=x(D.image,!1,r.maxTextureSize);Mt=At(D,Mt);let Tt=s.convert(D.format,D.colorSpace),Wt=s.convert(D.type),Ut=_(D.internalFormat,Tt,Wt,D.colorSpace,D.isVideoTexture);tt(et,D);let bt,Pt=D.mipmaps,X=D.isVideoTexture!==!0,yt=Ht.__version===void 0||ut===!0,Et=rt.dataReady,_t=M(D,Mt);if(D.isDepthTexture)Ut=y(D.format===ks,D.type),yt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Ut,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,Tt,Wt,null));else if(D.isDataTexture)if(Pt.length>0){X&&yt&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,Pt[0].width,Pt[0].height);for(let ct=0,ht=Pt.length;ct<ht;ct++)bt=Pt[ct],X?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,Tt,Wt,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,Tt,Wt,bt.data);D.generateMipmaps=!1}else X?(yt&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,Mt.width,Mt.height),Et&&Q(D,Mt,Tt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,Tt,Wt,Mt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){X&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Ut,Pt[0].width,Pt[0].height,Mt.depth);for(let ct=0,ht=Pt.length;ct<ht;ct++)if(bt=Pt[ct],D.format!==ii)if(Tt!==null)if(X){if(Et)if(D.layerUpdates.size>0){let Zt=ih(bt.width,bt.height,D.format,D.type);for(let ie of D.layerUpdates){let kt=bt.data.subarray(ie*Zt/bt.data.BYTES_PER_ELEMENT,(ie+1)*Zt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,ie,bt.width,bt.height,1,Tt,kt)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,Mt.depth,Tt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ut,bt.width,bt.height,Mt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,Mt.depth,Tt,Wt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ut,bt.width,bt.height,Mt.depth,0,Tt,Wt,bt.data)}else{X&&yt&&e.texStorage2D(n.TEXTURE_2D,_t,Ut,Pt[0].width,Pt[0].height);for(let ct=0,ht=Pt.length;ct<ht;ct++)bt=Pt[ct],D.format!==ii?Tt!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,Tt,Wt,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,Tt,Wt,bt.data)}else if(D.isDataArrayTexture)if(X){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Ut,Mt.width,Mt.height,Mt.depth),Et)if(D.layerUpdates.size>0){let ct=ih(Mt.width,Mt.height,D.format,D.type);for(let ht of D.layerUpdates){let Zt=Mt.data.subarray(ht*ct/Mt.data.BYTES_PER_ELEMENT,(ht+1)*ct/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,Mt.width,Mt.height,1,Tt,Wt,Zt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Wt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,Mt.width,Mt.height,Mt.depth,0,Tt,Wt,Mt.data);else if(D.isData3DTexture)X?(yt&&e.texStorage3D(n.TEXTURE_3D,_t,Ut,Mt.width,Mt.height,Mt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Wt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,Mt.width,Mt.height,Mt.depth,0,Tt,Wt,Mt.data);else if(D.isFramebufferTexture){if(yt)if(X)e.texStorage2D(n.TEXTURE_2D,_t,Ut,Mt.width,Mt.height);else{let ct=Mt.width,ht=Mt.height;for(let Zt=0;Zt<_t;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Ut,ct,ht,0,Tt,Wt,null),ct>>=1,ht>>=1}}else if(Pt.length>0){if(X&&yt){let ct=xt(Pt[0]);e.texStorage2D(n.TEXTURE_2D,_t,Ut,ct.width,ct.height)}for(let ct=0,ht=Pt.length;ct<ht;ct++)bt=Pt[ct],X?Et&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Tt,Wt,bt):e.texImage2D(n.TEXTURE_2D,ct,Ut,Tt,Wt,bt);D.generateMipmaps=!1}else if(X){if(yt){let ct=xt(Mt);e.texStorage2D(n.TEXTURE_2D,_t,Ut,ct.width,ct.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Wt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Tt,Wt,Mt);m(D)&&p(et),Ht.__version=rt.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function Z(U,D,q){if(D.image.length!==6)return;let et=nt(U,D),ut=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+q);let rt=i.get(ut);if(ut.version!==rt.__version||et===!0){e.activeTexture(n.TEXTURE0+q);let Ht=Se.getPrimaries(Se.workingColorSpace),mt=D.colorSpace===tr?null:Se.getPrimaries(D.colorSpace),Dt=D.colorSpace===tr||Ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Lt=D.isCompressedTexture||D.image[0].isCompressedTexture,Mt=D.image[0]&&D.image[0].isDataTexture,Tt=[];for(let ht=0;ht<6;ht++)!Lt&&!Mt?Tt[ht]=x(D.image[ht],!0,r.maxCubemapSize):Tt[ht]=Mt?D.image[ht].image:D.image[ht],Tt[ht]=At(D,Tt[ht]);let Wt=Tt[0],Ut=s.convert(D.format,D.colorSpace),bt=s.convert(D.type),Pt=_(D.internalFormat,Ut,bt,D.colorSpace),X=D.isVideoTexture!==!0,yt=rt.__version===void 0||et===!0,Et=ut.dataReady,_t=M(D,Wt);tt(n.TEXTURE_CUBE_MAP,D);let ct;if(Lt){X&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,Wt.width,Wt.height);for(let ht=0;ht<6;ht++){ct=Tt[ht].mipmaps;for(let Zt=0;Zt<ct.length;Zt++){let ie=ct[Zt];D.format!==ii?Ut!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ie.width,ie.height,Ut,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,Pt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,0,0,ie.width,ie.height,Ut,bt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt,Pt,ie.width,ie.height,0,Ut,bt,ie.data)}}}else{if(ct=D.mipmaps,X&&yt){ct.length>0&&_t++;let ht=xt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Pt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Mt){X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Tt[ht].width,Tt[ht].height,Ut,bt,Tt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Pt,Tt[ht].width,Tt[ht].height,0,Ut,bt,Tt[ht].data);for(let Zt=0;Zt<ct.length;Zt++){let kt=ct[Zt].image[ht].image;X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,kt.width,kt.height,Ut,bt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,Pt,kt.width,kt.height,0,Ut,bt,kt.data)}}else{X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ut,bt,Tt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Pt,Ut,bt,Tt[ht]);for(let Zt=0;Zt<ct.length;Zt++){let ie=ct[Zt];X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,0,0,Ut,bt,ie.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Zt+1,Pt,Ut,bt,ie.image[ht])}}}m(D)&&p(n.TEXTURE_CUBE_MAP),rt.__version=ut.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function vt(U,D,q,et,ut,rt){let Ht=s.convert(q.format,q.colorSpace),mt=s.convert(q.type),Dt=_(q.internalFormat,Ht,mt,q.colorSpace),Lt=i.get(D),Mt=i.get(q);if(Mt.__renderTarget=D,!Lt.__hasExternalTextures){let Tt=Math.max(1,D.width>>rt),Wt=Math.max(1,D.height>>rt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Dt,Tt,Wt,D.depth,0,Ht,mt,null):e.texImage2D(ut,rt,Dt,Tt,Wt,0,Ht,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),K(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ut,Mt.__webglTexture,0,ot(D)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ut,Mt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(U,D,q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),D.depthBuffer){let et=D.depthTexture,ut=et&&et.isDepthTexture?et.type:null,rt=y(D.stencilBuffer,ut),Ht=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=ot(D);K(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,rt,D.width,D.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,rt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,rt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,U)}else{let et=D.textures;for(let ut=0;ut<et.length;ut++){let rt=et[ut],Ht=s.convert(rt.format,rt.colorSpace),mt=s.convert(rt.type),Dt=_(rt.internalFormat,Ht,mt,rt.colorSpace),Lt=ot(D);q&&K(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Dt,D.width,D.height):K(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Dt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(D.depthTexture);et.__renderTarget=D,(!et.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let ut=et.__webglTexture,rt=ot(D);if(D.depthTexture.format===ws)K(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(D.depthTexture.format===ks)K(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function se(U){let D=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){let et=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),et){let ut=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),D.__depthDisposeCallback=ut}D.__boundDepthTexture=et}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let et=U.texture.mipmaps;et&&et.length>0?Ct(D.__webglFramebuffer[0],U):Ct(D.__webglFramebuffer,U)}else if(q){D.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[et]),D.__webglDepthbuffer[et]===void 0)D.__webglDepthbuffer[et]=n.createRenderbuffer(),wt(D.__webglDepthbuffer[et],U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,rt)}}else{let et=U.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),wt(D.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(U,D,q){let et=i.get(U);D!==void 0&&vt(et.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&se(U)}function H(U){let D=U.texture,q=i.get(U),et=i.get(D);U.addEventListener("dispose",w);let ut=U.textures,rt=U.isWebGLCubeRenderTarget===!0,Ht=ut.length>1;if(Ht||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=D.version,o.memory.textures++),rt){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Dt=0;Dt<D.mipmaps.length;Dt++)q.__webglFramebuffer[mt][Dt]=n.createFramebuffer()}else q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<D.mipmaps.length;mt++)q.__webglFramebuffer[mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let mt=0,Dt=ut.length;mt<Dt;mt++){let Lt=i.get(ut[mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&K(U)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){let Dt=ut[mt];q.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);let Lt=s.convert(Dt.format,Dt.colorSpace),Mt=s.convert(Dt.type),Tt=_(Dt.internalFormat,Lt,Mt,Dt.colorSpace,U.isXRRenderTarget===!0),Wt=ot(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Tt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),tt(n.TEXTURE_CUBE_MAP,D);for(let mt=0;mt<6;mt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Dt=0;Dt<D.mipmaps.length;Dt++)vt(q.__webglFramebuffer[mt][Dt],U,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Dt);else vt(q.__webglFramebuffer[mt],U,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(D)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let mt=0,Dt=ut.length;mt<Dt;mt++){let Lt=ut[mt],Mt=i.get(Lt),Tt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Tt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Mt.__webglTexture),tt(Tt,Lt),vt(q.__webglFramebuffer,U,Lt,n.COLOR_ATTACHMENT0+mt,Tt,0),m(Lt)&&p(Tt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,et.__webglTexture),tt(mt,D),D.mipmaps&&D.mipmaps.length>0)for(let Dt=0;Dt<D.mipmaps.length;Dt++)vt(q.__webglFramebuffer[Dt],U,D,n.COLOR_ATTACHMENT0,mt,Dt);else vt(q.__webglFramebuffer,U,D,n.COLOR_ATTACHMENT0,mt,0);m(D)&&p(mt),e.unbindTexture()}U.depthBuffer&&se(U)}function z(U){let D=U.textures;for(let q=0,et=D.length;q<et;q++){let ut=D[q];if(m(ut)){let rt=v(U),Ht=i.get(ut).__webglTexture;e.bindTexture(rt,Ht),p(rt),e.unbindTexture()}}}let pt=[],dt=[];function gt(U){if(U.samples>0){if(K(U)===!1){let D=U.textures,q=U.width,et=U.height,ut=n.COLOR_BUFFER_BIT,rt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(U),mt=D.length>1;if(mt)for(let Lt=0;Lt<D.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Dt=U.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Lt=0;Lt<D.length;Lt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);let Mt=i.get(D[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,q,et,0,0,q,et,ut,n.NEAREST),c===!0&&(pt.length=0,dt.length=0,pt.push(n.COLOR_ATTACHMENT0+Lt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(pt.push(rt),dt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Lt=0;Lt<D.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);let Mt=i.get(D[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let D=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function ot(U){return Math.min(r.maxSamples,U.samples)}function K(U){let D=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function at(U){let D=o.render.frame;h.get(U)!==D&&(h.set(U,D),U.update())}function At(U,D){let q=U.colorSpace,et=U.format,ut=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Lr&&q!==tr&&(Se.getTransfer(q)===Pe?(et!==ii||ut!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),D}function xt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=P,this.rebindTextures=Oe,this.setupRenderTarget=H,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=K}function p_(n,t){function e(i,r=tr){let s,o=Se.getTransfer(r);if(i===vi)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===W0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===G0)return n.BYTE;if(i===H0)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Ns)return n.HALF_FLOAT;if(i===q0)return n.ALPHA;if(i===Y0)return n.RGB;if(i===ii)return n.RGBA;if(i===ws)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Nc)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Z0)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Xo||i===qo||i===Yo||i===Zo)if(o===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Vc||i===Gc||i===Hc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wc||i===Xc)return o===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yc||i===Zc||i===$c||i===jc||i===Jc||i===Kc||i===Qc||i===tl||i===el||i===nl||i===il||i===rl||i===sl||i===ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===cl||i===ll)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===al)return o===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===fl||i===dl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===hl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Zi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new gh,p={},v=e.getContextAttributes(),_=null,y=null,M=[],S=[],w=new Ft,E=null,b=new Ye;b.viewport=new ge;let T=new Ye;T.viewport=new ge;let A=[b,T],R=new bc,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=M[G];return Z===void 0&&(Z=new Rs,M[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=M[G];return Z===void 0&&(Z=new Rs,M[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=M[G];return Z===void 0&&(Z=new Rs,M[G]=Z),Z.getHandSpace()};function I(G){let Z=S.indexOf(G.inputSource);if(Z===-1)return;let vt=M[Z];vt!==void 0&&(vt.update(G.inputSource,G.frame,l||o),vt.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",F);for(let G=0;G<M.length;G++){let Z=S[G];Z!==null&&(S[G]=null,M[G].disconnect(Z))}C=null,B=null,m.reset();for(let G in p)delete p[G];t.setRenderTarget(_),f=null,d=null,u=null,r=null,y=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",L),r.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,Ct=null;v.depth&&(Ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?ks:ws,wt=v.stencil?Bs:Ei);let se={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(se),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:ii,type:vi,depthTexture:new Nr(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(G){for(let Z=0;Z<G.removed.length;Z++){let vt=G.removed[Z],wt=S.indexOf(vt);wt>=0&&(S[wt]=null,M[wt].disconnect(vt))}for(let Z=0;Z<G.added.length;Z++){let vt=G.added[Z],wt=S.indexOf(vt);if(wt===-1){for(let se=0;se<M.length;se++)if(se>=S.length){S.push(vt),wt=se;break}else if(S[se]===null){S[se]=vt,wt=se;break}if(wt===-1)break}let Ct=M[wt];Ct&&Ct.connect(vt)}}let P=new O,k=new O;function V(G,Z,vt){P.setFromMatrixPosition(Z.matrixWorld),k.setFromMatrixPosition(vt.matrixWorld);let wt=P.distanceTo(k),Ct=Z.projectionMatrix.elements,se=vt.projectionMatrix.elements,Oe=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),z=(Ct[9]+1)/Ct[5],pt=(Ct[9]-1)/Ct[5],dt=(Ct[8]-1)/Ct[0],gt=(se[8]+1)/se[0],ot=Oe*dt,K=Oe*gt,at=wt/(-dt+gt),At=at*-dt;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(At),G.translateZ(at),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ct[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let xt=Oe+at,U=H+at,D=ot-At,q=K+(wt-At),et=z*H/U*xt,ut=pt*H/U*xt;G.projectionMatrix.makePerspective(D,q,et,ut,xt,U),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Y(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let Z=G.near,vt=G.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),R.near=T.near=b.near=Z,R.far=T.far=b.far=vt,(C!==R.near||B!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,B=R.far),R.layers.mask=G.layers.mask|6,b.layers.mask=R.layers.mask&3,T.layers.mask=R.layers.mask&5;let wt=G.parent,Ct=R.cameras;Y(R,wt);for(let se=0;se<Ct.length;se++)Y(Ct[se],wt);Ct.length===2?V(R,b,T):R.projectionMatrix.copy(b.projectionMatrix),tt(G,R,wt)};function tt(G,Z,vt){vt===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(vt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ts*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(G){return p[G]};let nt=null;function ft(G,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let wt=!1;vt.length!==R.cameras.length&&(R.cameras.length=0,wt=!0);for(let H=0;H<vt.length;H++){let z=vt[H],pt=null;if(f!==null)pt=f.getViewport(z);else{let gt=u.getViewSubImage(d,z);pt=gt.viewport,H===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let dt=A[H];dt===void 0&&(dt=new Ye,dt.layers.enable(H),dt.viewport=new ge,A[H]=dt),dt.matrix.fromArray(z.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(z.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(pt.x,pt.y,pt.width,pt.height),H===0&&(R.matrix.copy(dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),wt===!0&&R.cameras.push(dt)}let Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let H=u.getDepthInformation(vt[0]);H&&H.isValid&&H.texture&&m.init(H,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let H=0;H<vt.length;H++){let z=vt[H].camera;if(z){let pt=p[z];pt||(pt=new Io,p[z]=pt);let dt=u.getCameraImage(z);pt.sourceTexture=dt}}}}for(let vt=0;vt<M.length;vt++){let wt=S[vt],Ct=M[vt];wt!==null&&Ct!==void 0&&Ct.update(wt,Z,l||o)}nt&&nt(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Q=new Wd;Q.setAnimationLoop(ft),this.setAnimationLoop=function(G){nt=G},this.dispose=function(){}}},Xr=new wn,x_=new Qt;function v_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Q0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Xr.copy(y),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Xr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function y_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=r[v.id];y===void 0&&(g(v),y=h(v),r[v.id]=y,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let S=t.render.frame;s[v.id]!==S&&(d(v),s[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),M=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=r[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,w=y.length;S<w;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,T=E.length;b<T;b++){let A=E[b];if(f(A,S,b,M)===!0){let R=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],B=0;for(let I=0;I<C.length;I++){let L=C[I],F=x(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,R+B,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,B),B+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,y,M){let S=v.value,w=_+"_"+y;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let E=M[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let w=0,E=_.length;w<E;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,A=b.length;T<A;T++){let R=b[T],C=Array.isArray(R.value)?R.value:[R.value];for(let B=0,I=C.length;B<I;B++){let L=C[B],F=x(L),P=y%M,k=P%F.boundary,V=P+k;y+=k,V!==0&&M-V<F.storage&&(y+=M-V),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=F.storage}}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var yl=class{constructor(t={}){let{canvas:e=md(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=we;let S=0,w=0,E=null,b=-1,T=null,A=new ge,R=new ge,C=null,B=new St(0),I=0,L=e.width,F=e.height,P=1,k=null,V=null,Y=new ge(0,0,L,F),tt=new ge(0,0,L,F),nt=!1,ft=new Bn,Q=!1,G=!1,Z=new Qt,vt=new O,wt=new ge,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Oe(){return E===null?P:1}let H=i;function z(N,$){return e.getContext(N,$)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ct,!1),H===null){let $="webgl2";if(H=z($,N),H===null)throw z($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let pt,dt,gt,ot,K,at,At,xt,U,D,q,et,ut,rt,Ht,mt,Dt,Lt,Mt,Tt,Wt,Ut,bt,Pt;function X(){pt=new Bv(H),pt.init(),Ut=new p_(H,pt),dt=new Pv(H,pt,t,Ut),gt=new f_(H,pt),dt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),ot=new zv(H),K=new Qy,at=new d_(H,pt,gt,K,dt,Ut,ot),At=new Dv(y),xt=new Nv(y),U=new qg(H),bt=new Cv(H,U),D=new kv(H,U,ot,bt),q=new Gv(H,D,U,ot),Mt=new Vv(H,dt,at),mt=new Iv(K),et=new Ky(y,At,xt,pt,dt,bt,mt),ut=new v_(y,K),rt=new e_,Ht=new a_(pt),Lt=new Ev(y,At,xt,gt,q,f,c),Dt=new h_(y,q,dt),Pt=new y_(H,ot,dt,gt),Tt=new Rv(H,pt,ot),Wt=new Ov(H,pt,ot),ot.programs=et.programs,y.capabilities=dt,y.extensions=pt,y.properties=K,y.renderLists=rt,y.shadowMap=Dt,y.state=gt,y.info=ot}X();let yt=new xh(y,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let N=pt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=pt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(N){N!==void 0&&(P=N,this.setSize(L,F,!1))},this.getSize=function(N){return N.set(L,F)},this.setSize=function(N,$,it=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,F=$,e.width=Math.floor(N*P),e.height=Math.floor($*P),it===!0&&(e.style.width=N+"px",e.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(L*P,F*P).floor()},this.setDrawingBufferSize=function(N,$,it){L=N,F=$,P=it,e.width=Math.floor(N*it),e.height=Math.floor($*it),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(A)},this.getViewport=function(N){return N.copy(Y)},this.setViewport=function(N,$,it,st){N.isVector4?Y.set(N.x,N.y,N.z,N.w):Y.set(N,$,it,st),gt.viewport(A.copy(Y).multiplyScalar(P).round())},this.getScissor=function(N){return N.copy(tt)},this.setScissor=function(N,$,it,st){N.isVector4?tt.set(N.x,N.y,N.z,N.w):tt.set(N,$,it,st),gt.scissor(R.copy(tt).multiplyScalar(P).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(N){gt.setScissorTest(nt=N)},this.setOpaqueSort=function(N){k=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,it=!0){let st=0;if(N){let J=!1;if(E!==null){let Rt=E.texture.format;J=Rt===Oc||Rt===kc||Rt===Bc}if(J){let Rt=E.texture.type,Ot=Rt===vi||Rt===Ei||Rt===Fs||Rt===Bs||Rt===Uc||Rt===Fc,Kt=Lt.getClearColor(),$t=Lt.getClearAlpha(),re=Kt.r,oe=Kt.g,te=Kt.b;Ot?(g[0]=re,g[1]=oe,g[2]=te,g[3]=$t,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=re,x[1]=oe,x[2]=te,x[3]=$t,H.clearBufferiv(H.COLOR,0,x))}else st|=H.COLOR_BUFFER_BIT}$&&(st|=H.DEPTH_BUFFER_BIT),it&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Lt.dispose(),rt.dispose(),Ht.dispose(),K.dispose(),At.dispose(),xt.dispose(),q.dispose(),bt.dispose(),Pt.dispose(),et.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ze),yt.removeEventListener("sessionend",ci),Vn.stop()};function Et(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let N=ot.autoReset,$=Dt.enabled,it=Dt.autoUpdate,st=Dt.needsUpdate,J=Dt.type;X(),ot.autoReset=N,Dt.enabled=$,Dt.autoUpdate=it,Dt.needsUpdate=st,Dt.type=J}function ct(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ht(N){let $=N.target;$.removeEventListener("dispose",ht),Zt($)}function Zt(N){ie(N),K.remove(N)}function ie(N){let $=K.get(N).programs;$!==void 0&&($.forEach(function(it){et.releaseProgram(it)}),N.isShaderMaterial&&et.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,it,st,J,Rt){$===null&&($=Ct);let Ot=J.isMesh&&J.matrixWorld.determinant()<0,Kt=A1(N,$,it,st,J);gt.setMaterial(st,Ot);let $t=it.index,re=1;if(st.wireframe===!0){if($t=D.getWireframeAttribute(it),$t===void 0)return;re=2}let oe=it.drawRange,te=it.attributes.position,ve=oe.start*re,ke=(oe.start+oe.count)*re;Rt!==null&&(ve=Math.max(ve,Rt.start*re),ke=Math.min(ke,(Rt.start+Rt.count)*re)),$t!==null?(ve=Math.max(ve,0),ke=Math.min(ke,$t.count)):te!=null&&(ve=Math.max(ve,0),ke=Math.min(ke,te.count));let nn=ke-ve;if(nn<0||nn===1/0)return;bt.setup(J,st,Kt,it,$t);let We,Ve=Tt;if($t!==null&&(We=U.get($t),Ve=Wt,Ve.setIndex(We)),J.isMesh)st.wireframe===!0?(gt.setLineWidth(st.wireframeLinewidth*Oe()),Ve.setMode(H.LINES)):Ve.setMode(H.TRIANGLES);else if(J.isLine){let ne=st.linewidth;ne===void 0&&(ne=1),gt.setLineWidth(ne*Oe()),J.isLineSegments?Ve.setMode(H.LINES):J.isLineLoop?Ve.setMode(H.LINE_LOOP):Ve.setMode(H.LINE_STRIP)}else J.isPoints?Ve.setMode(H.POINTS):J.isSprite&&Ve.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ne=J._multiDrawStarts,Ke=J._multiDrawCounts,Ae=J._multiDrawCount,Gn=$t?U.get($t).bytesPerElement:1,es=K.get(st).currentProgram.getUniforms();for(let Hn=0;Hn<Ae;Hn++)es.setValue(H,"_gl_DrawID",Hn),Ve.render(ne[Hn]/Gn,Ke[Hn])}else if(J.isInstancedMesh)Ve.renderInstances(ve,nn,J.count);else if(it.isInstancedBufferGeometry){let ne=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ke=Math.min(it.instanceCount,ne);Ve.renderInstances(ve,nn,Ke)}else Ve.render(ve,nn)};function kt(N,$,it){N.transparent===!0&&N.side===jt&&N.forceSinglePass===!1?(N.side=yn,N.needsUpdate=!0,ca(N,$,it),N.side=Yi,N.needsUpdate=!0,ca(N,$,it),N.side=jt):ca(N,$,it)}this.compile=function(N,$,it=null){it===null&&(it=N),p=Ht.get(it),p.init($),_.push(p),it.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),N!==it&&N.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let st=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Rt=J.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Kt=Rt[Ot];kt(Kt,it,J),st.add(Kt)}else kt(Rt,it,J),st.add(Rt)}),p=_.pop(),st},this.compileAsync=function(N,$,it=null){let st=this.compile(N,$,it);return new Promise(J=>{function Rt(){if(st.forEach(function(Ot){K.get(Ot).currentProgram.isReady()&&st.delete(Ot)}),st.size===0){J(N);return}setTimeout(Rt,10)}pt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Gt=null;function le(N){Gt&&Gt(N)}function ze(){Vn.stop()}function ci(){Vn.start()}let Vn=new Wd;Vn.setAnimationLoop(le),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(N){Gt=N,yt.setAnimationLoop(N),N===null?Vn.stop():Vn.start()},yt.addEventListener("sessionstart",ze),yt.addEventListener("sessionend",ci),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera($),$=yt.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,$,E),p=Ht.get(N,_.length),p.init($),_.push(p),Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ft.setFromProjectionMatrix(Z,mi,$.reversedDepth),G=this.localClippingEnabled,Q=mt.init(this.clippingPlanes,G),m=rt.get(N,v.length),m.init(),v.push(m),yt.enabled===!0&&yt.isPresenting===!0){let Rt=y.xr.getDepthSensingMesh();Rt!==null&&li(Rt,$,-1/0,y.sortObjects)}li(N,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(k,V),se=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,se&&Lt.addToRenderList(m,N),this.info.render.frame++,Q===!0&&mt.beginShadows();let it=p.state.shadowsArray;Dt.render(it,N,$),Q===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,J=m.transmissive;if(p.setupLights(),$.isArrayCamera){let Rt=$.cameras;if(J.length>0)for(let Ot=0,Kt=Rt.length;Ot<Kt;Ot++){let $t=Rt[Ot];Mr(st,J,N,$t)}se&&Lt.render(N);for(let Ot=0,Kt=Rt.length;Ot<Kt;Ot++){let $t=Rt[Ot];_r(m,N,$t,$t.viewport)}}else J.length>0&&Mr(st,J,N,$),se&&Lt.render(N),_r(m,N,$);E!==null&&w===0&&(at.updateMultisampleRenderTarget(E),at.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(y,N,$),bt.resetDefaultState(),b=-1,T=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function li(N,$,it,st){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)it=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ft.intersectsSprite(N)){st&&wt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Z);let Ot=q.update(N),Kt=N.material;Kt.visible&&m.push(N,Ot,Kt,it,wt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ft.intersectsObject(N))){let Ot=q.update(N),Kt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),wt.copy(N.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),wt.copy(Ot.boundingSphere.center)),wt.applyMatrix4(N.matrixWorld).applyMatrix4(Z)),Array.isArray(Kt)){let $t=Ot.groups;for(let re=0,oe=$t.length;re<oe;re++){let te=$t[re],ve=Kt[te.materialIndex];ve&&ve.visible&&m.push(N,Ot,ve,it,wt.z,te)}}else Kt.visible&&m.push(N,Ot,Kt,it,wt.z,null)}}let Rt=N.children;for(let Ot=0,Kt=Rt.length;Ot<Kt;Ot++)li(Rt[Ot],$,it,st)}function _r(N,$,it,st){let J=N.opaque,Rt=N.transmissive,Ot=N.transparent;p.setupLightsView(it),Q===!0&&mt.setGlobalState(y.clippingPlanes,it),st&&gt.viewport(A.copy(st)),J.length>0&&rr(J,$,it),Rt.length>0&&rr(Rt,$,it),Ot.length>0&&rr(Ot,$,it),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Mr(N,$,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new gn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ns:vi,minFilter:An,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let Rt=p.state.transmissionRenderTarget[st.id],Ot=st.viewport||A;Rt.setSize(Ot.z*y.transmissionResolutionScale,Ot.w*y.transmissionResolutionScale);let Kt=y.getRenderTarget(),$t=y.getActiveCubeFace(),re=y.getActiveMipmapLevel();y.setRenderTarget(Rt),y.getClearColor(B),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),se&&Lt.render(it);let oe=y.toneMapping;y.toneMapping=Qi;let te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),Q===!0&&mt.setGlobalState(y.clippingPlanes,st),rr(N,it,st),at.updateMultisampleRenderTarget(Rt),at.updateRenderTargetMipmap(Rt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let ke=0,nn=$.length;ke<nn;ke++){let We=$[ke],Ve=We.object,ne=We.geometry,Ke=We.material,Ae=We.group;if(Ke.side===jt&&Ve.layers.test(st.layers)){let Gn=Ke.side;Ke.side=yn,Ke.needsUpdate=!0,aa(Ve,it,st,ne,Ke,Ae),Ke.side=Gn,Ke.needsUpdate=!0,ve=!0}}ve===!0&&(at.updateMultisampleRenderTarget(Rt),at.updateRenderTargetMipmap(Rt))}y.setRenderTarget(Kt,$t,re),y.setClearColor(B,I),te!==void 0&&(st.viewport=te),y.toneMapping=oe}function rr(N,$,it){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Rt=N.length;J<Rt;J++){let Ot=N[J],Kt=Ot.object,$t=Ot.geometry,re=Ot.group,oe=Ot.material;oe.allowOverride===!0&&st!==null&&(oe=st),Kt.layers.test(it.layers)&&aa(Kt,$,it,$t,oe,re)}}function aa(N,$,it,st,J,Rt){N.onBeforeRender(y,$,it,st,J,Rt),N.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(y,$,it,st,N,Rt),J.transparent===!0&&J.side===jt&&J.forceSinglePass===!1?(J.side=yn,J.needsUpdate=!0,y.renderBufferDirect(it,$,st,J,N,Rt),J.side=Yi,J.needsUpdate=!0,y.renderBufferDirect(it,$,st,J,N,Rt),J.side=jt):y.renderBufferDirect(it,$,st,J,N,Rt),N.onAfterRender(y,$,it,st,J,Rt)}function ca(N,$,it){$.isScene!==!0&&($=Ct);let st=K.get(N),J=p.state.lights,Rt=p.state.shadowsArray,Ot=J.state.version,Kt=et.getParameters(N,J.state,Rt,$,it),$t=et.getProgramCacheKey(Kt),re=st.programs;st.environment=N.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(N.isMeshStandardMaterial?xt:At).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,re===void 0&&(N.addEventListener("dispose",ht),re=new Map,st.programs=re);let oe=re.get($t);if(oe!==void 0){if(st.currentProgram===oe&&st.lightsStateVersion===Ot)return Jh(N,Kt),oe}else Kt.uniforms=et.getUniforms(N),N.onBeforeCompile(Kt,y),oe=et.acquireProgram(Kt,$t),re.set($t,oe),st.uniforms=Kt.uniforms;let te=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(te.clippingPlanes=mt.uniform),Jh(N,Kt),st.needsLights=C1(N),st.lightsStateVersion=Ot,st.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=oe,st.uniformsList=null,oe}function jh(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=Vs.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function Jh(N,$){let it=K.get(N);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function A1(N,$,it,st,J){$.isScene!==!0&&($=Ct),at.resetTextureUnits();let Rt=$.fog,Ot=st.isMeshStandardMaterial?$.environment:null,Kt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Lr,$t=(st.isMeshStandardMaterial?xt:At).get(st.envMap||Ot),re=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,oe=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),te=!!it.morphAttributes.position,ve=!!it.morphAttributes.normal,ke=!!it.morphAttributes.color,nn=Qi;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(nn=y.toneMapping);let We=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ve=We!==void 0?We.length:0,ne=K.get(st),Ke=p.state.lights;if(Q===!0&&(G===!0||N!==T)){let Cn=N===T&&st.id===b;mt.setState(st,N,Cn)}let Ae=!1;st.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ke.state.version||ne.outputColorSpace!==Kt||J.isBatchedMesh&&ne.batching===!1||!J.isBatchedMesh&&ne.batching===!0||J.isBatchedMesh&&ne.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ne.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ne.instancing===!1||!J.isInstancedMesh&&ne.instancing===!0||J.isSkinnedMesh&&ne.skinning===!1||!J.isSkinnedMesh&&ne.skinning===!0||J.isInstancedMesh&&ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ne.instancingMorph===!1&&J.morphTexture!==null||ne.envMap!==$t||st.fog===!0&&ne.fog!==Rt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==mt.numPlanes||ne.numIntersection!==mt.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==oe||ne.morphTargets!==te||ne.morphNormals!==ve||ne.morphColors!==ke||ne.toneMapping!==nn||ne.morphTargetsCount!==Ve)&&(Ae=!0):(Ae=!0,ne.__version=st.version);let Gn=ne.currentProgram;Ae===!0&&(Gn=ca(st,$,J));let es=!1,Hn=!1,js=!1,Qe=Gn.getUniforms(),Kn=ne.uniforms;if(gt.useProgram(Gn.program)&&(es=!0,Hn=!0,js=!0),st.id!==b&&(b=st.id,Hn=!0),es||T!==N){gt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Qe.setValue(H,"projectionMatrix",N.projectionMatrix),Qe.setValue(H,"viewMatrix",N.matrixWorldInverse);let Dn=Qe.map.cameraPosition;Dn!==void 0&&Dn.setValue(H,vt.setFromMatrixPosition(N.matrixWorld)),dt.logarithmicDepthBuffer&&Qe.setValue(H,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Qe.setValue(H,"isOrthographic",N.isOrthographicCamera===!0),T!==N&&(T=N,Hn=!0,js=!0)}if(J.isSkinnedMesh){Qe.setOptional(H,J,"bindMatrix"),Qe.setOptional(H,J,"bindMatrixInverse");let Cn=J.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Qe.setValue(H,"boneTexture",Cn.boneTexture,at))}J.isBatchedMesh&&(Qe.setOptional(H,J,"batchingTexture"),Qe.setValue(H,"batchingTexture",J._matricesTexture,at),Qe.setOptional(H,J,"batchingIdTexture"),Qe.setValue(H,"batchingIdTexture",J._indirectTexture,at),Qe.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&Qe.setValue(H,"batchingColorTexture",J._colorsTexture,at));let Qn=it.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Mt.update(J,it,Gn),(Hn||ne.receiveShadow!==J.receiveShadow)&&(ne.receiveShadow=J.receiveShadow,Qe.setValue(H,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Kn.envMap.value=$t,Kn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Kn.envMapIntensity.value=$.environmentIntensity),Hn&&(Qe.setValue(H,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&E1(Kn,js),Rt&&st.fog===!0&&ut.refreshFogUniforms(Kn,Rt),ut.refreshMaterialUniforms(Kn,st,P,F,p.state.transmissionRenderTarget[N.id]),Vs.upload(H,jh(ne),Kn,at)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Vs.upload(H,jh(ne),Kn,at),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Qe.setValue(H,"center",J.center),Qe.setValue(H,"modelViewMatrix",J.modelViewMatrix),Qe.setValue(H,"normalMatrix",J.normalMatrix),Qe.setValue(H,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Cn=st.uniformsGroups;for(let Dn=0,zl=Cn.length;Dn<zl;Dn++){let br=Cn[Dn];Pt.update(br,Gn),Pt.bind(br,Gn)}}return Gn}function E1(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function C1(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,$,it){let st=K.get(N);st.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),K.get(N.texture).__webglTexture=$,K.get(N.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,$){let it=K.get(N);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0};let R1=H.createFramebuffer();this.setRenderTarget=function(N,$=0,it=0){E=N,S=$,w=it;let st=!0,J=null,Rt=!1,Ot=!1;if(N){let $t=K.get(N);if($t.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(H.FRAMEBUFFER,null),st=!1;else if($t.__webglFramebuffer===void 0)at.setupRenderTarget(N);else if($t.__hasExternalTextures)at.rebindTextures(N,K.get(N.texture).__webglTexture,K.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let te=N.depthTexture;if($t.__boundDepthTexture!==te){if(te!==null&&K.has(te)&&(N.width!==te.image.width||N.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(N)}}let re=N.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ot=!0);let oe=K.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(oe[$])?J=oe[$][it]:J=oe[$],Rt=!0):N.samples>0&&at.useMultisampledRTT(N)===!1?J=K.get(N).__webglMultisampledFramebuffer:Array.isArray(oe)?J=oe[it]:J=oe,A.copy(N.viewport),R.copy(N.scissor),C=N.scissorTest}else A.copy(Y).multiplyScalar(P).floor(),R.copy(tt).multiplyScalar(P).floor(),C=nt;if(it!==0&&(J=R1),gt.bindFramebuffer(H.FRAMEBUFFER,J)&&st&&gt.drawBuffers(N,J),gt.viewport(A),gt.scissor(R),gt.setScissorTest(C),Rt){let $t=K.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,$t.__webglTexture,it)}else if(Ot){let $t=$;for(let re=0;re<N.textures.length;re++){let oe=K.get(N.textures[re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+re,oe.__webglTexture,it,$t)}}else if(N!==null&&it!==0){let $t=K.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,$t.__webglTexture,it)}b=-1},this.readRenderTargetPixels=function(N,$,it,st,J,Rt,Ot,Kt=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=K.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&($t=$t[Ot]),$t){gt.bindFramebuffer(H.FRAMEBUFFER,$t);try{let re=N.textures[Kt],oe=re.format,te=re.type;if(!dt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-st&&it>=0&&it<=N.height-J&&(N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Kt),H.readPixels($,it,st,J,Ut.convert(oe),Ut.convert(te),Rt))}finally{let re=E!==null?K.get(E).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(N,$,it,st,J,Rt,Ot,Kt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=K.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&($t=$t[Ot]),$t)if($>=0&&$<=N.width-st&&it>=0&&it<=N.height-J){gt.bindFramebuffer(H.FRAMEBUFFER,$t);let re=N.textures[Kt],oe=re.format,te=re.type;if(!dt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),N.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Kt),H.readPixels($,it,st,J,Ut.convert(oe),Ut.convert(te),0);let ke=E!==null?K.get(E).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,ke);let nn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gd(H,nn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer(ve),H.deleteSync(nn),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,$=null,it=0){let st=Math.pow(2,-it),J=Math.floor(N.image.width*st),Rt=Math.floor(N.image.height*st),Ot=$!==null?$.x:0,Kt=$!==null?$.y:0;at.setTexture2D(N,0),H.copyTexSubImage2D(H.TEXTURE_2D,it,0,0,Ot,Kt,J,Rt),gt.unbindTexture()};let P1=H.createFramebuffer(),I1=H.createFramebuffer();this.copyTextureToTexture=function(N,$,it=null,st=null,J=0,Rt=null){Rt===null&&(J!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=J,J=0):Rt=0);let Ot,Kt,$t,re,oe,te,ve,ke,nn,We=N.isCompressedTexture?N.mipmaps[Rt]:N.image;if(it!==null)Ot=it.max.x-it.min.x,Kt=it.max.y-it.min.y,$t=it.isBox3?it.max.z-it.min.z:1,re=it.min.x,oe=it.min.y,te=it.isBox3?it.min.z:0;else{let Qn=Math.pow(2,-J);Ot=Math.floor(We.width*Qn),Kt=Math.floor(We.height*Qn),N.isDataArrayTexture?$t=We.depth:N.isData3DTexture?$t=Math.floor(We.depth*Qn):$t=1,re=0,oe=0,te=0}st!==null?(ve=st.x,ke=st.y,nn=st.z):(ve=0,ke=0,nn=0);let Ve=Ut.convert($.format),ne=Ut.convert($.type),Ke;$.isData3DTexture?(at.setTexture3D($,0),Ke=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(at.setTexture2DArray($,0),Ke=H.TEXTURE_2D_ARRAY):(at.setTexture2D($,0),Ke=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);let Ae=H.getParameter(H.UNPACK_ROW_LENGTH),Gn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),es=H.getParameter(H.UNPACK_SKIP_PIXELS),Hn=H.getParameter(H.UNPACK_SKIP_ROWS),js=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,We.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,We.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,re),H.pixelStorei(H.UNPACK_SKIP_ROWS,oe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,te);let Qe=N.isDataArrayTexture||N.isData3DTexture,Kn=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let Qn=K.get(N),Cn=K.get($),Dn=K.get(Qn.__renderTarget),zl=K.get(Cn.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let br=0;br<$t;br++)Qe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,K.get(N).__webglTexture,J,te+br),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,K.get($).__webglTexture,Rt,nn+br)),H.blitFramebuffer(re,oe,Ot,Kt,ve,ke,Ot,Kt,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||K.has(N)){let Qn=K.get(N),Cn=K.get($);gt.bindFramebuffer(H.READ_FRAMEBUFFER,P1),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,I1);for(let Dn=0;Dn<$t;Dn++)Qe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qn.__webglTexture,J,te+Dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qn.__webglTexture,J),Kn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Cn.__webglTexture,Rt,nn+Dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Cn.__webglTexture,Rt),J!==0?H.blitFramebuffer(re,oe,Ot,Kt,ve,ke,Ot,Kt,H.COLOR_BUFFER_BIT,H.NEAREST):Kn?H.copyTexSubImage3D(Ke,Rt,ve,ke,nn+Dn,re,oe,Ot,Kt):H.copyTexSubImage2D(Ke,Rt,ve,ke,re,oe,Ot,Kt);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Kn?N.isDataTexture||N.isData3DTexture?H.texSubImage3D(Ke,Rt,ve,ke,nn,Ot,Kt,$t,Ve,ne,We.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Ke,Rt,ve,ke,nn,Ot,Kt,$t,Ve,We.data):H.texSubImage3D(Ke,Rt,ve,ke,nn,Ot,Kt,$t,Ve,ne,We):N.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,ve,ke,Ot,Kt,Ve,ne,We.data):N.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,ve,ke,We.width,We.height,Ve,We.data):H.texSubImage2D(H.TEXTURE_2D,Rt,ve,ke,Ot,Kt,Ve,ne,We);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ae),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,es),H.pixelStorei(H.UNPACK_SKIP_ROWS,Hn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,js),Rt===0&&$.generateMipmaps&&H.generateMipmap(Ke),gt.unbindTexture()},this.initRenderTarget=function(N){K.get(N).__webglFramebuffer===void 0&&at.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?at.setTextureCube(N,0):N.isData3DTexture?at.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?at.setTexture2DArray(N,0):at.setTexture2D(N,0),gt.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var jo=new O;function si(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;jo.copy(t),jo[i]=0,jo.normalize();let l=.5*o/(o+a),h=1-jo.angleTo(n)/c;return Math.sign(jo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ml=class n extends Nn{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new O,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=si(x,l,"z","y",s,i),f[v+1]=1-si(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-si(x,l,"z","y",s,i),f[v+1]=1-si(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-si(x,l,"x","z",s,t),f[v+1]=si(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),f[v+0]=1-si(x,l,"x","z",s,t),f[v+1]=1-si(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),f[v+0]=1-si(x,l,"x","y",s,t),f[v+1]=1-si(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=si(x,l,"x","y",s,t),f[v+1]=1-si(x,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function oi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new ee,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=$d(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=$d(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function $d(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new He(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var lt=(...n)=>new O(...n);function Bt(n,t,e,i=0,r=0,s=0){let o=new xe(t,e);return o.position.set(i,r,s),n.add(o),o}function W(n,t,e,i,r,s,o,a,c=0){return Bt(n,c?new Ml(s,o,a,2,c):new Nn(s,o,a),t,e,i,r)}function Ee(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry;i.deleteAttribute("uv"),i.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(i),n.remove(e)}for(let[e,i]of t)Bt(n,oi(i),e)}function Xt(n,t,e,i,r,s=8,o=r){let a=e.clone().lerp(i,.5),c=Bt(n,new Ze(o,r,e.distanceTo(i),s),t,...a.toArray());return c.quaternion.setFromUnitVectors(lt(0,1,0),i.clone().sub(e).normalize()),c}function It(n,t,e,i=!1){let r=new ee,s=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let c=1;c<s;c++){let l=a*s+c;o.push(l-s-1,l-s,l,l-s-1,l,l-1)}if(i)for(let a of[0,(e.length-1)*s])for(let c=1;c<s-1;c++)o.push(a,a+c,a+c+1);return r.setAttribute("position",new zt(e.flat(2),3)),r.setIndex(o),r.computeVertexNormals(),Bt(n,r,t)}function Ge(n,t=4){let e=[];for(let i=0;i<n.length-1;i++)for(let r=0;r<t;r++){let s=r/t;e.push(n[i].map((o,a)=>{let c=n[Math.max(i-1,0)][a],l=n[i+1][a],h=n[Math.min(i+2,n.length-1)][a];return o+.5*s*(l-c+s*(2*c-5*o+4*l-h+s*(3*(o-l)+h-c)))}))}return[...e,n.at(-1)]}function _e(n,t,e,i,r=12){let s=new mr(e.map(o=>lt(...o)));Bt(n,new No(s,r,i,6,!1),t)}function _i(n){return[...n.slice(1).reverse().map(([t,e,i])=>[-t,e,i]),...n]}function jd(n,t,e,i,r,s,o,a){let c=.5*r,l=(x,m,p,v,_,y,M)=>W(n,x,m,p,c+v,_,y,M),h=o(t===1?7358256:15124387),u=o(2700608),d=o(11962962),f=o(t===3?3556964:3560285),g=Math.abs(Math.floor(n.position.x*3.1+n.position.z*.31));if(e>=10&&s>2.45){let x=Math.min(e*.18,2.54),m=s*.71;l(u,0,.09,.54,x+.5,.18,1.05),l(h,0,.195,.38,x+.22,.07,.68);for(let p of[-1,1])l(u,p*x*.5,m*.5,.36,.12,m,.66),l(d,p*x*.236,.39,.225,x*.438,.27,.043),l(u,p*.052,m*.52,.24,.05,m*.95,.045),l(d,p*.166,1.16,.317,.039,.51,.046);l(u,0,m,.39,x+.27,.155,.84),l(a,0,m-.095,.624,x*.62,.028,.07)}for(let x of[-1,1]){let m=x*.316*e;if(t<2){let v=i*.86-s;for(let _ of[-1,1]){let y=m+_*e*.118;l(u,y,s+.968,.69,.065,.065,1.05),l(h,y,s-.178,.58,.165,.19,1.24),Xt(n,h,lt(y,s-.72,c+.05),lt(y,s-.17,c+.98),.073,5);for(let M=0;M<5;M++){let S=l(u,m+_*e*.107,s+v*(.15+.16*M),.225,e*.041,.056,.115);S.rotation.x=-.39}}if(t===0&&g%3!==1){let _=e*.097;for(let y=0;y<10;y++){let M=(y+.5)*Math.PI/10;l(h,m+_*Math.cos(M),s+v*.67+v*.24*Math.sin(M),.318,_*.344,.114,.17).rotation.z=Math.atan2(.24*v*Math.cos(M),-_*Math.sin(M))}}else for(let _ of[-1,1])l(h,m,s+.54,1.192,Math.hypot(.198*e,.79),.081,.072).rotation.z=_*Math.atan2(.79,.198*e)}else{let v=s+.064;l(u,m,v,.54,e*.263,.15,1.03);for(let _ of[.53,.99])l(d,m,v+_,1.031,e*.263,.043,.052);for(let _ of[-1,0,1])l(u,m+e*.128*_,v+.52,1.031,.064,1.02,.064)}let p=s+(i-s)*.49;for(let v of[-.264,.043,.309]){let _=r*.175;W(n,u,x*(e*.5+.038),p,v*r,.106,(i-s)*.59,_),W(n,g%4===1&&v>0?a:f,x*(e*.5+.1),p,v*r,.06,(i-s)*.51,_*.87),W(n,h,x*(e*.5+.133),p-(i-s)*.31,v*r,.33,.115,_+.17),W(n,u,x*(e*.5+.154),p,v*r,.057,(i-s)*.51,.057)}}}function Jd(n,t){let e=[];for(let r of n.children.slice()){if(!r.isMesh||!t.has(r.material)||r.material.map||r.material.transparent)continue;let s=r.geometry,o=new Float32Array(s.attributes.position.count*3);for(let a=0;a<o.length;a+=3)r.material.color.toArray(o,a);s.setAttribute("color",new He(o,3)),e.push(s),n.remove(r)}if(!e.length)return;let i=new xe(oi(e),new ye({vertexColors:!0,side:jt}));i.name="Street and balcony trim",n.add(i)}function Jo(n,t){let e=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+"-valley",n.onBeforeCompile=function(r,s){e.call(this,r,s);let o=t.userData.skyLight;o?.skyTime&&(Object.assign(r.uniforms,{valleySun:o.solarDir,valleyTint:o.solarRGB,valleyFog:o.haze,valleyTime:o.skyTime,valleyVeil:o.veil,valleyWarm:o.amber}),r.vertexShader=`
      varying vec4 airLight;
      uniform vec3 valleySun,valleyTint,valleyFog;
      uniform float valleyTime,valleyVeil,valleyWarm;
      float lowMist(vec3 p){
        vec2 q=p.xz*vec2(.076,.12)+valleyTime*vec2(.056,.013);
        float bank=sin(q.x+q.y*.54)+.63*sin(q.y-q.x*.43);
        return (1.-smoothstep(-3.,17.,p.y-3.1*bank))*(.79+.2*bank);
      }
    `+r.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 landPoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
       landPoint=instanceMatrix*landPoint;
      #endif
      vec3 rayWorld=(modelMatrix*landPoint).xyz-cameraPosition;
      float rayDist=max(length(rayWorld),.01);
      float density=.0;
      for(int v=0;v<4;v++){
        density+=lowMist(cameraPosition+rayWorld*((float(v)+.5)*.25));
      }
      float forwardGlow=pow(clamp(dot(rayWorld/rayDist,valleySun),0.,1.),6.);
      float optical=max(rayDist-6.,0.)*.25*density*(.00082+.009*valleyVeil+.00075*valleyWarm);
      airLight=vec4(valleyFog*.95+valleyTint*(.09+.52*forwardGlow),min(.59,1.-exp(-optical)));
    `),r.fragmentShader=`varying vec4 airLight;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight=mix(outgoingLight,airLight.rgb,airLight.a);
      #include <opaque_fragment>
    `))}}function Kd(n,t,e,i,r,s){let o=i==="stone",a=i==="ground",c=r===2,l=c?"vec3(1.42,.78,.41)":s.scene==="ember"?"vec3(1.15,.76,.37)":r===3?"vec3(.64,.71,.74)":"vec3(.64,.89,.46)";n.customProgramCacheKey=()=>"coastal-rock-"+i+"-"+r+"-"+s.scene,n.onBeforeCompile=h=>{h.uniforms.topsoil={value:e.ground},h.uniforms.gravelMap={value:e.granite||e.sandstone||e.stone},h.uniforms.saturation=t.userData.skyLight?.wet??{value:0},h.vertexShader=`varying vec3 landPosition;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
landPosition=position;`),h.fragmentShader=`
    varying vec3 landPosition;
    uniform float saturation;
    uniform sampler2D topsoil, gravelMap;
    `+h.fragmentShader.replace("#include <map_fragment>",`
    vec3 loc=landPosition;
    vec3 gradient=normalize(cross(dFdx(loc),dFdy(loc)));
    vec3 face=pow(abs(gradient),vec3(4.));
    face/=max(dot(face,vec3(1.)),.0001);
    vec2 plan=mat2(.82,.57,-.57,.82)*loc.xz;
    vec3 moss=texture2D(topsoil,plan*.197).rgb;
    vec3 microSoil=texture2D(topsoil,loc.xz*.91).rgb;
    float stain=smoothstep(.019,.26,texture2D(topsoil,plan*.049+loc.y*.026).g);
    float soil=moss.g+.32*microSoil.r;
    float wetLine=1.-smoothstep(-4.57,-3.83,loc.y+.3*soil);
    float damp=max(wetLine,saturation*.78);
    vec3 sod=mix(moss,microSoil,.31)*${l}*(.71+.41*stain);
    ${a?`
      vec3 grit=texture2D(gravelMap,plan*.54+soil*.081).rgb;
      float eroded=1.-smoothstep(.012,.34,soil+.17*stain);
      float vergeEdge=1.-smoothstep(.03,.37,vMapUv.y+soil*.31);
      vec3 land=mix(sod,grit*vec3(.92,.86,.78),clamp(.72*eroded+.75*vergeEdge,0.,1.));
      float runoff=(1.-smoothstep(.13,.32,soil+grit.r*.36))*smoothstep(.22,.83,stain);
      land=mix(land,grit*vec3(.54,.45,.35),.73*runoff);
      land*=.81+.3*stain;
    `:o?`
      vec3 blocks=texture2D(map,vMapUv).rgb;
      float cracks=1.-smoothstep(.022,.13,blocks.r);
      float vine=smoothstep(.39,.89,stain+.42*cracks+.3*soil);
      vec3 land=mix(blocks*(.81+.23*stain),sod,vine*${r===3?".08":c?".18":".5"});
    `:`
      // Three projections keep sediment bands legible on a vertical face.
      vec3 uvw=loc*${c?".067":".115"};
      vec3 cliff=texture2D(map,uvw.zy).rgb*face.x+
                 texture2D(map,uvw.xz).rgb*face.y+
                 texture2D(map,uvw.xy).rgb*face.z;
      vec2 bed=vec2(loc.x*.067+loc.z*.052,loc.y*.123+soil*.033);
      vec3 fissures=texture2D(map,bed*2.68).rgb;
      float stepY=loc.y*1.48+.33*sin(loc.x*.61)+.31*sin(loc.z*.76)+.19*soil;
      float seam=(1.-smoothstep(.012,.078+fwidth(stepY),abs(fract(stepY)-.5)))*(1.-smoothstep(.15,.8,fwidth(stepY)));
      float incline=abs(gradient.y);
      float grass=smoothstep(.4,.93,incline*.63+stain*.33+soil*.62);
      vec3 land=mix(cliff,fissures,.19+.26*stain)*(.8+.34*stain-.26*seam);
      land=mix(land,sod,grass*${c?".5":".89"});
    `}
    diffuseColor.rgb*=land*mix(vec3(1.),vec3(.53,.62,.66),damp);
    float relief=dot(land,vec3(.27,.65,.08));
    `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec3 dxLand=dFdx(-vViewPosition),dyLand=dFdy(-vViewPosition);
    vec3 sLand=cross(dyLand,normal),tLand=cross(normal,dxLand);
    float detLand=dot(dxLand,sLand);
    vec3 grain=(sLand*dFdx(relief)+tLand*dFdy(relief))*sign(detLand)/max(abs(detLand),.000001);
    normal=normalize(normal-clamp(grain* ${a?".039":".103"},vec3(-.42),vec3(.42)));
    `)},Jo(n,t)}function Qd(n,t,e,i,r){let s=[],o=[],a=new Qt,c=new De,l=new O(0,1,0),h=new O,u=new Br(1,0),d=[8419177,7107691,11623218,7367784];for(let x=0;x<e.length;x+=3){if(!r(x))continue;let m=x%2?1:-1;if(!(Math.sin(4.11*x)+Math.cos(.28*x)<-.21))for(let v=0;v<9;v++){let _=x*7.114+v*2.415,y=7.035+.24*(.5+.5*Math.cos(6.11*_)),M=t(x+1.28+.97*Math.cos(2.8*_),m*y,.002),S=.012+.034*(.5+.5*Math.sin(_)),w=v%4===0&&i!==2;c.setFromAxisAngle(l,_),a.compose(M,c,new O(S,w?.004:S*.41,S*(w?1.79:.86)));let E=new St(w?e.scene==="ember"?14118431:9990192:d[i]).multiplyScalar(.64+.42*Math.cos(5*_)),b=u.attributes.position;for(let T=0;T<b.count;T++)h.fromBufferAttribute(b,T).applyMatrix4(a),s.push(h.x,h.y,h.z),o.push(E.r,E.g,E.b)}}if(u.dispose(),!s.length)return;let f=new ee;f.setAttribute("position",new zt(s,3)),f.setAttribute("color",new zt(o,3)),f.computeVertexNormals();let g=new xe(f,new ye({vertexColors:!0}));g.receiveShadow=!0,g.name="Shoulder gravel",g.userData.landscape=!0,n.add(g)}function Zr(n,t,e,i,r){var c;Ee(e);let s=e.children.map(({geometry:l,material:h})=>{let u=new Le(l,h,i);return u.name=t,u.instanceMatrix.setUsage(ri),u.frustumCulled=!1,n.add(u),u}),o=new qe,a=l=>{for(let h=0;h<i;h++){r(o,l,h),o.updateMatrix();for(let u of s)u.setMatrixAt(h,o.matrix)}for(let h of s)h.instanceMatrix.needsUpdate=!0};((c=n.userData).machines??(c.machines=[])).push(a),a(0)}function bl(n,t,e){let i=new Jt,r=e(12239558),s=e(13056793),o=e(1584965);Xt(i,e(2568512),lt(0,0,0),lt(0,-1.78,0),.083),W(i,r,0,-.07,0,1.38,.27,.26),W(i,s,0,-3.48,0,3.08,.76,2.36,.16),W(i,o,0,-2.52,0,3.04,1.31,2.28,.12),W(i,r,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])W(i,r,a*.713,-2.57,0,.084,1.38,2.32),W(i,s,a*1.45,-2.57,0,.088,1.38,2.31),W(i,r,0,-3.22,a*1.18,2.99,.06,.048);Zr(n,"Cable car",i,t.length,(a,c,l)=>{let{at:h,heading:u}=t[l],d=c*.111+Math.floor(l/2)*.91+l%2*Math.PI,f=.5+.465*Math.cos(d);a.position.copy(h(f)),a.rotation.set(.022*Math.sin(d*3),u,.013*Math.sin(d*2),"YXZ")})}function tp(n,t,e,i,r){let s=new Jt;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,c=(h,u)=>[h*Math.cos(a)-u*Math.sin(a),h*Math.sin(a)+u*Math.cos(a),u*.45],l=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([h,u])=>[c(h,-u),c(h,u)]);It(s,e,l.slice(0,-1)),It(s,i,l.slice(-2))}Bt(s,new xi(1.41,12,8),r),Zr(n,"Rotor",s,t.length,(o,a,c)=>{o.position.copy(t[c]),o.rotation.z=c*2.431-a*(1.04+.055*Math.sin(c*4))})}function ep(n,t,e,i,r,s,o,a){let c=new Jt,l=new Jt,h=f=>f*Math.PI/16,u=(f,g)=>lt(28*Math.cos(h(f)),28*Math.sin(h(f)),g);for(let f of[-1,1])for(let g=0;g<32;g++)Xt(c,f>0?r:i,u(g,2*f),u(g+1,2*f),.25),Xt(c,s,lt(),u(g,f*2),.067),Xt(c,e,u(g,f*2),u(g+1,-f*2),.105);Bt(c,new xi(2.8,16,8),a),W(l,o,0,-.65,0,2.64,2.89,3.6,.34),W(l,i,0,-.36,0,2.68,1.18,3.67,.113),W(l,r,0,-1.71,0,2.64,.17,3.63);for(let f of[-.62,.62])W(l,o,f,-.36,0,.091,1.32,3.69);let d=f=>f*Math.PI/73;Zr(n,"Wheel rim",c,t.length,(f,g,x)=>{f.position.copy(t[x]),f.rotation.z=d(g)}),Zr(n,"Observation pod",l,t.length*32,(f,g,x)=>{let m=h(x%32)+d(g);f.position.set(28*Math.cos(m),28*Math.sin(m),0).add(t[Math.floor(x/32)])})}function np(n,t,e,i,r,s,o,a){let c=i(16249564),l=i(1663643),h=i(3159881);if(t==="chalk"){for(let f of[72,824,1508]){let g=f===72?8:5;for(let x=0;x<=g;x++){let m=f+x*21;for(let p of[-1,1]){r(m,p*9.3,-1,1.65,18,2.2,c);for(let v of[1.2,4.85,5.36])r(m,p*9.3,v,1.93,.24,2.6,l)}for(let p=0;p<18;p++){let v=(_,y)=>e(m,9.26*Math.cos(_*Math.PI/18),5.37+y*Math.sin(_*Math.PI/18));s(c,v(p,7.46),v(p+1,7.46),.81),s(l,v(p,6.68),v(p+1,6.68),.123)}if(x<g)for(let p of[-1,1])s(c,e(m,p*9.3,7.31),e(m+21,p*9.3,7.31),.52),s(l,e(m,p*9.3,7.89),e(m+21,p*9.3,7.89),.084)}}let u=new Jt;W(u,c,0,.32,0,3.25,1.6,11,.71),W(u,l,0,.76,0,3.34,.25,10.4,.1),Xt(u,h,lt(),lt(0,16,0),.081);for(let f of[-1,1]){let g=[];for(let x=0;x<=10;x++){let m=x/10;g.push([[0,2+13*m,f*.36],[.86*Math.sin(Math.PI*m),2+12.94*m,f*(.36+5.32*(1-m))]])}It(u,f===1?c:l,g)}let d=[113,162,219,251,842,903,1516,1577].map((f,g)=>{var m;let x=e(f,23+10*(g%3));return x.y=-4.67,((m=n.userData).anchorage??(m.anchorage=[])).push({centre:x.clone(),radius:6.3}),x});Zr(n,"Regatta",u,d.length,(f,g,x)=>{f.position.copy(d[x]),f.position.y+=Math.sin(x+1.5*g)*.18,f.rotation.set(.02*Math.sin(g+x),x*1.59+g*.013,.068*Math.sin(1.6*g+x))})}if(t==="ember"){let u=i(9191970),d=i(12282168),f=a(16764024);for(let g of[91,678,1368]){for(let x=0;x<=12;x++){let m=g+x*9;r(m,0,7.04,19,.39,.54,u);for(let p of[-1,1])r(m,9*p,2,.66,11,.64,u),s(d,e(m,9*p,4.03),e(m,4.46*p,7.1),.23),s(d,e(m,9*p,7.25),e(m,0,10.72),.37),x<12&&(s(u,e(m,p*9,1.1),e(m+9,p*9,6.89),.214),s(u,e(m,p*9,6.89),e(m+9,p*9,1.1),.21),r(m+4.5,p*9,1.08,.4,.68,9.15,d)),x%2===0&&r(m,4.85*p,6.68,1.21,.153,.49,f)}for(let x of[-1,1])o(h,g,g+108,0,10.76,x*10,7.1)}}if(t==="redgum"){let u=new Jt,d=i(12668199),f=[];for(let g=0;g<24;g++){let x=[];for(let v=0;v<=10;v++){let _=1.11*v,y=M=>[_*Math.cos(M*Math.PI/12),_*_*.029,_*Math.sin(M*Math.PI/12)];x.push([y(g),y(g+1)])}It(u,c,x);let m=g*Math.PI/12,p=lt(11*Math.cos(m),3.54,11*Math.sin(m));Xt(u,h,lt(0,-1.17,0),p,.088),g%8===0&&Xt(u,h,p,lt(0,8.53,0),.093)}W(u,d,0,8.62,0,1.32,1.72,1.32);for(let[g,x]of[146,224,352,894,972,1378,1832,1921].entries()){let m=g%2?32:25,p=e(x,m,12.8);f.push(p),s(c,e(x,m,-10),p,2.26,1.14),r(x,m,9.82,5.3,1.73,5.3,d)}Zr(n,"Dish",u,f.length,(g,x,m)=>{g.position.copy(f[m]),g.rotation.set(.66+Math.sin(m+x*.14)*.21,m*1.61+.35*Math.sin(.2*x),0,"YXZ")})}if(t==="dock"){let u=i(13659172),d=a(16756274),f=a(1894141),g=[i(3303812),i(11093049),i(2256231),i(14916150),i(10399408)];for(let x of[68,875,1736])for(let m=0;m<4;m++){let p=x+46*m;for(let v of[-1,1]){let _=(y,M)=>e(p,y*v,M);s(u,_(10,-10),_(11,22),.96),s(u,_(11,27),_(32,16),.26),s(u,_(11,27),_(1,16),.21),r(p,v*10.6,26.98,1.53,2.04,1.95,d),r(p,v*10.6,20.39,1.46,12.85,1.61,u);for(let y=0;y<6;y++)s(u,_(y*5,13.6+y%2*2.4),_((y+1)*5,16-y%2*2.4),.26);r(p,v*10.12,6.57,.19,11.76,.22,f)}for(let v of[13.5,16.02])r(p,0,v,66,.73,1.98,u);r(p,0,13.03,20,.18,1.28,d);for(let v=0;v<3;v++){let _=p+v*14;for(let y=0;y<2+(v+m)%3;y++){r(_,13,1.41+y*2.73,3.25,2.62,13.73,g[(m+v*2+y)%5]);for(let M=0;M<8;M++)r(_-5.87+M*1.66,11.37,1.41+y*2.73,.074,2.54,.09,h)}r(_,13,-2.45,4,5.08,14.1,h)}}}}function ip(n,t,e,i){let r=i(16117472),s=i(4739169),o=i(1384493),a=i(12209449),c=i(359560),l=m=>new Yt({color:m,side:jt}),h=l(16774868),u=l(6155775),d=l(16733337),f=(m,p,v,_,y=_)=>Xt(n,m,p,v,_,8,y);function g(m,p,v,_,y,M,S){let w=e(m+1).sub(e(m-1)).normalize(),E=W(n,S,...e(m,p,v).toArray(),_,y,M);return E.rotation.order="YXZ",E.rotation.y=Math.atan2(-w.x,-w.z),E.rotation.x=Math.asin(w.y),E}function x(m,p,v,_,y,M,S){let w=[];for(let E=p;E<=v;E+=2)w.push([e(E,_,y).toArray(),e(E,M,S).toArray()]);It(n,m,w)}if(np(n,t,e,i,g,f,x,l),t==="span"){for(let m of[84,174,970,1060]){for(let p of[-1,1]){let v=(y,M)=>e(m,p*y,M),_=v(8.75,38);f(r,v(9,-9),_,1.33,.54),f(c,v(9.73,1),v(9.12,39),.54,.18),f(a,v(8.75,37.6),v(8.75,39.1),.6);for(let y of[-1,1])for(let M=0;M<9;M++){let S=e(m+y*(12+3.88*M),p*8.24,.64);f(r,v(8.75,23+1.72*M),S,.076),f(c,S,S.clone().add(lt(0,1,0)),.17)}}for(let p of[16,31])g(m,0,p,18,1.3,1.56,r),g(m,0,p,17,.69,1.63,c)}for(let m of[42,926])for(let p of[-1,1])x(c,m,m+180,8.1*p,.1,8.1*p,1),x(r,m,m+180,8*p,.94,8.2*p,.94);for(let[m,p]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let v=e(p,32+m%3*9);v.y=-4.9;let _=(M,S,w)=>v.clone().add(lt(M,S,w)),y=12+m%4*2;f(o,v,_(0,y,0),.09),It(n,r,[[-5,-4,-1,4,7].map(M=>_(M,.03,0).toArray()),[-5,-4,-1,4,7].map(M=>_(M,1.25,Math.sin(M)*.17).toArray())]);for(let M of[-1,1]){let S=[];for(let w=0;w<=9;w++){let E=w/9;S.push([_(.16*M,1.9+E*(y-2.4),0).toArray(),_((.16+(1-E)*5.6)*M,2.6+E*(y-3.1),1.4*(1-E)).toArray()])}It(n,M===1?r:[c,a,i(16759364)][m%3],S)}}}if(t==="cedar"){for(let[p,v]of[[112,190],[608,716],[1268,1364]]){for(let _ of[-1,1])x(s,p,v,8.9*_,7.65,2*_,7.65),x(r,p,v,8.9*_,8.23,8.9*_,7.65),x(o,p,v,8.54*_,.65,8.54*_,1.14),x(h,p,v,6.44*_,7.56,6.69*_,7.56);for(let _=p;_<=v;_+=6){g(_,0,7.24,18,.8,1.02,s),g(_,0,6.84,16,.14,1.2,a);for(let y of[-1,1])g(_,8.52*y,3.56,.87,7.64,1.04,r),g(_,8.52*y,1.26,1,2.56,1.13,s),f(s,e(_,8.52*y,4.33),e(_,5.22*y,7.29),.31),g(_,y*8.03,1.52,.13,.43,.94,h)}}let m=[];for(let p of[62,394,865,1452]){let v=e(p,-48,13),_=e(p,43,33);for(let y of[v,_]){let M=y.clone();M.y=-7,f(s,M,y,1.4,.43),W(n,s,...y.toArray(),4.5,.69,4.5)}for(let y of[-1,1]){let M=S=>v.clone().lerp(_,S).add(lt(0,-4*Math.sin(Math.PI*S),y*1.95));for(let S=0;S<12;S++)f(o,M(S/12),M((S+1)/12),.058);m.push({at:M,heading:Math.atan2(v.z-_.z,_.x-v.x)})}}bl(n,m,i)}if(t==="sunstone"){let m=i(1592947),p=i(16757539);for(let _ of[32,844,1462])for(let y=0;y<6;y++){let M=_+16*y;for(let S of[-1,1]){let E=e(M,S*18).clone();E.y=-7,f(s,E,e(M,S*18,11),.52),f(s,e(M,S*18,7.6),e(M,S*10,10.6),.25),g(M,S*14.4,10.74,11,.4,16.1,r).rotateZ(-S*.063),g(M,S*8.93,11.03,.19,.69,16.12,y%2?a:o),g(M,S*14,.52,10,2.02,16,s),g(M,S*8.95,1.24,.28,.86,16,o),g(M,S*8.81,1.68,.27,.094,16,h);for(let b=-6;b<=6;b+=3)g(M+b,S*8.71,.99,.13,1.27,.099,r);for(let b=-6;b<=6;b+=4)g(M+b,S*8.77,1.93,.066,.296,2.59,y%2?r:p).rotateX(.15);for(let b of[-1,1])f(r,e(M+b*7.21,S*8.61,2.43),e(M+b*7.21,S*8.61,4.01),.061);for(let b of[3.4,3.96])f(s,e(M-7.95,S*8.61,b),e(M+7.95,S*8.61,b),.041);for(let b=0;b<5;b++)g(M+b*3-6,S*9.2,10.66,.44,.12,1.94,h);g(M,S*8.9,2.36,.25,1.22,15.95,y%2?m:p);for(let b=0;b<7;b++)g(M,S*(10+b*1.31),3.16+b*.66,1.37,.64,15.94,(y+b)%4?m:p),g(M,S*(9.38+b*1.31),3.37+b*.66,.14,.15,16,r)}}let v=[];for(let _ of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let y=e(_,42,46+8*Math.sin(_)),M=y.clone();M.y=-7,f(r,M,y,1.71,.92);let S=y.clone().add(lt(0,0,2.61));f(s,y,S,1.62,1.14),v.push(S)}tp(n,v,r,a,s)}if(t==="prism"){for(let[p,v]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let _ of[-1,1])x(o,p,v,_*9,1,_*9,7.6),x(s,p,v,_*9,7.6,_*5.3,10.8),x(_===1?d:u,p,v,_*8.57,1.14,_*8.57,1.32);for(let _=p;_<=v;_+=6){let y=(_-p)%24===0?d:u;for(let M of[-1,1]){let S=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([w,E])=>e(_,M*w,E));for(let w=1;w<S.length;w++){let E=S[w-1],b=S[w];f(o,E,b,.36),f(y,E.clone().add(lt(0,-.15,.32)),b.clone().add(lt(0,-.15,.32)),.157),f(y,E.clone().add(lt(0,-.15,-.32)),b.clone().add(lt(0,-.15,-.32)),.157)}}}}let m=[250,1218].map(p=>e(p,-51,28));for(let p of m)for(let v of[-1,1])for(let _ of[-1,1])f(s,p.clone().add(lt(12*_,-39,v*7)),p,1.62,.86);ep(n,m,s,u,d,r,o,h);for(let p=18;p<2040;p+=24)g(p,-8.6,3.3,.19,6.68,.19,s),g(p,-8.6,4.79,.29,3.81,.28,p%48===18?d:u)}}var __={chalk:[[52,277],[805,950],[1492,1634]],ember:[[80,209],[668,797],[1357,1488]],redgum:[[482,610],[1293,1409]],dock:[[48,259],[856,1061],[1718,1921]],span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function xn(n,t,e=0){return n&&t>n.length-89-e&&t<n.length-14+e||["alps","mesa","redgum"].includes(n?.scene)&&t>=150-e&&t<=346+e?!0:__[n?.scene]?.some(([i,r])=>t>=i-e&&t<=r+e)}function rp(n,t,e,i){return n.d-t*e*(n.headingChange||0)-(i?n.gear.rearSlipDistance:0)}function sp(n,t,e,i){return Te.clamp(.009+.073*n+(t?e?.004:-.001:0)*Math.min(1,i/12),.003,.021)}function op(n,t,e,i,r,s){let o={value:0},a={value:new ge(0,-1,0,n.userData.radius)};for(let h of n.children){if(h.material!==t&&h.material!==e)continue;let u=h.material=h.material.clone(),d=h.material!==e&&!!i&&h.material.color.equals(t.color);u.customProgramCacheKey=()=>"gp-tyre-contact-"+d,u.onBeforeCompile=f=>{f.uniforms.patchPlane=a,d&&(f.uniforms.rubberPrint={value:i},f.uniforms.roadWear=o,f.uniforms.wallProfile={value:new ge(r,n.userData.radius,s,n.scale.x)},f.vertexShader=`varying vec3 rubberP;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rubberP=position;`),f.fragmentShader=`uniform sampler2D rubberPrint;uniform vec4 wallProfile;uniform float roadWear;varying vec3 rubberP;
`+f.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float rrT=length(rubberP.yz);
       float acrossT=(rrT-wallProfile.x)/(wallProfile.y-wallProfile.x);
       float thetaT=atan(rubberP.y,-rubberP.z*wallProfile.w);
       float sideT=smoothstep(.8,.95,rubberP.x/wallProfile.z);
       float stampT=texture2D(rubberPrint,vec2(.5-thetaT*.159155,(acrossT-.206)*2.86)).r*sideT;
       float trace=sin(269.*thetaT)*.048+sin(771.*rrT)*.08;
       float treadMask=smoothstep(.9,.98,acrossT);
       float groove=abs(fract(thetaT*8.276+.68*abs(rubberP.x)*8.)-.5);
       float fineT=1.-smoothstep(.002,.018,length(fwidth(rubberP)));
       diffuseColor.rgb*=(1.+trace*fineT-.53*treadMask*(1.-smoothstep(.018,.072,groove))*fineT*(1.-roadWear));
       diffuseColor.rgb+=vec3(.179,.174,.143)*stampT*(1.-.7*roadWear);
       diffuseColor.rgb+=vec3(.032,.026,.021)*treadMask*roadWear;
       `)),f.vertexShader=`uniform vec4 patchPlane;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float depth=dot(position,patchPlane.xyz)-patchPlane.w;
      transformed-=patchPlane.xyz*max(0.,depth);
      float swell=smoothstep(-.062,.006,depth)*smoothstep(.05,.14,abs(position.x));
      transformed.x+=sign(position.x)*swell*.009;
    `)}}let c=new O,l=new De;n.userData.contact=(h,u=0)=>{o.value=u,c.set(0,-1,0).applyQuaternion(l.copy(n.quaternion).invert()),a.value.set(c.x*n.scale.x,c.y,c.z,n.userData.radius-h)}}function yh(n,t){let e={value:0};return n.customProgramCacheKey=()=>t?"gp-tail-lens":"gp-projector",n.onBeforeCompile=i=>{i.uniforms.power=e,i.vertexShader=`varying vec3 lensP;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lensP=position;`),i.fragmentShader=`varying vec3 lensP; uniform float power;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
    float cell=(abs(lensP.x)+.46*lensP.y+.17*lensP.z)*37.;
    float falloff=1.-smoothstep(.25,1.12,fwidth(cell));
    float slit=smoothstep(.33,.48,abs(fract(cell)-.5))*falloff;
    float rib=sin(lensP.y*341.)*falloff;
    outgoingLight*=.85+power*.52-.73*slit+.13*rib;
    outgoingLight+=${t?"vec3(.5,.027,.004)":"vec3(.26,.33,.41)"}*power*(1.-slit);
    #include <opaque_fragment>`)},e}function Hs(n,t){n.customProgramCacheKey=()=>"gp-upholstery-"+t,n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 trimP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
trimP=position;`),e.fragmentShader=`varying vec3 trimP;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=vec2(trimP.x+.71*trimP.z,trimP.y+.36*trimP.z);
   float fade=1.-smoothstep(.001,.009,length(fwidth(p)));
   float pores=fract(sin(dot(floor(p*510.),vec2(48.72,7.07)))*17273.);
   vec2 weave=vec2(p.x+p.y,p.y-p.x);
   ${t==="suede"?`
    vec2 grid=fract(weave*102.)-.5;
    float dots=1.-smoothstep(.08,.21,length(grid));
    diffuseColor.rgb*=.87+fade*(.27*(pores-.5)-.55*dots);
   `:t==="carbon"?`
    float threads=sin(weave.x*771.)*sin(weave.y*391.);
    diffuseColor.rgb*=.97+fade*(.31*threads+.11*pores);
   `:`
    float creaseTex=sin(weave.x*237.+sin(weave.y*168.)*1.8)*cos(weave.y*273.);
    diffuseColor.rgb*=1.+fade*(.37*(pores-.5)+.13*creaseTex);
   `}
  `),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     float nap=fade*(pores-.5);
     vec3 trimSlope=dFdx(vViewPosition)*nap+dFdy(vViewPosition)*fade*(fract(p.y*320.)-.5);
     normal=normalize(normal+trimSlope*min(46.,.093/max(length(trimSlope),.00001)));
     roughnessFactor=clamp(roughnessFactor+nap*.31+${t==="carbon"?"fade*.14*threads":"0."},.12,1.);
    `)}}function ap(n,t,{leather:e,grain:i,pad:r,accent:s,alloy:o,stitch:a},c,l){Hs(e,"leather"),Hs(i,"suede"),Hs(r,"carbon");let h=(...u)=>W(n,...u);for(let u of[-1,1]){let d=u*.387;for(let f of[-1,1]){let g=d+f*.18;_e(n,e,[[g,.298,.182],[g+.017*f,.414,.193],[g,.683,.239],[g-.062*f,.802,.328]],.013,16);for(let x=0;x<24;x++){let m=.32+x*.017;h(a,g+f*.012*Math.sin(x*.15),m,.167+.154*(m-.32),.003,.01,.003).rotation.x=.154,h(a,d+f*.142,.3-.11*(x*.015-.19),x*.015-.028,.003,.004,.009).rotation.x=.11}if(c||l){let x=d+f*.097;h(s,x,.526,.226,.059,.47,.017,.007).rotation.x=.16,h(o,x,.56,.219,.069,.048,.013,.005),h(r,x,.56,.21,.051,.029,.01),h(s,x,.56,.203,.035,.012,.009)}}for(let f=0;f<5;f++){let g=.008+f*.057;h(i,d,.294+.11*(.184-g),g,.259,.014,.051,.006).rotation.x=.11}h(i,d,.921,.398,.229,.126,.018,.008).rotation.x=.15;for(let f=-1;f<=1;f++)h(f?o:s,d+.023*f,.921,.384,.012,.048,.008).rotation.z=-.37;Bt(n,new Fe(.062,.006,5,26),o,u*.661,.254,-.364).rotation.y=Math.PI/2,Bt(n,new Ze(.062,.062,.018,24),r,u*.664,.254,-.364).rotation.z=Math.PI/2;for(let f=-4;f<=4;f++)h(i,u*.649,.254+f*.011,-.364,.006,.004,.105-.003*f*f);for(let f=0;f<2;f++)h(r,u*.659,.422,-.092+.069*f,.039,.016,.047,.005),h(o,u*.659,.432,-.09+.069*f,.022,.004,.009);for(let f=0;f<5;f++){let g=(.4+f*.15)*u;W(t,e,.17*Math.sin(g),.17*Math.cos(g),.009,.035,.046,.035,.011).rotation.z=-g}}for(let u=0;u<9;u++)h(i,.068,.405,-.21+u*.018,.018,.009,.006);for(let u=0;u<3;u++){let d=-.072+u*.072;Bt(n,new Ze(.018,.018,.027,20),r,d,.545,-.408).rotation.x=Math.PI/2,h(a,d,.556,-.392,.003,.008,.003)}}function cp(n,t,e,i,r){let s=new Jt,o={color:new St(1053465)},a={color:new St(4342602)},c=new kr([[-t,e],[-t+.024,n-.016],[-t+.048,n],[t-.037,n],[t,n-.027],[t,e]].map(([h,u])=>new Ft(u,h)),24);Bt(s,c,o).rotation.z=-Math.PI/2,Bt(s,new Ze(e,e,.17,22),a,.018).rotation.z=-Math.PI/2,Bt(s,new Fe(e,.014,4,24),r,t).rotation.y=Math.PI/2;for(let h=0;h<i;h++){let u=h*2*Math.PI/i;W(s,r,t-.012,Math.cos(u)*e*.5,Math.sin(u)*e*.5,.028,e,.027).rotation.x=u}let l=s.children.map(h=>{h.updateMatrix();let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry;u.applyMatrix4(h.matrix),u.deleteAttribute("uv");let d=new Float32Array(3*u.attributes.position.count);for(let f=0;f<d.length;f+=3)h.material.color.toArray(d,f);return u.setAttribute("color",new He(d,3)),u});return new xe(oi(l),new ye({vertexColors:!0,side:jt}))}function _h(n,t){let e=new Jt,i=new Fr;e.add(...n.children.slice()),i.addLevel(e,0),i.addLevel(t,10.8,.15),t.visible=!1,n.add(i)}function lp(n){let t=[],e=new Bn,i=new Qt,r=new O;return n.updateMatrixWorld(!0),n.traverse(s=>{if(!s.userData.landscape||!s.isMesh||s.isInstancedMesh||s.material.transparent)return;let o=s.geometry,a=o.attributes.position,c=o.index,l=c?.count??a.count;if(l<5e3)return;let h=new Map,u=x=>c?c.getX(x):x;for(let x=0;x<l;x+=3){r.fromBufferAttribute(a,u(x)).applyMatrix4(s.matrixWorld);let m=Math.floor(r.x/25)*65536+Math.floor(r.z/25),p=h.get(m);p||(p={bounds:new Fn,ids:[],show:!0},h.set(m,p));for(let v=0;v<3;v++){let _=u(x+v);p.ids.push(_),p.bounds.expandByPoint(r.fromBufferAttribute(a,_).applyMatrix4(s.matrixWorld))}}if(h.size<4)return;let d=Array.from(h.values()),f=new He(a.count>65535?new Uint32Array(l):new Uint16Array(l),1),g=0;for(let x of d)x.bounds.expandByScalar(.55),x.ids=new f.array.constructor(x.ids),f.array.set(x.ids,g),g+=x.ids.length;o.setIndex(f.setUsage(ri)),t.push({mesh:s,geo:o,parts:d,buffer:f})}),function(o){o&&(o.updateMatrixWorld(),e.setFromProjectionMatrix(i.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)));for(let{mesh:a,geo:c,parts:l,buffer:h}of t){if(o&&!a.layers.test(o.layers))continue;let u=!1;for(let f of l){let g=!o||e.intersectsBox(f.bounds);f.show!==g&&(f.show=g,u=!0)}if(!u)continue;let d=0;for(let f of l)f.show&&(h.array.set(f.ids,d),d+=f.ids.length);c.setDrawRange(0,d),d&&(h.clearUpdateRanges(),h.addUpdateRange(0,d),h.needsUpdate=!0)}}}function hp({spec:n,base:t,radius:e,axles:i,track:r},s,o){let a=[],c=[];function l(x,m,p,v){for(let _ of[x,m,p])a.push(..._),c.push(...v)}function h(x,m){let p=x[0].length;for(let v=1;v<x.length;v++)for(let _=0;_<p;_++){let y=x[v-1],M=x[v],S=(_+1)%p;l(y[_],y[S],M[_],m[_]),l(M[_],y[S],M[S],m[_])}for(let v of[x[0],x.at(-1)])for(let _=1;_+1<p;_++)l(v[0],v[_],v[_+1],m[1])}let u=x=>s.clone().multiplyScalar(x).toArray(),d=[.008,.011,.016],f=[.023,.046,.078];if(h(n.map(([x,m,p,v])=>[[-m*.92,t,x],[-m,v*.89,x],[-.74*m,v,x],[0,p,x],[.74*m,v,x],[m,v*.89,x],[m*.92,t,x]]),[u(.43),u(.95),u(1.28),u(1.28),u(.95),u(.43),d]),o){o.boundingBox||o.computeBoundingBox();let{min:x,max:m}=o.boundingBox,p=Math.max(t+.22,Math.min(...n.map(y=>y[2]))*.87),v=m.y+.025,_=Math.min(1,Math.max(.38,m.x,-x.x));v>p&&h([[0,.09],[.34,.96],[.58,1],[1,.12]].map(([y,M])=>{let S=Te.lerp(x.z,m.z,y),w=Te.lerp(p,v,M);return[[-_,p,S],[-_*.77,w,S],[_*.77,w,S],[_,p,S]]}),[f,u(.85),f,d])}for(let x of i)for(let m of[-1,1])h([-.116,.116].map(p=>Array.from({length:12},(v,_)=>{let y=_*Math.PI/6;return[m*(r+p),e*(1+Math.cos(y)),x+e*Math.sin(y)]})),Array(12).fill(d));let g=new ee;return g.setAttribute("position",new zt(a,3)),g.setAttribute("color",new zt(c,3)),g.computeBoundingSphere(),g}function up(n){let t=[];function e(o){for(let{mesh:a}of t)n.remove(a),a.material.dispose();t.length=0;for(let a of o){let c=new xe(a.silhouette,new Yt({vertexColors:!0,side:jt}));c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),c.matrixAutoUpdate=!1,c.visible=!1,n.add(c),t.push({car:a,mesh:c})}}let i=new Bn,r=new Sn;function s(o,a=!1){i.setFromProjectionMatrix(o);let c=!1;for(let{mesh:l,car:h}of t){h.body.updateWorldMatrix(!0,!1);let u=h.body.matrixWorld;r.copy(l.geometry.boundingSphere).applyMatrix4(u);let d=h.root.visible&&i.intersectsSphere(r);if(d!==l.visible&&(c=!0),d){let f=u.elements,g=l.matrix.elements;((f[12]-g[12])**2+(f[13]-g[13])**2+(f[14]-g[14])**2>.04||Math.abs(f[8]-g[8])+Math.abs(f[10]-g[10])>.06)&&(c=!0)}a&&(l.visible=d,l.matrix.copy(u),l.matrixWorldNeedsUpdate=!0)}return c}return{sync:s,setFleet:e}}var Ri=-4.65;function M_(n,t,e){var r;n.updateMatrixWorld(),t.position.copy(n.position),t.position.y=2*Ri-n.position.y,t.up.set(0,1,0).applyQuaternion(n.quaternion),t.up.y*=-1;let i=n.getWorldDirection((r=t.userData).look??(r.look=new O));i.y*=-1,t.lookAt(i.add(t.position)),t.projectionMatrix.copy(n.projectionMatrix),t.projectionMatrixInverse.copy(n.projectionMatrixInverse),t.updateMatrixWorld(),e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}function fp(){return{lakeVP:{value:new Qt},lakeMap:{value:null},lakeWeight:{value:0}}}function dp(n,t,e,i,r,s,o,a){let c=new Yn,l=new Set;function h(L,F){let P=new xe(L,new Yt({side:jt,...F}));return c.add(P),P}n.traverse(L=>{if(L.isMesh&&(L.name==="Trackside facades"||L.name==="Shop signs"||L.material.userData.roof)){let F=L.geometry;l.add(F);let P=h(F,{map:L.material.map,color:L.material.color});P.position.copy(L.position),P.quaternion.copy(L.quaternion),P.scale.copy(L.scale)}});let u=[],d=[];function f(L,F,P,k){for(let V of[L,F,P])u.push(V.x,Math.max(Ri,V.y),V.z),d.push(k.r,k.g,k.b)}let g=new St([8812386,5268561,9718572,4346993][e]),x=new St(4409686),m=x.clone().multiplyScalar(.48),p=r(0,-7.7,-1.82),v=r(0,7.7,-1.82);for(let L=0;L<i.length;L+=4){let F=Math.min(i.length,L+4),P=r(F,-7.7,-1.82),k=r(F,7.7,-1.82);f(p,v,P,m),f(P,v,k,m),p=P,v=k}for(let L of[-1,1]){let P=function(Y){let tt=r(Y,L*8.12,.27),nt=r(Y,L*7.7,-1.82);return F&&(nt.y-=Math.max(0,nt.y-Ri)*s(Y)),[tt,nt]},F=L===(e%2?1:-1),[k,V]=P(0);for(let Y=0;Y<i.length;Y+=4){let[tt,nt]=P(Math.min(i.length,Y+4)),ft=F&&s(Y)>.93?g:x;if(f(k,V,tt,ft),f(V,nt,tt,ft),(!F||s(Y)<.93)&&Y%20===0){let Q=r(Y,L*6.3,-1.28),G=(Z,vt)=>{let wt=vt?1.43:1.08,Ct=Z*Math.PI/3;return new O(Q.x+wt*Math.cos(Ct),vt?Q.y:Ri,Q.z+wt*Math.sin(Ct))};for(let Z=0;Z<6;Z++){let vt=x.clone().multiplyScalar(.27+.18*Math.cos(Z));f(G(Z,!0),G(Z,!1),G(Z+1,!0),vt),f(G(Z+1,!0),G(Z,!1),G(Z+1,!1),vt)}}k=tt,V=nt}}let _=new ee;_.setAttribute("position",new zt(u,3)),_.setAttribute("color",new zt(d,3)),h(_,{vertexColors:!0});for(let L of[!1,!0]){let F=L?"palm":["plane","fir","juniper","plane"][e];if(!t[F])continue;let P=[],k=[];for(let[V,Y,tt,nt,ft]of o){if(ft==="palm"!==L)continue;let Q=r(V,Y),G=r(V+1).sub(r(V)).normalize(),Z=nt*(L?1.62:1.09);for(let[vt,wt]of[[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]])P.push(Q.x+(vt*2-1)*Z*G.x,Q.y+wt*tt*1.18,Q.z+(vt*2-1)*Z*G.z),k.push(vt,wt)}if(P.length){let V=new ee;V.setAttribute("position",new zt(P,3)),V.setAttribute("uv",new zt(k,2)),h(V,{map:t[F],alphaTest:.4,color:i.scene==="ember"?16749615:11254174})}}let y=new Ye,M=new gn(1,1,{depthBuffer:!0}),S=new St,w=new O,E=new De,b=!1,T=0,A=0,R=up(c),C=a.lakeVP.value;function B(L,F,P,k,V,Y){let tt=P==="High";if(Y||P==="Economy"||k<.8||V&&!tt){a.lakeWeight.value=0,b=!1;return}let nt=tt&&!V?512:224,ft=Math.min(420,Math.round(nt/F.aspect));if(a.lakeWeight.value=tt?.87:.73,b&&M.width===nt&&T===F.aspect&&A===F.fov&&w.distanceToSquared(F.position)<(tt?3.5:18)&&E.angleTo(F.quaternion)<(tt?.045:.085)&&!R.sync(C))return;b=!1,T=F.aspect,A=F.fov,w.copy(F.position),E.copy(F.quaternion),M.setSize(nt,ft),M_(F,y,C),R.sync(C,!0);let Q=L.getRenderTarget(),G=L.getClearAlpha(),Z=L.shadowMap.needsUpdate;L.getClearColor(S);try{L.shadowMap.needsUpdate=!1,L.setRenderTarget(M),L.setClearColor(0,0),L.render(c,y),a.lakeMap.value=M.texture,b=!0}finally{L.setRenderTarget(Q),L.setClearColor(S,G),L.shadowMap.needsUpdate=Z}}function I(){R.setFleet([]);for(let L of c.children)l.has(L.geometry)||L.geometry.dispose(),L.material.dispose();M.dispose(),c.clear(),a.lakeMap.value=null}return{render:B,dispose:I,setFleet:R.setFleet}}var pp=`
  // Per-pixel capillary waves break the vertical reflected image into bands.
  vec4 projected=lakeVP*vec4(coast.x,${Ri},coast.z,1.);
  float shoreOcclusion=0.;
  float head=clamp(1.-abs(dot(ray,surfaceN)),.0,1.);
  float fresnel=.023+.93*pow(head,5.);
  float rough=.15+.37*wet+.11*abs(swell)+.14*beach.y;
  if(lakeWeight>0. && projected.w>.1){
    vec2 planeUV=projected.xy/projected.w*.5+.5;
    vec2 delta=(surfaceN.xz+vec2(chop,wave)*.036)*vec2(.054,.184)*(.55+rough);
    vec2 bounds=smoothstep(vec2(.0),vec2(.05),min(planeUV,1.-planeUV));
    vec2 spread=vec2(.0011,.008)*rough;
    vec4 echo=.52*texture2D(lakeMap,planeUV+delta)+.24*(texture2D(lakeMap,planeUV+delta+spread)+texture2D(lakeMap,planeUV+delta-spread));
    float mask=bounds.x*bounds.y*lakeWeight*(.78+.22*fresnel)*(1.-.4*wet)*(1.-smoothstep(91.,224.,dist));
    shoreOcclusion=echo.a*mask;
    lit=lit*(1.-shoreOcclusion)+echo.rgb*vec3(.77,.88,.97)*mask;
  }
  float shelfWater=smoothstep(.075,.62,beach.x);
  float lightBands=pow(max(0.,1.-abs(wave+.69*roll+.26*chop)),9.);
  lit+=shelfWater*vec3(.048,.14,.12)*lightBands*(1.-wet)*(1.-fresnel);
  lit=mix(lit,reflection,(.1+.24*rough)*fresnel);
  lit+=solarRGB*pow(max(0.,dot(rayToSun,solarDir)),28.)*.16*(1.-wet);
`;function mp(n,t,e,i){let s=new Uint8Array(1048576),o=(c,l,h)=>{let u=(c.x-170)*.625+256,d=c.z*.625+256;for(let f=Math.max(0,Math.floor(d-l));f<=Math.min(511,d+l);f++)for(let g=Math.max(0,Math.floor(u-l));g<=Math.min(511,u+l);g++){let x=1-Math.hypot(g-u,f-d)/l,m=(f*512+g)*4+h;s[m]=Math.max(s[m],x*255)}};for(let c=0;c<t;c+=2)i(c)>.22&&o(n(c,e*21),11,0),c%20===0&&o(n(c,-e*6.3),4.7,1);let a=new Tn(s,512,512);return a.magFilter=a.minFilter=Ie,a.needsUpdate=!0,a}var gp=`
  vec2 beach=texture2D(shoalMap,(p-vec2(170.,0.))/819.2+.5).rg;
  float roll=sin(dot(p,vec2(.49,.24))+1.75*t+1.36*swell);
  float scud=sin(dot(p,vec2(.82,-.37))-t+roll*.53);
  float roughnessSea=.76+.72*wet+.55*beach.y;
  vec2 slope=roughnessSea*vec2(.045*roll+.024*chop,.048*scud+.023*wave)-swellSlope;
  vec3 surfaceN=normalize(vec3(slope.x,1.,slope.y));
  vec3 rayToSun=reflect(ray,surfaceN);
  float spark=pow(max(0.,dot(rayToSun,solarDir)),137.);
  float ribbon=sin(26.*beach.x+wave*1.42+roll*.42-3.1*t);
  float wake=sin(19.*beach.y+wave+2.3*t);
  float lace=smoothstep(-.46,.64,chop+wave*.67+.4*scud);
  float breaker=smoothstep(.09,.48,beach.x)*smoothstep(.12,.9,ribbon);
  breaker+=smoothstep(.06,.5,beach.y)*smoothstep(-.25,.8,wake);
  float eddy=sin(35.*beach.y+2.8*t+.9*scud+1.28*roll);
  breaker+=.65*smoothstep(.4,.86,beach.y)*smoothstep(.13,.91,eddy);
  lit*=1.-.18*beach.y;
  lit+=solarRGB*(1.-wet)*spark*(.27+1.3*lace);
  lit=mix(lit,vec3(.65,.86,.91),clamp(breaker*(.23+.81*lace),0.,.94));
`;var xp=new Map(Object.entries({Grass:65,Wildflowers:79,"Wild blooms":64,"Leaf sprays":99,"Outer twigs":86,"Roadside shrubs":170,Understorey:64,"Grove limbs":225,"Grove crowns":1/0,"Coastal palms":1/0,"Ridge trees":1/0,"Distant forest":1/0,"Coast plants":1/0,"Rock outcrops":1/0,"Shop fittings":118}));function vp(n,t){!n||!t||(n.clearUpdateRanges(),n.addUpdateRange(0,n.itemSize*t),n.needsUpdate=!0)}function yp(n){let t=new Bn,e=new Qt,i=new Qt,r=new Sn,s=[];for(let o of n.children){if(!o.isInstancedMesh||!xp.has(o.name))continue;o.updateMatrixWorld();let a=o.count,c=new Float32Array(a*4);o.geometry.boundingSphere||o.geometry.computeBoundingSphere();for(let h=0;h<a;h++)o.getMatrixAt(h,i),r.copy(o.geometry.boundingSphere).applyMatrix4(i).applyMatrix4(o.matrixWorld),r.center.toArray(c,4*h),c[4*h+3]=r.radius*1.12+.65;let l=o.instanceColor;o.frustumCulled=!1,o.instanceMatrix.setUsage(ri),l?.setUsage(ri),s.push({mesh:o,bounds:c,total:a,limit:xp.get(o.name),source:o.instanceMatrix.array.slice(),tints:l?.array.slice(),slots:Int32Array.from({length:a},(h,u)=>u)})}return function(a,c=1){a&&(a.updateMatrixWorld(),t.setFromProjectionMatrix(e.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)));for(let{mesh:l,bounds:h,total:u,limit:d,source:f,tints:g,slots:x}of s){if(!l.visible||a&&!l.layers.test(a.layers))continue;let m=l.instanceMatrix,p=l.instanceColor,v=0,_=!1;for(let y=0;y<u;y++)if(!(a&&(r.center.fromArray(h,y*4),r.radius=h[y*4+3],r.center.distanceToSquared(a.position)>(d*c+r.radius)**2||!t.intersectsSphere(r)))){if(x[v]!==y){x[v]=y,_=!0;for(let M=0;M<16;M++)m.array[v*16+M]=f[y*16+M];if(g)for(let M=0;M<3;M++)p.array[v*3+M]=g[y*3+M]}v++}l.count=v,_&&(vp(m,v),vp(p,v))}}}function _p(){let n=0,t=0,e=0,i,r=0,s=0,o;return{get reading(){return o},reset(){n=t=e=r=s=0,i=void 0,o=void 0},sample(a,c,l){let h=a-i;if(i=a,!(h>0&&h<=350))return n=t=e=r=s=0,c;if(n+=h,h>26&&e++,t++,n<750||t<6)return c;let u=n/t,d=e/t>.18;if(e=0,o={ms:u,fps:1e3/u,scale:c},n=t=0,!l)return r=s=0,c;if(r=u>22||d?r+1:0,s=u<18.5&&!d?s+1:0,r>=(u>27?2:3)||s>=5){let f=r>=2?u>42?-.16:-.08:.08;return r=s=0,Math.min(1,Math.max(.68,Math.round((c+f)*100)/100))}return c}}}function Mp(n){var c;let t=[],e=[],i=[],r=[],s=(c=n.userData).lamps??(c.lamps={value:0});function o(l,h,u,d,f,g,x,m){let p=g*.5,v=.316*d,_=.256*d,y=.104*x,M=.826*x,S=m>=2,w=Math.min(g*.8,S?4.9:3.65),E=Array.from(h.index.array);E.splice(h.groups[4].start,h.groups[4].count),h.clearGroups(),h.setIndex(E);function b(k,V,Y,tt,nt=!1){let ft=new fe(V-k,tt-Y);ft.translate((k+V)/2,(Y+tt)/2,p+(nt?.04:0));let{position:Q,uv:G}=ft.attributes;for(let Z=0;Z<4;Z++)G.setXY(Z,.5+Q.getX(Z)/d,Q.getY(Z)/f);ft.applyMatrix4(l.matrix),(nt?t:u).push(ft)}b(-d*.5,d*.5,0,y),b(-d*.5,d*.5,M,f);let T=-d*.5;for(let k of[-v,0,v])b(T,k-_/2,y,M),b(k-_/2,k+_/2,y,M,!0),T=k+_/2;b(T,d*.5,y,M);function A(k,V,Y,tt,nt,ft,Q,G){let Z=new Qt().makeScale(ft,Q,G);Z.setPosition(Y,tt,p-nt).premultiply(l.matrix),k.push([Z,new St(V)])}let R=A.bind(null,e),C=A.bind(null,i),B=m===1?9131062:11564873,I=3424844,L=S?8822181:15056003,F=[3303796,9978923,13789481,3437190][m];C(S?6322058:13342312,0,x*.45,w,d-.04,.9*x,.12),C(S?5465456:6899253,0,.065,w/2,d-.04,.08,w),C(14141098,0,x*.88,w/2,d-.04,.08,w);for(let k of[-1,1])C(S?I:B,k*(d*.5-.11),.45*x,w/2,.16,.9*x,w);let P=Math.floor(Math.abs(l.position.x+l.position.z));for(let[k,V]of[-v,0,v].entries()){let Y=S?I:B;for(let nt of[-1,1])R(Y,V+nt*_*.4,M*.45,w-.29,.087,M*.87,.31);for(let nt=0;nt<3;nt++){let ft=M*(.23+.228*nt);R(Y,V,ft,w-.31,_*.84,.064,.48);for(let Q=-2;Q<=2;Q++){let G=(nt*4+Q+P+k+2)%5,Z=M*(.077+.022*G);R([F,L,B,4538953,15255687][G],V+Q*_*.145,ft+.035+Z/2,w-.35,_*(S?.13:.084),Z,.29)}}let tt=M*.8;if(R(I,V,tt+.105*x,1.57,.032,.211*x,.035),R(Y,V,tt,1.57,S?1.85:.51,.144,.44),A(r,16768925,V,tt-.089,1.57,S?1.75:.43,.052,.38),S||!V){let nt=_*.74;R(F,V,.55,1.32,nt,.91,.76),R(L,V,1.03,1.32,nt+.08,.092,.89);for(let ft=0;ft<3;ft++)R(I,V,.45+.198*ft,.927,nt*.82,.037,.038);S&&(R(I,V-.22*_,1.26,1.36,.84,.39,.43),R(L,V-.22*_,1.36,1.13,.63,.048,.04))}else{for(let nt of[-1,1]){let ft=V+nt*_*.237;R(F,ft,.46,1.41,.44,.13,.49),R(Y,ft+nt*.2,.756,1.41,.08,.54,.49),R(Y,ft,.25,1.41,.103,.47,.37)}R(Y,V,.42,1.41,.135,.83,.14),R(L,V,.83,1.41,_*.37,.083,.81)}}}function a(){if(!t.length)return;let l=new Yt;l.onBeforeCompile=d=>{d.uniforms.shopDusk=s,d.vertexShader=`varying vec3 faceDir;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceDir=normalize(mat3(instanceMatrix)*normal);`),d.fragmentShader=`varying vec3 faceDir;uniform float shopDusk;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
        float ambient=.54+.38*dot(normalize(faceDir),normalize(vec3(.38,1.,.12)));
        outgoingLight*=mix(vec3(.94,.91,.86),vec3(1.49,.86,.39),shopDusk)*ambient;
        #include <opaque_fragment>`)};for(let[d,f,g]of[["Shop interiors",i,l],["Shop fittings",e,l],["Pendant lights",r,new Yt({color:16773847})]]){let x=new Le(new Nn,g,f.length);f.forEach(([m,p],v)=>{x.setMatrixAt(v,m),x.setColorAt(v,p)}),x.name=d,f!==e&&x.layers.enable(2),n.add(x)}let h=new Ne({color:5344423,roughness:.18,metalness:.46,transparent:!0,depthWrite:!1});h.onBeforeCompile=d=>{d.uniforms.shopDusk=s,d.fragmentShader=`uniform float shopDusk;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
       outgoingLight+=mix(vec3(.022,.048,.029),vec3(.33,.54,.73),smoothstep(-.09,.16,ray.y))*(1.-shopDusk*.94);
       diffuseColor.a=.16+.48*rim;
       #include <opaque_fragment>`)};let u=Bt(n,oi(t),h);u.name="Shop glass"}return{cut:o,finish:a}}function Ko(n,t,e){let i=Math.imul(n+e,73244475)^Math.imul(t-e,295559667);return i=Math.imul(i^i>>>16,73244475),((i^i>>>16)>>>0)/4294967296}var bp=n=>n*n*(3-2*n);function Ws(n,t,e,i,r){let s=n*e,o=t*i,a=Math.floor(s),c=Math.floor(o),l=bp(s-a),h=bp(o-c),u=(a%e+e)%e,d=(c%i+i)%i,f=(u+1)%e,g=(d+1)%i;return(Ko(u,d,r)*(1-l)+Ko(f,d,r)*l)*(1-h)+(Ko(u,g,r)*(1-l)+Ko(f,g,r)*l)*h}var Mh=new Map;function bh(n=!1){let t=+n,e=256;if(!Mh.has(t)){let r=new Uint8Array(e*e*4);for(let s=0;s<e;s++)for(let o=0;o<e;o++){let a=o/e,c=s/e,l=4*(s*e+o),h=Ws(a,c,8,6,19),u=Ws(a,c,79,61,7),d=a+(h-.5)*.043+.008*(Ws(a,c,22,17,81)-.5),f=Ko(o,s,4),g=Ws(d,c,42,8,51),x=Ws(d,c,99,22,83),m=n?.45*g+.29*x+.13*u+.13*f:.46*u+.28*f+.26*h;r[l]=255*m,r[l+1]=255*(.44*h+.36*Ws(a,c,19,21,91)+.2*u),r[l+2]=255*(.51*x+.22*f+.27*g),r[l+3]=255*f}Mh.set(t,r)}let i=new Tn(Mh.get(t),e,e);return i.wrapS=i.wrapT=en,i.generateMipmaps=!0,i.minFilter=An,i.magFilter=Ie,i.anisotropy=4,i.needsUpdate=!0,i}function Sp(){let n=new Ze(.55,1,1,10,3),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),r=t.getY(e),s=t.getZ(e),o=Math.atan2(s,i),a=Math.pow(.5-r,6),c=1+.049*Math.sin(o*3+4*r)+a*(.15+.095*Math.sin(o*4));t.setXYZ(e,i*c,r,s*c)}return n.computeVertexNormals(),n}function wp(n){let t=new ye({map:bh(!0)});return t.onBeforeCompile=e=>{e.uniforms.rainOnWood=n.userData.skyLight?.wet??{value:0},e.vertexShader=`varying vec2 stemUV;
`+e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    stemUV=uv*vec2(max(1.,floor(length(instanceMatrix[0].xyz)*6.+.5)),max(1.,length(instanceMatrix[1].xyz)*.81));
   `),e.fragmentShader=`varying vec2 stemUV;uniform float rainOnWood;
`+e.fragmentShader.replace("#include <map_fragment>",`
     vec4 timber=texture2D(map,stemUV);
     float split=smoothstep(.19,.46,timber.r);
     float moss=smoothstep(.61,.79,timber.g+.14*(1.-vMapUv.y))*smoothstep(.26,.55,timber.b);
     diffuseColor.rgb*=mix(vec3(.32,.27,.25),vec3(.72+.78*timber.r),split);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.087,.108,.044),.69*moss);
     diffuseColor.rgb*=mix(.63,1.12,vMapUv.y)*(1.-.24*rainOnWood);
   `).replace("#include <normal_fragment_maps>",`
    vec2 h=vec2(dFdx(timber.r),dFdy(timber.r));
    normal=normalize(normal-vec3(clamp(h,-.18,.18),0.)*.74);
   `)},t.customProgramCacheKey=()=>"coastline-bark-47",t}function Sh(n,t,e,i,r=!1){return n.userData.skinTile=i,n.customProgramCacheKey=()=>"building-"+e+"-"+Number(r),n.onBeforeCompile=s=>{s.uniforms.masonry={value:i},s.uniforms.facadeWet=t.userData.skyLight?.wet??{value:0},s.vertexShader=`varying vec3 streetPos,streetNorm;
`+s.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     streetPos=position;
     streetNorm=normal;
   `),s.fragmentShader=`uniform sampler2D masonry;uniform float facadeWet;varying vec3 streetPos,streetNorm;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 faceN=normalize(streetNorm);
    vec2 plane=${r?"streetPos.xz":"vec2(dot(streetPos.xz,vec2(faceN.z,-faceN.x)),streetPos.y)"};
    vec4 plaster=texture2D(masonry,plane*.57);
    vec4 stains=texture2D(masonry,plane*vec2(.29,.081));
    vec2 pitch=${r?e===0?"vec2(.26,.31)":e===1?"vec2(.34,.23)":"vec2(.56,2.2)":["vec2(.64,.31)","vec2(3.85,.206)","vec2(.39,.169)","vec2(.73,2.95)"][e]};
    vec2 courses=plane/pitch;
    ${e===3||r&&e===2?"":"courses.x+=mod(floor(courses.y),2.)*.5;"}
    vec2 cell=fract(courses);
    vec2 nearEdge=min(cell,1.-cell);
    vec2 aa=clamp(fwidth(plane)/pitch,vec2(.0002),vec2(.5));
    float joint=min(nearEdge.x,nearEdge.y);
    float vis=1.-smoothstep(.08,.42,max(aa.x,aa.y));
    float mortar=(1.-smoothstep(.009,.039+max(aa.x,aa.y),joint))*vis;
    float weather=smoothstep(.49,.82,stains.b*.52+stains.g*.48);
    float tooth=texture2D(masonry,(floor(courses)+.5)/256.).a;
    float tone=1.+(tooth-.5)*vis*.21+(plaster.r-.5)*.42;
    ${!r&&e===0?"tone-=.055*mortar+.24*smoothstep(.59,.74,plaster.g);":e===1&&!r?"tone+=(texture2D(masonry,plane.yx*vec2(.87,.22)).b-.5)*.44-.52*mortar;":e===3||r&&e===2?"tone+=.08*sin(37.699*cell.x)*vis-.48*mortar;":"tone-=mortar*.4;"}
    tone+=.105*vis*(1.-smoothstep(.019,.12,cell.y));
    diffuseColor.rgb*=tone*(1.-.34*weather)*(1.-facadeWet*(.13+.12*weather));
    ${r?"":"diffuseColor.rgb*=.76+.24*smoothstep(.0,.28,vMapUv.y);"}
    float raised=(plaster.r-.5)*.24-mortar*.43+tone*.2;
   `).replace("#include <normal_fragment_maps>",`
     normal=normalize(normal-vec3(clamp(vec2(dFdx(raised),dFdy(raised)),vec2(-.18),vec2(.18)),0.));
   `)},n}function b_(n){let t=n===1,e=n===2,i=[],r=[],s=(...u)=>new O(...u),o=new St([7838016,5734481,8949840,6783575][n]),a=new St(6902589),c=(u,d,f,g,x)=>{for(let m of[u,d,f]){i.push(m.x,m.y,m.z);let p=x*(.72+.29*m.y);r.push(g.r*p,g.g*p,g.b*p)}},l=t?5:4;for(let u=0;u<l;u++){let d=2.39996*u,f=s(Math.cos(d),0,Math.sin(d)),g=s(-f.z,0,f.x),x=(p,v=0)=>s(0,p*(.62+.31*Math.sin(u*4))+(t?-.36:.15)*p*p,0).addScaledVector(f,p*.78).addScaledVector(g,v+.04*Math.sin(p*7)),m=t?14:7;for(let p=0;p<m;p++){let v=p/m,_=(p+1)/m,y=.011-.007*v;c(x(v,-y),x(v,y),x(_,y*.87),a,.95),c(x(_,y*.87),x(_,-y*.87),x(v,-y),a,.82);for(let M of[-1,1]){let S=x(v+.015),w=(t?.21:e?.19:.246)*(.85+.18*Math.sin(39*v+u))*(1-.26*v),E=g.clone().multiplyScalar(M).addScaledVector(f,.51+.5*v);E.y=.32*Math.sin(21*v+u+M)-.04;let b=S.clone().addScaledVector(E,w),T=S.clone().lerp(b,.51);T.y+=w*.19;let A=w*(t?.084:e?.156:.29);for(let R of[-1,1]){let C=T.clone().addScaledVector(f,A*R).addScaledVector(g,-A*R*M*.5);C.y-=A*(.35+.29*Math.sin(11*v+R));let B=.91+.29*Math.sin(p*2.45+u)+.15*R;c(S,C,T,o,B),c(T,C,b,o,B*1.28)}}}}let h=new ee;return h.setAttribute("position",new zt(i,3)),h.setAttribute("color",new zt(r,3)),h.computeVertexNormals(),h}function Tp(n,t,e,i,r){if(!r.length)return;let s=new ye({vertexColors:!0,side:jt});$n(s,i,.106);let o=new Le(b_(t),s,r.length);o.name="Outer twigs";let a=new St;r.forEach(([c,l,h],u)=>{let d=new De().setFromEuler(new wn(.22*Math.sin(l),l,.27*Math.cos(l),"YXZ"));o.setMatrixAt(u,new Qt().compose(c,d,new O(h,h,h))),a.set(e.scene==="ember"?u%3?15963955:14501912:u%5===0?16243358:15660761),o.setColorAt(u,a.multiplyScalar(.9+.22*Math.sin(l*17)))}),o.receiveShadow=!0,n.add(o)}function Ap(n,t,e,i,r,s){var f;let o=t[["plane","fir","juniper"][e]];if(!o||!r.length)return;let a=[];for(let g=0;g<i.length;g+=4)a.push(s(g));let c=[],l=i.scene==="ember";for(let[g,x]of r){if(a.some(p=>(p.x-g.x)**2+(p.z-g.z)**2<13.6**2))continue;let m=e===2?3:4+ +(Math.cos(x*.112)>.32);for(let p=0;p<m;p++){let v=x*7.85398+p*2.4+Math.sin(x*.241),_=[5.8,9.3,3.7][e]*(p>=3?.54:1)*(.77+.25*Math.sin(v*3)+.21*Math.sin(x*.14)),y=g.clone();y.x+=Math.cos(v)*p*.68,y.z+=Math.sin(v)*p*.68,y.y+=_*.36;let M=new Qt().makeRotationY(v);M.scale(new O(_*(e===1?.59:1.12),_,1)),M.setPosition(y);let S=l?p?16755793:13986097:[10467459,10204586,14465143][e];c.push([M,new St(S).multiplyScalar(.66+.29*Math.cos(v*1.72))])}}if(!c.length)return;let h=new Yt({map:o,side:jt,alphaTest:.41,alphaToCoverage:!0}),u=(f=n.userData).gust??(f.gust={value:0});h.onBeforeCompile=g=>{var x;g.uniforms.duskTree=(x=n.userData).lamps??(x.lamps={value:0}),g.fragmentShader=`uniform float duskTree;
`+g.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb*=mix(vec3(.51+.72*vMapUv.y),vec3(.08,.12,.19),duskTree);`)},$n(h,u,.013);let d=new Le(new fe(1,1,2,2),h,c.length);d.name="Ridge trees",c.forEach(([g,x],m)=>{d.setMatrixAt(m,g),d.setColorAt(m,x)}),n.add(d)}function Ep(n,t,e,i,r,s,o){let a=o(5266529),c=o(2634040),l=[],h=[];for(let g=0;g<r.length-4;g+=4){let x=i(g+5);if(Math.abs(x)<.012||xn(r,g,8)||g<70||g>r.length-118)continue;let m=Math.sign(x),p=(S,w)=>e(S,m*(7.89-.18*Math.max(0,w-2.5)),w),v=p(g,.79),_=p(g,3.09),y=p(g+4,.79),M=p(g+4,3.09);for(let S of[v,_,y,y,_,M])l.push(...S.toArray());h.push(0,0,0,2.3,4,0,4,0,0,2.3,4,2.3),Xt(t,a,p(g,.44),_,.036,6),Xt(t,a,_,M,.022,5),Xt(t,c,v,y,.027,5);for(let S of[1.18,2.23])Xt(t,c,p(g,S),p(g+4,S),.009,4)}if(!l.length)return;let u=new ee;u.setAttribute("position",new zt(l,3)),u.setAttribute("uv",new zt(h,2));let d=new rn({transparent:!0,depthWrite:!1,side:jt,vertexShader:"varying vec2 fenceUV;void main(){fenceUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 fenceUV;void main(){
 vec2 diagonal=vec2(fenceUV.x+fenceUV.y,fenceUV.x-fenceUV.y)*7.;
 vec2 pixel=max(fwidth(diagonal),vec2(.002));
 vec2 strand=abs(fract(diagonal)-.5);
 vec2 density=1.-smoothstep(vec2(.012),.025+pixel,strand);
 density*=.035/(.035+pixel);
 float net=mix(max(density.x,density.y),.055,smoothstep(.33,1.,max(pixel.x,pixel.y)));
 gl_FragColor=vec4(.104,.148,.155,.74*net);
 #include <colorspace_fragment>
 }`}),f=new xe(u,d);f.name="Corner catch fencing",n.add(f)}function Cp(n,t,e,i,r,s,o){let a=s(7239545),c=s(2569017);for(let l of[-1,1]){let h=l*(t*.5-.29),u=i*.5+.42;Xt(n,a,lt(h,.16,u),lt(h,e-.14,u),.081,7);for(let d=.54;d<e-.72;d+=1.76)W(n,c,h,d,u,.2,.065,.196);if(Xt(n,a,lt(h,e-.22,u),lt(h,e+.04,i*.5),.078,7),r<2){let d=s(r===0?13005382:4797739);for(let f=0;f<=8;f++){let g=(f/8-.5)*i,x=t*.5*Math.tan(r===1?.46:.22);W(n,d,l*t*.25,e+.5*x+.184,g,t*.5/Math.cos(r===1?.46:.22),.05,.064).rotation.z=-l*Math.atan2(x,t*.5)}}else{let d=l*t*.34;W(n,c,d,e+.27,.04,2.1,.52,1.34);for(let f=-4;f<=4;f++)W(n,a,d+f*.21,e+.55,0,.086,.05,1.18);Xt(n,c,lt(d,e+.5,0),lt(d,e+2.38,0),.039,6),W(n,o,d,e+2.37,0,.162,.14,.16)}}}function Rp(n,t,e,i,r,s){let o=t[["villa","lodge","workshop","warehouse"][e]]?.image;if(!o)return;let a=e%2===0?64:128;for(let c of i){if(xn(s,c,12))continue;let l=([17,13,20,21][e]+2*Math.sin(c))*4096/r,h=[8,7,6,10][e]+Math.sin(c*3),u=c*4096/r-l*.5;n.drawImage(o,u,a-h*3.1,l,h*3.1),n.fillStyle="#2e3039",n.fillRect(u-1,a-h*3.1,l+2,1.7),n.fillRect(u,a-2,l,2)}}function Pp(n,t,e,i,r){if(e===3)return;let s=new O,o=[];for(let w=0;w<i.length;w+=6){let E=r(w);o.push(E),s.add(E)}s.divideScalar(o.length),s.y=0;let a=Math.max(...o.map(w=>w.distanceTo(s)))+55,c=[],l=[],h=[],u=[],d=[],f=e===1?1152:768,g=17,x=i.scene==="ember",m=new St([8819318,8753825,14323293][e]),p=(i.scene||"").split("").reduce((w,E)=>w+E.charCodeAt(0),0)*.013;for(let w=0;w<=f;w++){let E=w%f*2*Math.PI/f,b=E+.028*Math.sin(9*E+p)+.012*Math.cos(15*E),T=1-Math.abs(Math.sin(4*b+p)),A=.44+.23*Math.cos(5*b+e)+.32*T+.117*Math.cos(13*b)+.048*Math.sin(29*E+p),R=[33,68,53][e]*Math.max(0,A-(e===0?.24:0));for(let C=0;C<=g;C++){let B=C/15,I=Math.max(0,1-B),L=b+.045*I*Math.sin(17*E)+.006*Math.sin(38*E+5*B),F=1-Math.abs(Math.sin(L*35+p+I)),P=.47*Math.sin(69*L+B)+.27*Math.cos(137*E-4*B)+.21*Math.sin(223*E+6*B),k=Math.pow(1-F,5)*Math.sin(Math.PI*Math.min(B,1)),V=.24*F+.108*P-.16*k,Y=B*(.82+V)+.11*Math.sin(Math.PI*B)*F;if(e===2&&(Y=.75*Y+.25*Math.round(Y*4)*.25),C>15&&(Y=C===16?.63:0),e===1&&C<=15){let vt=1-Math.pow(1-F,2.3),wt=.53*Math.sin(28*E+1.2*B)+.31*Math.sin(77*E+B)+.16*Math.sin(229*E-2*B),Ct=B*(.833+.118*vt+.113*wt+.047*P);Y=Te.lerp(Y,Ct,.86*Te.smoothstep(B,.57,1))}let tt=-5+R*Y,nt=a+20+B*(e===2?44:78)-14*F-4*P+6*Math.cos(14*E+2*B),ft=s.x+Math.sin(E)*nt,Q=s.z+Math.cos(E)*nt;c.push(ft,tt,Q),l.push(w/11,tt/17+B*.22);let G=.54-.17*k+.45*F+.16*P+.06*Math.cos(11*B);if(h.push(m.r*G,m.g*G,m.b*G),w<f&&C>0&&C<=15&&tt>-.4&&tt<(e===1?44:39)+P*8&&e!==2){let vt=(e===1?.56:.32)+.4*F+.24*Math.sin(16*E+4*B)+.26*Math.cos(46*E-3*B),wt=Math.abs(Math.sin(w*253.16+C*49.71)*631.927)%1;if(wt<vt*(1-Te.smoothstep(tt,24,46))){let Ct=(1-.32*Te.smoothstep(tt,17,44))*(e===0?5.4:7.8)*(.74+.44*Math.cos(28*E+B)+.44*wt);if(d.push([ft,tt,Q,E,Ct]),e===1&&wt<.72){let se=Math.sin(78.1*w+21.7*C),Oe=Math.sin(13.2*C-20*w);d.push([ft+2.35*se,tt-.29,Q+1.75*Oe,E-.72+.39*Oe,Ct*(.81+.21*se)])}if(vt>.47&&wt>.16){let se=Math.sin(w*76.3+C*14.6),Oe=Math.cos(w*23.19-C*3.82);d.push([ft+se*2.34,tt-.57,Q+Oe*2.17,E+1.36+se*.52,Ct*(.48+.16*Oe)])}vt>.62&&d.push([ft+Math.cos(E)*1.8,tt-.4,Q-Math.sin(E)*1.8,E+.77,Ct*.68])}}let Z=w*(g+1)+C;w&&C&&u.push(Z-g-2,Z-1,Z,Z-g-2,Z,Z-g-1)}}let v=new ee;v.setAttribute("position",new zt(c,3)),v.setAttribute("uv",new zt(l,2)),v.setAttribute("color",new zt(h,3)),v.setIndex(u),v.computeVertexNormals();let _=new ye({map:(e===2?t.sandstone:t.granite)||t.granite||t.sandstone,vertexColors:!0,side:jt});_.onBeforeCompile=w=>{w.vertexShader=`varying vec3 ridgePos;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ridgePos=position;`),w.fragmentShader=`varying vec3 ridgePos;
`+w.fragmentShader.replace("#include <color_fragment>","").replace("#include <map_fragment>",`
    vec3 wallN=normalize(cross(dFdx(ridgePos),dFdy(ridgePos)));
    vec3 blend=pow(abs(wallN),vec3(4.));
    blend/=max(.001,dot(blend,vec3(1.)));
    vec3 rockCoord=ridgePos*vec3(.061,${e===2?".139":".077"},.061);
    vec3 shelf=texture2D(map,rockCoord.zy).rgb*blend.x+texture2D(map,rockCoord.xz).rgb*blend.y+texture2D(map,rockCoord.xy).rgb*blend.z;
    float chip=texture2D(map,vMapUv*vec2(3.13,4.37)+shelf.rb*.24).g;
    float cut=smoothstep(.07,.52,chip*.64+shelf.g*.88);
    float ledge=ridgePos.y*.58+sin(dot(ridgePos.xz,vec2(.061,.095)))*1.21+.27*chip;
    float lip=(1.-smoothstep(.03,.14+fwidth(ledge),abs(fract(ledge)-.51)))*(1.-smoothstep(.2,.86,fwidth(ledge)));
    float escarpment=1.-smoothstep(.43,.84,abs(wallN.y));
    float talus=smoothstep(.57,.91,wallN.y)*(1.-smoothstep(12.,36.,ridgePos.y+cut*5.));
    float lift=ridgePos.y+13.*cut+4.*sin(ridgePos.z*.17+ridgePos.x*.11);
    float canopy=(1.-smoothstep(22.,53.,lift))*(.39+.56*smoothstep(.1,.6,wallN.y));
    vec3 trees=${e===2?"vec3(.43,.34,.23)":x?"vec3(.67,.28,.059)":e===1?"vec3(.123,.265,.118)":"vec3(.22,.39,.16)"};
    vec3 stone=(vec3(.16+.58*cut)+shelf*.79)*(.84+.16*wallN.y);
    stone*=1.-escarpment*(.19*lip+.14*(1.-cut));
    stone=mix(stone,vec3(.53,.49,.43)*(.53+chip+.25*cut),.67*talus);
    diffuseColor.rgb*=mix(stone,trees*(.42+.87*cut),canopy*(1.-.66*escarpment)*(1.-.47*talus));
    ${e===1?`
      float exposureY=abs(wallN.y);
      float patchiness=sin(ridgePos.x*.13+ridgePos.z*.09+chip*3.)*.18+cut*.57+shelf.g;
      float understory=(1.-smoothstep(26.,42.,ridgePos.y+patchiness*8.))*(.61+.39*smoothstep(.26,.81,exposureY));
      vec3 meadow=mix(trees*.62,vec3(.46,.52,.096),smoothstep(.29,1.16,patchiness))*(.7+.59*chip);
      diffuseColor.rgb=mix(diffuseColor.rgb,meadow,understory);
      diffuseColor.rgb*=mix(vec3(.69,.75,.86),vec3(1.05,1.04,.98),smoothstep(.1,.72,patchiness));
    `:""}
    #include <color_fragment>
    ${e===1&&!x?`
      float snow=smoothstep(46.,53.,ridgePos.y+10.*exposureY+14.*(cut-.46)+12.*(chip-.47)-3.*lip);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.79,.91)*(.68+.46*cut),snow*smoothstep(.15,.76,exposureY));`:""}
    `)},Jo(_,n);let y=Bt(n,v,_);if(y.name="Outer ridge",y.renderOrder=11,y.userData.landscape=!0,!d.length)return;let M=new ye({map:e===0?t.plane:t.fir,alphaTest:.48,side:jt});Jo(M,n);let S=new Le(new fe(1,1),M,d.length);S.name="Distant forest",S.renderOrder=12,d.forEach(([w,E,b,T,A],R)=>{let C=new Qt().makeRotationY(T+.49*Math.sin(R));C.scale(new O(A*(e===0?1.06:.71)*(.96+.15*Math.sin(R*9.8)),A,1)),C.setPosition(w,E+A*.32,b),S.setMatrixAt(R,C),S.setColorAt(R,new St(x?R%3?16751428:12795926:Math.sin(w*.08+b*.14)>.4?11714438:9549215).multiplyScalar(.74+.24*Math.cos(R*1.43)))}),n.add(S)}function Ip(n,t){let e=[["TIDE & TIMBER","BAY BAKERY","SAIL LOFT"],["RIDGE LODGE","CEDAR WORKS","SUMMIT SKI"],["COPPER TOOLS","MESA REPAIRS","REDGUM DEPOT"],["PORT SUPPLY","NIGHT MARKET","QUAY WORKS"]][t],i=[];function r(o,a,c,l,h){if(typeof document>"u"||a<10||c<2.5)return;let u=new fe(Math.min(6.35,a*.55),.69),d=u.attributes.uv;for(let f=0;f<d.count;f++)d.setY(f,(2-h+.04+.92*d.getY(f))/3);u.translate(0,c-.37,l*.5+1.68),u.applyMatrix4(o.matrix),i.push(u)}function s(){if(!i.length)return;let o=document.createElement("canvas");o.width=768,o.height=288;let a=o.getContext("2d");a.textAlign="center",a.font="bold 59px Arial",e.forEach((h,u)=>{a.fillStyle=["#103747","#234339","#7c301d","#12263a"][t],a.fillRect(0,96*u,768,96),a.fillStyle="#f8dc94",a.fillRect(8,96*u+6,752,3),a.fillText(h,384,96*u+69,706)});let c=new Ue(o);c.colorSpace=we,c.anisotropy=4;let l=Bt(n,oi(i),new Yt({map:c}));l.name="Shop signs",l.layers.enable(2)}return{add:r,complete:s}}function Dp(n,t,e,i,r,s,o,a){if(t<10||e<2.5)return;let c=Math.abs(Math.floor(n.position.x+n.position.z))%3,l=s([1594724,9192239,3561537][c]),h=s(15983035),u=s(2502972),d=(f,g,x,m,p,v,_)=>W(n,f,g,x,i*.5+m,p,v,_);a.add(n,t,e,i,c),d(u,0,e-.37,1.55,Math.min(6.55,t*.57),.75,.21);for(let f of[-1,1]){let g=f*t*.316;for(let x=-4;x<=4;x++){let m=g+x*t*.031,p=x%2===0?l:h;d(p,m,e*.79,.91,t*.0312,.076,1.65).rotation.x=.235,d(p,m,e*.79-.26,1.705,t*.0312,.18,.055)}for(let x of[-1,1])d(u,g+t*.131*x,e*.72,.84,.041,.052,1.57).rotation.x=-.34,d(o,g+x*t*.086,e*.7,.33,.37,.038,.13);for(let x=0;x<2;x++){d(u,g,.48+x*.44,-.36,t*.226,.061,.34);for(let m=-3;m<=3;m++){let p=.13+.12*Math.abs(Math.cos(m*2.76+x+c));d((m+x)%2?h:l,g+t*.029*m,.52+x*.44+p/2,-.34,.19,p,.14)}}}d(h,0,.074,.89,t*.27,.13,1.11),d(u,0,.052,1.6,t*.29,.09,.44)}function Lp(n,t,e,i,r,s,o,a,c,l){let h=o(1779249),u=o(15785919),d=o(7684395),f=r*.5,g=(x,m,p,v,_,y,M)=>W(n,M,x,m,f+p,v,_,y);for(let x of[-1,1]){let m=x*(e/2-.16);g(m,i*.49,.17,.12,i,.17,h);for(let p of[s*.44,s+.48,i-.63])g(m,p,.16,.24,.07,.26,u);g(x*e*.47,s*.45,.55,.34,.64,.49,t<2?u:h),g(x*e*.47,s*.45,.813,.25,.49,.066,a)}if(t<2){let x=t?d:o(l?.scene==="span"?2066585:4157796);for(let m of[-1,0,1]){let p=m*e*.311,v=s+.5*(i*.86-s),_=i*.86-s;g(p,v,.067,e*.157,_,.11,o(t?3490384:3495271));for(let y of[-1,0,1])g(p+y*e*.079,v,.14,.086,_,.12,u);g(p,v+.24,.14,e*.158,.084,.12,u);for(let y of[-1,1])g(p+y*e*.108,v,.14,e*.046,_*.94,.14,x);g(p,s+.78,1.36,e*.136,.26,.36,o(10765874)),g(p,s+.97,1.36,e*.139,.19,.38,o(4481581));for(let y of[-1,0,1])g(p+y*e*.039,s+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let m of[-1,1]){let p=i+(t?.246:.111)*e;W(n,h,0,p,m*r*.24,.31,.23,r*.6+.99)}}else{W(n,o(6648186),-.18*e,i+.78,-.4,e*.37,1.39,r*.51);for(let x=0;x<4;x++)W(n,h,-e*.18,i+.39+x*.237,r*.255-.35,e*.32,.12,.16);for(let x of[-1,1]){let m=e*.274*x;g(m,s+.78,.05,e*.362,1.39,.18,h);for(let p=-2;p<=2;p++)g(m+p*e*.069,s+.78,.184,e*.058,1.08,.1,t===3&&p!==x?a:o(5398121))}if(t===3){let x=l?.scene==="prism"?c:a;for(let m of[-1,1])g(m*e*.491,i*.67,.234,.13,i*.61,.14,x);g(0,i-.46,.22,e,.09,.16,x)}else for(let x=-2;x<=2;x++)g(x*e*.185,s-.43,.74,e*.165,.51,1.43,o(x%2?12074265:15583867))}}function Up(n,t,e,i,r,s){let o=[];for(let h=0;h<e;h+=4){let u=Math.abs(r(h));u>.013&&u>=Math.abs(r(h-4))&&u>Math.abs(r(h+4))&&o.push(h)}let a=[];for(let h of o.sort((u,d)=>Math.abs(r(d))-Math.abs(r(u))))a.every(u=>Math.min(Math.abs(h-u),e-Math.abs(h-u))>172)&&a.push(h);let c=s(1778480),l=s(7831431);for(let h of[50,100]){if(!a.length)continue;let u=document.createElement("canvas");u.width=256,u.height=144;let d=u.getContext("2d");d.fillStyle="#f5f3ec",d.fillRect(0,0,256,144),d.fillStyle=h===50?"#ef5125":"#207bd0",d.fillRect(0,0,256,17),d.fillStyle="#11203b",d.textAlign="center",d.font="900 119px Arial",d.fillText(String(h),128,123);let f=new Ue(u);f.colorSpace=we,f.anisotropy=4;let g=new Le(new fe(1.74,.98),new Yt({map:f}),a.length),x=new qe;for(let[m,p]of a.entries()){let v=p-h,_=-Math.sign(r(p)),y=i(v,_*8.38,2.57),M=i(v-9).sub(i(v)).normalize();x.position.copy(y),x.rotation.y=Math.atan2(M.x,M.z)-_*.19,x.updateMatrix(),g.setMatrixAt(m,x.matrix);let S=W(n,c,...y.toArray(),1.86,1.11,.12);S.quaternion.copy(x.quaternion),S.translateZ(-.084),Xt(n,l,i(v,_*8.38,-.12),y,.069)}t.add(g)}}function Fp(n,t,e,i,r,s){let o=document.createElement("canvas");o.width=4096,o.height=128;let a=o.getContext("2d"),c=t[["plane","fir","juniper","plane"][n]].image;r&&Rp(a,t,n,r,i,s);for(let[h,u,d,f,g]of e){let x=g==="palm"?t.palm.image:c,m=u<0?64:128,p=2.25*f*o.width/i,v=Math.min(62,4.35*d);for(let _ of[-1,0,1]){let y=(h/i+_)*o.width-.5*p;y>=o.width||y+p<=0||a.drawImage(x,y,m-v,p,v)}}let l=new Ue(o);return l.wrapS=en,l.colorSpace=we,l}function Np({time:n,front:t},e,i){let r=s=>s==="Sunset"?.5:s==="Night"||s==="Circuit"&&i===3?1:0;return t?Te.lerp(r(t.event.time),r(t.event.finish),e):n==="Day to night"?e:r(n)}function Bp(n,t,e){let i=Math.min(1,e*2);return n.copy(t).applyAxisAngle(new O(0,1,0),.79*e),n.y*=1-.79*i*i+.41*Math.max(0,2*e-1),n}var kp=`
 vec3 bankUp=cross(trackSide,trackForward);
 vec3 ray=vec3(dot(r,trackSide),dot(r,bankUp),dot(r,trackForward));
 vec3 origin=vec3(dot(panelOffset,trackSide),dot(panelOffset,bankUp),dot(panelOffset,trackForward));
 float travel=(9.7-sign(ray.x)*(trackPose.x+origin.x))/max(abs(ray.x),.1);
 float rayHeight=origin.y+travel*ray.y;
 float alongTrack=trackPose.y+travel*ray.z+origin.z;
 vec2 beltUV=vec2(alongTrack*trackPose.z,(ray.x<0.?.5:0.)+clamp(rayHeight*.024,.004,.491));
 vec4 bank=texture2D(treesByTrack,beltUV);
 float rimFade=smoothstep(.13,.48,abs(ray.x))*(1.-smoothstep(17.,20.,rayHeight));
 float treeMix=bank.a*rimFade*smoothstep(-.15,.6,rayHeight);
 reflected=mix(reflected,skyGrade(bank.rgb)*.71,treeMix);
 float beamHeight=origin.y+.765*travel*ray.y;
 float barrier=(1.-smoothstep(.13,.29,abs(beamHeight-.53)))*rimFade;
 reflected=mix(reflected,skyGrade(vec3(.35,.39,.42))*(.74+.23*cos(beamHeight*38.)),barrier);
 // Approximate the closest rival with a low body and inset glasshouse.
 // A single ray test avoids rendering six cube faces for each driver.
 if(rivalPose.w>0.){
   vec3 toCar=rivalPose.xyz-origin;
   mat2 rivalTurn=mat2(rivalForm.x,-rivalForm.y,rivalForm.y,rivalForm.x);
   vec3 aligned=ray;
   aligned.xz=rivalTurn*aligned.xz;
   toCar.xz=rivalTurn*toCar.xz;
   toCar.y+=.52*(rivalForm.z-1.);
   toCar.y/=rivalForm.z;
   aligned.y/=rivalForm.z;
   vec3 invExtent=vec3(.97,1.82,.456);
   vec3 localRay=aligned*invExtent;
   float ds=dot(toCar*invExtent,localRay)/max(.001,dot(localRay,localRay));
   vec3 hit=aligned*ds-toCar;
   float shell=1.-smoothstep(.84,1.14,length(hit*invExtent));
   float roof=1.-smoothstep(.76,1.03,length((hit-vec3(0.,.34,0.))*vec3(1.18,2.53,.71)));
   vec3 carTint=skyGrade(mix(rivalPaint*(.44+.48*smoothstep(-.31,.27,hit.y)),vec3(.036,.064,.091),roof));
   vec2 hub=vec2(abs(hit.z)-1.36,hit.y+.29);
   float wheel=(1.-smoothstep(.23,.39,length(hub)))*smoothstep(.33,.87,abs(hit.x));
   float lights=smoothstep(1.47,1.98,abs(hit.z))*(1.-smoothstep(.07,.17,abs(hit.y-.039)))*smoothstep(.21,.67,abs(hit.x));
   carTint=mix(carTint,vec3(.021,.023,.028),wheel);
   carTint+=lights*(hit.z<0.?vec3(1.,.028,.007)*rivalForm.w:vec3(.48,.61,.85));
   reflected=mix(reflected,carTint,.87*max(max(shell,roof),wheel)*smoothstep(.04,.45,ds)*rivalPose.w);
 }
 float shineDot=max(dot(r,solarDir),0.);
 reflected+=solarRGB*(pow(shineDot,310.)*3.8+.31*pow(shineDot,24.))*(1.-treeMix);
 float gantryAngle=chassis.y+ray.y*10.;
 float ceiling=1.-smoothstep(.03,.11,abs(fract((trackPose.y+ray.z*7.+origin.z)/8.)-.5));
 reflected=mix(reflected,vec3(.045,.052,.074)+vec3(.65,.81,1.)*ceiling*smoothstep(1.,5.,gantryAngle),trackPose.w*.87);
`;function S_(n){let{brake:t,drift:e,top:i}=typeof n=="number"?{brake:n}:n,r=t<1&&e>t&&i>.668,s=.561,o=r?Math.min(1.05,e):Math.min(1.34,t),a=.755,c=Math.sin(.195),l=Math.cos(.195),h=(o-s)*a/(2*l+(s+o)*c);return{scale:h/.27,y:r?-Math.min(.438,i*(a-c*h)-.148*h/.27):-.469,x:s*(a+c*h)+l*h,visible:h>=.129}}function Sl(n,t,e,i=!1){let r=document.createElement("canvas");r.width=512,r.height=264;let s=r.getContext("2d"),o=new Ue(r);o.colorSpace=we,o.minFilter=Ie,o.generateMipmaps=!1;let a=new Jt;n.add(a);let c=new Yt({map:o,fog:!1,toneMapped:!1}),l=new Ne({color:1449255,roughness:.29,metalness:.57,fog:!1}),h=new Ne({color:8622748,roughness:.29,metalness:.75,fog:!1});W(a,l,0,0,-.027,.54,.295,.051,.023),W(a,h,0,0,-.004,.518,.274,.009,.004),Bt(a,new fe(.505,.261),c,0,0,.003),i?(a.position.set(0,.687,-.4),a.scale.setScalar(.59)):(a.position.set(.815,-.557,-.755),a.rotation.y=-.195);let u=new Path2D,d=x=>{let[m,p]=e(x);return[m+3,p*1.02+22]};for(let x=0;x<t.length;x+=5)u.lineTo(...d(x));u.closePath();let f;function g(x,m,p,v=m*.69){if(!i){let w=S_(v);a.visible=w.visible,a.visible&&(a.scale.setScalar(w.scale),a.position.set(w.x,w.y,-.755))}if(!a.visible)return;let _=[Math.floor(x.d/4),Math.floor(x.tyres.temperature),...x.tyres.corners?.map(w=>Math.round(w.temperature))??[],Math.floor(x.tyres.rotor/5),Math.round(p*10)].join("/");if(f===_)return;f=_;let y=s.createLinearGradient(0,0,0,264);y.addColorStop(0,"#183044"),y.addColorStop(1,"#050a14"),s.fillStyle=y,s.fillRect(0,0,512,264),s.fillStyle="#53657a44";for(let w=0;w<15;w++)s.fillRect(w*22,0,1,264),s.fillRect(0,22*w,301,1);s.lineJoin="round",s.lineCap="round",s.strokeStyle="#060e17",s.lineWidth=18,s.stroke(u),s.strokeStyle="#97d8dc",s.lineWidth=7,s.stroke(u),s.strokeStyle="#ffc345",s.lineWidth=9,s.beginPath();for(let w=0;w<=12;w++)s.lineTo(...d(x.d+w*4));s.stroke();let[M,S]=d(x.d);s.fillStyle="white",s.beginPath(),s.arc(M,S,15,0,Math.PI*2),s.fill(),s.fillStyle="#fb5932",s.beginPath(),s.arc(M,S,10,0,Math.PI*2),s.fill(),s.font="bold 22px Arial",s.fillStyle="#e5f8ff",s.fillText(t.name.toUpperCase(),17,26,289),s.fillStyle="#040b12b0",s.fillRect(310,0,202,264),s.fillStyle="#7adcd8",s.font="bold 21px Arial",s.fillText("TYRES   \xB0C",334,26);for(let w=0;w<4;w++){let E=Math.round(x.tyres.corners?.[w]?.temperature??x.tyres.temperature),b=326+w%2*88,T=35+Math.floor(w/2)*44;s.fillStyle=E>=108?"#7b3025":E<52?"#194466":"#14574f",s.fillRect(b,T,81,39),s.fillStyle="#c1e6fd",s.font="bold 16px Arial",s.fillText(["FL","FR","RL","RR"][w],b+4,T+26),s.fillStyle="white",s.font="bold 27px Arial",s.fillText(String(E),b+30,T+29,46)}for(let[w,E,b,T]of[["BRAKES",x.tyres.rotor,158,500]]){s.fillStyle=E>T?"#ff6b47":"#7adcd8",s.font="bold 25px Arial",s.fillText(w,335,b),s.font="bold 48px Arial",s.fillStyle="#f4f6ff",s.fillText(Math.round(E)+"\xB0C",334,b+56,163);for(let A=0;A<13;A++)s.fillStyle=A<E*12/T?A>=11?"#ff7a39":"#62d0bb":"#213445",s.fillRect(335+A*12,b+73,8,7)}c.color.setScalar(1-.38*p),o.needsUpdate=!0}return{draw:g,dispose(){n.remove(a),a.children.forEach(x=>x.geometry.dispose()),o.dispose(),c.dispose(),l.dispose(),h.dispose()}}}function Op(n,t,{leather:e,edge:i,black:r,steel:s,grain:o,stitch:a}){let c=Array.from({length:37},(l,h)=>{let u=(h/36-.5)*.97,d=Math.max(0,1-(u/.485)**6),f=-.589+.215*Math.sqrt(d);return[[u,f-.02,-1.056],[u,f+.027,-.932],[u,f+.022,-.861],[u,f+.012,-.855],[u,f-.006,-.879]]});It(n,o,c),_e(n,s,c.map(l=>l[3]),.0038,38);for(let l of[-1,1]){let h=Array.from({length:21},(u,d)=>{let f=d/20,g=l*(.444+1.82*f),x=-.66+.089*Math.sin(2.84*f);return[[g,x-.075,-1.32],[g,x-.008,-1.08],[g,x,-.986],[g,x-.009,-.934],[g,x-.044,-.914],[g,x-.092,-.957]]});It(n,e,h),_e(n,a,h.map(u=>u[3]),.0028,24);for(let u=0;u<39;u++){let d=u/39;W(n,a,l*(.472+1.8*d),-.682+.089*Math.sin(2.84*d),-.927,.021,.004,.005)}for(let u=0;u<3;u++)W(n,r,l*1.37,-.582-u*.009,-1.013,.424,.007,.014).rotation.z=-l*.06;W(t,e,l*.307,.132,.033,.087,.142,.086,.04).rotation.z=l*.36,W(t,s,l*.266,.121,-.063,.067,.206,.029,.014).rotation.z=l*.37;for(let u=0;u<6;u++)W(t,r,l*(.291-u*.006),.105+u*.015,-.046,.031,.005,.008);Bt(t,new Ze(.035,.035,.026,24),s,l*.227,.008,.043).rotation.x=Math.PI/2,Bt(t,new Ze(.027,.027,.028,24),r,l*.227,.008,.05).rotation.x=Math.PI/2,W(t,a,l*.228,.024,.066,.004,.016,.004)}}function zp(n,t,{pad:e,leather:i,grain:r,stitch:s,alloy:o,accent:a}){for(let c of[-1,1]){let l=c*.387;for(let h of[-1,1]){let u=Array.from({length:21},(d,f)=>{let g=f/20,x=.196+.046*Math.sin(g*3.14)-.079*g**5,m=.29+.546*g,p=.159+.15*g-.034*Math.sin(3.14*g);return[[l+h*(x-.054),m,p+.068],[l+h*(x-.036),m,p+.013],[l+h*x,m,p],[l+h*(x+.031),m,p+.029],[l+h*(x+.05),m,p+.112]]});It(n,i,u),_e(n,s,u.map(d=>d[2]),.002,23)}W(n,i,c*.483,.779,-.551,.411,.092,.207,.043);for(let h=0;h<19;h++)W(n,s,c*(.302+h*.019),.791,-.445,.011,.0025,.005);for(let h=0;h<8;h++)W(n,r,c*(.534+h*.019),.68,-.425,.004,.049,.007);W(n,o,c*.346,.536,-.451,.331,.01,.018),W(n,a,c*.364,.555,-.449,.389,.007,.012),W(t,r,c*.092,.001,.028,.057,.053,.026,.011);for(let h=0;h<3;h++)W(t,h===1?a:o,c*.092,.017-.015*h,.044,.033,.007,.004);W(t,o,c*.13,.039,-.028,.033,.119,.012,.006).rotation.z=c*.32;for(let h=0;h<4;h++)W(t,e,c*(.127-.003*h),.058+h*.01,-.02,.021,.004,.004)}for(let c=0;c<6;c++)W(n,r,0,.416+c*.01,-.115,.113-.013*c,.014,.126-.015*c,.006);for(let c of[-.089,.089])for(let l=0;l<5;l++)W(n,l===0?a:o,c,.407,-.214+l*.043,.023,.012,.029,.005)}function Vp(n,t,e=[]){let i=new Jt,r=new Jt,s=[2,5,8,11].includes(n),o=[1,4,7,10].includes(n),a=(y,M=.58,S=.09)=>new Ne({color:y,roughness:M,metalness:S}),c=a(n===3?[11822901,4729116,15850412][e[6]||0]:[11363392,2839417,5718834,0,8870209,2505802,7813941,4611673,3167329,8992840,7426361,5458805][n]),l=a(1448997),h=a(2698808,.82),u=a(856602),d=a(15589565),f=a(t,.3,.43),g=a(12569039,.25,.74),x=new Yt({color:7600109}),m=new Yt({color:16756278}),p=(...y)=>W(i,...y),v=(y,M,S,w,E,b,T)=>Bt(y,new Fe(b,T,7,32),M,S,w,E);p(u,0,.038,0,1.51,.066,1.58,.025);for(let y of[-1,1]){let M=y*.387;p(l,M,.139,.23,.56,.153,.576,.061),p(c,M,.23,.184,.508,.125,.526,.059).rotation.x=.11,p(l,M,.539,.44,.515,.776,.124,.057).rotation.x=.153,p(c,M,.546,.364,.44,.608,.124,.061).rotation.x=.153,p(c,M,.923,.478,.319,.226,.149,.06).rotation.x=.155,p(u,M,.792,.467,.202,.071,.091,.02);for(let S of[-1,1]){let w=M+S*.218;p(h,w,.573,.302,.12,.574,.212,.058).rotation.x=.15,p(h,w,.268,.165,.125,.176,.54,.054),p(d,M+S*.154,.536,.292,.005,.48,.006).rotation.x=.15,p(d,M+S*.144,.264,.139,.005,.016,.39).rotation.x=.11,p(g,M+.084*S,.819,.479,.018,.122,.021),p(u,M+S*.084,.71,.328,.098,.052,.05,.019),(s||o)&&(p(f,M+S*.091,.508,.265,.05,.42,.017,.006).rotation.x=.17,p(g,M+S*.091,.59,.269,.063,.054,.02,.007))}for(let S=0;S<7;S++){let w=.368+S*.044;p(c,M,w,.299+(w-.54)*.15,.29,.039,.026,.008)}p(f,M,.916,.396,.122,.021,.009),p(l,y*.744,.35,.014,.065,.61,1.48,.032),p(c,y*.704,.48,.033,.036,.19,1.08,.015),p(g,y*.682,.532,-.054,.024,.021,.17),p(h,y*.669,.379,.031,.111,.073,.606,.032),p(f,y*.695,.611,0,.023,.013,1.21),p(m,y*.175,.328,.249,.025,.047,.073)}p(l,0,.235,-.032,.217,.317,1.18,.056),p(c,0,.402,.223,.191,.092,.382,.036),p(g,0,.394,-.137,.155,.016,.245,.008),p(u,0,.406,-.144,.111,.018,.185,.008),p(g,0,.467,-.115,.018,.14,.023),p(l,0,.53,-.115,.064,.056,.078,.022),p(g,.083,.448,.001,.019,.023,.207,.009).rotation.x=-.17,p(h,-.401,.079,-.434,.574,.015,.61,.006),p(u,-.401,.085,-.438,.554,.017,.591,.006);for(let y=-8;y<=8;y++)p(h,-.4+y*.03,.096,-.432,.011,.007,.526);p(g,-.628,.173,-.604,.092,.193,.019,.009).rotation.x=-.28;for(let y=-2;y<=2;y++)p(u,-.628,.171+y*.026,-.588-y*.007,.073,.013,.008).rotation.x=-.28;p(x,-.4,.43,-.701,.49,.007,.008);let _=[-.47,-.308].map((y,M)=>{let S=new Jt;S.position.set(y,.328,-.655),i.add(S),W(S,l,0,-.061,0,.021,.154,.022),W(S,g,0,-.15,.02,M?.069:.103,M?.154:.11,.025,.01);for(let w=-2;w<=2;w++)W(S,u,0,-.15+w*.018,.034,M?.048:.082,.006,.004);for(let w of[-1,1])for(let E of[-1,1])W(S,h,w*(M?.023:.039),-.15+E*(M?.065:.044),.034,.007,.007,.004);return Ee(S),S});p(l,0,.641,-.605,1.39,.24,.304,.068),p(h,0,.763,-.637,1.41,.132,.296,.052),p(f,0,.634,-.446,1.345,.018,.011),p(u,0,.661,-.433,.278,.163,.032,.014);for(let y=0;y<11;y++)p(y>8?m:x,(y-5)*.02,.654,-.415,.013,.046+.036*Math.sin(.76*y),.005);for(let y=0;y<3;y++)v(i,g,-.072+y*.072,.545,-.419,.023,.006);for(let y of[-1,1]){p(u,y*.598,.681,-.448,.15,.067,.03,.014);for(let M=-1;M<2;M++)p(g,y*.598,.68+.016*M,-.429,.136,.004,.005);v(i,g,-.386+y*.079,.714,-.432,.065,.006),v(i,x,-.386+y*.079,.714,-.426,.05,.002);for(let M=0;M<15;M++){let S=.68+M*.35;p(d,-.386+y*.079+.056*Math.sin(S),.714-.056*Math.cos(S),-.42,.002,.008,.004).rotation.z=S}p(m,-.386+y*.079,.721,-.42,.004,.055,.005).rotation.z=-.62}v(i,m,-.245,.619,-.429,.019,.003),p(u,-.245,.619,-.431,.024,.024,.009,.004),p(m,-.245,.619,-.424,.016,.004,.003);for(let y=0;y<4;y++)p(g,.315+y*.043,.597,-.442,.03,.017,.022,.004);Xt(i,h,lt(-.386,.6,-.49),lt(-.386,.685,-.244),.051),r.position.set(-.386,.69,-.24),r.rotation.x=-.22,i.add(r),v(r,h,0,0,0,.173,.022),v(r,d,0,0,.018,.17,.002);for(let y of[0,Math.PI,Math.PI*1.5]){let M=Math.cos(y),S=Math.sin(y);W(r,g,M*.098,S*.098,0,.138,.031,.024,.009).rotation.z=y}W(r,h,0,0,.017,.131,.102,.048,.022),W(r,f,0,.17,0,.019,.044,.047,.006),W(r,f,0,.004,.042,.044,.014,.005);for(let y of[-1,1])for(let M=-1;M<=1;M++)W(r,u,y*(.089+.016*M),0,.016,.011,.014,.008);return ap(i,r,{leather:c,grain:h,pad:u,accent:f,alloy:g,stitch:d},s,o),c.side=jt,zp(i,r,{pad:u,leather:c,grain:h,stitch:d,alloy:g,accent:f}),Ee(r),Ee(i),i.name="Passenger cell",i.scale.set(s?.77:1,[.965,1.126,.86,.93,1.235,.805,1.012,1.161,.821,1.035,1.248,.848][n],.92),i.position.y=[.221,.29,.18,.185,.383,.176,.215,.294,.166,.222,.35,.164][n],{root:i,move(y){r.rotation.z=-y.turn*1.28,_[0].rotation.x=y.brake?.36:.06,_[1].rotation.x=.07+y.throttle*.34}}}function Gp(n,t,e,i,r,s,o){let a=new Yn,c=new Ye(46,i,.015,22),l=t.cabin.clone();l.visible=!0,l.position.set(0,0,0),l.scale.set(1,1,1);let h=Sl(l,r,s,!0);if(h.draw(o,i,0),a.background=new St(858409),e===0){let p=new xe(new Ze(1.31,1.38,.086,64),new Ne({color:1452608,roughness:.4}));p.position.y=-.048,a.add(p);let v=new xe(new Fe(1.318,.007,5,80),new Yt({color:5226414}));v.rotation.x=Math.PI/2,v.position.y=-.02,a.add(v)}let u=new ji(16772567,3.3);u.position.set(2,4,-2);let d=new ji(12376575,2.2);d.position.set(-2,2,3),a.add(l,u,d,new zr(15398399,8951726,1.45));let[f,g,x]=[[[1.74,2.7,-1.18],[0,.45,0],43],[[.06,1.09,-.524],[0,.626,.377],87],[[-.38,.262,-.031],[-.443,.19,-.62],43],[[-.246,.985,.241],[-.188,.656,-.385],76]][e],m=lt(...g);c.position.set(...f),e===0&&c.position.sub(m).multiplyScalar(Math.max(1,1.04/i)).add(m),c.fov=e===0?x:Math.min(139,2*Te.radToDeg(Math.atan(Math.tan(Te.degToRad(x/2))*Math.max(1,1/i)))),c.updateProjectionMatrix(),c.lookAt(m),n.setScissorTest(!1),n.setViewport(0,0,innerWidth,innerHeight),n.render(a,c),h.dispose();for(let p of a.children)p.isMesh&&(p.geometry.dispose(),p.material.dispose())}function Hp(n){let t=new Jt,e=new ye({color:1646117});for(let r of[-.387,.387])W(t,e,r,.54,.414,.52,.775,.177).rotation.x=.153,W(t,e,r,.924,.478,.319,.226,.149).rotation.x=.155;W(t,e,0,.64,-.605,1.39,.24,.304),W(t,e,0,.28,0,1.43,.17,1.46),Ee(t),t.position.copy(n.position),t.scale.copy(n.scale),t.name="Distant seat silhouettes";let i=new Fr;return i.addLevel(n,0),i.addLevel(t,15.5,.13),t.visible=!1,i}function Wp(n,t,e,i,r,s){let o=new Set;for(let d of s)d.traverse(f=>{f.material&&o.add(f.material)});let a={value:new ge},c={value:Array.from({length:8},()=>new ge)},l={value:new ge},h={value:0};for(let d of n.children){if(!d.isMesh)continue;let f=d.material,g=f===t,x=f===e,m=f===i,p=o.has(f)?d.material=f.clone():f,v=p.onBeforeCompile,_=p.customProgramCacheKey();p.customProgramCacheKey=()=>_+"-panels-"+[g,x,m].join("-"),p.onBeforeCompile=function(y,M){v.call(this,y,M),y.uniforms.dents=l,y.uniforms.seams=c,y.uniforms.strikes=a,y.uniforms.roadFilm=h,y.vertexShader=`varying vec3 panelXYZ; varying float bruise; uniform vec4 dents, strikes, seams[8];
       float crushAt(vec4 h, float u, float v) {
        vec2 q=vec2((u-h.y)*3.1,(v-h.w)*5.3);
        float r=dot(q,q);
        return h.z*(1.-smoothstep(.04,3.,r))*(1.-1.42*smoothstep(.35,1.9,r));
       }
`+y.vertexShader.replace("#include <begin_vertex>",`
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
       float dentDepth=0.;
       if(endDent+sideDent>.0001){
         bool bumper=endDent>sideDent;
         int panelIndex=bumper?(position.z>0.?2:0):(position.x>0.?6:4);
         float uPanel=bumper?position.x:position.z;
         dentDepth=(crushAt(seams[panelIndex],uPanel,position.y)+crushAt(seams[panelIndex+1],uPanel,position.y))*smoothstep(.0,.18,max(endDent,sideDent));
         if(bumper) transformed.z-=sign(position.z)*.074*dentDepth;
         else transformed.x-=sign(position.x)*.052*dentDepth;
       }
       bruise=max(endDent,sideDent)*fold+.43*abs(dentDepth);
     `),y.fragmentShader=`varying vec3 panelXYZ; varying float bruise; uniform float roadFilm; uniform vec4 dents,strikes;
`+y.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float isEnd=smoothstep(1.16,1.54,abs(pc.z));
       float localOffset=mix(pc.x>0.?strikes.w:strikes.z,pc.z>0.?strikes.y:strikes.x,isEnd);
       float panelHit=mix(pc.x>0.?dents.w:dents.z,pc.z>0.?dents.y:dents.x,isEnd);
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${m?`
        ${Iu}
       `:""}
       ${g||x?`
        ${Pu}
       `:""}
       ${g?`
        outgoingLight+=vec3(.035,.039,.044)*grit*pow(angle,2.);
        vec2 scuffPt=vec2(along-localOffset,pc.y-.492);
        float scratchLen=length(scuffPt*vec2(.77,1.8));
        float ridgeD=abs(scratchLen-.24+.035*sin(along*13.1)+.013*sin(38.*pc.y));
        float foldedMetal=smoothstep(.135,.42,bruise)*exp(-42.*ridgeD);
        outgoingLight=mix(outgoingLight,outgoingLight*.21+vec3(.19,.195,.2)*step(.252,scratchLen),foldedMetal*.78);
        float primer=smoothstep(.24,.61,bruise)*(1.-smoothstep(.08,.34,scratchLen+.095*grit));
        outgoingLight=mix(outgoingLight,vec3(.103,.105,.096)*(.47+grit),primer*.85);
        float creaseUV=abs(pc.y-.385-.035*pc.z);
        outgoingLight+=vec3(.044)*exp(-creaseUV*90.)*smoothstep(.87,.94,abs(pc.x));
       `:""}
       ${x?`
        vec2 hit=vec2(along-localOffset*.66,pc.y-1.018);
        float splitLine=abs(sin(atan(hit.y,hit.x)*6.+sin(length(hit)*36.)*.22+grit*.13));
        float fracture=(1.-smoothstep(.015,.063,splitLine))*(1.-smoothstep(.09,.38,length(hit)));
        float spread=length(hit);
        float rings=abs(sin(62.*spread+1.7*sin(hit.x*23.)+cos(hit.y*42.)));
        float chips=(1.-smoothstep(.02,.12,rings))*(1.-smoothstep(.07,.225,spread));
        float spider=smoothstep(.24,.51,panelHit)*max(fracture,chips*.74);
        outgoingLight+=vec3(.68,.82,.88)*spider;
        diffuseColor.a+=spider*.35;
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
       ${f.userData.lamp?`
        float cellBreak=step(.28,fract(sin(floor(pc.x*27.)*52.17)*27187.));
        float lost=smoothstep(.2,.51,bruise)*(.56+.44*cellBreak);
        outgoingLight=mix(outgoingLight,vec3(.018,.016,.019),lost);
       `:""}
       #include <opaque_fragment>
     `),g&&(y.fragmentShader=y.fragmentShader.replace("#include <lights_physical_fragment>",`
         vec3 bentFace=cross(dFdx(vViewPosition),dFdy(vViewPosition));
         bentFace*=inversesqrt(max(dot(bentFace,bentFace),1e-18));
         normal=normalize(mix(normal,bentFace*sign(dot(normal,bentFace)),.72*smoothstep(.08,.78,bruise)));
         roughnessFactor=mix(roughnessFactor,.83,.81*smoothstep(.15,.68,bruise));
         #include <lights_physical_fragment>
      `))}}let u="";return(d,f)=>{let g=d.gear.crush,x=g?.length?g.join("|"):"";if(u!==x){for(let m of c.value)m.set(0,0,0,0);for(let m of g??[]){let p=m[0]*2;c.value[p+ +(c.value[p].z>0)].fromArray(m)}u=x}a.value.fromArray(d.gear.strikes),l.value.fromArray(d.gear.panels),h.value=d.soil??Math.min(1,Math.max(0,d.d)/(f==="Dust"?300:3100)),r.emissive.setRGB(.87,.075,.005).multiplyScalar(Math.max(0,d.tyres.rotor-185)/360)}}function Xs(n,t){Object.assign(n.uniforms,t.userData.atmosphere),n.fragmentShader=`
 uniform vec3 skyTint, haze, solarDir, solarRGB;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+n.fragmentShader}function qp(n,t,e,i,r){var p;let s=e.material.map,o=n.children.find(v=>v.isHemisphereLight),a={color:t.color.clone(),fog:n.fog.color.clone(),density:n.fog.density},c=s.userData.atmosphere={skyTint:{value:new St},solarDir:{value:new O},solarRGB:{value:new St},haze:{value:new St},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0},skyTime:{value:0}};n.userData.skyLight=c,e.material.onBeforeCompile=v=>{Xs(v,s),v.vertexShader=`varying vec3 skyRay;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
skyRay=position;`).replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.z=gl_Position.w;`),v.fragmentShader=`varying vec3 skyRay;
`+v.fragmentShader,v.fragmentShader=`
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    `+v.fragmentShader,v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)};let l;function h(){return[t.color,o.color,o.groundColor,n.fog.color,c.skyTint.value,c.haze.value].map(v=>v.clone()).concat([t.intensity,o.intensity,n.environmentIntensity,n.fog.density,r.roughness,c.wet.value,c.amber.value,c.daylight.value,c.veil.value])}let u=(v,_,y)=>v.map((M,S)=>S<6?M.clone().lerp(_[S],y):M+(_[S]-M)*y);function d(v){[t.color,o.color,o.groundColor,n.fog.color,c.skyTint.value,c.haze.value].forEach((_,y)=>_.copy(v[y])),[t.intensity,o.intensity,n.environmentIntensity,n.fog.density,r.roughness,c.wet.value,c.amber.value,c.daylight.value,c.veil.value]=v.slice(6)}let f,g,x,m;return(p=n.userData).lamps??(p.lamps={value:0}),function v({time:_,weather:y,front:M},S=0,w=0){if(!M&&_==="Day to night"){x!==y&&(x=y,m=["Day","Sunset","Night"].map(Q=>{let G=v({time:Q,weather:y},S);return[h(),G]})),l=null,c.skyTime.value=S;let P=w<.5?0:1,k=2*w-P,V=k*k*(3-2*k),[Y,tt]=m[P],[nt,ft]=m[P+1];return d(u(Y,nt,V)),tt+(ft-tt)*V}if(M){let{event:P,mix:k,sun:V}=M;f!==P&&(f=P,g=[P.time,P.finish].flatMap(nt=>[P.weather,P.front].map(ft=>{let Q=v({time:nt,weather:ft},S);return[h(),Q]}))),l=null,c.skyTime.value=S;let Y=nt=>u(g[nt][0],g[nt+1][0],k);d(u(Y(0),Y(2),V));let tt=nt=>g[nt][1]*(1-k)+g[nt+1][1]*k;return tt(0)*(1-V)+tt(2)*V}c.skyTime.value=S;let E=i===3,b=_==="Night"||_==="Circuit"&&E,T=y==="Rain",A=y==="Dust",R=y==="Mist",C=_==="Sunset",B=b?1:T?.68:C||R?.39:0,I=_+y;if(I===l)return B;l=I,c.wet.value=+T,c.amber.value=C?E?.94:.54:0,c.daylight.value=E&&!b?1:0,c.veil.value=R?.91:A?.48:T?.39:0;let L=c.skyTint.value;L.set(b?E?16777215:4347788:C?16159352:16777215),T&&L.multiplyScalar(.64),E&&!b&&L.multiplyScalar(2.15),t.color.copy(a.color),_!=="Circuit"&&t.color.set(b?10337535:C?16755561:16774367),(T||R)&&t.color.lerp(new St(13822463),.72),t.intensity=(b?1.22:C?3.09:3.44)*(T?.49:R?.61:1),o.color.set(b?9018108:C?16762010:15070463),o.groundColor.set(b?5584995:13350560),o.intensity=b?E?1.22:.82:T?1.84:1.22,n.environmentIntensity=b?E?1.04:.51:T?1.05:1.59;let F=n.fog;return F.color.copy(a.fog),_!=="Circuit"&&F.color.set(b?1648975:C?16358518:12048098),(A||R||T)&&F.color.set(A?13998436:R?14016491:8821933).multiplyScalar(b?.115:1),c.haze.value.copy(F.color),F.density=R?.0165:A?.0105:T?.008:a.density,r.roughness=T?.28:E&&b?.42:.81,B}}function Xp(n,t){let e=new Vo,i=new fe(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position);let r=new Float32Array(n*4);for(let a=0;a<r.length;a++)r[a]=Math.random();e.setAttribute("seed",new pr(r,4));let s=new rn({transparent:!0,depthWrite:!1,side:jt,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new St},opacity:{value:0}},vertexShader:`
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
    }`}),o=new xe(e,s);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function Yp(n,t){let e=Xp(4100,!0),i=Array.from({length:4},()=>Xp(108,!1));n.add(e,...i);let r=new Float32Array(144),s=new ee,o=new He(r,3);s.setAttribute("position",o);let a=new Ro(s,new Ds({color:16765817,transparent:!0,depthWrite:!1,blending:Ki}));return a.frustumCulled=!1,n.add(a),(c,l,h,u,d,f,g)=>{let x=h.weather==="Rain",m=h.weather==="Dust",p=g.gear.shock;if(a.visible=!u&&h.motion&&p>.025&&h.camera!=="Cockpit",a.visible){let M=g.gear.zone,S=l[c.indexOf(g)].root;a.position.copy(S.position),a.quaternion.copy(S.quaternion),a.material.opacity=Math.min(1,p*2.8);for(let w=0;w<24;w++){let E=w*2.4,b=(d*4+w*.618)%1;for(let T=0;T<2;T++){let A=b+.07*T,R=M<2?.76*Math.sin(E):M===3?1.09:-1.09;o.setXYZ(2*w+T,R+A*.85*Math.cos(E),Math.max(.1,.34+A*(1.2+Math.sin(E))-1.6*A*A),(M===0?-2.1:M===1?2.1:0)+A*(2.72+.88*Math.sin(E)))}}o.needsUpdate=!0}let v={Economy:.32,Balanced:.68,High:1,Auto:.78}[h.quality],_=(M,S,w,E,b)=>{M.geometry.instanceCount=Math.round(S*v);let T=M.material.uniforms;T.seconds.value=d,T.speed.value=w,T.tint.value.set(E),T.opacity.value=b},y=h.front?.rain??Number(x);e.visible=y>.015,e.visible&&_(e,4100*y,g.v/65,14808319,(f?.49:.68)*Math.sqrt(y)),i.forEach((M,S)=>{let w=c[S],E=w&&!x&&!m&&(w.gear.sliding||w.slip>.41||w.tyres.rotor>460&&w.brake),b=w?.gear.shock||0;M.visible=!!w&&!u&&l[S].root.visible&&w.v>4&&(b>.18||E||x||m||Math.abs(w.x)>5.21||t===2&&w.brake),M.visible&&(M.position.copy(l[S].root.position),M.quaternion.copy(l[S].root.quaternion),_(M,108,w.v/65,b>.18?16757850:E?13159377:x?14478079:t===2||m?14129504:13218188,(E?Math.min(.49,.09+w.slip*.29+Math.abs(w.gear.yaw)):Math.min(.27,w.v*.005))*(f?.69:1)))})}}function wh(n,t,e,i,r=0,s=0){let o=0,a=n.length-1;for(;a-o>1;){let g=o+a>>1;n[g][16][2]<t?o=g:a=g}let c=n[o],l=n[a],h=Math.floor(e),u=e-h,d=Math.max(0,Math.min(1,(t-c[16][2])/(l[16][2]-c[16][2]))),f=(g,x)=>g[16+i*h][x]*(1-u)+g[16+i*(h+1)][x]*u;return[0,1,2].map(g=>f(c,g)*(1-d)+f(l,g)*d+[r*i,s,0][g])}function Zp(n,t,e,i){let{index:r,body:s,trim:o,black:a,enamel:c,lip:l,disc:h}=n,u=r%3===0,d=r%3===1,f=t[0][16][2],g=t.at(-1)[16][2],x=(v,_)=>Array.from({length:v+1},(y,M)=>_(M/v)),m=e[0]+i+.139,p=e[1]-i-.133;for(let v of[-1,1]){let _=(w,E,b=0,T=0)=>wh(t,w,E,v,b,T);for(let w of[-1,1]){let E=w<0?m:p,b=x(29,T=>{let A=6.5+8.18*T,R=E-w*(.047*Math.sin(T*3.14)+(.045+.097*+!d)*T**6);return _(R,A,.004,.003*(1-T))});_e(s,a,b,.0058,31),_e(s,c,b.slice(3).map(([T,A,R])=>[T+v*.001,A,R-w*.009]),.0034,24)}d&&_e(s,a,x(19,w=>_(.35+.042*w,6.6+8*w,.004)),.005,21),_e(s,o,x(23,w=>_(m+.08+(p-m-.16)*w,14.68,.004)),.0058,23);let y=x(29,w=>{let E=m+(p-m)*w,b=11.18+.85*Math.sin(w*3.02+.23)-.81*w*w,T=Math.sin(Math.PI*w)**.67;return[[-.45,.001],[-.15,.017],[0,.019],[.22,.007],[.47,-.003]].map(([A,R])=>_(E,b+A,R*T))});It(s,c,y);let M=x(31,w=>_(f+.082+(-1.01-f)*w,3.09+1.06*w+.16*Math.sin(w*3.14),0,.005));_e(s,o,M,.005,33);let S=x(30,w=>{let E=f+.18+(-1.16-f)*w,b=Math.sin(w*Math.PI)**1.2*(d?.018:u?.024:.032);return[[4.19,-.003],[4.56,b*.8],[4.81,b],[5.21,b*.61],[5.49,-.002]].map(([T,A])=>_(E,T,0,A))});if(It(s,c,S),_e(s,o,x(17,w=>_(g-.062-.86*w,5.71+.25*w,.002,.005)),.0047,18),!d){let w=x(18,E=>{let b=.01+5.87*E,T=(u?.031:.048)*(1-E**5);return[[-.17,-.003],[-.091,.38*T],[-.012,T],[0,.72*T],[0,-.006]].map(([A,R])=>_(g+A,b,0,R))});It(s,r===3||u?c:l,w)}if(v===(r%2?1:-1)){let w=(E,b)=>x(34,T=>_(e[1]+.15+.091*E*Math.cos(2*Math.PI*T),6.53+.96*E*Math.sin(2*Math.PI*T),b,b));if(It(s,a,[w(.01,.006),w(1.05,.006)]),It(s,d?c:h,[w(.01,.009),w(.84,.009)]),_e(s,l,w(.97,.008),.004,34),!d)for(let E=0;E<6;E++){let b=E*Math.PI/3,T=_(e[1]+.15+.056*Math.cos(b),6.53+.59*Math.sin(b),.012,.012);_e(s,a,[T,[T[0]+v*.003,T[1]+.003,T[2]]],.005,2)}}}}function $p(n,t,e,i,r,s,o){let a=new Jt;a.name="Brake carrier",n.add(a),a.position.set(e*i,r,s),a.scale.x=e;let c=new Ne({color:11253954,metalness:.68,roughness:.24}),l=new Ne({color:1515561,metalness:.37,roughness:.56});for(let h of[-1,1]){let u=.047*h;W(a,t,.122,u,.62*o,.045,.108,.089,.015).rotation.x=-h*.206,Xt(a,c,lt(.14,u,.65*o),lt(.151,u,.65*o),.012,8),Xt(a,l,lt(.151,u,.65*o),lt(.153,u,.65*o),.006,6)}W(a,t,.127,0,.646*o,.042,.096,.095,.019),W(a,l,.15,0,.646*o,.005,.048,.061,.002);for(let h=-1;h<=1;h++)W(a,c,.154,.011*h,.646*o,.003,.005,.039).rotation.x=.3;for(let h of[-1,1])W(a,l,.103,h*.027,.797*o,.048,.061,.009,.004);return Ee(a),a}function jp(n,t,e,i){for(let s=0;s<24;s++){let o=s*Math.PI/12,a=(l,h,u=0)=>lt(l,t*h*Math.cos(o+u),t*h*Math.sin(o+u));Xt(n,i,a(.109,.752),a(.112,.752),.005,7),s%2===0&&Xt(n,e,a(.11,.476),a(.118,.476),.008,6);let c=W(n,e,.099,t*.82*Math.cos(o),t*.82*Math.sin(o),.015,.011,.009);c.rotation.x=o+.22}let r=e;r.customProgramCacheKey=()=>"gp-rotor-brushing",r.onBeforeCompile=s=>{s.vertexShader=`varying vec3 brakePt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
brakePt=position;`),s.fragmentShader=`varying vec3 brakePt;
`+s.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float sweepR=length(brakePt.yz);
 float brush=sin(sweepR*2180.)*.09+sin(sweepR*620.)*.108;
 diffuseColor.rgb*=.91+brush*(1.-smoothstep(.002,.01,fwidth(sweepR)));
 diffuseColor.rgb*=mix(vec3(.29,.32,.36),vec3(1.),smoothstep(.107,.14,sweepR));
 `)}}var Th=new Map;function Jp(n){let t=n%3;if(Th.has(t))return Th.get(t);if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=2048,e.height=64;let i=e.getContext("2d");if(!i?.fillText)return null;i.fillStyle="#000",i.fillRect(0,0,e.width,e.height),i.fillStyle="#eee",i.font="italic 900 48px Arial",i.textAlign="center";let r=["GRAND TOURING","TRAIL SPORT","APEX SERIES"];for(let o of[0,1024]){i.fillText("COASTLINE",o+228,52),i.font="bold 31px Arial",i.fillText(r[t],o+757,43);for(let a=0;a<4;a++)i.fillRect(o+464+a*12,16,6,34);i.font="italic 900 48px Arial"}let s=new Ue(e);return s.wrapS=en,s.anisotropy=4,Th.set(t,s),s}function Kp(n,t,e,i){let{body:r,index:s,lip:o,enamel:a,disc:c,trim:l}=n,h=s%3===2,u=t[0][0],d=t.at(-1)[0];for(let f of[-1,1]){let g=[];for(let p=0;p<=14;p++){let v=p/14,_=t[0][1]*(.66+.338*v),y=e(_,u)-.052-.026*Math.sin(v*Math.PI),M=i+.031+(.057+(h?.089:.018))*v**3;g.push([[_*f,M,y+.098],[f*_,M+.011,y],[f*_,M,y-.009],[f*_,M-.013,y+.038]])}It(r,o,g),_e(r,h?c:a,g.map(p=>p[1]),.004,15);let x=t.at(-1)[1],m=Array.from({length:15},(p,v)=>{let _=v/14,y=x*(.74+.253*_),M=e(y,d)+.031,S=i-.023+.056*_*_;return[[f*y,S+.045,M-.12],[f*y,S+.024,M],[f*y,S,M+.013],[f*y,S-.021,M-.013],[f*y,S-.028,M-.155]]});It(r,o,m),_e(r,l,m.map(p=>p[1]),.006,15)}}function Qp(n,t,e){let i=[.045,.021,.076,.047,.029,.073,.041,.023,.071,.042,.029,.062][e],r=t[1]-.2;for(let s of n){let o=s[16][2],a=(o-t[0])/(t[1]-t[0]),c=Math.max(0,Math.sin(Math.PI*Math.max(0,Math.min(1,a)))),l=Math.exp(-(((o-r)/.49)**2)),h=Math.exp(-(((o-.39)/.52)**2)),u=Math.exp(-(((o-t[0])/.53)**2));for(let d of[-1,1])for(let f=5;f<=14;f++){let g=s[16+d*f],x=Math.exp(-(((f-7.6)/2.28)**2)),m=Math.exp(-(((f-12.5)/1.01)**2)),p=Math.exp(-(((f-10.1)/.93)**2));g[0]+=d*i*((l+.4*u)*x*.84-.68*m*h*c+.25*p*c),g[1]+=i*(x*(.39*l+.21*u)+.19*p*h)}}return n}function tm(n,t,e,i){let{body:r,index:s,black:o,enamel:a,lip:c,disc:l,chrome:h}=n,u=s%3===2,d=s%3===1,f=u?.59:d?.37:.49,g=(x,m)=>Array.from({length:x+1},(p,v)=>m(v/x));for(let x of[-1,1]){let m=(M,S,w=0,E=0)=>wh(t,M,S,x,E,w),p=e[1]-i-.19,v=(M,S,w)=>{let E=p-f*(1-M)+S*.068,b=(.26+.74*Math.sin(.12+M*2.72)**.7)*(d?.42:u?1.04:.72);return m(E,12.91-.54*M+S*b,0,w)},_=g(18,M=>[-1,-.42,.32,1].map(S=>v(M,S,.007)));It(r,o,_);for(let M of[-1,1]){let S=g(21,w=>[v(w,M*.97,.009),v(w,M*1.04,.019),v(w,M*1.21,.014),v(w,M*1.31,-.003)]);It(r,M<0?a:c,S)}if(d)_e(r,h,g(14,M=>v(M,.04,.014)),.009,18);else for(let M=0;M<(u?4:2);M++){let S=.88-M*.174;It(r,c,g(8,w=>[v(S-.046,1.8*w-.9,.01),v(S,1.8*w-.9,.031),v(S+.016,1.8*w-.9,.011)]))}let y=g(30,M=>{let S=e[1]-.71+M*1.22,w=Math.sin(M*Math.PI)**1.8*(u?.042:d?.018:.033);return[[5.36,-.004],[5.78,w*.64],[6.22,w],[6.63,w*.72],[7.41,-.005]].map(([E,b])=>m(S,E,b))});if(It(r,a,y),u)for(let M=0;M<5;M++){let S=e[0]+i*(.11+M*.123),w=(E,b)=>m(S+E*.045,5.28+1.35*E,b);It(r,o,g(7,E=>[w(E,.008),m(S+E*.045+.024,5.28+1.35*E,.008)])),_e(r,c,g(7,E=>w(E,.016)),.006,8)}for(let M=0;M<3;M++){let S=m(-.39+M*.33,14.28,0,.008);Xt(r,l,lt(...S),lt(S[0]+x*.006,S[1],S[2]),.011,8),Xt(r,o,lt(S[0]+x*.006,S[1],S[2]),lt(S[0]+x*.007,S[1],S[2]),.005,6)}}}function $r(n,t,e,i,r){let s=(t[0].length-1)/2,o=(l,h,u)=>{let d=s+l*e,f=Math.min(Math.floor(d),t[0].length-2),g=Math.min(Math.floor(h),t.length-2),x=(m,p)=>t[m][f][p]*(1-(d-f))+t[m][f+1][p]*(d-f);return[0,1,2].map(m=>x(g,m)*(1-(h-g))+x(g+1,m)*(h-g)+[0,u,-u*.49][m])},a=l=>Array.from({length:25},(h,u)=>l(u/24)),c=Math.min(1,(t.length-1)/8);It(n,r,a(l=>[o(2*l-1,0,.004),o(2*l-1,c*.89,.004)])),_e(n,i,a(l=>o(2*l-1,0,.009)),.011,25);for(let l of[-1,1]){let h=(u,d)=>o(.425*l-.435+u*.81,(1.04+u*(1-u)*.49+(l>0?.44:0))*c,d);_e(n,r,a(u=>h(u,.017)),.009,24),_e(n,i,a(u=>h(.14+u*.72,.026)),.0065,22),_e(n,r,[o(.425*l+.272,.29*c,.017),o(.425*l+.13,.68*c,.028),h(.5,.03)],.009,8)}}function em(n,t,e,i){let r=[1,.58,1.34,.89,.42,1.26,.93,.61,1.32,1.04,.72,1.17][t];for(let s of n)for(let o of[-1,1]){let a=g=>s[16+o*g],c=a(0)[2],l=Math.max(0,Math.min(1,(-c-.99)*4,(c-n[0][16][2])*2.6)),h=Math.max(0,1-(c/.97)**2),u=Math.exp(-(((c-e[1])/(i*1.34))**2)),d=Math.exp(-(((c-e[0])/(i*1.18))**2));a(10)[0]+=o*.009*h,a(11)[0]-=o*.008*h,a(12)[0]-=o*.023*h*r,a(13)[0]-=o*.037*h*r,a(13)[1]+=h*(.026+.035*c)*r,a(14)[0]+=o*.011*h;let f=(.029*u+.023*d)*r;for(let[g,x]of[[5,.41],[6,1],[7,.82],[8,.27]])a(g)[1]+=x*f;a(2)[1]-=.022*r*l,a(3)[1]+=.009*l,a(4)[1]+=.016*r*l}return n.map(s=>{let o=s.slice(16),a=Ge([s[15],...o.slice(0,15)],2).slice(2);return _i([...a,...o.slice(15)])})}function nm({body:n,index:t,lip:e,trim:i,disc:r,brass:s,black:o,enamel:a},c,l,h,u,d,f){let g=l[0][0],x=l.at(-1)[0],m=[2,5,8,11].includes(t),p=(v,_,y)=>{let M=E=>{let b=17;for(;b<22&&E[b][0]<Math.abs(v);)b++;let T=E[b-1],A=E[b];return T[1]+(A[1]-T[1])*(Math.abs(v)-T[0])/(A[0]-T[0])},S=Math.max(1,l.findIndex(E=>E[0]>=_)),w=(_-l[S-1][0])/(l[S][0]-l[S-1][0]);return[v,M(c[S-1])*(1-w)+M(c[S])*w+y,f(v,_)]};for(let v of[-1,1]){let _=h[0]-.063,y=m?.403:.322,M=m?.178:.127,S=(A,R,C)=>{let B=.257+.086*A+t%3*.019;return p(v*(B+R*M*(.79+.21*A)),_+y*(A-.5),C)},w=Array.from({length:14},(A,R)=>{let C=R/13,B=.5*Math.min(1,.76+Math.min(C,1-C)*4);return[-B,0,B].map(I=>S(C,I,.009))});It(n,o,w);for(let A of[0,2])_e(n,e,w.map(R=>R[A]),.008);let E=m?6:4;for(let A=0;A<E;A++){let R=(A+.65)/E,C=[-.44,0,.44].map(B=>[S(R-.043,B,.01),S(R+.015,B,.024),S(R+.03,B,.022),S(R+.035,B,.01)]);It(n,i,C,!0),_e(n,r,C.map(B=>B[1]),.0027,4)}let b=l.filter(([A])=>A>h[0]+u+.1&&A<h[1]-u-.1).map(([A,R])=>{let C=Math.max(0,(A-.37)*1.87),B=d-.042+.012*Math.cos(A*3),I=R+(m?.084:.055)+.028*C;return[[v*(R-.082),d+.035,A],[v*I,B+.05+.13*C*C,A],[v*(I+.008),B+.016,A],[v*(I-.018),B,A],[v*(R-.1),B,A]]});It(n,e,b,!0),_e(n,m?r:a,b.map(A=>A[1]),.008,22);let T=Array.from({length:22},(A,R)=>{let C=R/21,B=C*l[0][1]*1.035,I=f(B,g)-.088+.079*C**6,L=d-.029+.041*C**6;return[[v*B,L+.03,I+.19],[v*B,L+.033,I+.025],[v*B,L+.022,I],[v*B,L,I+.005],[v*B,L-.006,I+.15]]});It(n,e,T,!0),_e(n,r,T.map(A=>A[2]),.0036,22);for(let A=0;A<4;A++){let R=v*(.79+.024*A);if(Math.abs(R)>l.at(-1)[1]-.02)continue;let C=W(n,s,R,d+.11+.005*A,f(R,x)+.021,.02,.018,.008);C.rotation.y=.24*R}}for(let v=-1;v<=1;v++){let _=p(v*.033,g+.131,.008),y=p(v*.033+.016,g+.193,.008);_e(n,v?r:s,[_,y],.011,3)}}var im={9:{base:.149,track:.969,radius:.368,axles:[-1.4,1.39],flare:[1.105,1.128],body:[[-2.44,.803,.572,.524],[-2.21,.982,.674,.704],[-1.78,1.044,.748,.829],[-1.39,1.074,.774,.89],[-.83,.98,.82,.849],[-.05,.951,.835,.842],[.88,1.017,.87,.95],[1.38,1.088,.916,1.057],[1.92,1.044,.959,.965],[2.334,.949,.921,.836]],cabin:[[-.868,.793,.806,.842,.597],[-.521,.825,.809,1.06,.633],[-.158,.853,.822,1.298,.662],[.247,.864,.834,1.392,.683],[.774,.869,.86,1.35,.661],[1.282,.851,.888,1.167,.629],[1.817,.787,.93,.973,.49]],optics:{head:[.67,.494,-2.441,.79,.27],tail:[.67,.69,2.348,.8,.36],pipe:[.663,.279,2.438,.47,.33]}},10:{base:.275,track:.971,radius:.429,axles:[-1.35,1.29],flare:[1.119,1.125],body:[[-2.217,.883,.922,.866],[-1.996,1.039,1.004,.978],[-1.352,1.083,1.092,1.117],[-.918,1.015,1.104,1.093],[-.384,.988,1.102,1.081],[.518,1.004,1.13,1.107],[1.308,1.088,1.155,1.16],[1.931,1.064,1.164,1.1],[2.163,.944,1.168,1.08]],cabin:[[-1.011,.863,1.032,1.13,.737],[-.827,.873,1.05,1.386,.744],[-.557,.904,1.071,1.678,.79],[-.292,.911,1.086,1.749,.79],[.528,.917,1.103,1.774,.784],[1.238,.92,1.126,1.737,.791],[1.623,.91,1.118,1.644,.776],[2.07,.877,1.108,1.124,.76]],optics:{head:[.691,.726,-2.226,.64,.49],tail:[.75,.954,2.174,.63,.375],pipe:[.714,.381,2.26,.42,.39]}},11:{base:.098,track:1.016,radius:.36,axles:[-1.52,1.42],flare:[1.156,1.166],body:[[-2.53,.737,.287,.381],[-2.315,.999,.361,.57],[-1.935,1.093,.444,.763],[-1.537,1.116,.473,.873],[-1.048,1.064,.532,.793],[-.685,.983,.612,.63],[-.103,.866,.633,.59],[.594,.934,.707,.644],[1.221,1.095,.786,.931],[1.63,1.136,.801,.976],[2.104,1.083,.818,.855],[2.463,.998,.819,.772]],cabin:[[-1.39,.569,.476,.511,.31],[-1.11,.701,.519,.744,.402],[-.736,.747,.568,.989,.491],[-.273,.751,.594,1.144,.553],[.29,.718,.666,1.183,.532],[.748,.623,.699,1.074,.427],[1.476,.453,.76,.822,.268]],optics:{head:[.739,.331,-2.526,.73,.249],tail:[.724,.644,2.494,.89,.241],pipe:[.33,.345,2.537,.46,.29]}}};function rm({index:n,kit:t,b:e,line:i,tube:r,trace:s,front:o,rear:a,black:c,chrome:l,led:h,red:u,lip:d,enamel:f,glass:g,mat:x},m){let p=n===9,v=n===10,_=(y,M,S=.083)=>s(m,a,M,[[0,y],[.385,y+.013],[.64,y+.047],[.88,y+.025]],.014,S);if(p){_(.714,u);for(let[y,M,S]of[[.115,c,.045],[.097,u,.071],[.064,d,.09]]){let w=m*.696;r(M,[w,.64,a-.09],[w,.64,a+S-.048],y,32)}for(let y=0;y<7;y++)e(l,m*(.084+y*.048),.349,o-.048,.012,.201,.014);for(let y of[.437,.515])s(m,o,h,[[.429,y],[.599,y+.035],[.817,y+.08]],.015,.07);for(let y=0;y<3;y++)e(d,m*1.012,.642,-.944+.083*y,.022,.147,.036,.006).rotation.x=.37;e(l,m*.98,.281,.069,.043,.027,1.802),m===1&&e(u,0,.989,1.853,.529,.017,.051,.006)}else if(v){let y=x(11250337,.47,.49);for(let M of[.548,.79]){let S=o+.14*M*M;for(let[w,E,b]of[[l,.112,.057],[c,.099,.068],[h,.084,.079]])r(w,[M*m,.714,S],[M*m,.714,S-b],E,20)}for(let M=0;M<4;M++)e(d,m*(.066+M*.092),.656,o-.027,.067,.27,.047,.017);for(let M of[o,a]){e(y,m*.377,.32,M+Math.sign(M)*.043,.727,.142,.117,.04);for(let S=0;S<3;S++)e(c,m*(.16+S*.17),.304,M+Math.sign(M)*.106,.092,.082,.02)}for(let M of[.585,.794]){e(c,m*M,.92,a+.009-M*M*.12,.21,.308,.106,.037);for(let S=0;S<3;S++)e(u,m*M,.829+S*.093,a+.077-M*M*.12,.17,.048,.023,.01)}for(let M of[-.866,1.789])e(d,m*1.005,.307,M,.21,.343,.04);if(t[6]!==2&&(e(d,m*.639,1.799,.442,.068,.077,1.66,.023),!t[6])){e(c,m*.341,1.825,-.343,.696,.16,.204,.033);for(let M=0;M<6;M++)e(h,m*(.067+M*.11),1.828,-.452,.088,.098,.025,.012)}e(d,m*.425,1.711,1.542,.87,.077,.36,.029)}else{for(let y of[.292,.348])s(m,o,h,[[.441,y-.045],[.631,y],[.846,y+.08]],.012,.076);for(let y=0;y<7;y++){let M=.45+y*.073;s(m,a,u,[[M,.535+y*.012],[M+.059,.708+y*.002]],.023,.084)}_(.718,u,.088),i(d,[[m*.92,.72,.4],[m*.909,.964,.996],[m*.863,.94,1.63],[m*.825,.829,2.056]],.062);for(let y=0;y<3;y++)e(d,m*(.81+y*.091),.197,a-.155,.021,.177,.445).rotation.x=-.146;if(t[6]===2)e(g,m*.271,.813,1.729,.536,.024,.564,.009);else for(let y=0;y<6;y++)e(t[6]?f:d,m*.267,.85-y*.004,1.351+y*.132,.473,.04,.104,.009).rotation.x=.24}}var wl={...im,6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function sm({body:n,index:t,glass:e,enamel:i,trim:r,lip:s,black:o,chrome:a,kit:c,b:l,line:h,tube:u,lamps:d,facet:f,trace:g,front:x,rear:m,zAt:p,base:v,red:_,led:y,mat:M}){let S=wl[t],w=t===7||t===10,E=t===8||t===11,b=t===6,T=t===9?[s,i,M(12559731)][c[6]||0]:b?[i,s,M(16772551)][c[6]||0]:E?s:i,A=Ge(S.cabin,6).map(([P,k,V,Y,tt])=>_i([[0,Y],[.64*tt,Y-.008],[.92*tt,Y-.036],[tt,Y-.082],[(k+tt)/2,V+(Y-V)*.45],[k,V]].map(([nt,ft])=>[nt,ft,P+nt*nt*(P<0?.16:-.09)]))),R=14,C=w?30:24;It(n,e,A.slice(0,R+1)),$r(n,A,3,s,o),It(n,e,A.slice(C)),It(n,T,A.slice(R,C+1).map(P=>P.slice(2,-2)));let B=S.body.at(-1)[2],I=c[2]>=2||!c[2]&&t===8,L=I?B+.37:B+.036,F=m-.122;if(I||c[2]||b)for(let P=0;P<(c[2]===3?2:1);P++){let k=Array.from({length:29},(V,Y)=>{let tt=(Y-14)*(I?.074:.064),nt=L+.043*tt*tt+P*.115,ft=F-.133*tt*tt;return[[tt,nt,ft-.156],[tt,nt+.039,ft-.059],[tt,nt+.064,ft+.118],[tt,nt+.019,ft+.128],[tt,nt,ft-.156]]});It(n,s,k,!0)}if(t===8&&c[6]!==2){let P=c[6]?i:s;for(let k of[-1,1])It(n,P,Ge([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([V,Y,tt])=>[[k*.046,Y,V],[k*.015,tt,V]]))}if(t===7&&(l(s,0,1.558,1.777,1.67,.073,.399,.033),l(_,0,1.543,1.978,.71,.022,.018),c[6]===1))for(let P=0;P<7;P++)l(r,0,1.735,-.061+P*.243,1.39,.046,.083,.012);for(let P of[-1,1]){let k=d[+(P>0)],V=A.map(G=>P<0?G.slice(0,3).reverse():G.slice(-3));It(n,e,V.slice(R,C+1)),h(i,V.map(G=>G[0]),E?.022:.039,36),h(a,V.map(G=>G[2]),.011,34);for(let G of w?[R,21,C]:[R,C])h(r,V[G],.031);I&&(h(s,[[P*.577,B-.074,F-.14],[P*.535,L-.11,F-.07],[P*.532,L+.02,F]],.042),l(s,P*1.029,L+.042,F-.131,.038,.219,.39,.012));let Y=t===10?1.286:w?1.12:E?.839:.989;u(s,[P*.76,Y-.157,-.55],[P*1.065,Y,-.69],.028),l(s,P*1.068,Y,-.689,.257,.121,.177,.056),l(e,P*1.068,Y,-.6,.206,.079,.012,.006),l(k,P*1.068,Y,-.781,.15,.012,.01),l(s,P*.963,v+.052,0,.135,.123,1.949,.042),l(a,P*1.033,v+.054,0,.012,.019,1.934),E||l(a,P*.966,w?.887:.749,.472,.043,.047,.207,.017),t===7&&c[6]!==2&&(h(r,[[P*.673,1.569,-.29],[P*.673,1.694,-.05],[P*.673,1.707,1.223],[P*.673,1.545,1.612]],.034),c[6]===1&&l(s,P*.674,1.789,.653,.052,.136,1.59,.017));let tt=t===9?.523:t===10?.902:w?.753:E?.401:.695;f(P,x,o,[[0,v+.043,tt],[.38,v+.053,tt],[.777,v+.071,tt-.014],[.865,v+.156,tt-.062]],.026);for(let G=0;G<4;G++)g(P,x,r,[[0,v+.069+G*.039],[.311,v+.069+G*.039],[.628,v+.084+G*.036]],.01,.042);if(b){for(let G of[.515,.745])for(let[Z,vt,wt]of[[.112,a,.054],[.093,o,.062],[.081,y,.07]]){let Ct=p(G,x);u(vt,[P*G,.548,Ct-.036],[P*G,.548,Ct-wt],Z,28)}for(let G=0;G<5;G++)l(s,P*.415,.864+G*.003,-1.52+G*.082,.353,.021,.049,.008);if(P===1)for(let G=0;G<6;G++)l(s,0,1.324-G*.054,.849+G*.16,1.429,.028,.103,.013).rotation.x=.312}else if(t<9)for(let G of[tt-.044,tt-.113])g(P,x,y,[[.407,G-.051],[.599,G-.024],[.751,G-.011],[.814,G]],.014,.065);if(g(P,x,k,[[.707,tt-.157],[.812,tt-.137]],.014,.059),f(P,m,o,[[0,v+.009,B-.079],[.448,v+.024,B-.081],[.839,v+.053,B-.113],[.922,v+.19,B-.157]],.039),t>=9)rm({index:t,kit:c,b:l,line:h,tube:u,trace:g,front:x,rear:m,black:o,chrome:a,led:y,red:_,lip:s,enamel:i,glass:e,mat:M},P);else if(b){for(let G of[.415,.577,.739])g(P,m,a,[[G,.55],[G+.058,.801]],.058,.061),g(P,m,_,[[G,.556],[G+.058,.795]],.046,.089);g(P,m,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(w)h(_,[[P*.803,1.43,1.899],[P*.844,1.148,2.089],[P*.854,.897,2.227],[P*.732,.813,2.259],[P*.325,.79,2.301]],.036),g(P,m,_,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),l(o,P*.99,.265,1.802,.246,.305,.053),l(a,P*.839,.367,2.213,.175,.108,.135,.023);else{for(let G of[.536,.602])g(P,m,_,[[0,G-.064],[.317,G+.012],[.721,G-.012],[.926,G+.042]],.016,.076);for(let G of[1.083,1.212,1.341,1.47,1.599])l(s,P*.689,.874+.016*Math.sin(G*5),G,.258,.046,.079,.016);f(P,x,r,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}g(P,m,k,[[.671,B-.447],[.824,B-.421]],.014,.076);for(let G of[.331,.46,.549])l(s,G*P,v+.076,m-.035,.024,.178,.25,.01).rotation.x=-.24;let[nt,ft,Q]=S.optics.pipe;for(let[G,Z,vt]of[[a,.084,.005],[o,.071,.01]])u(G,[P*nt,ft,Q-.225],[P*nt,ft,Q+vt],Z,24)}}var Ah={...wl,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},Qo=[-1,1];function w_({body:n,glass:t,lip:e,trim:i,enamel:r,line:s,index:o,b:a,black:c,kit:l}){let h=o===1,d=Ge(h?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([p,v,_,y,M])=>{let S=p<-.23?.226:p>.678?-.113:0;return _i([[0,y],[M*.45,y-.009],[M*.805,y-.028],[M,y-.061],[M+.039,y-.108],[v-.054,_+(y-_)*.466],[v,_]].map(([w,E])=>[w,E,p+S*w*w]))}),f=h?15:19,g=h?36:30;It(n,t,d.slice(0,f+1)),$r(n,d,3,e,c),It(n,t,d.slice(g)),It(n,e,d.slice(f,g+1).map(p=>p.slice(3,-3)));for(let p of Qo){let v=d.map(_=>p===1?_.slice(-4):_.slice(0,4).reverse());if(It(n,t,v.slice(f,g+1)),s(e,v.slice(f,g+1).map(_=>_[0]),.021),s(i,[v[2][3],v[7][2],v[11][1],v[f][0]],h?.036:.019),It(n,r,v.slice(g).map(_=>_.map(([y,M,S])=>[y+p*.008,M+.008,S+.006]))),h)s(i,v[25],.042),s(r,v[34],.045),It(n,r,v.slice(34,g+1).map(_=>_.map(([y,M,S])=>[y+p*.007,M+.004,S])));else{let _=Ge([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);It(n,r,_.map(([y,M,S,w])=>[[p*(M-w),.676,y],[p*(M-.42*w),S-.012,y],[p*M,S,y],[p*(M+w),S-.029,y],[p*(M+1.23*w),.689,y]]))}}let x=h?.11:.196,m=h?1.512:1.15;if(!h||l[6]!==1){let p=Ge([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([v,_,y])=>_i([[0,m+y,v+x],[_*.862,m+y-.01,v+x],[_,m+y*.39,v+x],[_,m-.037,v+x]]));It(n,h&&l[6]===2?r:e,p,!0),a(c,0,m+.024,x-.3,.348,.059,.022,.011)}}function T_({body:n,b:t,line:e,tube:i,mat:r,kit:s,black:o,trim:a,lip:c,enamel:l,chrome:h}){let u=r([11889975,3813421,14340540][s[6]||0],.61,.033),d=r([14789738,12297880,10774847][s[6]||0],.44,.12),f=r(5538192,.091,.18);Object.assign(f,{transparent:!0,opacity:.252,depthWrite:!1});let g=Array.from({length:21},(m,p)=>{let v=(p-10)/10;return[[v*.852,.792,-.872+.154*v*v],[v*.801,1.02-.027*v*v,-.626+.089*v*v],[v*.745,1.247-.048*v*v,-.375+.064*v*v]]});It(n,f,g),$r(n,[0,1,2].map(m=>g.map(p=>p[m])),10,c,o),e(c,g.map(m=>m[2]),.023,24),e(a,g.map(m=>m[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let m of Qo){e(a,g[m<0?0:20],.028);let p=m*.406;t(o,p,.436,.018,.651,.13,.904,.062),t(u,p,.574,.103,.574,.153,.622,.072),t(u,p,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(u,p,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let y of Qo){e(u,[[p+y*.252,.621,.192],[p+y*.244,.817,.223],[p+y*.223,1.013,.292],[p+y*.115,1.082,.359]],.055),e(d,[[p+y*.195,.603,.215],[p+y*.19,.812,.236],[p+y*.178,1.013,.288],[p+y*.135,1.064,.321]],.006);for(let M=0;M<5;M++){let S=.73+M*.064;i(d,[p-.149*y,S-.057,.27+(S-.86)*.178],[p+.149*y,S+.057,.27+(S-.746)*.178],.0032,5)}}let v=Array.from({length:17},(y,M)=>[p+.226*Math.cos(M*Math.PI/16),.976+.363*Math.sin(M*Math.PI/16),.676]);e(h,[[p+.226,.749,.676],...v,[p-.226,.749,.676]],.04,28);let _=Ge([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);It(n,l,_.map(([y,M,S])=>_i([[0,S,y],[M*.461,S-.028,y],[M*.843,S-.088,y],[M,.768,y]]).map(([w,E,b])=>[p+w,E,b])),!0)}let x=Bt(n,new Fe(.163,.019,7,32),c,.401,.871,-.345);x.rotation.x=-.287,i(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let m=0;m<3;m++){let p=m*Math.PI*2/3;i(h,[.401,.871,-.345],[.401+.16*Math.cos(p),.871+.152*Math.sin(p),-.345-.048*Math.sin(p)],.011)}}function A_({index:n,kit:t,body:e,rear:i,lip:r,trim:s,enamel:o,line:a,b:c}){let l=t[2],h=n===1,u=n===2;if(n===3&&!l)return;let d=l!==1,f=d?(h?1.569:u?1.061:1.095)+(l===2?.06:0):h?1.058:u?.787:.875,g=i-(h&&d?.188:.139);if(d)for(let x of Qo)a(r,h?[[x*.488,1.339,1.391],[x*.506,1.505,1.551],[x*.521,f+.026,g]]:[[x*.613,.689,g-.076],[x*.551,f-.121,g-.012],[x*.518,f+.021,g]],.035),(!u||l)&&(c(s,x*.997,f+.029,g,.039,l===3?.228:.155,.418,.019).rotation.x=-.137);for(let x=0;x<(l===3?2:1);x++){let m=Array.from({length:29},(p,v)=>{let _=(v-14)*(d?1:.871)/14,y=f+.109*x+(u?-.054*_**4:.024*_*_),M=g-.101*_*_;return[[_,y,M-.171],[_,y+.025,M-.119],[_,y+.048,M+.102],[_,y+.044,M+.147],[_,y+.016,M+.151],[_,y-.009,M-.124],[_,y,M-.171]]});It(e,u&&!l?o:r,m,!0)}}function om(n){if(wl[n.index])return sm(n);let{index:t,kit:e,body:i,trim:r,black:s,chrome:o,enamel:a,glass:c,lip:l,lamps:h,mat:u,b:d,tube:f,line:g,base:x}=n,m=t===1,p=t===2,v=u(m?15857919:p?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),_={...n,accent:v};t===3?T_(_):w_(_),A_(_);for(let y of Qo){let M=h[+(y>0)],S=m?1.061:p?.934:.945,w=m?-.564:p?-.702:-.596,E=p?.936:1.063;f(l,[y*(p?.812:.836),p?.702:S-.119,w+.07],[y*E,S,w],p?.022:.033),d(m||p?l:a,y*E,S,w,.231,.114,.168,.057),d(c,y*E,S,w+.084,.188,.077,.012,.006),d(M,y*E,S-.014,w-.084,.153,.014,.009);let b=Ge([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);It(i,l,b.map(([T,A,R])=>[[y*(A-.147),x+.088+R,T],[y*A,x+.044+R,T],[y*A,x-.012+R,T],[y*(A-.109),x-.01,T]])),g(m?r:v,b.map(([T,A,R])=>[y*A,x+.021+R,T]),p?.008:.013),m?E_(_,y,M):p?C_(_,y,M):R_(_,y,M)}}function E_({body:n,b:t,tube:e,line:i,facet:r,trace:s,front:o,rear:a,zAt:c,kit:l,trim:h,lip:u,black:d,chrome:f,led:g,red:x,enamel:m,accent:p,axles:v},_,y){r(_,o,d,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let w=0;w<4;w++)for(let E=0;E<8;E++){let b=(E+.52*(w%2))*.068,T=.223+w*.077;if(b>.462-w*.032||!E&&_<0&&!(w%2))continue;let A=Bt(n,new Fe(.038,.0035,3,6),u,b*_,T,c(b,o)-.04);A.rotation.z=Math.PI/6}r(_,o,h,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let M=c(.732,o);for(let[w,E,b]of[[u,.136,.052],[f,.113,.063],[g,.091,.069]])e(w,[_*.732,.373,M-.018],[_*.732,.373,M-b],E,24);for(let w=-2;w<=2;w++)t(f,_*.732+w*.032,.373,M-.07,.008,.149,.006);r(_,o,d,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),s(_,o,g,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),s(_,o,y,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let w of v)t(d,_*.948,.235,w+.466,.291,.326,.042,.02).rotation.x=-.081;l[1]||It(n,p,Ge([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([w,E,b,T])=>[[_*E,b,w],[_*(E-.012),T,w]]));for(let w of[.451,.622])t(d,_*.944,w,-.626,.049,.102,.257,.018).rotation.x=-.21;t(u,_*.941,.834,.487,.036,.044,.187,.016);let S=[[_*.715,1.413,1.523],[_*.798,1.178,1.776],[_*.855,1.009,1.884],[_*.789,.879,1.94],[_*.805,.661,1.94]];i(d,S,.071),i(x,S.map(([w,E,b])=>[w+_*.021,E,b+.064]),.028),i(y,[[_*.759,.623,1.937],[_*.821,.623,1.937]],.018),r(_,a,u,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),s(_,a,f,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let w of[.293,.434,.569])t(h,_*w,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;_===1&&(i(h,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(d,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),Eh(n,.094*_,.311,2.067,.076,1,f,d)}function C_({body:n,rows:t,b:e,line:i,facet:r,trace:s,front:o,rear:a,chrome:c,lip:l,black:h,trim:u,led:d,red:f,enamel:g,accent:x},m,p){function v(M,S,w){let E=Math.floor(M),b=Math.floor(S),T=S-b,A=(P,k)=>t[P][16+k],R=P=>A(P,b).map((k,V)=>k+(A(P,b+1)[V]-k)*T),C=R(E),B=R(E+1),[I,L,F]=C.map((P,k)=>P+(B[k]-P)*(M-E));return[m*I,L+w,F-w*.55]}let _=Ge([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);It(n,h,_.map(([M,S,w])=>Array.from({length:9},(E,b)=>v(M,S+(w-S)*b/8,.01))));for(let M=0;M<3;M++)i(d,Array.from({length:9},(S,w)=>v(6+M*2.2+w*.561,4.58+M*.545+w*.095,.022)),.014);i(p,[v(10,7.2,.021),v(12,7.1,.021),v(14,6.921,.021)],.009),r(m,o,h,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),It(n,h,Ge([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([M,S,w,E])=>[[m*M,S,E],[m*M,w,E+.042]]));for(let M=0;M<4;M++){let S=-1.642+M*.074;e(u,m*.884,.859+.012*M,S,.168,.019,.041,.008).rotation.x=-.147}let y=Ge([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);It(n,h,y.map(([M,S,w,E])=>[[m*(S-.006),w,M],[m*(S+.002),E,M]])),i(g,y.map(([M,S,w,E])=>[m*(S+.005),E,M]),.018),It(n,g,Ge([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([M,S,w,E])=>[[m*(S-.099),w,M],[m*S,w,M],[m*(S+.006),E,M],[m*(S-.091),E+.027,M]])),r(m,a,h,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),s(m,a,f,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),s(m,a,p,[[.742,.592],[.909,.615]],.013,.062),s(m,a,l,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let M of[.212,.483,.736])e(u,m*M,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;i(x,[[m*.139,.111,-2.513],[m*.564,.109,-2.428],[m*.848,.132,-2.208]],.007),Eh(n,.111*m,.481,2.513,.093,1,c,h)}function Eh(n,t,e,i,r,s,o,a){let c=Bt(n,new Ze(r,r,.171,28,1,!0),o,t,e,i-.085);c.rotation.x=Math.PI/2,c.scale.x=s;let l=Bt(n,new Ze(r*.903,r*.91,.142,28),a,t,e,i-.08);l.rotation.x=Math.PI/2,l.scale.x=s;let h=Bt(n,new Fe(r,.007,6,32),o,t,e,i);h.scale.x=s}function R_({body:n,b:t,line:e,facet:i,trace:r,front:s,rear:o,zAt:a,black:c,lip:l,led:h,red:u,enamel:d,accent:f},g,x){let m=Ge([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);It(n,c,m.map(([v,_,y,M])=>[[g*v,_-M*.497,y],[g*v,_,y-.012],[g*v,_+M,y+.048]])),e(h,m.map(([v,_,y,M])=>[g*v,_-M*.283,y-.014]),.013,23),e(x,[[g*.794,.604,-2.122],[g*.886,.645,-2.082]],.011),i(g,s,c,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let v=0;v<4;v++)r(g,s,l,[[0,.174+v*.032],[.214,.174+v*.032],[.56-v*.037,.174+v*.032]],.006,.044);i(g,s,c,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let p=Ge([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);It(n,l,p.map(([v,_,y,M])=>[[g*_,y,v],[g*_,M,v]])),e(d,[[g*.996,.72,-.808],[g*.958,.704,-.476],[g*.944,.707,.029],[g*.98,.763,.703]],.018),i(g,o,c,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let v of[.556,.774]){let _=Bt(n,new Fe(.065,.011,7,32),u,g*v,.682,a(v,o)+.061);_.scale.set(1.441,.79,1),_.rotation.y=g*.169}r(g,o,x,[[.578,.565],[.794,.581]],.011,.046),i(g,o,l,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let v of[.171,.359])t(c,g*v,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;Eh(n,.702*g,.259,2.158,.069,1.64,f,c)}var P_=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],I_=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],D_=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],jr=2*Math.PI,Pi=[-1,1];function L_({wheels:n,root:t,index:e,tyre:i,rim:r,disc:s,lip:o,trim:a,kit:c},l,h,u,d){let f=c[5]||0,g=e===1,x=e===2;s.color.set(4475474);let m=new Ne({color:x?[16758812,13490921,15554856][c[6]||0]:e===3?13206059:h?51137:l?15110449:14096665}),p=g?.248:x?.289:l?.249:.267,v=l?.176:.147,_=new Jt,y=(T,A,R,C)=>{Bt(_,new Fe(A,R,6,40),T,C).rotation.y=Math.PI/2},M=(T,A,R,C)=>Xt(_,T,lt(R-C/2,0,0),lt(R+C/2,0,0),A,36),S=[[-v,p],[-v,u-.047],[-v+.012,u-.018],[-v+.036,u-.004],...[-.084,-.025,.034,.093].flatMap(T=>[[T-.007,u],[T-.004,u-.013],[T+.004,u-.013],[T+.007,u]]),[v-.028,u-.006],[v-.006,u-.031],[v+.004,u-.057],[v,p],[v-.018,p-.012]];Bt(_,new kr(S.map(([T,A])=>new Ft(A,T)),48),i).rotation.z=-Math.PI/2,y(i,p+.022,.007,v),y(o,p+.046,.003,v+.004),M(a,p,.015,.132);let w=s.clone();jp(_,p,w,a),M(w,p*.81,.099,.021);for(let T=0;T<4;T++)y(w,p*(.54+T*.067),.0017,.11);for(let T=0;T<16;T++){let A=T*jr/16,R=W(_,o,.111,Math.cos(A)*p*.63,Math.sin(A)*p*.63,.003,.062,.005);R.rotation.x=A+.62;let C=W(_,i,v+.004,Math.cos(A)*(u-.034),Math.sin(A)*(u-.034),.004,.012,.043);C.rotation.x=A}W(_,o,v+.006,p*.93,.02,.019,.025,.012);for(let T=0;T<48;T++){let A=T*jr/48;for(let R of[-1,1]){let C=W(_,a,.059*R,(u-.001)*Math.cos(A),(u-.001)*Math.sin(A),.095,.003,.006);C.rotation.x=A,C.rotateY(R*.38)}}y(r,p,.012,v),y(s,p+.007,.0035,v+.009),y(s,p*.78,.0035,.111),y(o,p*.48,.006,.111),y(i,u-.048,.004,v+.003),y(o,p-.018,.008,v-.009);for(let T=0;T<32;T++){let A=T*jr/32,R=Math.cos(A),C=Math.sin(A);W(_,a,.112,R*p*.704,C*p*.704,.005,.012,.012);let B=A+.052;if(W(_,a,.111,Math.cos(B)*p*.605,Math.sin(B)*p*.605,.006,.011,.011),!l){let I=W(_,a,.117,R*(u-.003),C*(u-.003),.045,.003,.006);I.rotation.x=A,I.rotation.y=.38}if(l)for(let I of Pi){let L=W(_,i,I*.092,R*(u-.004),C*(u-.004),.162,.029,.054);L.rotation.order="XYZ",L.rotation.x=A,L.rotation.y=I*.19}}x&&(y(m,p+.009,.004,v+.007),M(m,.046,.161,.014),M(o,.031,.171,.015));let E=[g?12:l?8:h?9:5,6,12,7,10,8,16][f];for(let T=0;T<E;T++){let A=T*jr/E;for(let R of f===1||f===3||f===4||f===6||!f&&(l||g)?[0]:Pi){let C=(F,P,k)=>[k,Math.cos(P)*F,Math.sin(P)*F],B=f===6?-.24:f===5?.204:f===3?.37:f===2?.185:l?.09:.055,I=R?e===3?.017:x?.015:.012:f===3?.033:.022,L=[[.046,A,.12],[.12,A+B*.49+R*.02,v+.012],[p,A+B+R*.186,v]];It(_,r,L.map(([F,P,k])=>[C(F,P-I/F,k-.018),C(F,P-I/F,k),C(F,P,k+.005),C(F,P+I/F,k),C(F,P+I/F,k-.018)]))}}M(r,.067,.129,.039),M(o,.035,.153,.014);for(let T=0;T<5;T++){let A=T*jr/5;Xt(_,s,lt(.146,.05*Math.cos(A),.05*Math.sin(A)),lt(.159,.05*Math.cos(A),.05*Math.sin(A)),.008,6)}for(let T=0;T<56;T++){let A=jr*T/56;if(T%14<4)continue;let R=u-.062;W(_,a,v+.003,R*Math.cos(A),R*Math.sin(A),.003,.019,.005).rotation.x=A+.27}W(_,a,v-.005,-p+.019,0,.032,.029,.014,.004),W(_,s,v+.013,-p+.019,0,.011,.012,.013),Ee(_);let b=cp(u,v,p,E,r);for(let T of Pi)for(let A of d){let R=Ah[e]?.track??(l?.985:h?1.004:.959),C=_.clone();C.scale.x=T,C.position.set(T*R,u,A),C.userData.radius=u,C.userData.rotor=w,op(C,i,a,Jp(e),p,v),_h(C,b.clone()),t.add(C),n.push(C),C.userData.brake=$p(t,m,T,R,u,A,p),_h(C.userData.brake,new Jt)}}function am(n){let{body:t,index:e,enamel:i,glass:r,trim:s,tyre:o,rim:a,disc:c,lip:l,brass:h,led:u,red:d,mat:f,kit:g}=n,x=e===4,m=e===5,[,,p,,v]=g,_=Ah[e],y=_?.body??(x?I_:m?D_:P_),M=y[0][0],S=y.at(-1)[0],w=_?.radius??(x?.451:.359),E=_?.axles??(x?[-1.544,1.513]:[-1.412,1.401]),b=_?.base??(x?.325:m?.12:.148);t.userData.profile={spec:y,base:b,radius:w,axles:E,track:_?.track??(x?1:.91)};let T=f(395280,.54,.21),A=f(11384515,.21,.72),R=f(m?51914:16739850,.28,.46),C=new Yt({color:16749583}),B=Pi.map(()=>new Yt({color:4462345})),I=(...z)=>W(t,...z),L=(...z)=>_e(t,...z),F=(z,pt,dt,gt,ot=10)=>Xt(t,z,lt(...pt),lt(...dt),gt,ot),P=w+(x?.071:.046),k=(z,pt)=>pt+((x?.056:.14)*Math.exp(-((pt-M)**2)*3)-.126*Math.exp(-((pt-S)**2)*3))*z*z,V=Ge(y,9);Kp(n,V,k,b);let Y=V.map(([z,pt,dt,gt])=>{let ot=Math.min(...E.map(et=>Math.abs(et-z))),K=ot<=P?w+Math.sqrt(P**2-ot**2):b,at=Math.max(b,K),At=Math.max(gt,at+.034),xt=et=>at+(At-at)*et,U=Math.exp(-ot*ot*6),D=pt+.04*U,q=[[0,dt],[pt*.26,dt-.007],[pt*.485,dt-.025],[pt*.53,dt-.019],[pt*.61,dt+(At-dt)*.24-.014],[pt*.722,dt+(At-dt)*.79],[pt*.84,At],[pt*.905,At-.009],[pt*.96,xt(.925)],[pt*.985,xt(.832)],[D,xt(.712)],[D-.008,xt(.66)],[D-.026,xt(.57)],[D-.043,xt(.29)],[D-.029,xt(.17)],[D-.019,at],[pt-.127,at+.014]];if(e===3&&z>-.875&&z<.786){let et=Math.min(1,(z+.875)*10,(.786-z)*10);for(let ut=0;ut<=5;ut++)q[ut][1]-=.39*et;q[5][0]=.754,q[6][0]=.777}if(e!==3&&z>-.94&&z<.92){let et=Math.min(1,(z+.94)*5,(.92-z)*5);for(let ut=0;ut<=5;ut++)q[ut][1]+=(b+.079-q[ut][1])*et}return _i(q.map(([et,ut])=>[et,ut,k(et,z)]))});Qp(Y,E,e),It(t,i,em(Y,e,E,w)),nm({...n,black:T},Y,V,E,w,b,k),Zp({...n,black:T},Y,E,w),tm({...n,black:T,chrome:A},Y,E,w);for(let z of[Y[0],Y.at(-1)]){let pt=z.slice(6,-6),dt=Math.sign(pt[0][2]),gt=[0,.09,.21,.49,.73,.89,1].map((ot,K)=>pt.map(([at,At,xt])=>[at,At+(b-At)*ot,xt+dt*[0,.014,.017,.001,.017,.009,0][K]]));It(t,i,gt);for(let ot of Pi){let K=ot<0?z.slice(0,7):z.slice(-7).reverse();It(t,i,[K,K.map(()=>[K.at(-1)[0],b,K.at(-1)[2]])])}}I(T,0,b+.028,0,1.62,.085,e===1?3.81:4.32,.035);let tt=x?f(16118761,.23,.4):m?l:i;if(!_){let pt=Ge(x?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:m?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([ot,K,at,At,xt])=>{let U=ot<-.27?x?.134:.217:ot>.56?x?-.027:-.227:0,D=At-at;return _i([[0,At],[xt*.47,At-.008],[xt*.81,At-.022],[xt*.954,At-.041],[xt,At-.057],[xt+.033,At-.079],[xt+(K-xt)*.57,at+D*.568],[K-.017,at+.082],[K,at]].map(([q,et])=>[q,et,ot+U*q*q]))}),dt=x?10:m?18:16,gt=x?25:m?30:33;It(t,r,pt.slice(0,dt+1)),$r(t,pt,4,l,T),It(t,tt,pt.slice(dt,gt+1).map(ot=>ot.slice(4,-4))),It(t,r,pt.slice(gt));for(let ot of Pi){let K=(U,D)=>ot<0?U[D]:U.at(-1-D);It(t,r,pt.slice(dt,gt+1).map(U=>ot<0?U.slice(0,5):U.slice(-5)));let at=pt.slice(dt,gt+1).map(U=>K(U,4));L(m?l:i,at,.022),((U,D,q,et)=>{let ut=pt.slice(U,D+1).map((rt,Ht)=>{let mt=Ht/(D-U)*4,Dt=Math.floor(mt);return lt(...K(rt,Dt)).lerp(lt(...K(rt,Dt+1)),mt-Dt).toArray()});L(et,ut,q)})(x?1:2,dt,x?.045:.029,m?l:i);let xt=pt.slice(gt);if(It(t,m?l:i,xt.map((U,D)=>[K(U,4),K(U,3),K(U,2),K(U,1),K(U,0)].map(([q,et,ut],rt)=>[q+ot*.009,et+.004,ut+rt/4*.012]))),!m){let U=pt[x?16:27];L(s,[0,1,2,3,4].map(D=>K(U,D)),x?.041:.022)}}}for(let z of Pi){let pt=mt=>V.reduce((Dt,Lt)=>Math.abs(Dt[0]-mt)<Math.abs(Lt[0]-mt)?Dt:Lt),dt=[2,5,8,11].includes(e),gt=[1,4,7,10].includes(e),ot=[.45,.27,.52,.41,.17,.52,.49,.18,.55,.38,.19,.51][e],[,K,,at]=pt(ot),At=b+(at-b)*.714,xt=dt?l:A;if(I(T,z*K,At,ot,.029,.053,.246,.013),I(xt,z*(K+.02),At+.003,ot,.018,.026,.193,.009),gt&&e!==4){let[,mt,,Dt]=pt(.71);I(T,z*mt,b+(Dt-b)*.714,.71,.035,.05,.195,.012),I(A,z*(mt+.02),b+(Dt-b)*.714,.71,.018,.021,.156)}let U=[-.86,-.61,-.31,0,.31,.61,.86].map(mt=>[z*(pt(mt)[1]-.017),b+.087,mt]);L(xt,U,.012);let D=dt?.726:-.746,[,q,,et]=pt(D),ut=b+(et-b)*.52;I(l,z*(q-.024),ut,D,.055,dt?.245:.134,.18,.014);for(let mt=-1;mt<=1;mt++)I(dt?c:A,z*(q+.009),ut+mt*(dt?.067:.034),D,.019,.011,.136).rotation.x=dt?-.12:.08;I(C,z*(q+.006),ut+.1,D,.012,.018,.081);for(let mt of E){let Dt=(Tt,Wt)=>Array.from({length:33},(Ut,bt)=>{let Pt=Math.PI*bt/32;return[z*Wt,w+(P+Tt)*Math.sin(Pt),mt+(P+Tt)*Math.cos(Pt)]}),Lt=_?_.flare[mt<0?0:1]:x?1.162:m?mt<0?1.109:1.14:mt<0?1.085:1.11;It(t,T,[Dt(.012,.76),Dt(0,Lt-.02)]);let Mt=[Dt(-.003,Lt-.027),Dt(.012,Lt),Dt(x?.071:.028,Lt-.008),Dt(x?.104:.046,Lt-.093)];for(let Tt of Mt){let[Wt,,Ut]=Tt[0],bt=Tt.at(-1);Tt.unshift([Wt-z*.028,b,Ut+.036]),Tt.push([Wt-z*.028,b,bt[2]-.036])}for(let Tt=1;Tt<Mt[2].length-1;Tt++){let Wt=Math.sin((Tt-1)*Math.PI/32);Mt[2][Tt][0]+=z*.012*Wt,Mt[3][Tt][1]+=.021*Wt}if(It(t,x?s:i,Mt),_e(t,l,Dt(-.002,Lt-.014),.007,32),x||e===10)for(let Tt=0;Tt<7;Tt++){let Wt=Math.PI*(.04+.92*Tt/6),Ut=w+(P+.042)*Math.sin(Wt),bt=mt+(P+.042)*Math.cos(Wt);F(c,[z*(Lt-.014),Ut,bt],[z*(Lt+.004),Ut,bt],.012,6)}if(x)for(let Tt of[-1,1])I(T,z*1.058,.335,mt+Tt*.54,.206,.27,.062,.019)}if(_)continue;let rt=x?1.258:m?.799:.973,Ht=x?-.614:m?-.38:-.579;if(F(s,[z*(m?.625:.841),rt-.093,Ht+.046],[z*1.072,rt,Ht],.03),I(s,z*1.1,rt,Ht,.241,.119,.162,.055),I(x?R:m?l:i,z*1.1,rt+.032,Ht-.016,.245,.081,.16,.04),I(r,z*1.1,rt+.003,Ht+.083,.197,.075,.014,.007),I(B[z>0?1:0],z*1.105,rt-.008,Ht-.084,.16,.014,.01),I(l,z*(x?1.055:1.005),b+.039,0,x?.19:.119,.096,x?1.956:2.025,.03),I(m?R:x?c:i,z*(x?1.104:1.058),b+.073,0,.028,.018,1.913,.008),!m)for(let mt of x?[-.135,.582]:[.413])I(l,z*(x?1.002:.975),x?1.064:.758,mt,.043,.032,.141,.012)}L_(n,x,m,w,E);let nt=(z,pt,dt,gt,ot=.018)=>{let K=(At,xt)=>[z*At,xt,k(At,pt)+Math.sign(pt)*ot],at=Ge(gt,4);It(t,dt,at.map(([At,xt,U])=>[K(At,xt),K(At,U)]))},ft=(z,pt,dt,gt,ot,K=.035)=>L(dt,gt.map(([at,At])=>[z*at,At,k(at,pt)+Math.sign(pt)*K]),ot),Q={head:x?[.809,.935,-2.486,.89,.32]:m?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:x?[.887,.863,2.39,.62,.76]:m?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:x?[.799,.333,2.53,.51,.44]:m?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(z,pt){B.forEach((dt,gt)=>dt.color.set(z*Pi[gt]>.4&&pt<.45?16753180:3741459))}};_&&(Object.assign(Q,_.optics),om({...n,rows:Y,black:T,chrome:A,lamps:B,b:I,line:L,tube:F,facet:nt,trace:ft,base:b,front:M,rear:S,zAt:k,axles:E}));for(let z of Pi){let pt=B[z>0?1:0];if(!_){if(x){nt(z,M,s,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let K=0;K<6;K++)I(l,z*.281,.677+K*.057,-2.538,.569,.025,.027,.008);I(T,.806*z,.89,-2.516,.405,.269,.076,.038),ft(z,M,u,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),ft(z,M,u,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),I(pt,.805*z,.763,-2.56,.245,.018,.014),I(s,z*.883,.843,2.36,.213,.591,.096,.044);for(let K=0;K<4;K++)I(d,z*.882,.646+K*.132,2.418,.133,.086,.02,.01);I(pt,z*.883,1.116,2.416,.146,.042,.018,.009),I(T,z*.876,1.249,1.543,.124,.126,1.573,.036),F(l,[z*.798,1.235,.913],[z*.798,1.691,.902],.057),F(l,[z*.798,1.691,.902],[z*.798,1.25,1.655],.058);for(let K of[-2.521,2.465])I(T,z*.802,.495,K,.513,.217,.187,.053),Bt(t,new Fe(.067,.022,8,18),R,z*.574,.454,K+Math.sign(K)*.132);for(let K=0;K<4;K++)I(C,z*(.073+K*.149),1.842,-.686,.115,.065,.035,.014);for(let K=0;K<4;K++)I(l,z*(.395+K*.052),1.178,-1.566,.031,.025,.618,.011);L(R,[[z*.188,1.188,1.034],[z*.188,1.44,1.149],[z*.188,1.464,1.591],[z*.188,1.44,1.964],[z*.188,1.187,2.13]],.024),I(A,z*.188,1.44,1.93,.063,.028,.099,.008),I(s,z*.972,.269,2.041,.274,.295,.049,.014),F(l,[z*.805,1.637,.808],[z*.847,1.191,.803],.054);for(let K=0;K<3;K++)I(l,z*.756,.516+K*.039,-2.621,.251,.021,.023,.01)}else if(m){let K=Ge([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);It(t,l,K.map(([U,D,q,et])=>[[0,q,U],[z*D*.69,q-.005,U],[z*D,et,U]])),g[1]||L(R,K.map(([U,D,q])=>[z*.94*D,q+.004,U]),.011,20);let at=Ge([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);It(t,T,at.map(([U,D,q])=>[[z*U,D,-2.284+.41*(U-.761)],[z*U,q,-2.202+.36*(U-.761)]]));for(let U=0;U<3;U++){let D=-2.235+U*.015;I(u,z*.867,.454+U*.078,D,.154,.022,.021,.01)}I(pt,z*.871,.406,-2.247,.134,.014,.022),nt(z,M,T,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let At=Ge([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);It(t,T,At.map(([U,D,q])=>[[z*U,D,-2.444+.498*(U-.49)],[z*U,q,-2.388+.461*(U-.49)]])),L(l,[[z*.5,.134,-2.421],[z*.824,.126,-2.292],[z*1.042,.165,-2.186],[z*1.079,.254,-1.961]],.036),L(R,[[0,.107,-2.487],[z*.642,.114,-2.413],[z*1.056,.119,-2.218],[z*1.091,.185,-1.844]],.013);for(let U=0;U<5;U++)I(l,z*.875,.871-U*.009,-1.433+U*.069,.212,.021,.034,.008);let xt=Ge([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);It(t,T,xt.map(([U,D,q,et])=>[[z*D,q,U],[z*(D+.019),et,U]])),L(i,xt.map(([U,D,q,et])=>[z*(D+.019),et,U]),.029),L(l,[[z*.531,1.041,.294],[z*.615,.921,.864],[z*.728,.864,1.432],[z*.841,.837,1.981]],.047),nt(z,S,T,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let U of[.577,.637])ft(z,S,d,[[.384,U-.047],[.552,U+.021],[.78,U+.055],[.918,U+.021],[.978,U-.036]],.014,.068);ft(z,S,pt,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let U=0;U<4;U++)I(s,z*(.191+U*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;ft(z,S,R,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{nt(z,M,T,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let at=0;at<11;at++){let At=.13+at*.047,xt=.177+Math.sin(at*.3)*.074;I(l,z*At,.185+xt/2,k(At,M)-.041,.011,xt,.016)}for(let at of[.218,.267,.316,.365])ft(z,M,l,[[.13,at],[.368,at],[.622,at]],.006,.048);nt(z,M,s,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let K=Ge([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);It(t,T,K.map(([at,At,xt,U])=>[[z*at,At-U*.61,xt],[z*at,At,xt-.016],[z*at,At+U*.77,xt+.044],[z*at,At+U,xt+.093]]));for(let at of[.718,.826]){let At=at<.8?-2.29:-2.259,xt=at<.8?.557:.58;F(A,[z*at,xt,At+.052],[z*at,xt,At],.04,16),F(u,[z*at,xt,At],[z*at,xt,At-.004],.024,16)}L(u,K.map(([at,At,xt,U])=>[z*at,At-U*.565,xt-.008]),.011),L(pt,[[z*.879,.548,-2.23],[z*.938,.598,-2.156],[z*.966,.67,-2.076]],.012),nt(z,S,s,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),ft(z,S,d,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let at=0;at<3;at++){let At=.579+at*.101;ft(z,S,d,[[At,.727],[At+.032,.75],[At+.055,.792]],.015,.047)}ft(z,S,pt,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),nt(z,S,s,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let at=0;at<3;at++)I(l,z*(.067+at*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;L(i,[[0,1.007,2.212],[z*.445,1.005,2.187],[z*.733,.975,2.157],[z*.898,.917,2.103]],.022)}let[dt,gt,ot]=Q.pipe;for(let[K,at,At]of[[A,x?.063:.099,.011],[T,x?.051:.082,.019]]){let xt=F(K,[z*dt,gt,ot-(m?.289:.175)],[z*dt,gt,ot-.054+At],at,28);xt.scale.x=m||x?1:1.34}}if(v===1)for(let dt of[M,S]){let gt=dt+Math.sign(dt)*(x?.195:.102),ot=z*.386,K=b+.124;F(T,[ot,K,dt-.15*Math.sign(dt)],[ot,K,gt],.026),Bt(t,new Fe(.053,.014,6,18),h,ot,K,gt)}if(v===2)for(let dt of[.142,.377]){let gt=x?.798:m?.303:.392;F(s,[z*dt,gt,M+.056],[z*dt,gt,M-.152],.104,20),F(u,[z*dt,gt,M-.152],[z*dt,gt,M-.161],.082,20)}if(v===4){for(let dt of[-.75,.75])I(l,z*1.039,b+.085,dt,.043,.169,.411,.018).rotation.x=dt*.33;I(h,z*1.04,b+.009,0,.045,.046,1.913,.015)}if(v===5){let dt=b+.108;I(s,z*.651,dt,M-.008,.377,.137,.179,.04);for(let gt=-1;gt<=1;gt++)I(u,z*.651+gt*.106,dt,M-.102,.083,.072,.017,.008)}if(v===3)for(let dt=0;dt<3;dt++)I(l,z*(.977+dt*.021),b+.08+dt*.072,M+.316,.225,.028,.462,.012).rotation.x=-.165}if(x){I(tt,0,1.759,.069,1.681,.088,1.412,.044),I(s,0,1.828,-.594,1.311,.132,.153,.044),I(T,0,1.175,1.567,1.796,.075,1.528,.018),I(i,0,1.197,2.363,1.786,.098,.149,.032),I(s,0,1.041,2.442,.384,.084,.036,.014),I(d,0,1.687,.789,.398,.036,.051,.016),F(l,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let z=-5;z<=5;z++)I(s,z*.14,1.211,1.57,.048,.037,1.375,.012);F(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),F(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),F(T,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let z=0;z<32;z++){let pt=z*jr/32;I(o,.417*Math.cos(pt),1.333,1.586+.417*Math.sin(pt),.075,.225,.048).rotation.y=-pt}for(let z of[-2.522,2.436]){I(s,0,.493,z,1.959,.211,.157,.036),I(c,0,.391,z+Math.sign(z)*.067,.859,.209,.086,.031);for(let pt=-2;pt<=2;pt++)I(T,.123*pt,.379,z+Math.sign(z)*.114,.067,.087,.019,.007)}}else{for(let z of[M,S]){let pt=Array.from({length:37},(dt,gt)=>{let ot=(gt-18)*.056,K=ot*ot,at=Math.sign(z),At=z+at*(.072-K*((m||e===2)&&z<0?.269:.175)-.209*K**6),xt=b-.031+K**3*.046;return[[ot,xt,At-at*.325],[ot,xt,At],[ot,xt+.013,At+at*.008],[ot,xt+.045,At],[ot,xt+.056,At-at*.281]]});It(t,l,pt,!0)}if(m){for(let z=0;z<8;z++)I(l,0,.833-z*.012,1.18+z*.117,.846,.038,.087,.016).rotation.x=.196;I(T,0,.263,2.251,1.584,.261,.141,.049)}}if(!_&&(p||m)){let z=p>=2||!p&&m,pt=x?1.246:m?.827:1.006,dt=pt+(z?m?.363:.265:.021),gt=S-.148;if(z)for(let ot of Pi)L(l,[[ot*.633,pt-.165,gt+.03],[ot*.587,dt-.209,gt-.055],[ot*.547,dt,gt]],.043),I(s,ot*1.04,dt+.011,gt,.038,p===3?.245:.141,.396,.017).rotation.x=-.1;for(let ot=0;ot<(p===3?2:1);ot++){let K=Array.from({length:21},(at,At)=>{let xt=(At-10)*(z?.105:.088),U=dt+.043*xt*xt+.105*ot,D=gt-.113*xt*xt;return[[xt,U,D-.156],[xt,U+.022,D-.112],[xt,U+.039,D+.145],[xt,U+.009,D+.158],[xt,U-.017,D-.092],[xt,U,D-.156]]});It(t,l,K,!0)}}let G=e===2||m,Z=G?.32:.462,vt=G?-.538:0,wt=[.537,.724,.481,.468,.831,.476,.662,.586,.321,.483,.711,.548][e],Ct=k(vt,S)+(G?.088:.037);I(l,vt,wt,Ct-.038,Z+.053,.148,.102,.021),I(A,vt,wt,Ct+.014,Z,.119,.006),I(T,vt,wt,Ct+.019,Z-.012,.106,.006);for(let z=0;z<3;z++)I(z===2?A:h,vt-.102+.026*z,wt,Ct+.026,.018,.071,.008).rotation.z=-.32;let se=["07","24","38","46","55","91","68","32","86","17","63","99"][e],Oe=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let z=0;z<2;z++){let pt=vt+.004+z*.072;for(let dt of Oe[se[z]]){let gt="abcdefg".indexOf(dt),ot=gt===0||gt===3||gt===6,K=[0,1,1,0,-1,-1,0][gt]*.022,at=[2,1,-1,-2,-1,1,0][gt]*.018;I(u,pt+K+at*.12,wt+at,Ct+.026,ot?.05:.012,ot?.011:.036,.005)}}let H=y.at(-1)[2]-.055;I(l,0,H,S+.015,.352,.044,.042,.008);for(let z=-5;z<=5;z++)I(d,z*.029,H,S+.04,.025,.017,.008);return Q}function cm(n,t,e,i,r,s=0){let o=r===1&&!s,a=s===1||!s&&[2,3,4,7,8,9,11].includes(r),c=o?"vec3(.94,.97,1.)":r===5&&!s?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)","vec3(1.,.37,.009)","vec3(.84,.97,1.)"][s];n.onBeforeCompile=l=>{Xs(l,t),Object.assign(l.uniforms,e),l.uniforms.treesByTrack={value:t.userData.along},l.uniforms.scenery={value:t},l.vertexShader=`varying vec3 chassis,panelOffset;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
chassis=position;panelOffset=mat3(modelMatrix)*position;`),l.fragmentShader=`uniform sampler2D scenery,treesByTrack; uniform vec3 trackSide,trackForward;uniform vec4 trackPose,rivalPose;uniform vec3 rivalPaint;uniform vec4 rivalForm; varying vec3 chassis,panelOffset;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Cu).replace("#include <color_fragment>",`#include <color_fragment>
  ${i?"":`
    float stripe=abs(chassis.x${o?"-.45":""});
    float topPanel=step(.24,chassis.y)*step(abs(chassis.x),.57);
    float width=${o?".054":r===2?".196":r===0?".208":".128"};
    ${r===5&&!s?"width=.038; stripe=abs(chassis.x+.13)+.023;":""}
    ${o?"topPanel*=step(chassis.z,-.72)*step(.661,chassis.y);":""}
    float centreBand=${o?"1.":"step(.021,stripe)"}*(1.-smoothstep(width-.003,width+.002,stripe))*topPanel;
    ${s===4?"centreBand=(1.-smoothstep(.034,.041,abs(stripe-.34)))*topPanel;":s===5?"centreBand=(1.-smoothstep(.08,.087,abs(chassis.x+.31)))*topPanel;":s===6?"centreBand=max(centreBand,(1.-smoothstep(.009,.013,abs(stripe-width-.033)))*topPanel);":""}
    ${s===7?"centreBand=step(.17,stripe)*step(stripe,.45)*mod(floor(stripe*14.)+floor(chassis.z*14.),2.)*topPanel;":s===8?"centreBand=(1.-smoothstep(.017,.021,abs(stripe-.15-.09*sin(chassis.z*2.3))))*topPanel;":""}
    ${s===9?"centreBand=(1.-smoothstep(.012,.023,abs(stripe-.27-.085*cos(1.13*chassis.z))))*topPanel;":s===10?"centreBand=(1.-smoothstep(.023,.027,abs(stripe-.35*abs(sin(1.26*chassis.z)))))*topPanel;":""}
    diffuseColor.rgb=mix(diffuseColor.rgb,${c},centreBand*${a?"0.":".96"});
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
 ${kp}
  ${i?`
    float shadeGlass=1.-smoothstep(.04,.52,abs(chassis.x));
    float frit=(1.-smoothstep(.68,.97,chassis.y))*(1.-smoothstep(-1.,-.55,chassis.z));
    outgoingLight=vec3(.004,.009,.017)+reflected*(.51+angle*.78);
    outgoingLight+=skyGrade(vec3(.046,.065,.09))*(.61+.39*shadeGlass);
    diffuseColor.a=min(.95,.54+.38*angle+.15*frit);
    outgoingLight*=.6+.4*smoothstep(0.,.83,r.y);
    outgoingLight+=vec3(.049,.063,.078)*smoothstep(.85,.99,r.y);
    outgoingLight*=.58+.42*smoothstep(.78,1.35,chassis.y);
  `:`

    float fleck=fract(sin(dot(floor(chassis*490.),vec3(21.43,37.61,47.02)))*17453.3);
    // Body-space microflakes use a derivative fade to avoid distant sparkle.
    float detail=1.-smoothstep(.0015,.016,length(fwidth(chassis)));
    float flake2=fract(sin(dot(floor(chassis*1100.),vec3(73.2,17.28,19.68)))*27143.);
    float glint=pow(shineDot,76.)*(1.-treeMix);
    outgoingLight*=1.+detail*((fleck-.5)*.045+(flake2-.5)*.062);
    float grazing=pow(1.-min(1.,abs(dot(normal,normalize(vViewPosition)))),2.);
    outgoingLight*=mix(vec3(1.),vec3(.86,.9,.96),grazing*.83);
    float spray=exp(-abs(r.y-.34)*8.)*.18;
    outgoingLight+=spray*reflected*(.13+.69*grazing);
    outgoingLight+=solarRGB*glint*(.24+detail*.34*fleck);
    float ribbon=exp(-abs(r.y-.19-.042*sin(7.*r.x))*47.);
    outgoingLight+=ribbon*(.032+.12*angle)*skyGrade(vec3(.76,.87,.97));
    outgoingLight+=detail*pow(flake2,19.)*sceneryColor*.142;
    outgoingLight+=vec3(.078,.087,.091)*smoothstep(.976,1.,fleck)*detail*max(r.y,0.);
    // The clear coat picks up narrow horizon highlights as the car turns.
    outgoingLight*=.56+.45*smoothstep(.19,.8,chassis.y);
    outgoingLight*=.71+.29*smoothstep(.13,.79,abs(normal.y)+.3);
    float highlight=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
    outgoingLight+=highlight*reflected*vec3(.096,.112,.132);

    float coatView=clamp(1.-abs(dot(normalize(vViewPosition),normal)),0.,1.);
    float clearF=.044+.956*pow(coatView,5.);
    float wetCoat=.22*wet*(1.-beadMask)*smoothstep(.32,.95,chassis.y);
    float glaze=clamp(.084+angle*.28+clearF*.38+wetCoat*.4,.0,.88);
    outgoingLight=outgoingLight*(1.-.38*glaze)+reflected*glaze+horizon*.017;
    outgoingLight+=vec3(.13,.145,.17)*exp(-abs(r.y-.065)*65.);
    outgoingLight+=vec3(.032,.032,.034)*exp(-abs(r.y+.28)*35.);

    outgoingLight+=solarRGB*.068*smoothstep(.97,1.,r.y);
    outgoingLight*=1.-.36*trackPose.w;
  `}
  ${Ru}
  #include <opaque_fragment>`)},n.customProgramCacheKey=()=>i?"gp-glass":"gp-lacquer-"+r+"-"+s}var Ch;function U_(n){if(!Ch){let r=function(s,o,a,c,l,h){i.filter="blur("+h+"px)",i.fillStyle="rgba(3,6,13,"+l+")",i.beginPath(),i.roundRect(s-a/2,o-c/2,a,c,a*.21),i.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let i=e.getContext("2d");r(128,256,148,342,.68,13),r(128,256,147,343,.91,4);for(let s of[52,204])for(let o of[149,363])r(s,o,28,46,.99,3);Ch=new Ue(e)}let t=new Yt({map:Ch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});Bt(n,new fe(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function lm(n,t,e,i=[0,0,0,0,0,0]){let r=new Jt,s=new Jt,o=[];r.add(s);let[a,c,,l]=i,h=(P,k=.45,V=.12)=>new Ne({color:P,roughness:k,metalness:V,side:jt}),u=new Bo({color:hi[t],roughness:.216,metalness:.43,clearcoat:.96,clearcoatRoughness:.074,side:jt}),d=h(595487,.095,.54),f=h(1054241),g=h(921620,.91),x=h([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159,15314262,1513249][a],.2,.67),m=h(5727339,.5,.6),p={rivalPose:{value:new ge(0,0,0,0)},rivalPaint:{value:new St},rivalForm:{value:new ge},trackPose:{value:new ge},trackSide:{value:new O},trackForward:{value:new O}};for(let P of[u,d,f])P.userData.bodyCaster=!0;u.userData.coat=d.userData.coat=!0,cm(u,e,p,!1,n,c),cm(d,e,p,!0,n),d.transparent=!0,d.depthWrite=!1,d.opacity=.39,d.forceSinglePass=!0;let v=Vp(n,hi[t],i);n===3?(v.root.visible=!1,s.add(v.root)):s.add(Hp(v.root));let _=h(1514529,.26,.49),y=h(14651443,.34,.45);_.userData.bodyCaster=!0;let M=new Yt({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239,16750960,10205439][l]}),S=new Yt({color:16721208});M.userData.lamp=S.userData.lamp=!0;let w=yh(M,!1),E=yh(S,!0);a||x.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207,14267776,2238261,14542831][n]),n===1&&!a&&(x.metalness=.21);let b=am({body:s,root:r,wheels:o,index:n,enamel:u,glass:d,trim:f,tyre:g,rim:x,disc:m,lip:_,brass:y,led:M,red:S,mat:h,kit:i}),[T,A,R,C,B]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1],[.663,.279,2.448,.084,1],[.714,.381,2.27,.084,1],[.33,.345,2.547,.084,1]][n];for(let P of[-1,1]){for(let[Y,tt,nt]of[[m,C,0],[_,C*.82,.004]])Bt(s,new Fe(tt,.006,6,32),Y,P*T,A,R+nt).scale.x=B;let k=[.36,.43,.52,.39,.42,.46,.36,.35,.54,.34,.431,.535][n],V=n===4?.265:.142;for(let Y of[k,k+.122]){let tt=W(s,_,P*Y,V,R-.395,.026,.109,.66,.01);tt.rotation.x=-.13,W(s,m,P*Y,V-.011,R-.068,.028,.088,.013).rotation.x=-.13}}Ee(s);let I=Wp(s,u,d,_,m,o);U_(r),r.traverse(P=>{P.isMesh&&!P.material.transparent&&(P.receiveShadow=!0)});let L=n===11&&!i[2]?new Jt:null;if(L){s.add(L),L.position.set(0,.826,2.18),W(L,_,0,.035,.123,1.873,.052,.304,.021),W(L,S,0,.045,.282,.721,.014,.012);for(let P of[-1,1])W(L,_,P*.9,.075,.12,.028,.102,.309,.01)}let F=F_(s,b,M.color);return{root:r,body:s,wheels:o,silhouette:hp(s.userData.profile,u.color,s.children.find(P=>P.material===d)?.geometry),cabin:v.root,locate(P,k,V,Y,tt=[]){let nt=p.rivalPose.value;nt.w=0;let ft=144;for(let Q of tt){if(P===Q)continue;let G=Q.d-P.d,Z=G-Math.round(G/V)*V,vt=Q.x-P.x,wt=Z*Z+vt*vt;if(wt>=ft)continue;ft=wt,nt.set(vt,.66,Z,1-Te.smoothstep(wt,42,144)),p.rivalPaint.value.set(hi[Q.color]);let Ct=Q.gear?.yaw??0,se=Q.car===4||Q.car===10||Q.car===7;p.rivalForm.value.set(Math.cos(Ct),Math.sin(Ct),se?1.24:Q.car%3===2?.87:1,Q.brake?1:.18)}p.trackPose.value.set(P.x,P.d,1/V,Y),p.trackSide.value.copy(k.right),p.trackForward.value.copy(k.t)},red:S,finish(P,k){v.move(P),I(P,k),L&&(L.rotation.x=-Math.min(1,P.v/38)*(.135+(P.brake?.787:0)))},lightColor:M.color,glow(P,k,V,Y,tt=0){w.value=tt,E.value=P?1:.18+.26*tt,F(P,k,tt),b.indicate(V,Y)}}}var Rh;function F_(n,t,e){if(!Rh){let a=document.createElement("canvas");a.width=a.height=96;let c=a.getContext("2d"),l=c.createRadialGradient(48,48,0,48,48,48);for(let[h,u]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])l.addColorStop(h,"rgba(255,255,255,"+u+")");c.fillStyle=l,c.fillRect(0,0,96,96),Rh=new Ue(a)}let i=(a,c)=>new Is({map:Rh,color:a,opacity:c,transparent:!0,blending:Ki,depthWrite:!1}),r=i(e,t.strength),s=i(16717320,.47),o=i(6744831,0);for(let a of[-1,1])for(let[c,l,h,u,d,f]of[[r,...t.head],[s,...t.tail],[o,...t.pipe]]){let g=new Co(c);g.position.set(l*a,h,u),g.scale.set(d,f,1),n.add(g)}return(a,c,l)=>{r.opacity=t.strength+.34*l,s.opacity=a?1:.44+.28*l,o.opacity=c>0?.96:0}}var Jr=[126],kn=n=>n%2?1:-1,N_=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],B_=[[48,217],[938,1102]];function Ii(n,t,e){let i=e?.scene==="span"?B_:e?.gaps??N_[t],r=Math.min(...i.map(([s,o])=>Math.max(s-n,n-o)));return Te.smoothstep(r,-12,29)}function jn(n,t,e){return Ii(n,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(n/qt*Math.round(qt*.0075)*2*Math.PI))}function hm(n,t,e,i,r){let s=kn(i),o=new Map;function a(u){let d=2*Math.PI*u/qt,f=jn(u,i,r),g=Ii(u,i,r),x=.68*Math.sin(39*d)+.28*Math.cos(75*d),m=(S,w)=>e(u,s*S,w),p=11.9+x,v=[e(u,-s*8.12,-.06),e(u,-s*7.34,-.016),m(7.34,-.016),m(8.12,-.06),m(p,-.21),m(p+.17,f),m(14,f-.04)],_=Di(u,i),y=([6,10,21,0][i]+[3,6,12,0][i]*Math.sin(d*5)+(i===3?.3:2.35)*Math.sin(17*d)+1.1*Math.cos(58*d)+x)*g;for(let S=1;S<=7;S++){let w=.49*Math.sin(117*d+S)+.82*Math.sin(d*39+S*.3),E=[0,.09,.24,.29,.56,.61,.94,1][S];v.push(m(14+S*1.28+w,f-.04+E*y*(_+(1-_)*Te.smoothstep(S,5,7))+w*.5))}let M=v.at(-1).y-e(u).y;for(let S=1;S<=4;S++){let w=M-(M+e(u).y+6)*[0,.17,.52,.79,1][S];v.push(m(22.9+S*1.14+1.04*Math.sin(d*36+S)+x,w+Math.sin(77*d+S)*.92))}if(g<1)for(let S=4;S<v.length;S++){let w=m(8.11+(S-4)*.067,-1.65);w.y=Math.min(w.y,-5.3),v[S].lerp(w,1-g)}return v}function c(u,d,f,g,x,m,p,v,_,y){o.has(u)||o.set(u,{pos:[],uv:[]});let{pos:M,uv:S}=o.get(u);for(let w of[d,f,g,f,x,g])M.push(w.x,w.y,w.z);if(y)for(let w of[d,f,g,f,x,g])S.push(w===d||w===f?m:p,w.y/y+(w===d||w===g?v:_));else S.push(m,v,m,_,p,v,m,_,p,_,p,v)}let l=[],h=a(0);for(let u=0;u<qt;u+=2){let d=a(u+2);if(i!==3&&u%4===0&&!xn(r,u,5)&&Ii(u,i,r)>.96&&Di(u,i)>.68&&Math.sin(.37*u)+Math.cos(.113*u)>-.34){let f=8+Math.floor(u/4)*7%6;l.push([h[f],u]),i!==2&&f<=10&&Math.sin(u*.052)>-.4&&l.push([h[f+3],u+.72])}for(let f=0;f<h.length-1;f++){if(f===1)continue;let g=f>=6&&i!==3,x=f===4||f>4&&i===3,m=x?"stone":g?i===2?"sandstone":"granite":"ground",p=g?i===2?27:13:x?4:5,v=g?(f-6)*.06:0,_=g?.06:x?.024:.73;c(m,h[f],h[f+1],d[f],d[f+1],u/p,(u+2)/p,v,v+_,g||x?p:0)}h=d}Ap(n,t,i,r,l,e);for(let[u,{pos:d,uv:f}]of o){let g=t[u];g.wrapS=g.wrapT=Ss,g.anisotropy=4;let x=new ee;x.setAttribute("position",new zt(d,3)),x.setAttribute("uv",new zt(f,2)),x.computeVertexNormals();let m=new ye({map:g,side:jt,color:u==="ground"?[15001819,15264732,16770769,12567756][i]:16777215});Kd(m,n,t,u,i,r);let p=Bt(n,x,m);p.userData.landscape=!0,p.castShadow=p.receiveShadow=!0}}var Tl=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function Di(n,t){let e=Math.min(...Tl[t].map(i=>Math.min(Math.abs(n-i),qt-Math.abs(n-i))));return Te.smoothstep(e,10,24)}function um(n,t,e,i,r,s,o){let a=r(2303788),c=r(5847080),l=r(15722452),h=M=>new Yt({color:M,side:jt}),u=h(16186111),d=h(16762232),f=Mp(n),g=bh(),x=Sh(new ye({color:[11884593,6314066,9324851,3754074][e],side:jt}),n,e,g,!0);x.userData.roof=!0;let m=Ip(n,e),p=[],v=s[["villa","lodge","workshop","warehouse"][e]];v.anisotropy=8;function _(M,S,w,E,b,T=e){let A=new Jt;A.position.copy(M),A.rotation.y=S,A.updateMatrix();let R=new Nn(w,E,b);if(R.translate(0,E/2,0),R.applyMatrix4(A.matrix),p.push(R),W(A,r(7234392),0,-1.36,0,w+.3,2.76,b+.32),W(A,T>=2?x:a,0,E,0,w+.53,.26,b+.72),T<2){let L=T===1?.46:.22,F=w/2*Math.tan(L),P=new ee().setFromPoints([lt(-w/2,E,0),lt(0,E+F,0),lt(w/2,E,0)]);P.computeVertexNormals();for(let k of[-1,1])Bt(A,P.clone(),T?c:l,0,0,k*b/2),W(A,x,k*w*.25,E+F*.5,0,(w*.5+1.2)/Math.cos(L),.32,b+1.5).rotation.z=-k*L,W(A,T?c:l,k*w*.25,E+F*.5,b/2+.76,(w*.5+1.2)/Math.cos(L),.22,.16).rotation.z=-k*L;W(A,r(7955541),-w*.29,E+F*.5,0,.92,F+1.6,.93)}let C=T===2?E*.68:E*.49;f.cut(A,R,p,w,E,b,C,T);let B=[l,c,a,a][T];W(A,B,0,C,b/2+.56,w+.6,.21,1.43);for(let L=0;L<=4;L++){let F=(L/4-.5)*w;W(A,B,F,C/2,b/2+1,.18,C,.18),T===3&&W(A,d,F,C*.69,b/2+1.12,.21,.47,.16)}if(T<2){for(let L=-9;L<=9;L++)W(A,B,w*L/19,C+.52,b/2+1.21,.069,1.01,.07);for(let L=-1;L<=1;L++){let F=W(A,T===0?l:c,L*w*.329,E*.88,b/2+.51,w*.276,.11,1.08);F.rotation.x=.23}}else for(let L=-2;L<=2;L++)W(A,T===3?d:a,L*w*.219,C-.25,b/2+1.17,1.28,.072,.32);if(T<2)for(let L of[.41,.97])W(A,a,0,C+L,b/2+1.23,w,.063,.07);T===3&&W(A,d,0,E-.27,b/2+.1,w,.072,.1);let I=r(8425883);for(let L of[-1,0,1]){let F=L*w*.316,P=C*.465,k=b*.5;for(let V of[-1,0,1])W(A,B,F+V*w*.128,P,k+.116,.084,C*.74,.102);for(let V of[.11,.69,.83])W(A,B,F,C*V,k+.13,w*.265,.074,.15);W(A,l,F,.12,k+.23,w*.27,.19,.48),L||W(A,I,F+.14,P,k+.207,.043,.45,.041)}for(let L of[-1,1]){W(A,I,L*(w*.5-.33),E*.498,b*.5+.244,.115,E,.126);for(let F=1;F<4;F++)W(A,B,L*(w*.5-.33),F*E*.24,b*.5+.244,.165,.078,.159);if(T>=2){W(A,I,L*w*.22,E+.49,0,1.8,.79,1.68);for(let F=0;F<6;F++)W(A,a,L*w*.22,E+.23+F*.102,.85,1.63,.048,.067)}}Cp(A,w,E,b,T,r,d),jd(A,T,w,E,b,C,r,d),Dp(A,w,C,b,T,r,u,m),Lp(A,T,w,E,b,C,r,d,u,o);for(let L of[...A.children])L.applyMatrix4(A.matrix),t.add(L)}for(let M of Tl[e]){if(xn(o,M,12))continue;let S=kn(e),w=i(M,-S).sub(i(M)),E=i(M,S*(18.25+Math.cos(M)*.68),jn(M,e,o)-.13);if(_(E,Math.atan2(w.x,w.z),[17,13,20,21][e]+2*Math.sin(M),[8,7,6,10][e]+Math.sin(M*3),8.5+Math.sin(M*1.6)),M%3!==0){let b=i(M+3,S*23,jn(M,e,o)+[3.7,3,1,6.7][e]);_(b,Math.atan2(w.x,w.z)+.16*Math.cos(M),[13,10,12,15][e],e===3?10+5*Math.sin(M):4.9,6.6)}}if(e===0&&o?.biome==null)for(let M of Jr){let S=i(M-7,34,.33);_(S,M*.31,7.2,3.9,5)}f.finish(),m.complete();let y=Bt(n,oi(p),e===3?new Yt({map:v}):new ye({map:v,emissive:2369322,emissiveMap:v}));if(Sh(y.material,n,e,g),y.name="Trackside facades",y.layers.enable(2),y.castShadow=y.receiveShadow=!0,o?.biome!=null&&ip(t,o.scene,i,r),e===1&&o?.biome==null){let M=[];for(let S of[115,365,739,1015,1355]){let w=i(S-27,-39,14),E=i(S+11,14,22);for(let b of[w,E])Xt(t,a,lt(b.x,-5,b.z),b,.41,8,.23),W(t,a,b.x,b.y,b.z,1,1,5);for(let b of[-2,2]){let T=w.clone().add(lt(0,0,b)),A=E.clone().add(lt(0,0,b));Xt(t,a,T,A,.048,5),M.push({at:R=>T.clone().lerp(A,R),heading:Math.atan2(T.z-A.z,A.x-T.x)})}}bl(t,M,r)}if(e===3){let M=r(5265510),S=[];for(let A=0;A<qt;A+=20){if(xn(o,A))continue;let R=A%40===0,C=R?-7.99:8.14,B=i(A,C,-.23),I=i(A,C,R?9.3:5.2);Xt(t,M,B,I,.126,8,.081),S.push([I,R]);let L=new Jt;L.position.copy(I);let F=i(A-1).sub(i(A));if(L.rotation.y=Math.atan2(F.x,F.z)+(R?.63:-.8),L.rotation.x=.37,R){W(L,a,0,0,0,1.96,1.23,.19);for(let P=-2;P<3;P++)for(let k=-1;k<2;k++)W(L,u,P*.38,k*.39,.109,.315,.323,.06)}else W(L,M,0,0,0,.62,.14,.59),W(L,d,0,-.3,0,.39,.57,.38);L.updateMatrix();for(let P of[...L.children])P.applyMatrix4(L.matrix),t.add(P)}let w=new rn({transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`varying vec2 offset;varying vec3 tint;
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
      }`}),E=new Le(new fe,w,S.length);S.forEach(([A,R],C)=>{E.setMatrixAt(C,new Qt().makeScale(R?9:5,1,1).setPosition(A)),E.setColorAt(C,new St(R?13098239:16759915))}),n.add(E);let b=i(162,0,12),T=(A,R,C=0)=>b.clone().add(lt(A,R,C));W(t,M,...b.toArray(),527,2,12);for(let A of[-5.7,5.7]){Xt(t,u,T(-263,1,A),T(263,1,A),.13);for(let R of[-72,52,180,-199]){let C=T(R,39,A*.28);Xt(t,l,T(R,0,A),C,1.71,8,.74),Xt(t,u,T(R,0,A+Math.sign(A)*1.47),C,.19,6),Xt(t,M,T(R,-31,A),T(R,-.75,A),2.12);for(let B=1;B<=8;B++)for(let I of[-1,1])Xt(t,u,T(R,21+2*B,A*.33),T(R+I*(7+7*B),1,A),.086,4)}}}}function k_(n){let t=[],e=[],i=(o,a,c,l)=>[a*Math.cos(o)-l*Math.sin(o),c,a*Math.sin(o)+l*Math.cos(o)];function r(o,a,c,l){for(let h of[o,a,c]){t.push(...h);let u=(.39+.85*h[1])*l;e.push(u,u,u*.89)}}for(let o=0;o<(n?36:22);o++){let a=o*2.39996,c=Math.sqrt((o+.5)/(n?36:22)),l=.98-.48*c+.21*Math.sin(a*4),h=n?.075:.028,u=i(a,c*.27,0,0),d=i(a,c*.56,l*.67,h),f=i(a,c*.52,l*.71,0),g=i(a,c*.56,l*.67,-h),x=i(a,c*.94,l,0);r(u,d,f,.84),r(u,f,g,1.11),r(f,d,x,.98),r(f,x,g,1.23)}let s=new ee;return s.setAttribute("position",new zt(t,3)),s.setAttribute("color",new zt(e,3)),s.computeVertexNormals(),s}function $n(n,t,e){let i=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-gust-"+e,n.onBeforeCompile=function(s,o){i.call(this,s,o),s.uniforms.gust=t,s.vertexShader=`uniform float gust;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${e<.1?"pow(clamp(position.y+.5,0.,1.),2.)":"position.y*position.y"};
   transformed.z+=${(e*.52).toFixed(4)}*tipWeight*cos(phase*.73+gust*1.37+position.x*2.);
   transformed.x+=${e.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `)}}function fm(n,t,e,i,r){let s=[],o=[],a=[[9020738,5797684,10008151],[10130734,7967319,11501864],[13935445,9663545,9998413],[3302994,3561539,4549462]][e];for(let c=0;c<qt;c+=2){if(xn(i,c)||jn(c,e,i)<.39)continue;let l=Math.sin(c*.173)+.42*Math.cos(c*3.7);if(!(l<-.67))for(let h=0;h<3;h++){let u=c*1.761+h*2.38,d=h===2,f=(d?.97:.57)+.24*l+.14*Math.sin(u),g=kn(e)*((d?9.85:8.84)+.3*Math.sin(u*3)),x=new Qt().makeRotationY(u);x.scale(new O(f*(d?.95:.72),f*1.32,f*.76)),x.setPosition(t(c+h*.68,g,-.11)),(d?o:s).push([x,new St(a[(c+h)%3]).multiplyScalar(.83+.21*Math.cos(u))])}}for(let c of[s,o]){if(!c.length)continue;let l=new ye({vertexColors:!0,side:jt});$n(l,r,.175);let h=new Le(k_(c===o),l,c.length);c.forEach(([u,d],f)=>{h.setMatrixAt(f,u),h.setColorAt(f,d)}),h.name=c===o?"Roadside shrubs":"Grass",h.receiveShadow=!0,n.add(h)}}function dm(n,t,e,i,r){let s=[],o=[],a=[[16765826,16744814,16774111],[16036163,16046712,14970171],[16113303,14981192,15188858],[12298476,7570877,8435136]][e];function c(f,g,x,m){s.push(...f,...g,...x);for(let p of[.65,1,.86])o.push(...new St(m).multiplyScalar(p).toArray())}for(let f=0;f<10;f++){let g=.75*Math.cos(2.4*f),x=.52*Math.sin(3.8*f),m=.56+.36*Math.sin(f*1.3)**2,p=[g,m,x],v=[g+.18,m*.78,x+.05];c([g-.02,0,x],[g+.025,0,x],p,5862203),c([g,m*.34,x],v,[g+.06,m*.52,x+.04],9019461);let _=(y,M,S)=>[g+Math.cos(y)*M,m+S,x+Math.sin(y)*M];for(let y=0;y<5;y++){let M=y*1.257+f;c(p,_(M,.087,.03),_(M+.91,.102,.058),a[f%3]),c(p,_(M+.91,.102,.058),_(M+.35,.069,.096),a[(f+1)%3])}}let l=new ee;l.setAttribute("position",new zt(s,3)),l.setAttribute("color",new zt(o,3)),l.computeVertexNormals();let h=new ye({side:jt,vertexColors:!0});$n(h,r,.14);let u=[];for(let f=7;f<qt-3;f+=4)if(!(xn(i,f)||jn(f,e,i)<.45||Math.sin(.172*f)+Math.cos(.059*f)<(e===2?.56:0)))for(let g=0;g<3;g++){let x=f*1.237+g*1.72,m=new Qt().makeRotationY(x);m.scale(new O(.82,1.16+.28*Math.sin(x),.76)),m.setPosition(t(f+g*1.18,kn(e)*(9.35+.64*Math.cos(x)),-.14)),u.push(m)}if(!u.length){l.dispose(),h.dispose();return}let d=new Le(l,h,u.length);d.name="Wildflowers",d.receiveShadow=!0,u.forEach((f,g)=>d.setMatrixAt(g,f)),n.add(d)}function mm(n,t,e,i){return n==="Economy"||t<.8?0:e||i<750||n==="Balanced"||t<.98?512:n==="High"?1024:768}function pm(n,t,e=!1){let i=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-near-depth-"+Number(e),n.onBeforeCompile=function(s,o){i.call(this,s,o),Object.assign(s.uniforms,t),s.vertexShader=`uniform mat4 localSunVP; varying vec3 localSunNDC;
`+s.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   localSunNDC=(localSunVP*modelMatrix*vec4(transformed,1.)).xyz*.5+.5;
 `),s.fragmentShader=`
 uniform sampler2D localDepth;
 uniform vec2 localShade;
 varying vec3 localSunNDC;
 float shadeAt(vec2 uv,float z){
   float depth=texture2D(localDepth,uv).r;
   return smoothstep(.00018,.0015,z-depth);
 }
 `+s.fragmentShader.replace("#include <opaque_fragment>",`
   if(localShade.y>0.001){
    vec2 coordSun=localSunNDC.xy;
    vec2 localEdge=abs(coordSun-.5);
    float weightSun=1.-smoothstep(.36,.49,max(localEdge.x,localEdge.y));
    if(weightSun>.001&&localSunNDC.z>0.&&localSunNDC.z<1.){
     vec2 texSun=vec2(localShade.x,0.);
     float localZ=localSunNDC.z-${e?".00055":".00145"};
     float occ=shadeAt(coordSun,localZ)*.32;
     occ+=.17*(shadeAt(coordSun+texSun.xy,localZ)+shadeAt(coordSun-texSun.xy,localZ)+shadeAt(coordSun+texSun.yx,localZ)+shadeAt(coordSun-texSun.yx,localZ));
     outgoingLight*=mix(vec3(1.),${e?"vec3(.29,.35,.46)":"vec3(.42,.48,.59)"},occ*weightSun*localShade.y);
    }
   }
   #include <opaque_fragment>
 `)}}function gm(n,t){let e=new Yn,i=new $i(-19,19,19,-19,1,91),r=new Yt({side:jt,colorWrite:!1}),s=new Ze(1,1,1,18).rotateZ(Math.PI/2),o={localSunVP:{value:new Qt},localDepth:{value:null},localShade:{value:new Ft}};pm(t,o,!0);let a,c=[],l=new Jt;e.add(l);let h=[];for(let y of n.children){if(!["Grove limbs","Grove crowns","Coastal palms","Leaf sprays"].includes(y.name))continue;let M=y.name==="Grove crowns",S=new Yt({map:M?y.material.map:null,alphaTest:M?.56:0,side:jt,colorWrite:!1});y.name!=="Grove limbs"&&$n(S,n.userData.gust,M?.022:y.name==="Coastal palms"?.012:.04);let w=new Le(y.geometry,S,y.count);w.instanceMatrix.copy(y.instanceMatrix),w.frustumCulled=!1,l.add(w);let E=y.instanceMatrix.array.slice(),b=new Map,T=new Float32Array(y.count*4),A=new Qt,R=new Sn;y.geometry.boundingSphere||y.geometry.computeBoundingSphere();for(let C=0;C<y.count;C++){let B=C*16;A.fromArray(E,B),R.copy(y.geometry.boundingSphere).applyMatrix4(A),R.center.toArray(T,C*4),T[C*4+3]=R.radius+.08*A.getMaxScaleOnAxis()+.1;let I=Math.floor(E[B+12]/38)*65536+Math.floor(E[B+14]/38);b.has(I)||b.set(I,[]),b.get(I).push(C)}w.instanceMatrix.setUsage(ri),h.push({plant:w,obj:y,src:E,cells:b,bounds:T,slots:new Int32Array(y.count).fill(-1)})}function u(y){for(let{proxy:M}of c)e.remove(M);c=[];for(let M of y){let S=(w,E,b=!1)=>{let T=new xe(E,r);T.matrixAutoUpdate=!1,e.add(T),c.push({car:M,node:w,proxy:T,wheel:b})};if(M.body.traverse(w=>{!w.isMesh||!w.material.userData.bodyCaster||(M.silhouette||S(w,w.geometry),w.material.userData.coat&&pm(w.material,o))}),M.silhouette)S(M.body,M.silhouette);else for(let w of M.wheels)S(w,s,!0)}}let d=new O,f=new O,g=new O,x=new O,m=new Bn,p=new Sn;function v(y,M,S,w,E){if(o.localShade.value.set(0,0),!w||E<.015)return;(!a||a.width!==w)&&(a?.dispose(),a=new gn(w,w,{depthTexture:new Nr(w,w,Ei)}),o.localDepth.value=a.depthTexture),d.copy(S).normalize(),f.copy(M.position),g.set(d.z,0,-d.x).normalize(),x.crossVectors(d,g);let b=38/w;for(let B of[g,x]){let I=f.dot(B);f.addScaledVector(B,Math.round(I/b)*b-I)}i.position.copy(f).addScaledVector(d,49),i.lookAt(f),i.updateMatrixWorld(),o.localSunVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);for(let{car:B,node:I,proxy:L,wheel:F}of c)L.visible=B.root.visible&&I.visible&&B.root.position.distanceToSquared(f)<1156,L.visible&&(I.updateWorldMatrix(!0,!1),L.matrix.copy(I.matrixWorld),F&&L.matrix.scale(g.set(.28,I.userData.radius,I.userData.radius)),L.matrixWorldNeedsUpdate=!0);m.setFromProjectionMatrix(o.localSunVP.value);let T=Math.floor(f.x/38),A=Math.floor(f.z/38);for(let{plant:B,obj:I,src:L,cells:F,bounds:P,slots:k}of h){let V=0,Y=!1;if(I.visible)for(let tt=T-1;tt<=T+1;tt++)for(let nt=A-1;nt<=A+1;nt++){let ft=F.get(tt*65536+nt);if(ft)for(let Q of ft){let G=Q*16,Z=L[G+12]-f.x,vt=L[G+14]-f.z;if(!(Z*Z+vt*vt>1444)&&(p.center.fromArray(P,Q*4),p.radius=P[Q*4+3],!!m.intersectsSphere(p))){if(k[V]!==Q){k[V]=Q;for(let wt=0;wt<16;wt++)B.instanceMatrix.array[16*V+wt]=L[G+wt];Y=!0}V++}}}B.count=V,B.visible=V>0,V&&Y&&(B.instanceMatrix.clearUpdateRanges(),B.instanceMatrix.addUpdateRange(0,V*16),B.instanceMatrix.needsUpdate=!0)}let R=y.getRenderTarget(),C=y.shadowMap.needsUpdate;try{y.shadowMap.needsUpdate=!1,y.setRenderTarget(a),y.render(e,i)}finally{y.setRenderTarget(R),y.shadowMap.needsUpdate=C}o.localShade.value.set(1.06/w,E)}function _(){a?.dispose(),s.dispose(),r.dispose();for(let{plant:y}of h)y.dispose(),y.material.dispose();e.clear(),c=[]}return{fleetChanged:u,update:v,dispose:_}}var Ph=new Map;function xm(n){if(!Ph.has(n)){let a=function(l,h,u,d,f,g){let x=Math.max(0,Math.floor(l-u)),m=Math.min(511,Math.ceil(l+u));for(let p=Math.floor(h-d);p<=h+d;p++)for(let v=x;v<=m;v++){let _=((v-l)/u)**2+((p-h)/d)**2;if(_>1)continue;let y=4*((p&1023)*512+v)+f;o[y]=Math.max(o[y],Math.round(255*g*(1-_)))}},c=function(l,h,u,d,f){for(let g=0;g<d;g++)u+=(s()-.5)*.46,d>34&&s()<.042&&c(l,h,u+(s()<.5?-1:1),19,f*.76),a(l,h,f,f,0,.93),g%3===0&&a(l,h,f*3,4,1,.57*s()),l+=Math.cos(u),h+=Math.sin(u)},r=951+n*17,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=new Uint8Array(512*1024*4);for(let l=0;l<13;l++){let h=512*(.059+.882*s()),u=1024*s();c(h,u,Math.PI*s(),42+s()*107,1.09+s()*.76),a(h,u,13+s()*46,22+s()*92,2,.69+s()*.3)}for(let l=0;l<6;l++){let h=512*(.13+.74*s()),u=1024*s();for(let d=0;d<45;d++)a(h+(s()-.5)*15,u+(s()-.5)*31,5+s()*8,9+s()*14,3,.94);a(h,u,19,42,2,.81)}for(let l=0;l<3200;l++){let h=(s()>.5?1:-1)*(112+s()*128);a(512/2+h,s()*1024,1+s()*1.34,1.35,1,s())}Ph.set(n,o)}let i=new Tn(Ph.get(n),512,1024);return i.wrapT=en,i.generateMipmaps=!0,i.magFilter=Ie,i.minFilter=An,i.needsUpdate=!0,i}function vm(n){return Math.max(1,Math.round(n/31))/n}var ym=`
  // Sample different transverse slices as the road snakes through the lap.
  vec4 fatigue=texture2D(rutStrip,vec2(.5+.066*x+.045*(cloudy-.08)+.007*lineX,d*rutRate));
  float grooveWet=wet*tyre*(1.-paint);
  float fissure=closeUp*(1.-paint)*fatigue.r;
  float bitumen=smoothstep(.15,.56,fatigue.a+.15*(mineral.a-.45))*(1.-paint);
  diffuseColor.rgb*=1.-.58*fissure-.19*bitumen-.38*fatigue.g*closeUp;
  float basin=smoothstep(.27,.78,fatigue.b+.24*tyre+.16*(cloudy-.12));
  puddle=clamp(puddle+wet*(basin*.63+.22*bitumen),0.,1.);
  filmDepth=clamp(filmDepth+wet*(.17*fissure+.24*bitumen+.51*basin)-.084*grooveWet,0.,1.);
  joint=max(joint,bitumen*.61);
`;function _m(n){let i=new Uint8Array(262144),r=new Float32Array(256*256),s=73531+n*407,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=(l,h)=>(l&255)+256*(h&255);for(let l=0;l<256*256;l++)r[l]=o()*.23;for(let l=0;l<6800;l++){let h=Math.floor(o()*256),u=Math.floor(o()*256),d=.67+o()**2*[2.2,2.7,3,1.75][n],f=.42+o()*.58,g=Math.ceil(d);for(let x=-g;x<=g;x++)for(let m=-g;m<=g;m++){let p=a(h+m,u+x),v=(x*x+m*m)/(d*d);r[p]=Math.max(r[p],f*Math.min(1,(1-v)*1.5))}}for(let l=0;l<256;l++)for(let h=0;h<256;h++){let u=a(h,l),d=r[u],f=(h+l)%2?127.49999:127.50001;i[u*4]=Math.round(f+120*(r[a(h-1,l)]-r[a(h+1,l)])),i[u*4+1]=Math.round(f+120*(r[a(h,l-1)]-r[a(h,l+1)])),i[u*4+2]=196-112*d+45*o(),i[u*4+3]=54+158*d+35*o()}let c=new Tn(i,256,256);return c.wrapS=c.wrapT=en,c.generateMipmaps=!0,c.magFilter=Ie,c.minFilter=An,c.anisotropy=4,c.needsUpdate=!0,c}var Mm=`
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
  // Worn patch edges, longitudinal tar streaks and a fresher asphalt core.
  float repairBand=floor(d/roadPeriod);
  vec2 patchUV=vec2(x-(mod(repairBand,2.)<1.?2.17:-2.17),d-(repairBand+.46)*roadPeriod);
  patchUV.y-=.16*patchUV.x;
  vec2 edgeDist=abs(patchUV)-vec2(1.31,3.86);
  float edgeRepair=max(edgeDist.x,edgeDist.y)+.051*(chips.a-.48)+.024*sin(d*4.23+x*6.);
  float resurface=(1.-smoothstep(-.047,.047,edgeRepair))*(.82+.18*cos(repairBand*17.31));
  float tarRim=(1.-smoothstep(.012,.046+fwidth(x),abs(edgeRepair)))*closeUp;
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.69,.715,.74)+.008*chipsWide.r,resurface);
  joint=max(joint,.79*tarRim);
  filmDepth=clamp(filmDepth+.17*tarRim*wet-.08*resurface*wet,0.,1.);
  float loose= smoothstep(3.94,6.02,abs(x))*(1.-paint);
  float specks=smoothstep(.68,.81,chipsWide.a+.21*(scuff-.11))*loose*closeUp;
  diffuseColor.rgb*=1.-.73*specks;
  float crackD=abs(x+3.47+.13*sin(d*1.69)+.046*cos(d*4.72)+.08*sin(d*.49)+.028*(mineral.a-.5));
  float crack=(1.-smoothstep(.005,.019+fwidth(x),crackD))*smoothstep(.37,.62,cos(d*.13))*closeUp;
  diffuseColor.rgb*=1.-.63*crack;
  float wearStrip=abs(abs(x)-5.42+.04*sin(d*.45));
  float seam=(1.-smoothstep(.009,.028+fwidth(x),wearStrip))*smoothstep(.019,.097,scuff)*closeUp;
  float debris=smoothstep(4.6,6.7,abs(x))*smoothstep(.57,.73,chipsWide.a)*closeUp;
  diffuseColor.rgb*=1.+(mineral.a-.5)*.63+.21*debris-.41*joint-.31*seam;
  ${ym}
  diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.76,.79),filmDepth);
  diffuseColor.rgb*=1.-.14*tyre*(1.-paint);
`,bm=`
 vec3 dpX=-dFdx(vViewPosition),dpY=-dFdy(vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 cx=cross(dpY,normal),cy=cross(normal,dpX);
 vec3 across=cx*du.x+cy*dv.x,forwardRoad=cx*du.y+cy*dv.y;
 float invScale=inversesqrt(max(1.e-12,max(dot(across,across),dot(forwardRoad,forwardRoad))));
 vec2 pitch=(mineral.xy-.5)*(.68-.32*polish)*(1.-.89*filmDepth);

 vec2 edgesWet=vec2(dFdx(fatigue.a),dFdy(fatigue.a));
 pitch+=vec2(.026,-.018)*(fissure-.45*bitumen)+.042*edgesWet*closeUp;
 float lipR=sign(edgeRepair)*exp(-65.*edgeRepair*edgeRepair)*closeUp;
 pitch+=.14*lipR*(edgeDist.x>edgeDist.y?vec2(sign(patchUV.x),0.):vec2(-.16,sign(patchUV.y)));
 normal=normalize(normal+(across*pitch.x+forwardRoad*pitch.y)*invScale);
`;var Ih={alps:[158,292],mesa:[165,313],redgum:[172,342]};function er(n,t){let e=Ih[n.scene];if(!e)return 0;let i=t%n.length;return Math.max(0,Math.min(1,(i-e[0])/16,(e[1]-i)/16))}function Sm(n,t){let e=new Uint8Array(n.length*4);for(let r=0;r<n.length;r++){let s=er(n,r),o=Ih[n.scene]?.[0]??0,a=(r-o)*Math.PI/4;e[r*4]=255*s,e[r*4+1]=s*(154+100*Math.cos(a)),e[r*4+2]=(1-t(r))*(144+110*Math.cos(r*Math.PI/8))}let i=new Tn(e,n.length,1);return i.wrapS=en,i.magFilter=i.minFilter=Ie,i.needsUpdate=!0,i}function wm(n,t,e,i,r){let s=new Jt,o=new Jt;n.add(s,o);let a=(b,T=!1)=>T?new Yt({color:b}):new ye({color:b,side:jt}),c=a(1255741),l=a(360072),h=a(2181472),u=a(6583685),d=a(7897994),f=a(12895422),g=a(16251103,!0),x=a(16758825,!0),m=a(4653028,!0),p=a(15284274,!0);function v(b,T,A,R,C,B,I,L){let F=W(b,T,...t(A,R,C).toArray(),B,I,L);return F.quaternion.copy(e(A).q),F}function _(b,T,A,R,C,B,I,L){let F=document.createElement("canvas");F.width=512,F.height=128;let P=F.getContext("2d");P.fillStyle="#0a2031",P.fillRect(0,0,512,128),P.fillStyle="#ffca32",P.fillRect(0,116,512,12),P.font="900 italic 75px Arial",P.textAlign="center",P.fillText(B,256,88,488);let k=new Ue(F);k.colorSpace=we;let V=Bt(b,new fe(I,L),new Yt({map:k}),...t(T,A,R).toArray());V.quaternion.copy(e(T).q),V.rotateY(C)}for(let b=-82;b<-17;b++)v(s,l,b+.5,4.62,.015,3.73,.021,1.12),v(s,g,b+.5,2.42,.032,.104,.029,1.15),v(s,b%6<-2?c:f,b+.5,2.71,.24,.29,.47,1.14),v(s,b%4?u:m,b+.5,2.71,.494,.31,.043,1.15),b%4===0&&v(s,g,b,6.24,.049,.133,.021,2.2);for(let b=-106;b<-82;b+=4)v(s,x,b,2.54,.043,.18,.05,2);for(let b of[-93,-71,-58,-22])for(let T of[-1,1])v(s,g,b,4.67+T*.4,.063,.19,.04,1.36).rotateY(T*.72);for(let b=0;b<7;b++){let T=-74+b*8;v(o,c,T,9.28,.33,3.77,2.78,7.88),v(o,u,T,9.28,3.3,3.72,3.4,7.9),v(o,h,T,7.38,4.47,.18,1.26,7.7),v(o,c,T,8.2,5.26,3.23,.22,8.04),v(o,f,T,7.15,3.72,.58,.34,7.91),v(o,b%2?l:c,T,7.28,3.04,.26,.98,7.78);for(let A=-3;A<=3;A++)v(o,f,T+A,7.24,4.51,.09,1.23,.074),v(o,u,T+A,7.34,1.41,.14,2.1,.915);v(o,m,T,7.17,2.42,.14,.06,6.97),v(o,c,T-3.64,7.16,1.2,.32,2.6,.48),v(o,x,T-3.64,6.97,.66,.071,.94,.45)}Ee(o),Ee(s);for(let b=0;b<7;b++)_(o,-74+b*8,7.125,3.02,-Math.PI/2,"BOX  0"+(7-b),3.46,.79);for(let[b,T]of[[-82,"PIT   50"],[-17,"EXIT \u2196"]])v(s,c,b,6.62,2.26,.18,4.58,.19),v(s,c,b,4.72,4.5,4.1,.23,.35),v(s,c,b,4.65,3.93,3.62,1.04,.13),_(s,b-.071,4.65,3.93,0,T,3.48,.95),_(s,b+.071,4.65,3.93,Math.PI,"COASTLINE GP",3.48,.95);let y=i.scene==="redgum"?i.gaps:i.scene==="dock"?i.gaps.slice(1,2):[];for(let[b,T]of y){let A=new Jt,R=i.scene==="redgum"?a(10962466):l;n.add(A);let C=Math.ceil((T-b)/9),B=(T-b)/C;for(let I=0;I<=C;I++){let L=b+I*B;v(A,R,L,0,7.23,16.5,.52,.46);for(let F of[-1,1]){let P=F*7.94;if(v(A,R,L,P,3.15,.47,8.25,.51),v(A,u,L,P,.28,.62,1.63,.71),v(A,m,L,P*.86,6.92,.73,.11,.36),I===C)continue;let k=(V,Y,tt,nt)=>Xt(A,V,t(L,P,Y),t(L+B,P,tt),nt);k(u,.69,.69,.18),k(R,7.19,7.19,.31),k(R,I%2?.5:7.2,I%2?7.2:.5,.24),Xt(A,u,t(L,P,7.21),t(L+B,-P,7.21),.091)}}Ee(A)}let M=new Jt;n.add(M);let S=new Yt({color:16765337}),w=new Yt({color:11328767});for(let b=0;b<i.length;b+=16)if(!(r(b)>.3||er(i,b)))for(let T of[-1,1]){let A=7.8*T;v(M,c,b,A,1.15,.14,2.42,.21),v(M,u,b,A,2.27,.32,.39,.51),v(M,T>0?S:w,b,A-.17*T,2.3,.06,.23,.43),v(M,g,b,A,2.51,.39,.046,.61);for(let R of[.58,1.14])v(M,w,b,A,R,.18,.05,.24)}Ee(M);for(let b of M.children)b.material.isMeshBasicMaterial&&b.layers.enable(2);let E=Ih[i.scene];if(E){let b=new Jt;n.add(b);let[T,A]=E;for(let R=T;R<A;R+=2){for(let C of[-1,1]){v(b,d,R,C*7.99,2.46,.89,5.64,2.68),v(b,c,R,C*7.5,1.47,.16,.69,2.72),v(b,R%8===0?x:f,R,C*7.39,1.59,.09,.13,2.76),v(b,d,R,C*6.75,5.47,2.94,.66,2.72).rotateZ(-C*.68);let I=R-T;I%4===0&&(v(b,u,R,C*7.39,3.43,.14,2.96,.15),v(b,u,R,C*6.5,5.21,3.04,.135,.16).rotateZ(-C*.68),v(b,u,R,0,6.01,11.36,.15,.16)),v(b,u,R,C*7.46,2.69,.19,.19,2.68),v(b,C>0?w:S,R,C*7.32,2.69,.034,.065,2.63),I%24===12&&(v(b,c,R,C*7.31,3.62,.17,1.48,1.11),v(b,p,R,C*7.19,3.62,.14,1.16,.81),v(b,g,R,C*7.09,3.64,.04,.19,.76),v(b,g,R,C*7.09,3.64,.04,.78,.19)),I%8===0&&(v(b,u,R,C*4.6,5.93,.81,.17,3.68),v(b,w,R,C*4.6,5.83,.52,.05,3.35),v(b,C>0?S:m,R,C*7.28,.99,.08,.26,.38),v(b,g,R,C*4.6,5.79,.195,.03,3.18),v(b,u,R,C*7.44,3.21,.14,2.68,.28))}v(b,c,R,0,6.42,11.96,.64,2.85)}for(let R of[T-1,A-1]){v(b,d,R,0,7.35,18.5,1.98,1);for(let C of[-1,1])v(b,f,R,C*8.36,3.5,1.4,7,1.05)}for(let R of[-1,1])v(b,m,T-1.63,R*4.86,6.92,1.19,.24,.08);Ee(b);for(let R of b.children)R.material.isMeshBasicMaterial&&R.layers.enable(2);_(b,T-1.64,0,7.25,0,i.name.toUpperCase(),7.24,1.33)}return b=>{s.visible=b}}function Tm(n,t,e){let i=new Jt,r=new Jt;n.add(i),i.add(r),i.visible=!1,i.position.copy(t),i.quaternion.copy(e);let s=p=>new Ne({color:p,roughness:.39,metalness:.34}),o=s(1713200),a=s(12504019),c=s(16756248),l=new Yt({color:6356939}),h=s(1119003);for(let p of[-1,1]){W(i,c,p*1.57,.035,0,.095,.03,6.5),W(i,c,0,.035,p*3.22,3.24,.03,.105);for(let v=0;v<7;v++)W(i,o,p*1.57,.055,v*.92-2.8,.102,.025,.41).rotation.y=.12;for(let v of[-1.32,1.32])W(r,o,p*1.05,.087,v,.7,.16,.32,.03),W(r,c,p*.83,.2,v,.3,.36,.23,.03),W(r,a,p*.83,.4,v,.17,.19,.14,.01)}for(let p of[-2.8,2.8])W(i,c,1.84,1.61,p,.12,3.28,.12),W(i,o,1.84,.47,p,.25,.88,.25,.05),W(i,l,1.84,2.07,p,.14,.8,.14),W(i,o,.37,3.24,p,3.14,.16,.18),W(i,l,.37,3.14,p,2.96,.04,.14),Xt(i,a,lt(1.84,2.52,p),lt(.89,3.24,p),.044);W(i,o,1.84,3.24,0,.19,.22,5.6),W(i,c,1.84,3.38,0,.14,.09,5.6);for(let p=0;p<3;p++)Bt(i,new Fe(.29,.121,9,32),h,1.9,.17+p*.245,-1.92).rotation.x=1.571;W(i,o,1.88,.63,1.74,.52,1.25,1.35,.04);for(let p=0;p<5;p++)W(i,c,1.608,.27+p*.203,1.74,.04,.176,1.25),W(i,a,1.58,.302+p*.203,1.74,.04,.022,.8);W(i,o,2.04,1.31,0,.12,2.6,5.56);for(let p=-8;p<=8;p++)W(i,a,1.964,1.29,p*.31,.042,2.51,.028);W(i,c,1.924,.61,0,.072,.117,5.58),W(i,c,1.926,2.26,0,.072,.117,5.58),W(i,o,1.89,2.81,0,.17,.74,5.58);for(let p of[-1,1])for(let v=0;v<3;v++)W(i,c,1.78,2.81,p*(1.81+v*.29),.06,.45,.14).rotation.x=-.32;let u=[];for(let p of[-1.4,1.4]){W(i,o,0,3.28,p,3.62,.15,.19),W(i,l,0,3.195,p,3.06,.024,.06);for(let v of[-1,1]){let _=new Jt;i.add(_);let y=new Jt;i.add(y),y.position.set(v*1.55,3.1,p),Xt(y,c,lt(0,0,-.146),lt(0,0,.146),.147,16),Xt(y,o,lt(0,0,-.158),lt(0,0,.158),.074,16);let M=W(i,h,0,0,0,.039,1,.039);W(_,c,0,0,0,.32,.152,.186,.031),W(_,o,.058,-.111,0,.085,.239,.111,.02).rotation.z=.18,Xt(_,a,lt(-.246,0,0),lt(-.114,0,0),.057,12),W(_,l,0,.034,.095,.159,.021,.006),Ee(_),Ee(y),u.push({gun:_,reel:y,cord:M,side:v,z:p})}}let d=new Yt({color:16728865});W(i,o,0,3.04,-2.79,1.35,.27,.25);for(let p of[-.45,-.15,.15,.45])Xt(i,d,lt(p,3.04,-2.69),lt(p,3.04,-2.61),.093,14);Ee(i),Ee(r);let f=document.createElement("canvas");f.width=768,f.height=128;let g=f.getContext("2d");g.fillStyle="#102338",g.fillRect(0,0,768,128),g.fillStyle="#ffcd43",g.font="italic 900 78px Arial",g.textAlign="center",g.fillText("COASTLINE GP",384,94);let x=new Ue(f);x.colorSpace=we;let m=Bt(i,new fe(3.42,.57),new Yt({map:x}),1.79,2.8,0);return m.rotation.y=-Math.PI/2,(p,v)=>{let _=p.pit;i.visible=!v&&!!_&&(_.phase==="in"||_.phase==="service"||_.exit>0||_.phase==="booked"&&_.target-p.d<250);let y=_?.phase==="service"?_.remaining:0,M=O_(y);d.color.set(_?.phase==="service"&&y<.63?4325267:16728865);for(let{gun:S,reel:w,cord:E,side:b,z:T}of u){let A=b*(1.56+.19*Math.sin(M*3.14)-M*.218);S.position.set(A,2.67-2.04*M,T),S.scale.x=b,S.rotation.x=M*Math.sin(y*37)*.16,w.position.x=A,w.rotation.z=M*12,E.position.set(A,(3.1+S.position.y)/2,T),E.scale.y=3.1-S.position.y}r.visible=_?.phase==="service",r.scale.y=r.visible?.23+.77*Am(_.remaining):1}}function O_(n){let t=Math.min(1,Math.max(0,(5-n)*1.05),Math.max(0,(n-.29)*1.28));return t*t*(3-2*t)*(1-.37*Math.max(0,1-Math.abs(n-2.65)/1.28))}var Am=n=>Math.min(1,(5-n)*1.6,n*1.65);function Em(n,t){var i;let e=t.pit?.phase==="service"?t.pit.remaining:0;e&&(n.root.position.y+=Am(e)*.25);for(let r of n.wheels){let s=(i=r.userData).mount??(i.mount=r.position.x),o=Math.max(0,1-Math.abs(e-2.65)/1.4);r.position.x=s+Math.sign(s)*.62*Math.sin(o*1.57),r.visible=!(e>2.41&&e<2.86)}}function Cm(n,t){let i=new He(new Float32Array(17280),3).setUsage(ri),r=new ee;r.setAttribute("position",i);let s=new Yt({color:1249562,transparent:!0,opacity:.49,depthWrite:!1,side:jt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),o=new xe(r,s);o.frustumCulled=!1,o.renderOrder=2,n.add(o);let a,c,l;function h(){a=c=0,l=[],r.setDrawRange(0,0)}h();function u(d,f,g){let x=a;d.forEach((m,p)=>{if(m.done||m.v<7||!m.gear.sliding&&!(m.brake&&m.slip>.1)&&m.slip<.42){l[p]=null;return}let v=f[p].wheels.find(E=>E.position.z>0).position,_=-m.gear.yaw-m.dx*.019,y=m.x+Math.sin(_)*v.z,M=m.d-v.z*Math.cos(_),S=[-1,1].map(E=>{let b=E*Math.abs(v.x),T=y+b*Math.cos(_),A=M+b*Math.sin(_);return[t(A,T-.119,.029),t(A,T+.119,.029)]}),w=l[p];if(w&&m.d-w.d<21)for(let E=0;E<2;E++){let[b,T]=w.strip[E],[A,R]=S[E],C=a*6;for(let B of[b,T,A,T,R,A])i.setXYZ(C++,B.x,B.y,B.z);a=(a+1)%960,c=Math.min(960,c+1)}l[p]={d:m.d,strip:S}}),x!==a&&(i.needsUpdate=!0,r.setDrawRange(0,c*6)),s.opacity=g==="Rain"?.21:.48}return{update:u,reset:h}}function Rm(n,t,e,i){let r=new Ye,s=new gn(1,1);r.layers.set(2);let o=new Qt,a=new O,c=new O,l=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:s.texture},mirrorGain:{value:0}},h=new St,u=0,d=0,f=0,g=new O,x=new De;return{dispose(){s.dispose()},render(m,p,v,_,y,M,S,w=!1,E){let b=v.front?.rain??+(v.weather==="Rain");if(!((b>.02||M)&&!y&&v.quality!=="Economy"&&S>.81)){l.mirrorGain.value=0;return}if(!w&&!_&&v.quality!=="High"&&l.mirrorGain.value>0&&g.distanceToSquared(m.position)<2.25&&x.angleTo(m.quaternion)<.042&&Math.abs(f-m.fov)<.85&&d===m.aspect&&++u%2)return;g.copy(m.position),x.copy(m.quaternion),f=m.fov,d=m.aspect;let A=v.quality==="High"?768:384;s.setSize(A,Math.min(592,Math.round(A/m.aspect)));let R=i(p.d),C=i(p.d+1).sub(R);a.crossVectors(i(p.d,1).sub(R),C).normalize(),m.updateMatrixWorld(),r.position.copy(m.position).sub(R).reflect(a).add(R),m.getWorldDirection(c).reflect(a),r.up.set(0,1,0).applyQuaternion(m.quaternion).reflect(a),r.lookAt(c.add(r.position)),r.projectionMatrix.copy(m.projectionMatrix),r.projectionMatrixInverse.copy(m.projectionMatrixInverse),r.updateMatrixWorld(),o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let B=n.getRenderTarget(),I=n.getClearAlpha();n.getClearColor(h);let L=n.shadowMap,F=L?.needsUpdate;try{L&&(L.needsUpdate=!1),n.setRenderTarget(s),n.setClearColor(0,0),E?.(r),n.render(t,r)}finally{n.setRenderTarget(B),n.setClearColor(h,I),L&&(L.needsUpdate=F)}l.mirrorGain.value=Math.max(M?.27:0,.73*b)}}}function Pm(n,t){Object.assign(n.uniforms,t.userData.mirror),n.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);`),n.fragmentShader=`uniform float mirrorGain;uniform sampler2D mirrorFrame;varying vec4 mirrorCoord;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
    if(mirrorGain>0. && mirrorCoord.w>.1){
     vec2 q=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     q+=((grain.rg-.075)*vec2(.012,.052)+(mineral.xy-.5)*vec2(.009,.035))*(1.-filmDepth*.81);
     vec2 bounds=smoothstep(vec2(.0),vec2(.026),min(q,1.-q));
     float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
     float decay=1.-smoothstep(51.,135.,mirrorCoord.w);
     vec2 spread=vec2(.0009,.0058)*(1.-filmDepth*.87);
     // Depressions pool water. Fine cracks and runoff break up reflected headlamps.
     spread.y*=1.+.92*fissure+.46*(1.-basin);
     q.y+=wet*filmDepth*.0014*(grain.r*4.-.32+sin(19.*x+13.*d+breeze*3.));
     vec4 echo=.5*texture2D(mirrorFrame,q)+.25*(texture2D(mirrorFrame,q+spread)+texture2D(mirrorFrame,q-spread));
     float weight=mirrorGain*decay*(.42+.74*grazing*grazing)*bounds.x*bounds.y*clamp(.37+3.*(grain.r-.061)+1.4*cloudy+.61*filmDepth,.18,1.);
     weight=clamp(weight*(.79+.24*basin+.21*filmDepth-.2*fissure),0.,.94);
     outgoingLight=outgoingLight*(1.-echo.a*weight)+echo.rgb*weight;
    }
    #include <opaque_fragment>`)}function Im(n){let t={clock:{value:0},wetness:{value:0},a:{value:1},blade:{value:0},pivot:{value:0},radius:{value:1}},e=new rn({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`}),i=Bt(n,new fe(2,2),e,0,0,-1.02);return i.renderOrder=95,(r,s,o,a,c)=>{let l=s.front?.rain??+(s.weather==="Rain");i.visible=r.car!==3&&l>.015,i.scale.set(a*1.02,1.02,1),t.a.value=a,t.wetness.value=l,t.clock.value=o,t.blade.value=c.visible?1:0,t.pivot.value=c.position.x,t.radius.value=c.scale.x*1.086}}function Dm(n){let t=document.createElement("canvas");t.width=1440,t.height=450;let e=t.getContext("2d");e.scale(1.5,1.5);let i=new Ue(t);i.colorSpace=we,i.minFilter=Ie,i.generateMipmaps=!1;let r=Bt(n,new fe(.78,.244),new Yt({map:i,fog:!1}),0,-.517,-.853),s=["#ff6847","#62ccff","#f6c643","#f8af7c","#ffb849","#4fffff","#ff7840","#b0fa7a","#5af8e1","#ff86ad","#ffdb47","#cbb8ff"];function o(l,h,u,d,f="#f5f9ff"){e.font="bold "+d+"px Arial",e.fillStyle=f,e.fillText(u,l,h)}function a(l,h,u,d,f){e.save(),e.translate(l,150);let g=p=>(.76+1.48*p)*Math.PI;function x(p,v,_,y=0,M=1){e.strokeStyle=_,e.lineWidth=v,e.beginPath(),e.arc(0,0,p,g(y),g(M)),e.stroke()}x(127,4,"#5a6974"),x(118,9,"#273746"),x(118,9,f,0,Math.min(1,h)),x(125,7,"#ff4930",.84,1);let m=u===10?50:40;for(let p=0;p<=m;p++){let v=g(p/m),_=Math.cos(v),y=Math.sin(v);e.lineWidth=p%5?2:5,e.strokeStyle=p>m*.84?"#ff6657":"#dcf5ff",e.beginPath(),e.moveTo(110*_,110*y),e.lineTo((p%5?103:95)*_,(p%5?103:95)*y),e.stroke(),p%5||o(77*_,77*y+8,Math.round(u*p/m*10)/10,21)}o(0,95,d,21,"#93adbe"),e.rotate(g(Math.min(1,h))),e.fillStyle="#ff4b27",e.beginPath(),e.moveTo(-19,-6),e.lineTo(111,0),e.lineTo(-19,6),e.fill(),e.fillStyle="#9aaab3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.restore()}let c;return(l,h,u,d,f)=>{r.scale.setScalar(h);let g=Math.round(l.v*3.6),x=s[l.car],m=[g,Math.floor(l.tyres.temperature),Math.floor(l.tyres.rotor),Math.round(l.gear.damage*100),Math.round(l.tyres.plane*10),Math.round(l.throttle*10),l.pit?.tyre,l.car,d,Math.round(u/50),l.brake,l.gear.sliding,l.boost>0].join("-");if(m===c)return;c=m;let p=e.createLinearGradient(0,0,0,300);p.addColorStop(0,"#233344"),p.addColorStop(.55,"#08121e"),p.addColorStop(1,"#03060b"),e.fillStyle=p,e.fillRect(0,0,960,300),e.textAlign="center";let v=[2,5,8,11].includes(l.car),_=[1,4,7,10].includes(l.car);if(v){for(let[M,S,w,E]of[[153,u,f,"ENGINE RPM"],[807,Math.floor(l.tyres.temperature)+"\xB0",l.tyres.temperature/125,"TYRE TEMP"]]){o(M,79,E,30,x),o(M,166,S,64);for(let b=0;b<16;b++)e.fillStyle=b<w*16?b>13?"#ff6040":x:"#223f52",e.fillRect(M-111+b*14,200,10,32)}o(801,271,"BRAKES "+Math.round(l.tyres.rotor)+"\xB0",23),o(153,271,"BODY "+Math.round(100-100*l.gear.damage)+"%",23)}else a(158,u/1e4,10,"RPM \xD7 1000",x),_?(o(802,65,"TYRES",27,x),o(802,132,Math.floor(l.tyres.temperature)+"\xB0C",53),o(802,191,"BRAKES",27,x),o(802,252,Math.floor(l.tyres.rotor)+"\xB0C",53)):a(802,g/240,240,"KM/H",x);for(let M of[307,647]){let S=M===307?Number(l.brake):l.throttle;e.fillStyle="#192f46",e.fillRect(M,98,10,106),e.fillStyle=M===307?"#f85342":x,e.fillRect(M,204-106*S,10,106*S)}let y=l.tyres.plane>.15?"AQUAPLANING":l.tyres.rotor>500?"BRAKE TEMP":l.gear.damage>.58?"BODY DAMAGE":"";o(480,48,y||tn[l.car].name.toUpperCase(),30,y?"#ff9b54":x),l.pit&&o(568,274,l.pit.tyre.toUpperCase(),19,x);for(let M=0;M<24;M++)e.fillStyle=M>f*24?"#2e4053":M>19?"#ff4932":M>15?"#ffc400":x,e.fillRect(312+M*14,63,11,12);o(438,191,g,127),o(591,183,d,86,x),o(435,229,"KM/H",26),o(589,224,"GEAR",23),o(l.pit?427:480,275,l.gear.sliding?"DRIFT":l.brake?"BRAKE":l.boost?"BOOST":u+" RPM",26,l.brake?"#ff7c44":x),i.needsUpdate=!0}}function Lm(n){let t=new Ye(27,4,.16,360),e=new gn(352,88),i=new Jt;n.add(i),i.position.set(.16,.77,-.977);let r=new Yt({color:658451,fog:!1});W(i,r,0,.15,-.021,.06,.21,.065),W(i,r,0,0,0,.68,.195,.051,.022);let s=new fe(.626,.156),o=s.attributes.uv;for(let c=0;c<o.count;c++)o.setX(c,1-o.getX(c));let a=new Yt({map:e.texture,fog:!1});return Bt(i,s,a,0,0,.029),{render(c,l,h,u,d,f){if(i.visible=d,!d)return;t.position.copy(u(h.d-1.6,h.x,1.48)),t.lookAt(u(h.d-15,h.x*.94,1.03));let g=c.getRenderTarget();n.visible=!1;let x=c.shadowMap.needsUpdate;try{c.shadowMap.needsUpdate=!1,c.setRenderTarget(e),f(t),c.render(l,t)}finally{c.setRenderTarget(g),c.shadowMap.needsUpdate=x,n.visible=!0}},dispose(){e.dispose()}}}function Um(n,t,e){let i=new Jt,r=new Jt,s=new Jt;n.add(i),i.add(r,s);let o=A=>new Yt({color:A,fog:!1}),a=new Ne({color:1581872,roughness:.67,fog:!1}),c=o(3423824),l=new Ne({color:9740461,metalness:.73,roughness:.28,fog:!1}),h=o(16767298),u=o(263954),d=o(16777215),f=[-1,1].map(A=>{let R=new Jt;return i.add(R),W(R,a,0,0,0,.133,2.6,.12,.035),W(R,c,-A*.069,0,0,.012,2.6,.04),R.rotation.z=A*.25,R}),g=W(i,a,0,.97,-1,8,.16,.08,.035);W(s,a,0,-.88,-1.03,9,.56,.26,.097),W(s,c,0,-.647,-.924,9,.029,.03),W(s,d,0,-.712,-.9,9,.018,.04),W(s,u,0,-.614,-.992,.93,.32,.19,.09),W(s,c,0,-.609,-.924,.806,.266,.097,.044);for(let A of[-1,1]){W(s,u,.83*A,-.74,-.898,.49,.135,.06,.029);for(let R=0;R<4;R++)W(s,c,.83*A,-.697-.026*R,-.864,.446,.012,.011);W(s,l,.856*A,-.735,-.858,.046,.055,.012)}for(let A of[-1,1]){for(let R=0;R<31;R++)W(s,l,A*(.49+R*.026),-.677,-.888,.016,.003,.004);W(s,l,A*.321,-.77,-.825,.103,.237,.032,.015).rotation.z=A*.29,W(s,u,A*.321,-.748,-.8,.046,.008,.003),A>0&&W(s,u,A*.321,-.748,-.8,.008,.046,.003)}W(s,u,0,-.539,-.921,.871,.322,.105,.046),W(s,l,0,-.541,-.872,.809,.273,.015,.007);let x=new Ne({color:1645603,roughness:.74});for(let A of[-1,1]){for(let R=0;R<22;R++)W(s,h,A*(.49+.031*R),-.675,-.915,.018,.0024,.003);for(let R=0;R<5;R++){let C=A*(.56+R*.051);W(s,x,C,-.838,-.841,.043,.044,.018,.005),W(s,R===0?h:l,C,-.835,-.83,.019,.004,.003)}W(s,l,A*.337,-.683,-.784,.063,.167,.027,.012).rotation.z=-A*.21,W(s,d,A*.337,-.676,-.768,.031,.006,.006),A>0&&W(s,d,.337,-.676,-.768,.006,.031,.006)}let m=[];for(let A of[-1,1]){let R=new Jt;i.add(R),m.push(R),R.position.set(A*.652,-.715,-.829),Bt(R,new Ze(.076,.076,.018,32),u).rotation.x=Math.PI/2,Bt(R,new Fe(.078,.007,6,32),l,0,0,.011);for(let C=0;C<11;C++){let B=6.283*C/11;W(R,c,.041*Math.cos(B),.041*Math.sin(B),.012,.068,.008,.01).rotation.z=B+.43}Bt(R,new Fe(.016,.005,5,20),h,0,0,.02),Ee(R)}let p=Sl(i,t,e);a.side=x.side=jt,Op(s,r,{leather:a,grain:x,steel:l,stitch:h,black:u,edge:c}),Hs(a,"leather"),Hs(x,"carbon"),Ee(s);let v=new Jt;i.add(v);let _=[1647403,5762989,16761143,16728392].map(A=>new Yt({color:A,toneMapped:!1,fog:!1})),y=Array.from({length:12},(A,R)=>W(v,_[0],(R-5.5)*.044,-.373,-.863,.036,.011,.01)),M=(A,R,C,B)=>Bt(r,new Fe(R,C,12,72),A,0,0,B);M(u,.344,.051,0),M(c,.343,.041,.012),M(a,.342,.039,.018),M(l,.307,.004,.026),W(r,h,0,.341,.017,.026,.088,.092,.009);for(let A of[-1,1]){W(r,c,A*.18,.019,0,.306,.109,.044,.018).rotation.z=A*.11,W(r,l,A*.186,.057,.024,.29,.013,.01).rotation.z=A*.11;for(let R=0;R<3;R++)W(r,R?u:d,A*(.151+R*.044),.011,.028,.031,.034,.012,.005)}W(r,u,0,0,.029,.27,.19,.053,.042),W(r,a,0,0,.063,.237,.155,.032,.036);for(let A of[-1,1])W(r,h,A*.023,0,.081,.022,.078,.007).rotation.z=-.38;for(let A of[-1,1]){let R=W(r,a,A*.293,.122,.017,.088,.156,.083,.039);R.rotation.z=A*.41;for(let C=-2;C<=2;C++){let B=W(r,c,A*(.295-C*.008),.126+C*.019,.059,.045,.004,.003);B.rotation.z=A*.41}}for(let A=0;A<100;A++){let R=Math.PI*A/50;for(let C of[-1,1])W(r,h,.321*Math.cos(R),.321*Math.sin(R),.052,.017,.0024,.004).rotation.z=R+1.57+C*.6}Ee(r);let S=Im(i),w=Dm(i),E=Lm(i),b=new Jt;return i.add(b),W(b,u,.294,0,0,.59,.018,.016),W(b,u,.767,.024,0,.63,.027,.017,.004).rotation.z=.116,W(b,c,.764,.029,.011,.56,.006,.008).rotation.z=.116,Ee(b),Object.assign((A,R,C,B,I,L)=>{if(i.visible=R,!R)return;let F=Math.tan(n.fov*Math.PI/360),P=n.aspect;i.scale.set(F,F,1);let k=Math.min(1,P*1.67),V=[1,4,7,10].includes(A.car),Y=[0,3,6,9].includes(A.car);m.forEach(Q=>Q.visible=Y||V),x.color.set(V?2831928:Y?4797480:790811),r.scale.setScalar(k*(V?1.045:1)),r.position.set(0,-.559-.381*k,-.738),r.scale.y*=[2,5,8,11].includes(A.car)?.85:1,r.rotation.x=-.17,b.visible=C.weather==="Rain"&&C.motion&&A.car!==3,b.position.set(-Math.min(.39,P*.52),-.614,-1.01),b.rotation.z=.061+.88*(1-Math.cos(B*5.3)),b.scale.setScalar(Math.min(1,P*1.37)),S(A,C,B,P,b),h.color.set([15189146,7585791,16173927,16755312,16742473,5832687,13471350,13690286,9893628,16746157,16766276,13217791][A.car]),a.color.set(A.car===3?[7487527,2497819,9131833][A.kit?.[6]||0]:[3352609,1648963,1710882,7487527,3288363,1316897,4466475,2108456,1385523,4794170,3026999,2367036][A.car]),r.rotation.z=-A.turn*1.17+A.gear.yaw*1.52,d.color.set(hi[A.color]),g.visible=A.car!==3,f.forEach((Q,G)=>{Q.visible=P>1&&A.car!==3,Q.position.set((G?1:-1)*(P-.019),0,-1)});let{rpm:tt,gear:nt,rev:ft}=i0(A);p.draw(A,P,I,L),v.scale.x=k,y.forEach((Q,G)=>Q.material=_[ft>.52+.039*G?G<6?1:G<10?2:3:0]),w(A,Math.min(1,P*1.98),tt,nt,ft)},{mirror:E,nav:p})}function Fm(n,t,e,i,r,s,o){let a=n.aspect,c=t.car===4,l=e.camera==="Cinematic",h=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let v=e.camera==="Cockpit",_=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04,1.17,1.54,1.03][t.car],y=t.x-(v?.27:0);n.fov=cn(64/a,62,83)+h*4,n.position.copy(i(t.d+(v?.22:t.car===1?.91:1.11),y,_+(v?.04:.08))),n.lookAt(i(t.d+10,y*.89+t.dx*.065+t.gear.yaw*5.2,_-.93)),s.valid=!1;return}let u=cn((1.2-a)*2.6,0,2.2)+(c?.65:0);if(n.fov=cn(Math.max(l?41:45,63/a)+h*(l?9:6.5),41,84),!l){n.position.copy(i(t.d-7.15-u,t.x*.94,2.38+u*.38)),n.lookAt(i(t.d+8,t.x*.8,.34)),s.valid=!1;return}let d=s.valid?1-Math.exp(-o*6.5):1,f=e.motion?Math.tanh(29*r(t.d+Math.min(36,8+t.v*.46))):0,g=e.motion?.69*Math.sin(t.d*.009+.54)-.46*f:.66,x=e.motion?cn(-t.accel/16,0,1):0;s.dive=(s.dive||0)+(x-(s.dive||0))*d;let m=e.motion?t.gear.shock:0,p=cn(t.x*.85+g*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);s.x+=(p-s.x)*d,s.roll+=((e.motion?cn(r(t.d+3)*h*2.3-t.turn*.029,-.072,.072):0)-s.roll)*d,s.valid=!0,n.position.copy(i(t.d-6.68-u+.29*s.dive,s.x,(c?2.08:1.49)+u*.49+Math.abs(g)*.52+.27*s.dive+.16*Math.abs(f)+.056*m*Math.sin(25*m))),n.lookAt(i(t.d+1.7,t.x+(t.x-s.x)*.27+.32*f,.77+(c?.28:0))),n.rotateZ(s.roll)}function Nm(n){let t=new Yn,e=new $i(-1,1,1,-1,0,1),i={frame:{value:null},force:{value:0}},r=Bt(t,new fe(2,2),new rn({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     if(dot(v,v)<=.0729){gl_FragColor=vec4(texture2D(frame,p).rgb,1.);return;}
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),s=new Ft;return{draw(o,a,c,l,h,u){if(!u.motion||u.quality==="Economy"||h.v<=31)return;let d=n.getPixelRatio(),f=Math.floor(c*d),g=Math.floor(l*d),x=i.frame.value;(!x||x.image.width!==f||x.image.height!==g)&&(x?.dispose(),x=i.frame.value=new Po(f,g),x.minFilter=x.magFilter=Ie),i.force.value=(h.v-31)*52e-5,n.copyFramebufferToTexture(x,s.set(Math.floor(o*d),Math.floor(a*d))),n.render(t,e)},dispose(){i.frame.value?.dispose(),r.geometry.dispose(),r.material.dispose()}}}function Bm(n,t,e,i){let r=n.x-t.x,s=n.z-t.z,o=Math.max(.001,Math.hypot(r,s)),a=o;for(let{centre:h,radius:u}of e){let d=h.x-t.x,f=h.z-t.z,g=(d*r+f*s)/o;if(g<0||g>o+u+3)continue;let x=Math.abs(d*s-f*r)/o,m=1-Te.smoothstep(x,u+2,u+24),p=Math.max(11,g-u-3);a=Math.min(a,o+(p-o)*m)}let c=a/o;n.x=t.x+r*c,n.z=t.z+s*c;let l=1-Te.smoothstep(a,14,55);return n.y+=l*5.4,Math.min(i?76:61,(i?35:22)/Math.pow(c,.64))}function km(n,t,e,i){let r=document.createElement("canvas");r.width=256,r.height=4096;let s=r.getContext("2d");s.fillStyle="white",s.fillRect(0,0,r.width,r.height);let o=2301+n,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;s.fillStyle="#161616";for(let[l,h,u,d]of t){let f=e(l),g=e(l,1).sub(f),x=e(l+1).sub(f).normalize(),m=i.clone().multiplyScalar(-u/i.y),p=h+m.dot(g),v=l+m.dot(x);if(!(Math.abs(p)>7+d))for(let _=0;_<32;_++){let y=a()*6.283,M=d*Math.sqrt(a()),S=p+Math.cos(y)*M,w=v+Math.sin(y)*M;if(!(Math.abs(S)>8))for(let E=0;E<65;E++){let b=S+(a()+a()-1)*1.65,A=1-(w+(a()+a()-1)*1.75+qt)%qt/qt;s.globalAlpha=.18+a()*.42,s.beginPath(),s.ellipse((b/14+.5)*r.width,A*r.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),s.fill()}}}let c=new Ue(r);return c.wrapT=en,c}function Om(n,t,e,i,r,s){e.forEach((o,a)=>{let c=n[a];if(!c||!t[a].root.visible||s){o.set(100,0,0,0);return}let l=r(c.d),h=r(c.d,1).sub(l),u=r(c.d+1).sub(l).normalize(),d=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98,1.16,1.5,1.01][c.car]+(c.suspension?.heave??0);o.set(c.x,c.d,-i.dot(h)*d/i.y,-i.dot(u)*d/i.y)})}function zm(n,t,e){n.uniforms.rutStrip={value:t.userData.ruts},n.uniforms.rutRate={value:vm(qt)},n.uniforms.corridor={value:t.userData.corridor},n.uniforms.aggregateMap={value:t.userData.aggregate},n.uniforms.footprints={value:t.userData.shadows},n.uniforms.canopy={value:t.userData.canopy},n.uniforms.breeze=t.userData.clock,n.fragmentShader=`
    uniform vec4 footprints[4];
    uniform sampler2D canopy, aggregateMap, corridor;
    uniform float breeze,rutRate;
    uniform sampler2D rutStrip;
    float softBody(vec2 p,vec2 size,float feather){
      vec2 q=abs(p)-size+.29;
      return 1.-smoothstep(.25-feather,.32+feather,length(max(q,vec2(0.))));
    }
    `+n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float polish=clamp(rubber+.09+striping+joint*.74+.29*paint,0.,1.);
      float roughStone=roughnessFactor+.08-.26*polish+(grain.r-.075)*.72+(mineral.b-.66)*.34;
      roughnessFactor=clamp(mix(roughStone,.1,filmDepth),.098,.96);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${bm}
    `).replace("#include <opaque_fragment>",`
      vec3 passage=texture2D(corridor,vec2((d+.5)/${qt.toFixed(1)},.5)).rgb;
      float shoulder=exp(-.32*pow(abs(abs(x)-4.61),2.));
      outgoingLight*=1.-.57*passage.r;
      outgoingLight+=vec3(.081,.119,.168)*passage.g*(.33+shoulder)*(.69+filmDepth);
      vec3 edgeTint=mix(vec3(.31,.61,1.),vec3(1.,.53,.21),smoothstep(-2.,2.,x));
      outgoingLight+=passage.b*edgeTint*(.017+.111*smoothstep(2.,6.5,abs(x)))*(1.2-.92*solarRGB.r+.7*filmDepth);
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
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${qt.toFixed(1)})-12.);
        if(car.x>90.)continue;
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),(1.-localShade.y)*wash*max(.36*soft,${e===3?".34":".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${qt.toFixed(1)})).r;
      float noon=smoothstep(.22,.52,solarDir.y);
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),mix(1.,leaf,noon));
      outgoingLight*=mix(vec3(1.),foliage,wash*${e===3?".23":".92"})*shade;
      #include <opaque_fragment>`)}function Al(n,t,e=!1){let i=new Ne({color:n,side:jt,metalness:e?.73:.04,roughness:e?.33:.69});return i.onBeforeCompile=r=>{r.uniforms.grit={value:t},r.vertexShader=`varying vec3 worldPos;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},i}function z_(n,t=!1){let e=[],i=[];function r(c,l,h,u,d){for(let f of[c,l,h])e.push(...f),i.push(u.r*d,u.g*d,u.b*d)}function s(c,l,h,u,d,f){r(c,l,h,d,f),r(h,u,c,d,f)}function o(c,l,h,u=0){return[l*Math.cos(c)-u*Math.sin(c),h,l*Math.sin(c)+u*Math.cos(c)]}if(t){let c=(h,u)=>{let d=h/46,f=.022-.011*d+.002*Math.cos(h*Math.PI),g=o(u*Math.PI/5,f,.847*d);return g[0]+=.06*d*d,g},l=new St(8609863);for(let h=0;h<46;h++)for(let u=0;u<10;u++)s(c(h,u),c(h,u+1),c(h+1,u+1),c(h+1,u),l,.81+.23*Math.cos(h*2.4));for(let h=0;h<19;h++){let u=h*2.39996,d=h/18,f=new St(4351774).lerp(new St(10795861),d);h<4&&f.lerp(new St(10910271),.8-.15*h);let g=(x,m=0,p=0)=>{let v=(.27+.085*Math.sin(d*3)+.038*Math.cos(2*u))*x,_=.835+.028*d+(.255+.13*d)*x-(.49-.31*d)*x*x,y=o(u,v,_-p,m+.031*x*x*Math.sin(4*u));return y[0]+=.06,y};for(let x=0;x<20;x++){let m=x/20,p=m+.05;s(g(m,-.004),g(m,.004),g(p,.004),g(p,-.004),f,.74);let v=.063*Math.sin(.13+m*2.91)**.62;for(let _ of[-1,1]){let y=v*(1+.18*Math.cos(x*2.4+_))*(Math.sin(h*31+x*14+_*3)>.968?.54:1),M=g(p+.095,_*y,.74*y),S=g(m+.058,_*y*.52,.21*y),w=.75+.29*m+.12*Math.cos(x*2.87+_);r(g(m),S,M,f,w*.86),r(g(m),M,g(p+.013),f,w)}}}}else{let c=new St([8168747,9675325,11378263,6655587][n]);for(let l=0;l<13;l++){let h=l*2.39996,u=l/13,d=(f,g=0,x=0)=>o(h,f*(.75-.44*u),(.8+.45*u)*f-(.59-.4*u)*f*f+x,g);for(let f=0;f<6;f++){let g=f/6,x=(f+1)/6,m=(n===2?.09:.023)*Math.sin(.26+2.66*g);if(s(d(g),d(g,m,-m*Math.min(.39,g*3)),d(x,m*.61,-m*.33),d(x),c,.37+g*.67),s(d(g),d(g,-m,-m*Math.min(.39,g*3)),d(x,-m*.61,-m*.33),d(x),c,.52+g*.8),!(n===2||f===0))for(let p of[-1,1]){let v=(.155+.061*Math.sin(h))*Math.sin(2.9*g),_=d(x,p*v,.074),y=d(g);r(y,d(g+.027,p*v*.5,.052),_,c,.41+.69*g),r(y,_,d(g+.143,p*v*.54,.036),c,.36+.59*g)}}}}let a=new ee;return a.setAttribute("position",new zt(e,3)),a.setAttribute("color",new zt(i,3)),a.computeVertexNormals(),a}function El(n,t,e,i,r=!1){if(!t.length)return;let s=new ye({vertexColors:!0,side:jt}),o=new Le(z_(e,r),s,t.length);o.name=r?"Coastal palms":"Understorey",o.receiveShadow=!0,o.castShadow=r,$n(s,i,r?.012:.13),t.forEach(([a,c,l,h],u)=>{let d=new Qt().makeRotationY(l);d.scale(new O(c,c,c)),d.setPosition(a),o.setMatrixAt(u,d),o.setColorAt(u,h)}),n.add(o)}function Cl(n,t){let e=t.userData.skyLight;e&&(n.uniforms.leafSun=e.solarDir,n.uniforms.leafColour=e.solarRGB,n.uniforms.leafDusk=t.userData.lamps,n.vertexShader=`uniform vec3 leafSun,leafColour;uniform float leafDusk; varying vec3 leafLight;
`+n.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 centre=instanceMatrix[3].xyz;
 vec3 toward=normalize(cameraPosition-centre);
 vec3 lateral=normalize(vec3(toward.z,0.,-toward.x)+vec3(.00001));
 vec3 nCrown=normalize(toward*.38+lateral*position.x*1.65+vec3(0.,position.y+.3,0.));
 float grain=fract(sin(dot(centre.xz,vec2(8.7,6.8)))*177.49);
 nCrown=normalize(nCrown+vec3(.21,-.08,.23)*(grain-.5));
 float transmission=pow(max(0.,-dot(leafSun,toward)),3.)*smoothstep(-.1,.48,position.y);
 vec3 baseLight=mix(vec3(.69,.74,.79),vec3(.145,.22,.37),leafDusk);
 leafLight=baseLight*mix(vec3(.90,.95,.83),vec3(1.07,1.035,.99),grain)+leafColour*(.55*max(0.,dot(nCrown,leafSun))+vec3(.79,.47,.13)*transmission);
 `),n.fragmentShader=`varying vec3 leafLight;
`+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=leafLight;
#include <opaque_fragment>`))}var Dh=new Map;function Vm(n){if(!Dh.has(n)){let i=new Uint8Array(1048576),r=10497+n*881,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=n===1,a=n===2;for(let c=0;c<(o?1100:475);c++){let l=512*s(),h=512*s(),u=s()*Math.PI,d=Math.cos(u),f=Math.sin(u),g=(o?30:22)*(.56+.65*s()),x=g*(o?.081:a?.229:.37),m=s(),p=.34+.56*s(),v=s()*.42-.21,_=Math.ceil(g+x);for(let y=-_;y<=_;y++)for(let M=-_;M<=_;M++){let S=Math.floor(l)+M,w=Math.floor(h)+y,E=((S-l)*d+(w-h)*f)/g,b=(-(S-l)*f+(w-h)*d)/x+v*E*E,T=17*E-5*Math.abs(b)-.72*b*b,A=(1-E*E)*(o?1:1-.067*Math.abs(Math.sin(T)));if(Math.abs(b)>A)continue;let R=((S&511)+(w&511)*512)*4,C=+(Math.abs(b)<.061*(1-.4*E)||!o&&Math.abs(Math.sin(T))<.13);i[R]=Math.min(255,219*p+24*b+39*C+10*Math.abs(b)+9*v*E),i[R+1]=m*255,i[R+2]=255*Math.min(1,.19+.71*A+.1*C),i[R+3]=255}}Dh.set(n,i)}let e=new Tn(Dh.get(n),512,512);return e.wrapS=e.wrapT=en,e.magFilter=Ie,e.generateMipmaps=!0,e.minFilter=An,e.needsUpdate=!0,e}var Gm=`
  vec2 turnLeaf=treeSeed*2.-1.;
  turnLeaf*=inversesqrt(max(.025,dot(turnLeaf,turnLeaf)));
  vec2 bladeUV=mat2(turnLeaf.x,-turnLeaf.y,turnLeaf.y,turnLeaf.x)*ellipse*(2.28+treeSeed.y)+treeSeed;
  vec4 blade=texture2D(leafVeins,bladeUV);
  float outline=length(ellipse);
  float centre=1.-smoothstep(.07,.49,outline);
  float cuts=smoothstep(.32,.51,outline);
  float season=blade.g-.43;
  diffuseColor.a*=smoothstep(.045,.79,blade.a+.72*centre+.19*(1.-cuts));
  diffuseColor.a*=1.-smoothstep(.45,.55,outline+.069*(.44-blade.b));
  diffuseColor.rgb*=mix(vec3(.78,.89,.89),vec3(1.18,1.06,.85),treeSeed.x);
  diffuseColor.rgb*=vec3(.93+.32*season,1.,.88-.24*season);
  diffuseColor.rgb*=(.6+.72*crown)*(1.-.3*centre)*(1.-.18*canopyRain);
  diffuseColor.rgb*=.78+.49*blade.r;
  diffuseColor.rgb+=vec3(.084,.061,.017)*crown*(1.-evening)*blade.b*smoothstep(.24,.6,diffuseColor.g);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.90,.99),evening);
`;function V_(n,t=!1){let e=[],i=[],r=(u,d,f,g,x)=>{for(let m of[u,d,f])e.push(...m),i.push(g.r*x,g.g*x,g.b*x)},s=new St(n===1?4733219:6307884),o=new St([8627263,6389328,12758628,6788967][n]),a=n===1,c=(u,d=0,f=0)=>[d+.035*Math.sin(6*u),f+.24*u-(a?.38:.12)*u*u,u],l=a?13:8;for(let u=0;u<l;u++){let d=u/l,f=(u+1)/l,g=.012*(1-.55*d);r(c(d,-g),c(d,g),c(f,-g),s,1),r(c(f,g),c(d,g),c(f,-g),s,.7);for(let x of[-1,1]){let m=d+(x===1?.041:0),p=(a?.039:n===2?.031:.082)*(1-.33*d),v=(a?.41:.29)*(.86+.14*Math.cos(u*3.6+x))*(1-.48*d),_=Math.sin(u*3.19+x)*.091+.041,y=c(m+.094,x*v*.55,_+.025),M=c(m+.19,x*v,_-(a?.077:.021)),S=c(m);for(let w of[-1,1]){let E=c(m+.09+w*p,x*v*.55-w*p*.52,_-.022+.035*w*Math.cos(u)),b=(.62+.42*d)*(1+.17*w),T=c(m+.15+w*p*.67,x*v*.82-w*p*.37,_-.018+.022*Math.sin(3*u+w));r(S,E,y,o,b),a?r(y,E,M,o,b*1.24):(r(y,E,T,o,b*1.14),r(y,T,M,o,b*(1.15+.13*Math.sin(7*m))))}}}if(t){let u=new St(n===2?16755266:16766654);for(let d=0;d<5;d++){let f=c(.63+d*.071,.11*Math.cos(d*2.4),.085+.047*Math.sin(d*3.3));for(let g=0;g<5;g++){let x=(m,p)=>[f[0]+Math.sin(m)*.059,f[1]+p,f[2]+.06*Math.cos(m)];r(f,x(g*1.257,.034),x(g*1.257+1.19,.053),u,.86+g*.08)}}}let h=new ee;return h.setAttribute("position",new zt(e,3)),h.setAttribute("color",new zt(i,3)),h.computeVertexNormals(),h}function Hm(n,t,e){let i=[[],[]],r=e.scene==="ember";function s(a,c,l,h=!1){let u=h?6:4;for(let d=0;d<u;d++){let f=c+2.4*d,g=h&&t!==1&&Math.sin(f*2.87)>.54,x=new De().setFromEuler(new wn((h?-.42:.12)+.32*Math.sin(f*7),f,.42*Math.cos(f),"YXZ")),m=l*(.82+.18*Math.cos(f*3.1)),p=new Qt().compose(a,x,new O(m,m,m)),v=new St(r?d%2?16741693:16757562:[16318414,15073250,16771763,12904959][t]);v.multiplyScalar(.81+.29*Math.sin(c+d*1.46)),i[Number(g)].push([p,v])}}function o(a){i.forEach((c,l)=>{if(!c.length)return;let h=new ye({vertexColors:!0,side:jt});$n(h,a,.04);let u=new Le(V_(t,!!l),h,c.length);u.name=l?"Wild blooms":"Leaf sprays",u.receiveShadow=!0,c.forEach(([d,f],g)=>{u.setMatrixAt(g,d),u.setColorAt(g,f)}),n.add(u)})}return{fan:s,build:o}}function Wm(n,t,e,i,r,s){var B;let o=Hm(n,i,s),a=[],c=[],l=[],h=[],u=lt(0,1,0),d=kn(i),f=17475+i,g=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296,x=(I,L)=>I+g()*(L-I);function m(I,L,F,P,k){I.push([new Qt().compose(L,P,F),k])}let p=I=>new De().setFromAxisAngle(u,I);function v(I,L,F){let P=L.clone().sub(I);m(c,I.clone().lerp(L,.5),lt(F,P.length()+.04,F),new De().setFromUnitVectors(u,P.normalize()),new St(5849397).multiplyScalar(x(.69,1.35)))}function _(I,L,F,P,k){let V=Math.sin(I.x*5.27+I.z*2.65);for(let Y of[P,P+1.49+.19*V]){let tt=p(Y);tt.multiply(new De().setFromAxisAngle(lt(1,0,0),.27*Math.cos(Y*7.1)+.135*V)),tt.multiply(new De().setFromAxisAngle(lt(0,0,1),.16*V)),m(l,I,lt(L*(1+.15*V),F*(1-.09*V),Math.min(2,L*.61)),tt,k)}}function y(I,L,F,P){let k=e(I,L,F),V=e(I,0,F).sub(k).normalize(),Y=lt(V.z,0,-V.x).multiplyScalar(.081*P*Math.sin(I*.753)),tt=(ft,Q=0)=>k.clone().addScaledVector(Y,ft*ft).addScaledVector(V,Q).addScaledVector(u,ft*P),nt=new St([13886127,13885899,16766110,10060904][i]).multiplyScalar(x(.58,1.08));if(s.scene==="ember"&&nt.lerp(new St(I%3?15303719:12863254),.84),i===1){v(k,tt(.91),.02*P);for(let ft=0;ft<9;ft++){let Q=I+ft*2.4,G=.24+.064*ft,Z=tt(G-.045).addScaledVector(lt(Math.sin(Q),0,Math.cos(Q)),Math.min(Math.abs(L)-7.47,P*(.22-.015*ft)));v(tt(G),Z,P*(.007-ft*44e-5)),Math.abs(L)<15&&ft%2===0&&Z.y>k.y+4.9&&a.push([Z,Q,1.08-.043*ft]),ft%2===0&&Math.abs(L)<14&&Math.abs(L)>9&&Z.y>k.y+6.2&&o.fan(Z,Q,Math.min(1.42,.112*P)),_(Z,P*(.25-ft*.013),P*.174,Q,nt.clone().multiplyScalar(.8+.042*ft))}_(tt(.5),P*.57,P,g()*3,nt)}else{let ft=tt(.26,.48);v(k,ft,.037*P);for(let Q=0;Q<5;Q++){let G=Q*2.4+I,Z=lt(Math.cos(G),0,Math.sin(G)),vt=tt(x(.42,.54),.74).addScaledVector(Z,P*.145),wt=tt(x(.54,.73),.93).addScaledVector(Z,P*.255);v(ft,vt,P*.022),v(vt,wt,P*.013);let Ct=wt.clone().addScaledVector(lt(-Z.z,.53,Z.x),P*.123);v(vt,Ct,P*.007),wt.y>k.y+5&&(o.fan(wt,G,.117*P),a.push([Ct,G,.106*P],[wt,G+1.2,.124*P])),_(Ct,P*.274,P*.192,G+1.23,nt.clone().multiplyScalar(1.21)),_(wt,P*x(.47,.65),P*x(.42,.62),G,nt.clone().multiplyScalar(x(.79,1.1)))}}r.push([I,L,P*.7,P*.46])}function M(I,L,F){let P=p(g()*6.28);P.multiply(new De().setFromAxisAngle(lt(0,0,1),x(-.52,.52))),m(h,I,lt(L,F,L*x(.64,1.14)),P,new St(i===2?16763813:15064528).multiplyScalar(x(.56,1.14)))}for(let I=0;I<qt;I+=4){if(xn(s,I))continue;let L=jn(I,i,s);if(!(L<.37)&&(i===1?(I%24===0&&Di(I,i)>.42&&y(I,10.9,-.46,x(9,14)),I%12===0&&Di(I,i)>.28&&y(I,22,L+x(-2,0),x(14,21)),I%84===8&&y(I,-8.05,-.68,x(8,13))):(i===0&&I%44===8||i===2&&I%40===0||i===3&&I%40===8)&&y(I,d*x(9.85,10.7),-.25,i===2?x(6,9):x(9.8,13.8)),i!==3&&g()>.26)){let F=x(.35,1.32);M(e(I,d*(9.69+.6*g()),-.27),F,F*x(.6,1.21)),Di(I,i)>.4&&(M(e(I+1,d*14,L-.2),x(1.62,3.12),x(.91,3.3)),M(e(I+2,d*11.68,-.36),x(.62,1.26),x(.72,1.79)))}}if(i===0&&s?.biome==null)for(let I of[...Jr,442,878]){let L=e(I,34);for(let F=0;F<48;F++){let P=2.4*F,k=x(7,15.8);M(lt(L.x+k*Math.cos(P),-3.85,L.z+k*.84*Math.sin(P)),x(2.7,4.4),x(2.1,4.4)+(16-k)*.47)}}function S(I,L,F){let P=new Le(L,F,I.length);I.forEach(([k,V],Y)=>{P.setMatrixAt(Y,k),P.setColorAt(Y,V)}),F.isMeshBasicMaterial||L.type==="CylinderGeometry"?P.name=F.isMeshBasicMaterial?"Grove crowns":"Grove limbs":P.name="Rock outcrops",P.name==="Grove crowns"&&P.layers.enable(2),P.castShadow=!0,P.receiveShadow=!0,n.add(P)}for(let I=6;I<qt;I+=8){if(xn(s,I,4)||jn(I,i,s)<.5||Di(I,i)<.15)continue;let L=I+x(-1.4,1.4),F=e(L,d*x(8.5,9.6),.05),P=new St([9025384,9743478,12887666,8558704][i]);s?.scene==="ember"&&P.set(15505724);for(let V=0;V<3;V++){let Y=F.clone().add(lt(x(-.49,.49),x(.1,.74),x(-.62,.62)));_(Y,x(1.35,2.41),x(1.23,2.62),x(0,3.14),P.clone().multiplyScalar(x(.64,1.23)))}let k=e(L,d*9.18,.64+.29*Math.sin(L));o.fan(k,L,.89,!0),a.push([k,L,.64]),I%32===6&&i!==3&&Di(I,i)>.4&&y(L,d*x(12.3,14.2),jn(L,i,s)*.57-.5,x(5.25,8.2))}S(c,Sp(),wp(n));let w=new fe(1,1,4,4),E=w.attributes.position;for(let I=0;I<E.count;I++){let L=E.getX(I),F=E.getY(I);E.setZ(I,.11-.48*(L*L+.67*F*F)+.036*Math.sin(31*L+8*F))}w.computeVertexNormals();let b=w.attributes.uv,T=[.48,.11,.52,.48][i];for(let I=0;I<b.count;I++)b.setY(I,T+(1-T)*b.getY(I));let A=new Yt({map:t[["plane","fir","juniper","plane"][i]],side:jt,alphaTest:.46,alphaToCoverage:!0});A.userData.leafVeins=Vm(i),A.onBeforeCompile=I=>{var L;I.uniforms.leafVeins={value:A.userData.leafVeins},Cl(I,n),I.uniforms.canopyRain=n.userData.skyLight?.wet??{value:0},I.vertexShader=`varying vec2 treeSeed;
`+I.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      treeSeed=fract(sin(instanceMatrix[3].xz*vec2(31.61,7.39))*365.32);
      transformed.z+=(.14*treeSeed.x-.07)*position.x+(.15*treeSeed.y-.075)*position.y;
    `),I.uniforms.evening=(L=n.userData).lamps??(L.lamps={value:0}),I.fragmentShader=`varying vec2 treeSeed;uniform sampler2D leafVeins;uniform float canopyRain,evening;
`+I.fragmentShader.replace("#include <alphatest_fragment>",`
      if(diffuseColor.a<.035)discard;
      float feather=smoothstep(.0,.19,(vMapUv.y-${T.toFixed(3)})/(1.-${T.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${T.toFixed(3)}))/(1.-${T.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${i===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      float crown=smoothstep(.08,.95,(vMapUv.y-${T.toFixed(3)})/(1.-${T.toFixed(3)}));
      ${Gm}
      #include <alphatest_fragment>`)};let R=(B=n.userData).gust??(B.gust={value:0}),C=[];for(let I=3;I<qt;I+=5)if(!(xn(s,I,3)||jn(I,i,s)<.38)&&!(Math.cos(I*.29)<-.56))for(let L=0;L<3;L++){let F=I+L*.91,P=x(.62,1.37),k=new St(s?.scene==="ember"?15773535:14281663).multiplyScalar(x(.64,1.23));C.push([e(F,d*x(8.45,9.08),-.035),P,F*.37,k])}if(o.build(R),Tp(n,i,s,R,a),El(n,C,i,R),$n(A,R,.022),S(l,w,A),fm(n,e,i,s,R),dm(n,e,i,s,R),h.length){let I=new Br(1,1),L=I.attributes.position;for(let F=0;F<L.count;F++){let P=L.getX(F),k=L.getY(F),V=L.getZ(F),Y=1+.16*Math.sin(5*P+2*k)*Math.cos(V*8);L.setXYZ(F,P*Y,Math.min(.69,k*Y),V*Y)}I.computeVertexNormals(),S(h,I,new ye({map:t.granite||t.sandstone}))}}async function Xm(n,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][n];t?.biome!=null&&e.splice(0,n===0?2:1,t.expanse?"expanse":"horizons"),e.push("track","stone","ground");let i=new Oo;return Object.fromEntries(await Promise.all(e.map(async r=>{let s=await i.loadAsync(ns(r));return s.colorSpace=we,[r,s]})))}function qm(n,t,e){let i=document.createElement("canvas");i.width=4096,i.height=2048;let r=i.getContext("2d"),s=r.createLinearGradient(0,0,0,2048);for(let[f,g]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])s.addColorStop(f,g);r.fillStyle=e===3?"#100f39":s,r.fillRect(0,0,4096,2048);function o(f,g,x,m,p){let v=document.createElement("canvas");v.width=2144,v.height=m;let _=v.getContext("2d");e===3&&(_.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(_.filter="saturate(.81)"),_.drawImage(f,0,0,2144,m),_.filter="none",_.globalCompositeOperation="destination-in";let y=_.createLinearGradient(0,0,0,m);for(let[M,S]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])y.addColorStop(M,S);if(_.fillStyle=y,_.fillRect(0,0,2144,m),p){let M=_.createLinearGradient(0,0,2144,0);for(let[S,w]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])M.addColorStop(S,w);_.fillStyle=M,_.fillRect(0,0,2144,m)}for(let M of[-4096,0,4096])r.drawImage(v,g+M,1024-m*x)}if(t.horizons||t.expanse){let f=(t.expanse??t.horizons).image,g=document.createElement("canvas"),x=[[2,308],[316,307],[630,306],[943,308]][e];g.width=f.width,g.height=x[1];let m=g.getContext("2d");m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]);let p=t.expanse?[.832,.85,.847,.66][e]:[.847,.89,.88,.812][e],v=[389,408,423,428][e];o(g,-48,p,v,!1),m.translate(g.width,0),m.scale(-1,1),m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]),o(g,2e3,p,v,!0)}else if(e){let f=[null,t.alps,t.mesa,t.night][e].image,g=[0,.7,.706,.64][e],x=document.createElement("canvas");x.width=f.width,x.height=f.height;let m=x.getContext("2d");m.translate(f.width,0),m.scale(-1,1),m.drawImage(f,0,0);let p=[0,424,452,472][e];for(let v of[-390,1658,3706])r.save(),r.translate(v,0),r.scale(.5,1),o(f,-48,g,p,!1),o(x,2e3,g,p,!0),r.restore();e===3&&(r.fillStyle="rgba(3,12,29,.29)",r.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new Ue(i);a.wrapS=en,a.colorSpace=we;let c=Bt(n,new xi(610,88,44),new Yt({side:yn,map:a,depthWrite:!1,fog:!1}));c.renderOrder=100;let l=document.createElement("canvas");l.width=1024,l.height=512;let h=l.getContext("2d");h.drawImage(i,0,0,1024,512);let u=h.createLinearGradient(0,260,0,512);u.addColorStop(0,"#393a41"),u.addColorStop(.21,"#202329"),u.addColorStop(1,"#14161c"),h.fillStyle=u,h.fillRect(0,260,1024,252),h.fillStyle="#fff8da",h.fillRect(0,259,1024,2);let d=new Ue(l);return d.colorSpace=we,d.mapping=Us,n.environment=d,n.environmentIntensity=e===3?.98:1.52,c}function Ym(n,t,e,i){n.wrapS=n.wrapT=en,n.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let r=new Ne({map:n,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:jt}),s=Array.from({length:4},()=>new ge);return r.userData.shadows=s.map(()=>new ge),r.userData.beams=s,r.userData.tints=s.map(()=>new St),r.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",r.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,Xs(o,i),o.uniforms.harbour={value:i},o.uniforms.beams={value:s},o.uniforms.tints={value:r.userData.tints},o.fragmentShader=`uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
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
        if(car.z==0.)continue;
        float ahead=mod(vMapUv.y-car.y+${qt.toFixed(1)}+30.,${qt.toFixed(1)})-30.;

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
  float roadPeriod=${Xl(qt).toFixed(6)};
  ${Mm}
  paint*=1.-.78*closeUp*smoothstep(.55,.74,chips.a)*smoothstep(.07,.14,repair);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.85,.82)*(.52+3.*grain.r),paint*clamp(.49+2.8*cloudy+striping,0.,1.));
  `),Pm(o,r),zm(o,r,e)},r}function G_(){let n=new fe(1760,1760,136,136),t=n.attributes.position,e=880/118,i=r=>{let s=Math.round(Math.abs(r)*68/880),o=Math.max(0,s-56);return Math.sign(r)*e*(s+50*o*o/144)};for(let r=0;r<t.count;r++)t.setXY(r,i(t.getX(r)),i(t.getY(r)));return n}function Zm(n,t,e,i){let r=new Yt({color:1146780,fog:!1}),s={value:0,uniforms:fp()};r.onBeforeCompile=a=>{Xs(a,e),Object.assign(a.uniforms,s.uniforms),a.uniforms.waveTime=s,a.uniforms.shoalMap={value:i},a.uniforms.horizonMap={value:e},a.vertexShader=`uniform float waveTime; varying vec3 coast; varying vec2 swellSlope;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coast=(modelMatrix*vec4(position,1.)).xyz;
        // Deep-water dispersion, with wavelength and group direction in metres.
        vec2 kA=vec2(.142,.085),kB=vec2(-.07,.198),kC=vec2(.218,-.12);
        float phaseA=dot(coast.xz,kA)-waveTime*1.275;
        float phaseB=dot(coast.xz,kB)-waveTime*1.435;
        float phaseC=dot(coast.xz,kC)-waveTime*1.562;
        float dy=.127*sin(phaseA)+.085*sin(phaseB)+.062*sin(phaseC);
        swellSlope=.127*kA*cos(phaseA)+.085*kB*cos(phaseB)+.062*kC*cos(phaseC);
        transformed.z+=dy;coast.y+=dy;`),a.fragmentShader=`varying vec2 swellSlope;uniform mat4 lakeVP;uniform sampler2D lakeMap;uniform float lakeWeight;varying vec3 coast;uniform float waveTime;uniform sampler2D horizonMap,shoalMap;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   ${gp}
   ${pp}
   float merge=smoothstep(47.,185.,dist);
   diffuseColor.rgb=skyGrade(mix(lit,texture2D(horizonMap,uvSky+ripples*.31*(1.-merge)).rgb,merge));
   // Shadow at the contact line and scattered glints below the piers.
   float piling=clamp(beach.y*1.37,0.,1.);
   float penumbra=(1.-smoothstep(.12,.81,1.-piling))*(.42+.16*roll);
   diffuseColor.rgb*=1.-.52*shoreOcclusion*(1.-merge)-.29*penumbra;
   diffuseColor.rgb+=vec3(.09,.15,.18)*piling*lace*(1.-wet);
   `)};let o=Bt(n,G_(),r,155,Ri,0);return o.rotation.x=-Math.PI/2,o.userData.landscape=!0,o.renderOrder=15,s}function $m(n,t,e,i,r){var u;let s=[],o=(u=n.userData).gust??(u.gust={value:0}),a=new Map,c=[];function l(d,f,g,x,m=16777215){a.has(d)||a.set(d,[]),a.get(d).push([f,g,g*x,m])}let h=kn(i);for(let d=0;d<qt;d+=4){let f=Math.sin(d*71.31),g=Math.cos(d*4.34),x=jn(d,i,r);if(xn(r,d)||x<.42)continue;let m=Di(d,i),p=(v,_=0)=>e(d,h*v,_);if(i===0){if(d%24===0){let v=10.6+f*2;c.push([d,h*9.85,v*.81,3.8,"palm"]),s.push([p(9.85,-.25),v,d*.87,new St(15333340).multiplyScalar(.95+.14*g)])}g>-.63&&l(f>0?"flowers":"bush",p(9.2+.67*g,-.25),1.67+.74*f,1.91),d%8===0&&l("bush",p(14,x-.58),2.57+f,1.93)}else i===1?(g>.15&&m>.72&&l("fir",p(10.3+.92*f,-.29),10+5*f,.58),d%8===0&&m>.64&&l("fir",p(14.4,x-.84),12+g*6,.64,g>.44?16757051:14544363),f>-.21&&m>.34&&l("fir",p(20,x-.3),14+6*f,.61)):i===2?(d%36===0&&m>.3&&l("juniper",p(10.86,-.13),7+f*2,1.24),g>-.83&&l("yucca",p(9.31+.71*g,-.15),1.7+.52*f,1.61),d%12===4&&l("yucca",p(14,x-.18),2+f,1.5)):d%40===28&&l("plane",p(10,.01),10.4+f*2,1.05,d%40===8?8621718:13343069)}if(i===0&&r?.biome==null)for(let d of Jr){let f=e(d,34,-7);for(let g=0;g<38;g++){let x=.52+.31*Math.cos(g*7.91),m=-7+(f.y+16.6)*Math.sqrt(1-x*x);l("bush",lt(f.x+17*x*Math.cos(g*2.4),m-.85,f.z+15*x*Math.sin(g*2.4)),2.5+.7*Math.sin(g),2)}}if(i===1){let d=Array.from({length:qt/3|0},(f,g)=>e(g*3));for(let f=0;f<qt;f+=4)for(let g of[0,1]){let x=Math.sin(f*33.256+g*1.82),m=e(f+g*2,26.5+4*g+1.6*x);if(d.some(v=>(m.x-v.x)**2+(m.z-v.z)**2<121))continue;m.y=g?-5.1:Math.max(-4.9,m.y-4.8);let p=(g?11:17)+4.8*x+3.2*Math.cos(f*.191);l("fir",m,p,.59,x>.77?11969113:g?7902597:10072233)}}for(let[d,f]of a){let g=t[d],x=new Yt({map:g,alphaTest:.42,side:jt,alphaToCoverage:!0}),m=new Le(new fe(1,1,3,3),x,f.length),p=new qe;f.forEach(([v,_,y,M],S)=>{p.position.copy(v),p.position.y+=_/2,p.scale.set(S%2?-y:y,_,1),p.rotation.y=S*.57,p.updateMatrix(),m.setMatrixAt(S,p.matrix);let w=.77+.21*(.5+.5*Math.sin(S*47.1));m.setColorAt(S,new St(M).multiplyScalar(w))}),m.name="Coast plants",m.layers.enable(2),m.material.onBeforeCompile=v=>{Cl(v,n),v.uniforms.plantTime=o,v.vertexShader=`uniform float plantTime;
`+v.vertexShader,v.vertexShader=v.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    float sway=sin(dot(origin.xz,vec2(.17,.23))+plantTime*1.45);
    float top=position.y+.5;
    float bend=(sway*.021+sin(origin.x*6.5)*.067)*top*top;
    vec3 world=origin+across*((position.x+bend)*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},m.castShadow=!0,m.frustumCulled=!1,n.add(m)}return El(n,s,i,o,!0),Wm(n,t,e,i,c,r),c}function jm(n,t,e){var a;let i=e(16644583),r=e(598851),s=e(16738099),o=e(6648701);for(let[c,l,h]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let u=t(c,l);u.y=-4.5,((a=n.userData).anchorage??(a.anchorage=[])).push({centre:u.clone(),radius:5.2*h});let d=(g,x,m)=>u.clone().add(lt(g,x,m).multiplyScalar(h)),f=new xi(1,16,6);f.scale(4.9*h,.86*h,1.4*h),Bt(n,f,i,u.x,u.y,u.z),Xt(n,o,u,d(0,13,0),.068),Xt(n,r,d(-3.8,.67,0),d(3.8,.67,0),.13),W(n,i,...d(-1,1.03,0).toArray(),h*2.85,.55*h,1.5*h);for(let g of[-1,1]){let x=new ee().setFromPoints([d(g*.2,1.6,0),d(g*4.2,1.35,.6),d(g*.2,g>0?10:12.7,0)]);x.computeVertexNormals(),Bt(n,x,g===1?s:i)}}}function Jm(n,t,e,i,r){let s=t(2305853),o=t(10786944),a=t(16381413);for(let c=0;c<32;c++){let l=c*Math.PI/16,h=Math.cos(l),u=Math.sin(l),d=lt(e+h*2.78,i+17.6,r+u*2.78);if(Xt(n,s,d,d.clone().add(lt(0,1.02,0)),.042,4),c%4===0){let g=lt(e+h*1.98,i+17.57,r+u*1.98);Xt(n,s,g,g.clone().add(lt(0,2.78,0)),.102,6)}let f=new Lo(1.1+Math.sin(c*49)*.5,1);f.scale(1.53,1.49,1.2),f.rotateZ(c*51.6),Bt(n,f,t([8091500,4672588,7761249,5987929][c%4]),e+h*14.15,-3+.87*Math.sin(c*71),r+u*11.79)}for(let c of[18.15,18.61])Bt(n,new Fe(2.78,.043,4,32),s,e,i+c,r).rotation.x=Math.PI/2;for(let c of[0,3.4,6.8,10.2,13.6,16.98]){let l=3.66-c*.103;if(Xt(n,c===0?o:a,lt(e,i+c,r),lt(e,i+c+.102,r),l,28),!(c>15))for(let h of[0,1,2,3]){let u=h*Math.PI/2+.6,d=W(n,s,e+Math.sin(u)*(l-.2),i+c+1.55,r+Math.cos(u)*(l-.2),.76,1.29,.227);d.rotation.y=u}}Xt(n,a,lt(e,i+22,r),lt(e,i+24.2,r),.071,6)}var Kr,ta;function Km(n,t){Qs(n,t);let e=new mr(pn[n].points.map(u=>lt(...u)),!0);e.arcLengthDivisions=e.points.length*512;let i=qt/e.getLength(),r=u=>e.getPointAt((u%qt+qt)%qt/qt).multiplyScalar(i);Kr=Array.from({length:qt*2},(u,d)=>{let f=d*.5,g=r(f+.3).sub(r(f-.3)).normalize(),x=lt(-g.z,0,g.x).normalize();return{pos:r(f),t:g,right:x,up:x.clone().cross(g),q:new De().setFromRotationMatrix(new Qt().makeBasis(x,x.clone().cross(g),g.clone().negate()))}});let s=Kr.map(u=>u.pos.x),o=Kr.map(u=>u.pos.z),a=Math.min(...s),c=Math.max(...s),l=Math.min(...o),h=Math.max(...o);ta={x:(a+c)/2,z:(l+h)/2,scale:Math.min(250/(c-a),174/(h-l))}}Km(0,2);function Rl(n){return[150+(n.x-ta.x)*ta.scale,110+(n.z-ta.z)*ta.scale]}function un(n){return Kr[(Math.floor(n*2)%Kr.length+Kr.length)%Kr.length]}function pe(n,t=0,e=0){let i=un(n);return i.pos.clone().lerp(un(n+.5).pos,n*2-Math.floor(n*2)).addScaledVector(i.right,t).addScaledVector(i.up,e)}function Qm(n){return un(n).t.y}function Pn(n){let t=un(n-4).t,e=un(n+4).t;return(t.x*e.z-t.z*e.x)/8}function H_(n,t,e,i,r,s,o){var R;let a=new Jt;n.add(a);let c=new Map,l=C=>(c.has(C)||c.set(C,new ye({color:C,side:jt})),c.get(C)),h=l(16776433),u=l(15743528),d=l(1254977),f=l(16760345),g=[Al(14735304,t.track),Al(13316129,t.track)],x=Al(12567237,t.track,!0),m=new Yt({color:i===3?16764554:16729636,side:jt}),p=Ym(t.track,e,i,r);t.ruts=p.userData.ruts=xm(i),t.aggregate=p.userData.aggregate=_m(i);let v=[],_=[],y=new Map;function M(C,B,I,L,F,P=0,k=P){y.has(C)||y.set(C,[]);let V=y.get(C),Y=pe(B,L,P),tt=pe(B,F,k),nt=pe(I,L,P),ft=pe(I,F,k);for(let Q of[Y,tt,nt,tt,ft,nt])V.push(Q.x,Q.y,Q.z)}for(let C=0;C<qt;C+=2){M(p,C,C+2,-7,7),v.push(-7,C,7,C,-7,C+2,7,C,7,C+2,-7,C+2);let B=F=>3.5*Math.tanh(23*(Pn(F-12)+Pn(F)+Pn(F+12))),I=B(C),L=B(C+2);_.push(I,I,L,I,L,L);for(let F of[-1,1]){let P=C+2,k=F===kn(i);if(F*(Pn(C-8)+Pn(C)+Pn(C+8))>.012){let V=g[C%4?1:0];M(V,C,P,F*6.22,F*6.78,.012,.103),M(V,C,P,F*6.78,F*7,.103,.018)}if(C%4===0&&Math.abs(Pn(C))>.011&&M(h,C,C+.46,F*5.72,F*6.01,.012),M(l(4539459),C,P,F*7,F*7.36,0,-.02),C%24===0){M(d,C,C+1,F*7.04,F*7.32,.006);for(let V=0;V<10;V++)M(x,C+V*.1,C+V*.1+.029,F*7.045,F*7.31,.012)}if((!k||Ii(C,i,o)<.93)&&(M(l(10788233),C,P,F*8.12,F*8.12,-.06,-.85),M(l(6578006),C,P,F*8.12,F*7.7,-.85,-1.3),M(l(9012343),C,P,F*7.7,F*7.7,-1.3,-1.82),C%20===0)){let V=pe(C,F*6.3,-1.28);Xt(a,l(8617844),lt(V.x,-5,V.z),V,1.08,8,1.43),W(a,l(9012343),...V.toArray(),3.28,1.42,2.9)}if(!k&&(i===3||i===2)&&(M(l(9539206),C,P,F*7.31,F*7.52,0,.62),M(l(10722964),C,P,F*7.52,F*7.52,.62,.79),M(x,C,P,F*7.52,F*7.9,.79,.8)),i!==3||k){for(let[V,Y,tt,nt]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])M(x,C,P,F*V,F*tt,Y,nt);C%4===0&&W(a,l(5395286),...pe(C,F*7.62,.34).toArray(),.16,.91,.16)}C%8===0&&M(m,C,C+.21,F*7.38,F*7.38,.605,.68)}}for(let C=-10;C<10;C++)for(let B=0;B<3;B++)M((C+B)%2?h:d,3+B*.6,3+(B+1)*.6,C*.6,(C+1)*.6,.033);for(let[C,B]of sr){M(f,C-5,C+1,B-1.8,B+1.8,.05);for(let I=0;I<3;I++)for(let L of[-1,1]){let F=pe(C-4+I*1.64,B+L*1.51,.091),P=pe(C-3+I*1.64,B,.091);Xt(a,h,F,P,.159,5)}}for(let[C,B]of y){let I=new ee;if(I.setAttribute("position",new zt(B,3)),I.computeVertexNormals(),C===p){let L=I.attributes.normal;for(let P=0;P<L.count;P++){let k=un(v[2*P+1]).up;L.setXYZ(P,k.x,k.y,k.z)}I.setAttribute("apex",new zt(_,1)),I.setAttribute("uv",new zt(v,2));let F=Bt(n,I,C);F.receiveShadow=!0,F.userData.landscape=!0}else Bt(a,I,C)}t.shoals=mp(pe,qt,kn(i),C=>Ii(C,i,o));let S=Zm(n,i,r,t.shoals);t.corridor=p.userData.corridor=Sm(o,C=>Ii(C,i,o)),p.userData.clock=S,hm(n,t,pe,i,o),Qd(n,pe,o,i,C=>!xn(o,C,3)&&Ii(C,i,o)>.95),Pp(n,t,i,o,pe);let w=$m(n,t,pe,i,o);r.userData.along=t.roadside=Fp(i,t,w,qt,Tl[i],o),t.canopy=p.userData.canopy=km(i,w,pe,s),Ep(n,a,pe,Pn,o,i,l),um(n,a,i,pe,l,t,o),o.scene==="bay"&&jm(a,pe,l);for(let C of o.scene==="bay"?Jr:[]){let B=pe(C,34,-7),I=new xi(1,36,16);I.scale(17,B.y+16.6,15);let L=Bt(n,I,new ye({map:t.granite}),B.x,-7,B.z);L.receiveShadow=!0,((R=a.userData).anchorage??(R.anchorage=[])).push({centre:B.clone(),radius:17});let F=I.attributes.uv;for(let Y=0;Y<F.count;Y++)F.setXY(Y,F.getX(Y)*6,F.getY(Y)*3);let P=B.y+8.6,k=B.x,V=B.z;Jm(a,l,k,P,V);for(let Y=0;Y<5;Y++)Xt(a,h,lt(k,P+Y*3.4,V),lt(k,P+(Y+1)*3.4,V),3.6-Y*.35,20,3.25-Y*.35);for(let[Y,tt,nt,ft,Q]of[[17,2.96,d,.67,2.96],[17.65,1.97,f,2.54,1.97],[20.2,2.8,u,2.29,0]])Xt(a,nt,lt(k,P+Y,V),lt(k,P+Y+ft,V),tt,20,Q)}for(let C=0;C<qt;C+=20){let B=Pn(C);if(Math.abs(B)<.008)continue;let I=Math.sign(B),L=pe(C,-I*8.24,1.42),F=new Jt;F.position.copy(L),F.quaternion.copy(un(C).q),W(F,i===2?f:h,0,0,0,1.53,1.03,.11);for(let P of[-.32,.32])for(let k of[-1,1])W(F,d,P,k*.201,.072,.65,.23,.032).rotation.z=-I*k*.76;W(F,d,0,-.94,0,.15,1,.16),F.updateMatrix();for(let P of[...F.children])P.applyMatrix4(F.matrix),a.add(P)}Up(a,n,qt,pe,Pn,l);let E=document.createElement("canvas");E.width=1024,E.height=128;let b=E.getContext("2d");b.fillStyle="#102140",b.fillRect(0,0,1024,128),b.fillStyle="#fff",b.textAlign="center",b.font="italic 900 94px Arial",b.fillText("COASTLINE",432,98),b.fillStyle="#ffcd34",b.fillText("GP",795,98);for(let C of[0,896])for(let B=0;B<4;B++)for(let I=0;I<4;I++)(B+I)%2&&b.fillRect(C+B*32,I*32,32,32);let T=new Ue(E);T.colorSpace=we;let A=new Jt;n.add(A),A.position.copy(pe(9)),A.quaternion.copy(un(9).q);for(let C of[-1,1])W(A,d,C*7,3.1,0,.6,6.2,.69),W(A,f,C*7,2.4,0,.72,3.8,.74);W(A,d,0,6,0,15.1,1.96,.63),Bt(A,new fe(15,1.87),new Yt({map:T}),0,6,.33),Ee(a),Jd(a,new Set(c.values()));for(let C of a.children)C.isMesh&&!C.material?.userData.roof&&(C.userData.landscape=!0);return a.traverse(C=>{C.isMesh&&!C.isInstancedMesh&&(C.castShadow=!0,C.receiveShadow=!0),C.material?.isMeshBasicMaterial&&!C.material.map&&C.layers.enable(2)}),S.pass=dp(n,t,i,o,pe,C=>Ii(C,i,o),w,S.uniforms),A.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),{machines:a.userData.machines??[],anchorage:a.userData.anchorage??[],water:S,road:p,shadows:p.userData.shadows,beams:p.userData.beams,tints:p.userData.tints}}function W_(n,t,e,i){let r=e.quaternion.clone().invert(),s=h=>h.clone().sub(e.position).applyQuaternion(r),o=s(n),a=s(t.clone().add(lt(0,.71,0))),c=new Fn(lt(-1.19,-.08,-2.57),lt(1.19,[4,7,10].includes(i)?1.96:1.53,2.57));if(c.containsPoint(o))return!0;let l=new Ur(o,a.clone().sub(o).normalize()).intersectBox(c,lt());return!!l&&l.distanceToSquared(o)<a.distanceToSquared(o)}async function Lh(n,t=0,e=2,i=null,r=eo(null)){let s=pn[t],o=s.biome??t,a=await Xm(o,s),c=i?.renderer??new yl({canvas:n,antialias:!0,alpha:!1}),l=new Yn,h=new Ye(54,1,.12,850);i?.dispose(),Km(t,e);let u=qm(l,a,o);l.fog=new Ao([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let d=new ji([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(d.position.set(o===0?-168:495,o===2?211:301,-176),d.target.position.set(180,0,-4),l.add(d,d.target,new zr(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let ot=new ji(16775662,2.75);ot.position.set(-4,8,-4),l.add(ot)}let f=Math.min(c.capabilities.maxTextureSize,innerWidth<750?2048:3072);c.shadowMap.enabled=!0,c.shadowMap.type=Go,c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,d.castShadow=!0,d.shadow.mapSize.set(f,f),Object.assign(d.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),d.shadow.camera.updateProjectionMatrix(),d.shadow.normalBias=.061,d.shadow.bias=-22e-5,d.shadow.radius=1.5;let g=d.position.clone().sub(d.target.position),{machines:x,road:m,water:p,beams:v,tints:_,shadows:y,anchorage:M}=H_(l,a,c,o,u.material.map,g,s),S=gm(l,m),w=lp(l),E=yp(l),b=_p();function T(ot){w(c.shadowMap.needsUpdate?null:ot),E(c.shadowMap.needsUpdate?null:ot,z==="Economy"?.54:z==="Balanced"?.8:wt)}let A=Rm(c,l,m,pe);for(let ot of l.children)ot.isLight&&ot.layers.enable(2);l.add(h);let R=ot=>Rl(pe(ot)),C=Um(h,s,R),B=Nm(c),I=qp(l,d,u,o,m),L=Yp(l,o),F=Cm(l,pe),P=wm(l,pe,un,s,ot=>Ii(ot,o,s)),k=Tm(l,pe(-29,4.64,.012),un(-29).q),V=g.clone(),Y=-1,tt,nt=[],ft=0,Q;function G(ot){pt.clear(),Q=ot[0],F.reset();for(let K of nt)l.remove(K.root),K.silhouette.dispose(),K.root.traverse(at=>{at.isSprite&&at.material.dispose(),at.isMesh&&(at.geometry.dispose(),at.material.map&&!at.material.transparent&&at.material.map.dispose(),at.material.dispose())});tt=ot.map(()=>({x:0,roll:0,valid:!1})),nt=ot.map(K=>{let at=lm(K.car,K.color,u.material.map,K.kit);return at.root.traverse(At=>{At.isMesh&&!At.material.transparent&&(At.layers.enable(2),At.renderOrder=-5)}),at.cabin.traverse(At=>At.layers.disable(2)),l.add(at.root),at}),S.fleetChanged(nt),p.pass.setFleet(nt)}let Z=0,vt=0,wt=1,Ct=l.getObjectByName("Understorey"),se=l.children.filter(ot=>["Wild blooms","Leaf sprays","Outer twigs","Shoulder gravel"].includes(ot.name)),Oe=l.getObjectByName("Grass"),H=l.getObjectByName("Wildflowers"),z,pt=new Map;function dt(){pt.clear(),z=r.quality;for(let At of se)At.visible=z!=="Economy"&&wt>.81;Ct&&(Ct.visible=z!=="Economy"&&wt>.81),Oe&&(Oe.visible=z!=="Economy"&&wt>.81),H&&(H.visible=z!=="Economy");let ot=z==="Economy"?1024:z==="Balanced"?Math.min(f,2048):f;d.shadow.mapSize.x!==ot&&(d.shadow.map?.dispose(),d.shadow.map=null,d.shadow.mapSize.set(ot,ot),c.shadowMap.needsUpdate=!0);let K={High:2,Auto:1.7,Economy:1,Balanced:1.35}[z],at=z==="High"?2304:z==="Economy"?1050:1800;c.setPixelRatio(Math.min(devicePixelRatio,K,at/innerWidth,at*.74/innerHeight)*(z==="Auto"?wt:z==="Balanced"?.91:z==="Economy"?.79:1)),c.setSize(innerWidth,innerHeight,!1)}dt();function gt(ot,K,at,At=0,xt=null){if(xt){if(r.motion){Z=xt.time;for(let Pt of x)Pt(Z)}vt=xt.time%.9}if(!K&&At>0&&F.update(ot,nt,r.weather),z!==r.quality&&(wt=1,b.reset(),dt()),!K&&r.motion&&At>0){Z+=At;for(let Pt of x)Pt(Z)}l.userData.gust.value=Z;let U=er(s,ot[xt?.focus??0].d),q=r.time==="Day to night"&&!r.front?Math.max(0,Math.min(1,ot[0].d/(2*qt))):r.front?.sun||0,et=Math.max(.87*U,I(r,Z,q));l.userData.lamps.value=et,P(!K&&!!ot[0].pit),k(ot[0],K);let ut=z==="Economy"?12:48,rt=Np(r,q,o),Ht=Math.round(rt*ut)/ut;Ht!==Y&&(Y=Ht,Bp(g,V,Ht),d.position.copy(d.target.position).add(g),c.shadowMap.needsUpdate=!0);let mt=u.material.map.userData.atmosphere;mt.solarDir.value.copy(g).normalize();let Dt=(1-.92*mt.wet.value)*(1-mt.veil.value)*(1-Te.smoothstep(rt,.51,.92));if(mt.solarRGB.value.copy(d.color).multiplyScalar(Dt),vt=(vt+At)%.9,K)b.reset(),wt!==1&&(wt=1,dt());else if(At>0&&!xt){let Pt=b.sample(performance.now(),wt,z==="Auto");Pt!==wt&&(wt=Pt,dt())}let Lt=innerWidth,Mt=innerHeight,Tt=at&&Lt/Mt<1.38,Wt=at&&!Tt?Lt/2:Lt,Ut=Tt?Mt/2:Mt,bt=Wt/Ut;ot.forEach((Pt,X)=>{let yt=nt[X];yt.root.position.copy(pe(Pt.d,Pt.x,.035)),yt.root.quaternion.copy(un(Pt.d).q),Em(yt,Pt),yt.root.rotateY(K?ft:-Pt.gear.yaw+(r.motion?Pt.suspension.yaw:0)-Pt.dx*.019+Pt.slip*Pn(Pt.d)*1.1),yt.locate(Pt,un(Pt.d),qt,er(s,Pt.d),ot),yt.finish(Pt,r.weather),yt.glow(Pt.brake,Pt.boost,Pt.turn,vt,et);let Et=Pt.suspension,_t=K?0:r.motion?1:.32;yt.body.rotation.z=Et.roll*_t,yt.body.rotation.x=Et.pitch*_t,yt.body.position.y=Et.heave*_t,yt.red.color.set(Pt.brake?16752242:16715809);for(let ct of yt.wheels){let ht=(ct.position.z>0?2:0)+(ct.position.x>0?1:0),Zt=(Et.hub??Et.road)[ht],ie=ht%2?1:-1,kt=Zt-Et.stroke[ht];ct.rotation.z=ie*(.017+.29*kt+.055*Pt.gear.panels[ie<0?2:3])*_t;let Gt=Math.min(1,Math.max(0,(Pt.tyres.rotor-195)/320));ct.userData.rotor.emissive.setRGB(Gt*1.25,.105*Gt*Gt,.007*Gt);let le=Pt.tyres.corners?.[ht],ze=Te.clamp(sp(kt,Pt.brake,ht<2,Pt.v)+.005*((le?.load??1)-1),.002,.024);ct.position.y=ct.userData.radius+Math.max(Et.road[ht]-.008,Zt)-ze,ct.userData.brake.position.y=ct.position.y,ct.rotation.order="YXZ",ct.rotation.y=(ct.position.z<0?-Pt.turn*.24+Pt.gear.yaw*.61:0)+ie*Ni(Pt.gear,ht)*.053,ct.rotation.x=-(rp(Pt,ie,Math.abs(ct.userData.mount??ct.position.x),ht>1)+(le?.travel??0))/ct.userData.radius,ct.userData.brake.rotation.set(0,ct.rotation.y,ct.rotation.z,"YXZ"),ct.userData.contact(ze,le?.wear??Pt.pit?.wear??0)}}),c.setScissorTest(!0);for(let Pt=0;Pt<(at?2:1);Pt++){let X=xt?.focus??Pt,yt=Pt*Wt*(Tt?0:1),Et=Tt&&X===0?Ut:0;c.setViewport(yt,Et,Wt,Ut),c.setScissor(yt,Et,Wt,Ut),h.aspect=bt,h.clearViewOffset();let _t=ot[X],ct=nt[X].root.position;if(xt?.detail>=5){let kt=nt[X].root,Gt=xt.detail===6,le=_t.car===4,ze=(Mr,rr,aa)=>lt(Mr,rr,aa).applyQuaternion(kt.quaternion).add(ct),ci=le?1.12:_t.car===5||_t.car===8?.65:.8,Vn=Math.max(1,Math.min(1.58,.75/bt)),li=Gt?ze(.13,ci,-1.54):ze(.83,ci-.19,.64),_r=Gt?lt(1.29,1.02,-1.79):lt(2.39,.56,1.52);h.position.copy(li).add(_r.applyQuaternion(kt.quaternion).multiplyScalar(Vn)),h.fov=2*Te.radToDeg(Math.atan((Gt?.32:.34)*Math.max(1,1.48/bt)/Vn)),h.lookAt(li)}else if(xt?.detail){let kt=nt[X],le=kt.wheels.find(ze=>ze.position.z<0&&ze.position.x>0).position.clone().add(lt(.1,.049,0)).applyQuaternion(kt.root.quaternion).add(ct);h.position.copy(le).add(lt(1.62,.29,-.86).applyQuaternion(kt.root.quaternion)),h.fov=2*Te.radToDeg(Math.atan(.39*Math.max(1,1.03/bt))),h.lookAt(le)}else if(xt?.waterline&&er(s,_t.d)<.15){let kt=un(_t.d);h.position.copy(pe(_t.d,-kn(o)*76)).addScaledVector(kt.t,-14),h.position.y=Math.max(Ri+3,ct.y-.88);let Gt=ct.clone().addScaledVector(kt.t,2.2);Gt.y=(ct.y+Ri)*.5-.55,h.fov=Bm(h.position,ct,M,bt<1),h.lookAt(Gt)}else if(xt?.shore&&er(s,_t.d)<.15){let kt=un(_t.d);h.position.copy(pe(_t.d-11,-kn(o)*(bt<1?31:43),5.7)),h.lookAt(ct.clone().addScaledVector(kt.t,2.3).addScaledVector(kt.up,-3.05)),h.fov=bt<1?58:40}else if(xt){if(h.fov=bt<1?68:47,xt.station!=null){h.position.copy(pe(xt.station,6.37*xt.side,1.36));let kt=h.position.distanceTo(ct);h.fov=Math.max(bt<1?35:18,Math.min(87,2*Te.radToDeg(Math.atan(3.72/(Math.max(.46,Math.min(1,bt))*kt)))))}else{let kt=xt.range*Math.max(1,Math.min(2.25,.935/bt)),Gt=Math.max(-6.71-_t.x,Math.min(6.71-_t.x,kt*Math.sin(xt.yaw))),le=kt*Math.cos(xt.yaw),ze=Math.max(0,Math.min(kt,5.6)-Math.hypot(Gt,le)),ci=Math.min(5.45,xt.y+ze+Math.max(0,.9-bt)*1.3);h.position.copy(ct).add(lt(Gt,ci,le).applyQuaternion(un(_t.d).q));let Vn=_t.d-le,li=un(Vn),_r=h.position.clone().sub(pe(Vn)),Mr=_r.dot(li.right),rr=_r.dot(li.up);h.position.addScaledVector(li.right,Te.clamp(Mr,-6.26,6.26)-Mr),h.position.addScaledVector(li.up,Math.max(0,ci-rr))}h.lookAt(ct.clone().add(lt(xt.lookX||0,.74,-(xt.lookZ||0)).applyQuaternion(un(_t.d).q)))}else if(K){let kt=(Lt<=740||Lt<Mt)&&Mt>525,Gt=kt?Math.max(1.53,1.26/bt):Math.max(1.02,2.07/bt),le=Math.min(1.32,Gt);h.fov=2*Te.radToDeg(Math.atan(Math.tan(Math.PI/10)*Gt/le)),h.position.copy(ct).add(lt(4.32,_t.car===4?1.72:1.42,-5.43).applyAxisAngle(lt(0,1,0),Math.atan2(-un(_t.d).t.x,-un(_t.d).t.z)).multiplyScalar(le*(_t.car===4?1.09:1))),h.lookAt(ct.clone().add(lt(0,_t.car===4?.94:_t.car===5?.6:.72,0))),h.setViewOffset(Wt,Ut,kt?Wt*.018:-Wt*.165,kt?Ut*(Mt<660?.242:Mt>960?.18:.199):0,Wt,Ut)}else if(_t.pit?.phase==="service"){let kt=bt>1;h.fov=kt?48:56;let Gt=r.motion?.6*(1-_t.pit.remaining/5):.3;h.position.copy(ct).add(lt(-5.8,2.4,3.95).applyAxisAngle(lt(0,1,0),Gt).multiplyScalar(kt?1.08:Math.max(1.35,.94/bt)).applyQuaternion(nt[X].root.quaternion)),h.lookAt(ct.clone().add(lt(0,kt?1.13:1.5,0))),tt[X].valid=!1}else Fm(h,_t,r,pe,Pn,tt[X],At);let ht=!xt&&!K&&_t.pit?.phase!=="service"&&r.camera==="Cockpit";if(ht&&!pt.has(Pt)){let kt=document.querySelectorAll("#views .view")[Pt],Gt=kt?.querySelector(".brake")?.getBoundingClientRect(),le=Gt?.width?2*(Gt.left-kt.getBoundingClientRect().left-10)/Ut-bt:bt*.65,ze=kt?.querySelector(".drift")?.getBoundingClientRect(),ci=kt?.getBoundingClientRect();pt.set(Pt,Gt?.width&&ze?.width?{brake:le,drift:2*(ze.left-ci.left-10)/Ut-bt,top:2*(Gt.top-ci.top-9)/Ut-1}:le)}C(_t,ht,r,Z,et,pt.get(Pt)),ot.forEach((kt,Gt)=>{let le=_t.d-kt.d;nt[Gt].root.visible=X===Gt?!ht:xt?!W_(h.position,ct,nt[Gt].root,kt.car):le<-3||le>11||Math.abs(kt.x-_t.x)>2.05});let Zt=Dt*(1-er(s,_t.d));S.update(c,nt[X].root,g,mm(z,wt,at,Lt),Zt),Om(ot,nt,y,g,pe,K),u.position.copy(h.position),p.value=Z,et&&v.forEach((kt,Gt)=>{let le=ot[Gt];!le||!nt[Gt].root.visible&&Gt!==X||K?kt.set(0,0,0,0):(kt.set(le.x,le.d,et,le.brake?1.7:.36),_[Gt].copy(nt[Gt].lightColor))}),h.updateProjectionMatrix();let ie=r.motion?Z:0;if(!et)for(let kt of v)kt.z=0;if(L(ot,nt,r,K,ie,et===1,_t),ht){let kt=bt>1.32&&!at&&r.quality==="High";kt&&(nt.forEach((Gt,le)=>Gt.root.visible=X!==le&&ot[le].d<_t.d),m.userData.mirror.mirrorGain.value=0),C.mirror.render(c,l,_t,pe,kt,T),kt&&ot.forEach((Gt,le)=>{let ze=_t.d-Gt.d;nt[le].root.visible=X!==le&&(ze<-3||ze>11||Math.abs(Gt.x-_t.x)>2.05)})}p.pass.render(c,h,z,wt,at,K||er(s,_t.d)>.9),A.render(h,_t,r,at,K,et>.72,wt,!!xt,T),T(h),c.render(l,h),!xt&&!K&&!ht&&B.draw(yt,Et,Wt,Ut,_t,r)}}return{renderer:c,get performanceReading(){return b.reading},dispose(){C.mirror.dispose(),C.nav.dispose(),A.dispose(),p.pass.dispose(),B.dispose(),G([]),S.dispose(),l.traverse(ot=>{ot.geometry?.dispose(),ot.material?.map?.dispose(),ot.material?.userData.skinTile?.dispose(),ot.material?.userData.leafVeins?.dispose(),ot.material?.dispose(),ot.isInstancedMesh&&ot.dispose()}),d.shadow.dispose(),l.environment.dispose(),Object.values(a).forEach(ot=>ot.dispose()),c.renderLists.dispose()},reset:G,clearRubber:()=>F.reset(),draw:gt,inspect(ot){if(ot>=4)return gt([Q],!0,!1,0,{detail:ot,time:Z,focus:0});Gp(c,nt[0],ot,innerWidth/innerHeight,s,R,Q)},resize:dt,turn(ot){ft=ot}}}var j=n=>document.getElementById(n),X_=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon","Berry","Solar yellow","Lavender"],t1="shire.gp.cup.1",e1,Pl;try{e1=localStorage.getItem(t1),Pl=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var je=Hu(e1);!je.times["0-2"]&&Pl>0&&Number.isFinite(Pl)&&(je.times["0-2"]=Pl);var an=je.drivers,zn=0,$e=-1,Mi=!1,Il=!0,Je=()=>Js($e),Be=()=>Je()||wi[$e],ai=null,n1=()=>ai?.road||ki[dn.weather],qs=()=>Be()?.laps||2,zh=()=>Je()?"endurance-"+(-2-$e):Ql(zn,qs(),dn.weather,$e),Dl=!1;function Vh(){if(!be)try{localStorage.setItem(t1,JSON.stringify(je)),Il=!0}catch{Il=!1}}function i1(){let{car:n,kit:t}=an[fn];j("kitName").textContent=tn[n].name,j("fittings").replaceChildren(),xa(n).forEach(([e,...i],r)=>{let s=document.createElement("label");s.textContent=e;let o=document.createElement("select");o.id="part"+r,i.forEach((a,c)=>{let l=Ks(r,c),h=l>je.completed,u=new Option(a+(h?" \xB7 Level "+l:""),String(c));u.disabled=h,o.add(u)}),o.value=String(t[r]),o.onchange=()=>{let a=Number(o.value);Ks(r,a)>je.completed||(t[r]=a,Vh(),Li=[.8,0,Math.PI,0,0,.8,n===2?.68:.22][r],Ce.turn(Li),r1())},s.append(o),j("fittings").append(s)})}function r1(){let{car:n,color:t,kit:e}=an[fn];Vt=[is(n,t,0)],Object.assign(Vt[0],{kit:e,x:0,d:-21}),Ce.reset(Vt),Ce.draw(Vt,!0,!1)}function Gh(){j("designs").hidden=be||Mi,j("historyGP").hidden=be||Mi,j("normal").hidden=Mi,j("custom").hidden=!Mi,j("modes").hidden=Mi||be,j("toolbar").hidden=be||Mi,j("record").hidden=Mi,Mi&&i1()}j("factory").onclick=()=>{let n=an[fn];Object.assign(n,t0(n.car)),Li=0,Ce.turn(Li),i1(),Fi()};j("fit").onclick=()=>{Mi=!0,Gh()};j("doneKit").onclick=()=>{Mi=!1,Gh(),Li=0,Ce.turn(0),Fi()};async function sa(n,t=-1){if(ae==="loading"||t>je.completed||be)return;j("box").close(),ae="loading",j("race").hidden=!0,j("garage").hidden=!0,j("load").hidden=!1,j("loadingName").textContent="Loading "+pn[n].name+"\u2026",ts(),ai=null;let e=Js(t)?.laps||wi[t]?.laps||2;try{n!==zn?Ce=await Lh(j("road"),n,e,Ce,dn):Qs(n,e),$e=t,zn=n,Be()&&(Me=!1),Mi=!1,fn=0,Li=0,Ce.turn(0),Gh(),ae="garage",j("load").hidden=!0,j("garage").hidden=!1,Fi()}catch(i){console.error(i),j("load").hidden=!0,ae="garage",In("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>sa(n,t)],["Reload",()=>location.reload()]])}}function s1(){let n=je.endurance;In("Endurance \xB7 "+n.reduce((e,i)=>e+i,0)+"/40",(da(n)?"<b>Endurance champion!</b> ":"")+"Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",[["Back to Cup",()=>Hh(!0)],["Garage",()=>{}]]);let t=document.createElement("div");t.className="courses events",fa.forEach((e,i)=>{let r=pn[e.track],s=document.createElement("button");s.id="stint"+i,s.innerHTML='<img alt="" src="'+ns("card-"+r.scene)+'"><div><b>'+e.title+"</b><small>"+r.name+" \xB7 "+e.laps+" laps</small><small>"+e.weather+" \u2192 "+e.front+" \u2192 "+e.weather+"</small><em>"+e.goal+"</em></div><strong>"+n[i]+" pts</strong>",s.onclick=()=>sa(e.track,e.id),t.append(s)}),j("info").append(t)}function Hh(n){In(n?"Coastline Cup":"Quick race",n?"Win parts in 32 levels or choose Endurance below for four longer races with pit stops.":"Pick a circuit for two laps. All tracks support split screen.",[...n?[["Endurance",s1]]:[],["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(n?wi:pn).forEach((e,i)=>{let r=n?e.track:i,s=pn[r],o=n&&i>je.completed,a=n&&i<je.completed,c=document.createElement("button");c.id="route"+i,c.disabled=o,c.setAttribute("aria-pressed",n?$e===i:$e<0&&zn===r);let l=je.times[Ql(r,2,me.weather,-1)],h=l?" \xB7 "+Jn(l):"";c.innerHTML='<img alt="" src="'+ns("card-"+s.scene)+'"><div><b>'+(n?i+1+". "+e.title:s.name)+"</b><small>"+(n?s.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):s.tag+" \xB7 "+(s.length*2/1e3).toFixed(1)+" km"+h)+"</small>"+(n?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",c.onclick=()=>sa(r,n?i:-1),t.append(c)}),j("info").append(t),n){t.classList.add("events");let e=t.querySelector("#route"+Math.min(je.completed,wi.length-1));e.classList.add("current"),$e<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}j("routes").onclick=()=>Hh(!1);j("cup").onclick=()=>Hh(!0);var fn=0,Me=!1,Vt=[],Ce,ae="garage",sn=0,vr,yr,ir=0,be=window.parent!==window&&new URLSearchParams(location.search).has("student"),o1="shire.gp.options.1",a1=matchMedia("(prefers-reduced-motion: reduce)").matches,c1;try{c1=localStorage.getItem(o1)}catch{}var me=eo(c1,a1),Ui=ju(),dn=Object.create(me,{weather:{get:()=>Zs?.weather||ai?.weather||(Be()?Be().weather||"Clear":me.weather)},front:{get:()=>ai},time:{get:()=>Zs?.time||ai?.time||(Be()?Be().time||"Circuit":me.time)}}),q_={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function l1(){j("roadHint").textContent=(Je()?"Endurance weather changes during the race. ":Be()?"Cup conditions are fixed. ":"")+q_[j("weather").value]}j("weather").onchange=l1;var h1=me.volume||35;function Nl(){try{localStorage.setItem(o1,JSON.stringify(me))}catch{}j("views").classList.toggle("cockpit",me.camera==="Cockpit"),j("camera").querySelector("span").textContent=me.camera,j("camera").setAttribute("aria-label","Switch camera, currently "+me.camera)}var oa=Kh(),Ys=tu();function u1(){ae==="race"&&(oa.clear(),Ys.clear(),me.camera=to[(to.indexOf(me.camera)+1)%to.length],Nl())}function f1(n){j("lens").value=n.camera;for(let t of["quality","weather","time","volume"])j(t).value=n[t];j("skill").value=n.skill,j("skill").parentElement.hidden=!!Be()||Me||be;for(let t of["weather","time"])j(t).disabled=!!Be(),Be()&&(j(t).value=dn[t]);l1(),j("motion").checked=n.motion,j("volume").oninput()}function d1(){if(!Ce||ae==="loading")return;let n=ae==="paused"?oa.result():null,t=j("tyreReadings");t.hidden=ae!=="paused",t.hidden||(j("cornerData").textContent=Vt.slice(0,Me?2:1).map(s=>tn[s.car].name+`
`+s.tyres.corners.map(({temperature:o,wear:a},c)=>["Front left","Front right","Rear left","Rear right"][c]+"   "+Math.round(o)+" \xB0C   \xB7   "+(a*100).toFixed(1)+"% wear").join(`
`)).join(`

`),t.open=!1);let e=j("reportExport");e.hidden=!n,e.onclick=n?()=>{let s={version:64,track:pn[zn].name,camera:me.camera,preset:me.quality,weather:dn.weather,time:dn.time,split:Me,viewport:[innerWidth,innerHeight],pixelRatio:devicePixelRatio,frameIntervals:n,gpu:Ys.result()},o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"})),o.download="Coastline-GP-64.json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4)}:null;let i=j("frameExport");i.hidden=!n,i.onclick=n?()=>{let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([Qh(n,pn[zn].name,me.quality,me.camera)],{type:"text/csv"})),s.download="Coastline-GP-frames.csv",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),3e4)}:null;let r=Ce.performanceReading;j("frameStats").textContent=n?`${n.frames.length} frames \xB7 ${n.fps.toFixed(1)} FPS \xB7 95th percentile ${n.p95.toFixed(1)} ms \xB7 ${n.longFrames} over 50 ms`:r&&ae==="paused"?`Last race sample \xB7 ${r.fps.toFixed(1)} FPS \xB7 ${r.ms.toFixed(1)} ms \xB7 ${Math.round(r.scale*100)}% scale`:"Applies to both drivers on this device.",f1(me),j("options").showModal()}j("camera").onclick=u1;j("settings").onclick=d1;j("volume").oninput=()=>{j("soundLevel").value=+j("volume").value?j("volume").value+"%":"Muted"};j("defaults").onclick=()=>f1(eo(null,a1));j("options").querySelector("form").onsubmit=()=>{ae==="paused"&&dn.weather!==j("weather").value&&(Dl=!0),(me.camera!==j("lens").value||me.quality!==j("quality").value||me.motion!==j("motion").checked||dn.weather!==j("weather").value||dn.time!==j("time").value)&&(oa.clear(),Ys.clear()),me.camera=j("lens").value,!Be()&&!Me&&!be&&(me.skill=j("skill").value);for(let n of["quality","weather","time"])j(n).disabled||(me[n]=j(n).value);me.motion=j("motion").checked,me.volume=+j("volume").value,me.volume&&(h1=me.volume),Nl(),ae==="garage"?Fi():Ce.draw(Vt,!1,Me)};j("options").onclose=()=>{ae==="paused"&&_1()};Nl();var Y_="https://acornandshine.com",Fh,Qr,nr,Bl=0,Wh,p1,ia=new Set,Ll=new Map,m1=["left","right","brake","gas","drift"],Nh=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space"],["KeyA","KeyD","KeyS","KeyW","KeyF"]],Jn=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")+"."+String(Math.floor(n*100)%100).padStart(2,"0");be&&an.forEach((n,t)=>{n.car=t,n.color=t,n.kit.fill(0)});function ts(){ia.clear(),Ll.clear(),document.querySelectorAll(".held").forEach(n=>n.classList.remove("held"))}function In(n,t,e){ts();let i=j("box");i.querySelector("h2").textContent=n,j("info").innerHTML=t,j("actions").replaceChildren();for(let[r,s]of e){let o=document.createElement("button");o.textContent=r,j("actions").children.length||(o.className="go"),o.onclick=()=>{i.close(),s()},j("actions").append(o)}i.open||i.showModal()}j("box").oncancel=n=>{n.preventDefault(),ae==="paused"?Yh():ae==="garage"&&j("box").close()};j("help").onclick=()=>In("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup \u2192 Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Open Inspect for the interior, front brake, bodywork and bonnet. Dust builds up during races. Rain washes away dirt and a pit service cleans the car. Choose Cinematic for a slow-motion solo finish. In replays, choose Highlights to jump between race events. Use Battle to follow close racing, Director for trackside cameras Shoreline for a wide view or Waterline for a low view of the bridge and reflections. Turn motion off to skip camera moves. After a local finish, select Replay &amp; photo to save a race or export a photo or video. Reopen saved races in My races. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Slow before deep puddles to avoid aquaplaning. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function Fi(){ir=je.times[zh()]||0,j("where").textContent=pn[zn].name.toUpperCase()+"  /  "+qs()+(qs()===1?" LAP":" LAPS")+"  /  "+dn.weather.toUpperCase(),j("cup").textContent="Cup "+je.completed+"/"+wi.length,j("cup").setAttribute("aria-pressed",!!Be()),j("routes").setAttribute("aria-pressed",!Be()),j("road").setAttribute("aria-label","3D race on "+pn[zn].name);let{car:n,color:t}=an[fn],e=tn[n];j("driver").textContent=Me?"PLAYER "+(fn+1)+"  /  CHOOSE YOUR CAR":"CAR "+(n+1)+" / "+(be?3:tn.length),j("name").textContent=e.name,j("type").textContent=e.type,j("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport","Touring","All-road","Race"][n]]].map(([i,r,s])=>'<div class="stat">'+i+'<i style="--n:'+100*Math.min(1,r)+'%"></i><span>'+s+"</span></div>").join(""),j("paint").replaceChildren(),hi.forEach((i,r)=>{if(be&&r>=6)return;let s=document.createElement("button");s.style.backgroundColor=i,s.setAttribute("aria-label",X_[r]),s.setAttribute("aria-pressed",t===r),s.onclick=()=>{an[fn].color=r,Fi(),j("paint").children[r].focus({preventScroll:!0})},j("paint").append(s)}),j("solo").setAttribute("aria-pressed",!Me),j("split").setAttribute("aria-pressed",Me),j("go").textContent=be?"Find a racer":Me&&!fn?"Choose Player 2\u2019s car":Me?"Start split-screen race":Be()?Je()?"Start endurance":"Start level "+($e+1):"Start race",j("record").textContent=Me?fn?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":ir?"Personal best  \xB7  "+Jn(ir):(ti/1e3).toFixed(1)+" km \xB7 3 computer rivals",Je()&&(j("where").textContent=pn[zn].name.toUpperCase()+" / "+qs()+" LAPS / "+Je().weather.toUpperCase()+" \u2192 "+Je().front.toUpperCase()),Be()&&(j("record").textContent=Be().goal+(ir?" \xB7 Best "+Jn(ir):"")),Vh(),Il||(j("record").textContent+=" \xB7 Session only"),r1()}function Xh(n){be?an[fn].car=n:Wu(an[fn],n),Li=0,Ce.turn(0),Fi()}j("prev").onclick=()=>{let n=be?3:tn.length;Xh((an[fn].car+n-1)%n)};j("next").onclick=()=>Xh((an[fn].car+1)%(be?3:tn.length));var Bh=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"],[9,"brisa","Berry grand tourer with loop lamps and a contrast roof"],[10,"torren","Yellow all-terrain rally car with a roof light bar"],[11,"velune","Lavender ground-effect racer with an active air brake"]];function g1(n){let[t,e,i]=Bh[n];In("Design studio",'<div class="design-tabs">'+Bh.map(([r],s)=>'<button aria-pressed="'+(s===n)+'">'+tn[r].name+"</button>").join("")+'</div><img id="concept" alt="'+i+', front and rear views" src="'+ns(e)+'">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+i+"</p>",[["Choose car",()=>Xh(t)],["Back",()=>{}]]),j("info").querySelectorAll("button").forEach((r,s)=>{r.onclick=()=>{g1(s),j("info").querySelectorAll("button")[s].focus({preventScroll:!0})}})}j("designs").onclick=()=>g1(Math.max(0,Bh.findIndex(([n])=>n===an[fn].car)));j("solo").onclick=()=>{Me=!1,fn=0,Fi()};j("split").onclick=()=>{Me=!0,$e=-1,ai=null,Qs(zn,2),fn=0,Fi()};j("go").onclick=()=>{if(be)return Q_();if(Me&&!fn){fn=1,an[1].car===an[0].car&&an[1].color===an[0].color&&(an[1].color=(an[1].color+1)%hi.length),Fi();return}kl()};function x1(){let n=Vt[0],t=n?.pit;!t||ae!=="race"||(t.phase==="booked"?t.phase="road":Yl(n,qt,ti),ra[0](n))}function Z_(n,t){let e=document.createElement("div");e.className="pitPanel",e.innerHTML='<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>',n.append(e);let i=document.createElement("div");i.className="serviceCard",i.hidden=!0,i.innerHTML="<b></b><strong></strong><i></i><span></span>",n.append(i);let[r,s,o]=e.children,a=matchMedia("(pointer:coarse)").matches?"Pit stop":"Pit \xB7 B";return r.onclick=x1,s.onclick=()=>{let c=t.pit;c.choice={Auto:"Wet",Wet:"Road",Road:"Auto"}[c.choice],ra[0](t)},()=>{let c=t.pit,l=c.phase==="booked",h=c.phase==="service",u=c.phase==="in"||c.phase==="out",d=qt*(Math.floor((t.d+165)/qt)+1)>=ti;if(r.disabled=h||u||!l&&d,s.hidden=!l,r.textContent=u?"PIT IN":h?"SERVICE":l?"Cancel":d?"Closed":a,r.setAttribute("aria-label",l?"Cancel pit stop":"Book pit stop"),r.classList.toggle("booked",l),o.textContent=l?Math.ceil(c.target-t.d)+" m":c.tyre+" \xB7 "+Math.round(100*c.wear)+"% wear",s.textContent=c.choice+" \u21BB",i.hidden=!h,h){let[f,g,x,m]=i.children;f.textContent="PIT SERVICE  /  "+c.fit.toUpperCase(),g.textContent=c.remaining.toFixed(1)+" s",x.style.setProperty("--done",100-c.remaining*20+"%"),m.textContent=c.remaining>3.8?"Lifting car":c.remaining>2?"Changing tyres":c.remaining>.75?"Repairing panels":"Lowering car"}if(!h){let f=n.querySelector(".note");u?f.textContent=c.phase==="out"?"Pit exit \xB7 merging":"Pit entry \xB7 auto braking":c.exit>0?f.textContent="Repaired \xB7 fresh "+c.tyre.toLowerCase()+" tyres":Je()&&(f.textContent=(c.stops?"\u2713 Stop complete":l?"Pit booked":d?"Stop missed":"Book a pit stop")+" \xB7 "+(Je().place===1?"Win":"Top "+Je().place))}}}function Uh(n){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=Vt[n].pit?Z_(t,Vt[n]):null,i=t.querySelector(".keys");m1.forEach((c,l)=>{let h=document.createElement("button");h.className=c,h.setAttribute("aria-label","Player "+(n+1)+" "+c),h.innerHTML=["\u2039","\u203A","Brake","GO","Drift"][l]+"<small>"+(n?["A","D","S","W","F"]:["\u2190","\u2192","\u2193","\u2191","Space"])[l]+"</small>",h.onpointerdown=u=>{u.preventDefault(),h.setPointerCapture(u.pointerId),Ll.set(u.pointerId,{i:n,key:c}),h.classList.add("held")},h.onlostpointercapture=h.onpointerup=h.onpointercancel=u=>{Ll.delete(u.pointerId),h.classList.remove("held")},h.oncontextmenu=u=>u.preventDefault(),i.append(h)}),j("views").append(t);let r=t.querySelector("canvas").getContext("2d"),s=new Path2D;for(let c=0;c<qt;c+=5){let l=pe(c);s.lineTo(...Rl(l))}s.closePath();let o=new Map,a=c=>(o.has(c)||o.set(c,t.querySelector(c)),o.get(c));return c=>{let l=1+Vt.filter(g=>g.d>c.d||g.done&&(c.done?g.done<c.done:!1)).length;a("strong").textContent=(Me?"P"+(n+1)+" \xB7 ":"")+l+"/"+Vt.length,a("span").textContent="LAP "+Math.min(qs(),1+Math.floor(c.d/qt))+"/"+qs(),a("time").textContent=Jn(c.done||Math.max(0,sn));let h=n1(),u=n0(c,h,Pn),d=c.v>u.speed*1.08+1&&!c.done,f=d?"brake":c.slip>.18?"slide":c.draft>.18?"draft":"normal";a(".telemetry").dataset.state=f,a(".telemetry b").textContent=dn.weather.toUpperCase(),a(".telemetry span").textContent=Be()?Je()?"E"+(-$e-1):"LV "+($e+1):Me||be?"DUEL":me.skill.toUpperCase(),a(".grip i").style.width=Math.max(5,Math.round(h.grip*(1-.68*c.slip)*100))+"%",a(".telemetry small").textContent=c.done?"Finish":c.contact>0?"Contact":d?u.curve>0?"Brake right":"Brake left":f==="slide"?"Sliding":f==="draft"?"Slipstream":c.splits.length&&sn-c.last<4?"Lap "+Jn(c.splits.at(-1)):"Grip "+Math.round(h.grip*100)+"%",a(".tyre").textContent=c.tyres.fade>.03?"Brake fade":Math.round(c.tyres.temperature)+"\xB0C tyres",a(".telemetry em").textContent=c.gear.damage>0?"Damage "+Math.ceil(c.gear.damage*100)+"%":"",c.tyres.plane>.15&&(a(".telemetry small").textContent="Aquaplaning"),c.gear.sliding&&(a(".telemetry small").textContent="Drift "+Math.floor(c.gear.chain)+" m"),a(".speed b").textContent=Math.round(c.v*3.6),a(".speed").style.setProperty("--power",c.v/65*100+"%"),a(".speed").classList.toggle("turbo",c.boost>0),a(".hud").style.setProperty("--progress",Math.max(0,c.d/ti*100)+"%"),a(".note").textContent=c.done?"Finished \xB7 "+Jn(c.done):c.hit?"Rail hit":c.gear.sliding?"Drifting \xB7 "+Math.floor(c.gear.chain)+" m":c.boost?"Turbo!":sn>0&&sn<4&&!M1(n).gas?"Hold GO to speed up":Be()?Kl(Be(),c,sn):"",e?.(),r.clearRect(0,0,300,220),r.lineWidth=7,r.strokeStyle="#adccdb",r.stroke(s);for(let g of[...Vt.filter(x=>x!==c),c]){let x=pe(g.d,g.x);r.beginPath(),r.arc(...Rl(x),g===c?13:9,0,7),r.fillStyle=hi[g.color],r.fill(),r.strokeStyle=g===c?"white":"#152337",r.lineWidth=4,r.stroke()}}}var ra=[],On,kh,Zs,Ul;async function ea(){if(be||ae!=="garage")return;In("My races",cu(je,da(je.endurance)),[["Garage",()=>{}]]);let n=j("savedFilms");try{let t=await ru();if(!n.isConnected)return;n.textContent=t.length?"":"After a finish, open Replay & photo and select Save replay.";for(let e of t.reverse()){let i=document.createElement("div"),r=document.createElement("button"),s=document.createElement("button");r.className="watchRace";let o=document.createElement("b"),a=document.createElement("small");o.textContent="\u25B6  "+pn[e.track].name+" \xB7 "+tn[e.car].name,a.textContent=new Date(e.id).toLocaleDateString("en-AU")+"  \xB7  "+Jn(e.duration)+"  \xB7  "+(e.bytes/1048576).toFixed(1)+" MB",r.append(o,a),r.onclick=async()=>{r.disabled=!0,o.textContent="Loading replay\u2026";try{let c=await nu(e.id);if(!r.isConnected||!j("box").open)return;if(!c?.length||!c[0].players?.length)throw Error("Missing frames");if(await sa(e.track,e.level),zn!==e.track||$e!==e.level||j("box").open)return;On=Wl(3600,c),Vt=c[0].players.map((l,h)=>({...l,kit:e.kits[h]||void 0})),Ce.reset(Vt),j("garage").hidden=!0,v1(!0)}catch{r.disabled=!1,o.textContent="Replay unavailable",j("box").open||bi()}},s.textContent="Delete",s.onclick=()=>In("Delete replay?","This removes the saved race from this browser. Your points and trophies stay.",[["Keep",ea],["Delete",async()=>{try{await iu(e.id),ea()}catch{In("Could not delete","Browser storage is unavailable.",[["Back",ea]])}}]]),i.append(r,s),n.append(i)}}catch{n.textContent="Replay storage is unavailable in this browser."}}j("historyGP").onclick=ea;function v1(n=!1){Ce.clearRubber(),ae="replay",j("race").hidden=!0,kh=gu(On,(t,e)=>{let i=ai;Zs=t;try{Je()&&(ai=pa(Je(),e.time,ki)),Ce.draw(t.players,!1,!1,0,e)}finally{ai=i,Zs=null}},()=>{if(kh=null,n){bi(),ea();return}ae="result",j("race").hidden=!1,Ce.draw(Vt,!1,Me),j("box").showModal()},me.motion,Jn,n||Ul?.saved?null:((t,e)=>async()=>{await eu(t,e),t.saved=!0})(Ul,On.frames),n)}function qh(){j("broadcast").hidden=j("skipFinish").hidden=!0,j("race").classList.remove("gridShow","finishShow")}function y1(n,t,e,i=!1){let r=j("broadcast");r.hidden=!1,r.querySelector("span").textContent=n,r.querySelector("strong").textContent=t,r.querySelector("small").textContent=e,j("race").classList.add(i?"finishShow":"gridShow")}function $_(n,t){ae="highlight",ts();let e=j("skipFinish");y1("FINISH LINE","P"+n+"  \xB7  "+Jn(Vt[0].done),tn[Vt[0].car].name+"  /  "+pn[zn].name,!0),e.hidden=!1;let i;function r(){ae==="highlight"&&(cancelAnimationFrame(yr),e.onclick=null,qh(),ae="result",Ce.draw(Vt,!1,!1),t())}e.onclick=r;function s(o){if(ae!=="highlight")return;i??(i=o);let a=(o-i)/2470;if(a>=1||document.hidden)return r();let c=uu(On.duration,a,Vt[0].x,innerWidth/innerHeight),l=On.read(c.time);Zs=l;try{Ce.draw(l.players,!1,!1,0,c)}finally{Zs=null}yr=requestAnimationFrame(s)}yr=requestAnimationFrame(s)}function kl(n){oa.clear(),Ys.clear(),qh(),ai=Je()?pa(Je(),0,ki):null,ts(),Dl=!1,ir=je.times[zh()]||0,Ui.start(me.volume),ae="race",sn=n?n.ms/1e3:-3,j("box").close(),j("garage").hidden=!0,j("race").hidden=!1;let t=an[0],e=an[1];if(Vt=[{...is(t.car,t.color,n?.slot||0),kit:t.kit}],n)Vt.push(is(n.car,n.color,1-n.slot));else if(Me)Vt.push({...is(e.car,e.color,1),kit:e.kit});else for(let i=0;i<3;i++){let r=is((t.car+i+1)%tn.length,(t.color+i+1)%hi.length,i!==1);r.d=i===0?0:-6.4,Vt.push(r)}!Me&&!be&&$e<0&&(Vt[0].pit=ql(),Vt.slice(1).forEach((i,r)=>{i.pit=ql(),Je()&&(Yl(i,qt,ti,r+1),r===1&&(i.pit.target+=qt))})),Ul=null,On=be?null:Wl(),On?.capture(0,Vt,dn.weather,dn.time),j("views").replaceChildren(),j("views").classList.toggle("two",Me),ra=Me?[Uh(0),Uh(1)]:[Uh(0)],Ce.reset(Vt),vr=performance.now(),Zh(vr)}function bi(){On=null,ai=null,Ui.quiet(),$s(),cancelAnimationFrame(yr),ae="garage",fn=0,ts(),j("box").close(),j("garage").hidden=!1,j("race").hidden=!0,Fi(),be&&K_()}function Ol(){if(ae==="race"){if(be){In("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",bi],["Block racer",()=>{$s("block"),bi()}]]);return}ae="paused",cancelAnimationFrame(yr),Ui.quiet(),_1()}}function _1(){In("Race paused","Resume from this bend or choose a different car.",[["Resume",Yh],["Settings",d1],["Restart",()=>kl()],["Garage",bi]])}function Yh(){j("box").close(),Ui.start(me.volume),ae="race",vr=performance.now(),Zh(vr)}j("pause").onclick=Ol;addEventListener("blur",()=>{ts(),be||Ol()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ts(),be||Ol())});addEventListener("keydown",n=>{if(ae==="highlight"&&["Escape","Enter","Space"].includes(n.code)&&!n.repeat){n.preventDefault(),j("skipFinish").click();return}if(ae==="inspection"&&n.code==="Escape"&&j("closeStudio").click(),!j("options").open){if(ae==="race"&&!n.repeat&&!n.metaKey&&!n.ctrlKey&&!n.altKey&&(n.code==="KeyB"&&x1(),n.code==="KeyC"&&u1(),n.code==="KeyM"&&(me.volume=me.volume?0:h1,me.volume?Ui.start(me.volume):Ui.quiet(),Nl())),ae==="paused"&&n.code==="KeyP"){Yh();return}if(ae==="race"){if(["Escape","KeyP"].includes(n.code)&&!j("box").open){n.preventDefault(),Ol();return}Nh.flat().includes(n.code)&&(n.preventDefault(),ia.add(n.code))}}});addEventListener("keyup",n=>ia.delete(n.code));function M1(n){let t={};m1.forEach((e,i)=>t[e]=ia.has(Nh[n][i])||!Me&&ia.has(Nh[1][i]));for(let e of Ll.values())e.i===n&&(t[e.key]=!0);return t}function Zh(n){if(ae!=="race")return;if(sn>0&&!document.hidden&&n>vr){let s=Ce.renderer.domElement;oa.record(n-vr,s.width,s.height)}let t=be?Math.max(0,(n-p1)/1e3-sn):Math.min(.3,(n-vr)/1e3);vr=n;let e=ra.map((s,o)=>M1(o)),i=Math.min(t,be?2:.3);for(;i>0;){let s=Math.min(i,.011111111111111112);i-=s,sn+=s,!(sn<=0)&&(Je()&&(ai=pa(Je(),sn,ki)),$u(Vt,e,Pn,Qm,Math.min(s,sn),sn,n1(),qu(Je()?16:$e,me.skill),be),On?.capture(sn,Vt,dn.weather,dn.time))}if(be&&nr){let s=Vt[1];s.d=Math.min(ti,nr.d+nr.v*Math.min(1.3,nr.age+(n-nr.at)/1e3)),s.x+=(nr.x-s.x)*Math.min(1,t*5),s.done=nr.peerTime/1e3}Ui.update(Vt,e,dn);let r=!be&&!Me&&me.motion?hu(sn):null;r?(j("broadcast").hidden&&y1("STARTING GRID",pn[zn].name,tn[Vt[0].car].name),j("broadcast").dataset.lights=String(4-Math.ceil(-sn))):j("broadcast").hidden||qh(),sn>0&&Ys.begin(Ce.renderer.getContext());try{Ce.draw(Vt,!1,Me,r?0:t,r)}finally{Ys.end()}if(ra.forEach((s,o)=>s(Vt[o])),j("count").textContent=sn<0?Math.ceil(-sn):sn<.8?"GO!":"",!be&&Vt[0].done&&(!Me||Vt[1].done))return j_();be&&Vt[0].done&&!Fh&&(Fh=!0,b1()),yr=requestAnimationFrame(Zh)}function j_(){On?.capture(sn,Vt,dn.weather,dn.time,!0),Ui.quiet(),ae="result";let n=Vt[0].done,t=Vt.slice().sort((a,c)=>(a.done||1/0)-(c.done||1/0)||c.d-a.d);!be&&On&&(Me||au(Vt[0],t.indexOf(Vt[0])+1),Ul={id:Date.now(),track:zn,level:$e,car:Vt[0].car,duration:On.duration,kits:Vt.map(a=>a.kit?.slice()||null)});let e=Je()?Su(je.endurance,$e,t.indexOf(Vt[0])+1,Vt[0]):Be()&&Vu(Be(),Vt[0],t.indexOf(Vt[0])+1),i=e&&je.completed===$e;i&&je.completed++;let r=(!Je()||Vt[0].pit.stops>0)&&!Dl&&!Me&&(!ir||n<ir);r&&(ir=n,je.times[zh()]=n),Vh();let s=Je()?e?da(je.endurance)?"Endurance champion!":"Round complete!":"Try again":Be()?e?$e===wi.length-1?"Cup champion!":"Level complete!":"Try again":Me?Vt[0].done===Vt[1].done?"Dead heat!":(t[0]===Vt[0]?"Player 1":"Player 2")+" wins!":t[0]===Vt[0]?"You won!":"Race complete",o=()=>In(s,t.map((a,c)=>"<p><b>"+(c+1)+". "+(Me?"Player "+(Vt.indexOf(a)+1):a===Vt[0]?"You":e0[Vt.indexOf(a)-1].name)+"</b> \xB7 "+tn[a.car].name+" \xB7 "+(a.done?Jn(a.done):Math.ceil(ti-a.d)+" m left")+"</p>").join("")+(Me?"":'<div class="raceStats"><span>Best lap<b>'+Jn(Vt[0].fastest)+"</b></span><span>Peak<b>"+Vt[0].peak+" km/h</b></span><span>Boosts<b>"+Vt[0].boosts+"</b></span><span>Rail hits<b>"+Vt[0].hits+"</b></span><span>Contacts<b>"+Vt[0].contacts+"</b></span></div><p>Longest drift <b>"+Math.floor(Vt[0].gear.best)+" m</b> \xB7 Damage <b>"+Math.ceil(Vt[0].gear.damage*100)+"%</b> \xB7 Repaired for next race</p>")+(Dl&&!Me?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(r?"<p><b>New personal best!</b></p>":"")+(Be()?"<p>"+Be().goal+(Be().boosts||Be().hits!=null||Be().fast||Be().peak?" \xB7 "+Kl(Be(),Vt[0],n):"")+"</p>":"")+(Je()?"<p>"+(Vt[0].pit.stops?Vt[0].pit.stops+" stops \xB7 "+je.endurance[-2-$e]+" best points":"Pit stop missed \xB7 no points")+" \xB7 Series "+je.endurance.reduce((a,c)=>a+c,0)+"/40</p>":"")+(i?"<p><b>Unlocked "+Gu($e+1)+"</b></p>":"")+(Il?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...Je()?[["Endurance",()=>{bi(),s1()}]]:e&&$e<wi.length-1?[["Next level",()=>sa(wi[$e+1].track,$e+1)]]:[],["Race again",()=>kl()],...On?[["Replay & photo",v1]]:[],["Garage",bi]]);On&&!Me&&!be&&me.camera==="Cinematic"&&me.motion?$_(t.indexOf(Vt[0])+1,o):o()}addEventListener("resize",()=>{if(Ce&&ae!=="loading"){if(Ce.resize(),ae==="replay")return kh?.();if(ae==="inspection")return $h(w1);Ce.draw(Vt,ae==="garage",Me&&ae!=="garage")}});function Fl(n){return new Promise((t,e)=>{let i=new MessageChannel,r=setTimeout(()=>{i.port1.close(),e(Error("timeout"))},9e3);i.port1.onmessage=s=>{clearTimeout(r),i.port1.close(),t(s.data)},parent.postMessage({game:"coastline",req:n},Y_,[i.port2])})}function $s(n="leave"){Bl++,clearTimeout(Wh),Qr&&Fl({op:n,id:Qr}).catch(()=>{}),Qr=null,nr=null,Fh=!1}function J_(n){Ui.quiet(),ae="result",cancelAnimationFrame(yr),$s(),In("Race unavailable",n,[["Garage",bi]])}async function K_(){j("record").textContent="Checking Play Together permissions\u2026",j("go").disabled=!0;try{let{modes:n}=await Fl({op:"modes"});j("scope").replaceChildren(...n.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),j("go").disabled=!n.length,j("record").textContent=n.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{j("record").textContent="Online racing isn\u2019t available yet."}}async function Q_(){$s();let n=Bl;ae="waiting",In("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",bi]]);let t=an[0];await S1({op:"join",mode:j("scope").value,car:t.car,color:t.color},n)}var Oh=!1;function b1(){if(Oh||!Qr)return;clearTimeout(Wh);let{d:n,x:t,v:e}=Vt[0];S1(ae==="waiting"?{op:"tick",id:Qr}:{op:"tick",id:Qr,d:n,x:t,v:e},Bl)}async function S1(n,t){let e=performance.now();Oh=!0;let i;try{i=await Fl(n)}catch{}if(t!==Bl){i?.id&&n.op==="join"&&Fl({op:"leave",id:i.id}).catch(()=>{});return}if(Oh=!1,!i||!["race","waiting"].includes(i.state))return J_({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[i?.state]||"Connection lost. Please try again.");if(Qr=i.id,i.state==="race"){let r=performance.now();if(nr={...i,at:r},ae==="waiting"&&(p1=(e+r)/2-i.ms,kl(i)),i.win!==null){Ui.quiet(),ae="result",cancelAnimationFrame(yr),$s(),In(i.win===0?"Dead heat!":i.win>0?"You won!":"Race complete","You \xB7 "+Jn(i.time/1e3)+"<br>Rival \xB7 "+Jn(i.peerTime/1e3),[["Garage",bi]]);return}}Wh=setTimeout(b1,i.state==="waiting"?1600:550)}addEventListener("pagehide",()=>$s());async function t3(){try{Ce=await Lh(j("road"),0,2,null,dn),j("load").hidden=!0,j("garage").hidden=!1,be&&(j("designs").hidden=!0,j("modes").hidden=!0,j("toolbar").hidden=!0,j("online").hidden=!1,j("pause").textContent="\u22EF",j("pause").setAttribute("aria-label","Race options")),bi()}catch(n){j("load").hidden=!0,console.error(n),In("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="../index.html#community-games"}]])}}t3();var Li=0,na,w1=0;function $h(n){w1=n,ae="inspection",j("garage").hidden=!0,j("inspection").hidden=!1,j("inspection").querySelector(".studioTitle span").textContent=n===6?"GARAGE / BONNET":n===5?"GARAGE / BODYWORK":n===4?"GARAGE / WHEEL & BRAKE":"GARAGE / INTERIOR",j("inspected").textContent=tn[Vt[0].car].name,Array.from(j("presets").children).forEach((t,e)=>t.setAttribute("aria-pressed",e===n)),Ce.inspect(n)}j("insideCar").onclick=()=>$h(0);Array.from(j("presets").children).forEach((n,t)=>n.onclick=()=>$h(t));j("closeStudio").onclick=()=>{j("inspection").hidden=!0,ae="garage",j("garage").hidden=!1,Ce.draw(Vt,!0,!1)};function T1(n){ae!=="garage"||!Ce||(Li=(Li+n)%(2*Math.PI),Ce.turn(Li),Ce.draw(Vt,!0,!1))}j("turnCar").onclick=()=>T1(Math.PI/4);j("garage").addEventListener("pointerdown",n=>{n.target!==j("garage")||!n.isPrimary||(na=n.clientX,j("garage").setPointerCapture(n.pointerId))});j("garage").addEventListener("pointermove",n=>{if(na==null||!n.isPrimary||!j("garage").hasPointerCapture(n.pointerId))return;let t=n.clientX-na;na=n.clientX,T1(t*6/Math.min(innerWidth,950))});j("garage").addEventListener("lostpointercapture",()=>{na=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
