// root/js/quimica/quimica-logic.js
import { quimicaLessons } from './data/quimica-temas.js'; 
import { createCard } from '../components/card-component.js';
import { injectNavbar } from '../components/navbar-components.js';

document.addEventListener('DOMContentLoaded', () => {
    
    // Inyectamos Navbar con estilo de Química
    injectNavbar({
        logoText: "🧠 CIENCIAS <b>ESPÍRITU</b>",
        navGradient: "linear-gradient(135deg, #E65100 0%, #FF9800 100%)"
    });

    const container = document.querySelector('.lesson-cards');
    
    if (container) {
        container.innerHTML = "";
        quimicaLessons.forEach(lesson => {
            const cardElement = createCard(lesson);
            container.appendChild(cardElement);
        });
    }

    console.log("✅ Química (v6.0) lista.");
});