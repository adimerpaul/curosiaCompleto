require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const {
  ensureSchema,
  getGroups,
  getRoutePoints,
  updateGroupPosition,
  getGroupById
} = require("./src/db");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/bootstrap", async (_req, res) => {
  try {
    const [groups, route] = await Promise.all([getGroups(), getRoutePoints()]);
    res.json({ groups, route });
  } catch (error) {
    res.status(500).json({ error: "No se pudo cargar la informacion inicial." });
  }
});

app.post("/api/groups/:id/position", async (req, res) => {
  const id = Number(req.params.id);
  const { lat, lng } = req.body;

  if (!id || typeof lat !== "number" || typeof lng !== "number") {
    return res.status(400).json({ error: "Parametros invalidos." });
  }

  try {
    await updateGroupPosition(id, lat, lng);
    const group = await getGroupById(id);

    if (!group) {
      return res.status(404).json({ error: "Conjunto no encontrado." });
    }

    io.emit("group:updated", group);
    return res.json({ ok: true, group });
  } catch (error) {
    return res.status(500).json({ error: "No se pudo actualizar la posicion." });
  }
});

io.on("connection", (socket) => {
  socket.on("admin:update-group-position", async (payload) => {
    const id = Number(payload?.id);
    const lat = Number(payload?.lat);
    const lng = Number(payload?.lng);

    if (!id || Number.isNaN(lat) || Number.isNaN(lng)) {
      socket.emit("server:error", { message: "Datos invalidos." });
      return;
    }

    try {
      await updateGroupPosition(id, lat, lng);
      const group = await getGroupById(id);
      io.emit("group:updated", group);
    } catch (error) {
      socket.emit("server:error", { message: "No se pudo actualizar la posicion." });
    }
  });
});

async function start() {
  try {
    await ensureSchema();
    const port = Number(process.env.PORT || 3000);

    server.listen(port, () => {
      console.log(`Servidor listo en http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicacion:", error.message);
    process.exit(1);
  }
}

start();
