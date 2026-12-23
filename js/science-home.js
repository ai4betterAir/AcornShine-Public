// Shared presentation for the Science Studio and the year subject home.
// Keep the existing lesson links, mode buttons, saved scores and project form.
(() => {
  'use strict';
  function setup() {
    const $ = selector => document.querySelector(selector);
    const studio = $('.sc-index');
    const subjects = $('body.s4[data-subject="science"] .maths-library');
    const year = studio ? document.body.dataset.year : document.body.dataset.mathsYear;
    const gallery = (studio || subjects) && window.ScienceGallery?.enable(year);
    if (!gallery) return;
    const cards = [...document.querySelectorAll(studio ? '.sc-grid > a' : '.maths-topics > a')];
    if (!cards.length) return;
    const label = year === 'K' ? 'Kindergarten' : 'Year ' + year;
    const url = 'science.html?year=' + year;
    const hero = $(studio ? '.science-hero' : '.maths-hero');
    const hub = studio || subjects;
    const scene = 'assets/science-home/scene-' + (year === 'K' ? 0 : year) + '.webp';
    const intros = {
      K: 'Watch a seed grow, float a boat and see how shadows change.',
      1: 'Explore the parts of a plant, listen to a vibrating string and race a toy car.',
      2: 'Follow a life cycle, measure the rain and watch the Moon change shape.',
      3: 'Discover how light travels, test materials and see what makes a robot respond.',
      4: 'Trace water through a plant, track a cyclone and build a paper bridge.',
      5: 'Compare planets, trace a heartbeat and find out how we clean water.',
      6: 'Investigate ecosystems, test machines and design a cooler schoolyard.'
    };
    const paths = {
      labs: 'M9 3h6 M10 3v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3 M7 14h10',
      field: 'M5 3h15v18H5z M3 7h4 M3 12h4 M3 17h4 M10 8h6 M10 12h4',
      dictionary: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
      review: 'M4 10a8.5 8.5 0 1 1 1 7 M4 4v6h6 M12 8v5l3 2',
      exam: 'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 14l3 3 5-6',
      challenge: 'M7 4h10v6a5 5 0 1 1-10 0z M7 6H3q0 7 5 7 M17 6h4q0 7-5 7 M12 15v5 M8 21h8',
      project: 'M5 22V3M6 4C11 0 14 8 21 4v11c-7 4-10-4-15 0',
      arrow: 'M4 12h16 M13 5l7 7-7 7'
    };
    const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[key] + '"/></svg>';
    function make(tag, className, text) {
      const node = document.createElement(tag);
      node.className = className;
      if (text) node.textContent = text;
      return node;
    }
    const body = document.body;
    body.classList.add('science-home');
    body.dataset.scienceYear = year;
    const picker = $('#yearSelect') || make('select','');
    if (!studio) {
      picker.id = 'yearSelect';
      for (const value of ['K','1','2','3','4','5','6']) {
        picker.add(new Option(value === 'K' ? 'Kindergarten' : 'Year ' + value, value));
      }
      picker.value = year;
      picker.onchange = () => { location.href = 'subject.html?year=' + picker.value + '&subject=science'; };
    }
    picker.options[0].text = 'Kindergarten';
    picker.setAttribute('aria-label','School year');
    const banner = make('div','field-banner');
    const title = studio ? 'Science Studio' : 'Science';
    banner.innerHTML =
      '<img class="field-scene" src="' + scene + '" fetchpriority="high" alt="" width="764" height="252">' +
      '<div class="field-copy"><div class="field-crumb"><a href="index.html">Home</a> / ' +
      '<a id="learningBack" href="learn.html?year=' + year + '">' + label + '</a> / Science</div>' +
      '<h1 id="heroTitle">' + label + ' <span>' + title + '</span></h1>' +
      '<p id="heroCopy">' + intros[year] + '</p><div class="field-actions">' +
      '<a id="scienceLessons" href="' + (studio ? cards[0].getAttribute('href') : '#topics') + '">' +
      (studio ? 'Start Unit 1' : 'Choose a topic') + icon('arrow') + '</a></div></div>';
    banner.querySelector('.field-actions').append(picker);
    hero.replaceWith(banner);
    const shelf = make('nav','field-tools');
    shelf.setAttribute('aria-label','Science activities');
    const tools = [
      ['labs','Experiments'],['field','Field notebook'],['dictionary','Science words'],
      ['review','Revision'],['exam','Year exam']
    ];
    if (Number(year) >= 4) tools.push(['challenge','Olympiad challenges']);
    tools.push(['project','Year project']);
    for (const [key,name] of tools) {
      const a = make('a','field-tool');
      a.href = url + (key === 'project' ? '#project' : '&studio=' + key);
      a.innerHTML = '<i class="field-' + key + '">' + icon(key) + '</i>' + name;
      shelf.append(a);
    }
    banner.after(shelf);
    const heading = make('div','field-heading');
    const jump = make('nav','field-jump');
    jump.setAttribute('aria-label','Unit groups');
    const groups = studio ? [...studio.querySelectorAll('.sc-grid')] : [...subjects.querySelectorAll('.s4-section')];
    const names = ['Core science','Natural hazards','Discoveries'];
    const headings = [gallery.heading, 'Natural hazards, climate and air', 'More science to discover'];
    groups.forEach((group,i) => {
      let h = group;
      if (studio) {
        h = i === 0 ? make('h2','') : group.previousElementSibling;
        if (!i) group.before(h);
      }
      h.classList.add('field-section');
      h.id ||= 'core-science';
      h.textContent = headings[i];
      const a = make('a','',names[i]);
      a.href = '#' + h.id;
      jump.append(a);
    });
    if (studio) {
      const start = studio.querySelector(':scope > .sc-row');
      const perspectives = start.querySelector('a[href$="#country"]');
      if (perspectives) {
        perspectives.className = '';
        jump.append(perspectives);
      }
      const legacy = start.querySelector('a[href*="classic"]');
      if (legacy) {
        legacy.className = 'field-more';
        $('#scienceTopicGrid').after(legacy);
      }
      start.remove();
      heading.append(make('h2','',cards.length + ' science units'), jump);
    } else {
      const h = subjects.querySelector(':scope > h2');
      heading.append(h,jump);
      const note = subjects.querySelector('.sg-course-note');
      note.textContent = cards.length + ' units · 10 examples and 20 practice questions per unit';
    }
    hub.prepend(heading);
    cards.forEach((card,i) => {
      card.classList.add('field-unit');
      if (i >= 8 && !window.SciencePath[year].units[i].discovery) card.classList.add('field-hazard');
      const tag = card.querySelector('small');
      if (studio) tag.title = tag.textContent;
      tag.textContent = (window.SciencePath[year].units[i].core?'Core science · Unit ':'Unit ') + String(i+1).padStart(2,'0');
      const question = card.querySelector(studio ? 'span' : 'p');
      question.classList.add('field-question');
      question.textContent = gallery.topics[i]?.[1] || question.textContent;
      const h = card.querySelector('h3');
      card.setAttribute('aria-label', tag.textContent + '. ' + h.textContent + '. ' + question.textContent);
      const action = card.querySelector(studio ? 'b' : 'span');
      if (studio && action.textContent.startsWith('Best test')) {
        const score = make('span','field-score',action.textContent.replace(' →',''));
        score.dataset.fractionDisplay = 'off';
        card.append(score);
        card.setAttribute('aria-label',card.getAttribute('aria-label') + ' ' + score.textContent);
      }
      action.className = 'field-arrow';
      action.setAttribute('aria-hidden','true');
      action.innerHTML = icon('arrow');
    });
    if (studio) {
      $('.science-hub-heading p').textContent = 'Pick a topic for extra practice or mix questions from the whole year.';
      const mixed = $('#scienceTopicGrid img');
      if (mixed) mixed.src = 'assets/science-home/scene-7.webp';
    }
    // Retry a transient image failure once, then use the year banner as a fallback.
    for (const img of document.querySelectorAll('.field-unit img, .science-topic-card img')) {
      let retried = false;
      const recover = () => {
        if (retried) {
          img.removeEventListener('error',recover);
          img.src = scene;
        } else {
          retried = true;
          img.src = img.src.split('?')[0] + '?retry=1';
        }
      };
      img.addEventListener('error',recover);
      if (img.complete && !img.naturalWidth) recover();
    }
    if(studio)window.sgStartup?.ready();
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();
