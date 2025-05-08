import React, { use, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../Firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //user create
    const createUser = (email, password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    //user login
    const userLogin = (email, password) =>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
        
    }

    //user login with google
    const userGoogleLogin = () =>{
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    // user logout
    const userLogout = () =>{
        setLoading(true);
        return signOut(auth);
    }

    //store every update value
    // onAuthStateChanged(auth, (currentUser) =>{
    //     if(currentUser){
    //         console.log('have a user', currentUser);
    //     }
    //     else{
    //         console.log('yet no user', currentUser);
    //     }
    // })
    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth, currentUser =>{
            //console.log('Have a user in useEffect', currentUser);
            setUser(currentUser);
            setLoading(false);
        })
        return () => {
            unsubscribe();
        };
    },[])

     const userInfo = {
        user,
        loading,
        createUser,
        userLogin,
        userGoogleLogin,
        userLogout
     }
    return (
        <div>
            <AuthContext value={userInfo}>
                { children }
            </AuthContext>
        </div>
    );
};

export default AuthProvider;