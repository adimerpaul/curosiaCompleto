const baseUrl = (window.APP_CONFIG?.baseUrl || '').replace(/\/$/, '');

const postForm = document.getElementById('post-form');
const messageForm = document.getElementById('message-form');
const postList = document.getElementById('post-list');
const messageList = document.getElementById('message-list');
const postFeedback = document.getElementById('post-feedback');
const messageFeedback = document.getElementById('message-feedback');

const api = axios.create({
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
    },
});

const routes = {
    posts: `${baseUrl}/api/posts`,
    messages: `${baseUrl}/api/messages`,
};

function setFeedback(node, message, type = '') {
    node.textContent = message;
    node.className = `feedback ${type ? `is-${type}` : ''}`.trim();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function formatDate(value) {
    const date = new Date(value.replace(' ', 'T'));
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('es-BO');
}

function renderCards(node, items, titleKey, bodyKey, emptyText) {
    if (!items.length) {
        node.innerHTML = `<div class="empty-state">${escapeHtml(emptyText)}</div>`;
        return;
    }

    node.innerHTML = items.map((item) => `
        <article class="card">
            <header>
                <h3>${escapeHtml(item[titleKey])}</h3>
                <time>${escapeHtml(formatDate(item.created_at))}</time>
            </header>
            <p>${escapeHtml(item[bodyKey])}</p>
        </article>
    `).join('');
}

async function loadPosts() {
    const response = await api.get(routes.posts);
    renderCards(postList, response.data.data || [], 'author', 'content', 'Todavía no hay posts. Publica el primero.');
}

async function loadMessages() {
    const response = await api.get(routes.messages);
    renderCards(messageList, response.data.data || [], 'sender', 'body', 'Todavía no hay mensajes. Envía el primero.');
}

async function refreshWall() {
    try {
        await Promise.all([loadPosts(), loadMessages()]);
    } catch (error) {
        const message = error.response?.data?.message || 'No se pudo cargar el muro.';
        setFeedback(postFeedback, message, 'error');
        setFeedback(messageFeedback, message, 'error');
    }
}

postForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    setFeedback(postFeedback, 'Publicando...');

    try {
        const formData = new FormData(postForm);
        await api.post(routes.posts, formData);
        postForm.reset();
        setFeedback(postFeedback, 'Post publicado correctamente.', 'success');
        await loadPosts();
    } catch (error) {
        const message = error.response?.data?.message || 'No se pudo guardar el post.';
        setFeedback(postFeedback, message, 'error');
    }
});

messageForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    setFeedback(messageFeedback, 'Enviando...');

    try {
        const formData = new FormData(messageForm);
        await api.post(routes.messages, formData);
        messageForm.reset();
        setFeedback(messageFeedback, 'Mensaje enviado correctamente.', 'success');
        await loadMessages();
    } catch (error) {
        const message = error.response?.data?.message || 'No se pudo guardar el mensaje.';
        setFeedback(messageFeedback, message, 'error');
    }
});

refreshWall();
window.setInterval(refreshWall, 5000);
