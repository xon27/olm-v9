<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

$config = loadConfig();
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, true, 'Application received.');
}

$firstName = cleanText($_POST['firstName'] ?? '', 100);
$lastName = cleanText($_POST['lastName'] ?? '', 100);
$email = trim((string) ($_POST['email'] ?? ''));
$phone = cleanText($_POST['phone'] ?? '', 50);
$jobTitle = cleanText($_POST['jobTitle'] ?? 'Position', 200);
$company = cleanText($_POST['company'] ?? 'N/A', 200);
$locationName = cleanText($_POST['location'] ?? 'N/A', 200);
$handlingOffice = cleanText($_POST['handlingOffice'] ?? 'Main Office — Malate', 200);
$message = cleanText($_POST['message'] ?? 'No message provided', 5000);
$privacyConsent = strtolower(trim((string) ($_POST['privacyConsent'] ?? '')));

if ($firstName === '' || $lastName === '' || $phone === '') {
    respond(422, false, 'Please complete all required fields.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}

if (!in_array($privacyConsent, ['yes', 'true', '1', 'on'], true)) {
    respond(422, false, 'Privacy consent is required.');
}

if (!isset($_FILES['resume']) || !is_array($_FILES['resume'])) {
    respond(422, false, 'Please attach your resume.');
}

$file = $_FILES['resume'];
if ($file['error'] !== UPLOAD_ERR_OK) {
    respond(422, false, uploadErrorMessage((int) $file['error']));
}

if ($file['size'] <= 0 || $file['size'] > (int) $config['max_file_size']) {
    respond(422, false, 'Resume must be 5MB or smaller.');
}

$originalName = sanitizeFilename((string) ($file['name'] ?? 'resume.pdf'));
$extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
$allowedExtensions = ['pdf', 'doc', 'docx'];

if (!in_array($extension, $allowedExtensions, true)) {
    respond(422, false, 'Resume must be a PDF, DOC, or DOCX file.');
}

$mimeType = detectMimeType((string) $file['tmp_name'], $extension);
$allowedMimes = [
    'pdf' => ['application/pdf'],
    'doc' => ['application/msword'],
    'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'],
];

if (!in_array($mimeType, $allowedMimes[$extension], true)) {
    respond(422, false, 'Invalid resume file type.');
}

$recipient = resolveRecipient($handlingOffice, $config);
$applicantName = trim($firstName . ' ' . $lastName);
$subject = 'NEW APPLICATION | ' . $locationName . ' | ' . $jobTitle . ' | ' . $handlingOffice;

$body = implode("\n", [
    'New job application received from the OLM website.',
    '',
    'Applicant Details',
    '-----------------',
    'Name: ' . $applicantName,
    'Email: ' . $email,
    'Phone: ' . $phone,
    '',
    'Application Details',
    '-------------------',
    'Job Title: ' . $jobTitle,
    'Company: ' . $company,
    'Location: ' . $locationName,
    'Handling Office: ' . $handlingOffice,
    'Privacy Consent: Yes',
    '',
    'Message',
    '-------',
    $message,
    '',
    'Resume attached: ' . $originalName,
]);

$sent = sendMailWithAttachment(
    $config,
    $recipient,
    $subject,
    $body,
    $email,
    (string) $file['tmp_name'],
    $originalName,
    $mimeType
);

if (!$sent) {
    respond(500, false, 'Unable to send your application right now. Please email your resume directly to ' . $recipient . '.');
}

respond(200, true, 'Thank you! Your application and resume were submitted successfully.');

function loadConfig(): array
{
    $defaults = [
        'from_email' => 'noreply@olmintljobplacementcorp.com',
        'from_name' => 'OLM Website Applications',
        'default_recipient' => 'olmintl.records@gmail.com',
        'pasay_recipient' => 'olm.biodata@gmail.com',
        'bcc_email' => '',
        'max_file_size' => 5 * 1024 * 1024,
    ];

    $configPath = __DIR__ . '/config.php';
    if (is_readable($configPath)) {
        $custom = require $configPath;
        if (is_array($custom)) {
            return array_merge($defaults, $custom);
        }
    }

    return $defaults;
}

function resolveRecipient(string $handlingOffice, array $config): string
{
    if (stripos($handlingOffice, 'pasay') !== false) {
        return (string) $config['pasay_recipient'];
    }

    return (string) $config['default_recipient'];
}

function cleanText(string $value, int $maxLength): string
{
    $value = trim(strip_tags($value));
    if (strlen($value) > $maxLength) {
        $value = substr($value, 0, $maxLength);
    }

    return $value;
}

function sanitizeFilename(string $filename): string
{
    $filename = basename(str_replace(["\0", '\\', '/'], '', $filename));
    $filename = preg_replace('/[^A-Za-z0-9._-]/', '_', $filename) ?? 'resume.pdf';

    return $filename !== '' ? $filename : 'resume.pdf';
}

function detectMimeType(string $tmpPath, string $extension): string
{
    $mimeType = 'application/octet-stream';

    if (is_readable($tmpPath) && function_exists('finfo_open')) {
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        if ($finfo !== false) {
            $detected = finfo_file($finfo, $tmpPath);
            finfo_close($finfo);
            if (is_string($detected) && $detected !== '') {
                $mimeType = $detected;
            }
        }
    }

    if ($mimeType === 'application/octet-stream') {
        $fallback = [
            'pdf' => 'application/pdf',
            'doc' => 'application/msword',
            'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ];
        $mimeType = $fallback[$extension] ?? $mimeType;
    }

    return $mimeType;
}

function uploadErrorMessage(int $code): string
{
    return match ($code) {
        UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE => 'Resume must be 5MB or smaller.',
        UPLOAD_ERR_PARTIAL => 'Upload interrupted. Please try again.',
        UPLOAD_ERR_NO_FILE => 'Please attach your resume.',
        default => 'Unable to upload resume. Please try again.',
    };
}

function sendMailWithAttachment(
    array $config,
    string $to,
    string $subject,
    string $textBody,
    string $replyTo,
    string $filePath,
    string $fileName,
    string $mimeType
): bool {
    if (!is_readable($filePath)) {
        return false;
    }

    $boundary = 'olm_' . md5((string) microtime(true));
    $encodedFile = chunk_split(base64_encode((string) file_get_contents($filePath)));

    $message = "--{$boundary}\r\n";
    $message .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $message .= $textBody . "\r\n\r\n";
    $message .= "--{$boundary}\r\n";
    $message .= "Content-Type: {$mimeType}; name=\"{$fileName}\"\r\n";
    $message .= "Content-Disposition: attachment; filename=\"{$fileName}\"\r\n";
    $message .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $message .= $encodedFile . "\r\n";
    $message .= "--{$boundary}--";

    $headers = [
        'MIME-Version: 1.0',
        'From: ' . formatAddress((string) $config['from_name'], (string) $config['from_email']),
        'Reply-To: ' . $replyTo,
        'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
    ];

    $bcc = trim((string) ($config['bcc_email'] ?? ''));
    if ($bcc !== '') {
        $headers[] = 'Bcc: ' . $bcc;
    }

    return mail($to, encodeSubject($subject), $message, implode("\r\n", $headers));
}

function formatAddress(string $name, string $email): string
{
    $safeName = str_replace(['"', "\r", "\n"], '', $name);
    $safeEmail = str_replace(["\r", "\n"], '', $email);

    return sprintf('"%s" <%s>', $safeName, $safeEmail);
}

function encodeSubject(string $subject): string
{
    return '=?UTF-8?B?' . base64_encode($subject) . '?=';
}

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'error' => $success ? null : $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
