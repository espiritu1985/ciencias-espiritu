// root/js/biologia/data/info/sn-clasificacionNeuronas.js

export const clasificacionNeuronaData = {
    id: "clasificacion-neuronas",
    typeContent: "section",
    title: "Clasificación de las Neuronas",
    img: "", // Puedes agregar una imagen que compare los tipos (Unipolar, Bipolar, Multipolar) después.
    content: `
        <p>Las neuronas no son todas iguales; se clasifican de acuerdo con diversos criterios para entender su especialización dentro de la red nerviosa:</p>
        <ul>
            <li><strong>Morfología:</strong> Según la cantidad de prolongaciones que nacen del soma.</li>
            <li><strong>Función:</strong> Dependiendo de la dirección en que viaje el impulso nervioso.</li>
        </ul>

        <h3>1. En base a su Morfología</h3>
        <p>Este criterio observa la estructura física de la célula:</p>
        <ul>
            <li><strong>Unipolares / Pseudounipolares:</strong> Tienen una sola prolongación que se bifurca en dos ramas (una hacia la periferia y otra hacia el sistema nervioso central). Son típicas de los ganglios de la raíz dorsal (sentido del tacto).</li>
            <li><strong>Bipolares:</strong> Tienen dos prolongaciones claramente diferenciadas: una dendrita y un axón. Se encuentran en órganos sensoriales específicos como la retina del ojo y el epitelio olfativo.</li>
            <li><strong>Multipolares:</strong> Son las más comunes en el cerebro y médula espinal. Poseen un solo axón y múltiples dendritas que nacen del soma. Su forma permite recibir información de miles de otras neuronas.</li>
            <li><strong>Peudounipolares:</strong> Son neuronas sensoriales que tienen una sola prolongación que se divide en dos ramas (una periférica y una central). Se encuentran principalmente en los ganglios de las raíces dorsales y en los ganglios de los nervios craneales.</li>
        </ul>

        <h3>2. En base a su función</h3>
        <p>Este criterio divide a las neuronas según su lugar en el "circuito" nervioso:</p>

        <div class="info-block">
            <h4>Neuronas Sensoriales (Aferentes)</h4>
            <p>Transportan información desde los receptores sensoriales (piel, ojos, etc.) hacia el <strong>Sistema Nervioso Central (SNC)</strong>.</p>
        </div>

        <div class="info-block">
            <h4>Neuronas Motoras (Eferentes)</h4>
            <p>Envían órdenes desde el SNC hacia los músculos o glándulas para generar una respuesta (contracción o secreción).</p>
        </div>

        <div class="info-block">
            <h4>Interneuronas (Neuronas de Asociación)</h4>
            <p>Son las más abundantes. Se encuentran totalmente dentro del SNC y conectan neuronas sensoriales con motoras, permitiendo el procesamiento y la integración de la información.</p>
        </div>
    `,
    evaluation: []
};