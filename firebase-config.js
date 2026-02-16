// CONEXIÓN CON FIREBASE
// IMPORTANTE: Reemplaza estos valores con los de tu proyecto en firebase.google.com

const firebaseConfig = {
    apiKey: "AIzaSyAfnh2LbEXRA2UIo669qvJCWy9STEYAQFo",
    authDomain: "claseabc.firebaseapp.com",
    projectId: "claseabc",
    storageBucket: "claseabc.firebasestorage.app",
    messagingSenderId: "195587535797",
    appId: "1:195587535797:web:940d0612ce1150c9281ffc",
    measurementId: "G-TLMGXR563G"
};

// Inicializar Firebase (Compat Version)
window.firebaseConfig = firebaseConfig; // Make global for other scripts
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
window.auth = auth;
window.db = db;

console.log("Firebase inicializado (Producción)");
