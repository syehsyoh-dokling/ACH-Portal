<?php
declare(strict_types=1);

final class SmtpMailer
{
    private array $smtp;
    private array $from;

    public function __construct(array $smtp, array $from)
    {
        $this->smtp = $smtp;
        $this->from = $from;
    }

    public function send(array $recipients, string $subject, string $body): void
    {
        if ($recipients === []) {
            return;
        }

        $host = (string) $this->smtp['host'];
        $port = (int) $this->smtp['port'];
        $secure = strtolower((string) ($this->smtp['secure'] ?? ''));
        $timeout = (int) ($this->smtp['timeout'] ?? 20);
        $transport = $secure === 'ssl' ? 'ssl://' . $host : $host;

        set_error_handler(static function () {
            return true;
        });
        $socket = stream_socket_client($transport . ':' . $port, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT);
        restore_error_handler();
        if (!$socket) {
            throw new RuntimeException("SMTP connection failed: {$errstr} ({$errno})");
        }

        try {
            $this->expect($socket, [220]);
            $this->command($socket, 'EHLO danandad.com', [250]);

            if ($secure === 'tls') {
                $this->command($socket, 'STARTTLS', [220]);
                if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                    throw new RuntimeException('Could not enable TLS encryption for SMTP session.');
                }
                $this->command($socket, 'EHLO danandad.com', [250]);
            }

            if (!empty($this->smtp['username'])) {
                $this->command($socket, 'AUTH LOGIN', [334]);
                $this->command($socket, base64_encode((string) $this->smtp['username']), [334]);
                $this->command($socket, base64_encode((string) $this->smtp['password']), [235]);
            }

            $this->command($socket, 'MAIL FROM:<' . $this->from['email'] . '>', [250]);

            foreach ($recipients as $recipient) {
                $this->command($socket, 'RCPT TO:<' . $recipient . '>', [250, 251]);
            }

            $this->command($socket, 'DATA', [354]);

            $headers = [
                'From: ' . $this->from['name'] . ' <' . $this->from['email'] . '>',
                'To: ' . implode(', ', $recipients),
                'Subject: ' . $subject,
                'MIME-Version: 1.0',
                'Content-Type: text/plain; charset=UTF-8',
            ];

            $message = implode("\r\n", $headers) . "\r\n\r\n" . $body . "\r\n.";
            fwrite($socket, $message . "\r\n");
            $this->expect($socket, [250]);
            $this->command($socket, 'QUIT', [221]);
        } finally {
            fclose($socket);
        }
    }

    private function command($socket, string $command, array $acceptedCodes): void
    {
        fwrite($socket, $command . "\r\n");
        $this->expect($socket, $acceptedCodes);
    }

    private function expect($socket, array $acceptedCodes): void
    {
        $response = '';

        while (($line = fgets($socket, 515)) !== false) {
            $response .= $line;
            if (strlen($line) < 4 || $line[3] !== '-') {
                break;
            }
        }

        $code = (int) substr($response, 0, 3);
        if (!in_array($code, $acceptedCodes, true)) {
            throw new RuntimeException('SMTP unexpected response: ' . trim($response));
        }
    }
}
