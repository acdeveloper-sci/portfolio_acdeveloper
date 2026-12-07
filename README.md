# portfolio_acdeveloper

Portafolio open source de **Adolfo J. Cardozo S.** (AC Scientific Computing): una página que
presenta los proyectos públicos de [github.com/acdeveloper-sci](https://github.com/acdeveloper-sci).
Complementa el sitio principal, [acscicomp.com](https://acscicomp.com).

Estructura, igual a la del sitio principal:

```
index.html              contenido de la página (en inglés)
assets/css/main.css     estilos (incluye las @font-face)
assets/js/theme-init.js tema e idioma guardados, antes de pintar
assets/js/main.js       idioma, tema, menú móvil, filtros, animaciones
assets/fonts/           Space Grotesk local (woff2 latin 400/500/700, de @fontsource/space-grotesk) + OFL.txt
assets/img/             logo, favicons (48/192 px), apple-touch-icon (180 px), og-image (600 px)
```

- Mismo sistema de diseño que acscicomp.com: colores, tipografía Space Grotesk, tema
  claro/oscuro y barra de navegación. Usa las mismas claves de `localStorage`
  (`acscicomp-theme`, `acscicomp-lang`), así que el tema y el idioma se comparten con el
  sitio principal bajo el mismo dominio.
- **Idioma:** la página está en inglés en el HTML y el botón **EN / ES** cambia al español
  (traducciones en el objeto `ES` de `assets/js/main.js`). Se desactiva con
  `window.LANG_SWITCH_ENABLED = false` en `assets/js/theme-init.js`. Si el visitante tiene
  guardado el español, la página se oculta un instante mientras se cambian los textos
  (clase `i18n-pending`), para que no se vea primero en inglés ni salte el contenido.
- **Rendimiento:** sin peticiones externas. La fuente es local con `font-display: swap`,
  precarga de los pesos 400 y 700, y un respaldo con métricas ajustadas
  (`Space Grotesk Fallback`, mismos valores que acscicomp.com, verificados en esta página).
- La sección de testimonios es **de ejemplo (ficticia)**: hay que reemplazarla por
  testimonios reales antes de difundir la página.

## Verla localmente

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Publicarla gratis (GitHub Pages)

1. Fusiona la rama en `main`.
2. **Settings → Pages → Deploy from a branch**: rama `main`, carpeta `/ (root)` y **Save**.
3. Como el repositorio de usuario `acdeveloper-sci.github.io` usa el dominio propio, la página
   queda en `https://acscicomp.com/portfolio_acdeveloper/`.
