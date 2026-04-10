<?php

declare(strict_types=1);

namespace App\Controllers\Api;

use App\Core\Controller;
use App\Models\Post;
use Throwable;

final class PostController extends Controller
{
    public function index(): void
    {
        try {
            $posts = (new Post())->all();
            $this->json(['status' => 'success', 'data' => $posts]);
        } catch (Throwable $exception) {
            $this->json(['status' => 'error', 'message' => $exception->getMessage()], 500);
        }
    }

    public function store(): void
    {
        $input = $this->input();
        $author = trim((string) ($input['author'] ?? ''));
        $content = trim((string) ($input['content'] ?? ''));

        if ($author === '' || $content === '') {
            $this->json([
                'status' => 'error',
                'message' => 'Autor y contenido son obligatorios para publicar.',
            ], 422);
            return;
        }

        try {
            $post = (new Post())->create($author, $content);
            $this->json(['status' => 'success', 'message' => 'Post creado.', 'data' => $post], 201);
        } catch (Throwable $exception) {
            $this->json(['status' => 'error', 'message' => $exception->getMessage()], 500);
        }
    }
}
