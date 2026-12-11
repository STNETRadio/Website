/* Queen Mother tribute — shown only 14–18 December 2026 (Thailand time, UTC+7),
 * during the Royal Cremation ceremony. Renders on the TH and EN home pages.
 * Preview outside the window with ?tribute=1 */
(function () {
  var START = Date.parse('2026-12-14T00:00:00+07:00');
  var END = Date.parse('2026-12-19T00:00:00+07:00'); // exclusive: through the end of 18 Dec
  var now = Date.now();
  var preview = /[?&]tribute=1(&|$)/.test(location.search);
  if (!preview && (now < START || now >= END)) return;

  var th = document.documentElement.lang === 'th' || /^\/th(\/|$)/.test(location.pathname);
  var c = th ? {
    img: 'สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง',
    sub1: 'น้อมรำลึกในพระมหากรุณาธิคุณ',
    t1: 'สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ',
    t2: 'พระบรมราชชนนีพันปีหลวง',
    sub2: 'ในโอกาสพระราชพิธีถวายพระเพลิงพระบรมศพ',
    sub3: 'ด้วยเกล้าด้วยกระหม่อม ข้าพระพุทธเจ้า ผู้สร้างสรรค์ผลงาน และพนักงาน เอสทีเน็ตเรดิโอ ประเทศไทย',
    year: '๒๔๗๕ – ๒๕๖๘'
  } : {
    img: 'Her Majesty Queen Sirikit, the Queen Mother',
    sub1: 'In grateful remembrance of the boundless graciousness of',
    t1: 'Her Majesty Queen Sirikit',
    t2: 'The Queen Mother',
    sub2: 'On the occasion of the Royal Cremation Ceremony',
    sub3: 'With the deepest respect, the creators and staff of STNET Radio',
    year: '1932 – 2025'
  };

  // Hide the standing Princess tribute (Thai home) while the Queen Mother tribute is shown.
  var other = document.querySelector('.queen-tribute');
  if (other) other.hidden = true;
  var hide = document.createElement('style');
  hide.textContent = '.queen-tribute{display:none!important}';
  document.head.appendChild(hide);

  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/CSS/tribute.css';
  document.head.appendChild(css);

  var el = document.createElement('section');
  el.className = 'qm-tribute';
  el.setAttribute('aria-label', c.t1 + ' ' + c.t2);
  el.innerHTML =
    '<figure><div class="qm-portrait-wrap"><img class="qm-portrait" src="/img/queen-sirikit.png" alt="' + c.img +
    '" decoding="async" fetchpriority="high"></div><figcaption>' +
    '<span class="qm-sub">' + c.sub1 + '</span>' +
    '<span class="qm-title">' + c.t1 + '</span>' +
    '<span class="qm-title">' + c.t2 + '</span>' +
    '<span class="qm-sub">' + c.sub2 + '</span>' +
    '<span class="qm-sub">' + c.sub3 + '</span>' +
    '<span class="qm-year">' + c.year + '</span></figcaption></figure>';

  var anchor = document.getElementById('site-notice');
  if (anchor) anchor.parentNode.insertBefore(el, anchor.nextSibling);
  else {
    var h = document.querySelector('header');
    (h ? h.parentNode : document.body).insertBefore(el, h ? h.nextSibling : document.body.firstChild);
  }
})();
