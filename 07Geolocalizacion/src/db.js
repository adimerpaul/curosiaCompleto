const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "geo",
  waitForConnections: true,
  connectionLimit: 10
});

const routeSeed = [
  { name: "Punto de partida", lat: -17.96445, lng: -67.10615, sort_order: 1 },
  { name: "Av. 6 de Agosto", lat: -17.96355, lng: -67.10865, sort_order: 2 },
  { name: "Mercado Narciso Campero", lat: -17.96345, lng: -67.1118, sort_order: 3 },
  { name: "Plaza 10 de Febrero", lat: -17.9598, lng: -67.1117, sort_order: 4 },
  { name: "Washington", lat: -17.9566, lng: -67.11175, sort_order: 5 },
  { name: "Camacho", lat: -17.95395, lng: -67.1117, sort_order: 6 },
  { name: "Santuario del Socavon", lat: -17.9522, lng: -67.1097, sort_order: 7 }
];

const groupsSeed = [
  ["Gran Tradicional Autentica Diablada Oruro 1904", 1904, "Diablada"],
  ['Fraternidad Artistica y Cultural "La Diablada"', 1944, "Diablada"],
  ['Conjunto Tradicional Folklorico "Diablada Oruro"', 1944, "Diablada"],
  ['Diablada "Ferroviaria de Oruro"', 1956, "Diablada"],
  ['Diablada Artistica "Urus"', 1960, "Diablada"],
  ['Conjunto Tradicional Llamerada "Zona Norte"', 1921, "Llamerada"],
  ['Fraternidad Cultural Reyes Morenos "COMIBOL"', 1978, "Morenada"],
  ['Conjunto Folclorico Morenada "Zona Norte"', 1913, "Morenada"],
  ['Fraternidad Morenada "Central" Oruro', 1924, "Morenada"],
  ['Conjunto Morenada "Mejillones"', 1977, "Morenada"],
  ['Morenada Metalurgica "ENAF"', 1980, "Morenada"],
  ['Conjunto Universitario "SURI" U.T.O.', 1986, "Suri Sicuri"],
  ['Zamponeros "Kory Majthas"', 1968, "Zamponeros"],
  ['Centro Tradicional Folclorico Cultural "Negritos del Pagador"', 1956, "Negritos"],
  ['Caporales Infantil "Ignacio Leon"', 1977, "Caporales"],
  ['Fraternidad "Caporales Centralistas"', 1975, "Caporales"],
  ['Fraternidad Artistica de Zamponeros "Hijos del Pagador"', 1954, "Zamponeros"],
  ['Fraternidad "Hijos del Sol"', 1906, "Incas"],
  ['Conjunto "Khantus Sartanani"', 1985, "Khantus"],
  ['Centro Cultural Autoctono "Sartanani Wasuru Qananpi"', 1985, "Autoctono"],
  ['Tarqueada "Jatun Jallpa"', 1983, "Tarqueada"],
  ['Gran Tradicional Autentica "Diablada Oruro"', 1944, "Diablada"],
  ['Conjunto Artistico Tobas "Uru Uru"', 1976, "Tobas"],
  ['Gran Conjunto Tradicional "Tobas Zona Sud"', 1917, "Tobas"],
  ['Conjunto Folclorico y Cultural "Phujllay de Oruro"', 1982, "Phujllay"],
  ['Fraternidad Folclorica "Cullaguada Oruro"', 1968, "Cullaguada"],
  ['Centro Cultural "Rikjchary Llajta"', 1983, "Cultural"],
  ['Conjunto Folclorico "Incas Kollasuyo"', 1978, "Incas"],
  ['Grupo de Danza Estilizada Moderna "Suri Sicuri"', 1974, "Suri Sicuri"],
  ['Fraternidad "Hijos del Sol los Incas"', 1906, "Incas"],
  ['Conjunto Negritos "Unidos de la Saya"', 1957, "Saya"],
  ['Conjunto Folclorico "Llamerada Socavon"', 1968, "Llamerada"],
  ['Conjunto Folclorico "Ahuatiris"', 1971, "Ahuatiris"],
  ['Conjunto "Cullaguada Quirquincho"', 1972, "Cullaguada"],
  ['Conjunto Folclorico "Antawara"', 1974, "Antawara"],
  ['Conjunto Folclorico "Sambos Caporales"', 1976, "Caporales"],
  ['Caporales Reyes de la Tuntuna "ENAF"', null, "Caporales"],
  ['Reyes Morenos "Ferrari Ghezzi"', null, "Morenada"],
  ['Conjunto Caporales "San Simon"', 1978, "Caporales"],
  ['Conjunto Autoctono "Wititis"', 1980, "Autoctono"],
  ['Fraternidad "Kallawayas Bolivia"', 1980, "Kallawayas"],
  ['Conjunto Tinkus "Los Jairas de Oruro"', 1981, "Tinkus"],
  ['Conjunto Folclorico Tinkus "Los Tolkas"', 1981, "Tinkus"],
  ['Conjunto Folclorico "Doctorcitos Itos"', 1981, "Doctorcitos"],
  ['Conjunto Folclorico "Pujllay Oruro"', 1982, "Phujllay"],
  ['Conjunto Tinkus "Huajchas"', 1982, "Tinkus"],
  ['Conjunto "Potolos Chayanta Jhilancos"', 1983, "Potolos"],
  ['Fraternidad de Danza Estilizada Moderna "Inti Llajta"', 1986, "Estilizada"],
  ['Fraternidad Caporales "C.B.N."', 1990, "Caporales"],
  ['Fraternidad Caporales Modernos "San Jose"', null, "Caporales"]
];

function initialPosition(index) {
  const origin = routeSeed[0];
  const offset = index * 0.00018;
  return {
    lat: origin.lat - offset,
    lng: origin.lng + (index % 4) * 0.00014
  };
}

async function ensureDatabaseExists() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || ""
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || "geo"}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await connection.end();
}

async function ensureSchema() {
  await ensureDatabaseExists();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS carnival_groups (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      founded_year INT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT NULL,
      icon_key VARCHAR(100) NOT NULL,
      current_lat DECIMAL(10, 7) NOT NULL,
      current_lng DECIMAL(10, 7) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS route_points (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      lat DECIMAL(10, 7) NOT NULL,
      lng DECIMAL(10, 7) NOT NULL,
      sort_order INT NOT NULL
    )
  `);

  const [groupRows] = await pool.query("SELECT COUNT(*) AS total FROM carnival_groups");
  if (groupRows[0].total === 0) {
    for (const [index, group] of groupsSeed.entries()) {
      const coords = initialPosition(index);
      const [name, foundedYear, category] = group;
      const iconKey = normalizeIconKey(category);
      const description = buildDescription(name, foundedYear, category);

      await pool.query(
        `
          INSERT INTO carnival_groups
            (name, founded_year, category, description, icon_key, current_lat, current_lng)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        [name, foundedYear, category, description, iconKey, coords.lat, coords.lng]
      );
    }
  }

  const [routeRows] = await pool.query("SELECT COUNT(*) AS total FROM route_points");
  if (routeRows[0].total === 0) {
    for (const point of routeSeed) {
      await pool.query(
        "INSERT INTO route_points (name, lat, lng, sort_order) VALUES (?, ?, ?, ?)",
        [point.name, point.lat, point.lng, point.sort_order]
      );
    }
  }
}

function normalizeIconKey(category) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildDescription(name, foundedYear, category) {
  const yearText = foundedYear ? `Fundado en ${foundedYear}.` : "Anio de fundacion no registrado.";
  return `${name}. Categoria: ${category}. ${yearText}`;
}

async function getGroups() {
  const [rows] = await pool.query(`
    SELECT
      id,
      name,
      founded_year AS foundedYear,
      category,
      description,
      icon_key AS iconKey,
      current_lat AS lat,
      current_lng AS lng
    FROM carnival_groups
    ORDER BY name
  `);

  return rows.map(castGroupRow);
}

async function getGroupById(id) {
  const [rows] = await pool.query(
    `
      SELECT
        id,
        name,
        founded_year AS foundedYear,
        category,
        description,
        icon_key AS iconKey,
        current_lat AS lat,
        current_lng AS lng
      FROM carnival_groups
      WHERE id = ?
    `,
    [id]
  );

  return rows[0] ? castGroupRow(rows[0]) : null;
}

async function getRoutePoints() {
  const [rows] = await pool.query(
    "SELECT id, name, lat, lng, sort_order AS sortOrder FROM route_points ORDER BY sort_order"
  );

  return rows.map((row) => ({
    ...row,
    lat: Number(row.lat),
    lng: Number(row.lng)
  }));
}

async function updateGroupPosition(id, lat, lng) {
  await pool.query(
    "UPDATE carnival_groups SET current_lat = ?, current_lng = ? WHERE id = ?",
    [lat, lng, id]
  );
}

function castGroupRow(row) {
  return {
    ...row,
    lat: Number(row.lat),
    lng: Number(row.lng)
  };
}

module.exports = {
  ensureSchema,
  getGroups,
  getRoutePoints,
  updateGroupPosition,
  getGroupById
};
