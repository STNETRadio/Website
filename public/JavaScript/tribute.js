/* Royal tributes on the TH and EN home pages. Shown only inside their window
 * (Thailand time, UTC+7); outside every window nothing is rendered and the hero shows.
 *   queen    — Queen Mother, 14–18 Dec 2026
 *   princess — Princess Bajrakitiyabha, 26 Jan – 9 Feb 2027
 * Preview any time with ?tribute=queen or ?tribute=princess (?tribute=1 = queen). */
(function () {
  var TH = document.documentElement.lang === 'th' || /^\/th(\/|$)/.test(location.pathname);
  var TRIBUTES = {
    queen: {
      start: '2026-12-14T00:00:00+07:00', end: '2026-12-19T00:00:00+07:00', // exclusive
      img: '/img/queen-sirikit.png', wide: false,
      th: {
        alt: 'สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง',
        lines: [['sub', 'น้อมรำลึกในพระมหากรุณาธิคุณ'],
          ['title', 'สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ'], ['title', 'พระบรมราชชนนีพันปีหลวง'],
          ['sub', 'ด้วยเกล้าด้วยกระหม่อม ข้าพระพุทธเจ้า ผู้สร้างสรรค์ผลงาน และพนักงาน เอสทีเน็ตเรดิโอ ประเทศไทย'],
          ['year', '๒๔๗๕ – ๒๕๖๘']]
      },
      en: {
        alt: 'Her Majesty Queen Sirikit, the Queen Mother',
        lines: [['sub', 'In grateful remembrance of the boundless graciousness of'],
          ['title', 'Her Majesty Queen Sirikit'], ['title', 'The Queen Mother'],
          ['sub', 'With the deepest respect, the creators and staff of STNET Radio'],
          ['year', '1932 – 2025']]
      }
    },
    princess: {
      start: '2027-01-26T00:00:00+07:00', end: '2027-02-10T00:00:00+07:00',
      img: '/img/Bajrakitiyabha-Princess-Rajasarini-Siribajra.jpg', wide: true,
      th: {
        alt: 'สมเด็จพระเจ้าลูกเธอ เจ้าฟ้าพัชรกิติยาภา นเรนทิราเทพยวดี กรมหลวงราชสาริณีสิริพัชร มหาวัชรราชธิดา',
        lines: [['sub', 'น้อมรำลึกในพระมหากรุณาธิคุณ'],
          ['title', 'สมเด็จพระเจ้าลูกเธอ เจ้าฟ้าพัชรกิติยาภา'], ['title', 'นเรนทิราเทพยวดี กรมหลวงราชสาริณีสิริพัชร'], ['title', 'มหาวัชรราชธิดา'],
          ['sub', 'สำนึกในพระมหากรุณาธิคุณอันหาที่สุดมิได้'],
          ['sub', 'ด้วยเกล้าด้วยกระหม่อมข้าพระพุทธเจ้า ผู้สร้างสรรค์ผลงาน และพนักงาน เอสทีเน็ตเรดิโอ ประเทศไทย'],
          ['year', '๒๕๒๑ - ๒๕๖๙']]
      },
      en: {
        alt: 'Her Royal Highness Princess Bajrakitiyabha Narendira Debyavati, Krom Luang Rajasarini Sribajra',
        lines: [['sub', 'In grateful remembrance of the boundless graciousness of'],
          ['title', 'Princess Bajrakitiyabha Narendira Debyavati'], ['title', 'Krom Luang Rajasarini Sribajra, Mahavajrarajadhita'],
          ['sub', 'With the deepest respect, the creators and staff of STNET Radio'],
          ['year', '1978 – 2026']]
      }
    }
  };

  var m = /[?&]tribute=([a-z0-9]+)/.exec(location.search), pick = null, now = Date.now();
  if (m) pick = TRIBUTES[m[1] === '1' ? 'queen' : m[1]] || null;
  if (!pick) {
    for (var k in TRIBUTES) {
      if (now >= Date.parse(TRIBUTES[k].start) && now < Date.parse(TRIBUTES[k].end)) { pick = TRIBUTES[k]; break; }
    }
  }
  if (!pick) return;

  var c = TH ? pick.th : pick.en;
  var hide = document.createElement('style');
  hide.textContent = '.hero{display:none!important}'; // the tribute takes the top of the page
  document.head.appendChild(hide);
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/CSS/tribute.css';
  document.head.appendChild(css);

  var cap = c.lines.map(function (l) { return '<span class="qm-' + l[0] + '">' + l[1] + '</span>'; }).join('');
  var el = document.createElement('section');
  el.className = 'qm-tribute';
  el.setAttribute('aria-label', c.alt);
  el.innerHTML = '<figure><div class="qm-portrait-wrap' + (pick.wide ? ' qm-wide' : '') + '"><img class="qm-portrait" src="' +
    pick.img + '" alt="' + c.alt + '" decoding="async" fetchpriority="high"></div><figcaption>' + cap + '</figcaption></figure>';

  var anchor = document.getElementById('site-notice');
  if (anchor) anchor.parentNode.insertBefore(el, anchor.nextSibling);
  else {
    var h = document.querySelector('header');
    (h ? h.parentNode : document.body).insertBefore(el, h ? h.nextSibling : document.body.firstChild);
  }
})();
