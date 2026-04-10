<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

use App\Controllers\Api\MessageController;
use App\Controllers\Api\PostController;
use App\Controllers\HomeController;
use App\Core\Router;

$router = new Router();

require __DIR__ . '/routes/web.php';
require __DIR__ . '/routes/api.php';

$router->dispatch($_SERVER['REQUEST_METHOD'] ?? 'GET', $_SERVER['REQUEST_URI'] ?? '/');
