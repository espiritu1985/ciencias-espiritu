// root/js/main.js
import { disciplinas } from './data/index-disciplinas.js';
import { createCard } from './components/card-component.js';
import { injectNavbar } from './components/navbar-components.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectar Navbar
    injectNavbar({
        logoText: "🧠 CIENCIAS <b>ESPÍRITU</b>",
        navGradient: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)"
    });

    // 2. Renderizar Cards usando el módulo de datos
    const container = document.querySelector('.discipline-cards');
    if (container) {
        container.innerHTML = ""; 
        disciplinas.forEach(item => {
            const cardElement = createCard(item);
            container.appendChild(cardElement);
        });
    }
});