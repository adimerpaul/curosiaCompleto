<?php

declare(strict_types=1);

namespace App\Core;

final class Router
{
    private array $routes = [];

    public function get(string $uri, array $action): void
    {
        $this->addRoute('GET', $uri, $action);
    }

    public function post(string $uri, array $action): void
    {
        $this->addRoute('POST', $uri, $action);
    }

    public function dispatch(string $method, string $uri): void
    {
        $path = parse_url($uri, PHP_URL_PATH) ?: '/';
        $path = $this->normalizePath($path);
        $method = strtoupper($method);
        $action = $this->routes[$method][$path] ?? null;

        if ($action === null) {
            http_response_code(404);
            header('Content-Type: text/html; charset=utf-8');
            echo '<h1>404</h1><p>Ruta no encontrada.</p>';
            return;
        }

        [$controllerClass, $handler] = $action;
        $controller = new $controllerClass();
        $controller->{$handler}();
    }

    private function addRoute(string $method, string $uri, array $action): void
    {
        $this->routes[$method][$this->normalizePath($uri)] = $action;
    }

    private function normalizePath(string $path): string
    {
        $scriptName = $_SERVER['SCRIPT_NAME'] ?? '';
        $basePath = str_replace('\\', '/', dirname($scriptName));
        $basePath = $basePath === '/' ? '' : rtrim($basePath, '/');
        $normalized = str_replace('\\', '/', $path);

        if ($basePath !== '' && str_starts_with($normalized, $basePath)) {
            $normalized = substr($normalized, strlen($basePath));
        }

        $normalized = '/' . trim($normalized, '/');

        return $normalized === '//' ? '/' : $normalized;
    }
}
