/**
 * Módulos profesionales de los dos ciclos, según la distribución horaria del
 * currículo de Aragón (Orden ECD/843/2024, BOA de 31/07/2024, anexos XXIX y XLV).
 * Horas totales del módulo y horas semanales del curso al que pertenece.
 * Las descripciones son una explicación divulgativa de lo que se estudia.
 */

export interface Modulo {
  codigo: string;
  nombre: string;
  horas: number;
  semana: number;
  curso: 1 | 2;
  descripcion: string;
  etiqueta?: string;
}

export const smr: Modulo[] = [
  {
    codigo: '0221',
    nombre: 'Montaje y mantenimiento de equipo',
    horas: 200,
    semana: 6,
    curso: 1,
    descripcion:
      'Abre el equipo, monta una torre pieza a pieza, instala el sistema operativo y aprende a diagnosticar averías. El taller donde las cosas se arreglan de verdad.',
    etiqueta: 'Taller',
  },
  {
    codigo: '0222',
    nombre: 'Sistemas operativos monopuesto',
    horas: 167,
    semana: 5,
    curso: 1,
    descripcion:
      'Windows y GNU/Linux desde dentro: instalación, gestión de usuarios y permisos, archivos, discos, copias de seguridad y automatización.',
  },
  {
    codigo: '0223',
    nombre: 'Aplicaciones ofimáticas',
    horas: 200,
    semana: 6,
    curso: 1,
    descripcion:
      'Documentos, hojas de cálculo, presentaciones y bases de datos. Las herramientas de oficina que te pedirán en cualquier empresa.',
  },
  {
    codigo: '0225',
    nombre: 'Redes locales',
    horas: 200,
    semana: 6,
    curso: 1,
    descripcion:
      'Cableado, direccionamiento IP, switches, routers y configuración de la red. Aquí se monta la red de verdad: la del aula o la de la biblioteca.',
    etiqueta: 'Práctica real',
  },
  {
    codigo: '1709',
    nombre: 'Itinerario personal para la empleabilidad I',
    horas: 100,
    semana: 3,
    curso: 1,
    descripcion:
      'Conocerte como profesional: orientación laboral, derechos y obligaciones, prevención de riesgos y herramientas para buscar empleo.',
  },
  {
    codigo: '1664',
    nombre: 'Digitalización aplicada a los sectores productivos (GM)',
    horas: 33,
    semana: 1,
    curso: 1,
    descripcion:
      'Cómo la tecnología transforma cualquier sector: automatización, datos, IoT e inteligencia artificial.',
  },
  {
    codigo: '0156',
    nombre: 'Inglés profesional (GM)',
    horas: 67,
    semana: 2,
    curso: 1,
    descripcion:
      'Inglés técnico aplicado a informática: documentación, herramientas y conversaciones de trabajo.',
  },
  {
    codigo: '0224',
    nombre: 'Sistemas operativos en red',
    horas: 200,
    semana: 6,
    curso: 2,
    descripcion:
      'Levanta servidores, gestiona usuarios y grupos de red, comparte recursos y comprueba que todo funciona.',
  },
  {
    codigo: '0226',
    nombre: 'Seguridad informática',
    horas: 133,
    semana: 4,
    curso: 2,
    descripcion:
      'Amenazas y ataques, contraseñas, cortafuegos, copias de seguridad y análisis forense básico. Proteger también es parte del oficio.',
  },
  {
    codigo: '0227',
    nombre: 'Servicios en red',
    horas: 167,
    semana: 5,
    curso: 2,
    descripcion:
      'Servidores web, DNS, DHCP, correo, transferencia de archivos e impresión en red: los servicios que usan a diario las empresas.',
  },
  {
    codigo: '0228',
    nombre: 'Aplicaciones web',
    horas: 200,
    semana: 6,
    curso: 2,
    descripcion:
      'HTML, CSS, JavaScript y gestores de contenido: diseña y publica tu primera página web.',
  },
  {
    codigo: '1710',
    nombre: 'Itinerario personal para la empleabilidad II',
    horas: 67,
    semana: 2,
    curso: 2,
    descripcion:
      'Sigue construyendo tu itinerario: marca personal, entrevistas y proyecto profesional.',
  },
  {
    codigo: '1708',
    nombre: 'Sostenibilidad aplicada al sistema productivo',
    horas: 33,
    semana: 1,
    curso: 2,
    descripcion:
      'Tecnología y sostenibilidad: eficiencia energética, residuos electrónicos y modelos productivos responsables.',
  },
  {
    codigo: '1713',
    nombre: 'Proyecto intermodular',
    horas: 67,
    semana: 2,
    curso: 2,
    descripcion:
      'Un proyecto real que integra todo lo aprendido durante el ciclo y que presentas en equipo.',
    etiqueta: 'Proyecto',
  },
  {
    codigo: 'OPT',
    nombre: 'Módulo profesional optativo',
    horas: 100,
    semana: 3,
    curso: 2,
    descripcion:
      'Un módulo a elegir de la oferta del centro para orientarte hacia lo que más te guste: redes, desarrollo, ofimática avanzada…',
  },
];

export const dam: Modulo[] = [
  {
    codigo: '0483',
    nombre: 'Sistemas informáticos',
    horas: 167,
    semana: 5,
    curso: 1,
    descripcion:
      'Hardware, sistemas operativos, virtualización y redes: la base sobre la que corre cualquier aplicación.',
  },
  {
    codigo: '0484',
    nombre: 'Bases de datos',
    horas: 200,
    semana: 6,
    curso: 1,
    descripcion:
      'Diseña bases de datos relacionales, aprende SQL y piensa cómo se guarda la información de una app real.',
  },
  {
    codigo: '0485',
    nombre: 'Programación',
    horas: 267,
    semana: 8,
    curso: 1,
    descripcion:
      'El corazón del ciclo. Lógica, algoritmos y programación orientada a objetos con Java: de cero a construir programas que funcionan.',
    etiqueta: 'El core',
  },
  {
    codigo: '0373',
    nombre: 'Lenguajes de marcas y sistemas de gestión de información',
    horas: 67,
    semana: 2,
    curso: 1,
    descripcion:
      'HTML, XML, JSON y transformación de documentos: la información estructurada y su tratamiento.',
  },
  {
    codigo: '0487',
    nombre: 'Entornos de desarrollo',
    horas: 100,
    semana: 3,
    curso: 1,
    descripcion:
      'Las herramientas del día a día: Git, depuración, pruebas, documentación y trabajo en equipo.',
  },
  {
    codigo: '1709',
    nombre: 'Itinerario personal para la empleabilidad I',
    horas: 100,
    semana: 3,
    curso: 1,
    descripcion:
      'Conocerte como profesional: orientación laboral, derechos y obligaciones, prevención de riesgos y herramientas para buscar empleo.',
  },
  {
    codigo: '1665',
    nombre: 'Digitalización aplicada a los sectores productivos (GS)',
    horas: 33,
    semana: 1,
    curso: 1,
    descripcion:
      'Transformación digital de los procesos productivos: datos, automatización e inteligencia artificial.',
  },
  {
    codigo: '0179',
    nombre: 'Inglés profesional',
    horas: 67,
    semana: 2,
    curso: 1,
    descripcion:
      'Inglés técnico aplicado a informática: documentación, herramientas y conversaciones de trabajo.',
  },
  {
    codigo: '0486',
    nombre: 'Acceso a datos',
    horas: 167,
    semana: 5,
    curso: 2,
    descripcion:
      'Persistencia de datos en aplicaciones: ficheros, SQL, JDBC, ORM y herramientas de mapeo.',
  },
  {
    codigo: '0488',
    nombre: 'Desarrollo de interfaces',
    horas: 167,
    semana: 5,
    curso: 2,
    descripcion:
      'Interfaces gráficas de usuario: usabilidad, accesibilidad, eventos y diseño de pantallas.',
  },
  {
    codigo: '0489',
    nombre: 'Programación multimedia y dispositivos móviles',
    horas: 200,
    semana: 6,
    curso: 2,
    descripcion:
      'Desarrolla aplicaciones Android con Kotlin y Jetpack Compose, y juega con multimedia: sonido, imagen y vídeo.',
    etiqueta: 'Móviles',
  },
  {
    codigo: '0490',
    nombre: 'Programación de servicios y procesos',
    horas: 67,
    semana: 2,
    curso: 2,
    descripcion:
      'Hilos, procesos, servicios y comunicación en red: el backend que hace funcionar las aplicaciones.',
  },
  {
    codigo: '0491',
    nombre: 'Sistemas de gestión empresarial',
    horas: 133,
    semana: 4,
    curso: 2,
    descripcion:
      'ERP, CRM y facturación: cómo se conecta una aplicación con la gestión real de una empresa.',
  },
  {
    codigo: '0492',
    nombre: 'Proyecto intermodular de desarrollo de aplicaciones multiplataforma',
    horas: 67,
    semana: 2,
    curso: 2,
    descripcion:
      'Tu proyecto final: diseña, desarrolla y presenta una aplicación completa.',
    etiqueta: 'Proyecto',
  },
  {
    codigo: '1710',
    nombre: 'Itinerario personal para la empleabilidad II',
    horas: 67,
    semana: 2,
    curso: 2,
    descripcion:
      'Sigue construyendo tu itinerario: marca personal, entrevistas y proyecto profesional.',
  },
  {
    codigo: '1708',
    nombre: 'Sostenibilidad aplicada al sistema productivo',
    horas: 33,
    semana: 1,
    curso: 2,
    descripcion:
      'Tecnología y sostenibilidad: eficiencia energética, residuos electrónicos y modelos productivos responsables.',
  },
  {
    codigo: 'OPT',
    nombre: 'Módulo profesional optativo',
    horas: 100,
    semana: 3,
    curso: 2,
    descripcion:
      'Un módulo a elegir de la oferta del centro. Por aquí pasan contenidos como programación en Python o cloud y DevOps.',
  },
];

export const smr1 = smr.filter((m) => m.curso === 1);
export const smr2 = smr.filter((m) => m.curso === 2);
export const dam1 = dam.filter((m) => m.curso === 1);
export const dam2 = dam.filter((m) => m.curso === 2);
