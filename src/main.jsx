import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Homme from './Component/Homme';
import Login from './Component/Login';
import Signup from './Component/Signup';
import AuthProvider from './conTextAPI/AuthProvider';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Homme,
      },
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Signup
      }
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>

  </StrictMode>,
)
