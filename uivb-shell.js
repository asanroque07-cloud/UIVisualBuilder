/* UIVisualBuilder studio shell: one theme choice for the designer and every studio. */
(function () {
  var KEY = 'uivb:theme';

  function stored() {
    try {
      var t = localStorage.getItem(KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function paint(theme) {
    document.documentElement.dataset.theme = theme;
    var buttons = document.querySelectorAll('[data-uivb-theme]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      buttons[i].setAttribute('title', theme === 'dark' ? 'Light theme' : 'Dark theme');
    }
  }

  paint(stored());

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-uivb-theme]');
    if (!btn) return;
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    paint(next);
    try { localStorage.setItem(KEY, next); } catch (_) {}
  });

  // Keep studios in step when the theme changes in another tab.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && (e.newValue === 'dark' || e.newValue === 'light')) paint(e.newValue);
  });
})();
