// Original Acorn & Shine questions. These are not official past examination papers.
export const examSections = [{id:'reading',label:'Reading',note:'Inference, meaning and evidence'}, {id:'maths',label:'Mathematical reasoning',note:'Multi-step numerical problems'}, {id:'thinking',label:'Thinking skills',note:'Logic, deductions and patterns'}];
export function examProgrammes(year) { return year === '4' ? ['OC'] : ['5','6'].includes(year) ? ['Selective'] : []; }
export function getExamHomeworkBank(year,programme){return {year,programme,topics:examSections}} export function makeExamHomework({year,programme},ids,count){return acornDraw({kind:"assignment",year,subject:programme,ids,count})}
