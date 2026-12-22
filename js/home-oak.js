// Build subject links from the same years that appear in the main grid.
// The original links still open a subject directly without dialog support.
(() => {
  const dialog = document.getElementById('subject-year');
  if (!dialog?.showModal) return;

  const links = dialog.querySelector('.subject-years');
  const years = document.querySelectorAll('.home-years-grid a');
  for (const card of document.querySelectorAll('.subject-card')) {
    card.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('h2').textContent = card.querySelector('strong').textContent;
      links.replaceChildren();
      for (const year of years) {
        const link = document.createElement('a');
        const target = new URL(card.href);
        target.searchParams.set('year', new URL(year.href).searchParams.get('year'));
        link.href = target.href;
        link.textContent = year.querySelector('strong').textContent;
        links.append(link);
      }
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
})();
