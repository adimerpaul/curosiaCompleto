<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\Controller;

final class HomeController extends Controller
{
    public function index(): void
    {
        $config = require BASE_PATH . '/config/app.php';

        $this->view('home.index', [
            'appName' => $config['name'],
            'baseUrl' => rtrim($this->baseUrl(), '/'),
        ]);
    }
}
