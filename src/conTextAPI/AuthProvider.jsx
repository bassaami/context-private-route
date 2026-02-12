import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth"
import { auth } from '../firebase.init';

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] =useState(true)

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const loginUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutBtn = () => {
        setLoading(true)
        return signOut(auth)
    }
//  google login
    const Gprovider = new GoogleAuthProvider();

    let GoogleSigninnn = () => {
        setLoading(true)
        return signInWithPopup(auth, Gprovider)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currenTuser) => {
            console.log('react er effecttttttttt on u ser', currenTuser)
            setUser(currenTuser);
            setLoading(false)

        })
        return () => {
            unSubscribe()
        }
    }, [])

    let labelll = "block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400"

      let bttn1 = "w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"

  let inpputt = "w-full rounded-md border border-gray-300 p-2 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white "

    const userInfo = {
        createUser, loginUser, user, signOutBtn, loading, labelll, bttn1, inpputt,
        GoogleSigninnn
    }

    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;