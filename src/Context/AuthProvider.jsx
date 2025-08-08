import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
// import axios from 'axios';


const AuthProvider = ({ children }) => {
    const GoogleProvider = new GoogleAuthProvider();
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const [userInfo, setUserInfo] = useState({})
    

    const [emailV, setEmailV] = useState(false)


    useEffect(() => {
        onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false)

        })
    }, [])

    useEffect(() => {
        setTimeout(() => {
            fetch("https://server-plant-care-tracker.vercel.app/users")
                .then(res => res.json())
                .then(d => setEmailV(d))
        },2000)
    }, [])



    const googleSignIn = () => {
        return signInWithPopup(auth, GoogleProvider)
    }

    const handleLogin = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
    const handleRegister = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const handleSignOut = () => {
        return signOut(auth)
    }
    const data = {
        handleRegister,
        handleLogin,
        googleSignIn,
        handleSignOut,
        user,
        setLoading,
        loading,
        userInfo,
        setUserInfo,
        emailV

    }
    return (
        <AuthContext value={data}>{children}</AuthContext>
    );
};

export default AuthProvider;