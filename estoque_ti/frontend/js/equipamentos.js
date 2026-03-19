// ========== FUNÇÕES DO ESTOQUE (TELA PRINCIPAL) ==========

function carregarEquipamentos() {
    db.collection("equipamentos").onSnapshot((snapshot) => {
        const tbody = document.getElementById('tabelaEquipamentos');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        snapshot.forEach(doc => {
            const equip = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${equip.tipo}</td>
                <td>${equip.marca}</td>
                <td>${equip.modelo || '-'}</td>
                <td>${equip.patrimonio}</td>
                <td>${equip.hostname || '-'}</td>
                <td>${equip.usuario || '-'}</td>
                <td>${equip.status}</td>
                <td>
                    <button class="btn-excluir" onclick="excluirEquipamento('${doc.id}')">Excluir</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    });
}

function adicionarEquipamento() {
    const equipamento = {
        tipo: document.getElementById('tipo').value,
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        patrimonio: document.getElementById('patrimonio').value,
        hostname: document.getElementById('hostname').value,
        usuario: document.getElementById('usuario').value,
        status: document.getElementById('status').value,
        timestamp: new Date()
    };

    if (!equipamento.tipo || !equipamento.marca || !equipamento.patrimonio) {
        notificarAviso('Preencha Tipo, Marca e Patrimônio!');
        return;
    }

    db.collection("equipamentos").add(equipamento)
        .then(() => {
            limparFormulario();
            notificarSucesso('Equipamento cadastrado com sucesso!', true);
        })
        .catch(error => notificarErro('Erro: ' + error.message));
}

function excluirEquipamento(id) {
    if (confirm('Tem certeza que deseja excluir este equipamento?')) {
        db.collection("equipamentos").doc(id).delete()
            .then(() => {
                notificarSucesso('Equipamento excluído com sucesso!', true);
            })
            .catch(error => notificarErro('Erro ao excluir: ' + error.message));
    }
}

// ========== FUNÇÕES DA TELA CHEIA DE ESTOQUE ==========

function carregarEquipamentosTelaCheia() {
    const tbody = document.querySelector('#telaCheiaEstoque #tabelaEquipamentos');
    if (!tbody) return;
    
    db.collection("equipamentos").onSnapshot((snapshot) => {
        tbody.innerHTML = '';
        
        snapshot.forEach(doc => {
            const equip = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${equip.tipo}</td>
                <td>${equip.marca}</td>
                <td>${equip.modelo || '-'}</td>
                <td>${equip.patrimonio}</td>
                <td>${equip.hostname || '-'}</td>
                <td>${equip.usuario || '-'}</td>
                <td>${equip.status}</td>
                <td>
                    <button class="btn-excluir" onclick="excluirEquipamentoTelaCheia('${doc.id}')">Excluir</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    });
}

function excluirEquipamentoTelaCheia(id) {
    if (confirm('Tem certeza que deseja excluir este equipamento?')) {
        db.collection("equipamentos").doc(id).delete()
            .then(() => {
                notificarSucesso('Equipamento excluído com sucesso!', true);
            })
            .catch(error => notificarErro('Erro ao excluir: ' + error.message));
    }
}

function buscarEquipamentoTelaCheia() {
    const termo = document.querySelector('#telaCheiaEstoque #buscar').value.toLowerCase();
    const linhas = document.querySelectorAll('#telaCheiaEstoque #tabelaEquipamentos tr');
    
    linhas.forEach(linha => {
        const texto = linha.textContent.toLowerCase();
        linha.style.display = texto.includes(termo) ? '' : 'none';
    });
}