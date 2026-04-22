<?php
declare(strict_types=1);

define('BASE_PATH', dirname(__DIR__));
require BASE_PATH . '/src/bootstrap.php';

function safe_filename_part(string $value): string
{
    $safe = preg_replace('/[^A-Za-z0-9_-]+/', '-', $value);
    $safe = trim((string) $safe, '-_');
    return $safe !== '' ? $safe : 'download';
}

function build_preference_json(array $registration, array $payload, array $config): string
{
    $preference = [
        'product' => $config['product_name'] ?? 'Arab Compliance Hub',
        'product_version' => $config['product_version'] ?? '0.1.0',
        'generated_at' => gmdate('c'),
        'registration_id' => (string) ($registration['id'] ?? ''),
        'email' => (string) ($registration['email'] ?? ''),
        'institution_name' => (string) ($registration['institution_name'] ?? ''),
        'country' => (string) ($registration['country'] ?? ''),
        'operating_system' => (string) ($payload['operating_system'] ?? ''),
        'preferred_location' => (string) ($payload['preferred_location'] ?? ''),
        'installer_folder' => 'Arab Compliance Hub',
        'note' => 'This file is bundled with the installer ZIP so the installer can preselect the source-code target location. Keep it next to the extracted installer folder or copy it into the extracted installer folder if requested.',
    ];

    return json_encode($preference, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
}

function create_custom_installer_zip(string $sourceZip, string $targetZip, string $preferenceJson): void
{
    if (!is_file($sourceZip)) {
        throw new RuntimeException('Master installer ZIP was not found.');
    }

    if (class_exists('ZipArchive')) {
        $source = new ZipArchive();
        if ($source->open($sourceZip) !== true) {
            throw new RuntimeException('Unable to open master installer ZIP.');
        }

        $target = new ZipArchive();
        if ($target->open($targetZip, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            $source->close();
            throw new RuntimeException('Unable to create generated installer ZIP.');
        }

        for ($i = 0; $i < $source->numFiles; $i++) {
            $name = (string) $source->getNameIndex($i);
            if ($name === '') {
                continue;
            }

            if (substr($name, -1) === '/') {
                $target->addEmptyDir($name);
                continue;
            }

            $content = $source->getFromIndex($i);
            if ($content === false) {
                $target->close();
                $source->close();
                throw new RuntimeException('Unable to read installer ZIP entry: ' . $name);
            }
            $target->addFromString($name, $content);
        }

        $target->addFromString('accredicore-installer-preference.json', $preferenceJson);
        $target->close();
        $source->close();
        return;
    }

    add_file_to_zip_without_extension($sourceZip, $targetZip, 'accredicore-installer-preference.json', $preferenceJson);
}

function make_dos_timestamp(): array
{
    $now = getdate();
    $time = (($now['hours'] & 0x1f) << 11) | (($now['minutes'] & 0x3f) << 5) | (($now['seconds'] >> 1) & 0x1f);
    $date = ((($now['year'] - 1980) & 0x7f) << 9) | (($now['mon'] & 0x0f) << 5) | ($now['mday'] & 0x1f);
    return [$time, $date];
}

function find_zip_eocd(string $zipBytes): array
{
    $maxSearch = min(strlen($zipBytes), 65557);
    $tail = substr($zipBytes, -$maxSearch);
    $pos = strrpos($tail, "PK\x05\x06");
    if ($pos === false) {
        throw new RuntimeException('Invalid master ZIP: end record was not found.');
    }

    $absolutePos = strlen($zipBytes) - $maxSearch + $pos;
    $record = substr($zipBytes, $absolutePos + 4, 18);
    $fields = unpack('vdisk/vcentralDisk/ventriesDisk/ventriesTotal/VcentralSize/VcentralOffset/vcommentLength', $record);
    $comment = substr($zipBytes, $absolutePos + 22, (int) $fields['commentLength']);

    return [
        'position' => $absolutePos,
        'disk' => (int) $fields['disk'],
        'central_disk' => (int) $fields['centralDisk'],
        'entries_disk' => (int) $fields['entriesDisk'],
        'entries_total' => (int) $fields['entriesTotal'],
        'central_size' => (int) $fields['centralSize'],
        'central_offset' => (int) $fields['centralOffset'],
        'comment' => $comment,
    ];
}

function add_file_to_zip_without_extension(string $sourceZip, string $targetZip, string $entryName, string $content): void
{
    $zipBytes = file_get_contents($sourceZip);
    if ($zipBytes === false) {
        throw new RuntimeException('Unable to read master installer ZIP.');
    }

    $eocd = find_zip_eocd($zipBytes);
    $centralOffset = $eocd['central_offset'];
    $centralSize = $eocd['central_size'];
    $centralDirectory = substr($zipBytes, $centralOffset, $centralSize);
    $beforeCentral = substr($zipBytes, 0, $centralOffset);

    [$dosTime, $dosDate] = make_dos_timestamp();
    $entryName = str_replace('\\', '/', $entryName);
    $nameLength = strlen($entryName);
    $contentLength = strlen($content);
    $crc = (int) sprintf('%u', crc32($content));

    $localOffset = strlen($beforeCentral);
    $localHeader = pack(
        'VvvvvvVVVvv',
        0x04034b50,
        20,
        0,
        0,
        $dosTime,
        $dosDate,
        $crc,
        $contentLength,
        $contentLength,
        $nameLength,
        0
    ) . $entryName . $content;

    $centralHeader = pack(
        'VvvvvvvVVVvvvvvVV',
        0x02014b50,
        20,
        20,
        0,
        0,
        $dosTime,
        $dosDate,
        $crc,
        $contentLength,
        $contentLength,
        $nameLength,
        0,
        0,
        0,
        0,
        0,
        $localOffset
    ) . $entryName;

    $newCentralOffset = $centralOffset + strlen($localHeader);
    $newCentralSize = $centralSize + strlen($centralHeader);
    $newEntriesDisk = $eocd['entries_disk'] + 1;
    $newEntriesTotal = $eocd['entries_total'] + 1;
    $comment = (string) $eocd['comment'];

    $newEocd = pack(
        'VvvvvVVv',
        0x06054b50,
        $eocd['disk'],
        $eocd['central_disk'],
        $newEntriesDisk,
        $newEntriesTotal,
        $newCentralSize,
        $newCentralOffset,
        strlen($comment)
    ) . $comment;

    $result = $beforeCentral . $localHeader . $centralDirectory . $centralHeader . $newEocd;
    if (file_put_contents($targetZip, $result, LOCK_EX) === false) {
        throw new RuntimeException('Unable to write generated installer ZIP.');
    }
}

try {
    ensure_post_json_request();

    $payload = request_json();
    $required = ['registration_id', 'email', 'operating_system', 'preferred_location'];
    validate_required_fields($payload, $required);
    validate_email_field($payload['email']);

    $osKey = trim((string) $payload['operating_system']);
    $preferredLocation = trim((string) $payload['preferred_location']);
    $downloads = $config['downloads'];
    if (!isset($downloads[$osKey])) {
        throw new RuntimeException('Unsupported operating system selected.');
    }
    if (empty($downloads[$osKey]['ready'])) {
        throw new RuntimeException('Installer package for this operating system is not ready yet.');
    }
    validate_install_location($config, $osKey, $preferredLocation);

    $store = new JsonStore($config['storage']['registrations']);
    $registrations = $store->all();
    $found = false;
    $matchedRegistration = null;

    foreach ($registrations as &$registration) {
        if (($registration['id'] ?? '') === $payload['registration_id'] && ($registration['email'] ?? '') === strtolower(trim((string) $payload['email']))) {
            $registration['preferred_os'] = $osKey;
            $registration['preferred_location'] = $preferredLocation;
            $registration['download_selected_at'] = gmdate('c');
            $found = true;
            $matchedRegistration = $registration;
            break;
        }
    }
    unset($registration);

    if (!$found || $matchedRegistration === null) {
        throw new RuntimeException('Registration record was not found. Please submit registration again.');
    }

    $store->replaceAll($registrations);

    $packageConfig = $config['installer_package'];
    $registrationId = safe_filename_part((string) $matchedRegistration['id']);
    $osSafe = safe_filename_part($osKey);
    $version = safe_filename_part((string) ($packageConfig['version'] ?? 'latest'));
    $fileName = 'arab-compliance-hub-installer-' . $registrationId . '-' . $osSafe . '-' . $version . '.zip';
    $targetZip = rtrim((string) $packageConfig['generated_download_dir'], "/\\") . DIRECTORY_SEPARATOR . $fileName;
    $downloadUrl = rtrim((string) $packageConfig['generated_download_url'], '/') . '/' . rawurlencode($fileName);

    $preferenceJson = build_preference_json($matchedRegistration, $payload, $config);
    create_custom_installer_zip((string) $packageConfig['master_zip_path'], $targetZip, $preferenceJson);

    json_response([
        'success' => true,
        'message' => 'Your personalized installer ZIP is ready. Extract it first, then open the Arab Compliance Hub folder.',
        'download_url' => $downloadUrl,
        'download_filename' => $fileName,
    ]);
} catch (Throwable $error) {
    json_response([
        'success' => false,
        'message' => $error->getMessage(),
    ], 422);
}
