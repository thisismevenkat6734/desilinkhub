(() => {
  const ageScreen = document.getElementById('ageScreen');
  const confirmed = sessionStorage.getItem('dlh-age-confirmed') === 'yes';
  if (confirmed) ageScreen.hidden = true;
  document.getElementById('confirmAge').addEventListener('click', () => {
    sessionStorage.setItem('dlh-age-confirmed', 'yes');
    ageScreen.hidden = true;
  });
  document.getElementById('leaveSite').addEventListener('click', () => {
    document.body.innerHTML = '<main class="age-denied"><div><h1>Thanks for checking.</h1><p>This directory is intended for adults aged 18 or over.</p></div></main>';
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const search = document.getElementById('searchInput');
  const cards = [...document.querySelectorAll('.language-card')];
  const empty = document.getElementById('emptySearch');
  function filterLanguages() {
    const q = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = card.dataset.language.toLocaleLowerCase().includes(q) ||
        card.textContent.toLocaleLowerCase().includes(q);
      card.hidden = !match;
      if (match) visible++;
    });
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input', filterLanguages);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault(); search.focus();
    }
    if (event.key === 'Escape') search.blur();
  });
})();