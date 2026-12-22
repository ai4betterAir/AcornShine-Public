// Selective has three independent editors per prompt. Reserve a block of 100
// for each mode so their existing zero-based prompt indexes stay stable.
const modes = ['practice', 'learn', 'mock'];
export const writingModes = modes;
export const draftActivity = (index, mode) => index + 100 * modes.indexOf(mode);

export function writingRoute({grade, activity, work_key, deadline_ms}) {
  const timed = !!deadline_ms;
  const params = new URLSearchParams();
  let level, path;
  if (grade === 'selective') {
    path = 'selective-writing.html';
    if (!timed && activity >= 300 && activity < 600) {
      const part = Math.floor(activity / 100) - 3;
      return {level:'Selective Guided Writing',href:path+'?guided='+(activity%100)+'&part='+part+'#guided'};
    }
    level = timed ? 'Selective Full Writing' : 'Selective Casual Writing';
    if (!timed) {
      params.set('draft', activity % 100);
      const mode = modes[Math.floor(activity / 100)] || 'practice';
      params.set('view', mode);
      if (mode !== 'practice') level = mode === 'learn' ? 'Selective Learn' : 'Selective Independent Writing';
    }
  } else if (grade === 'naplan3' || grade === 'naplan5') {
    path = 'naplan-writing.html';
    level = 'NAPLAN Year ' + grade.at(-1);
    params.set('year', grade.at(-1));
    if (!timed) params.set('draft', activity);
  } else if (grade === 'guided') {
    return {level:'Selective guided writing',href:'selective-practice.html?stream=writing&vocab=1&workshop=guided&draft='+activity};
  } else {
    path = grade === 'oc' ? 'oc-writing.html' : 'english-writing.html';
    level = grade === 'oc' ? 'OC enrichment' : grade === 'K' ? 'Kindergarten' : 'Year ' + grade;
    if (grade !== 'oc') params.set('grade', grade);
    params.set('activity', activity + 1);
  }
  if (timed) params.set('piece', work_key);
  return {level,href:path+'?'+params+(timed?'#full':'#casual')};
}
