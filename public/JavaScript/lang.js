/* Language dropdown (footer) + first-visit language suggestion.
 *
 * The suggestion is based on the visitor's country as resolved by the server
 * from the connecting IP address (GET /api/public/geo). The device's own
 * location services are never used. Thai-speaking country (TH) -> Thai,
 * everywhere else -> English. The popup is shown at most once: choosing a
 * button stores the preference; the close button only hides it for the session. */
(function () {
  'use strict';
  var KEY = 'stnet_lang_pref';
  var API = window.STNET_API_BASE || 'https://api.stnetradio.com/api';
  var box = document.querySelector('.footer-lang');
  if (!box) return;

  function get(k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* private mode */ } }

  var pageLang = (document.documentElement.lang || 'en').toLowerCase().indexOf('th') === 0 ? 'th' : 'en';
  var alt = box.getAttribute('data-alt') || (pageLang === 'th' ? '/' : '/th/');

  /* ---- dropdown behaviour ---- */
  document.addEventListener('click', function (e) { if (box.open && !box.contains(e.target)) box.open = false; });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.open) { box.open = false; box.querySelector('summary').focus(); }
  });
  box.addEventListener('focusout', function (e) { if (box.open && e.relatedTarget && !box.contains(e.relatedTarget)) box.open = false; });
  var link = box.querySelector('a[data-set-lang]');
  if (link) link.addEventListener('click', function () { set(KEY, link.getAttribute('data-set-lang')); });

  /* ---- first-visit suggestion ---- */
  if (get(KEY) || get(KEY + '_closed', true)) return;

  var T = {
    th: {
      title: 'คุณต้องการใช้ภาษาไทยหรือไม่',
      body: function (c) { return 'คุณกำลังอยู่ในประเทศ' + (c ? ' ' + c + ' ' : ' ') + 'คุณต้องการใช้ภาษาไทยอยู่หรือไม่'; },
      yes: 'เปลี่ยนเป็นภาษาไทย', no: 'ใช้ภาษานี้ต่อ', close: 'ปิด'
    },
    en: {
      title: 'Would you like to use English?',
      body: function (c) { return 'You appear to be visiting from ' + (c || 'another country') + '. Would you like to view this site in English?'; },
      yes: 'Switch to English', no: 'Keep this language', close: 'Close'
    }
  };

  function countryName(code, lang) {
    try { return new Intl.DisplayNames([lang], { type: 'region' }).of(code); } catch (e) { return code; }
  }

  function show(country, want) {
    var t = T[want], prev = document.activeElement;
    var wrap = document.createElement('div');
    wrap.className = 'lang-popup';
    wrap.lang = want;
    wrap.innerHTML =
      '<div class="lang-popup__card" role="dialog" aria-modal="true" aria-labelledby="lp-title" aria-describedby="lp-body">' +
      '<button type="button" class="lang-popup__x" aria-label="' + t.close + '">&times;</button>' +
      '<h1 id="lp-title"></h1><p id="lp-body"></p>' +
      '<div class="lang-popup__actions"><button type="button" class="lp-yes"></button><button type="button" class="lp-no"></button></div></div>';
    wrap.querySelector('h1').textContent = t.title;
    wrap.querySelector('p').textContent = t.body(countryName(country, want));
    wrap.querySelector('.lp-yes').textContent = t.yes;
    wrap.querySelector('.lp-no').textContent = t.no;
    document.body.appendChild(wrap);
    var yes = wrap.querySelector('.lp-yes');
    requestAnimationFrame(function () { wrap.classList.add('is-open'); yes.focus(); });

    function close(restore) {
      wrap.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { wrap.remove(); }, 200);
      if (restore && prev && prev.focus) prev.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { set(KEY + '_closed', '1', true); close(true); }
      if (e.key === 'Tab') { /* keep focus inside the dialog */
        var f = wrap.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    wrap.querySelector('.lang-popup__x').addEventListener('click', function () { set(KEY + '_closed', '1', true); close(true); });
    wrap.addEventListener('click', function (e) { if (e.target === wrap) { set(KEY + '_closed', '1', true); close(true); } });
    wrap.querySelector('.lp-no').addEventListener('click', function () { set(KEY, pageLang); close(true); });
    yes.addEventListener('click', function () { set(KEY, want); window.location.href = alt; });
  }

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 4000);
  fetch(API + '/public/geo', { cache: 'no-store', credentials: 'omit', signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      clearTimeout(timer);
      var cc = d && typeof d.country === 'string' && /^[A-Z]{2}$/.test(d.country) ? d.country : null;
      if (!cc) return;
      var want = cc === 'TH' ? 'th' : 'en';
      if (want !== pageLang) show(cc, want);
    })
    .catch(function () { /* offline / blocked: no suggestion */ });
})();
