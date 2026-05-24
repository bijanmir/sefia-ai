(function () {
  var root = document.documentElement;
  var btn = document.querySelector('[data-theme-toggle]');
  var meta = document.querySelector('meta[name="theme-color"][data-dynamic]');

  function applyMeta(theme) {
    if (!meta) return;
    meta.setAttribute('content', theme === 'dark' ? '#0d0d10' : '#ffffff');
  }

  function updateButton() {
    if (!btn) return;
    var theme = root.dataset.theme;
    var nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    btn.setAttribute('aria-label', nextLabel);
    btn.setAttribute('title', nextLabel);
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  applyMeta(root.dataset.theme);
  updateButton();

  if (btn) {
    btn.addEventListener('click', function () {
      var current = root.dataset.theme;
      var next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('sefia-theme', next); } catch (e) {}
      applyMeta(next);
      updateButton();
    });
  }

  // Follow system changes only if the user hasn't picked a theme manually.
  var mql = window.matchMedia('(prefers-color-scheme: dark)');
  var listener = function (e) {
    var stored;
    try { stored = localStorage.getItem('sefia-theme'); } catch (err) {}
    if (stored) return;
    var next = e.matches ? 'dark' : 'light';
    root.dataset.theme = next;
    applyMeta(next);
    updateButton();
  };
  if (mql.addEventListener) mql.addEventListener('change', listener);
  else if (mql.addListener) mql.addListener(listener);
})();
