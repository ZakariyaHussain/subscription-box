import React, { use, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../Firebase.init';

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    //user create
    const createUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password);
    }

    //user login
    const userLogin = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password);
        
    }

    // user logout
    const userLogout = () =>{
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
        const unsubscribe = onAuthStateChanged(auth, (currentUser) =>{
            console.log('Have a user in useEffect', currentUser);
            setUser(currentUser);
        })
        return unsubscribe;
    },[])

     const userInfo = {
        user,
        createUser,
        userLogin,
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