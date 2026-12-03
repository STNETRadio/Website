/* Shared client for the Workat public API.
 * - Renders dashboard-managed notices into #site-notice / #dynamic-announcements
 * - Exposes window.STNET_API for the blog scripts
 */
(function () {
  var API = window.STNET_API_BASE || 'https://workat.stnetradio.com/api';
  window.STNET_API = API;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pick(n, lang) { return (lang === 'th' ? n.body_th || n.body_en : n.body_en || n.body_th) || ''; }
  function pickTitle(n, lang) { return (lang === 'th' ? n.title_th || n.title_en : n.title_en || n.title_th) || ''; }

  function render(cfg) {
    var box = document.getElementById('site-notice');
    var list = document.getElementById('dynamic-announcements');
    var scope = box ? box.getAttribute('data-scope') || 'site' : 'site';
    var lang = (box && box.getAttribute('data-lang')) || (list && list.getAttribute('data-lang')) ||
      (document.documentElement.lang === 'th' ? 'th' : 'en');
    var notices = (cfg.notices || []).filter(function (n) { return n.scope === scope || n.scope === 'all'; });
    if (box) {
      box.innerHTML = notices.filter(function (n) { return n.pinned; }).map(function (n) {
        return '<div class="site-notice site-notice-' + esc(n.level) + '"><strong>' + esc(pickTitle(n, lang)) + '</strong>' + esc(pick(n, lang)) + '</div>';
      }).join('');
    }
    if (list) {
      var all = (cfg.notices || []).filter(function (n) { return n.scope === 'support' || n.scope === 'all'; });
      list.innerHTML = all.length ? '<ul>' + all.map(function (n) {
        return '<li><strong>' + esc(pickTitle(n, lang)) + '</strong> — ' + esc(pick(n, lang)) + '</li>';
      }).join('') + '</ul>' : '';
    }
  }

  var hasTarget = document.getElementById('site-notice') || document.getElementById('dynamic-announcements');
  if (hasTarget) {
    fetch(API + '/public/site-config', { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) { if (cfg) render(cfg); })
      .catch(function () { /* notices are optional; fail silently */ });
  }
})();
