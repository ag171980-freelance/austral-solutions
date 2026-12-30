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
<link rel="icon" href="/assets/img/icono.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/geologica-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script src="/assets/js/tema.js"></script>
<link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body>
<nav class="nav nav-simple ancho" aria-label="Principal">
  <a class="marca" href="/">
    <svg width="30" height="24" viewBox="0 0 30 24" aria-hidden="true"><path fill="currentColor" d="M0 24 10 7.500l4.400 5.700L20.700 0 30 24z"/></svg>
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
      <a class="btn btn-borde" href="/#proyectos">Ver proyectos</a>
    </div>
  </div>
</main>
</body>
</html>
