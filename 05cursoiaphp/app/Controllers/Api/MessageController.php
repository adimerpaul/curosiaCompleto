<?php

declare(strict_types=1);

namespace App\Controllers\Api;

use App\Core\Controller;
use App\Models\Message;
use Throwable;

final class MessageController extends Controller
{
    public function index(): void
    {
        try {
            $messages = (new Message())->all();
            $this->json(['status' => 'success', 'data' => $messages]);
        } catch (Throwable $exception) {
            $this->json(['status' => 'error', 'message' => $exception->getMessage()], 500);
        }
    }

    public function store(): void
    {
        $input = $this->input();
        $sender = trim((string) ($input['sender'] ?? ''));
        $body = trim((string) ($input['body'] ?? ''));

        if ($sender === '' || $body === '') {
            $this->json([
                'status' => 'error',
                'message' => 'Remitente y mensaje son obligatorios.',
            ], 422);
            return;
        }

        try {
            $message = (new Message())->create($sender, $body);
            $this->json(['status' => 'success', 'message' => 'Mensaje enviado.', 'data' => $message], 201);
        } catch (Throwable $exception) {
            $this->json(['status' => 'error', 'message' => $exception->getMessage()], 500);
        }
    }
}
