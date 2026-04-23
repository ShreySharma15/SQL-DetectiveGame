// js/firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6yvH9iZtAUr79HRICuDpV_i35x3E5kMw",
  authDomain: "the-golden-sun-case.firebaseapp.com",
  projectId: "the-golden-sun-case",
  storageBucket: "the-golden-sun-case.firebasestorage.app",
  messagingSenderId: "250895943312",
  appId: "1:250895943312:web:db4e959cd4ce4f1822ba15"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);