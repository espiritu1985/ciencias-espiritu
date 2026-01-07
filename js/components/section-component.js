export function createDynamicSection(data) {
    const section = document.createElement('section');
    section.id = data.id;
    // Aplicamos clases distintas según el tipo para el CSS
    section.className = data.typeContent === 'main' ? 'lesson-main-section' : 'lesson-content-section';

    // Definimos si es H1 o H2
    const titleTag = data.typeContent === 'main' ? 'h1' : 'h2';

    section.innerHTML = `
        <div class="section-container">
            <${titleTag} class="section-title">${data.title}</${titleTag}>
            
            ${data.img ? `
                <div class="section-image">
                    <img src="${data.img}" alt="${data.title}">
                </div>` : ''}
            
            <div class="section-text">
                ${data.content}
            </div>

            ${data.evaluation && data.evaluation.length > 0 ? `
                <div class="evaluation-box">
                    <strong>📝 Actividad:</strong> ${data.evaluation.join(', ')}
                </div>
            ` : ''}
        </div>
    `;

    return section;
}