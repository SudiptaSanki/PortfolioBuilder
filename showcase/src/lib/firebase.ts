import type { FirebaseApp } from "firebase/app";
import type { Auth, GoogleAuthProvider } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "portfolio4builders",
  appId: "1:647502686537:web:5d3ab0f49fd0d8ad949298",
  storageBucket: "portfolio4builders.firebasestorage.app",
  apiKey: "AIzaSyA3ObFMtD3V-2t3vN4Ga9QQD34sPZTXHGY",
  authDomain: "portfolio4builders.firebaseapp.com",
  messagingSenderId: "647502686537",
  measurementId: "G-TZV1PP9XZJ"
};

let appPromise: Promise<FirebaseApp> | null = null;
let authPromise: Promise<{ auth: Auth; googleProvider: GoogleAuthProvider }> | null = null;
let dbPromise: Promise<Firestore> | null = null;

export async function getFirebaseApp(): Promise<FirebaseApp> {
  if (!appPromise) {
    appPromise = import("firebase/app").then(({ initializeApp, getApps }) =>
      getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
    );
  }
  return appPromise;
}

export async function getFirebaseAuth(): Promise<{ auth: Auth; googleProvider: GoogleAuthProvider }> {
  if (!authPromise) {
    authPromise = Promise.all([getFirebaseApp(), import("firebase/auth")]).then(
      ([app, { getAuth, GoogleAuthProvider }]) => ({
        auth: getAuth(app),
        googleProvider: new GoogleAuthProvider(),
      })
    );
  }
  return authPromise;
}

export async function getFirebaseDb(): Promise<Firestore> {
  if (!dbPromise) {
    dbPromise = Promise.all([getFirebaseApp(), import("firebase/firestore")]).then(
      ([app, { getFirestore }]) => getFirestore(app)
    );
  }
  return dbPromise;
}
