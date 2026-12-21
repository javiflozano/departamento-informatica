import { defineConfig } from 'astro/config';

/**
 * Sitio estático. En local se sirve en la raíz.
 * Cuando se publique en GitHub Pages, `base` se deduce de GITHUB_REPOSITORY
 * (repositorio de proyecto -> /nombre-del-repositorio/) o se fuerza con ASTRO_BASE.
 * Las rutas internas pasan por `ruta()` (src/lib/rutas.ts).
 */
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const propietario = process.env.GITHUB_REPOSITORY_OWNER;
const esSitioDeUsuario = repo ? repo.endsWith('.github.io') : false;

const base =
  process.env.ASTRO_BASE ?? (propietario && repo && !esSitioDeUsuario ? `/${repo}` : '/');
const site =
  process.env.ASTRO_SITE ?? (propietario ? `https://${propietario}.github.io` : undefined);

export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  site,
  base,
  build: { format: 'directory' },
});
