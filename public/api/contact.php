<?php
// Receives the website's contact/quote forms and emails them through Hostinger SMTP.
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

header('Content-Type: application/json');
header('X-Robots-Tag: noindex, nofollow');

function respond(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $status === 200, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, 'Method not allowed.');
}
// Requiring JSON stops other websites from posting here with a plain HTML form.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, 'Unsupported content type.');
}

$data = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) {
    respond(400, 'Invalid request.');
}

$field = static function (string $key, int $max) use ($data): string {
    $value = isset($data[$key]) && is_string($data[$key]) ? trim($data[$key]) : '';
    return substr($value, 0, $max);
};
$name    = $field('name', 100);
$email   = $field('email', 150);
$phone   = $field('phone', 20);
$service = $field('service', 100);
$message = $field('message', 5000);

if ($name === '' || $service === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, 'Please check your name, email and service.');
}

// At most 5 messages per visitor every 10 minutes, to limit spam.
$rateFile = sys_get_temp_dir() . '/contact-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
$sent = is_file($rateFile) ? (json_decode((string) file_get_contents($rateFile), true) ?: []) : [];
$sent = array_values(array_filter($sent, static fn ($time) => $time > time() - 600));
if (count($sent) >= 5) {
    respond(429, 'Too many messages. Please try again later.');
}

$configFile = dirname($_SERVER['DOCUMENT_ROOT']) . '/smtp-config.php';
if (!is_file($configFile)) {
    error_log('Contact form: missing ' . $configFile);
    respond(500, 'Email is not set up yet.');
}
$config = require $configFile;

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = $config['host'];
    $mail->Port       = $config['port'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['username'];
    $mail->Password   = $config['password'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Timeout    = 15;
    $mail->CharSet    = 'UTF-8';

    // Hostinger only sends from the signed-in mailbox; replies go to the visitor.
    $mail->setFrom($config['username'], 'Inkspire Publisher Website');
    $mail->addAddress($config['recipient']);
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'New website enquiry: ' . preg_replace('/[\r\n]+/', ' ', $service);
    $mail->Body    = "Name: $name\nEmail: $email\nPhone: $phone\nService: $service\n\nMessage:\n$message\n";
    $mail->send();
} catch (\Throwable $error) {
    error_log('Contact form: ' . $error->getMessage());
    respond(502, 'The message could not be sent.');
}

$sent[] = time();
file_put_contents($rateFile, json_encode($sent), LOCK_EX);
respond(200, 'Sent.');
