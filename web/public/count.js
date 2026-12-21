/* Anonymous visit counter for calmtide.org, using GoatCounter (https://www.goatcounter.com).
 * One request per page view, sent as a tiny image so no cookie, storage or script from elsewhere is involved.
 * It sends only: the page address, the site you came from (if another one), and your screen width.
 * Nothing you enter in Calmtide is ever sent. It does nothing on any other host (local copies, tests, the desktop app),
 * and nothing when the browser asks sites not to track (Do Not Track or Global Privacy Control).
 */
(function () {
  var ENDPOINT = 'https://calmtide.goatcounter.com/count';
  if (location.hostname !== 'calmtide.org') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  if (navigator.webdriver) return;

  var lang = /[?&]lang=([a-z]{2})\b/.exec(location.search);
  var referrer = '';
  try {
    var from = new URL(document.referrer);
    // Only the other site's address, never its query string; moves within Calmtide are not referrers.
    if (from.hostname !== location.hostname) referrer = from.origin + from.pathname;
  } catch (e) {}

  var params = [
    'p=' + encodeURIComponent(location.pathname + (lang ? '?lang=' + lang[1] : '')),
    'r=' + encodeURIComponent(referrer),
    's=' + encodeURIComponent(String(window.screen.width)),
    'rnd=' + Math.random().toString(36).slice(2, 7),
  ];
  var img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.src = ENDPOINT + '?' + params.join('&');
})();
