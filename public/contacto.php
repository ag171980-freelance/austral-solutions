<?php
/* Recibe el formulario de contacto y lo manda por mail y por Telegram.
   Alcanza con que salga uno de los dos para dar el mensaje por recibido.
   Con JavaScript responde JSON (lo lee assets/js/app.js); sin JavaScript, una página simple.
   Los datos de la casilla y del bot están en config/config.php, fuera de la carpeta pública. */
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

const RAIZ = __DIR__ . '/..';
const MAX_POR_HORA = 5;

ini_set('display_errors', '0');
mb_internal_encoding('UTF-8');

function responder(int $codigo, string $mensaje): void
{
    http_response_code($codigo);
    header('Cache-Control: no-store');
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $codigo === 200, 'mensaje' => $mensaje], JSON_UNESCAPED_UNICODE);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $texto = htmlspecialchars($mensaje, ENT_QUOTES, 'UTF-8');
    echo '<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>Contacto | Austral Solutions</title><link rel="stylesheet" href="assets/css/styles.css"></head>'
        . "<body><main class=\"legal ancho\"><h1>Contacto</h1><p>$texto</p><p><a href=\"./\">Volver al inicio</a></p></main></body></html>";
    exit;
}

/** Texto de un campo, sin caracteres de control ni invisibles. */
function campo(string $nombre, bool $variasLineas = false): string
{
    $valor = $_POST[$nombre] ?? '';
    if (!is_string($valor) || !mb_check_encoding($valor, 'UTF-8')) {
        return '';
    }
    $valor = str_replace(["\r\n", "\r"], "\n", $valor);
    $valor = (string) preg_replace('/[^\P{C}\n]/u', ' ', $valor);
    if (!$variasLineas) {
        $valor = str_replace("\n", ' ', $valor);
    }
    return trim($valor);
}

/** Cuenta los envíos de la última hora por visitante. Guarda un código, no la IP. */
function superaLimite(string $clave): bool
{
    $carpeta = RAIZ . '/storage/limite';
    if (!is_dir($carpeta) && !@mkdir($carpeta, 0750, true) && !is_dir($carpeta)) {
        error_log('contacto: no se puede escribir en storage');
        return false; // mejor recibir una consulta de más que perderla
    }
    foreach (glob($carpeta . '/*') ?: [] as $viejo) {
        if (filemtime($viejo) < time() - 3600) {
            @unlink($viejo);
        }
    }
    $archivo = @fopen($carpeta . '/' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $clave), 'c+');
    if (!$archivo) {
        return false;
    }
    flock($archivo, LOCK_EX);
    $marcas = array_filter(
        explode("\n", (string) stream_get_contents($archivo)),
        static function (string $m): bool { return (int) $m > time() - 3600; }
    );
    $supera = count($marcas) >= MAX_POR_HORA;
    if (!$supera) {
        $marcas[] = (string) time();
        ftruncate($archivo, 0);
        rewind($archivo);
        fwrite($archivo, implode("\n", $marcas));
    }
    fclose($archivo);
    return $supera;
}

function enviarMail(array $config, string $asunto, string $cuerpo, string $responderA, string $nombre): bool
{
    foreach (['Exception', 'PHPMailer', 'SMTP'] as $clase) {
        require_once RAIZ . "/lib/PHPMailer/$clase.php";
    }
    try {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = $config['host'];
        $mail->Port = $config['port'];
        $mail->SMTPSecure = $config['encryption'];
        $mail->SMTPAuth = true;
        $mail->Username = $config['user'];
        $mail->Password = $config['pass'];
        $mail->Timeout = 8;
        $mail->CharSet = 'UTF-8';
        $mail->setFrom($config['user'], 'Web Austral Solutions');
        $mail->addAddress($config['para']);
        if ($responderA !== '') {
            $mail->addReplyTo($responderA, $nombre); // "Responder" le escribe a la persona
        }
        $mail->Subject = $asunto;
        $mail->Body = $cuerpo;
        return $mail->send();
    } catch (Throwable $e) {
        error_log('contacto, mail: ' . $e->getMessage());
        return false;
    }
}

/** Aviso al celular. Sin token o chat en la configuración, no se usa. */
function enviarTelegram(array $config, string $texto): bool
{
    $token = $config['telegram']['token'] ?? '';
    $chat = $config['telegram']['chat'] ?? '';
    if ($token === '' || $chat === '') {
        return false;
    }
    if (!function_exists('curl_init')) {
        error_log('contacto, telegram: falta la extensión curl');
        return false;
    }
    // Va sin parse_mode: Telegram lo muestra como texto y no interpreta lo que escribió la persona
    $curl = curl_init("https://api.telegram.org/bot$token/sendMessage");
    curl_setopt_array($curl, [
        CURLOPT_POSTFIELDS => ['chat_id' => $chat, 'text' => $texto, 'disable_web_page_preview' => 'true'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_TIMEOUT => 5,
    ]);
    $respuesta = curl_exec($curl);
    $codigo = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    if ($respuesta === false || $codigo !== 200) {
        error_log("contacto, telegram: respuesta $codigo " . curl_error($curl)); // nunca el token
        return false;
    }
    return true;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: ./#contacto', true, 303);
    exit;
}

// Solo se aceptan envíos hechos desde este mismo sitio.
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origen !== '') {
    $partes = parse_url($origen);
    $host = ($partes['host'] ?? '') . (isset($partes['port']) ? ':' . $partes['port'] : '');
    if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) {
        responder(403, 'No pudimos recibir el mensaje.');
    }
}

// Campo trampa: las personas no lo ven. Al robot se le dice que salió bien.
if (campo('sitio') !== '') {
    responder(200, 'Recibimos tu mensaje. Gracias por escribirnos.');
}

$nombre = campo('nombre');
$contacto = campo('contacto');
$mensaje = campo('mensaje', true);
$opciones = ['Página web', 'Tienda online', 'Sistema de gestión', 'Todavía no sé'];
$busca = in_array(campo('busca'), $opciones, true) ? campo('busca') : 'Todavía no sé';

$esMail = filter_var($contacto, FILTER_VALIDATE_EMAIL) !== false;
$digitos = (string) preg_replace('/\D/', '', $contacto);
$esTelefono = preg_match('/^\+?[\d\s().-]+$/', $contacto) === 1 && strlen($digitos) >= 10 && strlen($digitos) <= 15;

if (mb_strlen($nombre) < 2 || mb_strlen($nombre) > 80 || preg_match('/[<>{}@]|https?:/i', $nombre)) {
    responder(422, 'Revisá tu nombre.');
}
if (mb_strlen($contacto) > 100 || (!$esMail && !$esTelefono)) {
    responder(422, 'Revisá el WhatsApp o el mail.');
}
if (mb_strlen($mensaje) < 10 || mb_strlen($mensaje) > 2000) {
    responder(422, 'El mensaje tiene que tener entre 10 y 2000 caracteres.');
}

$config = is_file(RAIZ . '/config/config.php') ? require RAIZ . '/config/config.php' : null;
if (!is_array($config)) {
    error_log('contacto: falta config/config.php');
    responder(500, 'No pudimos enviar el mensaje.');
}
if (superaLimite((string) $config['clave'])) {
    responder(429, 'Ya recibimos varios mensajes tuyos. Probá más tarde o escribinos por WhatsApp.');
}

$cuerpo = "Consulta desde australsolutions.com.ar\n\n"
    . "Nombre: $nombre\n"
    . "Contacto: $contacto\n"
    . "Busca: $busca\n\n"
    . "$mensaje\n\n"
    . "--\nEl texto lo escribió un visitante. No abras enlaces sin mirarlos.\n";

if ($config['driver'] === 'log') { // en local: no manda nada, lo deja anotado
    file_put_contents(RAIZ . '/storage/mails.log', date('c') . "\nPara: {$config['para']}\n$cuerpo\n=====\n", FILE_APPEND | LOCK_EX);
    responder(200, 'Recibimos tu mensaje. Gracias por escribirnos.');
}

$porMail = enviarMail($config, "Consulta de $nombre: $busca", $cuerpo, $esMail ? $contacto : '', $nombre);
$porTelegram = enviarTelegram($config, $cuerpo);
if (!$porMail && !$porTelegram) {
    responder(502, 'No pudimos enviar el mensaje.');
}
responder(200, 'Recibimos tu mensaje. Gracias por escribirnos.');
