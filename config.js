/* Manahil Quran Halaqa — website settings. Fill these in once (see README.md). */
window.MANAHIL_CONFIG = {
  /* From Firebase console → Project settings → Your apps → Web app → "firebaseConfig" */
  firebase: {
    apiKey: "PASTE-API-KEY",
    authDomain: "PASTE-PROJECT-ID.firebaseapp.com",
    projectId: "PASTE-PROJECT-ID",
    storageBucket: "PASTE-PROJECT-ID.appspot.com",
    messagingSenderId: "PASTE",
    appId: "PASTE"
  },
  /* The administrator account(s): full access to every halaqa and to "Teachers & access".
     Use the same email(s) in firestore.rules. */
  owners: ["YOUR-ADMIN-EMAIL@gmail.com"]
};
