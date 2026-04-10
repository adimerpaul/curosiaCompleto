<?php

declare(strict_types=1);

namespace App\Core;

abstract class Controller
{
    protected function view(string $view, array $data = []): void
    {
        View::render($view, $data);
    }

    protected function json(array $payload, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    }

    protected function input(): array
    {
        $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
        $rawInput = file_get_contents('php://input') ?: '';

        if (str_contains($contentType, 'application/json') && $rawInput !== '') {
            $decoded = json_decode($rawInput, true);
            return is_array($decoded) ? $decoded : [];
        }

        return $_POST;
    }

    protected function baseUrl(string $path = ''): string
    {
        $scriptName = $_SERVER['SCRIPT_NAME'] ?? '';
        $base = str_replace('\\', '/', dirname($scriptName));
        $base = $base === '/' ? '' : rtrim($base, '/');
        $suffix = ltrim($path, '/');

        return $suffix === '' ? ($base === '' ? '/' : $base . '/') : ($base === '' ? '/' . $suffix : $base . '/' . $suffix);
    }
}
