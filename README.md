# BMW Prestige Motors

Proyecto academico para la materia de Plataformas Web. Es una landing page moderna, responsiva y optimizada sobre una vitrina digital inspirada en BMW.

## Funcionalidades

- Carrusel hero con imagenes promocionales.
- Descripcion del proyecto y propuesta de valor.
- Enlaces a Facebook, Instagram y LinkedIn.
- CTA principal hacia modelos y formulario.
- Animaciones suaves con scroll reveal.
- Carrito de compras dinamico con cantidades, totales y persistencia en LocalStorage.
- Formulario de contacto con validaciones front-end.
- Modo claro/oscuro persistente.
- SEO basico: meta description, canonical, Open Graph, robots y sitemap.
- Accesibilidad: textos alternativos, aria labels, skip link, contraste y navegacion por teclado.
- PWA: manifest, iconos y service worker con cache offline.

## Identidad visual

Paleta usada:

- Azul claro: `#33A0D1`
- Azul oscuro/violeta: `#373485`
- Rojo: `#C52B30`

Imagenes reales usadas y optimizadas dentro del proyecto:

- Logo BMW local: `assets/icons/bmw-logo.png`
- Carrusel 1 local: `assets/images/hero-1.webp`
- Carrusel 2 local: `assets/images/hero-2.webp`
- Carrusel 3 local: `assets/images/hero-3.webp`
- Tarjeta BMW i4 local: `assets/images/model-i4.webp`
- Tarjeta BMW Serie 3 local: `assets/images/model-serie3.webp`
- Tarjeta BMW X5 local: `assets/images/model-x5.webp`

Fuentes originales:

- Logo BMW: `https://1000marcas.net/wp-content/uploads/2019/12/BMW-logo.png`
- Carrusel 1: `https://revistartt.cl/wp-content/uploads/2022/10/P90462492_highRes_the-new-bmw-3-series-scaled.jpg`
- Carrusel 2: `https://static.motor.es/fotos-jato/bmw/uploads/bmw-serie-4-64b047051e237.jpg`
- Carrusel 3: `https://www.diariomotor.com/imagenes/2022/10/series-de-bmw-635cb0951f521.jpg?class=XL`
- Tarjeta BMW i4: `https://ev-database.org/img/auto/BMW_i4_2024/BMW_i4_2024-01@2x.jpg`
- Tarjeta BMW Serie 3: `https://cdn-xy.drivek.com/eyJidWNrZXQiOiJkYXRhay1jZG4teHkiLCJrZXkiOiJjb25maWd1cmF0b3ItaW1ncy9jYXJzL2ttNzdfZXMvb3JpZ2luYWwvQk1XL1NFUklFUy0zLzUwOTU3X1NFREFOLTQtUFVFUlRBUy9udWV2by1zZXJpZS0zLWJlcmxpbmEtMC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEwMjQsImhlaWdodCI6bnVsbCwiZml0IjoiY292ZXIifX19`
- Tarjeta BMW X5: `https://commons.wikimedia.org/wiki/Special:Redirect/file/BMW%20G05%20IMG%200434.jpg`

## Estructura

```text
site/
  index.html
  styles.css
  app.js
  manifest.webmanifest
  sw.js
  sitemap.xml
  robots.txt
  assets/
```

## Como ejecutar en Visual Studio Code

1. Abre la carpeta `site` en Visual Studio Code.
2. Instala la extension Live Server si no la tienes.
3. Haz clic derecho sobre `index.html` y selecciona `Open with Live Server`.

Tambien puedes abrir `index.html` directamente en el navegador, aunque para probar la PWA conviene usar Live Server o Netlify.

## Despliegue en GitHub y Netlify

1. Crea un repositorio publico en GitHub.
2. Sube el contenido de la carpeta `site`.
3. En Netlify, elige `Add new site` y conecta tu repositorio.
4. En configuracion de build, deja el comando vacio y usa `site` como carpeta de publicacion si subiste todo el proyecto completo. Si subiste solo el contenido de `site`, usa `.`.
5. Publica el sitio y copia el enlace final.

## PageSpeed Insights

Cuando tengas el enlace de Netlify, pegalo en:

https://pagespeed.web.dev/

Recomendaciones para mantener todo en verde:

- No agregues librerias pesadas si no son necesarias.
- No reemplaces las imagenes WebP por imagenes muy grandes.
- Mantén el sitio sin videos automaticos ni fuentes externas bloqueantes.
- Usa el enlace final HTTPS de Netlify para medir.

## Nota

Este proyecto es academico y no oficial. BMW y sus marcas asociadas pertenecen a sus respectivos titulares.
