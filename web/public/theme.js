/* Day and night view, and the share button, for the plain pages (guides, privacy).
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

  // Moving scenery: the same choice as in the app (src/lib/motion.ts).
  var MOTION = 'calmtide-motion';
  var still = false;
  try {
    still = localStorage.getItem(MOTION) === 'off';
  } catch (e) {}
  function applyMotion() {
    root.setAttribute('data-motion', still ? 'off' : 'on');
    // A device that asks for less motion already gets a still page, so there is nothing to switch.
    var needed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var buttons = document.querySelectorAll('[data-motion-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].hidden = !needed;
      buttons[i].textContent = buttons[i].getAttribute(still ? 'data-move' : 'data-still');
    }
  }

  applyMotion();
  document.addEventListener('DOMContentLoaded', applyMotion);
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  // Coming back with the Back button, after changing the view in the app.
  window.addEventListener('pageshow', apply);
  // "Share this guide": the phone's own share sheet where there is one, otherwise the link is copied.
  function copy(text) {
    var box = document.createElement('textarea');
    box.value = text;
    box.style.position = 'fixed';
    box.style.opacity = '0';
    document.body.appendChild(box);
    box.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(box);
    return ok;
  }
  function share(button) {
    var link = document.querySelector('link[rel=canonical]');
    var url = link ? link.href : location.href;
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
      return;
    }
    var done = function () {
      var label = button.textContent;
      button.textContent = button.getAttribute('data-copied');
      setTimeout(function () {
        button.textContent = label;
      }, 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () {
        if (copy(url)) done();
      });
    } else if (copy(url)) done();
  }
  document.addEventListener('DOMContentLoaded', function () {
    var shares = document.querySelectorAll('[data-share]');
    for (var i = 0; i < shares.length; i++) shares[i].hidden = false;
  });

  document.addEventListener('click', function (event) {
    var shareButton = event.target.closest ? event.target.closest('[data-share]') : null;
    if (shareButton) return share(shareButton);
    if (event.target.closest && event.target.closest('[data-motion-toggle]')) {
      still = !still;
      try {
        if (still) localStorage.setItem(MOTION, 'off');
        else localStorage.removeItem(MOTION);
      } catch (e) {}
      return applyMotion();
    }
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
