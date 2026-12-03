/* Shared client for the Workat public API.
 * - Renders dashboard-managed notices into #site-notice / #dynamic-announcements
 * - Exposes window.STNET_API for the blog scripts
 */
(function () {
  var API = window.STNET_API_BASE || 'https://api.stnetradio.com/api';
  window.STNET_API = API;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pick(n, lang) { return (lang === 'th' ? n.body_th || n.body_en : n.body_en || n.body_th) || ''; }
  function pickTitle(n, lang) { return (lang === 'th' ? n.title_th || n.title_en : n.title_en || n.title_th) || ''; }

  function loadStyles() {
    if (document.querySelector('link[data-notice-css]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = '/CSS/notice.css'; l.setAttribute('data-notice-css', '');
    document.head.appendChild(l);
  }

  function noticeHtml(n, lang) {
    var level = ['info', 'warning', 'critical'].indexOf(n.level) > -1 ? n.level : 'info';
    var title = pickTitle(n, lang), body = pick(n, lang);
    return '<div class="site-notice site-notice-' + level + '" role="' + (level === 'critical' ? 'alert' : 'status') + '">' +
      (title ? '<strong>' + esc(title) + '</strong>' : '') +
      (body ? '<span class="site-notice-body">' + esc(body) + '</span>' : '') + '</div>';
  }

  var isSupport = /^\/(th\/)?help(\/|$)/.test(location.pathname);

  function render(cfg) {
    var box = document.getElementById('site-notice');
    var list = document.getElementById('dynamic-announcements');
    var lang = (box && box.getAttribute('data-lang')) || (list && list.getAttribute('data-lang')) ||
      (document.documentElement.lang === 'th' ? 'th' : 'en');
    var scope = box ? box.getAttribute('data-scope') || 'site' : (isSupport ? 'support' : 'site');
    var all = cfg.notices || [];
    var pinned = all.filter(function (n) { return n.pinned && (n.scope === scope || n.scope === 'all'); });
    // Main-site pages without a #site-notice container still show pinned site/all notices.
    if (!box && pinned.length && !isSupport && document.querySelector('header')) {
      box = document.createElement('div');
      box.id = 'site-notice'; box.setAttribute('data-injected', '');
      var anchor = document.querySelector('header');
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    }
    if (box && pinned.length) {
      loadStyles();
      box.innerHTML = pinned.map(function (n) { return noticeHtml(n, lang); }).join('');
    }
    if (list) {
      // Pinned notices already shown in the banner above are not repeated in the list.
      var shown = box ? pinned : [];
      var items = all.filter(function (n) { return (n.scope === 'support' || n.scope === 'all') && shown.indexOf(n) === -1; });
      if (items.length) loadStyles();
      list.innerHTML = items.length ? '<ul>' + items.map(function (n) {
        return '<li>' + noticeHtml(n, lang) + '</li>';
      }).join('') + '</ul>' : '';
    }
  }

  // Pages that import this script always check for notices (a container is injected when there are pinned ones).
  if (document.getElementById('site-notice') || document.getElementById('dynamic-announcements') || !isSupport) {
    fetch(API + '/public/site-config', { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) { if (cfg) render(cfg); })
      .catch(function () { /* notices are optional; fail silently */ });
  }
})();
