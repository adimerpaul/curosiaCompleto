<?php

declare(strict_types=1);

namespace App\Models;

use App\Core\Model;

final class Post extends Model
{
    public function all(): array
    {
        $statement = $this->db->query(
            'SELECT id, author, content, created_at FROM posts ORDER BY created_at DESC, id DESC'
        );

        return $statement->fetchAll();
    }

    public function create(string $author, string $content): array
    {
        $statement = $this->db->prepare(
            'INSERT INTO posts (author, content, created_at) VALUES (:author, :content, NOW())'
        );
        $statement->execute([
            'author' => $author,
            'content' => $content,
        ]);

        $id = (int) $this->db->lastInsertId();
        $fetch = $this->db->prepare('SELECT id, author, content, created_at FROM posts WHERE id = :id');
        $fetch->execute(['id' => $id]);

        return $fetch->fetch() ?: [];
    }
}
