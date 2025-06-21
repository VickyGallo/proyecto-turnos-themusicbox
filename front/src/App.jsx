    // front/src/App.jsx
    import React from 'react';
    import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
    import Home from './views/Home/Home';
    import MisTurnos from './views/MisTurnos/MisTurnos';
    import Contact from './views/Contact/Contact';
    import Register from './views/Register/Register'; // Importa el nuevo componente Register
    import Login from './views/Login/Login';         // Importa el nuevo componente Login
    import Navbar from './components/Navbar/Navbar';
    import './App.css'; // Importa App.css para estilos globales o del layout

    // Componente de Layout base que incluirá el Navbar y el contenido de la ruta
    const Layout = () => {
      return (
        <div className="layout-container">
          {/* Navbar se renderiza en todas las rutas */}
          <Navbar />
          {/* Outlet renderiza el componente de la ruta actual */}
          <Outlet /> 
          {/* Footer global */}
          <footer className="footer">
            <p>@ TheMusicBox_BA | themusicbox@email.com | +54 9 11 8765 4321</p>
          </footer>
        </div>
      );
    };

    // Define las rutas de la aplicación
    const router = createBrowserRouter([
      {
        path: '/',
        element: <Layout />,
        children: [
          {
            index: true, // Ruta por defecto para '/'
            element: <Home />,
          },
          {
            path: 'mis-turnos',
            element: <MisTurnos />,
          },
          {
            path: 'contacto',
            element: <Contact />,
          },
          {
            path: 'register', // Nueva ruta para el registro
            element: <Register />,
          },
          {
            path: 'login', // Nueva ruta para el login
            element: <Login />,
          },
        ],
      },
    ]);

    function App() {
      return (
        <RouterProvider router={router} />
      );
    }

    export default App;
    