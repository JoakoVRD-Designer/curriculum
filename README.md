# Currículum web · Joaquín Verdejo Pinto

Página web con mi currículum y portafolio: logos que he diseñado, modelos 3D, sitios web, proyectos IoT, trabajos de contabilidad y mis **directos en Kick** (la página detecta sola si estoy transmitiendo y muestra el reproductor).

Es un sitio estático: HTML + CSS + JavaScript, sin nada que compilar.

## Verla en mi computador

Abre `index.html` en el navegador, o mejor, desde esta carpeta:

```bash
python3 -m http.server 8080
# y entra a http://localhost:8080
```

## Cambiar el contenido

**Todo el texto sale de [`assets/js/data.js`](assets/js/data.js).** Ahí están el perfil, contacto, experiencia, formación, habilidades, proyectos y la galería de trabajos.

### Agregar un trabajo nuevo (logo, render, web…)

1. Sube la imagen a `assets/img/trabajos/` (o el logo a `assets/img/logos/`). Mejor en `.webp` o `.jpg`, de máximo ~1600 px de ancho.
2. En `data.js`, copia un bloque dentro de `trabajos: [ ... ]` y cambia los datos:

```js
{
  titulo: "Logo para Panadería Ñuble",
  categorias: ["logos"],          // contabilidad, planillas, 3d, logos, web, iot, presentaciones
  tamano: "normal",               // normal | ancho | alto
  ajuste: "contain",              // solo para logos: se ve completo sobre el fondo
  fondo: "#111111",
  descripcion: "Logo y paleta de colores para una panadería de Chillán.",
  media: [
    { tipo: "imagen", src: "assets/img/trabajos/panaderia.webp", alt: "Logo de la panadería" },
  ],
  enlaces: [{ texto: "Ver en Behance", url: "https://..." }],
},
```

Puedes poner varias imágenes en `media` (se recorren con las flechas) o un video:
`{ tipo: "video", src: "assets/video/mi-video.mp4", poster: "assets/img/trabajos/portada.webp" }`.

3. (Opcional, para que cargue más rápido en celulares) crea las miniaturas de la galería:

```bash
pip install pillow            # solo la primera vez
python3 herramientas/miniaturas.py
```

Guarda versiones livianas en `assets/img/mini/` y las anota en `assets/js/miniaturas.js`. Si no lo corres, la página igual funciona con la imagen original.

### Lo que sale en el PDF

- `objetivo` es la frase que va después de «Busco», en el inicio y en el PDF.
- En el PDF, la galería se convierte en la lista **Trabajos de contabilidad** (los trabajos con la categoría `contabilidad`).
- Un proyecto con `enPdf: false` se ve en la web pero no en el PDF, para que el CV quede en 2 páginas.

### Directos

En `enVivo` está el canal de Kick (`joako-vrd`). La página consulta Kick cada 2 minutos: si estás en vivo, el botón del menú se pone rojo («En vivo») y se carga el reproductor. Las grabaciones de Kick aparecen solas; si quieres destacar otros clips, agrégalos en `enVivo.clips`.

### Los dos CV en PDF

| Archivo | Para qué | Se arma desde |
|---|---|---|
| `assets/cv/CV-Joaquin-Verdejo-Pinto.pdf` | **Postular** (portales, correos a empresas). 1 página, una sola columna, sin tablas ni gráficos: lo leen bien los sistemas que filtran CV (ATS). Es el del botón «Descargar CV». | `cv.html` |
| `assets/cv/CV-Joaquin-Verdejo-Pinto-diseno.pdf` | Entregar en mano o mostrar. 2 páginas, con el diseño de la web. | `index.html` |

El CV de 1 página usa `cvUnaPagina` (resumen, proyectos y habilidades cortas) y `cvPuntos` (viñetas cortas de cada experiencia) de `data.js`; lo demás sale de experiencia y formación. Para adaptarlo a una oferta, cambia esas viñetas con las palabras del aviso.

Para regenerar cualquiera de los dos después de cambiar `data.js`:

1. Abre `cv.html` (o la página principal) en Chrome → `Ctrl + P`.
2. Destino: **Guardar como PDF**, tamaño A4, márgenes predeterminados y activa **Gráficos de fondo**.
3. Guarda el archivo encima del PDF que corresponde.
4. Revisa que el de 1 página siga en **1 página**. Para ver cómo lo lee un filtro automático, copia todo su texto y pégalo en el Bloc de notas: debe leerse en orden.

## Publicarla en GitHub Pages

1. GitHub Pages gratis solo funciona con repositorios **públicos** (o con GitHub Pro). Si este repositorio es privado: *Settings → General → Danger Zone → Change visibility → Public*.
2. *Settings → Pages → Build and deployment → Source: Deploy from a branch*, elige la rama con estos archivos y la carpeta `/ (root)`, y guarda.
3. En 1–2 minutos queda en `https://joakovrd-designer.github.io/curriculum/`.

Si publicas en otra dirección, cámbiala en `sitio` (en `data.js`) y en las etiquetas `og:url` y `og:image` de `index.html`, que son las que arman la vista previa al compartir el link.

## Estructura

```
index.html                 estructura de la página
cv.html                    CV de 1 página (se rellena con data.js)
404.html                   página para enlaces que no existen
assets/js/data.js          ← contenido (edita aquí)
assets/js/main.js          dibuja la página, galería, visor y directos
assets/js/miniaturas.js    lista de miniaturas (la crea herramientas/miniaturas.py)
assets/css/styles.css      diseño de pantalla y de impresión
assets/css/cv.css, assets/js/cv.js   diseño y armado del CV de 1 página
assets/fonts/              fuentes Inter, JetBrains Mono y Source Serif 4 (licencia OFL)
assets/img/logos/          logos y marcas
assets/img/trabajos/       imágenes del portafolio
assets/img/mini/           miniaturas de la galería
assets/video/              videos (con versión liviana para celulares)
assets/cv/                 CV en PDF
assets/img/og.jpg          imagen de vista previa al compartir
herramientas/              scripts de apoyo
sitemap.xml                lista de páginas para Google
```

La página se revisó con Lighthouse: 97–100 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO.
