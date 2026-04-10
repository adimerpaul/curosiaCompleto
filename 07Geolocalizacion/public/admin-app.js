const map = createMap("map");
addBaseMap(map);

const groupSelectEl = document.getElementById("group-select");
const selectedGroupEl = document.getElementById("selected-group");
const markers = new Map();
let groupsCache = [];
let selectedGroupId = null;

function renderSelectedCard(group) {
  if (!group) {
    selectedGroupEl.innerHTML = "<small>Selecciona un conjunto.</small>";
    return;
  }

  selectedGroupEl.innerHTML = `
    <strong>${group.name}</strong>
    <small>Categoria: ${group.category}</small>
    <small>Fundacion: ${group.foundedYear || "No registrada"}</small>
    <small>Lat: ${group.lat.toFixed(6)} | Lng: ${group.lng.toFixed(6)}</small>
  `;
}

function upsertMarker(group) {
  const existing = markers.get(group.id);
  const latLng = [group.lat, group.lng];

  if (existing) {
    existing.setLatLng(latLng);
    existing.setIcon(createGroupIcon(group.iconKey));
    existing.setPopupContent(createPopupContent(group));
    return;
  }

  const marker = L.marker(latLng, {
    icon: createGroupIcon(group.iconKey),
    draggable: true
  })
    .addTo(map)
    .bindPopup(createPopupContent(group))
    .on("click", () => {
      groupSelectEl.value = String(group.id);
      selectedGroupId = group.id;
      renderSelectedCard(getSelectedGroup());
    })
    .on("dragstart", () => {
      groupSelectEl.value = String(group.id);
      selectedGroupId = group.id;
      renderSelectedCard(getSelectedGroup());
    })
    .on("dragend", (event) => {
      const position = event.target.getLatLng();

      socket.emit("admin:update-group-position", {
        id: group.id,
        lat: position.lat,
        lng: position.lng
      });
    });

  markers.set(group.id, marker);
}

function fillGroupSelect(groups) {
  groupSelectEl.innerHTML = groups
    .map((group) => `<option value="${group.id}">${group.name}</option>`)
    .join("");

  if (!selectedGroupId && groups.length > 0) {
    selectedGroupId = groups[0].id;
    groupSelectEl.value = String(selectedGroupId);
  }
}

function getSelectedGroup() {
  return groupsCache.find((group) => group.id === selectedGroupId) || null;
}

function replaceGroup(group) {
  let found = false;
  groupsCache = groupsCache.map((item) => {
    if (item.id === group.id) {
      found = true;
      return group;
    }
    return item;
  });

  if (!found) {
    groupsCache.push(group);
  }

  upsertMarker(group);
  renderSelectedCard(getSelectedGroup());
}

groupSelectEl.addEventListener("change", (event) => {
  selectedGroupId = Number(event.target.value);
  renderSelectedCard(getSelectedGroup());
});

map.on("click", (event) => {
  if (!selectedGroupId) {
    return;
  }

  socket.emit("admin:update-group-position", {
    id: selectedGroupId,
    lat: event.latlng.lat,
    lng: event.latlng.lng
  });
});

socket.on("group:updated", (group) => {
  replaceGroup(group);
});

socket.on("server:error", (payload) => {
  alert(payload.message);
});

async function init() {
  try {
    const { groups, route } = await fetchBootstrap();
    groupsCache = groups;
    renderRoute(map, route);
    fillGroupSelect(groups);
    groups.forEach(upsertMarker);
    renderSelectedCard(getSelectedGroup());
  } catch (error) {
    selectedGroupEl.innerHTML = `<small>${error.message}</small>`;
  }
}

init();
