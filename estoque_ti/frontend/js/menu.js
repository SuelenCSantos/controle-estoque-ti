// ========== FUNÇÕES DO MENU INTERATIVO ==========

function fugirDoMouse(botao) {
    botao.classList.remove('fugir');
    void botao.offsetWidth;
    
    // VALORES REDUZIDOS - fuga bem mais suave
    const fugaX = (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 7);
    const fugaY = (Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 5);
    
    botao.style.setProperty('--fuga-x', fugaX + 'px');
    botao.style.setProperty('--fuga-y', fugaY + 'px');
    
    botao.classList.add('fugir');
    
    setTimeout(() => {
        botao.classList.remove('fugir');
    }, 200);
}