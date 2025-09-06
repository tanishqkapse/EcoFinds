// src/firebase.js  <- Let's rename it for clarity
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

// Your Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY", // Keep these in a .env file for security in real apps!
  authDomain: "ecofinds-70627.firebaseapp.com",
  projectId: "ecofinds-70627",
  storageBucket: "ecofinds-70627.firebasestorage.app",
  messagingSenderId: "384419915850",
  appId: "1:384419915850:web:8dd405dbfa4f6c64009eb3",
};

// ✅ STEP 1: INITIALIZE FIREBASE & EXPORT SERVICES
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


// ✅ STEP 2: DEFINE YOUR AUTH & USER PROFILE FUNCTIONS

/**
 * Registers a new user with email and password,
 * and creates a user profile document in Firestore.
 */
export async function registerUser(email, password, additionalData) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  // Create a user profile document in the 'users' collection
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email,
    ...additionalData, // e.g., { displayName: 'John Doe', bio: '' }
  });
  
  return userCredential;
}

/**
 * Signs in a user with email and password.
 */
export async function loginUser(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

/**
 * Signs out the current user.
 */
export async function logoutUser() {
  return await signOut(auth);
}

/**
 * Fetches a user's profile from Firestore.
 */
export async function getUserProfile(uid) {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        throw new Error("User profile not found!");
    }
}

/**
 * Updates a user's profile data in Firestore.
 */
export async function updateUserProfile(uid, data) {
    const userDocRef = doc(db, "users", uid);
    await updateDoc(userDocRef, data);
}