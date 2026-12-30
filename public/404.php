<?php
// Página de error. El .htaccess manda acá cualquier dirección que no existe.
http_response_code(404);
?>
<!doctype html>
<html lang="es-AR" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página no encontrada | Austral Solutions</title>
<meta name="description" content="La página que buscás no existe.">
<meta name="theme-color" content="#003c7c">
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/img/icono.svg?v=2" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/geologica-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script src="/assets/js/tema.js"></script>
<link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body>
<nav class="nav nav-simple ancho" aria-label="Principal">
  <a class="marca" href="/">
    <svg width="54" height="24" viewBox="6 3 182 81" aria-hidden="true"><path fill="currentColor" d="M6.25 79L18 77.5L20 76.75L30 75.5L42.75 73L65.25 46.75L70.5 41.5L74.5 38.25L77.25 36.5L79.5 35.75L83.5 35.75L85.75 36.5L88 38L100.75 49L103.75 52L103.75 52.75L78.5 56.25L77.25 57L73.75 57.75L72.5 59.5L73.5 60.5L76 61.5L84.25 62.75L97 65.75L101.5 68L103 69.75L103.25 71.25L103 72.25L101.25 74L97.5 76L92.5 77.25L91.5 78L82.5 80.25L81.25 81L70.25 83.25L69.75 83.75L103.75 83.75L104.25 83L107.75 82.75L110.75 81.75L119.25 80.25L127.5 76.75L130.25 74.25L131 72.25L130.75 70.75L128.75 68.5L125 66.25L115 63.25L106.25 62L104.25 61.25L92 59.75L88.5 59L88 58.5L88 57.75L89 56.75L96 54.75L108 53.5L110.5 52.75L119.25 52.25L139 52.5L142.5 54.5L153.75 63.25L162.75 69.5L176.5 75.5L180.75 76.5L185.25 78.25L187.75 78.25L142 32.25L140.5 32.25L137.5 34.5L121.5 49.5L120 49.25L82.75 3.75L81.75 3.5L77.25 8.75L73.75 12L72.5 11.25L68.75 6.5L68 6.5L52.5 24.25L51.25 26.25L30 51.25L6.5 78Z"/></svg>
    Austral Solutions
  </a>
  <a class="btn btn-nieve btn-chico" href="/">Ir al inicio</a>
</nav>

<main class="hero">
  <img class="hero-foto" src="/assets/img/fitz-roy.webp" srcset="/assets/img/fitz-roy-1400.webp 1400w, /assets/img/fitz-roy.webp 2400w, /assets/img/fitz-roy-3400.webp 3400w" sizes="(max-width: 700px) 164vw, 116vw" width="2400" height="1643" alt="">
  <div class="hero-texto ancho">
    <h1>Este sendero no lleva a ningún lado</h1>
    <p>Error 404: la página que buscás no existe o cambió de dirección.</p>
    <div class="acciones">
      <a class="btn btn-nieve" href="/">Volver al inicio</a>
      <a class="btn btn-borde" href="/#proyectos">Ver trabajos</a>
    </div>
  </div>
</main>
</body>
</html>
