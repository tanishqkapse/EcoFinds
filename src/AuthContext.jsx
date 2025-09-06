// src/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./firebase"; // Assuming your firebase.js exports these
import { doc, getDoc } from "firebase/firestore";

// 1. Create the context
const AuthContext = createContext();

// 2. Create a custom hook to use the context
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Create the Provider component
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged is a listener that runs whenever the user logs in or out
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is logged in, now fetch their profile from Firestore
        const userProfileRef = doc(db, "users", user.uid);
        const userProfileSnap = await getDoc(userProfileRef);
        
        if (userProfileSnap.exists()) {
          // Combine auth data and firestore data into one currentUser object
          setCurrentUser({ ...user, ...userProfileSnap.data() });
        } else {
          setCurrentUser(user);
        }
      } else {
        // User is logged out
        setCurrentUser(null);
      }
      setLoading(false);
    });

    // Cleanup the listener when the component unmounts
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
  };

  // Render children only when not loading to prevent flicker
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};