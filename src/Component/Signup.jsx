import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../conTextAPI/AuthContext';
// import { createUserWithEmailAndPassword } from "firebase/auth"
// import { auth } from '../firebase.init';

const Signup = () => {

    const { createUser } = use(AuthContext)
    // console.log(userInfo);
const navigate = useNavigate()
    // 1. State management for input fields
    const [email, setEmail] = useState('');
    const [namee, setNamee] = useState('');
    const [password, setPassword] = useState('');
const [showPass, setShowPass] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the page from refreshing

        // 2. Logic for handling the login
        console.log('Sign-upp with:', { namee, email, password });
        alert(`Signed up as: ${email}`);

        // create user
        createUser(email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                console.log(user);
                // ...
                navigate('/profile')
            })
            .catch((error) => {
                console.log(error);
                // const errorCode = error.code;
                // const errorMessage = error.message;
                // ..
            });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-lg bg-white p-8 shadow-md dark:bg-gray-800 dark:border dark:border-gray-700"
            >
                <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 dark:text-white">Sign UP</h2>

                <div className="mb-4">
                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Your Name</label>
                    <input
                        type="text"
                        className="w-full rounded-md border border-gray-300 p-2 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="your name"
                        onChange={(e) => setNamee(e.target.value)}
                        required
                    />
                </div>
                < div className="mb-4">
                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Email Address</label>
                    <input
                        type="email"
                        className="w-full rounded-md border border-gray-300 p-2 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-6 relative">
                    <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Password</label>
                    <input
                        type={showPass ? "text" : "password"}
                        className="w-full rounded-md border border-gray-300 p-2 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button
                  onClick={() => { setShowPass(!showPass) }}
                  className='top-9 right-2 absolute dark:text-white p-1 border'>
                  {
                    showPass ? "Hide" : "Show"
                  }
                </button>
                </div>

                <button
                    type="submit"
                    className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
                >
                    Sign Up
                </button>
                <p className="mt-3 dark:text-white">Have account? Please <Link className='mx-1 p-1 hover:underline border' to="/login">Log In</Link> </p>
            </form>
        </div>
    );
};

export default Signup;