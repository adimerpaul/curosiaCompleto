# Cajero de Fichas

Proyecto basico en Node.js con `Express`, `Socket.IO` y `MySQL`.

## Vistas

- `/` sacar ficha
- `/cajero` panel del cajero
- `/visor` visor en tiempo real

## Requisitos

- Node.js
- MySQL

## Configuracion

1. Copie `.env.example` a `.env`
2. Cree la base con el script `db/schema.sql`
3. Instale dependencias con `npm install`
4. Inicie con `npm start`

## Variables de entorno

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=cajero_fichas
```
