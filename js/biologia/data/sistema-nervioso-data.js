// root/js/biologia/data/sistema-nervioso-data.js

// 1. IMPORTACIÓN DE LOS DATOS DE CADA SECCIÓN
// Asegúrate de que estos archivos usen la estructura: { id, typeContent, title, img, content, evaluation }
import { introduccionData } from './info/sn-introduccion.js';
import { morfoNeuronaData } from './info/sn-morfoNeuronas.js';
import { clasificacionNeuronaData } from './info/sn-clasificacionNeuronas.js';
import { otrasCelulasData } from './info/sn-otrasCelulas.js';
import { membranaData } from './info/sn-membrana.js';
import { sinapsisData } from './info/sn-sinapsis.js';

/**
 * 2. CONFIGURACIÓN DE IDENTIDAD (snConfig)
 * Datos que NO se iteran, se usan para el Navbar y el estilo visual.
 */
export const snConfig = {
    categoria: "Biología > Anatomía",
    titulo: "El Sistema Nervioso",
    subtitulo: "El centro de procesamiento y control de la vida humana.",
    colorAccent: "#1B5E20", 
    gradient: "linear-gradient(135deg, #1B5E20 0%, #43A047 100%)" // Verde Biología
};

/**
 * 3. ARRAY MAESTRO DE CONTENIDO (sistemaNerviosoData)
 * El orden en este array define el orden en que aparecerán en la web.
 */
export const sistemaNerviosoData = [
    introduccionData,           // Este tiene typeContent: "main" (H1)
    morfoNeuronaData,           // De aquí en adelante tienen typeContent: "section" (H2)
    clasificacionNeuronaData,
    otrasCelulasData,
    membranaData,
    sinapsisData
];