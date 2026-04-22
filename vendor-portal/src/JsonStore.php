<?php
declare(strict_types=1);

final class JsonStore
{
    private string $path;

    public function __construct(string $path)
    {
        $this->path = $path;
    }

    public function all(): array
    {
        $content = file_get_contents($this->path);
        if ($content === false || trim($content) === '') {
            return [];
        }

        $decoded = json_decode($content, true);
        return is_array($decoded) ? $decoded : [];
    }

    public function append(array $row): void
    {
        $data = $this->all();
        $data[] = $row;
        $this->replaceAll($data);
    }

    public function replaceAll(array $rows): void
    {
        $json = json_encode(array_values($rows), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        if ($json === false) {
            throw new RuntimeException('Could not encode JSON storage payload.');
        }

        file_put_contents($this->path, $json . PHP_EOL, LOCK_EX);
    }
}
