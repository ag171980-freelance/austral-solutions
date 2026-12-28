# Austral Solutions

Landing estática (HTML, CSS y JS, sin build). Se abre con XAMPP en `/webs/austral-solutions/`, o con `php -S localhost:8095` desde esta carpeta.
`?theme=dark` fuerza el modo oscuro.

## Diseño
Sur argentino: montaña, nieve, hielo y lago. La paleta sale de la foto del inicio (variables al principio de `assets/css/styles.css`). Tipografía: Geologica.

## Fotos
Todas sin derechos de autor: se pueden usar comercialmente y no hace falta nombrar a nadie.

| Archivo | Origen | Licencia |
| --- | --- | --- |
| `fitz-roy*.webp` | [Commons: Fitz Roy (Unsplash)](https://commons.wikimedia.org/w/index.php?curid=61758397) | CC0 |
| `bariloche.webp` | [Commons: Mountains and Lake in Bariloche](https://commons.wikimedia.org/wiki/File:Mountains_and_Lake_in_Bariloche_(Unsplash).jpg) | CC0 |
| `perito-moreno.webp`, `perito-moreno-3000.webp` | [Commons: Glaciar Perito Moreno (Unsplash)](https://commons.wikimedia.org/w/index.php?curid=62086314) | CC0 |
| `cordillera.webp` | NASA, ISS075-E-88876 | Dominio público |

## Formulario
Lo recibe **Netlify Forms**. Al publicar en Netlify hay que activar la detección de formularios (Forms) y cargar el mail que recibe los avisos. En local no envía: muestra un aviso y ofrece mandarlo por mail. En otro hosting hay que cambiar el `fetch` de `assets/js/app.js` por un endpoint propio.

Protección: campo trampa y filtro de spam de Netlify, validación y limpieza en el navegador, y cabeceras de seguridad en `netlify.toml` (solo se aplican publicado en Netlify). No hay base de datos propia. Lo que llega es texto de desconocidos: no abrir enlaces sin mirar.

## Sumar un proyecto
1. Guardar sus capturas en `assets/img/` (webp).
2. En `index.html`, copiar una `<li class="tarjeta">` del carrusel y su `<dialog>` con el detalle. El `data-abre` del botón tiene que coincidir con el `id` del `<dialog>`.

## Pendiente
- Experiencia y sistemas anteriores.
- Dominio: con eso se agregan `canonical`, `og:url` y `og:image`.
- Enlace público de la demo de Carilla y número de WhatsApp.
- Confirmar el mail de contacto (hoy, el de los textos legales de Carilla).
