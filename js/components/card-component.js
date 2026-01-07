// root/js/components/card-component.js
export function createCard(data) {
    const card = document.createElement('div');
    card.className = 'creative-card';
    
    // Si no viene accent, usa un morado por defecto
    card.style.setProperty('--accent', data.accent || '#6a11cb');

    card.innerHTML = `
        <div class="icon-box">${data.icono}</div>
        <div class="content">
            <h3>${data.titulo}</h3>
            <p>${data.descripcion}</p>
            <a href="${data.url}" class="btn-more">ENTRAR</a>
        </div>
    `;

    return card;
}