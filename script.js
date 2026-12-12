(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const ageScreen = $('#ageScreen');
  const AGE_KEY = 'dlh-age-confirmed';
  const confirmed = sessionStorage.getItem(AGE_KEY) === 'yes';
  if (confirmed && ageScreen) ageScreen.hidden = true;

  $('#confirmAge')?.addEventListener('click', () => {
    sessionStorage.setItem(AGE_KEY, 'yes');
    if (ageScreen) ageScreen.hidden = true;
  });
  $('#leaveSite')?.addEventListener('click', () => {
    document.body.innerHTML = '<main class="age-denied"><div><h1>Thanks for checking.</h1><p>This directory is intended for adults aged 18 or over.</p></div></main>';
  });
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const search = $('#searchInput');
  const cards = [...document.querySelectorAll('.language-card')];
  const empty = $('#emptySearch');
  function filterLanguages() {
    if (!search || !empty) return;
    const q = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = card.dataset.language.toLocaleLowerCase().includes(q) || card.textContent.toLocaleLowerCase().includes(q);
      card.hidden = !match;
      if (match) visible++;
    });
    empty.hidden = visible !== 0;
  }
  search?.addEventListener('input', filterLanguages);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault(); search?.focus();
    }
    if (event.key === 'Escape') search?.blur();
  });

  const languageIds = {
    Telugu:'telugu', Hindi:'hindi', Tamil:'tamil', Kannada:'kannada',
    Malayalam:'malayalam', Marathi:'marathi', Bengali:'bengali',
    Punjabi:'punjabi', English:'english', 'Other languages':'other'
  };
  function safeExternalUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      return url;
    } catch { return null; }
  }
  function renderListings(sites) {
    const root = $('#listingGroups');
    if (!root) return;
    const grouped = new Map();
    Object.values(languageIds).forEach(id => grouped.set(id, []));
    (Array.isArray(sites) ? sites : []).forEach(site => {
      if (!site || site.status !== 'approved') return;
      const id = languageIds[site.language];
      const url = safeExternalUrl(site.url);
      const title = typeof site.title === 'string' ? site.title.trim().slice(0, 80) : '';
      if (!id || !url || !title) return;
      grouped.get(id).push({...site, title, url: url.href});
    });
    Object.entries(languageIds).forEach(([language, id]) => {
      const section = document.getElementById('lang-' + id);
      if (!section) return;
      const listings = grouped.get(id) || [];
      const count = section.querySelector('.group-count');
      const content = section.querySelector('.empty-listing');
      if (count) count.textContent = listings.length + (listings.length === 1 ? ' LISTING' : ' LISTINGS');
      if (!content) return;
      content.replaceChildren();
      if (!listings.length) {
        content.className = 'empty-listing';
        content.textContent = 'No verified links have been added yet.';
        return;
      }
      content.className = 'listing-cards';
      listings.forEach(site => {
        const card = document.createElement('article');
        card.className = 'listing-card';
        const title = document.createElement('h4'); title.textContent = site.title;
        const desc = document.createElement('p'); desc.textContent = typeof site.description === 'string' ? site.description.slice(0, 240) : '';
        const link = document.createElement('a');
        link.href = site.url; link.target = '_blank'; link.rel = 'noopener noreferrer nofollow';
        link.textContent = 'Visit external website ↗';
        const note = document.createElement('small'); note.textContent = 'Leaving DesiLinkHub · Third-party website';
        card.append(title, desc, link, note); content.append(card);
      });
    });
  }
  fetch('data/sites.json', {headers:{Accept:'application/json'}})
    .then(response => { if (!response.ok) throw new Error('Directory data unavailable'); return response.json(); })
    .then(data => renderListings(data.sites))
    .catch(() => {
      const root = $('#listingGroups');
      if (root) {
        const note = document.createElement('p');
        note.className = 'empty-search'; note.textContent = 'Directory listings could not be loaded right now.';
        root.prepend(note);
      }
    });
})();