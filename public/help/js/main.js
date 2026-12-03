// Help Center: sidebar active state, header scroll effect, mobile sidebar toggle
document.addEventListener('DOMContentLoaded', () => {
    const norm = (p) => p.replace(/index\.html$/, '');
    const here = norm(location.pathname);

    document.querySelectorAll('.sidebar .nav-link').forEach((link) => {
        const target = norm(new URL(link.getAttribute('href'), location.href).pathname);
        link.classList.toggle('active', target === here);
    });

    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        const btn = document.createElement('button');
        btn.className = 'mobile-menu-btn';
        btn.setAttribute('aria-label', 'Toggle Menu');
        btn.textContent = '☰';
        document.body.appendChild(btn);

        btn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            btn.textContent = sidebar.classList.contains('open') ? '✕' : '☰';
        });
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && !sidebar.contains(e.target) && !btn.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                btn.textContent = '☰';
            }
        });
    }
});
