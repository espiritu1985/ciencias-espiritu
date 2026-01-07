// root/js/biologia/data/info/sn-membrana.js

export const membranaData = {
    id: "membrana-impulso",
    typeContent: "section",
    title: "La membrana y el estímulo nervioso",
    img: "", 
    content: `
        <p>La forma alargada de la neurona no es casualidad; funciona de manera similar a un cable eléctrico que recorre nuestro cuerpo. Para que este "cable" pueda enviar mensajes, necesita una membrana (su piel exterior) que funciona como un <strong>interruptor inteligente</strong>.</p>
        
        <p>Esta membrana controla la entrada y salida de sustancias con carga eléctrica, llamadas <strong>iones</strong>, creando una pequeña fuerza eléctrica en su superficie. Así, la morfología de la neurona nos da el camino para el mensaje, pero es el comportamiento de su membrana lo que permite que la neurona se "encienda" y pase la información de un extremo a otro.</p>

        <h3>1. El Origen de la Carga: La neurona como "batería"</h3>
        <p>Antes de que pase un impulso, la membrana mantiene una diferencia de carga: positiva afuera y negativa adentro. Esto se conoce como <strong>potencial de reposo</strong> y se logra gracias a tres factores:</p>

        <div class="info-block">
            <h4>Los Aniones Orgánicos (La base negativa)</h4>
            <p>Dentro de la neurona hay proteínas y moléculas grandes cargadas negativamente que, por su tamaño, nunca pueden salir. Son como "prisioneros" que mantienen el interior con una tendencia negativa constante.</p>
        </div>

        <div class="info-block">
            <h4>La Bomba Sodio-Potasio (<code>Na<sup>+</sup>/K<sup>+</sup></code>)</h4>
            <p>Es un motor molecular que gasta energía (ATP) para mover iones en contra de su voluntad. Saca 3 Sodios (<code>Na<sup>+</sup></code>) y mete 2 Potasios (<code>K<sup>+</sup></code>). Al sacar más cargas positivas de las que entran, el exterior se vuelve más positivo y el interior más negativo.</p>
        </div>

        <div class="info-block">
            <h4>La Permeabilidad al Potasio</h4>
            <p>En la membrana hay "canales de fuga" que permiten que el Potasio (<code>K<sup>+</sup></code>) se escape un poco hacia afuera. Al perder estas cargas positivas, el interior se vuelve todavía más negativo.</p>
        </div>

        <h3>2. El Impulso Nervioso: La señal en acción</h3>
        <p>Cuando la neurona recibe un estímulo (señal química o física), la membrana deja de estar en reposo y ocurre el impulso nervioso a través de las siguientes fases:</p>

        <div class="info-block">
            <h4>A. Despolarización (El "Disparo")</h4>
            <p>Si el estímulo es lo suficientemente fuerte, se abren las "puertas de emergencia": los canales de Sodio.</p>
            <ul>
                <li>Como hay mucho Sodio (<code>Na<sup>+</sup></code>) afuera y el interior es negativo, el sodio entra de forma explosiva.</li>
                <li><strong>Resultado:</strong> El interior cambia de negativo a positivo en una fracción de segundo. Este cambio de voltaje es el impulso eléctrico.</li>
            </ul>
        </div>

        <div class="info-block">
            <h4>B. Repolarización (El "Reinicio")</h4>
            <p>La neurona no puede quedarse positiva; debe reiniciarse para recibir el siguiente mensaje.</p>
            <ul>
                <li>Se cierran los canales de sodio y se abren los canales de Potasio.</li>
                <li>El potasio sale corriendo hacia el exterior, llevándose las cargas positivas.</li>
                <li><strong>Resultado:</strong> El interior vuelve a ser negativo.</li>
            </ul>
        </div>

        <h3>3. Propagación: El camino por el axón</h3>
        <p>El impulso no se queda en un solo punto del soma. Gracias a la anatomía del axón, este cambio de carga viaja como una onda de electricidad:</p>
        <ul>
            <li>La entrada de sodio en un punto de la membrana "asusta" a los canales del punto de al lado, haciendo que ellos también se abran.</li>
            <li>En neuronas con <strong>vaina de mielina</strong>, el impulso no recorre todo el cable, sino que "salta" de un Nódulo de Ranvier a otro (conducción saltatoria), haciendo que el mensaje viaje hasta 100 veces más rápido.</li>
        </ul>
    `,
    evaluation: [
        "¿Por qué se dice que la neurona en reposo funciona como una batería?",
        "Describe qué sucede con las cargas eléctricas durante la despolarización."
    ]
};