// =====================================================================
//  KONFIGURASI FIREBASE — gantikan nilai di bawah dengan konfigurasi
//  projek anda: Firebase Console → Project settings → General →
//  "Your apps" → Web app (</>) → SDK setup and configuration → Config
//
//  Nota: nilai ini BUKAN rahsia (ia memang dihantar ke pelayar).
//  Keselamatan data dijamin oleh Firestore Security Rules (firestore.rules)
//  dan sekatan domain API key (lihat README.md).
// =====================================================================
window.FIREBASE_CONFIG = {
  apiKey: "GANTI_DENGAN_API_KEY",
  authDomain: "nama-projek.firebaseapp.com",
  projectId: "nama-projek",
  storageBucket: "nama-projek.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
