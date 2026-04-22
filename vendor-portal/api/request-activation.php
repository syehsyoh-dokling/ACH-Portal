<?php
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));
require BASE_PATH . '/src/bootstrap.php';

try {
    ensure_post_json_request();

    $payload = request_json();
    $required = ['registration_email', 'institution_name', 'installation_code', 'deployment_mode'];
    validate_required_fields($payload, $required);
    validate_email_field($payload['registration_email']);

    $registrationStore = new JsonStore($config['storage']['registrations']);
    $registrations = $registrationStore->all();
    $matchedRegistration = null;
    $normalizedEmail = strtolower(trim((string) $payload['registration_email']));

    foreach ($registrations as $registration) {
        if (($registration['email'] ?? '') === $normalizedEmail) {
            $matchedRegistration = $registration;
            break;
        }
    }

    if ($matchedRegistration === null) {
        throw new RuntimeException('Registration email was not found. Please use the same email as the initial registration.');
    }

    $request = [
        'id' => generate_portal_id('ACT'),
        'registration_email' => $normalizedEmail,
        'institution_name' => trim((string) $payload['institution_name']),
        'installation_code' => trim((string) $payload['installation_code']),
        'deployment_mode' => trim((string) $payload['deployment_mode']),
        'notes' => trim((string) ($payload['notes'] ?? '')),
        'status' => 'pending_review',
        'created_at' => gmdate('c'),
    ];

    $package = create_activation_package($matchedRegistration, $request, $config);
    $generatedFiles = write_activation_package($config['storage']['activation_packages'], $request['id'], $package);
    $publicFiles = write_public_activation_downloads(
        $config['storage']['generated_downloads'],
        $config['installer_package']['generated_download_url'],
        $request['id'],
        $package
    );
    $request['deployment_id'] = $package['deployment_id'];
    $request['installation_id'] = $package['installation_id'];
    $request['generated_files'] = $generatedFiles;
    $request['public_downloads'] = [
        'env_url' => $publicFiles['env_url'],
        'json_url' => $publicFiles['json_url'],
    ];
    $request['generated_at'] = gmdate('c');

    $store = new JsonStore($config['storage']['activation_requests']);
    $store->append($request);

    $adminBody = render_email_block('New Activation Request', [
        'Request ID' => $request['id'],
        'Registration Email' => $request['registration_email'],
        'Institution' => $request['institution_name'],
        'Installation Code' => $request['installation_code'],
        'Deployment Mode' => $request['deployment_mode'],
        'Deployment ID' => $request['deployment_id'],
        'Installation ID' => $request['installation_id'],
        'Generated .env' => $generatedFiles['relative_env_path'],
        'Generated activation.json' => $generatedFiles['relative_json_path'],
        'Download .env' => $publicFiles['env_url'],
        'Download activation.json' => $publicFiles['json_url'],
        'Notes' => $request['notes'] ?: '-',
        'Status' => $request['status'],
    ]);

    $userBody = render_email_block('Activation Request Received', [
        'Registration Email' => $request['registration_email'],
        'Request ID' => $request['id'],
        'Installation Code' => $request['installation_code'],
        'Deployment ID' => $request['deployment_id'],
        'Next Step' => 'Vendor/admin will review the request and prepare the final deployment files.',
    ]);

    $mailerWarning = null;

    if (!smtp_is_configured($config['smtp'])) {
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | Activation Request', $config['admin_emails'], $adminBody);
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | Activation Request Received', [$request['registration_email']], $userBody);
        $mailerWarning = 'Activation request saved. SMTP is not configured yet, so email was logged instead of sent.';
    } else {
        try {
            $mailer->send($config['admin_emails'], 'Arab Compliance Hub | Activation Request', $adminBody);
            $mailer->send([$request['registration_email']], 'Arab Compliance Hub | Activation Request Received', $userBody);
        } catch (Throwable $mailError) {
            log_mail_failure($config['storage']['mail_log'], $mailError->getMessage());
            $mailerWarning = 'Activation request saved, but email delivery failed. Please check SMTP configuration.';
        }
    }

    json_response([
        'success' => true,
        'message' => $mailerWarning ?? 'Activation request submitted successfully. Draft .env and activation.json have been generated for vendor review.',
        'request_id' => $request['id'],
        'deployment_id' => $request['deployment_id'],
        'downloads' => [
            'env_url' => $publicFiles['env_url'],
            'env_filename' => '.env',
            'activation_json_url' => $publicFiles['json_url'],
            'activation_json_filename' => 'activation.json',
        ],
        'generated_files' => [
            'env' => $generatedFiles['relative_env_path'],
            'activation_json' => $generatedFiles['relative_json_path'],
        ],
    ]);
} catch (Throwable $error) {
    json_response([
        'success' => false,
        'message' => $error->getMessage(),
    ], 422);
}
