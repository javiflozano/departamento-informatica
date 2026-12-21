/**
 * Los proyectos de la Factoría tal y como están hoy en su web.
 * Cada tarjeta enlaza a su ficha completa en la web de la Factoría.
 * Editar aquí actualiza también la página /factoria.
 */
export interface Proyecto {
  titulo: string;
  resumen: string;
  estado: 'destacado' | 'desarrollo';
  imagen?: string;
  ciclo?: string;
  tecnologias: string[];
  premio?: string;
  slug: string;
}

export const factoriaUrl = 'https://javiflozano.github.io/factoria-de-proyectos';

export const proyectos: Proyecto[] = [
  {
    titulo: 'App VioGen: Red Punto Violeta',
    resumen:
      'App móvil que hace visibles los Puntos Violeta, geolocaliza el más cercano y ofrece recursos de ayuda frente a la violencia machista. Premio Menina 2025 en Huesca.',
    estado: 'destacado',
    imagen: '/images/viogen-pegatina.jpg',
    ciclo: 'DAM · SMR',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Google Maps'],
    premio: 'Premio Menina 2025 (Huesca)',
    slug: 'viogen',
  },
  {
    titulo: 'Canfranero 2.0',
    resumen:
      'Un tren convertido en aula itinerante y en guía turística: realidad aumentada, robótica, códigos QR y una maqueta interactiva de la línea Huesca–Canfranc.',
    estado: 'destacado',
    imagen: '/images/canfranero-cartel.jpg',
    ciclo: 'SMR',
    tecnologias: ['Realidad aumentada', 'Robótica', 'Impresión 3D', 'Android'],
    slug: 'canfranero',
  },
  {
    titulo: 'eTIC@ para un buen uso de las TIC',
    resumen:
      'Teatro, radio y un curso de móviles para los mayores de Sabiñánigo. Premio nacional del Día de Internet (INTEF) en 2022.',
    estado: 'destacado',
    imagen: '/images/etic-logo.png',
    ciclo: 'SMR',
    tecnologias: ['Vídeo documental', 'Radio escolar', 'Apps móviles'],
    premio: 'INTEF · Día de Internet 2022',
    slug: 'etica',
  },
  {
    titulo: 'English Verbs',
    resumen:
      'Juego de vocabulario inglés por cursos, unidades y temas. La clase de inglés convertida en reto: en Android y en el navegador.',
    estado: 'destacado',
    imagen: '/images/english-verbs.jpg',
    ciclo: 'DAM · SMR',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'HTML y JavaScript'],
    slug: 'english-verbs',
  },
  {
    titulo: 'Escape Room Wall Street',
    resumen:
      'Concurso nacional de emprendimiento en formato escape room virtual, organizado por CaixaBank Dualiza y FP Innovación. Ganamos la edición de diciembre de 2023.',
    estado: 'destacado',
    ciclo: 'DAM',
    tecnologias: ['Emprendimiento', 'Trabajo en equipo'],
    premio: 'Ganadores · Escape Room Wall Street 2023',
    slug: 'escape-room-wall-street',
  },
  {
    titulo: 'Adivina quién…',
    resumen:
      'Un juego de científicas para celebrar el 11F: diez pistas, diecinueve investigadoras y una pregunta: ¿sabes quién se esconde detrás?',
    estado: 'destacado',
    imagen: '/images/adivina-quien.jpg',
    ciclo: 'DAM',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Android'],
    slug: 'adivina-quien',
  },
  {
    titulo: 'App de acompañamiento para Valentia',
    resumen:
      'Una herramienta para el día a día de los trabajadores de Fundación Valentia: tareas, apoyos y autonomía en el puesto de trabajo. Nace de un hackatón en Huesca.',
    estado: 'desarrollo',
    imagen: '/images/valentia.jpg',
    ciclo: 'DAM',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Android'],
    slug: 'valentia',
  },
  {
    titulo: 'Iglesias del Serrablo',
    resumen:
      'Una app para recorrer las iglesias del Serrablo y un juego para poner a prueba lo que sabes de ellas. Patrimonio de los siglos X y XI en el bolsillo.',
    estado: 'desarrollo',
    imagen: '/images/iglesias-serrablo.jpg',
    ciclo: 'DAM',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Google Maps'],
    slug: 'iglesias-serrablo',
  },
  {
    titulo: 'App para mayores que viven solos',
    resumen:
      'Seguimiento y compañía para personas mayores que viven solas: aviso de caídas, recordatorios y consejos de salud. Con el ciclo de Personas en Situación de Dependencia del IES Martínez Vargas.',
    estado: 'desarrollo',
    ciclo: 'DAM',
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Android'],
    slug: 'app-mayores',
  },
];

export const destacados = proyectos.filter((p) => p.estado === 'destacado');
export const enDesarrollo = proyectos.filter((p) => p.estado === 'desarrollo');
