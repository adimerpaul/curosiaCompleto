const map = createMap("map");
addBaseMap(map);

const groupListEl = document.getElementById("group-list");
const markers = new Map();
let groupsCache = [];

function upsertMarker(group) {
  const position = [group.lat, group.lng];
  const existing = markers.get(group.id);

  if (existing) {
    existing.setLatLng(position);
    existing.setIcon(createGroupIcon(group.iconKey));
    existing.setPopupContent(createPopupContent(group));
    return;
  }

  const marker = L.marker(position, {
    icon: createGroupIcon(group.iconKey)
  })
    .addTo(map)
    .bindPopup(createPopupContent(group));

  markers.set(group.id, marker);
}

function renderGroupList(groups) {
  groupListEl.innerHTML = groups
    .map(
      (group) => `
        <article class="group-item">
          <strong>${group.name}</strong>
          <small>${group.category} | Fundacion: ${group.foundedYear || "N/D"}</small>
        </article>
      `
    )
    .join("");
}

function updateGroupState(group) {
  groupsCache = groupsCache.map((item) => (item.id === group.id ? group : item));
  upsertMarker(group);
  renderGroupList(groupsCache);
}

async function init() {
  try {
    const { groups, route } = await fetchBootstrap();
    groupsCache = groups;
    renderRoute(map, route);
    groups.forEach(upsertMarker);
    renderGroupList(groups);
  } catch (error) {
    groupListEl.innerHTML = `<article class="group-item"><strong>Error</strong><small>${error.message}</small></article>`;
  }
}

socket.on("group:updated", (group) => {
  updateGroupState(group);
});

init();
