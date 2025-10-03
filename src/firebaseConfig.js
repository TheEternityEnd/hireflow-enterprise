// src/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Tu configuración de Firebase que obtuviste de la consola
const firebaseConfig = {
  apiKey: "AIzaSyB8zd4EOEIKJWx4C55tqS6xHisoFKmIVP8",
  authDomain: "dianastuff-e8911.firebaseapp.com",
  databaseURL: "https://dianastuff-e8911-default-rtdb.firebaseio.com",
  projectId: "dianastuff-e8911",
  storageBucket: "dianastuff-e8911.firebasestorage.app",
  messagingSenderId: "446791438602",
  appId: "1:446791438602:web:bd522bef76f17c42696af3",
  measurementId: "G-FXL9K9X1P5"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
const db = getFirestore(app);

const dbEnterprise = getFirestore(app, "hireflow-enterprise");

export { db, dbEnterprise };