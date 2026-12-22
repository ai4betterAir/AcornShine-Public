// Old maths lessons and assignments use year/grade. Explicit
// subject links stay on the hub even when they use those keys.
(() => {
  const url = new URL(location.href);
  const params = url.searchParams;
  const lesson = ['topic', 'focus', 'mode', 'assignment'].some((key) => params.has(key));
  const key = (params.get('subject') || '').trim().toLowerCase().replace(/[ -]/g, '');
  const course = new Map([
    ['maths', 'Maths'],
    ['english', 'English'],
    ['science', 'Science'],
    ['gk', 'General Knowledge'],
    ['generalknowledge', 'General Knowledge'],
  ]).get(key);
  if (!lesson && course) {
    const year = params.get('level') || params.get('year') || params.get('grade');
    if (year) params.set('level', year);
    params.set('subject', course);
    params.delete('year');
    params.delete('grade');
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    return;
  }
  if (lesson || params.has('grade') || params.has('year')) {
    url.pathname = new URL('maths-practice.html', url).pathname;
    location.replace(url.href);
  }
})();
