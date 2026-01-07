export const sistemaNerviosoInfo = [
    {
        id: "tema-neurona",
        titulo: "LA NEURONA",
        introduccion: "El sistema nervioso está formado por células especiales denominadas Neuronas. La función principal es la de recibir y transmitir impulsos para generar una respuesta.",
        bloques: [
            {
                tipo: "texto-destacado",
                subtitulo: "Morfología de una neurona.",
                contenido: "Una neurona consta de las siguientes partes principales:"
            },
            {
                id: "soma",
                nombre: "El Soma o Cuerpo Celular (El Centro Metabólico)",
                contenido: "Es el \"corazón\" de la neurona. Contiene el núcleo y la maquinaria necesaria para mantener viva a la célula y sintetizar proteínas. Ahí podemos encontrar:",
                detalles: [
                    "<strong>Núcleo:</strong> Generalmente grande y esférico. Debido a la alta actividad de transcripción, el nucleolo es muy prominente.",
                    "<strong>Cuerpos de Nissl:</strong> Son cúmulos de Retículo Endoplasmático Rugoso (RER) y ribosomas libres.",
                    "<strong>Aparato de Golgi:</strong> Muy desarrollado para empaquetar neurotransmisores en vesículas."
                ]
            },
            {
                id: "dendritas",
                nombre: "Las Dendritas (La Antena Receptora)",
                contenido: "Prolongaciones ramificadas que emergen del soma. La principal función de las dendritas es recibir señales (inputs) de otras neuronas. En las dendritas podemos encontrar las espinas Dendríticas."
            },
            {
                id: "cono",
                nombre: "El Cono Axónico y el Segmento Inicial (La Zona de Disparo)",
                contenido: "Es la región donde el soma se estrecha para dar origen al axón. Es el \"centro de integración\". Aquí se decide si la suma de todas las señales recibidas es suficiente para disparar un potencial de acción."
            },
            {
                id: "axon",
                nombre: "El Axón (La Línea de Transmisión)",
                contenido: "Una prolongación única que puede medir desde micrómetros hasta más de un metro.",
                detalles: [
                    "<strong>Axoplasma:</strong> El citoplasma del axón dependiente del soma.",
                    "<strong>Mielina y Nodos de Ranvier:</strong> La vaina de mielina actúa como aislante. Los impulsos saltan entre los Nodos de Ranvier para viajar más rápido."
                ]
            },
            {
                id: "boton",
                nombre: "El Botón Sináptico (La Terminal de Salida)",
                contenido: "El extremo final del axón se ramifica en terminales que forman la sinapsis. Contiene vesículas sinápticas que almacenan neurotransmisores y abundantes mitocondrias."
            }
        ],
        actividad: [
            { id: 's1', concepto: "El Soma", respuesta: "Contiene Cuerpos de Nissl y es el centro metabólico de la célula." },
            { id: 'd2', concepto: "Dendritas", respuesta: "Reciben señales (inputs) y poseen espinas dendríticas." },
            { id: 'c3', concepto: "Cono Axónico", respuesta: "Zona donde se decide si se dispara el potencial de acción." },
            { id: 'a4', concepto: "Axón", respuesta: "Prolongación larga que utiliza conducción saltatoria." },
            { id: 'b5', concepto: "Botón Sináptico", respuesta: "Terminal que almacena neurotransmisores en vesículas." }
        ]
    },
    {
        id: "tema-clasificacion",
        titulo: "CLASIFICACIÓN DE LAS NEURONAS",
        introduccion: "Las neuronas se clasifican de acuerdo con diversos criterios: 1. Morfología. Cantidad de prolongaciones. 2. Función. Dependiendo de la dirección en que viaje el impulso. ",
        bloques: [
            {
                tipo: "texto-destacado",
                subtitulo: "En base a su Morfología. ",
                contenido: ""
            },
            {
                id: "morf_1",
                nombre: "Unipolares / Pseudounipolares",
                contenido: "Tienen una sola prolongación que se bifurca en dos ramas (una hacia la periferia y otra hacia el sistema nervioso central). Son típicas de los ganglios de la raíz dorsal (sentido del tacto)."
            },
            {
                id: "morf_2",
                nombre: "Bipolares",
                contenido: "Tienen dos prolongaciones claramente diferenciadas: una dendrita y un axón. Se encuentran en órganos sensoriales específicos como la retina del ojo y el epitelio olfativo."
            },
            {
                id: "morf_3",
                nombre: "Multipolares",
                contenido: "Son las más comunes en el cerebro y médula espinal. Poseen un solo axón y múltiples dendritas que nacen del soma. Su forma permite recibir información de miles de otras neuronas"
            },
            {
                id: "morf_4",
                nombre: "Peudounipolares",
                contenido: "Son neuronas sensoriales que tienen una sola prolongación que se divide en dos ramas (una periférica y una central). Se encuentran principalmente en los ganglios de las raíces dorsales y en los ganglios de los nervios craneales."
            },
            {
                tipo: "texto-destacado",
                subtitulo: "En base a su función",
                contenido: "Este criterio divide a las neuronas según su lugar en el \"circuito\" nervioso."
            },
            {
                id: "func_1",
                nombre: "Neuronas Sensoriales (Aferentes)",
                contenido: "Transportan información desde los receptores sensoriales (piel, ojos, etc.) hacia el Sistema Nervioso Central (SNC)."
            },
            {
                id: "func_2",
                nombre: "Neuronas Motoras (Eferentes)",
                contenido: "Envían órdenes desde el SNC hacia los músculos o glándulas para generar una respuesta (contracción o secreción)."
            },
            {
                id: "func_3",
                nombre: "Interneuronas (Neuronas de Asociación)",
                contenido: "Son las más abundantes. Se encuentran totalmente dentro del SNC y conectan neuronas sensoriales con motoras, permitiendo el procesamiento y la integración de la información."
            }
        ],
        actividad: [
            { id: 'cl1', concepto: "Sensoriales", respuesta: "Transportan información desde los receptores hacia el SNC." },
            { id: 'cl2', concepto: "Motoras", respuesta: "Envían órdenes desde el SNC hacia músculos o glándulas." },
            { id: 'cl3', concepto: "Interneuronas", respuesta: "Conectan neuronas sensoriales con motoras dentro del SNC." },
            { id: 'cl4', concepto: "Multipolares", respuesta: "Poseen un solo axón y múltiples dendritas; comunes en el cerebro." },
            { id: 'cl5', concepto: "Bipolares", respuesta: "Tienen dos prolongaciones diferenciadas; presentes en la retina." }
        ]
    },
    {
        id: "tema-otras-celulas",
        titulo: "OTRAS CÉLULAS DEL SISTEMA NERVIOSO",
        introduccion: "Adema de las neuronas hay otros tipos de células dentro del sistema nervioso.",
        bloques: [
            {
                tipo: "texto-destacado",
                subtitulo: "Glía del Sistema Nervioso Central (SNC)",
                contenido: "Estas se encuentran en el cerebro y la médula espinal."
            },
            {
                id: "g_ast",
                nombre: "A. Astrocitos (Los \"Gestores\")",
                contenido: "Son las células gliales más grandes y abundantes. Tienen forma de estrella.",
                detalles: [
                    "<strong>Barrera Hematoencefálica:</strong> Sus \"pies\" envuelven los capilares sanguíneos, filtrando qué sustancias pueden pasar de la sangre a las neuronas.",
                    "<strong>Equilibrio Químico:</strong> Limpian el exceso de neurotransmisores y potasio (K+) en el espacio extracelular para evitar \"ruido\" eléctrico."
                ]
            },
            {
                id: "g_oli",
                nombre: "B. Oligodendrocitos (Los \"Aislantes del Centro\")",
                contenido: "",
                detalles: [
                    "<strong>Función:</strong> Forman la vaina de mielina en el SNC.",
                    "<strong>Dato Clave:</strong> Un solo oligodendrocito puede emitir prolongaciones para envolver segmentos de hasta 50 axones diferentes."
                ]
            },
            {
                id: "g_mic",
                nombre: "C. Microglía (Los \"Defensores\")",
                contenido: "",
                detalles: [
                    "<strong>Función:</strong> Son el sistema inmunitario del cerebro. Actúan como macrófagos, eliminando desechos celulares, restos de mielina o patógenos mediante fagocitosis."
                ]
            },
            {
                id: "g_epe",
                nombre: "D. Células Ependimarias (Los \"productores de líquido\")",
                contenido: "",
                detalles: [
                    "<strong>Función:</strong> Revisten los ventrículos del cerebro y el conducto central de la médula. Se encargan de producir y hacer circular el Líquido Cefalorraquídeo (LCR) gracias a sus cilios."
                ]
            },
            {
                tipo: "texto-destacado",
                subtitulo: "Glía del Sistema Nervioso Periférico (SNP)",
                contenido: "Estas se encuentran en los nervios que recorren el cuerpo."
            },
            {
                id: "g_sch",
                nombre: "A. Células de Schwann (Los \"Aislantes de la Periferia\")",
                contenido: "",
                detalles: [
                    "<strong>Función:</strong> Forman la mielina en los nervios periféricos.",
                    "<strong>Diferencia Crítica:</strong> A diferencia del oligodendrocito, una célula de Schwann envuelve un solo segmento de un solo axón. Además, son vitales para la regeneración de los nervios tras una lesión."
                ]
            },
            {
                id: "g_sat",
                nombre: "B. Células Satélite",
                contenido: "",
                detalles: [
                    "<strong>Función:</strong> Rodean los cuerpos celulares de las neuronas en los ganglios. Regulan el microambiente químico de forma similar a los astrocitos en el SNC."
                ]
            }
        ],
        actividad: [
            { id: 'q1', concepto: "Célula en forma de estrella que forma la barrera hematoencefálica", respuesta: "Astrocitos" },
            { id: 'q2', concepto: "Célula del SNC que envuelve varios axones con una capa de grasa", respuesta: "Oligodendrocitos" },
            { id: 'q3', concepto: "El sistema inmune del cerebro; se encarga de la limpieza", respuesta: "Microglía" },
            { id: 'q4', concepto: "Célula del SNP que envuelve un solo segmento del axón", respuesta: "Células de Schwann" },
            { id: 'q5', concepto: "Células que revisten los ventrículos y producen líquido cefalorraquídeo", respuesta: "Células Ependimarias" },
            { id: 'q6', concepto: "Sustancia aislante que acelera el impulso nervioso", respuesta: "Mielina" },
            { id: 'q7', concepto: "Células que rodean los somas en los ganglios del SNP", respuesta: "Células Satélite" },
            { id: 'q8', concepto: "Nombre genérico del conjunto de células de soporte del sistema nervioso", respuesta: "Glía" }
        ]
    }
];