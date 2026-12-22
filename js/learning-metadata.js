// Only public, year-specific learning routes belong in search results.
// Ignore campaign, account and exercise parameters when building a canonical URL.
(() => {
  const page = location.pathname.split('/').pop();
  const params = new URLSearchParams(location.search);
  const year = params.get('year');
  const subjects = {
    maths: 'Maths', english: 'English', reading: 'Reading', vocabulary: 'Vocabulary',
    science: 'Science', 'general-knowledge': 'General Knowledge'
  };
  if (!/^[K1-6]$/.test(year)) return;
  const label = year === 'K' ? 'Kindergarten' : 'Year ' + year;
  const url = new URL(page, 'https://acornandshine.com/');
  url.searchParams.set('year', year);
  let description = 'Explore ' + label + ' Maths, English, Reading, Vocabulary, Science and General Knowledge. Choose a subject, practise skills and find worksheets.';
  let title = label + ' subjects | Acorn & Shine';
  if (page === 'subject.html') {
    const subject = params.get('subject');
    if (!Object.hasOwn(subjects, subject)) return;
    url.searchParams.set('subject', subject);
    title = label + ' ' + subjects[subject] + ' | Acorn & Shine';
    description = 'Explore ' + label + ' ' + subjects[subject] + ' at Acorn & Shine. Choose a topic to learn, practise and review your understanding.';
  } else if (page !== 'learn.html') return;
  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = url.href;
  document.head.append(canonical);
  document.title = title;
  function set(key, value) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const el = document.head.querySelector('meta[' + attr + '="' + key + '"]') || document.createElement('meta');
    el.setAttribute(attr, key);
    el.content = value;
    if (!el.isConnected) document.head.append(el);
  }
  set('og:url', url.href);
  for (const key of ['description', 'og:description', 'twitter:description']) set(key, description);
  for (const key of ['og:title', 'twitter:title']) set(key, title);
})();
