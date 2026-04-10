CREATE DATABASE IF NOT EXISTS facebook CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE facebook;

CREATE TABLE IF NOT EXISTS posts (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    author VARCHAR(80) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sender VARCHAR(80) NOT NULL,
    body VARCHAR(280) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO posts (author, content) VALUES
('Admin', 'Bienvenido al muro inicial del clon básico de Facebook hecho con PHP MVC.'),
('María', 'Este post se carga desde MySQL y se actualiza con Axios.');

INSERT INTO messages (sender, body) VALUES
('Carlos', 'Hola, este es el primer mensaje del muro.'),
('Ana', 'Los mensajes nuevos aparecen sin recargar la página.');
