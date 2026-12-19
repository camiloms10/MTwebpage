# Madrid Total — Rediseño 2026/27

Esta entrega reemplaza `index.html` y añade CSS, JavaScript y fotografías optimizadas a `assets/mt-redesign/`, así como el registro de MVPs y entrenadores en `data/mt-season-2026-27.js`. Actualiza los contadores de seguidores en `data/social-followers.json` con los valores aprobados el 18 de diciembre de 2026. Los contadores se siguen leyendo de ese JSON para mantener la sincronización existente.

No se deben eliminar los archivos que ya existen en el repositorio: `newsletter.html`, `newsletter-post.html`, `data/posts.json`, `api/`, `scripts/`, `.github/`, `images/` y el resto de `assets/` se conservan. EN FRÍO queda oculto de la navegación principal; `EN_FRIO_ENABLED` en `assets/mt-redesign/site.js` permite volver a mostrar los enlaces a las páginas originales.

Para actualizar la temporada: edita `data/mt-season-2026-27.js`. Los marcadores se almacenan con goles del Madrid primero y del rival después; el render los ordena según la sede `venues`. `matches`, `mvpMT` y `mvpComunidad` corresponden a las tres categorías. `coach` contiene las estadísticas del entrenador. Las fotografías y sus respectivos créditos se encuentran en el pie de página.

## Publicar

Copia el contenido de esta entrega sobre el repositorio existente, no reemplaces la carpeta completa. Revisa el diff y haz commit/push a `main`. Si Vercel está conectado al repositorio, el despliegue se iniciará automáticamente. Comprueba `https://www.madridtotal.mx/` cuando termine el despliegue. Si alguna automatización conserva valores manuales anteriores, revisa los secrets `MANUAL_*_FOLLOWERS` del workflow de redes.
