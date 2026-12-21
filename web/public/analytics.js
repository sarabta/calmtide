/* Google Analytics (GA4) for calmtide.org.
 * Loads Google's tag only on calmtide.org, so local copies, tests and the desktop app send nothing.
 * It is also skipped when the browser asks sites not to track (Do Not Track or Global Privacy Control).
 * Google signals and ad personalisation are switched off. Nothing anyone enters in Calmtide is ever sent.
 */
(function () {
  var ID = 'G-EMF60QHHQW';
  if (!/^G-[A-Z0-9]+$/.test(ID)) return;
  if (location.hostname !== 'calmtide.org') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
