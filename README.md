# FORZA / Tecnoforza — migración WordPress a VS Code

Este proyecto reconstruye la web pública de FORZA como sitio estático HTML/CSS/JS y la conecta con el catálogo de TSI Tecnoforza Seguridad Industrial.

## Estructura

```text
index.html
styles.css
js/app.js
netlify.toml
```

## Incluye

- Responsive para celular, tablet y escritorio.
- Inicio corporativo.
- Nosotros.
- Servicios: tableros, obras industriales, iluminación, mediciones, automatización e insumos.
- Modales con detalle de servicios.
- Galería de trabajos.
- Sección y accesos directos a TSI Seguridad Industrial.
- WhatsApp flotante.
- Formulario de contacto por email.
- Redirecciones 301 preparadas para las URLs antiguas de WordPress.

## Muy importante: imágenes

La versión V1 usa temporalmente las imágenes alojadas dentro de `/wp/wp-content/uploads/`.

Antes de retirar WordPress hay que descargarlas y guardarlas localmente, por ejemplo:

```text
assets/img/tablero.jpg
assets/img/obra-1.jpg
assets/img/obra-2.jpg
assets/img/iluminacion.jpg
assets/img/termografia.jpg
```

Luego hay que cambiar las URLs absolutas en `index.html`, `styles.css` y `js/app.js`.

No conviene dejar las fotos vinculadas al WordPress viejo porque si se elimina `/wp/`, dejarían de cargar.

## Probar en VS Code

Con Live Server, o desde terminal:

```bash
python -m http.server 8080
```

## Próximos pasos

1. Colocar logo original de FORZA/Tecnoforza.
2. Migrar las fotos a `assets/img`.
3. Confirmar WhatsApp corporativo definitivo.
4. Mejorar el formulario con Netlify Forms.
5. Publicar la nueva web.
6. Apuntar `tecnoforza.com.ar` al nuevo sitio.
7. Mantener las redirecciones desde las URLs viejas.


## Cambios V2

- `Mediciones eléctricas` ahora utiliza una fotografía real de termografía.
- `Automatización` ahora utiliza una fotografía real de tablero/control.
- Se aclaró específicamente la fotografía de `Iluminación`.
- El CTA amarillo hacia TSI usa texto verde oscuro para mejorar contraste y coherencia visual.


## V3 — Migración de imágenes a assets locales

Todas las imágenes de la interfaz fueron migradas a:

```text
assets/img/
```

El sitio ya no necesita cargar fotografías desde `/wp/wp-content/uploads/`.

### Archivos locales incluidos

```text
assets/img/
├── iluminacion-01.webp
├── automatizacion.webp
├── iluminacion.webp
├── insumos-electricos.webp
├── mediciones-electricas.webp
├── obra-industrial-01.webp
├── obras-industriales.webp
├── proyecto-tablero-01.webp
├── tableros-electricos.webp
└── termografia-01.webp
```

Esto permite retirar el WordPress antiguo sin romper las imágenes de la nueva web.


## V4 — Logo oficial FORZA

Se incorporó el logo oficial en:

```text
assets/logo/logo-forza.webp
assets/logo/favicon-forza.png
```

También se reemplazó el símbolo provisional `F` del header y footer por la marca real y se ajustó el responsive.


## V5 — Ajustes de UX y composición

- Se eliminó la lógica `mailto:` del formulario de contacto para evitar el popup del navegador.
- El formulario quedó preparado como **Netlify Form**.
- Se cambió la foto de fondo del hero por una imagen más adecuada para portada.
- Se rediseñó `Experiencia en campo` con:
  - 1 foto principal grande.
  - 2 fotos complementarias apiladas.
- Se sumaron dos nuevas fotografías locales:
  - `assets/img/experiencia-campo-canasto.webp`
  - `assets/img/experiencia-campo-escalera.webp`


## V6 — Ajustes pedidos

- Se eliminó el teléfono y el email del bloque superior.
- También se quitaron del bloque visible de contacto, dejando solo ubicación + formulario.
- `Experiencia en campo` se rehízo como una grilla equilibrada:
  - 4 tarjetas horizontales.
  - mismo peso visual.
  - mejor recorte y sin una foto gigante estirada.


## V8 — Corrección del header móvil

- El botón hamburguesa queda alineado al borde derecho.
- Se centra verticalmente respecto del logo.
- Se normalizó el tamaño del botón y las líneas en celulares.
