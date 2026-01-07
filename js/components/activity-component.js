// root/js/components/activity-component.js

export function createActivityComponent(evaluationData) {
    if (!evaluationData || typeof evaluationData !== 'object') return '';

    const { tipo, instrucciones, data } = evaluationData;

    // Mezclamos las respuestas para que no aparezcan alineadas con los conceptos
    const shuffledAnswers = [...data].sort(() => Math.random() - 0.5);

    return `
        <div class="interactive-activity-card">
            <div class="activity-header">
                <div class="activity-badge">
                    <span class="icon">🎮</span> RETO: ${tipo.toUpperCase()}
                </div>
                <h3 class="activity-instr-title">Instrucciones</h3>
                <p class="activity-instructions">${instrucciones}</p>
            </div>
            
            <div class="matching-game-board">
                <div class="game-column concepts">
                    ${data.map(item => `
                        <div class="item-card draggable" draggable="true" data-id="${item.id}">
                            <span class="drag-handle">⠿</span>
                            ${item.concepto}
                        </div>
                    `).join('')}
                </div>

                <div class="game-column targets">
                    ${shuffledAnswers.map(item => `
                        <div class="target-container" data-id="${item.id}">
                            <div class="drop-zone" data-target-id="${item.id}">
                                <span class="placeholder">Arrastra aquí</span>
                            </div>
                            <div class="definition-text">
                                ${item.respuesta}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="activity-actions">
                <button class="btn-check-activity">Verificar Respuestas</button>
                <button class="btn-reset-activity">Reiniciar</button>
            </div>
        </div>
    `;
}