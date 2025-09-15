
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  "projectId": "ecolearn-pro",
  "appId": "1:231511393275:web:3c4c6e676ccdad231b015e",
  "storageBucket": "ecolearn-pro.appspot.com",
  "apiKey": "AIzaSyCHLhQBR0au92WogPgU995JmFbIYL3uRJw",
  "authDomain": "ecolearn-pro.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "231511393275"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
