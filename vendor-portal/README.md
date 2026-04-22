# Arab Compliance Hub Shared-Hosting Portal

Portal ini dibuat untuk shared hosting ringan dengan stack:

- PHP 8.1+
- tanpa Composer
- tanpa database
- penyimpanan form ke file JSON
- pengiriman email lewat SMTP ringan bawaan `stream_socket_client`

## Struktur

- `index.php` landing page + form
- `api/` endpoint AJAX
- `assets/` CSS, JS, logo, favicon
- `src/`
  - `config.php` konfigurasi portal, SMTP, download link, dan email admin
  - `bootstrap.php` bootstrap aplikasi
  - `helpers.php` helper umum
  - `JsonStore.php` penyimpanan file JSON
  - `SmtpMailer.php` pengirim email ringan
- `storage/`
  - `registrations.json`
  - `activation_requests.json`
  - `activation-packages/<request-id>/.env`
  - `activation-packages/<request-id>/activation.json`
  - `mail.log`
- `downloads/`
  - tempat file installer jika ingin di-host di server yang sama
- `examples/trial/`
  - sample `.env` and `activation.json` for trial/demo reference

## Saran Deploy Shared Hosting

Paling ringan dan aman:

1. Copy `index.html` ke root domain.
2. Copy folder `vendor-portal/` ke root domain yang sama.
3. Jika perlu, pindahkan `src/` dan `storage/` ke luar web root lalu sesuaikan `BASE_PATH` di `vendor-portal/index.php`.
4. Set environment variables on hosting or edit `src/config.php` locally:
   - `ACH_SMTP_HOST`
   - `ACH_SMTP_PORT`
   - `ACH_SMTP_USERNAME`
   - `ACH_SMTP_PASSWORD`
   - `ACH_ADMIN_EMAILS`
   - `ACH_ACTIVATION_SIGNING_SECRET`
   - `ACH_INSTALLER_VERSION`
5. Pastikan folder `storage/` writable oleh PHP.
6. Jika shared hosting kecil, arahkan download Windows ke GitHub ZIP installer atau storage eksternal, bukan file lokal besar.
7. Keep `.htaccess` inside `src/` and `storage/` so internal files stay blocked from public access on Apache/LiteSpeed hosting.

## Catatan Penting

- Website bisa meminta user memilih `preferred install location`, tetapi browser tidak bisa dipaksa menyimpan file langsung ke `Desktop/Documents/XAMPP`.
- Pilihan lokasi di portal dipakai untuk pencatatan dan panduan installer, bukan untuk memaksa lokasi unduhan browser.
- Saat user meminta activation, form meminta:
  - email yang sama dengan registrasi awal
  - unique app code / installation code dari installer
- Saat activation request berhasil disimpan, portal sekarang juga membuat draft:
  - `.env`
  - `activation.json`
  File ini disimpan di `storage/activation-packages/<request-id>/` untuk review vendor/admin.
- Real SMTP credentials and activation signing secrets must not be committed to Git.
- If SMTP is still using placeholder values, the portal will not try to send real email.
  Instead, it will log email previews into `storage/mail.log` so form flow can still continue safely.

## File Download

Untuk Windows yang sudah paling siap di shared hosting kecil, arahkan URL installer ke GitHub ZIP installer atau artefak eksternal.

Untuk Linux dan macOS, Anda bisa isi URL nanti setelah build siap.
