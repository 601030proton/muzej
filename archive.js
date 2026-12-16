(() => {
  const archive = document.getElementById('archive');
  if (!archive) return;

  const disclosure = archive.querySelector('details');
  const status = archive.querySelector('#archive-status');
  const input = archive.querySelector('#archive-search');
  const count = archive.querySelector('.archive-count');

  if (disclosure) {
    for (const link of document.querySelectorAll('a[href="#archive"], a[href="./#archive"]')) {
      link.addEventListener('click', () => { disclosure.open = true; });
    }
    const openFromHash = () => {
      if (location.hash === '#archive') disclosure.open = true;
    };
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }

  const normalize = (text) => text.toLowerCase().replaceAll('đ', 'd')
    .normalize('NFD').replace(/\p{M}/gu, '');

  function initSearch() {
    const groups = [...archive.querySelectorAll('.archive-group')].map((group) => ({
      group,
      entries: [...group.querySelectorAll('.archive-entry')].map((entry) => ({
        entry,
        text: normalize([entry.textContent, entry.dataset.search, group.querySelector('h3').textContent].join(' ')),
      })),
    }));
    const total = groups.reduce((sum, {entries}) => sum + entries.length, 0);
    count.textContent = total + (total === 1 ? ' story' : ' stories');
    input.disabled = false;
    const filter = () => {
      const query = normalize(input.value.trim());
      const words = query ? query.split(/\s+/) : [];
      let matches = 0;
      for (const {group, entries} of groups) {
        let groupMatches = 0;
        for (const {entry, text} of entries) {
          entry.hidden = !words.every((word) => text.includes(word));
          groupMatches += Number(!entry.hidden);
        }
        group.hidden = groupMatches === 0;
        matches += groupMatches;
      }
      status.textContent = query ? matches + (matches === 1 ? ' story found' : ' stories found') : '';
    };
    input.addEventListener('input', filter);
    filter();
  }

  const destination = archive.querySelector('[data-archive-entries]');
  if (!destination) {
    initSearch();
    return;
  }

  // Keep the homepage as the source for entries on both pages.
  status.textContent = "Loading stories…";
  fetch('./')
    .then((response) => {
      if (!response.ok) throw new Error('Archive unavailable');
      return response.text();
    })
    .then((markup) => {
      const source = new DOMParser().parseFromString(markup, 'text/html');
      const groups = [...source.querySelectorAll('#archive .archive-group')];
      if (!groups.length) throw new Error('Archive entries unavailable');
      destination.replaceChildren(...groups);
      initSearch();
    })
    .catch(() => {
      status.textContent = 'The archive could not load. ';
      const link = document.createElement('a');
      link.href = './#archive';
      link.textContent = 'Browse the homepage archive.';
      status.append(link);
    });
})();
