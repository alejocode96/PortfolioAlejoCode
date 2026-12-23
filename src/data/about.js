// Contenido de «Sobre mí». Los componentes solo lo recorren con .map()

// Datos cortos junto al párrafo de presentación. live: lleva el punto verde
export const aboutMeta = [
    { label: 'Base', value: 'Medellín, Colombia' },
    { label: 'Modalidad', value: 'Remoto' },
    { label: 'Profesión', value: 'Ingeniero de Sistemas' },
    { label: 'Datos y desarrollo', value: 'Más de 5 años' },
    { label: 'Automatización e IA', value: 'Más de 2 años' },
    { label: 'Estado', value: 'Disponible para proyectos', live: true },
]

// Los 5 capítulos. number y caption se ven en grande en la columna izquierda
// Cada punto es [parte en negrita, resto del texto]
export const chapters = [
    {
        number: '04',
        caption: 'Áreas de trabajo',
        name: 'Enfoque',
        title: 'Resuelvo problemas de negocio con cuatro disciplinas.',
        text: 'Más de 5 años en desarrollo y datos, y 2 en automatización e IA, me enseñaron que un problema real casi nunca es solo de código o solo de datos. Por eso trabajo las cuatro áreas juntas y elijo la combinación que cada caso necesita.',
        points: [
            ['Desarrollo:', ' aplicaciones web full stack y APIs que se integran con lo que la empresa ya usa.'],
            ['Datos:', ' consultas SQL, modelos y tableros en Power BI para decidir con información confiable.'],
            ['Automatización:', ' flujos con n8n y Power Automate que eliminan tareas repetitivas.'],
            ['IA aplicada:', ' asistentes y agentes conectados a los datos y procesos del negocio.'],
        ],
    },
    {
        number: '03',
        caption: 'Niveles de solución',
        name: 'Método',
        title: 'Propongo el nivel de solución que el problema necesita.',
        text: 'No todo requiere un desarrollo a la medida. Empiezo por lo más simple que funcione y escalo solo cuando hace falta.',
        points: [
            ['Nivel 1 · Asistentes:', ' herramientas de IA listas para usar, configuradas para su caso. Resultados en días.'],
            ['Nivel 2 · Flujos automáticos:', ' n8n y Power Automate conectan sus aplicaciones y mueven la información sin intervención manual.'],
            ['Nivel 3 · A la medida:', ' código propio, integraciones y modelos de datos cuando el proceso es crítico o único.'],
        ],
    },
    {
        number: '50+',
        caption: 'Proyectos entregados',
        name: 'Proyectos',
        title: 'Soluciones que se usan en la operación diaria.',
        text: 'Cada proyecto empieza por entender el proceso: dónde se pierde tiempo, qué datos existen y qué decisión hay que tomar.',
        points: [
            ['Diagnóstico:', ' mapa del proceso actual y de los datos disponibles.'],
            ['Prototipo:', ' una primera versión funcional para validar la idea con los usuarios.'],
            ['Puesta en marcha:', ' implementación, documentación y acompañamiento hasta que el equipo la adopta.'],
        ],
    },
    {
        number: '200+',
        caption: 'Personas formadas',
        name: 'Docencia',
        title: 'Formo personas y equipos que quieren aplicar la tecnología.',
        text: 'Enseño lo que aplico en los proyectos, con un enfoque práctico: cada sesión termina con algo funcionando. He formado a más de 200 profesionales en NODO – EAFIT y puedo diseñar formación a la medida de cada equipo.',
        points: [
            ['Cursos y talleres', ' para personas: IA generativa, Python, Power BI, automatización y desarrollo.'],
            ['Formación para empresas:', ' diseño programas a la medida del equipo, con ejemplos tomados de sus propios procesos y datos.'],
            ['Más de 150 horas de formación', ' con grupos de distintos perfiles y niveles.'],
            ['Mentorías', ' para acompañar a equipos mientras llevan la IA y la automatización a su operación.'],
        ],
    },
    {
        number: '21',
        caption: 'Herramientas en mi stack',
        name: 'Herramientas',
        title: 'Mi caja de herramientas.',
        text: 'Tecnologías que uso en proyectos reales, elegidas por lo que resuelven y no por moda.',
        // Este capítulo no tiene puntos: muestra las herramientas por grupo
        tools: [
            { group: 'Desarrollo', items: ['Python', 'JavaScript', 'C#/.NET', 'React', 'Node.js', 'Tailwind CSS', 'Git y GitHub'] },
            { group: 'Datos', items: ['SQL Server', 'PostgreSQL / MySQL', 'Power BI', 'DAX y Power Query', 'Pandas', 'Excel avanzado'] },
            { group: 'Automatización', items: ['n8n', 'Power Automate', 'Power Apps'] },
            { group: 'IA', items: ['Agentes IA', 'OpenAI API', 'Claude / Anthropic', 'LangChain', 'Copilot Studio'] },
        ],
    },
]