// root/js/biologia/sistema-nervioso-logic.js

// 1. Importación de datos maestros
import { snConfig, sistemaNerviosoData } from './data/sistema-nervioso-data.js';

// 2. Importación de componentes de UI
import { injectNavbar } from '../components/navbar-components.js';
import { createSidebar } from '../components/sidebar-component.js';
import { createDynamicSection } from '../components/section-component.js';

document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * INYECCIÓN DEL NAVBAR
     * Usamos snConfig para que el gradiente y el título 
     * coincidan siempre con la materia (Biología).
     */
    injectNavbar({
        logoText: `🧠 CIENCIAS <b>ESPÍRITU</b>`,
        navGradient: snConfig.gradient, // Viene de tu objeto snConfig
        mode: "lesson"                  // Activa botones: Inicio y Temas
    });

    // 3. Selección del contenedor principal en el HTML
    const mainContainer = document.getElementById('main-content-injector');
    if (!mainContainer) {
        console.error("❌ No se encontró el contenedor 'main-content-injector'");
        return;
    }

    /**
     * CREACIÓN DEL LAYOUT DE LECCIÓN
     * Creamos el wrapper que contendrá el Sidebar (15%) y las Secciones (85%)
     */
    const wrapper = document.createElement('div');
    wrapper.className = 'lesson-wrapper';

    /**
     * SIDEBAR INTELIGENTE (15%)
     * Filtramos sistemaNerviosoData para que el Sidebar SOLO 
     * muestre las secciones que no son 'main' (el H1 no va en el índice).
     */
    const temasParaSidebar = sistemaNerviosoData.filter(item => item.typeContent === 'section');
    const sidebarElement = createSidebar(temasParaSidebar);
    wrapper.appendChild(sidebarElement);

    /**
     * ÁREA DE CONTENIDO (85%)
     * Iteramos sobre TODO el array para renderizar el H1 (main) 
     * y todos los H2 (sections).
     */
    const sectionsArea = document.createElement('div');
    sectionsArea.className = 'sections-area';
    
    sistemaNerviosoData.forEach(item => {
        // createDynamicSection generará H1 o H2 según el typeContent
        const sectionElement = createDynamicSection(item);
        sectionsArea.appendChild(sectionElement);
    });

    // 4. ENSAMBLE FINAL
    wrapper.appendChild(sectionsArea);
    mainContainer.appendChild(wrapper);

    console.log("🚀 Lección 'Sistema Nervioso' renderizada con éxito (v7.3).");
});