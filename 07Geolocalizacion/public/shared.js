const socket = io();

const iconCatalog = {
  diablada: { emoji: "😈", className: "marker-diablada" },
  morenada: { emoji: "👑", className: "marker-morenada" },
  llamerada: { emoji: "🦙", className: "marker-llamerada" },
  caporales: { emoji: "🎩", className: "marker-caporales" },
  tobas: { emoji: "🪶", className: "marker-tobas" },
  tinkus: { emoji: "🥁", className: "marker-tinkus" },
  incas: { emoji: "☀️", className: "marker-incas" },
  "suri-sicuri": { emoji: "🎶", className: "marker-estilizada" },
  zamponeros: { emoji: "🎼", className: "marker-zamponeros" },
  saya: { emoji: "🕺", className: "marker-saya" },
  cullaguada: { emoji: "🎭", className: "marker-cullaguada" },
  autoctono: { emoji: "⛰️", className: "marker-autoctono" },
  default: { emoji: "📍", className: "marker-default" }
};

function createMap(targetId) {
  return L.map(targetId).setView([-17.9588, -67.1097], 15);
}

function addBaseMap(map) {
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);
}

function createGroupIcon(iconKey) {
  const entry = iconCatalog[iconKey] || iconCatalog.default;
  return L.divIcon({
    html: `<div class="custom-marker ${entry.className}">${entry.emoji}</div>`,
    className: "",
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -14]
  });
}

function createPopupContent(group) {
  return `
    <strong>${group.name}</strong><br/>
    Categoria: ${group.category}<br/>
    Fundacion: ${group.foundedYear || "No registrada"}<br/>
    <small>${group.description || ""}</small>
  `;
}

function renderRoute(map, route) {
  const latLngs = route.map((point) => [point.lat, point.lng]);
  L.polyline(latLngs, {
    color: "#d32f2f",
    weight: 6,
    opacity: 0.9
  }).addTo(map);

  route.forEach((point) => {
    L.circleMarker([point.lat, point.lng], {
      radius: 6,
      color: "#114b8c",
      fillColor: "#114b8c",
      fillOpacity: 0.9
    })
      .addTo(map)
      .bindTooltip(point.name, {
        permanent: false
      });
  });
}

async function fetchBootstrap() {
  const response = await fetch("/api/bootstrap");
  if (!response.ok) {
    throw new Error("No se pudo cargar la informacion inicial.");
  }

  return response.json();
}
