import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.init';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import axiosSecure from '../Api/axiosSecure';
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    const createUser = (email, password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signInUser = (email, password) =>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const signOutUser = () => {
        setLoading(true);
        return signOut(auth);
    }

    const signInWithGoogle = () =>{
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    const forgetPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    }

    useEffect(() => {
  const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {

    setUser(currentUser);
    console.log(currentUser);

    if (currentUser) {
      await axiosSecure.post("/jwt", {
        email: currentUser.email,
      });
    } else {
      await axiosSecure.post("/logout");
    }

    setLoading(false);
  });

  return () => unSubscribe();
}, []);


    const authData = {
        createUser,
        signInUser,
        signInWithGoogle,
        signOutUser,
        user,
        forgetPassword,
        loading,
    }

    return (
        <AuthContext value={authData}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;