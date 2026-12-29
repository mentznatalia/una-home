/* Una Home cookie consent banner. Works with Google Consent Mode and Google Tag Manager.
   The consent defaults (all denied) are set by an inline script in each page's <head>,
   before Tag Manager loads. This file shows the banner and records the visitor's choice. */
(function () {
  var KEY = 'unahome_consent';
  var YEAR = 365 * 24 * 60 * 60 * 1000;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function stored() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.choice && Date.now() - s.ts < YEAR) return s;
    } catch (e) {}
    return null;
  }
  function save(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, ts: Date.now() })); } catch (e) {}
  }
  function clearAnalyticsCookies() {
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host, '.' + parts.slice(-2).join('.')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0 || name.indexOf('_gid') === 0 || name.indexOf('_gat') === 0) {
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }
  function apply(choice) {
    gtag('consent', 'update', { analytics_storage: choice === 'granted' ? 'granted' : 'denied' });
    window.dataLayer.push({ event: 'cookie_consent_' + (choice === 'granted' ? 'accepted' : 'rejected') });
    if (choice !== 'granted') clearAnalyticsCookies();
  }

  var banner;
  function hide() { if (banner) { banner.remove(); banner = null; } }
  function decide(choice) { save(choice); apply(choice); hide(); }

  function show() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<div class="cookie-text"><strong>Cookies</strong>' +
      '<p>We would like to use analytics cookies to understand how this website is used and improve it. ' +
      'They are only set if you accept. See our <a href="privacy.html">privacy notice</a>.</p></div>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn btn-ghost-dark" data-choice="denied">Reject</button>' +
      '<button type="button" class="btn btn-primary" data-choice="granted">Accept</button></div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-choice]');
      if (b) decide(b.getAttribute('data-choice'));
    });
    document.body.appendChild(banner);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); show(); }
  });

  document.addEventListener('DOMContentLoaded', function () { if (!stored()) show(); });
})();
