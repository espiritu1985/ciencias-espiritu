// root/js/fisica/fisica-logic.js

// 1. Importamos datos, componente de card e inyector de navbar
import { fisicaLessons } from './data/fisica-temas.js'; 
import { createCard } from '../components/card-component.js';
import { injectNavbar } from '../components/navbar-components.js';

document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Inyectamos el Navbar (Configuración Azul para Física)
    // setupNavbarLogic() se ejecuta automáticamente dentro de injectNavbar
    injectNavbar({
        logoText: "🧠 CIENCIAS <b>ESPÍRITU</b>",
        navGradient: "linear-gradient(135deg, #0D47A1 0%, #1976D2 100%)"
    });

    // 3. Renderizamos las lecciones de Física
    const container = document.querySelector('.lesson-cards');
    
    if (container) {
        container.innerHTML = ""; // Limpiamos
        
        fisicaLessons.forEach(lesson => {
            // Reutilizamos el componente universal
            const cardElement = createCard(lesson);
            container.appendChild(cardElement);
        });
    }

    console.log("✅ Física cargada con arquitectura v5.0");
});