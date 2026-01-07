// root/js/components/lesson-renderer.js

import { createSidebar } from './sidebar-component.js';
import { createDynamicSection } from './section-component.js';

/**
 * Orquestador principal que renderiza una lección completa.
 * @param {HTMLElement} container - El elemento donde se inyectará la lección.
 * @param {Object} config - Objeto con títulos, categorías y colores (ej. snConfig).
 * @param {Array} dataArray - Array con todos los objetos de contenido (ej. sistemaNerviosoData).
 */
export function renderFullLesson(container, config, dataArray) {
    if (!container) return;

    // 1. Limpiamos el contenedor por si acaso
    container.innerHTML = '';

    // 2. Creamos el wrapper principal del layout
    const wrapper = document.createElement('div');
    wrapper.className = 'lesson-wrapper';

    // 3. Generamos el Sidebar (solo con los items tipo 'section')
    const sidebarItems = dataArray.filter(item => item.typeContent === 'section');
    const sidebarElement = createSidebar(sidebarItems);
    wrapper.appendChild(sidebarElement);

    // 4. Creamos el área de contenido
    const sectionsArea = document.createElement('div');
    sectionsArea.className = 'sections-area';

    // 5. Inyectamos cada sección del array
    dataArray.forEach(item => {
        const sectionElement = createDynamicSection(item);
        sectionsArea.appendChild(sectionElement);
    });

    // 6. Ensamblaje final
    wrapper.appendChild(sectionsArea);
    container.appendChild(wrapper);
    
    // Opcional: Cambiar el título de la pestaña del navegador
    document.title = `${config.titulo} | Ciencias Espíritu`;
}