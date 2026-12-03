// Simple script to handle navigation active states and mobile menu
document.addEventListener('DOMContentLoaded', () => {
    // Active Link Logic
    const links = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Handle relative paths by checking if the href ends with the current filename
        if (linkHref === currentPath || linkHref.endsWith('/' + currentPath)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile Menu Logic
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        const mobileBtn = document.createElement('button');
        mobileBtn.className = 'mobile-menu-btn';
        mobileBtn.setAttribute('aria-label', 'Toggle Menu');
        mobileBtn.innerHTML = '☰'; // Simple hamburger icon
        document.body.appendChild(mobileBtn);

        mobileBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            mobileBtn.innerHTML = sidebar.classList.contains('open') ? '✕' : '☰';
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 &&
                !sidebar.contains(e.target) &&
                !mobileBtn.contains(e.target) &&
                sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                mobileBtn.innerHTML = '☰';
            }
        });
    }
});
