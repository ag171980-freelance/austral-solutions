# Austral Solutions

Web de presentación: HTML, CSS y JS sin compilación, más PHP para el formulario y la página 404. Va en hosting compartido, en `australsolutions.com.ar`.

## Arrancar en local

```bash
cp config/config.example.php config/config.php   # y poner 'driver' => 'log'
php -S localhost:8095 -t public
```

Con `log` los mails no salen: quedan en `storage/mails.log`. `?theme=dark` fuerza el modo oscuro. La página 404 se ve en `/404.php`.

## Carpetas

| Carpeta | Qué hay |
| --- | --- |
| `public/` | Lo único que ve internet |
| `config/` | Datos de la casilla y del bot. `config.php` no se sube a git |
| `lib/` | PHPMailer |
| `storage/` | Límite de envíos y mails de prueba. Privada |
| `borradores/` | Material guardado que no se publica: fichas de Carilla y de la demo de revelado, y capturas viejas |

## Publicar en el hosting

1. Subir el **contenido** de `public/` a `public_html/`, y `config/`, `lib/` y `storage/` **al lado** de `public_html/`, no adentro. `.htaccess` es un archivo oculto: revisar que haya subido.
2. Crear la casilla `info@`.
3. Crear `config/config.php` en el hosting a partir del ejemplo, con la contraseña de `info@`, `'driver' => 'smtp'` y una `clave` al azar.
4. Dar permiso de escritura a `storage/`.
5. Activar el certificado SSL **antes** de subir `.htaccess`: redirige todo a https.
6. Mandar una consulta de prueba y abrir una dirección inventada para ver la 404.

Hace falta PHP 7.4 o más nuevo, con `mbstring`, `openssl` y `curl`.

## Formulario

`public/contacto.php` valida, frena robots (campo trampa, pase firmado que exige 3 segundos, solo desde este sitio, hasta 2 enlaces, sin repetidos, 5 envíos por hora y por visitante, 30 por hora entre todos; se ajusta en las constantes del principio), manda el mail a `info@` y avisa por Telegram. Si uno de los dos falla, la consulta llega por el otro y el error queda en el registro del servidor. Si la persona dejó un mail, "Responder" le escribe directo. No guarda los mensajes. Lo que llega es texto de desconocidos: no abrir enlaces sin mirar.

### Aviso por Telegram

1. En Telegram, escribirle a `@BotFather`, mandar `/newbot` y seguir los pasos. Al final da el **token**. También sirve un bot que ya exista.
2. Abrir el chat del bot nuevo y mandarle cualquier mensaje: un bot no puede escribir primero.
3. Abrir en el navegador `https://api.telegram.org/bot<TOKEN>/getUpdates` y copiar el número de `"chat":{"id":...}`.
4. Pegar los dos datos en `config/config.php` del hosting, en `telegram`. El token es una clave: no va en git ni se comparte.

Hace falta la extensión `curl` de PHP.

## Sumar un proyecto

1. Guardar sus capturas en `public/assets/img/` (webp, 2160 x 1350).
2. En `public/index.html`, copiar un `<li class="trabajo">` (el más nuevo va primero) y su `<dialog>`. La imagen de la galería es una captura larga de la página, de 1280 px de ancho. El `data-abre` del botón tiene que coincidir con el `id` del `<dialog>`.

## Diseño

Sur argentino: montaña, nieve, hielo y lago. La paleta sale de la foto del inicio (variables al principio de `styles.css`). Tipografía: Geologica.

## Fotos

Todas sin derechos de autor: se pueden usar comercialmente y no hace falta nombrar a nadie.

| Archivo | Origen | Licencia |
| --- | --- | --- |
| `fitz-roy*.webp` | [Commons: Fitz Roy (Unsplash)](https://commons.wikimedia.org/w/index.php?curid=61758397) | CC0 |
| `bariloche.webp` | [Commons: Mountains and Lake in Bariloche](https://commons.wikimedia.org/wiki/File:Mountains_and_Lake_in_Bariloche_(Unsplash).jpg) | CC0 |
| `perito-moreno.webp`, `perito-moreno-3000.webp` | [Commons: Glaciar Perito Moreno (Unsplash)](https://commons.wikimedia.org/w/index.php?curid=62086314) | CC0 |
| `cordillera.webp` | NASA, ISS075-E-88876 | Dominio público |

## Pendiente

- Logo, y con él `og:image` (1200 x 630) e ícono para iPhone.
- Corregir el borrador de preguntas frecuentes.
- Foto Express: cuando esté publicada, cambiar el aviso por el enlace.
- Foto en "Quién está detrás" (`public/assets/img/alexis.webp`; el lugar está marcado en `index.html`).
- Testimonios y más experiencia en "Quién está detrás".
- Con el dominio funcionando: GA4, Tag Manager y Search Console. Hay que habilitarlos en `.htaccess` (Content-Security-Policy) y actualizar `privacidad.html`.
- Carilla, cuando esté operativa.
