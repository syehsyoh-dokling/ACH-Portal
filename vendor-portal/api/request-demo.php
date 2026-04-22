<?php
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));
require BASE_PATH . '/src/bootstrap.php';

try {
    ensure_post_json_request();

    $payload = request_json();
    $required = [
        'first_name',
        'last_name',
        'business_email',
        'phone_number',
        'company_name',
        'job_title',
        'company_state',
        'demo_datetime',
    ];
    validate_required_fields($payload, $required);
    validate_email_field($payload['business_email']);

    $request = [
        'id' => generate_portal_id('DEMO'),
        'first_name' => trim((string) $payload['first_name']),
        'last_name' => trim((string) $payload['last_name']),
        'business_email' => strtolower(trim((string) $payload['business_email'])),
        'phone_number' => trim((string) $payload['phone_number']),
        'company_name' => trim((string) $payload['company_name']),
        'job_title' => trim((string) $payload['job_title']),
        'company_state' => trim((string) $payload['company_state']),
        'demo_datetime' => trim((string) $payload['demo_datetime']),
        'comments' => trim((string) ($payload['comments'] ?? '')),
        'status' => 'pending_schedule',
        'created_at' => gmdate('c'),
    ];

    $store = new JsonStore($config['storage']['demo_requests']);
    $store->append($request);

    $adminBody = render_email_block('New Demo Request', [
        'Demo Request ID' => $request['id'],
        'Name' => $request['first_name'] . ' ' . $request['last_name'],
        'Business Email' => $request['business_email'],
        'Phone Number' => $request['phone_number'],
        'Company Name' => $request['company_name'],
        'Job Title' => $request['job_title'],
        'Company State' => $request['company_state'],
        'Requested Demo Date/Time' => $request['demo_datetime'],
        'Comments' => $request['comments'] ?: '-',
        'Status' => $request['status'],
    ]);

    $userBody = render_email_block('Demo Request Received', [
        'Hello' => $request['first_name'],
        'Demo Request ID' => $request['id'],
        'Requested Demo Date/Time' => $request['demo_datetime'],
        'Next Step' => 'Our team will review your request and contact you to confirm the demo schedule.',
    ]);

    $mailerWarning = null;

    if (!smtp_is_configured($config['smtp'])) {
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | New Demo Request', $config['admin_emails'], $adminBody);
        log_mail_preview($config['storage']['mail_log'], 'Arab Compliance Hub | Demo Request Received', [$request['business_email']], $userBody);
        $mailerWarning = 'Demo request saved. SMTP is not configured yet, so email was logged instead of sent.';
    } else {
        try {
            $mailer->send($config['admin_emails'], 'Arab Compliance Hub | New Demo Request', $adminBody);
            $mailer->send([$request['business_email']], 'Arab Compliance Hub | Demo Request Received', $userBody);
        } catch (Throwable $mailError) {
            log_mail_failure($config['storage']['mail_log'], $mailError->getMessage());
            $mailerWarning = 'Demo request saved, but email delivery failed. Please check SMTP configuration.';
        }
    }

    json_response([
        'success' => true,
        'message' => $mailerWarning ?? 'Demo request submitted successfully. Our team will contact you to confirm the schedule.',
        'request' => [
            'id' => $request['id'],
            'email' => $request['business_email'],
        ],
    ]);
} catch (Throwable $error) {
    json_response([
        'success' => false,
        'message' => $error->getMessage(),
    ], 422);
}
