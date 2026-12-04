/* Blog client. Clean permalinks: /blog/<slug> (EN) and /th/blog/<slug> (TH).
 * The static host rewrites /blog/:slug -> /blog/_post/ (see public/_redirects). */
(function () {
  var lang = document.documentElement.lang === 'th' ? 'th' : 'en';
  var base = lang === 'th' ? '/th/blog/' : '/blog/';
  var API = window.STNET_API || 'https://api.stnetradio.com/api';
  var T = lang === 'th'
    ? { empty: 'ยังไม่มีบทความ', err: 'ไม่สามารถโหลดบทความได้ในขณะนี้', nf: 'ไม่พบบทความนี้', back: '← กลับไปที่บล็อก', locale: 'th-TH' }
    : { empty: 'No posts yet.', err: 'Unable to load posts right now.', nf: 'This post could not be found.', back: '← Back to Blog', locale: 'en-GB' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(d) { try { return new Date(d).toLocaleDateString(T.locale, { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return ''; } }
  function safeImg(u) { return /^https:\/\//i.test(u || '') ? u : ''; }

  var listEl = document.getElementById('blog-list');
  if (listEl) {
    fetch(API + '/public/blog?lang=' + lang)
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        var posts = d.posts || [];
        if (!posts.length) { listEl.innerHTML = '<p class="blog-empty">' + T.empty + '</p>'; return; }
        listEl.innerHTML = posts.map(function (p) {
          var img = safeImg(p.cover_url);
          return '<article class="blog-card">' +
            (img ? '<a class="blog-cover" href="' + base + encodeURIComponent(p.slug) + '"><img src="' + esc(img) + '" alt="" loading="lazy"></a>' : '') +
            '<div class="blog-card-body"><time datetime="' + esc(p.published_at) + '">' + esc(fmt(p.published_at)) + '</time>' +
            '<h2><a href="' + base + encodeURIComponent(p.slug) + '">' + esc(p.title) + '</a></h2>' +
            '<p>' + esc(p.excerpt || '') + '</p></div></article>';
        }).join('');
        var cards = listEl.querySelectorAll('.blog-card');
        if ('IntersectionObserver' in window) {
          var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
          }, { threshold: 0.12 });
          cards.forEach(function (c) { io.observe(c); });
        } else { cards.forEach(function (c) { c.classList.add('visible'); }); }
      })
      .catch(function () { listEl.innerHTML = '<p class="blog-empty">' + T.err + '</p>'; });
  }

  var postEl = document.getElementById('blog-post');
  if (postEl) {
    var parts = location.pathname.replace(/\/+$/, '').split('/');
    var slug = decodeURIComponent(parts[parts.length - 1] || '');
    if (slug === 'index.html') { location.replace(base); return; }
    if (!slug || slug === 'post.html' || slug === '_post') { postEl.innerHTML = '<p class="blog-empty">' + T.nf + '</p>'; return; }
    fetch(API + '/public/blog/' + encodeURIComponent(slug) + '?lang=' + lang)
      .then(function (r) { if (r.status === 404) { throw 404; } if (!r.ok) throw 0; return r.json(); })
      .then(function (p) {
        document.title = p.title + ' | STNET Radio';
        var img = safeImg(p.cover_url);
        // p.html is rendered and escaped server-side by the Worker; it contains no raw user HTML.
        postEl.innerHTML =
          '<a class="blog-back" href="' + base + '">' + T.back + '</a>' +
          '<h1>' + esc(p.title) + '</h1>' +
          '<div class="blog-meta"><time datetime="' + esc(p.published_at) + '">' + esc(fmt(p.published_at)) + '</time>' +
          (p.author ? ' · ' + esc(p.author) : '') + '</div>' +
          (img ? '<img class="blog-hero" src="' + esc(img) + '" alt="">' : '') +
          '<div class="blog-body">' + p.html + '</div>';
      })
      .catch(function (e) { postEl.innerHTML = '<p class="blog-empty">' + (e === 404 ? T.nf : T.err) + '</p>'; });
  }
})();
