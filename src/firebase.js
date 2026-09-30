import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyA-Iz1kK2wR91Ut4KPfRDz8zPmDHbDlp8E",
  authDomain: "habit-c3394.firebaseapp.com",
  projectId: "habit-c3394",
  storageBucket: "habit-c3394.firebasestorage.app",
  messagingSenderId: "983511646093",
  appId: "1:983511646093:web:4e322da0c2c8301b0c87c4",
  measurementId: "G-XKPYETG73P"
};

let db = null;
let auth = null;
let firebaseInitialized = false;

try {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    if (typeof window !== 'undefined' && firebase.analytics) {
      try { firebase.analytics(); } catch (e) {}
    }
  }
  db = firebase.firestore();
  auth = firebase.auth();
  firebaseInitialized = true;
} catch (err) {
  console.error("Firebase init error:", err);
}

export { firebase, db, auth, firebaseInitialized };
