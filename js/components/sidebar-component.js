// root/js/components/sidebar-component.js

export function createSidebar(items) {
    const aside = document.createElement('aside');
    aside.className = 'lesson-sidebar';

    const menuHTML = items.map(item => `
        <li>
            <a href="#${item.id}" class="sidebar-link">${item.title}</a>
        </li>
    `).join('');

    aside.innerHTML = `
        <h3 class="sidebar-title">Índice</h3>
        <ul class="sidebar-menu">
            ${menuHTML}
        </ul>
    `;

    return aside;
}