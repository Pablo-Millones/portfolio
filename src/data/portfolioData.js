export const PROFILE = {
  name: 'Pablo Millones',
  initials: 'PM',
  role: 'Analista de Automatización y Procesos · AI-Assisted Full Stack Developer',
  tagline:
    'Elimino tareas manuales repetitivas y construyo software funcional de extremo a extremo: desde pipelines con IA y sistemas ERP/POS hasta sintetizadores C++ DSP y prototipos electrónicos.',
  location: 'San Felipe, Región de Valparaíso, Chile',
  availability: 'Disponible · Remoto / Híbrido',
  email: 'pabloxmillones@gmail.com',
  phone: '+56 9 3562 1667',
  whatsappUrl: 'https://wa.me/56935621667',
  linkedin: 'https://www.linkedin.com/in/pablo-millones/',
  github: 'https://github.com/Pablo-Millones',
  cvUrl: './CV-Pablo-Millones.pdf',
  stats: [
    { label: 'Proyectos en Producción', value: '6+' },
    { label: 'Enfoque Principal', value: 'IA & Automatización' },
    { label: 'Stack Core', value: 'Python · PHP · JS · C++' },
    { label: 'Modalidad', value: 'Remoto / Híbrido' },
  ],
};

export const PILLARS = [
  {
    id: 'automation',
    code: '01',
    title: 'Automatización & Flujos con IA',
    description:
      'Diseño pipelines que conectan APIs, scraping web, modelos LLM y generación documental (DOCX/PDF) para transformar horas de trabajo manual en ejecuciones de segundos.',
    highlights: ['AI-Augmented Engineering', 'Pipelines DOCX / PDF', 'Integración NVIDIA NIM & LLMs'],
  },
  {
    id: 'fullstack',
    code: '02',
    title: 'Arquitectura Web Full Stack & Datos',
    description:
      'Desarrollo plataformas web responsivas, sistemas ERP/POS multiusuario y APIs serverless con control de acceso por roles, integridad relacional e integración continua.',
    highlights: ['ERP / POS Multiusuario', 'APIs Serverless & REST', 'Bases de Datos MySQL / SQL'],
  },
  {
    id: 'hardware',
    code: '03',
    title: 'Audio DSP, I+D & Hardware Maker',
    description:
      'Mi lado experimental y musical: programación en C++ para plugins VST y procesamiento Audio-to-MIDI, generación visual con IA y controladores físicos con microcontroladores.',
    highlights: ['Drum Machine VST (C++)', 'Conversión Audio-to-MIDI', 'Electrónica & Controladores MIDI'],
  },
];

export const PROJECT_CATEGORIES = [
  'Todos',
  'Automatización & IA',
  'Full Stack & ERP',
  'Audio & Hardware',
  'Seguridad & Mobile',
];

export const PROJECTS = [
  {
    id: 'auto-tender',
    title: 'Auto Tender',
    subtitle: 'Pipeline de Cotización y Fichas Técnicas',
    category: 'Automatización & IA',
    year: '2026',
    status: 'Producción · PROVEPRO',
    featured: true,
    summary:
      'Sistema automatizado que extrae requerimientos de licitaciones, consulta precios y especificaciones en catálogos web/APIs y compila carpetas técnicas y cotizaciones listas en Word y PDF.',
    problem:
      'El proceso comercial de licitaciones requería buscar productos manualmente, validar precios en múltiples fuentes y armar documentos técnicos propensos a errores de formato.',
    solution:
      'Pipeline modular en Python con extracción automatizada, reglas de validación de consistencia de datos y motor de plantillas estandarizadas DOCX/PDF.',
    stack: ['Python', 'APIs REST', 'Web Scraping', 'DOCX / PDF', 'Excel VBA'],
    repoUrl: 'https://github.com/Pablo-Millones',
    demoUrl: null,
  },
  {
    id: 'blue-cat',
    title: 'Blue-Cat ERP / POS',
    subtitle: 'Sistema Empresarial de Ventas e Inventario',
    category: 'Full Stack & ERP',
    year: '2024 – Act.',
    status: 'En Producción',
    featured: true,
    summary:
      'Plataforma integral de gestión empresarial y punto de venta multiusuario para control de ventas, inventario y trazabilidad operativa con CI/CD.',
    problem:
      'Negocios con operación multiusuario necesitaban trazabilidad exacta de inventario, sesiones seguras y control granular de permisos.',
    solution:
      'Arquitectura web con control de acceso basado en roles (RBAC), expiración segura de sesiones, persistencia relacional en MySQL y flujos automatizados con GitHub CI.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'GitHub CI', 'Arquitectura ERP/POS'],
    repoUrl: 'https://github.com/Pablo-Millones',
    demoUrl: null,
  },
  {
    id: 'santerra-buffet',
    title: 'Santerra Buffet',
    subtitle: 'Plataforma Web de Reservas con Asistente IA',
    category: 'Automatización & IA',
    year: '2026',
    status: 'Desplegado en Vercel',
    featured: true,
    summary:
      'Aplicación web responsiva para reservas gastronómicas con notificaciones automáticas por correo y WhatsApp, potenciada por un asistente conversacional con NVIDIA NIM.',
    problem:
      'Gestionar consultas frecuentes y confirmar reservas en tiempo real sin saturar la atención manual del equipo gastronómico.',
    solution:
      'Frontend ágil en Tailwind CSS conectado a una API serverless en Python desplegada en Vercel, integrando modelos de NVIDIA NIM para atención conversacional.',
    stack: ['Tailwind CSS', 'Python Serverless', 'NVIDIA NIM', 'Vercel', 'WhatsApp / Email'],
    repoUrl: 'https://github.com/Pablo-Millones/Santerra-Buffet-site',
    demoUrl: 'https://santerra-demo.vercel.app',
  },
  {
    id: 'seems-irreal',
    title: 'Seems Irreal',
    subtitle: 'Experiencia Audiovisual & Galería Conceptual',
    category: 'Audio & Hardware',
    year: '2025 – Act.',
    status: 'Live en Vercel',
    featured: true,
    summary:
      'Experiencia web inmersiva construida alrededor de una obra sonora original, integrando partículas 3D en Three.js reactivas a los graves, visualizador radial Web Audio API y shaders CRT/VHS.',
    problem:
      'Un reproductor convencional no transmite la atmósfera de una obra musical ni conecta el arte conceptual con el sonido en tiempo real.',
    solution:
      'Escenario WebGL con Three.js y VFX-JS acoplado a un analizador de frecuencias Web Audio API y una galería contemplativa en Lightbox.',
    stack: ['Three.js', 'Web Audio API', 'VFX-JS (GLSL)', 'JavaScript', 'Vercel'],
    repoUrl: 'https://github.com/Pablo-Millones/Web',
    demoUrl: 'https://seemsirreal.vercel.app/',
  },
  {
    id: 'suite-audio-hardware',
    title: 'Suite Audio, IA & Hardware',
    subtitle: 'Drum Machine VST, Audio-to-MIDI & Microcontroladores',
    category: 'Audio & Hardware',
    year: 'I+D · Continuo',
    status: 'Laboratorio I+D',
    featured: true,
    summary:
      'Ecosistema de herramientas creativas: Drum Machine VST en C++ (DSP), conversión Audio-to-MIDI, generación visual con DALL·E y controladores MIDI físicos con microcontroladores.',
    problem:
      'Conectar la precisión de la ingeniería de software con la expresión musical y el prototipado electrónico físico.',
    solution:
      'Desarrollo de procesamiento de señal digital en tiempo real (C++), scripts de automatización creativa en Python/APIs IA y firmware para hardware MIDI personalizado.',
    stack: ['C++ (VST/DSP)', 'Python', 'DALL·E API', 'Microcontroladores', 'MIDI / Audio'],
    repoUrl: 'https://github.com/Pablo-Millones',
    demoUrl: null,
  },
  {
    id: 'cipher-ninja',
    title: 'Cipher Ninja',
    subtitle: 'Herramienta Web de Cifrado Client-Side',
    category: 'Seguridad & Mobile',
    year: 'Portafolio',
    status: 'Open Source',
    featured: false,
    summary:
      'Aplicación web interactiva para cifrado y protección de mensajes sensibles directamente en el navegador, sin almacenar datos en servidores externos.',
    problem:
      'Compartir información sensible sin depender de servicios de terceros que retengan texto plano o metadatos.',
    solution:
      'Arquitectura modular 100% del lado del cliente en JavaScript vanilla, HTML5 y CSS3 enfocada en privacidad inmediata y cero persistencia remota.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Client-Side Security'],
    repoUrl: 'https://github.com/Pablo-Millones/Cipher-Ninja',
    demoUrl: null,
  },
  {
    id: 'antispam-android',
    title: 'Antispam Móvil',
    subtitle: 'Bloqueador Inteligente de Llamadas Android',
    category: 'Seguridad & Mobile',
    year: 'Portafolio',
    status: 'Android Nativo',
    featured: false,
    summary:
      'Aplicación nativa para Android que intercepta, filtra y bloquea automáticamente llamadas no deseadas mediante reglas personalizadas y detección de patrones.',
    problem:
      'El spam telefónico constante interrumpe el flujo de trabajo, y muchas apps consumen batería excesiva en segundo plano.',
    solution:
      'Implementación nativa en Kotlin con Android SDK optimizada para ejecución eficiente en segundo plano y filtrado por reglas.',
    stack: ['Kotlin', 'Android SDK', 'Detección de Patrones'],
    repoUrl: 'https://github.com/Pablo-Millones/AntiSpam-600-80',
    demoUrl: null,
  },
];

export const TECH_STACK = [
  {
    group: 'IA & Automatización',
    accent: 'amber',
    items: [
      'Orquestación de LLMs & Prompt Engineering',
      'NVIDIA NIM & LLMs',
      'DALL·E API',
      'Python',
      'Web Scraping',
      'Generación DOCX / PDF',
      'Macros VBA',
    ],
  },
  {
    group: 'Desarrollo Full Stack & Datos',
    accent: 'emerald',
    items: [
      'JavaScript / TypeScript',
      'React & Tailwind CSS',
      'Node.js',
      'PHP',
      'SQL & MySQL',
      'Kotlin (Android)',
      'APIs REST & Serverless',
    ],
  },
  {
    group: 'Ingeniería, Audio & Hardware',
    accent: 'sky',
    items: [
      'C++ (DSP / VST)',
      'Procesamiento Audio / MIDI',
      'Microcontroladores & Electrónica',
      'Git & GitHub CI',
      'Vercel',
      'Arquitectura ERP / POS',
    ],
  },
];

export const TIMELINE = [
  {
    period: '2025 – Actualidad',
    title: 'Analista de Operaciones Comerciales y Automatización',
    org: 'PROVEPRO',
    type: 'Experiencia',
    points: [
      'Diseño y puesta en producción de Auto Tender y macros en Excel para automatizar búsqueda de productos, validación de precios y generación de cotizaciones/fichas técnicas DOCX y PDF.',
      'Gestión integral de documentación comercial, análisis de especificaciones técnicas y soporte operativo al ciclo de ventas y licitaciones.',
    ],
  },
  {
    period: '2024 – 2025',
    title: 'Desarrollador Web Full Stack',
    org: 'Independiente (Freelance)',
    type: 'Experiencia',
    points: [
      'Diseño, desarrollo y despliegue de aplicaciones web responsivas de extremo a extremo, integrando UI, lógica backend y bases de datos relacionales.',
      'Levantamiento de requerimientos con clientes, pruebas de calidad, mantenimiento evolutivo y documentación técnica.',
    ],
  },
  {
    period: '2022 – 2024',
    title: 'Técnico en Programación y Análisis de Sistemas',
    org: 'Instituto Profesional AIEP',
    type: 'Formación',
    points: [
      'Formación en análisis de sistemas, estructuras de datos, bases de datos relacionales y desarrollo de software.',
      'Idiomas: Español (Nativo) · Inglés B1 Intermedio (EF SET English Certificate 44/100, 2025).',
    ],
  },
];
