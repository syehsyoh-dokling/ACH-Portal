<?php
declare(strict_types=1);

function escape_attr(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

function json_response(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

function request_json(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        throw new RuntimeException('Request body is empty.');
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        throw new RuntimeException('Invalid JSON payload.');
    }

    return $decoded;
}

function ensure_post_json_request(): void
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new RuntimeException('Method not allowed.');
    }
}

function validate_required_fields(array $payload, array $requiredFields): void
{
    foreach ($requiredFields as $field) {
        if (!isset($payload[$field]) || trim((string) $payload[$field]) === '') {
            throw new RuntimeException("Field '{$field}' is required.");
        }
    }
}

function validate_email_field(string $email): void
{
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('A valid email address is required.');
    }
}

function validate_install_location(array $config, string $osKey, string $location): void
{
    $available = $config['install_locations'][$osKey] ?? [];
    $allowedValues = array_map(
        static fn(array $item): string => (string) ($item['value'] ?? ''),
        $available
    );

    if (!in_array($location, $allowedValues, true)) {
        throw new RuntimeException('Preferred install location is not valid for the selected operating system.');
    }
}

function generate_portal_id(string $prefix): string
{
    return $prefix . '-' . gmdate('YmdHis') . '-' . strtoupper(bin2hex(random_bytes(3)));
}

function ensure_storage_file(string $path): void
{
    $dir = dirname($path);
    ensure_storage_dir($dir);

    if (!file_exists($path)) {
        file_put_contents($path, "[]\n", LOCK_EX);
    }
}

function ensure_storage_log(string $path): void
{
    $dir = dirname($path);
    ensure_storage_dir($dir);

    if (!file_exists($path)) {
        file_put_contents($path, '', LOCK_EX);
    }
}

function ensure_storage_dir(string $path): void
{
    if (!is_dir($path)) {
        mkdir($path, 0775, true);
    }
}

function render_email_block(string $title, array $rows): string
{
    $lines = [$title, str_repeat('=', strlen($title)), ''];
    foreach ($rows as $label => $value) {
        $lines[] = $label . ': ' . $value;
    }

    return implode("\r\n", $lines) . "\r\n";
}

function log_mail_failure(string $path, string $message): void
{
    $line = '[' . gmdate('c') . '] ' . $message . PHP_EOL;
    file_put_contents($path, $line, FILE_APPEND | LOCK_EX);
}

function smtp_is_configured(array $smtp): bool
{
    $host = strtolower(trim((string) ($smtp['host'] ?? '')));
    $username = trim((string) ($smtp['username'] ?? ''));
    $password = trim((string) ($smtp['password'] ?? ''));

    if ($host === '' || $host === 'smtp.example.com') {
        return false;
    }

    if ($username === '' || $password === '' || $password === 'CHANGE_ME') {
        return false;
    }

    return true;
}

function log_mail_preview(string $path, string $subject, array $recipients, string $body): void
{
    $entry = [
        'logged_at' => gmdate('c'),
        'mode' => 'smtp_not_configured',
        'recipients' => array_values($recipients),
        'subject' => $subject,
        'body' => $body,
    ];

    $encoded = json_encode($entry, JSON_UNESCAPED_SLASHES);
    if ($encoded === false) {
        return;
    }

    file_put_contents($path, $encoded . PHP_EOL, FILE_APPEND | LOCK_EX);
}

function slugify_value(string $value): string
{
    $value = strtolower(trim($value));
    $value = preg_replace('/[^a-z0-9]+/', '-', $value) ?? '';
    $value = trim($value, '-');

    return $value !== '' ? $value : 'hospital';
}

function short_hash(string $value, int $length = 8): string
{
    return strtoupper(substr(hash('sha256', $value), 0, $length));
}

function create_activation_package(array $registration, array $request, array $config): array
{
    $issuedAt = gmdate('c');
    $expiresAt = gmdate('c', time() + ((int) ($config['activation']['expires_after_days'] ?? 365) * 86400));
    $institutionSlug = slugify_value((string) ($registration['institution_name'] ?? 'hospital'));
    $email = strtolower(trim((string) ($registration['email'] ?? '')));
    $deploymentId = generate_portal_id((string) ($config['product_code'] ?? 'ACH'));
    $customerId = 'CUST-' . short_hash($email . '|' . $institutionSlug, 10);
    $installationCode = trim((string) ($request['installation_code'] ?? ''));
    $installationId = 'INS-' . short_hash($installationCode, 10);
    $fingerprint = 'sha256:' . hash('sha256', implode('|', [
        $email,
        (string) ($request['institution_name'] ?? ''),
        $installationCode,
        (string) ($request['deployment_mode'] ?? ''),
    ]));

    $approvalStatus = (string) ($request['status'] ?? 'pending_review');
    $deployment = [
        'deployment_id' => $deploymentId,
        'customer_id' => $customerId,
        'customer_name' => (string) ($registration['institution_name'] ?? ''),
        'product' => (string) ($config['product_name'] ?? 'Arab Compliance Hub'),
        'version' => (string) ($config['product_version'] ?? '0.1.0'),
        'edition' => 'enterprise',
        'mode' => (string) ($request['deployment_mode'] ?? 'offline'),
        'registration_id' => (string) ($registration['id'] ?? ''),
        'activation_request_id' => (string) ($request['id'] ?? ''),
        'installation_id' => $installationId,
        'device_code' => $installationCode,
        'fingerprint' => $fingerprint,
        'hostname' => null,
        'allowed_domain' => null,
        'issued_at' => $issuedAt,
        'expires_at' => $expiresAt,
        'status' => $approvalStatus === 'auto_approved' ? 'active' : 'pending_approval',
        'approval_status' => $approvalStatus,
        'features' => [
            'policy_management' => true,
            'audit_readiness' => true,
            'accreditation' => true,
            'max_users' => 150,
        ],
    ];

    $canonical = json_encode($deployment, JSON_UNESCAPED_SLASHES);
    if ($canonical === false) {
        throw new RuntimeException('Could not encode activation payload.');
    }

    $signature = rtrim(strtr(
        base64_encode(hash_hmac('sha256', $canonical, (string) ($config['activation']['signing_secret'] ?? ''), true)),
        '+/',
        '-_'
    ), '=');

    $activationJson = [
        'deployment' => $deployment,
        'signature' => $signature,
    ];

    $dbSuffix = strtolower(substr($institutionSlug, 0, 12));
    $dbToken = strtolower(substr($customerId, -4));
    $envLines = [
        'APP_NAME=' . quote_env_value((string) ($config['product_name'] ?? 'Arab Compliance Hub')),
        'APP_ENV=production',
        'APP_MODE=' . (string) ($request['deployment_mode'] ?? 'offline'),
        'APP_PORT=' . (string) ($config['activation']['default_app_port'] ?? 3005),
        'APP_VERSION=' . (string) ($config['product_version'] ?? '0.1.0'),
        'DEPLOYMENT_ID=' . $deploymentId,
        'CUSTOMER_ID=' . $customerId,
        'REGISTRATION_ID=' . (string) ($registration['id'] ?? ''),
        'ACTIVATION_REQUEST_ID=' . (string) ($request['id'] ?? ''),
        'INSTALLATION_ID=' . $installationId,
        'INSTALLATION_CODE=' . quote_env_value($installationCode),
        'ACTIVATION_JSON_PATH=./config/activation.json',
        'DB_HOST=' . (string) ($config['activation']['default_db_host'] ?? '127.0.0.1'),
        'DB_PORT=' . (string) ($config['activation']['default_db_port'] ?? 5432),
        'DB_NAME=ach_' . $dbSuffix . '_' . $dbToken,
        'DB_USER=ach_user_' . $dbToken,
        'DB_PASSWORD=CHANGE_ME_AFTER_APPROVAL',
    ];

    return [
        'deployment_id' => $deploymentId,
        'installation_id' => $installationId,
        'env_content' => implode(PHP_EOL, $envLines) . PHP_EOL,
        'activation_payload' => $activationJson,
    ];
}

function write_activation_package(string $baseDir, string $requestId, array $package): array
{
    $requestDir = rtrim($baseDir, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $requestId;
    ensure_storage_dir($requestDir);

    $envPath = $requestDir . DIRECTORY_SEPARATOR . '.env';
    $jsonPath = $requestDir . DIRECTORY_SEPARATOR . 'activation.json';

    $encodedJson = json_encode($package['activation_payload'], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    if ($encodedJson === false) {
        throw new RuntimeException('Could not encode activation.json.');
    }

    file_put_contents($envPath, (string) $package['env_content'], LOCK_EX);
    file_put_contents($jsonPath, $encodedJson . PHP_EOL, LOCK_EX);

    return [
        'env_path' => $envPath,
        'json_path' => $jsonPath,
        'relative_env_path' => 'storage/activation-packages/' . $requestId . '/.env',
        'relative_json_path' => 'storage/activation-packages/' . $requestId . '/activation.json',
    ];
}

function write_public_activation_downloads(string $baseDir, string $baseUrl, string $requestId, array $package): array
{
    ensure_storage_dir($baseDir);

    $safeRequestId = preg_replace('/[^A-Za-z0-9_-]/', '-', $requestId);
    $envFile = 'activation-' . $safeRequestId . '.env';
    $jsonFile = 'activation-' . $safeRequestId . '.json';
    $envPath = rtrim($baseDir, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $envFile;
    $jsonPath = rtrim($baseDir, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $jsonFile;

    $encodedJson = json_encode($package['activation_payload'], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    if ($encodedJson === false) {
        throw new RuntimeException('Could not encode activation.json.');
    }

    file_put_contents($envPath, (string) $package['env_content'], LOCK_EX);
    file_put_contents($jsonPath, $encodedJson . PHP_EOL, LOCK_EX);

    $urlBase = rtrim($baseUrl, '/');
    return [
        'env_path' => $envPath,
        'json_path' => $jsonPath,
        'env_url' => $urlBase . '/' . rawurlencode($envFile),
        'json_url' => $urlBase . '/' . rawurlencode($jsonFile),
        'env_filename' => '.env',
        'json_filename' => 'activation.json',
    ];
}

function quote_env_value(string $value): string
{
    return '"' . addcslashes($value, "\"\\") . '"';
}
