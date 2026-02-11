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
import Orders from './Component/Orders';
import PrivateRoute from './Routes/PrivateRoute';
import ErrorBoundary from './Layout/ErrorBoundary';
import Profile from './Component/Profile';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorBoundary></ErrorBoundary>,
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
      },
      {
        path: 'orders',
        element: <PrivateRoute>
          <Orders></Orders>
        </PrivateRoute>,
      },
      {
        path: 'profile',
        element: <PrivateRoute>
          <Profile></Profile>
        </PrivateRoute>,
      },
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
