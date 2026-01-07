// root/js/components/navbar-components.js
import { initMobileMenu, activateCurrentLink } from './navbar-logic.js';

export function injectNavbar(config) {
    const { 
        logoText = "🧠 CIENCIAS <b>ESPÍRITU</b>", 
        navGradient = "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        mode = "full" // "full" para materias, "lesson" para páginas de contenido
    } = config;

    const header = document.querySelector('.main-header');
    if (!header) return;

    header.style.background = navGradient;

    // Detectar profundidad para rutas relativas
    const pathArray = window.location.pathname.split('/');
    const isInLecciones = window.location.pathname.includes('/lecciones/');
    const isInPages = window.location.pathname.includes('/pages/') && !isInLecciones;

    // Configurar prefijos de ruta
    let toRoot = "./";
    let toPages = "pages/";

    if (isInPages) {
        toRoot = "../";
        toPages = "";
    } else if (isInLecciones) {
        toRoot = "../../../";
        toPages = "../../";
    }

    // Definir qué botones mostrar
    let menuHTML = "";
    
    if (mode === "lesson") {
        // MODO LECCIÓN: Solo Inicio y Temas
        menuHTML = `
            <li><a href="${toRoot}index.html" class="nav-link">Inicio</a></li>
            <li><a href="${toPages}biologia.html" class="nav-link">Temas</a></li>
        `;
    } else {
        // MODO FULL: El que ya tenías para las páginas principales
        menuHTML = `
            <li><a href="${toRoot}index.html" class="nav-link">Inicio</a></li>
            <li><a href="${toPages}biologia.html" class="nav-link">Biología</a></li>
            <li><a href="${toPages}fisica.html" class="nav-link">Física</a></li>
            <li><a href="${toPages}quimica.html" class="nav-link">Química</a></li>
        `;
    }

    header.innerHTML = `
        <nav class="navbar">
            <div class="nav-logo">${logoText}</div>
            <button class="menu-toggle" id="mobile-menu-btn">☰</button>
            <ul class="nav-menu" id="nav-menu">
                ${menuHTML}
            </ul>
        </nav>
    `;

    // Mantener la lógica del menú hamburguesa y resaltado
    initMobileMenu();
    activateCurrentLink();
}