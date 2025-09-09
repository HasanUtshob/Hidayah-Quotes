import { AuthContext } from "../AuthContext";
import React, { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth } from "../../../firebase_init";
import axios from "axios";

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userData, setuserData] = useState(null);

  // Create an Account
  const CreateUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // SignIn Account
  const SignInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Sign With Google
  const provider = new GoogleAuthProvider();
  const SignWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  // Update User Profile
  const UpdateUserProfile = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };

  // Observer
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          // Fetch user data from backend API using UID
          const token = await currentUser.getIdToken();
          const response = await axios.get(
            `${
              import.meta.env.VITE_API_BASE_URL || "http://localhost:5001"
            }/users/${currentUser.uid}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
              timeout: 10000,
            }
          );

          if (response.data) {
            // Set user data from backend
            setuserData(response.data);
          } else {
            console.log("No user data found in backend");
            setuserData(null);
          }
        } catch (error) {
          if (error.response?.status === 404) {
            console.log("User not found in backend database");
          } else {
            console.error("Error fetching user data from backend:", error);
          }
          setuserData(null);
        }
      } else {
        // Clear user data when user signs out
        setuserData(null);
      }

      setLoading(false);
    });

    return () => unSubscribe();
  }, []);

  // SignOut Section
  const SignOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg animate-pulse">
        <h1>Loading......</h1>
      </div>
    );
  }

  const info = {
    CreateUser,
    SignInUser,
    SignOut,
    setLoading,
    loading,
    user,
    userData,
    SignWithGoogle,
    UpdateUserProfile,
  };

  return <AuthContext.Provider value={info}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
