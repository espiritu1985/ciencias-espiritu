// root/js/components/navbar-logic.js

export function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    if (!menuBtn || !navMenu) return;

    menuBtn.onclick = (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
    };

    document.onclick = (e) => {
        if (!navMenu.contains(e.target) && e.target !== menuBtn) {
            navMenu.classList.remove('active');
        }
    };
}

export function activateCurrentLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Si el archivo actual está en el href, es el link activo
        if (currentPath.includes(href.split('/').pop())) {
            link.classList.add('active');
        }
        // Caso especial para la raíz / o index.html
        if ((currentPath.endsWith('/') || currentPath.includes('index.html')) && href.includes('index.html')) {
            link.classList.add('active');
        }
    });
}