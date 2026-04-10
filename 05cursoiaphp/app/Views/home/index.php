<?php

declare(strict_types=1);
?>
<main class="page-shell">
    <section class="hero">
        <div class="hero__text">
            <span class="eyebrow">PHP + MVC + Axios</span>
            <h1><?= htmlspecialchars($appName, ENT_QUOTES, 'UTF-8') ?></h1>
            <p>Un clon base estilo Facebook donde el muro se actualiza sin recargar la página. Puedes publicar posts y enviar mensajes al instante.</p>
        </div>
        <div class="hero__badge">
            <strong>Muro en vivo</strong>
            <span>MySQL / PHP puro / Axios</span>
        </div>
    </section>

    <section class="dashboard">
        <article class="panel panel--composer">
            <div class="panel__header">
                <h2>Crear post</h2>
                <span>Publica algo nuevo</span>
            </div>
            <form id="post-form" class="composer-form">
                <label>
                    <span>Autor</span>
                    <input type="text" name="author" placeholder="Tu nombre" maxlength="80" required>
                </label>
                <label>
                    <span>Contenido</span>
                    <textarea name="content" placeholder="¿Qué estás pensando?" maxlength="500" required></textarea>
                </label>
                <button type="submit">Publicar</button>
            </form>
            <p id="post-feedback" class="feedback"></p>
        </article>

        <article class="panel panel--feed">
            <div class="panel__header">
                <h2>Muro de posts</h2>
                <span>Actualización automática</span>
            </div>
            <div id="post-list" class="feed-list"></div>
        </article>

        <article class="panel panel--composer">
            <div class="panel__header">
                <h2>Enviar mensaje</h2>
                <span>Chat simple del muro</span>
            </div>
            <form id="message-form" class="composer-form">
                <label>
                    <span>Remitente</span>
                    <input type="text" name="sender" placeholder="Tu nombre" maxlength="80" required>
                </label>
                <label>
                    <span>Mensaje</span>
                    <textarea name="body" placeholder="Escribe un mensaje" maxlength="280" required></textarea>
                </label>
                <button type="submit">Enviar</button>
            </form>
            <p id="message-feedback" class="feedback"></p>
        </article>

        <article class="panel panel--feed">
            <div class="panel__header">
                <h2>Mensajes recientes</h2>
                <span>Sin refrescar la página</span>
            </div>
            <div id="message-list" class="feed-list"></div>
        </article>
    </section>
</main>
