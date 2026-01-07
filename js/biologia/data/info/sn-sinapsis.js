// root/js/biologia/data/info/sn-sinapsis.js

export const sinapsisData = {
    id: "sinapsis-comunicacion",
    typeContent: "section",
    title: "La Sinapsis: El Lenguaje de Comunicación Neuronal",
    img: "", 
    content: `
        <p>La <strong>sinapsis</strong> es el sitio físico y funcional donde una neurona transmite información a otra célula (ya sea otra neurona, un músculo o una glándula). Dado que las neuronas no están conectadas físicamente como cables soldados, necesitan este mecanismo para que el impulso nervioso pueda cruzar el espacio vacío entre ellas.</p>

        <h3>1. Estructura de la Conexión Sináptica</h3>
        <p>Para que la comunicación ocurra, se necesitan tres elementos fundamentales que forman la unidad sináptica:</p>
        <ul>
            <li><strong>Neurona Presináptica (Emisora):</strong> Es la neurona que trae el impulso nervioso (potencial de acción) desde el axón. En su terminal contiene pequeñas bolsas llamadas <strong>vesículas sinápticas</strong>.</li>
            <li><strong>Hendidura Sináptica (Espacio Sináptico):</strong> Es un espacio microscópico lleno de líquido que separa a ambas células. Este espacio impide que la electricidad pase directamente.</li>
            <li><strong>Neurona Postsináptica (Receptora):</strong> Es la célula que recibe el mensaje. Su membrana está llena de <strong>receptores especializados</strong> que detectan las sustancias químicas.</li>
        </ul>

        <h3>2. El Paso de la Electricidad a la Química: Eventos Moleculares</h3>
        <p>La transmisión sináptica ocurre en una serie de pasos cronológicos que transforman la señal eléctrica en una señal química:</p>
        
        <div class="info-block">
            <ol>
                <li><strong>Llegada del Potencial de Acción:</strong> El impulso eléctrico alcanza el botón terminal de la neurona presináptica.</li>
                <li><strong>Entrada de Calcio (<code>Ca<sup>2+</sup></code>):</strong> El cambio de voltaje provoca la apertura de canales de calcio. El calcio entra a la neurona y actúa como una señal para que las vesículas se muevan hacia el borde.</li>
                <li><strong>Exocitosis de Neurotransmisores:</strong> Las vesículas se fusionan con la membrana y liberan su contenido (los neurotransmisores) al espacio sináptico.</li>
                <li><strong>Unión al Receptor:</strong> Los neurotransmisores "vuelan" por el espacio y se unen a los receptores de la neurona siguiente, como una <strong>llave en una cerradura</strong>.</li>
                <li><strong>Generación de una Nueva Señal:</strong> Esta unión provoca que la neurona postsináptica abra sus propios canales iónicos, reiniciando el proceso eléctrico si el estímulo es suficiente.</li>
            </ol>
        </div>

        <h3>3. Tipos de Sinapsis</h3>
        <p>Aunque la sinapsis química es la más común en humanos, existen dos formas de transmitir el mensaje:</p>

        <div class="info-block">
            <p><strong>Sinapsis Química:</strong> Es la que utiliza neurotransmisores. Es más lenta (milésimas de segundo) pero tiene la ventaja de ser muy flexible: el mensaje puede ser amplificado o incluso cancelado (inhibición).</p>
        </div>

        <div class="info-block">
            <p><strong>Sinapsis Eléctrica:</strong> Las neuronas están unidas por canales de proteínas llamados "uniones en hendidura". Aquí la electricidad pasa directamente. Es extremadamente rápida y permite que muchas neuronas se disparen al mismo tiempo (como en el corazón).</p>
        </div>

        <h3>4. Finalización del Mensaje</h3>
        <p>La comunicación debe ser breve y precisa. Si el neurotransmisor se quedara en el espacio sináptico, la neurona receptora se dispararía sin parar. El sistema lo soluciona de dos formas:</p>
        <ul>
            <li><strong>Recaptación:</strong> La neurona emisora reabsorbe el neurotransmisor para reciclarlo.</li>
            <li><strong>Degradación:</strong> Enzimas específicas "rompen" el neurotransmisor para dejarlo inactivo.</li>
        </ul>
    `,
    evaluation: [
        "¿Qué papel juega el Calcio en la liberación de neurotransmisores?",
        "Explica la analogía de 'llave y cerradura' en la recepción del mensaje.",
        "Compara la velocidad y flexibilidad entre la sinapsis química y la eléctrica."
    ]
};