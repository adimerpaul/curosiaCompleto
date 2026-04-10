const socket = io();
const currentTicket = document.getElementById('current-ticket');
const currentDesk = document.getElementById('current-desk');
const currentType = document.getElementById('current-type');
const recentList = document.getElementById('recent-list');

function renderCurrent(ticket, labels = {}) {
  if (!ticket) {
    currentTicket.textContent = 'Esperando';
    currentTicket.classList.add('muted');
    currentDesk.textContent = '';
    currentType.textContent = 'Aun no hay llamadas.';
    return;
  }

  currentTicket.textContent = ticket.code;
  currentTicket.classList.remove('muted');
  currentDesk.textContent = ticket.desk ? `Dirigirse a ${ticket.desk}` : '';
  currentType.textContent = labels[ticket.type] || ticket.label || '';
}

function renderRecent(recent, labels = {}) {
  recentList.innerHTML = '';

  if (!recent.length) {
    recentList.innerHTML = '<li>No hay llamadas registradas.</li>';
    return;
  }

  recent.forEach((ticket) => {
    const item = document.createElement('li');
    item.textContent = `${ticket.code} - ${labels[ticket.type] || ticket.type} - ${ticket.desk || 'Sin caja'}`;
    recentList.appendChild(item);
  });
}

socket.on('queue:update', (summary) => {
  renderCurrent(summary.currentTicket, summary.labels);
  renderRecent(summary.recentCalled, summary.labels);
});

socket.on('ticket:called', (ticket) => {
  renderCurrent(ticket);
});
