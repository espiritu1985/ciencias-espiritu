// root/js/biologia/biologia-logic.js
import { biologiaLessons } from './data/biologia-temas.js';
import { createCard } from '../components/card-component.js';
import { injectNavbar } from '../components/navbar-components.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectamos Navbar (Con el degradado verde de Biología)
    injectNavbar({
        navGradient: "linear-gradient(135deg, #1B5E20 0%, #43A047 100%)"
    });

    // 2. Renderizamos las lecciones
    const container = document.querySelector('.lesson-cards');
    if (container) {
        container.innerHTML = "";
        biologiaLessons.forEach(lesson => {
            const cardElement = createCard(lesson);
            container.appendChild(cardElement);
        });
    }
});