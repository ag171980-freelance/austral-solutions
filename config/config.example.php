<?php
/* Correo y Telegram del formulario. Copiar como config.php (no se sube a git) y completar. */
return [
    'driver'     => 'smtp',                           // smtp: manda mail y Telegram | log: lo anota en storage/mails.log (local)
    'para'       => 'info@australsolutions.com.ar',   // casilla que recibe las consultas

    // Casilla que las manda. Los datos figuran en el panel del hosting, en Cuentas de correo.
    'host'       => 'mail.australsolutions.com.ar',
    'port'       => 465,
    'encryption' => 'ssl',                            // ssl (465) o tls (587)
    'user'       => 'info@australsolutions.com.ar',
    'pass'       => '',

    // Aviso por Telegram, además del mail. Vacío: no se usa. En el README está cómo conseguir los dos datos.
    'telegram'   => [
        'token' => '',                                // lo da @BotFather
        'chat'  => '',                                // número de tu chat con el bot
    ],

    'clave'      => '',                               // cualquier texto largo al azar: protege el límite de envíos
];
