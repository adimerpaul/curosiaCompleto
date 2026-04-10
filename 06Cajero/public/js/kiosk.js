const socket = io();
const ticketMessage = document.getElementById('ticket-message');
const lastTicket = document.getElementById('last-ticket');
const lastTicketType = document.getElementById('last-ticket-type');

document.querySelectorAll('[data-type]').forEach((button) => {
  button.addEventListener('click', async () => {
    const type = button.dataset.type;

    try {
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'No se pudo generar la ficha.');
      }

      lastTicket.textContent = data.code;
      lastTicket.classList.remove('muted');
      lastTicketType.textContent = data.label;
      ticketMessage.textContent = `Ficha ${data.code} creada correctamente.`;
    } catch (error) {
      ticketMessage.textContent = error.message;
    }
  });
});

socket.on('queue:update', () => {
  // Esta vista no necesita refrescar mas datos por ahora.
});
