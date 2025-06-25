// front/src/App.jsx
import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet, useNavigate } from 'react-router-dom';
import Home from './views/Home/Home';
import MisTurnos from './views/MisTurnos/MisTurnos';
import Contact from './views/Contact/Contact';
import Register from './views/Register/Register';
import Login from './views/Login/Login';
import Navbar from './components/Navbar/Navbar';
import CreateAppointment from './views/CreateAppointment/CreateAppointment'; 
import Profile from './views/Profile/Profile'; 
import { UserProvider, UserContext } from './context/UserContext'; 
import { useContext, useEffect } from 'react'; 

import './App.css';


const Layout = () => {
  return (
    <div className="layout-container">
      <Navbar />
      <Outlet /> 
      <footer className="footer">
        <p>@ TheMusicBox_BA | themusicbox@email.com | +54 9 11 8765 4321</p>
      </footer>
    </div>
  );
};

const PrivateRoute = ({ children }) => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login'); 
    }
  }, [user, navigate]);

  return user ? children : null; 
};



const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true, 
        element: <Home />,
      },
      {
        path: 'mis-turnos',
        element: <PrivateRoute><MisTurnos /></PrivateRoute>, 
      },
      {
        path: 'contacto',
        element: <Contact />,
      },
      {
        path: 'register', 
        element: <Register />,
      },
      {
        path: 'login', 
        element: <Login />,
      },
      {
        path: 'crear-turno', 
        element: <PrivateRoute><CreateAppointment /></PrivateRoute>, 
      },
      {
        path: 'perfil', 
        element: <PrivateRoute><Profile /></PrivateRoute>, 
      },
    ],
  },
]);

function App() {
  return (
    <UserProvider> {}
      <RouterProvider router={router} />
    </UserProvider>
  );
}

export default App;
