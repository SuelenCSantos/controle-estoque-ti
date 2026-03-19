// ========== FUNÇÕES PARA CARREGAR COMPONENTES ==========

function carregarComponente(url, elementoId, callback) {
    fetch(url)
        .then(response => response.text())
        .then(data => {
            document.getElementById(elementoId).innerHTML = data;
            if (callback) callback();
        })
        .catch(error => console.error('Erro ao carregar ' + url, error));
}