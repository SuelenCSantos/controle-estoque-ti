const admin = require('firebase-admin');
require('dotenv').config();

// Inicializar Firebase Admin com suas credenciais de serviço
const serviceAccount = {
    type: "service_account",
    project_id: "estoqueti-ebac9",
    // Adicione aqui suas credenciais do arquivo JSON baixado do Firebase
};

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { admin, db };