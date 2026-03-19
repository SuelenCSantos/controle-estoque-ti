// ========== INICIALIZAÇÃO PRINCIPAL ==========

window.onload = function() {
    console.log('Iniciando carregamento dos componentes...');
    
    // Carregar componentes visíveis
    carregarComponente('components/menu.html', 'menu-container');
    carregarComponente('components/estacoes.html', 'estacoes-container');
    
    // Carregar equipamentos na página inicial
    if (document.getElementById('tabelaEquipamentos')) {
        carregarEquipamentos();
    }
    
    // Pré-carregar componentes para telas cheias
    Promise.all([
        fetch('components/cadastro.html').then(r => r.text()),
        fetch('components/estoque.html').then(r => r.text())
    ]).then(([cadastroData, estoqueData]) => {
        document.getElementById('cadastro-container-full').innerHTML = cadastroData;
        document.getElementById('estoque-container-full').innerHTML = estoqueData;
        console.log('Componentes pré-carregados com sucesso!');
    }).catch(error => console.error('Erro ao pré-carregar componentes:', error));
};