/* Day and night view for the plain pages (guides, privacy).
 * The choice is shared with the app and kept in this browser only. Without this file the pages stay in night view.
 */
(function () {
  var KEY = 'calmtide-theme';
  var root = document.documentElement;

  function saved() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function shown() {
    var choice = saved();
    if (choice === 'light') return 'light';
    if (choice === 'system') return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    return 'dark';
  }

  function apply() {
    var theme = shown();
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f1ea' : '#10151c');
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      var label = buttons[i].getAttribute(theme === 'light' ? 'data-night' : 'data-day');
      buttons[i].hidden = false;
      buttons[i].setAttribute('aria-label', label);
      buttons[i].setAttribute('title', label);
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
  // Coming back with the Back button, after changing the view in the app.
  window.addEventListener('pageshow', apply);
  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('[data-theme-toggle]') : null;
    if (!button) return;
    var next = shown() === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(KEY, next);
      apply();
    } catch (e) {
      root.setAttribute('data-theme', next);
    }
  });
})();
