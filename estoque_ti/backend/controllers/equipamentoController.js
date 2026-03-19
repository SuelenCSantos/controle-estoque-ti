const { db } = require('../config/firebase-admin');

// Listar todos os equipamentos
const listarEquipamentos = async (req, res) => {
    try {
        const snapshot = await db.collection('equipamentos').get();
        const equipamentos = [];
        snapshot.forEach(doc => {
            equipamentos.push({
                id: doc.id,
                ...doc.data()
            });
        });
        res.json(equipamentos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Adicionar equipamento
const adicionarEquipamento = async (req, res) => {
    try {
        const { tipo, marca, modelo, patrimonio, hostname, usuario, status } = req.body;
        
        const novoEquipamento = {
            tipo,
            marca,
            modelo,
            patrimonio,
            hostname,
            usuario,
            status,
            timestamp: new Date()
        };
        
        const docRef = await db.collection('equipamentos').add(novoEquipamento);
        res.status(201).json({ 
            id: docRef.id, 
            message: 'Equipamento adicionado com sucesso' 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Excluir equipamento
const excluirEquipamento = async (req, res) => {
    try {
        const { id } = req.params;
        await db.collection('equipamentos').doc(id).delete();
        res.json({ message: 'Equipamento excluído com sucesso' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    listarEquipamentos,
    adicionarEquipamento,
    excluirEquipamento
};