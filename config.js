// ===== CONFIGURATION DE TA BOUTIQUE =====
window.SHOP = {
  name: "Kayshop",
  theme: "violet",              // "violet", "orange" ou "noir"
  whatsapp: "221772521460",   // numéro WhatsApp qui reçoit les commandes (sans +)
  currency: "FCFA"
};

// Configuration Firebase du projet terangashop-f1916
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBBydDWTPd5b1Fli7BQ1rze-G5XZJoGZ9w",
  authDomain: "terangashop-f1916.firebaseapp.com",
  projectId: "terangashop-f1916",
  storageBucket: "terangashop-f1916.firebasestorage.app",
  messagingSenderId: "108719979623",
  appId: "1:108719979623:web:fc2966b3731d7263e1e8c2"
};

// Applique le thème choisi
document.documentElement.setAttribute("data-theme", window.SHOP.theme || "violet");
