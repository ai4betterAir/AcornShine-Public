(()=>{const y6Routes={
 geometry:["angle"],
 angles:["straight","vertical","interior","exterior"],
 symmetry:["reflect","translate"],
 coordinates:["reflect","translate"],
 perimeterarea:["composite","shaded"],volume:["volume","blocks"],solids:["volume","net","blocks"],
 scale:["reflect","translate"],
 y6polygons:["interior","exterior"],y6angles:["straight","vertical"],
 y6nets:["net"],y6composite:["composite","shaded"],y6blocks:["blocks"]
};
function route(){
 const paths={shapes2d:["shapeName","shapeSides","symmetry"],shapes3d:["solid"],position:["translation","coordinate"],
  g2geometry:["shapeName","shapeSides","solid","symmetry","translation"],
  g2advancedgeometry:["coordinate","translation","symmetry","angle"],
  geometry:["shapeName","shapeSides","solid","symmetry","angle","triangle","coordinate","circle","translation"],
  angles:["angle","triangle"],symmetry:["symmetry","translation"],coordinates:["coordinate","translation"],
  perimeter:["rectanglePerimeter","areaGrid"],perimeterarea:["rectanglePerimeter","rectangleArea","areaGrid"],
  area:["areaGrid","rectangleArea"],volume:["prismVolume","solid"],solids:["solid","prismVolume"],
  circles:["circle","shapeName"],scale:["coordinate","rectanglePerimeter"]};
 return paths;
}
const permitted={
 "1":new Set(["shapes2d","shapes3d","position"]),
 "2":new Set(["g2geometry","shapes2d","shapes3d","position","area"]),
 "3":new Set(["g2advancedgeometry","perimeter","shapes2d","shapes3d","geometry"]),
 "4":new Set(["geometry","perimeterarea","perimeter","area","angles","symmetry"]),
 "5":new Set(["geometry","angles","symmetry","coordinates","perimeterarea","volume","solids","circles","scale"]),
 "6":new Set(["geometry","angles","symmetry","coordinates","perimeterarea","volume","solids","circles","scale"])
};
const which=(grade,topic)=> {
 const g=String(grade);
 const map=route();if(g==='6'&&y6Routes[topic])return y6Routes[topic];if(!(permitted[g]&&permitted[g].has(topic)&&map[topic]))return null;
 let allowed=map[topic];
 if(g==="1")allowed=allowed.filter(k=>!["coordinate","triangle","angle","prismVolume"].includes(k));
 if(g==="2")allowed=allowed.filter(k=>!["triangle","prismVolume"].includes(k));
 if(g==="3")allowed=allowed.filter(k=>k!=="triangle"&&k!=="prismVolume");
 if(g==="4")allowed=allowed.filter(k=>k!=="prismVolume");
 if((g==="5"||g==="6")&&topic==="geometry")allowed=allowed.filter(k=>!["shapeName","solid"].includes(k));
 return allowed.length?allowed:null;
};
function renderImage(id,q){
 const fig=document.getElementById(id);
 if(!fig)return;
 const img=fig.querySelector("img");
 if(!img)return;
 const svg=q&&typeof q.diagramSvg==="string"&&q.diagramSvg.startsWith('<svg')?q.diagramSvg:null;
 fig.hidden=!svg;
 if(svg){
  img.alt=q.imageAlt||"Geometry diagram";
  img.src="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
 }else{img.removeAttribute("src");img.alt="";}
}
window.SKILLUP_GEOMETRY={hasTopic:(grade,topic)=>!!which(grade,topic),renderImage,types:[]};
if(typeof topicList==="function"){
 const priorTopicList=topicList;
 const supplemental=[
  ["angles","∠","Angles & Triangle Geometry","Visual angle types, diagrams and missing angles"],
  ["symmetry","↔","Symmetry & Transformations","Lines of symmetry, turns and slides"],
  ["coordinates","⊞","Coordinates & Position","Read points and positions on a labelled grid"],
  ["perimeterarea","▭","Perimeter & Area Diagrams","Measure rectangles and count square units"],
  ["circles","◯","Circles & Radius","Identify radius and calculate diameter"],
  ["solids","⬡","3D Shapes & Solids","Recognise and measure illustrated solid figures"],
  ["y6angles","∠","Advanced Angle Puzzles","Straight and vertically opposite angles"],
  ["y6polygons","⬠","Polygon Angle Diagrams","Interior and exterior angles of regular polygons"],
  ["y6composite","▱","Composite & Shaded Area","Find areas of L-shapes and shaded regions"],
  ["y6nets","▦","Cube Nets","Determine opposite faces from folded nets"],
  ["y6blocks","⬡","Count 3D Blocks","Count unit cubes in towers"]
 ];
 topicList=function(){
  const base=priorTopicList();
  if(!["4","5","6"].includes(String(grade)))return base;
  const list=[...base],existing=new Set(list.map(x=>x[0]));
  for(const entry of supplemental){
    if((String(grade)==="4" && !["angles","symmetry","perimeterarea"].includes(entry[0]))||(String(grade)!=="6"&&entry[0].startsWith("y6"))||existing.has(entry[0])||!which(grade,entry[0]))continue;
    list.push(entry);
    existing.add(entry[0]);
  }
  return list;
 };
 if(typeof buildTopics==="function")buildTopics();
}
if(typeof buildSet==="function"&&typeof grade!=="undefined"&&typeof topic!=="undefined"){
 const requested=new URLSearchParams(location.search).get('topic');
 if(requested&&which(grade,requested)&&typeof topicList==="function"&&topicList().some(x=>x[0]===requested)){
   const button=[...document.querySelectorAll('.p-topic')].find(x=>x.dataset.topic===requested);
   if(button)button.click();
   else{topic=requested;buildSet();document.getElementById('tryGuidedAgain')?.click();}
 }else if(which(grade,topic)){
   buildSet();
   document.getElementById('tryGuidedAgain')?.click();
 }
}
})();

