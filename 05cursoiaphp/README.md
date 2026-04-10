# Mini Facebook PHP

Clon base estilo Facebook hecho con PHP puro, patrón MVC, MySQL y actualización dinámica con Axios.

## Requisitos

- PHP 8.0 o superior
- Apache con `mod_rewrite`
- MySQL activo

## Instalación

1. Crea la base ejecutando el archivo [database/schema.sql](C:\xampp8.2\htdocs\cursoia\database\schema.sql) en MySQL o phpMyAdmin.
2. Verifica que tu archivo [.env](C:\xampp8.2\htdocs\cursoia\.env) tenga estas credenciales:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=facebook
DB_USERNAME=root
DB_PASSWORD=
```

3. Abre en el navegador:

```text
http://localhost/cursoia/
```

## Estructura

- `index.php`: front controller
- `app/Controllers`: controladores MVC y endpoints API
- `app/Models`: acceso a datos con PDO
- `app/Views`: vista principal del muro
- `assets`: CSS y JavaScript
- `database/schema.sql`: base y tablas

## Endpoints

- `GET /api/posts`
- `POST /api/posts`
- `GET /api/messages`
- `POST /api/messages`
