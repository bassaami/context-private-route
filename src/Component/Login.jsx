import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../conTextAPI/AuthContext';

const Login = () => {
  // 1. State management for input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { loginUser } = use(AuthContext)

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    // 2. Logic for handling the login
    console.log('Logging in with:', { email, password });
    alert(`Logged in as: ${email}`);

    // login user
    loginUser(email, password)
      .then((result) => {
        console.log(result.user);
        navigate('/orders')

      })
      .catch((error) => {
        console.log(error);

      })

  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg bg-white p-8 shadow-md dark:bg-gray-800 dark:border dark:border-gray-700"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 dark:text-white">Login</h2>

        <div className="mb-4">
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

        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Password</label>
          <input
            type="password"
            className="w-full rounded-md border border-gray-300 p-2 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
        >
          Sign In
        </button>
        <p className="mt-3 dark:text-white">New to this site? Please <Link className='mx-1 p-1 hover:underline border' to="/register">Sign Up</Link> </p>
      </form>
    </div>
  );
};

// Simple inline styles for a quick look


export default Login;