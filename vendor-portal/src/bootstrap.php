<?php
declare(strict_types=1);

require __DIR__ . '/helpers.php';
require __DIR__ . '/JsonStore.php';
require __DIR__ . '/SmtpMailer.php';

$config = require __DIR__ . '/config.php';

ensure_storage_file($config['storage']['registrations']);
ensure_storage_file($config['storage']['demo_requests']);
ensure_storage_file($config['storage']['activation_requests']);
ensure_storage_log($config['storage']['mail_log']);
ensure_storage_dir($config['storage']['activation_packages']);
ensure_storage_dir($config['storage']['generated_downloads']);

$mailer = new SmtpMailer($config['smtp'], $config['mail_from']);
