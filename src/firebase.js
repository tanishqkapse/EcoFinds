// src/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut 
} from "firebase/auth";
import { 
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc
} from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  // ❗️❗️❗️ THIS IS THE MOST IMPORTANT STEP ❗️❗️❗️
  // PASTE YOUR REAL KEYS FROM THE FIREBASE CONSOLE HERE
  apiKey: "AIzaSyClE1HZrMq6lSpv2xiDNs3ztwNA34vxgik", 
  authDomain: "ecofinds-70627.firebaseapp.com",
  projectId: "ecofinds-70627",
  storageBucket: "ecofinds-70627.firebasestorage.app",
  messagingSenderId: "384419915850",
  appId: "1:384419915850:web:8dd405dbfa4f6c64009eb3",
};

// Initialize Firebase & Export Services
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// AUTH & USER PROFILE FUNCTIONS

export async function registerUser(email, password, additionalData) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email,
    ...additionalData,
  });
  return userCredential;
}

export async function loginUser(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser() {
  return await signOut(auth);
}

export async function getUserProfile(uid) {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        throw new Error("User profile not found!");
    }
}

export async function updateUserProfile(uid, data) {
    const userDocRef = doc(db, "users", uid);
    await updateDoc(userDocRef, data);
}