import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCfYNp7v9YLS-4nl3HzdLZTRa0LmsBron4",
  authDomain: "business-tool-17a75.firebaseapp.com",
  projectId: "business-tool-17a75",
  storageBucket: "business-tool-17a75.firebasestorage.app",
  messagingSenderId: "450077701201",
  appId: "1:450077701201:web:efb9d94e40002a555b3470",
  measurementId: "G-TSJ4CFGKRP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
