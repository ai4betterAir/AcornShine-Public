import {readRegion} from './education-region.js';
let observer;
const isAustraliaLink=href=>{try{const url=new URL(href,location.href);return url.origin===location.origin&&(/^(?:selective|naplan|oc)(?:[-_.]|$)/i.test(url.pathname.split('/').pop())||((url.pathname.endsWith('/index.html')||url.pathname.endsWith('/'))&&url.hash==='#pathways'));}catch{return false;}};
// Public sessions and explicit free plans have the full catalogue.
// Country affects Australian exam discovery only. K–6 never changes.
export function applyEducationPathways(metadata, free = metadata == null) {
 const {education_country:country}=readRegion(metadata || {});
 const allow=free || country==='AU';
 observer?.disconnect();
 let style=document.getElementById('education-pathway-style');
 if(!style){style=document.createElement('style');style.id='education-pathway-style';style.textContent='[data-education-hidden]{display:none!important}';document.head.append(style);}
 function render(){
   for(const a of document.querySelectorAll('a[href]')){
     // Preserve historical assignments and records; only filter discovery/navigation.
     if(a.closest('#assignmentsSection,#resultsSection,#activitySection,#recentWriting,#writingAssignments'))continue;
     if(isAustraliaLink(a.getAttribute('href')))a.toggleAttribute('data-education-hidden',!allow);
     else if(a.hasAttribute('data-education-hidden'))a.removeAttribute('data-education-hidden');
   }
   for(const node of document.querySelectorAll('#pathways,[data-australian-pathways]'))node.toggleAttribute('data-education-hidden',!allow);
   for(const select of document.querySelectorAll('#classProgramme,#assignmentResource')){
     for(const option of select.options){
       const restricted=/^(?:Selective|NAPLAN[35]|OC4)$/.test(option.value)||isAustraliaLink(option.value);
       if(restricted){option.hidden=!allow;option.disabled=!allow;}
     }
     if(select.selectedOptions[0]?.disabled){select.value=select.querySelector('option:not([disabled])')?.value||'';select.dispatchEvent(new Event('change',{bubbles:true}));}
   }
 }
 render();
 observer=new MutationObserver(render);observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
}
