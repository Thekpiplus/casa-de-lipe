<?php
/**
 * Contact form endpoint: POST JSON from /contact, emails the enquiry to the residence.
 *
 * Delivery settings live outside the web root so credentials never reach Git:
 *   <home>/casa-contact-config.php  (one level above public_html)
 *   <?php return [
 *     'to'   => 'casadelipe@gmail.com',
 *     'from' => 'website@casadelipe.com',
 *     'smtp' => ['host' => 'mail.example.com', 'port' => 465, 'secure' => 'ssl', 'user' => '...', 'pass' => '...'],
 *   ];
 * Without 'smtp', PHP mail() is used. If sending fails the enquiry is kept in <home>/casa-enquiries/
 * so it is never lost, and the browser offers the guest's mail app instead.
 */

date_default_timezone_set('Asia/Bangkok');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const ALLOWED_HOSTS = ['casadelipe.com', 'www.casadelipe.com', 'localhost'];
const RATE_LIMIT = 5;
const RATE_WINDOW = 3600;
const MIN_FILL_MS = 2500;

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($originHost !== '' && !in_array($originHost, ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) respond(400, ['ok' => false, 'error' => 'invalid']);

$home = dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__ . '/..');
$configFile = $home . '/casa-contact-config.php';
$config = is_file($configFile) ? (array) include $configFile : [];
$to = $config['to'] ?? 'casadelipe@gmail.com';
$from = $config['from'] ?? 'website@casadelipe.com';

function field(array $input, string $key, int $max): string {
    $value = trim((string) ($input[$key] ?? ''));
    $value = preg_replace('/[^\P{C}\n\t]/u', '', $value) ?? '';
    return mb_substr($value, 0, $max);
}
function oneLine(string $value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $value) ?? '');
}

// Bots fill the hidden field or submit instantly; pretend success so they move on.
if (field($input, 'website', 200) !== '' || (int) ($input['elapsed'] ?? 0) < MIN_FILL_MS) {
    respond(200, ['ok' => true]);
}

$name = oneLine(field($input, 'name', 120));
$email = oneLine(field($input, 'email', 200));
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'fields']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/casa-contact-' . hash('sha256', $ip . __FILE__);
$hits = array_filter(
    (array) json_decode((string) @file_get_contents($rateFile), true),
    function ($t) { return is_int($t) && $t > time() - RATE_WINDOW; }
);
if (count($hits) >= RATE_LIMIT) respond(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time();
@file_put_contents($rateFile, json_encode(array_values($hits)), LOCK_EX);

$details = [
    'Name' => $name,
    'Email' => $email,
    'Telephone' => oneLine(field($input, 'phone', 60)),
    'Guests' => oneLine(field($input, 'guests', 20)),
    'Check-in' => oneLine(field($input, 'checkIn', 20)),
    'Check-out' => oneLine(field($input, 'checkOut', 20)),
    'Villa' => oneLine(field($input, 'villa', 120)),
    'Interest' => oneLine(field($input, 'interest', 120)),
    'Language' => oneLine(field($input, 'lang', 10)),
];
$message = field($input, 'message', 5000);

$lines = [];
foreach ($details as $label => $value) {
    if ($value !== '') $lines[] = str_pad($label . ':', 12) . $value;
}
$body = implode("\n", $lines) . "\n\n" . ($message !== '' ? $message : '(no message)') . "\n\n--\nSent from the contact form on casadelipe.com\n";
$subject = 'Website enquiry: ' . ($details['Interest'] ?: 'general') . ' - ' . $name;

function encodeHeader(string $value): string {
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

$headers = [
    'From' => encodeHeader('Casa De Lipe Website') . " <$from>",
    'Reply-To' => encodeHeader($name) . " <$email>",
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
    'X-Mailer' => 'casadelipe.com',
];

/** Minimal SMTP client (implicit TLS on 465 or STARTTLS on 587) so no library is needed. */
function smtpSend(array $smtp, string $from, string $to, string $subject, array $headers, string $body): bool {
    $secure = $smtp['secure'] ?? 'ssl';
    $host = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $smtp['host'];
    $socket = @stream_socket_client($host . ':' . (int) ($smtp['port'] ?? 465), $errno, $errstr, 15);
    if (!$socket) return false;
    stream_set_timeout($socket, 15);
    $read = function () use ($socket) {
        $data = '';
        while (($line = fgets($socket, 515)) !== false) {
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return (int) substr($data, 0, 3);
    };
    $cmd = function (string $line, array $ok) use ($socket, $read) {
        fwrite($socket, $line . "\r\n");
        return in_array($read(), $ok, true);
    };
    $domain = substr(strrchr($from, '@') ?: '@localhost', 1);
    if ($read() !== 220 || !$cmd("EHLO $domain", [250])) return false;
    if ($secure === 'tls') {
        if (!$cmd('STARTTLS', [220])) return false;
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) return false;
        if (!$cmd("EHLO $domain", [250])) return false;
    }
    if (!$cmd('AUTH LOGIN', [334]) || !$cmd(base64_encode($smtp['user']), [334]) || !$cmd(base64_encode($smtp['pass']), [235])) return false;
    if (!$cmd("MAIL FROM:<$from>", [250]) || !$cmd("RCPT TO:<$to>", [250, 251]) || !$cmd('DATA', [354])) return false;
    $all = ['Date' => date('r'), 'To' => "<$to>", 'Subject' => encodeHeader($subject), 'Message-ID' => '<' . bin2hex(random_bytes(12)) . "@$domain>"] + $headers;
    $raw = '';
    foreach ($all as $k => $v) $raw .= "$k: $v\r\n";
    $raw .= "\r\n" . chunk_split(base64_encode($body));
    $sent = $cmd($raw . "\r\n.", [250]);
    $cmd('QUIT', [221]);
    fclose($socket);
    return $sent;
}

if (!empty($config['smtp']['host'])) {
    $sent = smtpSend($config['smtp'], $from, $to, $subject, $headers, $body);
} else {
    $headerLines = '';
    foreach ($headers as $k => $v) $headerLines .= "$k: $v\r\n";
    $sent = @mail($to, encodeHeader($subject), chunk_split(base64_encode($body)), rtrim($headerLines), '-f' . $from);
}

if (!$sent) {
    $dir = $home . '/casa-enquiries';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    @file_put_contents(
        $dir . '/' . date('Y-m') . '.jsonl',
        json_encode(['at' => date('c'), 'details' => $details, 'message' => $message], JSON_UNESCAPED_UNICODE) . "\n",
        FILE_APPEND | LOCK_EX
    );
    respond(502, ['ok' => false, 'error' => 'send']);
}

respond(200, ['ok' => true]);
