// ========== FUNÇÕES DE TELA CHEIA ==========

function abrirCadastroTelaCheia() {
    fetch('components/cadastro.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('cadastro-container-full').innerHTML = data;
            document.getElementById('telaCheiaCadastro').classList.add('active');
            document.getElementById('overlay').classList.add('active');
            document.body.style.overflow = 'hidden';
            limparFormulario();
        })
        .catch(error => console.error('Erro ao carregar cadastro:', error));
}

function abrirEstoqueTelaCheia() {
    fetch('components/estoque.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('estoque-container-full').innerHTML = data;
            document.getElementById('telaCheiaEstoque').classList.add('active');
            document.getElementById('overlay').classList.add('active');
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                carregarEquipamentosTelaCheia();
            }, 100);
        })
        .catch(error => console.error('Erro ao carregar estoque:', error));
}

function fecharTelaCheia() {
    document.getElementById('telaCheiaCadastro').classList.remove('active');
    document.getElementById('telaCheiaEstoque').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.body.style.overflow = '';
}