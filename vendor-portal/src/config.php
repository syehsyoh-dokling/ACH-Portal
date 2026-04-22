<?php
declare(strict_types=1);

function env_value(string $key, string $default = ''): string
{
    $value = getenv($key);
    if ($value === false || $value === '') {
        return $default;
    }

    return (string) $value;
}

$forwardedProto = strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? ''));
$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || $forwardedProto === 'https' ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? env_value('ACH_PORTAL_HOST', 'accredicore.danandad.com');
$requestUri = $_SERVER['REQUEST_URI'] ?? '';
$pathPrefix = '';
if (preg_match('#^(.*?)/vendor-portal(?:/|$)#', $requestUri, $matches)) {
    $pathPrefix = $matches[1];
}

$baseUrl = $scheme . '://' . $host . $pathPrefix;
$installerVersion = env_value('ACH_INSTALLER_VERSION', 'local-dev');
$masterInstallerPath = BASE_PATH . '/downloads/accredicore-installer-final.zip';
$generatedDownloadDir = BASE_PATH . '/downloads/generated';
$generatedDownloadUrl = $baseUrl . '/vendor-portal/downloads/generated';
$manualGuideUrl = $baseUrl . '/vendor-portal/downloads/manual-installer-guide.html';
$activationFormUrl = $baseUrl . '/#activation';
$adminEmails = array_filter(array_map('trim', explode(',', env_value('ACH_ADMIN_EMAILS', 'admin@example.com'))));

return [
    'portal_name' => 'Arab Compliance Hub',
    'product_name' => 'Arab Compliance Hub',
    'product_code' => 'ACH',
    'product_version' => '0.1.0',
    'activation_portal_url' => env_value('ACH_ACTIVATION_PORTAL_URL', 'https://accredicore.danandad.com/'),
    'base_url' => $baseUrl,
    'manual_guide_url' => $manualGuideUrl,
    'activation_form_url' => $activationFormUrl,
    'admin_emails' => $adminEmails,
    'mail_from' => [
        'email' => env_value('ACH_MAIL_FROM_EMAIL', 'no-reply@example.com'),
        'name' => env_value('ACH_MAIL_FROM_NAME', 'Arab Compliance Hub Portal'),
    ],
    'smtp' => [
        'host' => env_value('ACH_SMTP_HOST', ''),
        'port' => (int) env_value('ACH_SMTP_PORT', '465'),
        'username' => env_value('ACH_SMTP_USERNAME', ''),
        'password' => env_value('ACH_SMTP_PASSWORD', ''),
        'secure' => env_value('ACH_SMTP_SECURE', 'ssl'),
        'timeout' => (int) env_value('ACH_SMTP_TIMEOUT', '20'),
    ],
    'downloads' => [
        'windows' => [
            'label' => 'Windows Installer',
            'url' => '',
            'ready' => true,
        ],
        'macos' => [
            'label' => 'macOS Installer',
            'url' => '',
            'ready' => false,
        ],
        'linux' => [
            'label' => 'Linux Installer',
            'url' => '',
            'ready' => false,
        ],
    ],
    'install_locations' => [
        'windows' => [
            ['value' => 'desktop', 'label' => 'Desktop'],
            ['value' => 'documents', 'label' => 'Documents'],
            ['value' => 'xampp-htdocs', 'label' => 'XAMPP htdocs'],
            ['value' => 'custom', 'label' => 'Custom path'],
        ],
        'macos' => [
            ['value' => 'desktop', 'label' => 'Desktop'],
            ['value' => 'documents', 'label' => 'Documents'],
            ['value' => 'applications', 'label' => 'Applications or user workspace'],
            ['value' => 'custom', 'label' => 'Custom path'],
        ],
        'linux' => [
            ['value' => 'home', 'label' => 'Home directory'],
            ['value' => 'downloads', 'label' => 'Downloads'],
            ['value' => 'opt', 'label' => '/opt'],
            ['value' => 'custom', 'label' => 'Custom path'],
        ],
    ],
    'activation' => [
        'signing_secret' => env_value('ACH_ACTIVATION_SIGNING_SECRET', 'CHANGE_ME_WITH_A_RANDOM_SECRET'),
        'expires_after_days' => (int) env_value('ACH_ACTIVATION_EXPIRES_AFTER_DAYS', '365'),
        'default_app_port' => (int) env_value('ACH_DEFAULT_APP_PORT', '3005'),
        'default_db_host' => env_value('ACH_DEFAULT_DB_HOST', '127.0.0.1'),
        'default_db_port' => (int) env_value('ACH_DEFAULT_DB_PORT', '5432'),
    ],
    'storage' => [
        'registrations' => BASE_PATH . '/storage/registrations.json',
        'demo_requests' => BASE_PATH . '/storage/demo_requests.json',
        'activation_requests' => BASE_PATH . '/storage/activation_requests.json',
        'mail_log' => BASE_PATH . '/storage/mail.log',
        'activation_packages' => BASE_PATH . '/storage/activation-packages',
        'generated_downloads' => $generatedDownloadDir,
    ],
    'installer_package' => [
        'version' => $installerVersion,
        'master_zip_path' => $masterInstallerPath,
        'generated_download_dir' => $generatedDownloadDir,
        'generated_download_url' => $generatedDownloadUrl,
    ],
];
