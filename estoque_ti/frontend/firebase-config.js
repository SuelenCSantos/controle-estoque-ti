// Configuração do Firebase para o frontend
const firebaseConfig = {
    apiKey: "AIzaSyAFtXnOo9xVvKQUA4qZ1Zgekgg8DTd7hRg",
    authDomain: "estoqueti-ebac9.firebaseapp.com",
    projectId: "estoqueti-ebac9",
    storageBucket: "estoqueti-ebac9.firebasestorage.app",
    messagingSenderId: "541116869270",
    appId: "1:541116869270:web:6a1dd7748fc8e4c673b0b7",
    measurementId: "G-90QWD45PMM"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
console.log("Firebase inicializado com sucesso!");