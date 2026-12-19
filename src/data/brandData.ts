import type { ComponentType } from 'react';
import {
  Sparkles,
  Cpu,
  Home,
  Code2,
  Smartphone,
  Music,
  Gauge,
  GraduationCap,
  Store,
  Workflow,
  Cloud,
  Wifi,
} from 'lucide-react';

export type ViewId = 'inicio' | 'proyectos' | 'stack' | 'conectar';

export type ProjectCategory =
  | 'Todos'
  | 'Apps & IA'
  | 'Software & Negocios'
  | 'Software & Utilidades'
  | 'Educación';

export type ServiceType = 'ai-app' | 'aura-domotica' | 'soporte-tecnico';
export type ScopeLevel = 'basico' | 'profesional' | 'a-medida';

export interface ProjectActionConfig {
  publicUrl?: string;
  publicLabel: string;
  requestLabel: string;
  requestContext: string;
  kind: 'playstore' | 'apk' | 'demo' | 'repo';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  status: string;
  statusTone: 'emerald' | 'blue' | 'cyan' | 'indigo' | 'amber';
  shortDescription: string;
  fullDescription: string;
  architectureSummary: string;
  keyFeatures: string[];
  stack: string[];
  year: string;
  platformLabel: string;
  icon: ComponentType<{ className?: string }>;
  action: ProjectActionConfig;
  backdropImage: string;
  previewImage?: string;
}

export interface CertificateModule {
  title: string;
  completedAt: string;
  verifyUrl?: string;
  verifyCode?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialTag: string;
  issuedDate: string;
  serialOrId: string;
  summary: string;
  verifyUrl?: string;
  verifyLabel: string;
  credlyUrl?: string;
  modules: CertificateModule[];
}

export interface EcosystemDomainBar {
  id: string;
  label: string;
  countLabel: string;
  ratio: number; // proportional visual weight (0-100) derived from real portfolio scope
  accentHex: string;
  systems: string;
  detail: string;
  thumbnail: string;
  targetView: ViewId;
}

export interface VisualMatrixRow {
  id: string;
  domainId: string;
  name: string;
  domain: string;
  platform: string;
  status: string;
  statusTone: 'emerald' | 'blue' | 'cyan' | 'indigo' | 'amber';
  thumbnail: string;
  targetView: ViewId;
  servicePreset?: ServiceType;
}

export const BRAND_ASSETS = {
  heroNeural: '/src/assets/images/hero_neural_architecture_1797007666616.jpg',
  heroSmartAiBanner: '/src/assets/images/hero_smart_ai_banner_1797031287499.jpg',
  auraSmartSpace: '/src/assets/images/aura_smart_architecture_1797007668502.jpg',
  artRtMusic: '/src/assets/images/art_rt_music_audio_1797013200880.jpg',
  artRtAiFlow: '/src/assets/images/art_rt_ai_flow_industrial_1797013203523.jpg',
  artSimplePos: '/src/assets/images/art_simplepos_commerce_1797013204312.jpg',
  artVertex: '/src/assets/images/art_vertex_hardware_1797013204900.jpg',
  artGcpServer: '/src/assets/images/art_gcp_cloud_server_1797013206371.jpg',
  artEcosystem: '/src/assets/images/art_ecosystem_editorial_1797013216998.jpg',
};

export const BRAND_LINKS = {
  linkedin: 'https://www.linkedin.com/in/rt-innovation-studio159',
  whatsappNumber: '563343258205',
  credly: 'https://www.credly.com/users/alberto-rodriguez.5fdfbb43',
};

export const HERO_SPECIALTIES = [
  { label: 'Apps con Inteligencia Artificial', accent: '#60A5FA' },
  { label: 'Arquitectura Cloud en GCP', accent: '#22D3EE' },
  { label: 'Espacios Inteligentes Aura', accent: '#34D399' },
  { label: 'Software Operativo a Medida', accent: '#A78BFA' },
];

/**
 * URLs públicas opcionales por proyecto.
 * Mientras permanezcan vacías (''), el modal técnico muestra un botón funcional
 * de solicitud directa vía WhatsApp con contexto del proyecto. Al colocar una
 * URL real aquí, el botón cambia automáticamente a enlace externo directo.
 */
export const PROJECT_PUBLIC_URLS: Record<string, string> = {
  'rt-music': '',
  'rt-ai-flow': '',
  'project-ripple': '',
  'simplepos-ia': '',
  'vertex-rt': '',
  'back-to-the-vortex-kids': '',
};

/**
 * Capturas reales opcionales por proyecto (y estación GCP).
 * Mientras permanezcan vacías (''), se renderiza la composición editorial
 * personalizada (fotografía dark-studio + telemetría vectorial animada).
 * Para sustituir cualquiera por una captura de pantalla directa, asigna aquí su ruta.
 */
export const PROJECT_PREVIEW_IMAGES: Record<string, string> = {
  'rt-music': '',
  'rt-ai-flow': '',
  'project-ripple': '',
  'simplepos-ia': '',
  'vertex-rt': '',
  'back-to-the-vortex-kids': '',
  'gcp-station': '',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ECOSYSTEM_METRICS = [
  {
    label: 'Proyectos activos',
    value: '06',
    detail: 'Apps, IA y software',
    bars: [42, 68, 55, 84, 72, 100],
    accent: '#4285F4',
  },
  {
    label: 'Divisiones de marca',
    value: '02',
    detail: 'Software y Smart Spaces',
    bars: [65, 100, 74, 92, 80, 95],
    accent: '#22D3EE',
  },
  {
    label: 'Cursos Google AI',
    value: '08',
    detail: 'Certificación verificada',
    bars: [50, 62, 74, 82, 90, 100],
    accent: '#34D399',
  },
  {
    label: 'Entorno de compilación',
    value: 'GCP',
    detail: 'Compute Engine VM',
    bars: [78, 86, 82, 94, 90, 98],
    accent: '#A78BFA',
  },
];

export const ECOSYSTEM_DISTRIBUTION: EcosystemDomainBar[] = [
  {
    id: 'apps-ia',
    label: 'Apps Móviles & IA',
    countLabel: '03 sistemas',
    ratio: 88,
    accentHex: '#4285F4',
    systems: 'RT Music · RT AI Flow · Project Ripple PRO HD',
    detail: 'Android nativo, Kotlin, Gemini API y publicación en Google Play Console.',
    thumbnail: BRAND_ASSETS.artRtMusic,
    targetView: 'proyectos',
  },
  {
    id: 'software-negocios',
    label: 'Software & Rendimiento',
    countLabel: '02 suites',
    ratio: 72,
    accentHex: '#34D399',
    systems: 'SimplePOS + IA · Vertex.RT Engine',
    detail: 'Punto de venta en producción comercial y afinación de sistemas Windows.',
    thumbnail: BRAND_ASSETS.artSimplePos,
    targetView: 'proyectos',
  },
  {
    id: 'cloud-gcp',
    label: 'Cloud & Build Pipeline',
    countLabel: 'GCP VM',
    ratio: 78,
    accentHex: '#22D3EE',
    systems: 'Estación Cloud en GCP · Gradle Remote Build',
    detail: 'Máquina virtual dedicada en Compute Engine para Android Studio y APKs.',
    thumbnail: BRAND_ASSETS.artGcpServer,
    targetView: 'proyectos',
  },
  {
    id: 'aura-domotica',
    label: 'Domótica Aura Smart Spaces',
    countLabel: 'IP / LAN',
    ratio: 68,
    accentHex: '#06B6D4',
    systems: 'Aura Smart Spaces by. RT',
    detail: 'Automatización residencial Alexa/Smart Home y redes de cámaras IP/LAN.',
    thumbnail: BRAND_ASSETS.auraSmartSpace,
    targetView: 'conectar',
  },
  {
    id: 'formacion-ia',
    label: 'Acreditación Google AI',
    countLabel: '08 / 08',
    ratio: 100,
    accentHex: '#A78BFA',
    systems: 'Google AI Professional · Santander Gemini',
    detail: '8 módulos verificables en Coursera + credencial acreditada de Gemini.',
    thumbnail: BRAND_ASSETS.artEcosystem,
    targetView: 'stack',
  },
];

export const VISUAL_MATRIX_ROWS: VisualMatrixRow[] = [
  {
    id: 'row-simplepos',
    domainId: 'software-negocios',
    name: 'SimplePOS + IA',
    domain: 'Comercio',
    platform: 'React · POS · IA',
    status: 'En Producción',
    statusTone: 'emerald',
    thumbnail: BRAND_ASSETS.artSimplePos,
    targetView: 'proyectos',
  },
  {
    id: 'row-rt-music',
    domainId: 'apps-ia',
    name: 'RT Music + Viernes AI',
    domain: 'Audio IA',
    platform: 'Kotlin · Gemini',
    status: 'Beta · APK',
    statusTone: 'cyan',
    thumbnail: BRAND_ASSETS.artRtMusic,
    targetView: 'proyectos',
  },
  {
    id: 'row-rt-ai-flow',
    domainId: 'apps-ia',
    name: 'RT AI Flow',
    domain: 'Industrial',
    platform: 'Móvil · QA IA',
    status: 'En Desarrollo',
    statusTone: 'indigo',
    thumbnail: BRAND_ASSETS.artRtAiFlow,
    targetView: 'proyectos',
  },
  {
    id: 'row-vertex',
    domainId: 'software-negocios',
    name: 'Vertex.RT Engine',
    domain: 'Sistemas',
    platform: 'Win64 · PowerShell',
    status: 'Activo',
    statusTone: 'cyan',
    thumbnail: BRAND_ASSETS.artVertex,
    targetView: 'proyectos',
  },
  {
    id: 'row-gcp',
    domainId: 'cloud-gcp',
    name: 'Estación Cloud en GCP',
    domain: 'DevOps',
    platform: 'Compute Engine',
    status: 'Online',
    statusTone: 'blue',
    thumbnail: BRAND_ASSETS.artGcpServer,
    targetView: 'proyectos',
  },
  {
    id: 'row-aura',
    domainId: 'aura-domotica',
    name: 'Aura Smart Spaces',
    domain: 'Domótica',
    platform: 'Smart Home · IP',
    status: 'Disponible',
    statusTone: 'emerald',
    thumbnail: BRAND_ASSETS.auraSmartSpace,
    targetView: 'conectar',
    servicePreset: 'aura-domotica',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rt-music',
    title: 'RT Music',
    category: 'Apps & IA',
    status: 'Beta · APK Funcional',
    statusTone: 'cyan',
    shortDescription:
      'Reproductor y plataforma musical inteligente desarrollada en Android Studio con interfaz de inspiración neural.',
    fullDescription:
      'Integra la API de Gemini y un copiloto de voz propio llamado Viernes AI, diseñado para ajustar dinámicamente BPMs, frecuencias y presets de género según la actividad (entrenamiento, fiestas o enfoque). Compilada mediante entorno cloud en GCP.',
    architectureSummary:
      'Aplicación nativa Android compilada de forma remota sobre máquina virtual dedicada en Google Cloud Platform (Compute Engine), conectando reproducción de audio con inferencia contextual en Gemini API.',
    keyFeatures: [
      'Copiloto de voz Viernes AI con interpretación de intención y contexto.',
      'Ajuste dinámico de BPMs, frecuencias y presets según actividad (entrenamiento, fiestas o enfoque).',
      'Interfaz oscura de inspiración neural optimizada para control inmediato.',
      'Build Beta en APK funcional compilada desde pipeline remoto en GCP.',
    ],
    stack: ['Android Studio', 'Kotlin', 'Gemini API', 'Diseño UI Neural'],
    year: '2026',
    platformLabel: 'Android · Gemini API',
    icon: Music,
    backdropImage: BRAND_ASSETS.artRtMusic,
    previewImage: PROJECT_PREVIEW_IMAGES['rt-music'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['rt-music'],
      publicLabel: 'Descargar APK Beta',
      requestLabel: 'Solicitar acceso APK Beta vía WhatsApp',
      requestContext:
        'Hola Alberto, me interesa probar el APK Beta de RT Music (con Viernes AI) y conocer más sobre su arquitectura.',
      kind: 'apk',
    },
  },
  {
    id: 'rt-ai-flow',
    title: 'RT AI Flow',
    category: 'Apps & IA',
    status: 'En Desarrollo',
    statusTone: 'indigo',
    shortDescription:
      'Plataforma especializada para el control operativo y supervisión técnica en procesos industriales de recubrimiento y sandblasting.',
    fullDescription:
      'Diseñada para estandarizar flujos de trabajo en taller, bitácoras técnicas, control de calidad en recubrimientos industriales y asistencia inteligente para supervisores en campo.',
    architectureSummary:
      'Arquitectura móvil orientada a operación en campo y taller industrial, con captura estructurada de parámetros técnicos y validación asistida mediante modelos de IA.',
    keyFeatures: [
      'Estandarización digital de flujos en procesos de sandblasting y recubrimiento.',
      'Bitácoras técnicas estructuradas para trazabilidad y control operativo.',
      'Control de calidad en recubrimientos industriales y asistencia inteligente a supervisores.',
    ],
    stack: ['Desarrollo Móvil', 'Flujos con IA', 'Gestión Operativa Industrial'],
    year: '2026',
    platformLabel: 'Móvil · Flujos IA',
    icon: Workflow,
    backdropImage: BRAND_ASSETS.artRtAiFlow,
    previewImage: PROJECT_PREVIEW_IMAGES['rt-ai-flow'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['rt-ai-flow'],
      publicLabel: 'Explorar demo técnica',
      requestLabel: 'Solicitar demostración de RT AI Flow',
      requestContext:
        'Hola Alberto, me gustaría conocer el avance de RT AI Flow para control operativo de recubrimientos y sandblasting.',
      kind: 'demo',
    },
  },
  {
    id: 'project-ripple',
    title: 'Project Ripple PRO HD',
    category: 'Apps & IA',
    status: 'Publicada en Google Play',
    statusTone: 'blue',
    shortDescription:
      'Aplicación móvil de alto rendimiento enfocada en fluidez visual y experiencia de usuario optimizada.',
    fullDescription:
      'Proyecto llevado de extremo a extremo desde el prototipado y pruebas hasta el empaquetado, cumplimiento de políticas y publicación oficial en Google Play Store.',
    architectureSummary:
      'Ciclo de vida completo en Android: diseño UI/UX de baja latencia, empaquetado firmado (AAB), cumplimiento de políticas y despliegue productivo en Google Play Console.',
    keyFeatures: [
      'Experiencia visual fluida priorizando respuesta táctil inmediata y estabilidad.',
      'Ciclo integral de pruebas, optimización de recursos y empaquetado final.',
      'Cumplimiento completo de lineamientos y publicación en Google Play Store.',
    ],
    stack: ['Android', 'Google Play Console', 'Optimización UI/UX'],
    year: '2026',
    platformLabel: 'Google Play · Android',
    icon: Smartphone,
    backdropImage: BRAND_ASSETS.heroNeural,
    previewImage: PROJECT_PREVIEW_IMAGES['project-ripple'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['project-ripple'],
      publicLabel: 'Abrir en Google Play',
      requestLabel: 'Solicitar enlace de Google Play vía WhatsApp',
      requestContext:
        'Hola Alberto, me gustaría recibir el enlace directo a Project Ripple PRO HD en Google Play Store.',
      kind: 'playstore',
    },
  },
  {
    id: 'simplepos-ia',
    title: 'SimplePOS + IA',
    category: 'Software & Negocios',
    status: 'En Producción',
    statusTone: 'emerald',
    shortDescription:
      'Sistema inteligente de Punto de Venta (POS) y administración de inventario diseñado para comercios locales.',
    fullDescription:
      'Control de ventas en tiempo real, gestión de stock, cortes de caja ágiles y análisis asistido por IA para facilitar la operación diaria de tiendas físicas. Operando activamente en comercios reales.',
    architectureSummary:
      'Aplicación web/app React orientada a alta disponibilidad en mostrador, combinando lógica transaccional de punto de venta con análisis asistido por IA.',
    keyFeatures: [
      'Registro de ventas en tiempo real y administración estructurada de inventario.',
      'Cortes de caja ágiles diseñados para reducir fricción en cierre diario.',
      'Análisis asistido por IA para rotación y decisiones operativas en comercios reales.',
    ],
    stack: ['Web/App React', 'Lógica POS', 'Asistencia con IA'],
    year: '2026',
    platformLabel: 'Web / App · POS',
    icon: Store,
    backdropImage: BRAND_ASSETS.artSimplePos,
    previewImage: PROJECT_PREVIEW_IMAGES['simplepos-ia'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['simplepos-ia'],
      publicLabel: 'Abrir plataforma demo',
      requestLabel: 'Solicitar demo de SimplePOS + IA',
      requestContext:
        'Hola Alberto, me interesa ver una demo en vivo de SimplePOS + IA para operación de punto de venta e inventario.',
      kind: 'demo',
    },
  },
  {
    id: 'vertex-rt',
    title: 'Vertex.RT: AI Performance Engine',
    category: 'Software & Utilidades',
    status: 'Proyecto Activo',
    statusTone: 'cyan',
    shortDescription: 'Suite de optimización y rendimiento para equipos Windows.',
    fullDescription:
      'Conjunto de utilidades de ingeniería enfocadas en reducir latencia del sistema, depurar servicios en segundo plano, diagnosticar cuellos de botella y ajustar perfiles energéticos en estaciones de trabajo Windows.',
    architectureSummary:
      'Motor modular de diagnóstico y afinación reversible sobre arquitectura Windows para estaciones de desarrollo y productividad.',
    keyFeatures: [
      'Perfiles dedicados para desarrollo, productividad y cargas intensivas.',
      'Diagnóstico limpio de servicios y procesos sin sobrecarga residente.',
      'Ajustes seguros y reversibles orientados a estabilidad y baja latencia.',
    ],
    stack: ['Windows Internals', 'PowerShell', 'Optimización de Sistemas', 'IA Diagnóstica'],
    year: '2026',
    platformLabel: 'Windows · PowerShell',
    icon: Gauge,
    backdropImage: BRAND_ASSETS.artVertex,
    previewImage: PROJECT_PREVIEW_IMAGES['vertex-rt'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['vertex-rt'],
      publicLabel: 'Ver releases de Vertex.RT',
      requestLabel: 'Solicitar información de Vertex.RT',
      requestContext:
        'Hola Alberto, quisiera conocer más sobre Vertex.RT: AI Performance Engine para optimización de equipos Windows.',
      kind: 'repo',
    },
  },
  {
    id: 'back-to-the-vortex-kids',
    title: 'Back To The Vortex.Kids',
    category: 'Educación',
    status: 'Prototipo',
    statusTone: 'amber',
    shortDescription:
      'Ecosistema de aplicaciones y juegos educativos interactivos impulsados por IA.',
    fullDescription:
      'Entorno de aprendizaje lúdico diseñado para estimular la curiosidad, la lógica y la creatividad infantil mediante retos adaptativos y narrativas interactivas seguras impulsadas por inteligencia artificial.',
    architectureSummary:
      'Prototipo web interactivo con guardrails estrictos de contenido infantil y dinámicas educativas adaptativas por rango de edad.',
    keyFeatures: [
      'Guardrails de seguridad infantil y lenguaje adaptado por etapa de aprendizaje.',
      'Retos lúdicos con retroalimentación visual clara e inmediata.',
      'Núcleo modular para incorporar nuevas experiencias educativas.',
    ],
    stack: ['React', 'Tailwind CSS', 'Google AI Studio', 'Diseño Educativo'],
    year: '2026',
    platformLabel: 'Web · Google AI Studio',
    icon: GraduationCap,
    backdropImage: BRAND_ASSETS.artEcosystem,
    previewImage: PROJECT_PREVIEW_IMAGES['back-to-the-vortex-kids'] || undefined,
    action: {
      publicUrl: PROJECT_PUBLIC_URLS['back-to-the-vortex-kids'],
      publicLabel: 'Probar prototipo',
      requestLabel: 'Solicitar demo de Back To The Vortex.Kids',
      requestContext:
        'Hola Alberto, me gustaría conocer el prototipo educativo Back To The Vortex.Kids.',
      kind: 'demo',
    },
  },
];

export const GCP_CLOUD_HIGHLIGHT = {
  eyebrow: 'Infraestructura & DevOps · Entorno Cloud en GCP',
  title: 'Estación Cloud en GCP',
  description:
    'Aprovisionamiento y despliegue de una máquina virtual dedicada en la nube para superar cuellos de botella de hardware local, configurada como estación de trabajo remota para ejecutar Android Studio, entornos de desarrollo pesados y compilación directa de APKs — incluyendo la build Beta funcional de RT Music.',
  capabilities: [
    'Google Cloud Compute Engine',
    'Remote Dev Environment',
    'APK Build Pipeline',
    'Cloud Architecture',
  ],
  specs: [
    { key: 'Plataforma', value: 'Google Cloud Compute Engine' },
    { key: 'Estación remota', value: 'Android Studio · SDK & Gradle' },
    { key: 'Entregable', value: 'RT Music Beta APK Pipeline' },
    { key: 'Propósito', value: 'Cómputo dedicado sin cuello de botella local' },
  ],
  backdropImage: BRAND_ASSETS.artGcpServer,
  previewImage: PROJECT_PREVIEW_IMAGES['gcp-station'] || undefined,
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-ai-cert',
    title: 'Google AI Professional Certificate',
    issuer: 'Google · Coursera',
    credentialTag: '8 de 8 módulos completados',
    issuedDate: '25 Nov 2026',
    serialOrId: '79XK9V66RRM9',
    summary:
      'Certificación profesional integral de Google (8 cursos completados) que abarca fundamentos de IA, generación de contenido, investigación estratégica, análisis de datos, IA generativa, construcción y despliegue de aplicaciones con portafolio práctico.',
    verifyUrl: 'https://coursera.org/verify/professional-cert/79XK9V66RRM9',
    verifyLabel: 'Verificar en Coursera',
    credlyUrl: BRAND_LINKS.credly,
    modules: [
      {
        title: '01. Google AI Fundamentals',
        completedAt: '16 Oct 2026',
        verifyUrl: 'https://coursera.org/verify/O78U3ENTDHCK',
        verifyCode: 'O78U3ENTDHCK',
      },
      {
        title: '02. AI for Brainstorming and Planning',
        completedAt: '26 Oct 2026',
        verifyUrl: 'https://coursera.org/verify/QLEPDU4NITAG',
        verifyCode: 'QLEPDU4NITAG',
      },
      {
        title: '03. AI for Research and Insights',
        completedAt: '27 Oct 2026',
        verifyUrl: 'https://coursera.org/verify/NL0GKZ2ZAI4E',
        verifyCode: 'NL0GKZ2ZAI4E',
      },
      {
        title: '04. AI for Content Creation',
        completedAt: '04 Nov 2026',
        verifyUrl: 'https://coursera.org/verify/HX7V9M97BJCB',
        verifyCode: 'HX7V9M97BJCB',
      },
      {
        title: '05. AI for Data Analysis',
        completedAt: '10 Nov 2026',
        verifyUrl: 'https://coursera.org/verify/1PY03QGYOEJM',
        verifyCode: '1PY03QGYOEJM',
      },
      {
        title: '06. AI for App Building',
        completedAt: '23 Nov 2026',
        verifyUrl: 'https://coursera.org/verify/Y5BGCQYOMCQC',
        verifyCode: 'Y5BGCQYOMCQC',
      },
      {
        title: '07. AI for Writing and Communicating',
        completedAt: '24 Nov 2026',
        verifyUrl: 'https://coursera.org/verify/2TM5AC9X8F4U',
        verifyCode: '2TM5AC9X8F4U',
      },
      {
        title: '08. AI for App Deployment (Generative AI)',
        completedAt: '25 Nov 2026',
        verifyUrl: 'https://coursera.org/verify/UXAIZXZOYM2I',
        verifyCode: 'UXAIZXZOYM2I',
      },
    ],
  },
  {
    id: 'santander-gemini',
    title: 'Domina la IA con Gemini',
    issuer: 'Santander Open Academy · Google Gemini',
    credentialTag: 'Certificado acreditado',
    issuedDate: '10 Sep 2026',
    serialOrId: 'OA-2026-0910003178030',
    summary:
      'Especialización enfocada en ingeniería de prompts avanzada, automatización de flujos y productividad profesional dentro del ecosistema Gemini (2.0 horas con evaluación final aprobada).',
    verifyLabel: 'Credencial verificada',
    modules: [
      {
        title: '01. Fundamentos e Ingeniería de Prompts con Gemini',
        completedAt: '10 Sep 2026',
      },
      {
        title: '02. Automatización, Flujos y Productividad en Gemini',
        completedAt: '10 Sep 2026',
      },
      {
        title: '03. Autoevaluación Final Aprobada (2.0 horas)',
        completedAt: '10 Sep 2026',
      },
    ],
  },
];

export const TECH_STACK_COLUMNS = [
  {
    layerCode: 'LAYER 01 // IA & CLOUD',
    title: 'IA & Cloud',
    subtitle: 'Modelos generativos e infraestructura',
    icon: Cloud,
    accentColor: 'text-zinc-200',
    headerImage: BRAND_ASSETS.artGcpServer,
    items: [
      {
        name: 'Google AI Studio',
        role: 'Prototipado y evaluación de prompts',
        tag: 'Core',
      },
      {
        name: 'Gemini API',
        role: 'Integración multimodal y copiloto Viernes AI',
        tag: 'Producción',
      },
      {
        name: 'Google Cloud Platform (GCP)',
        role: 'Compute Engine, VM remota y despliegue',
        tag: 'Infra',
      },
    ],
  },
  {
    layerCode: 'LAYER 02 // DESARROLLO',
    title: 'Desarrollo',
    subtitle: 'Ingeniería móvil y web de producción',
    icon: Code2,
    accentColor: 'text-zinc-200',
    headerImage: BRAND_ASSETS.artVertex,
    items: [
      {
        name: 'Kotlin',
        role: 'Desarrollo nativo Android',
        tag: 'Nativo',
      },
      {
        name: 'Android Studio',
        role: 'Arquitectura, APKs y Google Play Console',
        tag: 'Deploy',
      },
      {
        name: 'React & Tailwind CSS',
        role: 'Interfaces web modernas y lógica POS',
        tag: 'UI / Web',
      },
      {
        name: 'GitHub',
        role: 'Control de versiones y flujos de entrega',
        tag: 'GitOps',
      },
    ],
  },
  {
    layerCode: 'LAYER 03 // DOMÓTICA & SISTEMAS',
    title: 'Domótica & Sistemas',
    subtitle: 'Espacios físicos y rendimiento',
    icon: Wifi,
    accentColor: 'text-zinc-200',
    headerImage: BRAND_ASSETS.auraSmartSpace,
    items: [
      {
        name: 'Ecosistemas Alexa / Smart Home',
        role: 'Automatización residencial integral',
        tag: 'IoT',
      },
      {
        name: 'Cámaras IP / LAN',
        role: 'Seguridad estructurada y red local',
        tag: 'LAN',
      },
      {
        name: 'Optimización de Sistemas',
        role: 'Afinación de rendimiento Windows y red',
        tag: 'Win64',
      },
    ],
  },
];

export const SERVICE_OPTIONS: {
  id: ServiceType;
  label: string;
  brand: string;
  desc: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'ai-app',
    label: 'App / Solución con IA',
    brand: 'Digital Innovation & AI Solutions',
    desc: 'Aplicaciones móviles, plataformas web, automatización de procesos o integración con Gemini API.',
    icon: Sparkles,
  },
  {
    id: 'aura-domotica',
    label: 'Domótica & Seguridad con Aura Smart Spaces',
    brand: 'Aura Smart Spaces by. RT',
    desc: 'Diseño e instalación de hogares inteligentes, automatización Alexa/Smart Home y cámaras IP/LAN.',
    icon: Home,
  },
  {
    id: 'soporte-tecnico',
    label: 'Soporte / Optimización Técnica',
    brand: 'Ingeniería & Rendimiento RT',
    desc: 'Afinación avanzada de estaciones Windows, diagnóstico técnico o consultoría de arquitectura.',
    icon: Cpu,
  },
];

export const SCOPE_OPTIONS: {
  id: ScopeLevel;
  label: string;
  timeline: string;
  desc: string;
}[] = [
  {
    id: 'basico',
    label: 'Básico',
    timeline: '1–2 semanas',
    desc: 'MVP funcional, configuración inicial o diagnóstico y optimización puntual.',
  },
  {
    id: 'profesional',
    label: 'Profesional',
    timeline: '3–5 semanas',
    desc: 'Solución completa lista para operar con integraciones clave, diseño y pruebas.',
  },
  {
    id: 'a-medida',
    label: 'A medida',
    timeline: 'Arquitectura dedicada',
    desc: 'Ecosistema escalable, flujos industriales o proyecto residencial integral.',
  },
];
