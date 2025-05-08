import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Layouts/Root.jsx';
import Home from './Components/Home.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import Profile from './Components/Profile.jsx';
import Login from './Components/Login.jsx';
import Register from './Components/Register.jsx';
import Error from './Components/Error.jsx';
import ServiceDetails from './Components/ServiceDetails.jsx';
import PrivateRoute from './Components/Routes/PrivateRoute.jsx';
import { HelmetProvider } from 'react-helmet-async';



const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'profile',
        Component: Profile
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'serviceDetails',
        element: <PrivateRoute><ServiceDetails></ServiceDetails></PrivateRoute>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <RouterProvider router={router}></RouterProvider>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>,
)
