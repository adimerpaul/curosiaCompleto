<?php

declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

final class Message extends Model
{
    public function all(): array
    {
        $statement = $this->db->query(
            'SELECT id, sender, body, created_at FROM messages ORDER BY created_at DESC, id DESC'
        );

        return $statement->fetchAll();
    }

    public function create(string $sender, string $body): array
    {
        $statement = $this->db->prepare(
            'INSERT INTO messages (sender, body, created_at) VALUES (:sender, :body, NOW())'
        );
        $statement->execute([
            'sender' => $sender,
            'body' => $body,
        ]);

        $id = (int) $this->db->lastInsertId();
        $fetch = $this->db->prepare('SELECT id, sender, body, created_at FROM messages WHERE id = :id');
        $fetch->execute(['id' => $id]);

        return $fetch->fetch() ?: [];
    }
}
