type Shot = { src: string; caption: string };

type Project = {
  slug: string;
  title: string;
  category: string;
  kind: 'web' | 'model' | 'video';
  description: string;
  objective: string;
  solution: string;
  architecture: string;
  infrastructure: string;
  publicationNote: string;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
  };
  gallery?: (string | Shot)[];
  // Descripción del clip /videos/{slug}.mp4 (se genera con `npm run clips`).
  clip: string;
  // Versión anterior del mismo sistema: la página muestra la actual y un botón para ver esta.
  previous?: {
    label: string;
    note: string;
    image?: { src: string; alt: string };
    gallery: (string | Shot)[];
  };
};

export const projects: Project[] = [
  {
    slug: 'plataforma-ia-unificada',
    clip: 'Recorrido por JusticIA: consulta al asistente, respuesta, centro de agentes y centro de comando.',
    title: 'Plataforma IA JusticIA',
    category: 'Desarrollo web + IA',
    kind: 'web',
    description: 'Plataforma web que orquesta agentes especializados apoyados por modelos de Machine Learning, Deep Learning e IA: analizador de autos de apertura, anonimizador de sentencias, transcriptor de audios STT y chatbot RAG con recuperación de información.',
    objective: 'Centralizar capacidades de inteligencia artificial en una experiencia web coherente para trabajar con documentos, audio y consultas asistidas.',
    solution: 'Una interfaz Laravel integra servicios especializados para procesamiento documental y flujos conversacionales, manteniendo separados los componentes de ejecución y persistencia.',
    architecture: 'Arquitectura de microservicios orientada a módulos. Un portal central Laravel administra autenticación, permisos y experiencia de usuario; los motores de IA funcionan como APIs internas independientes. PostgreSQL, Redis y colas Celery soportan persistencia, caché y procesamiento asíncrono.',
    infrastructure: 'Infraestructura contenerizada con Docker Compose. Un portal Laravel expuesto a usuarios integra servicios internos FastAPI para análisis, anonimización, transcripción y chatbots. Utiliza PostgreSQL, Redis, colas Celery, almacenamiento de archivos, Ollama para modelos locales y GPU NVIDIA para cargas de IA.',
    publicationNote: 'El caso presenta la arquitectura y las capacidades a nivel general. Las capturas de JusticIA se tomaron con una cuenta y datos ficticios de demostración; se excluyeron las vistas de administración de usuarios, perfil, seguridad y supervisión. No incluye documentos, flujos internos ni credenciales.',
    technologies: ['Laravel', 'React', 'TypeScript', 'PHP', 'Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'pgvector', 'LangChain', 'LangGraph', 'NER', 'STT', 'Gemma 4', 'Ollama', 'Docker'],
    image: {
      src: '/images/projects/JUSTICIA/03-asistente.webp',
      alt: 'Chat de JusticIA: asistente con accesos directos a anonimizar, transcribir y analizar documentos.'
    },
    gallery: [
      { src: '/images/projects/JUSTICIA/01-acceso.webp', caption: 'JusticIA: acceso al portal' },
      { src: '/images/projects/JUSTICIA/02-terminos.webp', caption: 'Términos de uso: procesamiento dentro de la infraestructura institucional' },
      { src: '/images/projects/JUSTICIA/03-asistente.webp', caption: 'Asistente con accesos directos a las herramientas' },
      { src: '/images/projects/JUSTICIA/04-conversacion.webp', caption: 'Conversación de demostración sobre las herramientas disponibles' },
      { src: '/images/projects/JUSTICIA/05-fuentes.webp', caption: 'Fuentes: documentos, diccionarios terminológicos y plantillas' },
      { src: '/images/projects/JUSTICIA/06-centro-agentes.webp', caption: 'Centro de agentes con su disponibilidad' },
      { src: '/images/projects/JUSTICIA/07-centro-comando.webp', caption: 'Centro de comando: actividad por subagente' },
      { src: '/images/projects/JUSTICIA/08-transcriptor.webp', caption: 'Transcriptor: audios ordenados por juicio' },
      { src: '/images/projects/JUSTICIA/09-acta-transcripciones.webp', caption: 'Acta de audiencia preparada desde transcripciones' },
      { src: '/images/projects/JUSTICIA/10-redactor-sentencias.webp', caption: 'Redactor de sentencias con revisión humana obligatoria' },
      { src: '/images/projects/JUSTICIA/11-validador-informe.webp', caption: 'Validador de uso de IA: informe técnico con hallazgos y límites' }
    ]
  },
  {
    slug: 'anonimizador',
    clip: 'Recorrido por el Anonimizador: carga, modo de análisis, entidades detectadas y texto anonimizado sobre un documento ficticio.',
    title: 'Anonimizador',
    category: 'Desarrollo web + IA',
    kind: 'web',
    description: 'Módulo de la Plataforma IA JusticIA que genera una copia de cada documento con los datos sensibles protegidos, con revisión humana antes de aplicar los cambios.',
    objective: 'Preparar documentos para uso institucional resguardando datos personales, sin reemplazar nada hasta que una persona confirme las entidades detectadas.',
    solution: 'Se cargan hasta 50 documentos DOC o DOCX (100 MB en total) y se elige el modo de análisis: rápido, con reconocimiento de entidades y reglas, o profundo, que suma una revisión contextual con un modelo local en Ollama. Cada documento pasa a una bandeja donde se corrigen, agregan o mantienen entidades antes de generar la versión anonimizada.',
    architecture: 'Servicio interno de la Plataforma IA JusticIA. El portal Laravel gestiona la carga, la bandeja y la revisión; un servicio FastAPI ejecuta la detección de entidades (NER) y las reglas, y el modo profundo agrega una pasada con un modelo local. Antes de habilitar la descarga, el flujo exige un control de calidad antes/después y una lista de verificación obligatoria.',
    infrastructure: 'Se ejecuta dentro de la infraestructura contenerizada de la plataforma (Docker Compose), con colas para el procesamiento asíncrono y Ollama para el modelo local.',
    publicationNote: 'Las capturas usan un documento ficticio de demostración. No se publican documentos reales, nombres de intervinientes ni datos de causas.',
    technologies: ['Laravel', 'React', 'FastAPI', 'Python', 'NER', 'Ollama', 'Celery', 'Docker'],
    image: {
      src: '/images/projects/ANONIMIZADOR/01-general.webp',
      alt: 'Vista general del Anonimizador con la bandeja de documentos en revisión.'
    },
    gallery: [
      { src: '/images/projects/ANONIMIZADOR/01-general.webp', caption: 'Vista general: cómo funciona y cómo queda el documento' },
      { src: '/images/projects/ANONIMIZADOR/02-proteger-documento.webp', caption: 'Carga de documentos en modo rápido: entidades y reglas' },
      { src: '/images/projects/ANONIMIZADOR/03-analisis-profundo.webp', caption: 'Modo profundo: revisión contextual con un modelo local' },
      { src: '/images/projects/ANONIMIZADOR/04-revision-entidades.webp', caption: 'Edición y validación de entidades sobre un documento ficticio' },
      { src: '/images/projects/ANONIMIZADOR/05-control-calidad.webp', caption: 'Control de calidad antes/después y checklist obligatorio' },
      { src: '/images/projects/ANONIMIZADOR/06-guia-de-uso.webp', caption: 'Guía de uso del módulo' }
    ]
  },
  {
    slug: '4totop',
    clip: 'Recorrido por 4toTOP: agenda de audiencias, ficha de una causa ficticia y corte de un audio marcando la onda.',
    title: '4toTOP',
    category: 'Desarrollo web',
    kind: 'web',
    description: 'Plataforma web para administrar información, archivos, permisos, comunicaciones y flujos operativos en un mismo entorno.',
    objective: 'Organizar procesos operativos y acceso a información mediante una aplicación web estructurada alrededor de permisos y flujos de trabajo.',
    solution: 'La aplicación utiliza Laravel para el dominio y la persistencia, con componentes Livewire y Volt para una experiencia de administración dinámica.',
    architecture: 'Arquitectura monolítica MVC basada en Laravel. Controladores, modelos y vistas gestionan la lógica del sistema, con Livewire para interfaces dinámicas. Incluye módulos de roles, datos, archivos, correo y reportes dentro de una única aplicación.',
    infrastructure: 'Aplicación Laravel desplegable sobre servidor PHP con base de datos MariaDB. Incluye procesamiento de colas, tareas programadas, Vite para activos frontend y conectividad IMAP para integración de correo.',
    publicationNote: 'Las capturas se tomaron sobre un entorno sin registros reales. En ambas versiones se excluyeron las vistas con nombres de funcionarios, ausencias, cumpleaños, guías telefónicas, planos del edificio, direcciones de sistemas internos, números de causa, correos institucionales y registros de actividad.',
    technologies: ['Laravel', 'Livewire', 'Volt', 'Tailwind CSS', 'Bootstrap', 'DataTables', 'Pest'],
    image: {
      src: '/images/projects/4toTOP/v2/01-inicio.webp',
      alt: 'Portada de 4toTOP V2: turnos, audiencias y herramientas del tribunal en un solo lugar.'
    },
    gallery: [
      { src: '/images/projects/4toTOP/v2/01-inicio.webp', caption: 'Portada con hora, audiencias del día, turnos y encargados' },
      { src: '/images/projects/4toTOP/v2/02-ingresar.webp', caption: 'Ingreso al backoffice' },
      { src: '/images/projects/4toTOP/v2/03-oficios-libertades.webp', caption: 'Oficios y libertades: número correlativo por causa' },
      { src: '/images/projects/4toTOP/v2/04-programacion-diaria.webp', caption: 'Programación diaria por tipo de audiencia y turno' },
      { src: '/images/projects/4toTOP/v2/05-testigos-peritos.webp', caption: 'Testigos y peritos por día' },
      { src: '/images/projects/4toTOP/v2/06-bitacora-pruebas.webp', caption: 'Bitácora de pruebas por juicio y día' },
      { src: '/images/projects/4toTOP/v2/07-documentos.webp', caption: 'Formularios y documentos para descargar' },
      { src: '/images/projects/4toTOP/v2/08-procedimientos.webp', caption: 'Procedimientos del tribunal' },
      { src: '/images/projects/4toTOP/v2/09-buscador-sentencias.webp', caption: 'Buscador de sentencias por RIT, RUC, partes o juez' },
      { src: '/images/projects/4toTOP/v2/10-migracion-unijud.webp', caption: 'Migración UNIJUD: tribunales que ya trabajan en el sistema' },
      { src: '/images/projects/4toTOP/v2/11-convertir-archivos.webp', caption: 'Conversión de archivos: PDF, Word, imágenes y audio' }
    ],
    previous: {
      label: 'V1',
      note: 'Primera versión de 4toTOP, con la portada y el backoffice originales.',
      image: {
        src: '/images/projects/4toTOP/1.webp',
        alt: 'Vista principal de la plataforma 4toTOP.'
      },
      gallery: [
        { src: '/images/projects/4toTOP/01-inicio.webp', caption: 'Portada pública con accesos a los módulos' },
        { src: '/images/projects/4toTOP/04-programacion-diaria.webp', caption: 'Programación diaria de audiencias por turno' },
        { src: '/images/projects/4toTOP/05-procedimientos.webp', caption: 'Biblioteca de procedimientos internos' },
        { src: '/images/projects/4toTOP/08-buscador-sentencias.webp', caption: 'Índice y buscador de sentencias' },
        { src: '/images/projects/4toTOP/09-ausencias.webp', caption: 'Calendario de ausentismo por tipo de permiso' },
        { src: '/images/projects/4toTOP/12-bitacora-pruebas.webp', caption: 'Bitácora pública de pruebas por juicio' },
        { src: '/images/projects/4toTOP/13-convertir-archivos.webp', caption: 'Conversión de PDF a Word y M4A a MP3' },
        { src: '/images/projects/4toTOP/15-iniciar-sesion.webp', caption: 'Inicio de sesión' },
        { src: '/images/projects/4toTOP/18-backoffice-inicio.webp', caption: 'Backoffice: panel de módulos según permisos' },
        { src: '/images/projects/4toTOP/19-backoffice-funcionarios.webp', caption: 'Catálogo global de funcionarios' },
        { src: '/images/projects/4toTOP/21-backoffice-turnos.webp', caption: 'Configuración y envío de la tabla semanal de turnos' },
        { src: '/images/projects/4toTOP/24-backoffice-testigos-peritos.webp', caption: 'Unidad de testigos y peritos con importación desde Excel' },
        { src: '/images/projects/4toTOP/27-backoffice-documentos.webp', caption: 'Biblioteca documental por colecciones' },
        { src: '/images/projects/4toTOP/34-backoffice-insumos-solicitudes.webp', caption: 'Solicitudes de insumos' },
        { src: '/images/projects/4toTOP/39-backoffice-insumos-reportes.webp', caption: 'Reportes de asignación de insumos' },
        { src: '/images/projects/4toTOP/40-backoffice-seguridad-roles.webp', caption: 'Roles de acceso' },
        { src: '/images/projects/4toTOP/44-backoffice-seguridad-permisos.webp', caption: 'Permisos por módulo: ver o gestionar' }
      ]
    }
  },
  {
    slug: 'chatbot-unijud',
    clip: 'Recorrido por Chatbot UNIJUD: pregunta, respuesta con fuentes consultadas y modo de conversación por voz.',
    title: 'Chatbot UNIJUD',
    category: 'Desarrollo web + RAG',
    kind: 'web',
    description: 'Asistente documental con ingesta multiformato, recuperación vectorial, modelos locales y funciones de voz.',
    objective: 'Facilitar la consulta de colecciones documentales mediante conversaciones con contexto recuperado desde fuentes procesadas.',
    solution: 'El sistema combina una interfaz web con servicios de ingesta, indexación y orquestación conversacional para responder sobre documentos disponibles.',
    architecture: 'Arquitectura RAG desacoplada. El frontend Laravel/Vue consume una API FastAPI, que coordina flujos LangGraph, consulta documentos indexados en PostgreSQL con pgvector y utiliza Ollama para generar respuestas. Cada respuesta incorpora contexto recuperado y citas de las fuentes.',
    infrastructure: 'Arquitectura de servicios con Docker Compose: frontend Laravel/Inertia, API FastAPI, PostgreSQL con pgvector para búsqueda semántica y Ollama para modelos locales. Incorpora almacenamiento documental, procesamiento RAG y servicios opcionales de voz mediante Whisper y Kokoro TTS.',
    publicationNote: 'Se publica únicamente una descripción técnica de alto nivel. Las fuentes documentales, configuraciones internas y futuras capturas se revisarán antes de incorporarse.',
    technologies: ['Laravel', 'Vue 3', 'FastAPI', 'LangGraph', 'Ollama', 'PostgreSQL', 'pgvector', 'Faster-Whisper'],
    image: {
      src: '/images/projects/CHATBOT%20RAG/1.webp',
      alt: 'Vista principal del asistente documental Chatbot UNIJUD.'
    },
    gallery: [
      '/images/projects/CHATBOT%20RAG/1.webp',
      '/images/projects/CHATBOT%20RAG/Captura-desde-2026-07-28-21-14-20.webp',
      '/images/projects/CHATBOT%20RAG/Captura-desde-2026-07-28-21-15-12.webp'
    ]
  },
  {
    slug: 'crm-whatsapp',
    clip: 'Recorrido por el CRM: bandeja, conversación de prueba respondida por la IA y catálogo con existencias.',
    title: 'CRM comercial para WhatsApp',
    category: 'Desarrollo web + IA',
    kind: 'web',
    description: 'CRM comercial para atender las consultas de clientes de tu empresa por WhatsApp, respondiendo con información del negocio hasta que se requiere la intervención de una persona.',
    objective: 'Dar una atención comercial más ágil y consistente, conectando cada consulta con la información disponible del negocio.',
    solution: 'El cliente escribe por WhatsApp, el sistema organiza la conversación y el agente consulta la información comercial para entregar una respuesta clara. La atención continúa de forma asistida hasta que la consulta requiere la intervención de un operador humano.',
    architecture: 'Una capa de mensajería recibe las consultas y las conecta con el CRM, donde se concentra la información comercial. La solución incorpora IA en la nube para apoyar la comprensión de consultas y la preparación de respuestas con el contexto disponible.',
    infrastructure: 'Aplicación web con una consola operativa para administrar conversaciones, clientes, productos, inventario y cotizaciones, preparada para acompañar el flujo de atención por WhatsApp.',
    publicationNote: 'El caso se publica sin datos de clientes, teléfonos, conversaciones, cotizaciones, adjuntos, credenciales ni información interna. Las capturas se incorporarán tras su revisión y anonimización.',
    technologies: ['Laravel', 'React', 'FastAPI', 'WhatsApp Cloud API', 'IA en la nube', 'PostgreSQL', 'Redis', 'Docker'],
    image: {
      src: '/images/projects/CRM-WHATSAPP/1.webp',
      alt: 'Vista principal del CRM comercial para WhatsApp.'
    },
    gallery: [
      '/images/projects/CRM-WHATSAPP/1.webp',
      '/images/projects/CRM-WHATSAPP/2.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-03-03.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-03-19.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-03-31.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-03-39.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-04-10.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-04-29.webp',
      '/images/projects/CRM-WHATSAPP/Captura%20desde%202026-08-11%2022-04-36.webp'
    ]
  },
  {
    slug: 'legal-chile-gemma',
    clip: 'Esquema animado del proyecto: fuentes legales, dataset, entrenamiento del adaptador LoRA/QLoRA y evaluación frente al modelo base.',
    title: 'Legal Chile Gemma Fine-tune',
    category: 'Modelo fine-tuneado',
    kind: 'model',
    description: 'Adaptación de Gemma al dominio legal chileno, junto con un agente para extraer y estructurar información jurídica disponible en la web.',
    objective: 'Explorar un modelo especializado para trabajar con legislación chilena, incluyendo leyes, códigos y material legislativo, sin depender de un único flujo manual de consulta.',
    solution: 'Un pipeline prepara datos legales para fine-tuning mediante adaptadores LoRA/QLoRA. En paralelo, un agente de extracción recopila y estructura información legal chilena publicada en la web para apoyar el trabajo con fuentes.',
    architecture: 'Arquitectura de pipeline local para IA jurídica. Recolecta normas desde BCN/Ley Chile, conserva fuentes originales, normaliza y valida documentos, genera fragmentos citables para RAG y construye datasets de entrenamiento. El modelo Gemma se ajusta mediante LoRA/QLoRA y se evalúa comparando el modelo base con el adaptador, siempre usando recuperación de contexto y citas verificables. Incluye una interfaz Streamlit para pruebas manuales.',
    infrastructure: 'Entorno local sobre Ubuntu 24.04 con Python 3.11+, PyTorch y CUDA 12.8. Utiliza una GPU NVIDIA RTX 3080 Ti con 16 GB de VRAM para entrenamiento e inferencia. Almacena datos, índices RAG y resultados en archivos JSONL y bases SQLite con FTS5. El modelo base y los adaptadores LoRA/QLoRA se mantienen localmente, sin requerir servicios cloud.',
    publicationNote: 'El proyecto no sustituye asesoría legal ni publica documentos privados. Las fuentes, licencias y condiciones de uso se revisan antes de integrarlas al conjunto de datos.',
    technologies: ['Python', 'Gemma', 'LoRA', 'QLoRA', 'Transformers', 'PEFT', 'TRL', 'BitsAndBytes']
  },
  {
    slug: 'videos-testigos',
    clip: 'Fragmento de "Derechos como testigo": el mismo guion en ocho estilos sincronizados.',
    title: 'Videos para testigos',
    category: 'Producción audiovisual con IA y código',
    kind: 'video',
    description: 'Serie oficial del tribunal que explica a cada testigo, en lenguaje simple, cuáles son sus derechos, sus obligaciones y qué ocurre durante la audiencia. También se muestra por Zoom a quienes declaran a distancia.',
    objective: 'Que toda persona que llega a declarar, en sala o por Zoom, entienda sus derechos y deberes antes de entrar.',
    solution: 'Tres videos breves con guiones validados según la normativa que se informa a quienes concurren al tribunal. A partir del mismo guion y la misma voz probé ocho estilos visuales, sincronizados escena por escena, para comparar cuál explica mejor cada idea.',
    architecture: 'Primero valido el guion y creo la versión con presentadores en HeyGen: su voz marca los tiempos de todas las demás. Después dirijo a un asistente de código con IA, apoyado en la skill BRAG, para resolver las mismas escenas con cada técnica: 2D con código, un motor 3D en Python, el conector de Blender o tomas generadas con Wan 2.2. Al final se agregan letreros y subtítulos exactos, y se comprueba que la voz no se desfase.',
    infrastructure: 'Producción local en Linux con una GPU NVIDIA. Wan 2.2 corre cuantizado en ComfyUI y RIFE suaviza el movimiento; Blender y el motor propio trabajan sin ventana y retoman desde el último cuadro. HyperFrames compone los textos y FFmpeg une el resultado.',
    publicationNote: 'Material oficial del tribunal, de autoría propia y publicado con autorización. Las personas que presentan son avatares de IA creados en HeyGen. Aquí se muestran fragmentos sin audio; no contienen datos de causas ni de testigos reales.',
    technologies: ['HeyGen', 'Wan 2.2', 'ComfyUI', 'RIFE', 'Blender', 'ModernGL', 'BRAG', 'HyperFrames', 'FFmpeg'],
    gallery: [
      { src: '/images/projects/testigos/01-durante-la-audiencia.webp', caption: 'Durante la audiencia: qué hacer si escuchas “¡Objeción!”' },
      { src: '/images/projects/testigos/02-obligaciones.webp', caption: 'Obligaciones como testigo: explicar los hechos en detalle' },
      { src: '/images/projects/testigos/03-derechos-resumen.webp', caption: 'Derechos como testigo: resumen de los cinco derechos' },
      { src: '/images/projects/testigos/04-evita-gestos.webp', caption: 'Durante la audiencia: responder en voz alta, sin gestos' },
      { src: '/images/projects/testigos/05-arcade-final.webp', caption: 'Versión arcade: cada derecho es un nivel completado' }
    ]
  },
  {
    slug: 'proviemplea',
    clip: 'Recorrido por ProviEmplea: portada, vitrina de talentos, CV protegido, contacto intermediado y panel de administración.',
    title: 'ProviEmplea 2026',
    category: 'Proyecto académico · Full stack',
    kind: 'web',
    description: 'Plataforma de intermediación laboral municipal con búsqueda inversa: empresas validadas buscan talentos mediante CV protegidos y solicitan el contacto a través del Departamento de Empleo.',
    objective: 'Ordenar y digitalizar la intermediación laboral municipal (inscripción, perfilamiento, derivación y seguimiento) sin exponer datos personales de quienes buscan empleo.',
    solution: 'Tres portales sobre una misma API: personas completan su perfil y cargan su CV con consentimiento; empresas validadas revisan una vitrina de CV ciegos y piden contacto; el equipo municipal valida perfiles, gestiona solicitudes, deja notas internas y exporta reportes.',
    architecture: 'Monorepo con backend y frontend separados. Una API REST Laravel versionada bajo /api/v1, autenticada con Bearer Token (Sanctum) y documentada con Swagger/OpenAPI, concentra reglas de privacidad, policies, auditoría y rate limiting. El frontend Laravel + React con Inertia y TypeScript consume la API mediante servicios tipados. El análisis de CV funciona con expresiones regulares por defecto, con Ollama local u OpenAI como opción configurable.',
    infrastructure: 'Backend en Docker Compose con PHP-FPM, Nginx, MySQL, cola en base de datos, scheduler, Mailpit y LibreOffice para procesar documentos. El frontend se ejecuta con Vite. Incluye un widget de accesibilidad propio con opciones de texto, contraste y navegación.',
    publicationNote: 'Proyecto académico desarrollado para una evaluación de IPSS; no es un sistema oficial de la Municipalidad de Providencia. Todas las capturas usan cuentas y datos de demostración.',
    technologies: ['Laravel', 'Sanctum', 'React', 'TypeScript', 'Inertia', 'Tailwind CSS', 'MySQL', 'Swagger/OpenAPI', 'Docker', 'Ollama'],
    image: {
      src: '/images/projects/proviemplea/01-01-inicio-portada.webp',
      alt: 'Portada pública de ProviEmplea 2026.'
    },
    gallery: [
      { src: '/images/projects/proviemplea/01-01-inicio-portada.webp', caption: 'Portada pública' },
      { src: '/images/projects/proviemplea/01-02-accesos-persona-empresa-admin.webp', caption: 'Accesos para personas, empresas y gestión municipal' },
      { src: '/images/projects/proviemplea/01-04-flujo-de-uso.webp', caption: 'Flujo: del perfil laboral a la solicitud intermediada' },
      { src: '/images/projects/proviemplea/01-08-registro-persona.webp', caption: 'Registro de persona o empresa' },
      { src: '/images/projects/proviemplea/01-13-panel-accesibilidad.webp', caption: 'Widget de accesibilidad' },
      { src: '/images/projects/proviemplea/02-01-panel-persona.webp', caption: 'Panel persona: perfil laboral y carga de CV' },
      { src: '/images/projects/proviemplea/02-02-perfil-laboral-carga-cv-protegido.webp', caption: 'Consentimiento y estado del CV protegido' },
      { src: '/images/projects/proviemplea/03-01-panel-empresa-vitrina-talentos.webp', caption: 'Panel empresa: vitrina de talentos' },
      { src: '/images/projects/proviemplea/03-03-cv-protegido-educacion-experiencia.webp', caption: 'CV ciego: educación y experiencia sin datos de contacto' },
      { src: '/images/projects/proviemplea/03-04-contacto-intermediado.webp', caption: 'Solicitud de contacto intermediado' },
      { src: '/images/projects/proviemplea/04-01-panel-admin-metricas.webp', caption: 'Panel de administración con indicadores' },
      { src: '/images/projects/proviemplea/04-02-gestion-talentos-empresas-solicitudes.webp', caption: 'Gestión de talentos, empresas y solicitudes' },
      { src: '/images/projects/proviemplea/04-03-notas-reportes-configuracion-ia.webp', caption: 'Notas internas, reportes y configuración de IA' }
    ]
  },
  {
    slug: 'ventasfix',
    clip: 'Recorrido por VentasFix: tienda, catálogo, carrito, checkout demostrativo y backoffice.',
    title: 'VentasFix',
    category: 'Proyecto académico · Full stack',
    kind: 'web',
    description: 'Plataforma full stack con un backoffice administrativo protegido por roles y una tienda pública independiente, ambas sobre una API REST compartida.',
    objective: 'Construir una solución de extremo a extremo y reproducible: autenticación, autorización por roles, CRUD de usuarios, productos y clientes, y un catálogo público con carrito y checkout.',
    solution: 'El backoffice permite administrar usuarios, productos con imagen y clientes empresa, con un dashboard alimentado desde la base de datos. La tienda ofrece catálogo con búsqueda, filtros, orden y paginación, carrito persistente y un checkout demostrativo para personas o empresas, sin pago real.',
    architecture: 'Monorepo con dos SPA React independientes y un backend FastAPI común. El backend sigue el flujo Router → Controller → Service → Repository → SQLAlchemy, con RBAC como dependencia, validación con Pydantic y un contrato de errores uniforme. En el frontend, TanStack Query administra el estado remoto y Zustand la sesión, el carrito y las preferencias.',
    infrastructure: 'Docker Compose con la API FastAPI, PostgreSQL con migraciones Alembic, Redis para sesiones y almacenamiento local de imágenes. Seguridad con Argon2, access tokens JWT en memoria, refresh tokens en cookies HttpOnly con rotación y revocación, y rate limiting en el login. Calidad verificada con Pytest, Ruff, mypy, Vitest y ESLint.',
    publicationNote: 'Proyecto académico individual para Desarrollo de Software Web I (IPSS). Todas las capturas usan datos de demostración y el checkout no procesa pagos.',
    technologies: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'Docker'],
    image: {
      src: '/images/projects/ventasfix/tienda-02-inicio.webp',
      alt: 'Portada de la tienda pública de VentasFix.'
    },
    gallery: [
      { src: '/images/projects/ventasfix/tienda-02-inicio.webp', caption: 'Tienda: productos destacados' },
      { src: '/images/projects/ventasfix/tienda-03-catalogo.webp', caption: 'Catálogo con búsqueda, filtros y orden' },
      { src: '/images/projects/ventasfix/tienda-04-detalle-producto.webp', caption: 'Detalle de producto' },
      { src: '/images/projects/ventasfix/tienda-05-carrito.webp', caption: 'Carrito persistente' },
      { src: '/images/projects/ventasfix/tienda-10-checkout-empresa.webp', caption: 'Checkout demostrativo para empresas' },
      { src: '/images/projects/ventasfix/tienda-07-login.webp', caption: 'Inicio de sesión opcional' },
      { src: '/images/projects/ventasfix/tienda-08-accesibilidad.webp', caption: 'Preferencias de accesibilidad' },
      { src: '/images/projects/ventasfix/backoffice-01-login.webp', caption: 'Backoffice: acceso de trabajadores' },
      { src: '/images/projects/ventasfix/backoffice-02-dashboard.webp', caption: 'Dashboard con datos de la base' },
      { src: '/images/projects/ventasfix/backoffice-03-usuarios.webp', caption: 'Usuarios y roles' },
      { src: '/images/projects/ventasfix/backoffice-05-productos.webp', caption: 'Productos: precios y existencias' },
      { src: '/images/projects/ventasfix/backoffice-11-detalle-producto.webp', caption: 'Ficha de producto' },
      { src: '/images/projects/ventasfix/backoffice-08-nuevo-cliente.webp', caption: 'Alta de cliente empresa' },
      { src: '/images/projects/ventasfix/backoffice-error-403.webp', caption: 'Vista de error 403 por permisos' }
    ]
  }
];

/* Capas de la arquitectura, en el orden en que las recorre una solicitud (o una escena, en los proyectos de video). */
const layerOf: [string, string[]][] = [
  ['Imagen y 3D', ['Blender', 'ModernGL']],
  ['Interfaz', ['React', 'Vue 3', 'TypeScript', 'Inertia', 'Livewire', 'Volt', 'Tailwind CSS', 'Bootstrap', 'DataTables', 'TanStack Query', 'Zustand']],
  ['Aplicación y servicios', ['Laravel', 'PHP', 'FastAPI', 'Python', 'Celery', 'Sanctum', 'Swagger/OpenAPI', 'WhatsApp Cloud API']],
  ['Modelos e IA', ['LangChain', 'LangGraph', 'Ollama', 'Gemma', 'Gemma 4', 'NER', 'STT', 'Faster-Whisper', 'IA en la nube', 'HeyGen', 'Wan 2.2', 'ComfyUI', 'RIFE']],
  ['Entrenamiento', ['LoRA', 'QLoRA', 'Transformers', 'PEFT', 'TRL', 'BitsAndBytes']],
  ['Montaje', ['BRAG', 'HyperFrames', 'FFmpeg']],
  ['Datos', ['PostgreSQL', 'pgvector', 'MySQL', 'Redis', 'SQLAlchemy']],
  ['Entorno y pruebas', ['Docker', 'Vite', 'Pest']]
];

export function layersOf(technologies: string[]) {
  const missing = technologies.filter((t) => !layerOf.some(([, list]) => list.includes(t)));
  if (missing.length) throw new Error(`Tecnologías sin capa en layerOf: ${missing.join(', ')}`);
  return layerOf.map(([name, list]) => ({ name, items: list.filter((t) => technologies.includes(t)) })).filter((l) => l.items.length);
}
