// ========== SISTEMA DE NOTIFICAÇÕES ==========

function mostrarNotificacao(tipo, titulo, mensagem, tempoAutomatico = false) {
    const container = document.getElementById('notificationContainer');
    if (!container) return;
    
    const notificacao = document.createElement('div');
    notificacao.className = `notification ${tipo}`;
    
    let icone = '';
    switch(tipo) {
        case 'success': icone = '✅'; break;
        case 'error': icone = '❌'; break;
        case 'warning': icone = '⚠️'; break;
        case 'info': icone = 'ℹ️'; break;
    }
    
    if (tempoAutomatico) {
        notificacao.innerHTML = `
            <div class="notification-icon">${icone}</div>
            <div class="notification-content">
                <div class="notification-title">${titulo}</div>
                <div class="notification-message">${mensagem}</div>
            </div>
            <button class="notification-close" onclick="fecharNotificacao(this)">×</button>
            <div class="notification-progress">
                <div class="notification-progress-bar"></div>
            </div>
        `;
        
        setTimeout(() => {
            if (notificacao.parentNode) {
                fecharNotificacao(notificacao.querySelector('.notification-close'));
            }
        }, 5000);
    } else {
        notificacao.innerHTML = `
            <div class="notification-icon">${icone}</div>
            <div class="notification-content">
                <div class="notification-title">${titulo}</div>
                <div class="notification-message">${mensagem}</div>
                <button class="notification-ok" onclick="fecharNotificacao(this)">OK</button>
            </div>
            <button class="notification-close" onclick="fecharNotificacao(this)">×</button>
        `;
    }
    
    container.appendChild(notificacao);
}

function fecharNotificacao(elemento) {
    const notificacao = elemento.closest('.notification');
    if (notificacao) {
        notificacao.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            notificacao.remove();
        }, 300);
    }
}

// Funções de atalho
function notificarSucesso(mensagem, automatico = false) {
    mostrarNotificacao('success', 'Sucesso!', mensagem, automatico);
}

function notificarErro(mensagem, automatico = false) {
    mostrarNotificacao('error', 'Erro!', mensagem, automatico);
}

function notificarAviso(mensagem, automatico = false) {
    mostrarNotificacao('warning', 'Aviso!', mensagem, automatico);
}

function notificarInfo(mensagem, automatico = false) {
    mostrarNotificacao('info', 'Informação', mensagem, automatico);
}