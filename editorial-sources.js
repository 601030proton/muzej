(() => {
  function revealCitation(hash) {
    if (!hash) return false;

    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return false;
    }

    const target = document.getElementById(id);
    if (!target?.closest("details.muzej-sources-disclosure")) return false;

    let opened = false;
    for (let details = target.closest("details"); details; details = details.parentElement.closest("details")) {
      if (!details.open) {
        details.open = true;
        opened = true;
      }
    }

    return opened ? target : false;
  }

  function revealCurrentCitation() {
    const target = revealCitation(window.location.hash);
    if (target) target.scrollIntoView();
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (link) revealCitation(link.hash);
  });

  window.addEventListener("hashchange", revealCurrentCitation);
  revealCurrentCitation();
})();
