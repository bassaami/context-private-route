import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../conTextAPI/AuthContext';

const Login = () => {
  // 1. State management for input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { loginUser, GoogleSigninnn, labelll, bttn1, inpputt } = use(AuthContext)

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
        navigate(location?.state ||'/orders')

      })
      .catch((error) => {
        console.log(error);

      })

  };

  let bttng = "flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg mt-4 mx-auto px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-500  "
// google login
  let handleGoogleLogin = () => {
GoogleSigninnn().then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    console.log(result.user);
    // const token = credential.accessToken;
    // The signed-in user info.
    // const user = result.user;
    // IdP data available using getAdditionalUserInfo(result)
    // ...
  }).catch((error) => {
    // Handle Errors here.
    // const errorCode = error.code;
    // const errorMessage = error.message;
    // The email of the user's account used.
    // const email = error.customData.email;
    // The AuthCredential type that was used.
    console.log(error);
    // ...
  });
  }



  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg bg-white p-8 shadow-md dark:bg-gray-800 dark:border dark:border-gray-700"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 dark:text-white">Login</h2>

        <div className="mb-4">
          <label className={labelll}>Email Address</label>
          <input
            type="email"
            className={inpputt}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6">
          <label className={labelll}>Password</label>
          <input
            type="password"
            className={inpputt}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button          type="submit"          className= {bttn1} >          Sign In        </button>

        <p className="mt-3 dark:text-white">New to this site? Please <Link className='mx-1 p-1 hover:underline border' to="/register">Sign Up</Link> </p>

        <button onClick={handleGoogleLogin} class={bttng}>
        <img src="https://www.gstatic.com/images/branding/product/1x/gsa_64dp.png" class="w-5 h-5" alt="Google Logo"/>
          <span>Sign in with Google</span>
      </button>

      </form>
      
    </div>
  );
};

// Simple inline styles for a quick look


export default Login;