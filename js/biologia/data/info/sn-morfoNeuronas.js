// root/js/biologia/data/info/sn-morfoNeuronas.js

export const morfoNeuronaData = {
    id: "morfologia-neurona",
    typeContent: "section",
    title: "Morfología de la Neurona",
    // Imagen temporal de un diagrama de neurona multipolar (Wikimedia Commons)
    img: "",
    content: `
        <p>La <strong>neurona</strong> es la unidad anatómica y funcional del sistema nervioso. A diferencia de otras células, su estructura es altamente especializada y alargada, diseñada específicamente para la <strong>excitabilidad eléctrica</strong> y la transmisión rápida de información a largas distancias.</p>

        <h3>1. El Soma o Cuerpo Celular</h3>
        <p>Es el "centro de mando" de la célula. Contiene el <strong>núcleo</strong> (donde reside el ADN) y el citoplasma con todos los orgánulos necesarios para la síntesis de proteínas (como los cuerpos de Nissl) y la producción de energía. Es aquí donde se integra la información recibida de las dendritas.</p>

        <h3>2. Las Dendritas</h3>
        <p>Son prolongaciones cortas y ramificadas que nacen del soma. Funcionan como las "antenas" de la neurona, encargadas de <strong>recibir señales químicas</strong> (neurotransmisores) provenientes de otras neuronas y transformarlas en impulsos eléctricos que viajan hacia el cuerpo celular.</p>

        <h3>3. El Axón</h3>
        <p>Es una prolongación única y delgada que puede medir desde unos pocos milímetros hasta más de un metro de longitud. Su función es <strong>conducir el impulso nervioso</strong> desde el soma hacia la periferia. Posee elementos críticos para la velocidad del mensaje:</p>
        <ul>
            <li><strong>Cono Axónico:</strong> La región donde se genera el potencial de acción.</li>
            <li><strong>Vaina de Mielina:</strong> Capa aislante de lípidos que envuelve el axón para que el impulso viaje más rápido.</li>
            <li><strong>Nódulos de Ranvier:</strong> Pequeños espacios sin mielina que permiten que la señal "salte" (conducción saltatoria).</li>
        </ul>

        <h3>4. Botones Sinápticos</h3>
        <p>Ubicados al final de las ramificaciones del axón, estos terminales contienen vesículas llenas de <strong>neurotransmisores</strong>. Es el punto donde la señal eléctrica se convierte en señal química para cruzar el espacio sináptico hacia la siguiente célula.</p>
    `,
    evaluation: [
        "Dibujar un esquema de la neurona y señalar sus 3 partes principales.",
        "Explicar qué sucedería con la velocidad del impulso nervioso si se daña la vaina de mielina."
    ]
};