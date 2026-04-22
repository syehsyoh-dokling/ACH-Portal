# ACH-Portal

Shared-hosting vendor portal for Arab Compliance Hub.

This repository contains the public website, registration flow, installer download flow, demo request form, and activation request endpoints.

## Runtime

- PHP 8.1+
- Apache/LiteSpeed shared hosting
- No Composer dependency
- File-based JSON storage
- SMTP via native PHP sockets

## Deployment

Upload these items to the target web root:

- `index.html`
- `.htaccess`
- `vendor-portal/`

Do not commit real SMTP passwords, activation signing secrets, generated installers, customer activation packages, or storage JSON data.

## Required Secret Configuration

Set these on the hosting environment or edit `vendor-portal/src/config.php` directly on the server only:

- `ACH_SMTP_HOST`
- `ACH_SMTP_PORT`
- `ACH_SMTP_USERNAME`
- `ACH_SMTP_PASSWORD`
- `ACH_ADMIN_EMAILS`
- `ACH_ACTIVATION_SIGNING_SECRET`
- `ACH_INSTALLER_VERSION`

The production server currently keeps its real credentials outside this repository.
