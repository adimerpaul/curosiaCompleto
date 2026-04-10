require('dotenv').config();

const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { getPool, initDatabase } = require('./db');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = Number(process.env.PORT || 3000);
const pool = getPool();

const TICKET_TYPES = {
  general: { prefix: 'G', label: 'General' },
  tercera_edad: { prefix: 'T', label: 'Tercera edad' },
  embarazada: { prefix: 'E', label: 'Embarazada' },
  emergencia: { prefix: 'M', label: 'Emergencia' },
};

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/cajero', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cajero.html'));
});

app.get('/visor', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'visor.html'));
});

app.get('/api/config', (_req, res) => {
  res.json({ ticketTypes: TICKET_TYPES });
});

app.get('/api/summary', async (_req, res) => {
  try {
    const summary = await buildSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo obtener el resumen.' });
  }
});

app.post('/api/tickets', async (req, res) => {
  const { type } = req.body;

  if (!TICKET_TYPES[type]) {
    return res.status(400).json({ error: 'Tipo de ficha no valido.' });
  }

  try {
    const tempCode = `TMP-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const [result] = await pool.query(
      'INSERT INTO tickets (code, type) VALUES (?, ?)',
      [tempCode, type]
    );
    const code = createTicketCode(type, result.insertId);
    await pool.query('UPDATE tickets SET code = ? WHERE id = ?', [code, result.insertId]);

    const ticket = {
      id: result.insertId,
      code,
      type,
      label: TICKET_TYPES[type].label,
      status: 'pending',
    };

    await broadcastSummary();
    return res.status(201).json(ticket);
  } catch (error) {
    return res.status(500).json({ error: 'No se pudo crear la ficha.' });
  }
});

app.post('/api/call-next', async (req, res) => {
  const { type, desk } = req.body;

  if (!TICKET_TYPES[type]) {
    return res.status(400).json({ error: 'Tipo de ficha no valido.' });
  }

  if (!desk || !String(desk).trim()) {
    return res.status(400).json({ error: 'Debe indicar el numero o nombre del cajero.' });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.query(
      `SELECT id, code, type, created_at
       FROM tickets
       WHERE status = 'pending' AND type = ?
       ORDER BY id ASC
       LIMIT 1
       FOR UPDATE`,
      [type]
    );

    if (rows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: 'No hay fichas pendientes para este tipo.' });
    }

    const ticket = rows[0];

    await connection.query(
      `UPDATE tickets
       SET status = 'called', desk = ?, called_at = NOW()
       WHERE id = ?`,
      [String(desk).trim(), ticket.id]
    );

    await connection.commit();

    const calledTicket = {
      ...ticket,
      desk: String(desk).trim(),
      status: 'called',
      label: TICKET_TYPES[ticket.type].label,
    };

    io.emit('ticket:called', calledTicket);
    await broadcastSummary();

    return res.json(calledTicket);
  } catch (error) {
    await connection.rollback();
    return res.status(500).json({ error: 'No se pudo llamar la siguiente ficha.' });
  } finally {
    connection.release();
  }
});

io.on('connection', async (socket) => {
  const summary = await buildSummary();
  socket.emit('queue:update', summary);
});

function createTicketCode(type, id) {
  const prefix = TICKET_TYPES[type].prefix;
  return `${prefix}${String(id).padStart(3, '0')}`;
}

async function buildSummary() {
  const [pendingRows] = await pool.query(
    `SELECT type, COUNT(*) AS total
     FROM tickets
     WHERE status = 'pending'
     GROUP BY type`
  );

  const counts = Object.keys(TICKET_TYPES).reduce((acc, type) => {
    acc[type] = 0;
    return acc;
  }, {});

  pendingRows.forEach((row) => {
    counts[row.type] = Number(row.total);
  });

  const [currentRows] = await pool.query(
    `SELECT code, type, desk, called_at
     FROM tickets
     WHERE status = 'called'
     ORDER BY called_at DESC, id DESC
     LIMIT 1`
  );

  const [recentRows] = await pool.query(
    `SELECT code, type, desk, called_at
     FROM tickets
     WHERE status = 'called'
     ORDER BY called_at DESC, id DESC
     LIMIT 8`
  );

  return {
    counts,
    labels: Object.fromEntries(
      Object.entries(TICKET_TYPES).map(([key, value]) => [key, value.label])
    ),
    currentTicket: currentRows[0] || null,
    recentCalled: recentRows,
  };
}

async function broadcastSummary() {
  const summary = await buildSummary();
  io.emit('queue:update', summary);
}

async function start() {
  try {
    await initDatabase();
    server.listen(PORT, () => {
      console.log(`Servidor listo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

start();
