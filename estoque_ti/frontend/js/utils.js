// ========== FUNÇÕES UTILITÁRIAS ==========

// Limpar formulário
function limparFormulario() {
    ['tipo', 'marca', 'modelo', 'patrimonio', 'hostname', 'usuario'].forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) elemento.value = '';
    });
    const status = document.getElementById('status');
    if (status) status.value = 'Em Uso';
}

// Voltar ao início da página
function voltarAoInicio() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    if (typeof fecharTelaCheia === 'function') {
        fecharTelaCheia();
    }
}

// Mostrar botão de voltar ao topo
window.onscroll = function() {
    const btnTopo = document.getElementById('btnTopo');
    if (btnTopo) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            btnTopo.classList.add('show');
        } else {
            btnTopo.classList.remove('show');
        }
    }
};