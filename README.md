# Piróforo — sitio web

Sitio estático construido con **Astro** y una isla **React** para el carrito. Se publica gratis
en Cloudflare Pages desde GitHub. Sin servidor, sin base de datos propia y sin coste mensual.
**No publicar hasta que el dueño lo autorice.**

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio: tres puertas, obras destacadas y estado honesto del catálogo |
| `/biblioteca-libre/` | 17 textos de dominio público y licencia libre, enlazados a su fuente |
| `/tienda/` | Ediciones propias y carrito local; pago en plataforma externa |
| `/libros-tecnicos/` | Estante técnico: Sistema Omega de Due Diligence y línea *Banderas Rojas* |
| `/obra/[slug]/` | Ficha por obra, con fuente, licencia y estado |
| `/tiendas-aliadas/` | Pago de electrónicos, venta de libros y derivados, en apartados separados |
| `/rutas/` | Rutas de lectura del documento maestro |
| `/comunidad/` | Mapa de funciones futuras de comunidad |
| `/sobre/` | Manifiesto de marca |
| `/faq/` | Entrega, pagos, licencias y afiliados |
| `/contacto/` | Correo y WhatsApp, sin formulario de servidor |
| `/legal/` | Términos, privacidad, compras, afiliados y licencias |

## Arranque local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist-astro/
npm run preview
```

La salida es `dist-astro/`, igual que en FlikiCookie. El carrito se monta con
`client:only="react"`; el resto del sitio es HTML estático con JSON-LD en la cabecera.

## Publicación gratuita

1. Crea un repositorio en GitHub y sube esta carpeta.
2. En Cloudflare Pages: *Create a project → Connect to Git* y elige el repositorio.
3. Build command: `npm run build`. Output directory: `dist-astro`.
4. Cambia `SITE` en `astro.config.mjs` y el `Sitemap:` en `public/robots.txt` por el dominio real.
5. El `sitemap-index.xml` se genera solo en cada build.

No hay variables de entorno ni secretos en el repositorio.

## Dónde editar el contenido

| Archivo | Qué controla |
| --- | --- |
| `src/data/site.ts` | Nombre, lema, correo, WhatsApp y navegación |
| `src/data/catalogo.ts` | Obras propias y textos libres con fuente, licencia y estado; campo `tecnica` para el estante Ω |
| `github/perfil-README.md` | Fragmento listo para el README del perfil de GitHub; badges Ω hacia el estante técnico |
| `src/data/tiendas.ts` | Plataformas separadas por pago, venta y derivados |
| `src/components/Carrito.tsx` | Selección en localStorage y confirmación por WhatsApp |
| `public/emblemas/` | Únicas imágenes del sitio, copiadas de `Emblemas/` |
| `src/styles/global.css` | Colores, tipografía y diseño responsive |

## Imágenes

Se usan solo los cinco PNG de `Emblemas/`, copiados a `public/emblemas/` sin modificar.
Los originales siguen en `Emblemas/`. Se retiraron las imágenes derivadas anteriores:
`public/images/hero.webp`, `hero-768.webp`, `og-piroforo.jpg`, `emblema-claro.png`,
`emblema.png`, `emblema-luciernaga.png` y `favicon.png`. Las portadas SVG de `public/covers/`
quedan en disco pero el sitio ya no las referencia.

## Carrito y pagos

El carrito guarda la selección en `localStorage` (`piroforo-carrito`). El pago ocurre en la
plataforma de pago del dueño y el enlace de descarga se entrega tras la confirmación. Los enlaces
a Amazon, Etsy y print on demand están en `/tiendas-aliadas/`, fuera del carrito.

Hay correo y WhatsApp reales, pero todavía no hay enlaces de pago activos. El carrito prepara el
pedido por WhatsApp; no se cobra ni se promete descarga en este sitio.

## Estado del catálogo

- `gratis`: texto de distribución pública; el enlace lleva a Project Gutenberg o Wikisource.
- `venta`: edición con enlace de pago activo. No hay ninguna todavía.
- `preparacion`: obra real verificada en los proyectos del dueño; no se ofrece ni se cobra.

Los precios que aparecen son referencias tomadas de los documentos de cada libro, no precios
confirmados en una plataforma.

## Antes de publicar

- [ ] Dominio real en `astro.config.mjs` y `robots.txt`.
- [x] Correo (`pedro.corcega@gmail.com`) y WhatsApp (`+58 412 609 7138`) en `site.ts`; `datosContactoPendientes: false`.
- [ ] Enlaces de pago reales en las fichas propias y en `tiendas.ts` (alta en plataformas prevista para el 22-12-2026).
- [ ] Completar los bloques `[PENDIENTE]` de `/legal/` antes de publicar.
- [ ] Revisión de derechos de texto, traducción, portada e ilustración por obra.
- [ ] Visto bueno de La Odisea y revisión pendiente de Eneas.
- [ ] Resolver las verificaciones P0 de El cáliz de los reyes.
- [ ] Autor confirmado en 3I/ATLAS.
- [ ] Sustituir el dominio de ejemplo en `github/perfil-README.md` si se elige otro.
- [ ] Autorización explícita del dueño para publicar.

## Verificación

El resultado exacto de `npm run build` se registra en la bitácora de la skill
`piroforo-web-construccion`. Ningún cambio se da por terminado sin build o petición real.
