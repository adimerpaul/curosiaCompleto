const socket = io();
const summaryGrid = document.getElementById('summary-grid');
const deskInput = document.getElementById('desk');
const cashierMessage = document.getElementById('cashier-message');

function renderSummary(summary) {
  summaryGrid.innerHTML = '';

  Object.entries(summary.labels).forEach(([type, label]) => {
    const count = summary.counts[type] || 0;
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `
      <span class="pill">${label}</span>
      <p class="count">${count}</p>
      <p class="muted">pendientes</p>
      <button data-call="${type}">Llamar siguiente</button>
    `;
    summaryGrid.appendChild(card);
  });

  document.querySelectorAll('[data-call]').forEach((button) => {
    button.addEventListener('click', () => callNext(button.dataset.call));
  });
}

async function loadSummary() {
  const response = await fetch('/api/summary');
  const data = await response.json();
  renderSummary(data);
}

async function callNext(type) {
  try {
    const response = await fetch('/api/call-next', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type,
        desk: deskInput.value,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'No se pudo llamar la ficha.');
    }

    cashierMessage.textContent = `Llamando ficha ${data.code} en ${data.desk}.`;
  } catch (error) {
    cashierMessage.textContent = error.message;
  }
}

socket.on('queue:update', renderSummary);

loadSummary();
