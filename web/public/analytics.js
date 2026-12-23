/* Google Analytics (GA4) for calmtide.org, loaded only after the visitor accepts it.
 * On the first visit a small banner asks; the answer is kept in this browser (localStorage) and can be changed with the
 * button on the privacy page. Nothing runs on any other host (local copies, tests, the desktop app), and nothing is asked
 * or loaded when the browser sends Do Not Track or Global Privacy Control. Google signals and ad personalisation are off.
 */
(function () {
  var ID = 'G-EMF60QHHQW';
  var KEY = 'calmtide-analytics';
  if (location.hostname !== 'calmtide.org') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

  var TEXT = {
    en: {
      msg: 'Calmtide would like to use Google Analytics cookies to count visits. Nothing you enter is ever sent.',
      yes: 'Accept',
      no: 'Decline',
      more: 'Privacy',
      page: '/privacy.html',
    },
    ar: {
      msg: 'يودّ Calmtide استخدام ملفات تعريف الارتباط من Google Analytics لعدّ الزيارات. لا يُرسل أي شيء تكتبه أبدًا.',
      yes: 'موافق',
      no: 'رفض',
      more: 'الخصوصية',
      page: '/privacy-ar.html',
    },
    es: {
      msg: 'Calmtide quiere usar cookies de Google Analytics para contar las visitas. Nada de lo que escribes se envía nunca.',
      yes: 'Aceptar',
      no: 'Rechazar',
      more: 'Privacidad',
      page: '/privacy-es.html',
    },
    fr: {
      msg: "Calmtide souhaite utiliser les cookies de Google Analytics pour compter les visites. Rien de ce que vous saisissez n'est jamais envoyé.",
      yes: 'Accepter',
      no: 'Refuser',
      more: 'Confidentialité',
      page: '/privacy-fr.html',
    },
  };

  function choice() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }
  function remember(value) {
    try {
      if (value) localStorage.setItem(KEY, value);
      else localStorage.removeItem(KEY);
    } catch (e) {}
  }

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  // Removes Google Analytics' cookies after someone withdraws consent.
  function forget() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        ['', '; domain=calmtide.org', '; domain=.calmtide.org'].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function lang() {
    var l = (document.documentElement.lang || 'en').slice(0, 2);
    return TEXT[l] ? l : 'en';
  }

  var banner = null;
  // Keeps the page clear of the banner, so it never lies on top of a button: the app gets shorter, a long page
  // can be scrolled further.
  function makeRoom() {
    var room = banner ? Math.ceil(banner.offsetHeight) + 24 + 'px' : '';
    document.body.style.paddingBottom = room;
    document.documentElement.style.setProperty('--ask-room', room || '0px'); // read by the app's own height (styles.css)
  }
  function style(el, rules) {
    for (var k in rules) el.style[k] = rules[k];
  }
  function button(label, primary, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    style(b, {
      font: 'inherit',
      fontWeight: '600',
      padding: '8px 18px',
      borderRadius: '999px',
      cursor: 'pointer',
      border: '1px solid #7fd1c7',
      background: primary ? '#7fd1c7' : 'transparent',
      color: primary ? '#10151c' : '#e6ecf2',
    });
    b.addEventListener('click', onClick);
    return b;
  }
  function ask() {
    if (banner) return;
    var l = lang();
    var t = TEXT[l];
    banner = document.createElement('div');
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t.more);
    banner.dir = l === 'ar' ? 'rtl' : 'ltr';
    banner.lang = l;
    style(banner, {
      position: 'fixed',
      left: '12px',
      right: '12px',
      bottom: '12px',
      zIndex: '2147483647',
      maxWidth: '640px',
      margin: '0 auto',
      padding: '14px 16px',
      borderRadius: '14px',
      background: '#1b222c',
      color: '#e6ecf2',
      border: '1px solid #2c3644',
      boxShadow: '0 6px 24px rgba(0,0,0,0.35)',
      font: '15px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: '10px 14px',
    });
    var p = document.createElement('p');
    style(p, { margin: '0', flex: '1 1 260px' });
    p.textContent = t.msg + ' ';
    var a = document.createElement('a');
    a.href = t.page;
    a.textContent = t.more;
    style(a, { color: '#7fd1c7' });
    p.appendChild(a);
    var actions = document.createElement('div');
    style(actions, { display: 'flex', gap: '8px' });
    actions.appendChild(
      button(t.no, false, function () {
        var had = choice() === 'yes';
        remember('no');
        close();
        if (had) {
          forget();
          location.reload();
        }
      }),
    );
    actions.appendChild(
      button(t.yes, true, function () {
        remember('yes');
        close();
        load();
      }),
    );
    banner.appendChild(p);
    banner.appendChild(actions);
    document.body.appendChild(banner);
    makeRoom();
  }
  function close() {
    if (banner) banner.remove();
    banner = null;
    makeRoom();
  }

  function start() {
    // The privacy page has a button for changing the answer later.
    var change = document.getElementById('analytics-choice');
    if (change) change.addEventListener('click', ask);
    var c = choice();
    if (c === 'yes') load();
    else if (c !== 'no') ask();
    window.addEventListener('resize', makeRoom);
    // The app picks its language after loading (from the address, a saved setting or the browser); follow it.
    new MutationObserver(function () {
      if (banner && banner.lang !== lang()) {
        close();
        ask();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  // Wait for the page (and the app's language choice) before asking.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
