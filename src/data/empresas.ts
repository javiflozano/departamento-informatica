/**
 * Empresas y entidades con las que colabora el departamento.
 * `logo` apunta a un archivo de /public/logos; si no hay logo se muestra un
 * monograma con `monograma`. `fondo` elige el fondo de la ficha para que el
 * logotipo se vea bien: 'claro' (logo oscuro) u 'oscuro' (logo blanco).
 */
export interface Empresa {
  nombre: string;
  url: string;
  descripcion: string;
  logo?: string;
  monograma?: string;
  fondo?: 'claro' | 'oscuro';
}

export const empresas: Empresa[] = [
  {
    nombre: 'Grupo Aramón',
    url: 'https://www.aramon.com/',
    descripcion: 'Estaciones de esquí y turismo de montaña',
    logo: '/logos/aramon.svg',
    fondo: 'oscuro',
  },
  {
    nombre: 'Speed to Cloud',
    url: 'https://www.speedtocloud.com/',
    descripcion: 'Soluciones cloud y soporte TIC en Sabiñánigo',
    logo: '/logos/speedtocloud.svg',
    fondo: 'claro',
  },
  {
    nombre: 'GFT',
    url: 'https://www.gft.com/es/es/index',
    descripcion: 'Consultoría y transformación digital, con IA',
    monograma: 'GFT',
    fondo: 'oscuro',
  },
  {
    nombre: 'Balani Computer',
    url: 'https://www.balanicomputer.com/',
    descripcion: 'Informática, PC gaming y equipos reacondicionados',
    logo: '/logos/balani.png',
    fondo: 'claro',
  },
  {
    nombre: 'eComputer',
    url: 'https://www.ecomputer.es/',
    descripcion: 'Tienda y servicios informáticos en Sabiñánigo',
    logo: '/logos/ecomputer.png',
    fondo: 'claro',
  },
  {
    nombre: 'Comarca Alto Gállego',
    url: 'https://www.comarcaaltogallego.es/',
    descripcion: 'Institución comarcal',
    logo: '/logos/comarca-altogallego.png',
    fondo: 'claro',
  },
  {
    nombre: 'Ayuntamiento de Sabiñánigo',
    url: 'https://www.sabinanigo.es/',
    descripcion: 'Administración local',
    logo: '/logos/ayuntamiento-sabinanigo.png',
    fondo: 'claro',
  },
];
