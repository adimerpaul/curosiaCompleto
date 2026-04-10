<?php

declare(strict_types=1);

$router->get('/api/posts', [\App\Controllers\Api\PostController::class, 'index']);
$router->post('/api/posts', [\App\Controllers\Api\PostController::class, 'store']);
$router->get('/api/messages', [\App\Controllers\Api\MessageController::class, 'index']);
$router->post('/api/messages', [\App\Controllers\Api\MessageController::class, 'store']);
