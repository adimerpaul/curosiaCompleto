# Carnaval de Oruro - Geolocalizacion

Proyecto minimo con:

- `Node.js`
- `Express`
- `Socket.IO`
- `MySQL`
- `Leaflet`

Incluye dos vistas:

- `/` vista publica
- `/admin.html` vista administrador

## Configuracion

1. Copiar `.env.example` a `.env`
2. Ajustar credenciales de MySQL
3. Instalar dependencias:

```bash
npm install
```

4. Iniciar:

```bash
npm start
```

## Base de datos

El servidor crea las tablas necesarias y carga los conjuntos automaticamente si la tabla esta vacia.

## Funcionamiento

- La vista publica muestra la ruta y los conjuntos en tiempo real.
- La vista administrador permite elegir un conjunto y moverlo haciendo clic sobre el mapa.
- Al seleccionar un marcador se muestran los datos del conjunto.
