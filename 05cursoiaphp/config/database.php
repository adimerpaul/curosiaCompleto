<?php

declare(strict_types=1);

return [
    'driver' => \App\Core\env('DB_CONNECTION', 'mysql'),
    'host' => \App\Core\env('DB_HOST', '127.0.0.1'),
    'port' => \App\Core\env('DB_PORT', '3306'),
    'database' => \App\Core\env('DB_DATABASE', 'facebook'),
    'username' => \App\Core\env('DB_USERNAME', 'root'),
    'password' => \App\Core\env('DB_PASSWORD', ''),
    'charset' => 'utf8mb4',
];
