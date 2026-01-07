// root/js/components/activity-logic.js

/**
 * Inicializa la lógica de arrastrar y soltar para una actividad específica.
 * @param {HTMLElement} container - El contenedor .interactive-activity-card de la sección.
 */
export function initActivityLogic(container) {
    if (!container) return;

    const draggables = container.querySelectorAll('.draggable');
    const dropZones = container.querySelectorAll('.drop-zone');
    const checkBtn = container.querySelector('.btn-check-activity');
    const resetBtn = container.querySelector('.btn-reset-activity');

    // --- LÓGICA DE DRAG & DROP ---
    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', () => {
            draggable.classList.add('dragging');
        });

        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
        });
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('hover');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('hover');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('hover');
            const draggingItem = container.querySelector('.dragging');
            
            // Si la zona ya tiene un hijo, lo devolvemos a la columna de conceptos
            if (zone.children.length > 1) { // 1 por el placeholder
                const currentItem = zone.querySelector('.item-card');
                if (currentItem) container.querySelector('.concepts').appendChild(currentItem);
            }

            zone.appendChild(draggingItem);
            zone.querySelector('.placeholder').style.display = 'none';
        });
    });

    // --- VERIFICACIÓN DE RESULTADOS ---
    checkBtn.addEventListener('click', () => {
        let score = 0;
        const total = dropZones.length;

        dropZones.forEach(zone => {
            const droppedItem = zone.querySelector('.item-card');
            const targetId = zone.getAttribute('data-target-id');

            if (droppedItem) {
                const itemId = droppedItem.getAttribute('data-id');
                if (itemId === targetId) {
                    zone.style.borderColor = '#4CAF50'; // Verde éxito
                    zone.style.backgroundColor = '#e8f5e9';
                    score++;
                } else {
                    zone.style.borderColor = '#f44336'; // Rojo error
                    zone.style.backgroundColor = '#ffebee';
                }
            }
        });

        alert(`Has logrado ${score} de ${total} aciertos.`);
    });

    // --- REINICIAR ACTIVIDAD ---
    resetBtn.addEventListener('click', () => {
        const conceptsColumn = container.querySelector('.concepts');
        dropZones.forEach(zone => {
            const item = zone.querySelector('.item-card');
            if (item) conceptsColumn.appendChild(item);
            zone.querySelector('.placeholder').style.display = 'block';
            zone.style.borderColor = '#ccc';
            zone.style.backgroundColor = 'white';
        });
    });
}