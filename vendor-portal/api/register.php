<?php
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));
require BASE_PATH . '/src/bootstrap.php';

try {
    ensure_post_json_request();

    $payload = request_json();
    $required = ['email', 'country', 'institution_name', 'pic_name', 'whatsapp_number', 'deployment_type', 'city'];
    validate_required_fields($payload, $required);
    validate_email_field($payload['email']);

    $registration = [
        'id' => generate_portal_id('REG'),
        'email' => strtolower(trim((string) $payload['email'])),
        'country' => trim((string) $payload['country']),
        'institution_name' => trim((string) $payload['institution_name']),
        'pic_name' => trim((string) $payload['pic_name']),
        'whatsapp_number' => trim((string) $payload['whatsapp_number']),
        'deployment_type' => trim((string) $payload['deployment_type']),
        'city' => trim((string) $payload['city']),
        'technical_notes' => trim((string) ($payload['technical_notes'] ?? '')),
        'status' => 'pending_approval',
        'created_at' => gmdate('c'),
    ];

    $store = new JsonStore($config['storage']['registrations']);
    $store->append($registration);

    $adminBody = render_email_block('New Installer Registration', [
        'Registration ID' => $registration['id'],
        'Email' => $registration['email'],
        'Country' => $registration['country'],
        'Institution' => $registration['institution_name'],
        'PIC' => $registration['pic_name'],
        'WhatsApp' => $registration['whatsapp_number'],
        'Deployment Type' => $registration['deployment_type'],
        'City / Region' => $registration['city'],
        'Technical Notes' => $registration['technical_notes'] ?: '-',
        'Status' => $registration['status'],
    ]);

    $userBody = render_email_block('Registration Received', [
        'Hello' => $registration['pic_name'],
        'Institution' => $registration['institution_name'],
        'Country' => $registration['country'],
        'Registration ID' => $registration['id'],
        'Installer Package' => 'accredicore-installer-final.zip',
        'Download Guide' => (string) ($config['manual_guide_url'] ?? ''),
        'Activation Request Page' => (string) ($config['activation_form_url'] ?? ''),
        'Next Step' => 'Return to the portal, choose your operating system, and download the installer ZIP. After extraction, open the Arab Compliance Hub folder.',
        'Important' => 'After the installer completes, note the success confirmation code shown by the installer. Then open the activation request page above and enter that code to request system activation.',
    ]);

    $mailerWarning = null;

    if (!smtp_is_configured($config['smtp'])) {
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | New Registration', $config['admin_emails'], $adminBody);
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | Registration Received', [$registration['email']], $userBody);
        $mailerWarning = 'Registration saved. SMTP is not configured yet, so email was logged instead of sent.';
    } else {
        try {
            $mailer->send($config['admin_emails'], 'Arab Compliance Hub | New Registration', $adminBody);
            $mailer->send([$registration['email']], 'Arab Compliance Hub | Registration Received', $userBody);
        } catch (Throwable $mailError) {
            log_mail_failure($config['storage']['mail_log'], $mailError->getMessage());
            $mailerWarning = 'Registration saved, but email delivery failed. Please check SMTP configuration.';
        }
    }

    json_response([
        'success' => true,
        'message' => $mailerWarning ?? 'Registration saved successfully. Continue to operating system selection and download the installer ZIP. After extraction, open the Arab Compliance Hub folder.',
        'registration' => [
            'id' => $registration['id'],
            'email' => $registration['email'],
        ],
    ]);
} catch (Throwable $error) {
    json_response([
        'success' => false,
        'message' => $error->getMessage(),
    ], 422);
}

