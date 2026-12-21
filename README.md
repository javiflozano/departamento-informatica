# Web del Departamento de Informática — IES San Alberto Magno

Nueva web del Departamento de Informática de Sabiñánigo, orientada a dar a
conocer los ciclos de Formación Profesional y a atraer alumnado (especialmente
al Grado Superior de DAM). Construida con **Astro 7** y todavía **sin publicar**.

## Arrancarla en local

```powershell
cd web-departamento
npm install
npm run dev      # http://127.0.0.1:4321 (en esta sesión se lanzó con --port 4322)
npm run build    # genera dist/
npm run preview  # sirve dist/
```

`scripts/run-astro.mjs` lanza Astro con la telemetría desactivada (el sandbox
bloquea `%APPDATA%`). `.npmrc` apunta la caché de npm a `../.npm-cache`.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Portada: «¿Cuál es tu superpoder?», dos ciclos, aprender haciendo, Factoría, salidas y empresas |
| `/quienes-somos/` | Departamento, cómo trabajamos y fichas del profesorado con sus módulos |
| `/ciclos/` | Comparativa de los dos ciclos |
| `/ciclos/smr/` | Grado Medio de Sistemas Microinformáticos y Redes: módulos, horas, prácticas, FEOE, salidas |
| `/ciclos/dam/` | Grado Superior de Desarrollo de Aplicaciones Multiplataforma |
| `/factoria/` | Factoría de Proyectos: explicación y los 9 proyectos |
| `/salidas/` | Salidas profesionales, continuidad, IA, vídeo de Dot CSV y empresas |
| `/como-acceder/` | Requisitos de acceso a cada grado, plazos aproximados y pasos |
| `/contacto/` | Datos de contacto y formulario que prepara un correo (`mailto:`) |

## Dónde se edita el contenido

Todo el contenido está en `src/data/` y en los textos de `src/pages/`:

- **`src/data/modulos.ts`** — módulos de SMR y DAM con código, horas, curso y
  descripción. Orden ECD/843/2024 (BOA 31/07/2024, anexos XXIX y XLV).
- **`src/data/profesorado.ts`** — nombres, rol, ciclos, módulos y bio de cada
  docente (copiado de la web de la Factoría, datos del curso 2026-27).
- **`src/data/proyectos.ts`** — los 9 proyectos de la Factoría y su enlace a la
  ficha de la web antigua (`https://javiflozano.github.io/factoria-de-proyectos`).
- **`src/data/empresas.ts`** — empresas y entidades con logo y web.

## Diseño

- **Paleta del roll-up**: negro `#07070a`, ámbar `#ee9217` / `#e48e00`, cian
  `#00d8ff`, blanco cálido `#fdf7f7`.
- **Tipografías**: *Poppins* (cuerpo) y *Orbitron* (títulos y números, en lugar
  de Anurati: es de Google Fonts, libre y cubre los caracteres que necesitamos),
  autoalojadas en `src/assets/fonts/*.woff2` (descargadas de Google Fonts,
  licencia OFL).
- **Ideas del roll-up**: «¿Cuál es tu superpoder?», lista de superpoderes
  (Programa, Repara, Instala, Conecta, Videojuegos, Redes, Cloud, IA…),
  «Enseñar a las máquinas, educar a las personas», «Únete a la familia de
  Informática», «0 % paro / + proyección / mayor remuneración».
- **Animaciones** (todas en CSS + un script pequeño en `BaseLayout`):
  - barra de progreso de lectura;
  - orbes con degradado flotantes y fondo de código;
  - palabra rotatoria en la portada (Programa → Repara → Instala…);
  - marquesina horizontal infinita de superpoderes (se para al pasar el ratón);
  - tarjetas que aparecen al hacer scroll (`IntersectionObserver`, `data-reveal`);
  - contadores animados (`data-contador`);
  - efecto de inclinación 3D con el puntero (`data-tilt`);
  - carrusel horizontal con scroll-snap y flechas;
  - terminal decorativa con líneas.
  Todo se desactiva con `prefers-reduced-motion`.

## Datos y fuentes

- **Módulos y horas**: Orden ECD/843/2024, de 25 de julio (BOA 31/07/2024),
  anexo XXIX (SMR, IFC201) y anexo XLV (DAM, IFC302). Cada módulo es de 1.º o
  2.º según la columna de la tabla oficial. Horas totales de cada ciclo: 2.000 h.
- **FEOE**: 500 h de Formación en Empresa u Organismo Equiparado, el 25 % de
  la duración total, **incluidas dentro de las 2.000 h del ciclo** (corrección
  del docente, 21/12/2026). La resolución de 24/11/2025 (BOA 09/12/2025; RD
  659/2023) fija esa duración y su reparto.
- **Acceso**: trámite de escolarización de FP del Gobierno de Aragón
  (`aragon.es`, curso 2026-2027): Grad. ESO / Técnico Básico en GM; Bachiller /
  Técnico / Técnico Superior / Grado universitario en GS, y pruebas de acceso.
- **Plazos**: no se ponen fechas exactas del próximo curso; se remite a
  [educa.aragon.es](https://educa.aragon.es).
- **Vídeos**: `CTazANzywSA` (Dot CSV, «100 MOTIVOS por los que estudiar
  INFORMATICA») y `ROF5yxHNzWw` (Nuevo ciclo SMR). Se usan miniaturas de YouTube
  y el reproductor `youtube-nocookie.com` solo se carga al pulsar.
- **Logos**: descargados de las webs oficiales de cada empresa para la página de
  salidas. GFT se muestra como monograma (no se localizó su logotipo en uso).
- **Logo del departamento**: `logo departamento v0.jpeg` (archivo aportado por
  el docente) → recortado a `public/images/logo-departamento.jpg` (256×256) y
  `logo-departamento-64.png` (favicon). Se usa en la cabecera, el pie y el
  favicon de toda la web.

## Publicación (vista previa)

- Web: <https://javiflozano.github.io/departamento-informatica/>
- Repositorio: <https://github.com/javiflozano/departamento-informatica> (público)
- `main`: fuente · `gh-pages`: sitio compilado (lo sirve GitHub Pages, rama
  `gh-pages`, carpeta raíz).
- `npm run publicar` compila con `base=/departamento-informatica` y sube la
  rama `gh-pages`.
- **GitHub Pages no permite restringir el acceso «solo con el enlace»**: todo
  repositorio público puede ser visto por cualquiera. Para que la vista previa
  no aparezca en buscadores, `BaseLayout.astro` lleva
  `<meta name="robots" content="noindex">`: hay que **quitarlo** cuando se
  publique la versión definitiva.
- `public/.nojekyll` es obligatorio: sin él, Jekyll de GitHub Pages ignora la
  carpeta `_astro` (CSS, JS y fuentes dan 404).

## Pendiente antes de publicar la versión definitiva

- Revisión de textos y de los datos por el docente.
- Quitar el `noindex` de `BaseLayout.astro`.
- Fotos reales del taller, alumnado… (requiere consentimiento de imagen; por
  ahora no hay ninguna).
- Confirmar los logos de GFT y datos de empresas.
